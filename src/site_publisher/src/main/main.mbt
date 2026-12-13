///|
let portal_path = "/user/services/"

///|
async fn reply_json(
  conn : @http.ServerConnection,
  code : Int32,
  value : Json,
) -> Unit {
  conn.send_response(code, if code < 300 { "OK" } else { "Request failed" }, extra_headers={
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "cross-origin-resource-policy": "same-origin",
    "referrer-policy": "no-referrer",
  })
  conn.write(value.stringify())
  conn.end_response()
}

///|
async fn read_body(
  request : @http.Request,
  body : &@io.Reader,
  limit : Int32,
) -> Bytes {
  guard request.headers.get("content-length") is Some(length) &&
    (@string.parse_int(length) catch { _ => -1 }) is size &&
    size > 0 &&
    size <= limit else {
    raise Failure("invalid_body_size")
  }
  @async.with_timeout(15_000, () => body.read_exactly(size))
}

///|
async fn State::api(
  self : State,
  request : @http.Request,
  body : &@io.Reader,
  conn : @http.ServerConnection,
  route : String,
) -> Unit {
  if request.meth == Post {
    guard request.headers.get("origin") == Some(self.portal_origin) else {
      raise Failure("wrong_origin")
    }
  } else {
    guard request.meth == Get && route == "sites" else {
      raise Failure("not_found")
    }
    guard request.headers.get("sec-fetch-site") != Some("cross-site") else {
      raise Failure("wrong_origin")
    }
  }
  let owner = self.owner(request)
  if request.meth == Get {
    let sites = self.catalog
      .values()
      .filter(site => site.owner == owner)
      .map(site => self.card(site))
      .collect()
    return reply_json(conn, 200, { "sites": Json::array(sites) })
  }
  let parts = route.split("/").map(part => part.to_owned()).collect()
  match parts {
    ["sites"] | ["sites", _, "upload"] => {
      let id = if parts.length() == 3 { parts[1] } else { "" }
      guard parts.length() == 1 ||
        (valid_hex(id, 48) && self.owned(owner, id) is Some(_)) else {
        raise Failure("not_found")
      }
      guard request.headers.get("content-type") == Some("application/zip") else {
        raise Failure("invalid_zip")
      }
      let name = if id.is_empty() {
        decode_route(request.headers.get("x-site-name").unwrap_or(""))
      } else {
        ""
      }
      guard !id.is_empty() ||
        (
          !name.is_empty() &&
          name.length() <= 64 &&
          name.all(c => c >= ' ' && c != '\u007f')
        ) else {
        raise Failure("invalid_name")
      }
      guard self.upload.try_acquire() else { raise Failure("busy") }
      defer self.upload.release()
      let zip = read_body(request, body, max_zip)
      reply_json(conn, 200, self.card(self.upload_zip(owner, name, id, zip)))
    }
    ["sites", id, "preview"] => {
      let revision = @utf8.decode(read_body(request, body, 64))
      guard self.owned(owner, id) is Some(site) &&
        site.revisions.any(item => item.id == revision) else {
        raise Failure("not_found")
      }
      reply_json(conn, 200, {
        "action": self.url("p-", id) + ".publisher/preview",
        "ticket": self.create_ticket(id, revision),
      })
    }
    ["sites", id, "publish"] => {
      guard @json.parse(@utf8.decode(read_body(request, body, 384)))
        is { "revision": String(revision), "expected": String(expected), .. } else {
        raise Failure("invalid_request")
      }
      reply_json(
        conn,
        200,
        self.card(self.publish(owner, id, revision, expected)),
      )
    }
    _ => raise Failure("not_found")
  }
}

///|
async fn State::handle(
  self : State,
  request : @http.Request,
  body : &@io.Reader,
  conn : @http.ServerConnection,
) -> Unit {
  let route = request.path.split("?").next().unwrap_or("").to_owned()
  if route == "/health" && request.meth == Get {
    return reply_json(conn, 200, { "ok": true })
  }
  let host = request.headers.get("host").unwrap_or("").to_lower()
  if host == self.portal_host {
    if route == "/user/services" && request.meth == Get {
      conn.send_response(308, "Permanent Redirect", extra_headers={
        "location": portal_path,
      })
      return conn.end_response()
    }
    if route.strip_prefix(portal_path + "api/") is Some(api) {
      return self.api(request, body, conn, api.to_owned())
    }
    let file = match (request.meth, route) {
      (Get, "/user/services/") => "index.html"
      (Get, "/user/services/services.js") => "services.js"
      (Get, "/user/services/services.css") => "services.css"
      _ => raise Failure("not_found")
    }
    let asset = @fs.read_file(self.ui_dir + "/" + file)
    conn.send_response(200, "OK", extra_headers={
      "content-type": mime(file),
      "cache-control": "no-cache",
      "content-security-policy": "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action " +
      self.publisher_scheme +
      "://*." +
      self.site_suffix +
      self.publisher_port,
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
    })
    conn.write(asset)
    conn.end_response()
    return
  }
  guard self.content_host(host) is Some((public, id)) else {
    raise Failure("not_found")
  }
  if !public && route == preview_exchange && request.meth == Post {
    return self.exchange_preview(id, request, body, conn)
  }
  self.serve_asset(request, conn, route, public, id)
}

///|
fn required(key : String) -> String raise {
  guard @env.get_env_var(key) is Some(value) && !value.is_empty() else {
    fail("Missing " + key)
  }
  value
}

///|
fn error_status(error : Error) -> (Int32, String) {
  match error {
    Failure("sign_in") => (401, "sign_in")
    Failure("wrong_origin") => (403, "wrong_origin")
    Failure("not_found") => (404, "not_found")
    Failure("version_changed") => (409, "version_changed")
    Failure("site_name_exists") => (409, "site_name_exists")
    Failure("invalid_body_size") => (413, "invalid_body_size")
    Failure("busy") => (429, "busy")
    Failure("storage_limit") => (507, "storage_limit")
    Failure(
      "invalid_zip"
      | "invalid_zip_path"
      | "missing_index"
      | "invalid_name"
      | "invalid_request"
      | "site_limit"
      | "version_limit" as code,
    ) => (422, code)
    _ => (503, "unavailable")
  }
}

///|
async fn main {
  let portal_origin = required("SITE_PORTAL_ORIGIN")
  let portal_host = portal_origin.split("://").last().unwrap_or("").to_owned()
  let site_suffix = required("SITE_CONTENT_SUFFIX")
  let publisher_scheme = required("SITE_CONTENT_SCHEME")
  let publisher_port = @env.get_env_var("SITE_CONTENT_PORT")
    .map(port => ":" + port)
    .unwrap_or("")
  let dir = required("SITE_STATE_DIR")
  guard portal_host != site_suffix &&
    !portal_host.has_prefix("p-") &&
    !portal_host.has_prefix("s-") &&
    site_suffix
    .split(".")
    .all(part => {
      !part.is_empty() && part.all(c => c is ('a'..<='z' | '0'..<='9' | '-'))
    }) &&
    (
      publisher_scheme == "https" ||
      (publisher_scheme == "http" && site_suffix.has_suffix(".localhost"))
    ) else {
    fail("Invalid portal or content domain")
  }
  @fs.mkdir(
    dir + "/content",
    recursive=true,
    allow_exist=true,
    permission=0o700,
  )
  let catalog : Map[String, Site] = if @fs.exists(dir + "/sites.json") {
    @json.from_json(@fs.read_file(dir + "/sites.json").json())
  } else {
    {}
  }
  let state : State = {
    portal_origin,
    portal_host,
    site_suffix,
    publisher_scheme,
    publisher_port,
    identity_url: required("SITE_IDENTITY_URL"),
    ui_dir: required("SITE_UI_DIR"),
    dir,
    catalog,
    lock: Mutex(),
    upload: Mutex(),
    tickets: {},
    preview_sessions: {},
    used: catalog
    .values()
    .fold(init=0, (total, site) => {
      site.revisions.iter().fold(init=total, (n, version) => n + version.size)
    }),
  }
  // A process interrupted between storing assets and committing the catalog has
  // not published a version. Reclaim its unreferenced files at startup.
  let referenced : Set[String] = Set([])
  for site in catalog.values() {
    for version in site.revisions {
      let key = site.id + "-" + version.id
      referenced.insert(key + ".bin")
      referenced.insert(key + ".json")
    }
  }
  for file in @fs.readdir(dir + "/content") {
    if !referenced.contains(file) {
      @fs.remove(dir + "/content/" + file)
    }
  }
  let server = @http.Server(
    @socket.Addr::parse(required("SITE_BIND")),
    reuse_addr=true,
  )
  println("Site publisher listening")
  server.run_forever(
    (request, body, conn) => {
      state.handle(request, body, conn) catch {
        error => {
          let (status, code) = error_status(error)
          reply_json(conn, status, { "error": code })
        }
      }
    },
    max_connections=96,
    allow_failure=true,
  )
}
