///|
let preview_exchange = "/.publisher/preview"

///|
fn hex_digit(value : Byte) -> Int32 {
  match value {
    b'0'..<=b'9' => value.to_int() - 48
    b'A'..<=b'F' => value.to_int() - 55
    b'a'..<=b'f' => value.to_int() - 87
    _ => -1
  }
}

///|
fn decode_route(route : String) -> String raise {
  let bytes = @utf8.encode(route)
  let out : Array[Byte] = []
  for i = 0; i < bytes.length(); {
    if bytes[i] != b'%' {
      out.push(bytes[i])
      continue i + 1
    }
    guard i + 2 < bytes.length() else { raise Failure("not_found") }
    let a = hex_digit(bytes[i + 1])
    let b = hex_digit(bytes[i + 2])
    guard a >= 0 && b >= 0 && a * 16 + b != 47 else {
      raise Failure("not_found")
    }
    out.push((a * 16 + b).to_byte())
    continue i + 3
  }
  @utf8.decode(Bytes::from_array(out)) catch {
    _ => raise Failure("not_found")
  }
}

///|
fn State::content_host(self : State, host : String) -> (Bool, String)? {
  guard host.strip_suffix("." + self.site_suffix + self.publisher_port)
    is Some(label) else {
    return None
  }
  let public = label.has_prefix("s-")
  guard (public || label.has_prefix("p-")) && label.length() == 50 else {
    return None
  }
  let id = label[2:].to_owned()
  if valid_hex(id, 48) {
    Some((public, id))
  } else {
    None
  }
}

///|
fn State::preview_cookie_name(self : State) -> String {
  if self.publisher_scheme == "https" {
    "__Host-site_preview"
  } else {
    "site_preview"
  }
}

///|
async fn State::create_ticket(
  self : State,
  id : String,
  revision : String,
) -> String {
  let key = token()
  let now = @async.now()
  let expired = self.tickets
    .iter()
    .filter_map(pair => {
      let (key, value) = pair
      if value.expires <= now {
        Some(key)
      } else {
        None
      }
    })
    .collect()
  for old in expired {
    self.tickets.remove(old)
  }
  guard self.tickets.length() < 512 else { raise Failure("busy") }
  self.tickets[digest(@utf8.encode(key))] = {
    site: id,
    revision,
    expires: now + 60_000L,
  }
  key
}

///|
async fn State::exchange_preview(
  self : State,
  id : String,
  request : @http.Request,
  body : &@io.Reader,
  conn : @http.ServerConnection,
) -> Unit {
  guard request.headers.get("origin") == Some(self.portal_origin) else {
    raise Failure("not_found")
  }
  let input = @utf8.decode(read_body(request, body, 64))
  guard input.strip_prefix("ticket=") is Some(key) &&
    valid_hex(key.to_owned(), 48) else {
    raise Failure("not_found")
  }
  let hash = digest(@utf8.encode(key.to_owned()))
  let now = @async.now()
  guard self.tickets.get(hash) is Some(ticket) &&
    ticket.site == id &&
    ticket.expires > now else {
    raise Failure("not_found")
  }
  self.tickets.remove(hash)
  let expired = self.preview_sessions
    .iter()
    .filter_map(pair => {
      let (key, value) = pair
      if value.expires <= now {
        Some(key)
      } else {
        None
      }
    })
    .collect()
  for old in expired {
    self.preview_sessions.remove(old)
  }
  guard self.preview_sessions.length() < 1024 else { raise Failure("busy") }
  let session = token()
  self.preview_sessions[digest(@utf8.encode(session))] = {
    ..ticket,
    expires: now + 600_000L,
  }
  conn.send_response(
    303,
    "See Other",
    extra_headers={
      "location": "/",
      "cache-control": "no-store",
      "referrer-policy": "no-referrer",
    },
    cookies=[
      @http.Cookie(
        self.preview_cookie_name(),
        session,
        path="/",
        secure=self.publisher_scheme == "https",
        http_only=true,
        max_age=600L,
        extensions=["SameSite=Lax"],
      ),
    ],
  )
  conn.end_response()
}

///|
fn State::preview_version(
  self : State,
  request : @http.Request,
  site : String,
) -> String? {
  guard cookie_value(
      request.headers.get("cookie").unwrap_or(""),
      self.preview_cookie_name(),
    )
    is Some(token) &&
    valid_hex(token, 48) else {
    return None
  }
  self.preview_sessions
  .get(digest(@utf8.encode(token)))
  .filter(value => value.site == site && value.expires > @async.now())
  .map(value => value.revision)
}

///|
async fn State::serve_asset(
  self : State,
  request : @http.Request,
  conn : @http.ServerConnection,
  route : String,
  public : Bool,
  id : String,
) -> Unit {
  guard request.meth is (Get | Head) && self.catalog.get(id) is Some(site) else {
    raise Failure("not_found")
  }
  let revision = if public {
    site.published
  } else {
    self.preview_version(request, id).unwrap_or("")
  }
  guard !revision.is_empty() else { raise Failure("not_found") }
  guard route.length() <= 1537 && route.strip_prefix("/") is Some(raw) else {
    raise Failure("not_found")
  }
  let raw = raw.to_owned()
  let path = decode_route(
    if raw.is_empty() || raw.has_suffix("/") {
      raw + "index.html"
    } else {
      raw
    },
  )
  guard asset_path(path) else { raise Failure("not_found") }
  let entry = self.revision_path(id, revision)
  let manifest = @fs.read_file(entry + ".json").json()
  guard manifest is Object(files) &&
    files.get(path)
    is Some(Array([Number(start, ..), Number(end, ..), String(mime)])) else {
    raise Failure("not_found")
  }
  let size = end.to_int() - start.to_int()
  let headers : Map[@http.CaseInsensitiveString, String] = {
    "cache-control": if public {
      "no-cache"
    } else {
      "private, no-store"
    },
    "content-type": mime,
    "cross-origin-resource-policy": "same-origin",
    "cross-origin-opener-policy": "same-origin",
    "content-security-policy": if public {
      "worker-src 'none'"
    } else {
      "worker-src 'none'; frame-ancestors 'none'"
    },
    "referrer-policy": "no-referrer",
    "x-content-type-options": "nosniff",
  }
  if !public {
    headers["x-robots-tag"] = "noindex"
  }
  let file = @fs.open(entry + ".bin", mode=ReadOnly)
  defer file.close()
  if request.meth == Head {
    headers["content-length"] = size.to_string()
    conn.send_response(200, "OK", extra_headers=headers)
  } else {
    // Validate the first file read before committing the HTTP response.
    let first = file.read_exactly_at(
      size.min(64 * 1024),
      position=start.to_int64(),
    )
    headers["content-length"] = size.to_string()
    conn.send_response(200, "OK", extra_headers=headers)
    conn.write(first)
    for offset = first.length(); offset < size; {
      let chunk = file.read_exactly_at(
        (size - offset).min(64 * 1024),
        position=start.to_int64() + offset.to_int64(),
      )
      conn.write(chunk)
      continue offset + chunk.length()
    }
  }
  conn.end_response()
}
