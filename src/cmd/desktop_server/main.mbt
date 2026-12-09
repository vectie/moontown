///|
fn env_value(name : String) -> String? {
  match @env.get_env_var(name) {
    Some(value) if !value.trim().is_empty() => Some(value.trim().to_owned())
    _ => None
  }
}

///|
fn resource_root() -> String {
  env_value("LEPUSA_RESOURCE_DIR").unwrap_or(".")
}

///|
fn resolved_operator_policy_path(
  configured_path : String?,
  packaged_resource_root : String?,
) -> String {
  match configured_path {
    Some(path) => path
    None =>
      match packaged_resource_root {
        Some(root) => root + "/operator-policy.json"
        // `moon run` starts in the module root; the bundled launcher sets
        // `LEPUSA_RESOURCE_DIR` and copies this file as `operator-policy.json`.
        None => "assets/templates/operator-request-policy.json"
      }
  }
}

///|
fn static_root() -> String {
  env_value("MOONTOWN_DESKTOP_STATIC_ROOT").unwrap_or(resource_root() + "/ui")
}

///|
fn state_root() -> String {
  @storage.moontown_product_state_dir()
}

///|
fn books_root() -> String {
  @storage.moontown_active_workspace_root() + "/books"
}

///|
fn operator_policy_path() -> String {
  resolved_operator_policy_path(
    env_value("MOONTOWN_OPERATOR_POLICY_PATH"),
    env_value("LEPUSA_RESOURCE_DIR"),
  )
}

///|
fn iso_timestamp(timestamp_ms : UInt64) -> String {
  let seconds = (timestamp_ms / 1000UL).reinterpret_as_int64()
  let nanosecond = (timestamp_ms % 1000UL).to_int() * 1000000
  let value = @time.PlainDateTime::from_unix_second(
    seconds, nanosecond, @time.utc_offset,
  ) catch {
    _ => return "1970-01-01T00:00:00.000Z"
  }
  value.to_string() + "Z"
}

///|
fn request_path(request : @http.Request) -> String {
  let raw = request.path
  match raw.find("?") {
    Some(index) => raw[:index].to_owned()
    None => raw
  }
}

///|
fn content_type(path : String) -> String {
  if path.has_suffix(".html") {
    "text/html; charset=utf-8"
  } else if path.has_suffix(".css") {
    "text/css; charset=utf-8"
  } else if path.has_suffix(".js") || path.has_suffix(".mjs") {
    "text/javascript; charset=utf-8"
  } else if path.has_suffix(".json") || path.has_suffix(".jsonl") {
    "application/json; charset=utf-8"
  } else if path.has_suffix(".md") {
    "text/markdown; charset=utf-8"
  } else if path.has_suffix(".svg") {
    "image/svg+xml"
  } else if path.has_suffix(".png") {
    "image/png"
  } else if path.has_suffix(".jpg") || path.has_suffix(".jpeg") {
    "image/jpeg"
  } else if path.has_suffix(".webp") {
    "image/webp"
  } else if path.has_suffix(".woff2") {
    "font/woff2"
  } else {
    "application/octet-stream"
  }
}

///|
async fn send_text(
  conn : @http.ServerConnection,
  code : Int32,
  reason : String,
  body : String,
  kind~ : String = "text/plain; charset=utf-8",
) -> Unit {
  let encoded = @utf8.encode(body)
  conn.send_response(code, reason, extra_headers={
    "Content-Type": kind,
    "Content-Length": encoded.length().to_string(),
    "Cache-Control": "no-store",
  })
  conn.write(encoded)
  conn.end_response()
}

///|
async fn send_json(
  conn : @http.ServerConnection,
  code : Int32,
  value : Json,
) -> Unit {
  send_text(
    conn,
    code,
    if code < 400 {
      "OK"
    } else {
      "Error"
    },
    value.stringify(indent=2),
    kind="application/json; charset=utf-8",
  )
}

///|
fn request_header(request : @http.Request, name : String) -> String {
  request.headers.get(name).unwrap_or("").trim().to_owned()
}

///|
fn moondesk_transport_id(request : @http.Request) -> String {
  let value = request_header(request, "x-moondesk-transport-id")
  if value.is_empty() {
    "moondesk-owner-service"
  } else {
    value
  }
}

///|
fn runtime_handoff_kind(body : String) -> String {
  let parsed = @json.parse(body) catch { _ => Json::null() }
  match parsed {
    Object(fields) =>
      match fields.get("kind") {
        Some(String(value)) => value.trim().to_owned().to_lower()
        _ => ""
      }
    _ => ""
  }
}

///|
fn local_service_host(host : String) -> Bool {
  let bind = env_value("MOONTOWN_DESKTOP_BIND").unwrap_or("127.0.0.1:17842")
  let hosted_gateway = env_value("MOONTOWN_HOSTED_WEBIDE") == Some("true") &&
    env_value("MOONTOWN_HOSTED_SERVICE_HOST") is Some(expected) &&
    host == expected
  (
    bind.has_prefix("127.0.0.1:") &&
    (
      host == bind ||
      host == "localhost:" + bind["127.0.0.1:".length():].to_owned()
    )
  ) ||
  hosted_gateway ||
  public_service_host(host)
}

///|
async fn reject_unsafe_operator_write(
  request : @http.Request,
  conn : @http.ServerConnection,
) -> Bool {
  if !(request.meth is Post) {
    send_json(conn, 405, { "ok": false, "error": "POST required" })
    return true
  }
  let host = request_header(request, "host").to_lower()
  if !local_service_host(host) {
    send_json(conn, 403, { "ok": false, "error": "localhost request required" })
    return true
  }
  let content_type = request_header(request, "content-type").to_lower()
  if !content_type.has_prefix("application/json") {
    send_json(conn, 415, { "ok": false, "error": "application/json required" })
    return true
  }
  let origin = request_header(request, "origin").to_lower()
  if !origin.is_empty() && origin != "http://" + host {
    send_json(conn, 403, {
      "ok": false,
      "error": "same-origin request required",
    })
    return true
  }
  let content_length = request_header(request, "content-length")
  let transfer_encoding = request_header(request, "transfer-encoding")
  if !transfer_encoding.is_empty() || content_length.is_empty() {
    send_json(conn, 411, {
      "ok": false,
      "error": "bounded content-length required",
    })
    return true
  }
  let size = @string.parse_int(content_length) catch {
    _ => {
      send_json(conn, 400, { "ok": false, "error": "invalid content-length" })
      return true
    }
  }
  if size < 0 || size > 128 * 1024 {
    send_json(conn, 413, { "ok": false, "error": "request body too large" })
    return true
  }
  false
}

///|
async fn serve_file(conn : @http.ServerConnection, path : String) -> Bool {
  guard @fs.exists(path) && @fs.kind(path) is Regular else { return false }
  let file = @fs.open(path, mode=ReadOnly)
  defer file.close()
  conn.send_response(200, "OK", extra_headers={
    "Content-Type": content_type(path),
    "Content-Length": file.size().to_string(),
    "Cache-Control": "no-store",
  })
  conn.write_reader(file)
  conn.end_response()
  true
}

///|
fn safe_relative_path(path : String) -> Bool {
  !path.has_prefix("/") &&
  !path
  .split("/")
  .any(fn(part) {
    part.is_empty() || part == "." || part == ".." || part.contains("\\")
  })
}

///|
fn static_relative_path(path : String) -> String {
  match path {
    "/" | "/index.html" | "/viewport.html" => "index.html"
    _ => path.trim(chars="/").to_owned()
  }
}

///|
async fn serve_static(
  request : @http.Request,
  conn : @http.ServerConnection,
  path : String,
) -> Bool {
  let relative = static_relative_path(path)
  guard safe_relative_path(relative) else { return false }
  if relative.has_suffix(".etag") || relative.has_suffix(".gz") {
    return false
  }
  serve_product_asset(request, conn, relative)
}

///|
fn allowed_book_output(relative : String) -> Bool {
  relative == "book/Home.html" ||
  relative == "book/index.html" ||
  relative == "book/site/generated/index.html" ||
  relative == "book/synthesis/report.html" ||
  relative == "book/synthesis/overview.html" ||
  relative == "book/synthesis/evidence.html" ||
  relative == "book/reviews/pending.html" ||
  relative.has_prefix("book/site/generated/")
}

///|
async fn serve_book_output(
  conn : @http.ServerConnection,
  relative : String,
) -> Bool {
  guard safe_relative_path(relative) && !relative.contains("%") else {
    return false
  }
  guard relative.find("/") is Some(separator) else { return false }
  let book_id = relative[:separator].to_owned()
  let output = relative[separator + 1:].to_owned()
  guard book_id == safe_slug(book_id) && allowed_book_output(output) else {
    return false
  }
  let root = @fs.realpath(books_root()) catch { _ => return false }
  let book = @fs.realpath(books_root() + "/" + book_id) catch {
    _ => return false
  }
  guard book == root + "/" + book_id else { return false }
  let file = @fs.realpath(book + "/" + output) catch { _ => return false }
  guard file.has_prefix(book + "/") else { return false }
  serve_file(conn, file)
}

///|
fn operator_request_projection_limit() -> Int32 {
  @system_settings.current_system_settings().operator_request_projection_limit
}

///|
fn watcher_record_projection_limit() -> Int32 {
  @system_settings.current_system_settings().watcher_record_projection_limit
}

///|
fn push_json_projection_tail(
  rows : Array[Json],
  value : Json,
  capacity : Int32,
) -> Unit {
  rows.push(value)
  while rows.length() > capacity.max(1) {
    ignore(rows.remove(0))
  }
}

///|
fn watcher_record_projection_compare(left : Json, right : Json) -> Int32 {
  let left_tick = match left {
    Object(fields) => json_int_field(fields, "tick", 0, 0, 2147483647)
    _ => 0
  }
  let right_tick = match right {
    Object(fields) => json_int_field(fields, "tick", 0, 0, 2147483647)
    _ => 0
  }
  let by_tick = left_tick.compare(right_tick)
  if by_tick != 0 {
    by_tick
  } else {
    left.stringify().compare(right.stringify())
  }
}

///|
fn push_watcher_record_projection(rows : Array[Json], value : Json) -> Unit {
  rows.push(value)
  rows.sort_by(watcher_record_projection_compare)
  while rows.length() > watcher_record_projection_limit() {
    ignore(rows.remove(0))
  }
}

///|
async fn operator_requests_json() -> Json {
  let path = state_root() + "/operator-requests/requests.jsonl"
  let rows : Array[Json] = []
  let text = @support.read_text_or_empty(path)
  for line in text.split("\n") {
    let trimmed = line.trim().to_owned()
    if trimmed.is_empty() {
      continue
    }
    let value = @json.parse(trimmed) catch { _ => continue }
    push_json_projection_tail(rows, value, operator_request_projection_limit())
  }
  ToJson::to_json(rows)
}

///|
async fn watcher_records_json() -> Json {
  let rows : Array[Json] = []
  let directory = state_root() + "/watchers"
  guard @fs.exists(directory) && @fs.kind(directory) is Directory else {
    return ToJson::to_json(rows)
  }
  let dir = @fs.opendir(directory)
  defer dir.close()
  for name in dir.read_all() {
    if !name.has_suffix(".jsonl") {
      continue
    }
    let text = @support.read_text_or_empty(directory + "/" + name)
    for raw in text.split("\n") {
      let line = raw.trim().to_owned()
      if line.is_empty() {
        continue
      }
      let value = @json.parse(line) catch { _ => continue }
      push_watcher_record_projection(rows, value)
    }
  }
  ToJson::to_json(rows)
}

///|
fn runtime_snapshot_source(path : String) -> (String, String)? {
  let root = state_root()
  match path {
    "/town.json" => Some((root + "/town.json", ""))
    "/visual-projection.json" => Some((root + "/visual-projection.json", ""))
    "/module-projections.json" =>
      Some(("", "{\"generated_at\":\"\",\"projections\":[]}"))
    "/moondesk-bridge.json" =>
      Some(
        (
          "", "{\"generated_at\":\"\",\"moondesk_root_available\":false,\"records\":[]}",
        ),
      )
    "/civic-status.json" =>
      Some((root + "/civic/status.json", "{\"services\":[]}"))
    "/daemon.json" => Some((root + "/daemon.json", ""))
    "/live-autonomy.json" => Some((root + "/live-autonomy.json", ""))
    "/editor-pipeline.json" => Some((root + "/editor-pipeline.json", ""))
    "/standing-goals.json" => Some((root + "/standing-goals.json", "[]"))
    "/book-template-requests.json" =>
      Some((root + "/book-template-requests.json", "{\"requests\":[]}"))
    "/system-settings.json" => Some(("", ""))
    _ => None
  }
}

///|
async fn serve_runtime_snapshot(
  conn : @http.ServerConnection,
  path : String,
) -> Bool {
  guard runtime_snapshot_source(path) is Some((source, fallback)) else {
    return false
  }
  if path == "/system-settings.json" {
    send_json(
      conn,
      200,
      @system_settings_runtime.public_system_settings_snapshot(),
    )
    return true
  }
  if path == "/town.json" && !source.is_empty() {
    let text = @support.read_text_or_empty(source)
    match bounded_town_snapshot_text(text) {
      Some(projected) => {
        send_text(
          conn,
          200,
          "OK",
          projected,
          kind="application/json; charset=utf-8",
        )
        return true
      }
      None => ()
    }
  }
  if !source.is_empty() && serve_file(conn, source) {
    return true
  }
  send_text(conn, 200, "OK", fallback, kind="application/json; charset=utf-8")
  true
}

///|
/// Converts the durable full snapshot into the bounded browser/read shape.
/// Parse failures deliberately return `None` so the existing raw-file/fallback
/// behavior remains available to the caller.
fn bounded_town_snapshot_text(text : String) -> String? {
  if text.trim().is_empty() {
    return None
  }
  let parsed = @json.parse(text) catch { _ => return None }
  let snapshot : @storage.TownSnapshot = @json.from_json(parsed) catch {
    _ => return None
  }
  Some(ToJson::to_json(@storage.project_town_snapshot(snapshot)).stringify())
}

///|
fn json_string_field(fields : Map[String, Json], key : String) -> String {
  match fields.get(key) {
    Some(String(value)) => value.trim().to_owned()
    _ => ""
  }
}

///|
fn json_int_field(
  fields : Map[String, Json],
  key : String,
  fallback : Int32,
  minimum : Int32,
  maximum : Int32,
) -> Int32 {
  let value = match fields.get(key) {
    Some(Number(value, ..)) => value.trunc().to_int()
    _ => fallback
  }
  value.clamp(min=minimum, max=maximum)
}

///|
fn safe_slug(value : String) -> String {
  let builder = StringBuilder()
  let mut last_dash = false
  for char in value.to_lower() {
    if (char >= 'a' && char <= 'z') || (char >= '0' && char <= '9') {
      builder.write_char(char)
      last_dash = false
    } else if !last_dash {
      builder.write_char('-')
      last_dash = true
    }
  }
  let slug = builder.to_string().trim(chars="-").to_owned()
  if slug.is_empty() {
    "request"
  } else {
    slug
  }
}

///|
async fn handle_request(
  request : @http.Request,
  body : &@io.Reader,
  conn : @http.ServerConnection,
) -> Unit {
  let path = request_path(request)
  if request.meth is Get && path == "/health" {
    send_json(conn, 200, { "ok": true, "service": "moontown-desktop" })
    return
  }
  // Narrow read-only customer routes resolve their own verified account. Do
  // not broaden the operator gate over the remainder of the desktop service.
  if handle_account_read(request, conn) {
    return
  }
  if handle_neighborhood_request(request, body, conn) {
    return
  }
  if public_access_gate(request, body, conn) {
    return
  }
  if handle_communication_hall(request, path, conn) {
    return
  }
  if hackathon_public_path(path) && path != "/api/contest-express/hackathons" {
    public_hackathon_request(request, body, conn)
    return
  }
  if path == @town_contract.desktop_collaboration_path() {
    handle_collaboration_api(request, body, conn)
    return
  }
  if path == "/api/contest-express/hackathons" {
    if request.meth is Get {
      let state = @hackathon.load_hackathons() catch {
        error => {
          send_json(conn, 503, {
            "ok": false,
            "error": hackathon_error_message("\{error}"),
          })
          return
        }
      }
      send_json(conn, 200, local_hackathon_response(state))
      return
    }
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    guard bounded_identity_text(body, 131072) is Some(input_text) else {
      send_json(conn, 413, {
        "ok": false,
        "error": "hackathon request too large",
      })
      return
    }
    let input = @json.parse(input_text) catch {
      _ => {
        send_json(conn, 400, { "ok": false, "error": "invalid JSON" })
        return
      }
    }
    guard input is { "action": String(action), "payload": payload, .. } else {
      send_json(conn, 400, {
        "ok": false,
        "error": "action and payload required",
      })
      return
    }
    if action == "record-benchmark-result" || action == "start-benchmark" {
      send_json(conn, 403, {
        "ok": false,
        "error": "benchmark results require a trusted worker",
      })
      return
    }
    let state = @hackathon.apply_hackathon_action(action, payload, @env.now()) catch {
      error => {
        send_json(conn, 400, {
          "ok": false,
          "error": hackathon_error_message("\{error}"),
        })
        return
      }
    }
    send_json(conn, 200, local_hackathon_response(state))
    return
  }
  if path == @town_contract.desktop_imported_outputs_path() ||
    path.has_prefix(@town_contract.desktop_imported_outputs_path() + "/") {
    handle_imported_output_api(request, conn)
    return
  }
  if request.meth is Get && path == @town_contract.desktop_contract_path() {
    send_json(conn, 200, @town_contract.desktop_contract())
    return
  }
  if path == @town_contract.desktop_native_work_path() ||
    path.has_prefix(@town_contract.desktop_native_work_path() + "/") {
    handle_native_work_api(request, body, conn, path)
    return
  }
  let supervisor = @supervisor_setup.default_supervisor_setup_application()
  if path == @town_contract.miniapp_runtime_outbox_path() {
    if !(request.meth is Get) {
      send_json(conn, 405, { "ok": false, "error": "GET required" })
      return
    }
    send_json(conn, 200, supervisor.runtime_handoffs())
    return
  }
  if path == @town_contract.miniapp_runtime_observation_reconcile_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let result = supervisor.reconcile_runtime_observation(
      moondesk_transport_id(request),
      body.read_all().text(),
      now_ms=@env.now(),
    ) catch {
      error => {
        send_json(conn, 409, { "ok": false, "error": "\{error}" })
        return
      }
    }
    ignore(
      @marketplace_runtime_bridge.sync_action_lineage(
        state_root() + "/marketplace/state.json",
        supervisor,
        now_ms=@env.now(),
      ) catch {
        _ => Json::null()
      },
    )
    send_json(conn, 200, result)
    return
  }
  if path == @town_contract.miniapp_runtime_outbox_claim_path() ||
    path == @town_contract.miniapp_runtime_outbox_release_path() ||
    path == @town_contract.miniapp_runtime_outbox_reconcile_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let request_body = body.read_all().text()
    let kind = runtime_handoff_kind(request_body)
    let transport_id = moondesk_transport_id(request)
    let result = try {
      if path == @town_contract.miniapp_runtime_outbox_release_path() {
        supervisor.release_runtime_handoff(transport_id, request_body)
      } else if path == @town_contract.miniapp_runtime_outbox_claim_path() {
        if kind == "activation" {
          supervisor.claim_activation_handoff(transport_id, request_body)
        } else if kind == "execution" {
          supervisor.claim_execution_handoff(transport_id, request_body)
        } else {
          fail("runtime handoff kind must be activation or execution")
        }
      } else if kind == "activation" {
        supervisor.reconcile_activation_handoff(transport_id, request_body)
      } else if kind == "execution" {
        supervisor.reconcile_execution_handoff(transport_id, request_body)
      } else {
        fail("runtime handoff kind must be activation or execution")
      }
    } catch {
      error => {
        send_json(conn, 409, { "ok": false, "error": "\{error}" })
        return
      }
    }
    if path == @town_contract.miniapp_runtime_outbox_reconcile_path() &&
      kind == "execution" {
      ignore(
        @marketplace_runtime_bridge.sync_execution_receipt(
          state_root() + "/marketplace/state.json",
          request_body,
          result,
          now_ms=@env.now(),
        ) catch {
          _ => Json::null()
        },
      )
    }
    send_json(conn, 200, result)
    return
  }
  if path == @town_contract.miniapp_bookkeeper_outbox_path() {
    if !(request.meth is Get) {
      send_json(conn, 405, { "ok": false, "error": "GET required" })
      return
    }
    send_json(conn, 200, supervisor.bookkeeper_outbox())
    return
  }
  if path == @town_contract.miniapp_bookkeeper_outbox_claim_path() ||
    path == @town_contract.miniapp_bookkeeper_outbox_release_path() ||
    path == @town_contract.miniapp_bookkeeper_outbox_reconcile_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let request_body = body.read_all().text()
    let transport_id = moondesk_transport_id(request)
    let result = try {
      if path == @town_contract.miniapp_bookkeeper_outbox_release_path() {
        supervisor.release_bookkeeper_review(transport_id, request_body)
      } else if path == @town_contract.miniapp_bookkeeper_outbox_claim_path() {
        supervisor.claim_bookkeeper_review(transport_id, request_body)
      } else {
        supervisor.reconcile_bookkeeper_review(transport_id, request_body)
      }
    } catch {
      error => {
        send_json(conn, 409, { "ok": false, "error": "\{error}" })
        return
      }
    }
    send_json(conn, 200, result)
    return
  }
  if path == "/energy-valley-runtime.json" {
    if !(request.meth is Get) {
      send_json(conn, 405, { "ok": false, "error": "GET required" })
      return
    }
    send_json(conn, 200, energy_valley_runtime_projection())
    return
  }
  if path == "/knowledge-domain-catalog.json" {
    if !(request.meth is Get) {
      send_json(conn, 405, { "ok": false, "error": "GET required" })
      return
    }
    match resolved_knowledge_domain_catalog_response() {
      Some((body, _)) =>
        send_text(conn, 200, "OK", body, kind="application/json; charset=utf-8")
      None =>
        send_json(conn, 503, {
          "ok": false,
          "error": "no valid knowledge-domain catalog is available",
        })
    }
    return
  }
  if path == "/module-projections.json" {
    if !(request.meth is Get) {
      send_json(conn, 405, { "ok": false, "error": "GET required" })
      return
    }
    send_json(conn, 200, module_projections_json())
    return
  }
  if path == @town_contract.desktop_standing_watch_path() {
    if request.meth is Get {
      send_json(conn, 200, operator_requests_json())
      return
    }
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let application = @town_application.default_request_application(
      operator_policy_path(),
    )
    let result = application.submit_standing_watch(body.read_all().text()) catch {
      error => {
        send_json(conn, 400, { "ok": false, "error": "\{error}" })
        return
      }
    }
    send_json(conn, 200, result)
    return
  }
  if request.meth is Get && path == @town_contract.desktop_standing_goals_path() {
    let goals = match
      read_optional_json(state_root() + "/standing-goals.json") {
      Some(value) => value
      None => Json::array([])
    }
    send_json(conn, 200, goals)
    return
  }
  if path == @town_contract.desktop_evidence_book_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let application = @town_application.default_request_application(
      operator_policy_path(),
    )
    let result = application.queue_evidence_book(body.read_all().text()) catch {
      error => {
        send_json(conn, 400, { "ok": false, "error": "\{error}" })
        return
      }
    }
    send_json(conn, 200, result)
    return
  }
  if path == @town_contract.desktop_moonclaw_guide_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let (code, result) = moonclaw_guide_chat(body.read_all().text())
    send_json(conn, code, result)
    return
  }
  if path == @town_contract.desktop_book_registration_path() {
    if request.meth is Get {
      send_json(
        conn,
        200,
        ToJson::to_json(
          @moonbook.load_or_create_catalog(
            path=@moonbook.default_catalog_path(),
          ),
        ),
      )
      return
    }
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let application = @town_application.default_request_application(
      operator_policy_path(),
    )
    let result = application.register_existing_book(body.read_all().text()) catch {
      error => {
        send_json(conn, 400, { "ok": false, "error": "\{error}" })
        return
      }
    }
    send_json(conn, 200, result)
    return
  }
  if path == @town_contract.desktop_code_schedules_path() {
    if request.meth is Get {
      let state = @code_schedules.load_code_schedule_state() catch {
        error => {
          send_json(conn, 409, { "ok": false, "error": "\{error}" })
          return
        }
      }
      send_json(conn, 200, ToJson::to_json(state))
      return
    }
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let result = code_schedule_api_action(body.read_all().text()) catch {
      error => {
        let (code, message) = code_schedule_api_error_response("\{error}")
        send_json(conn, code, { "ok": false, "error": message })
        return
      }
    }
    send_json(conn, 200, result)
    return
  }
  if path == @town_contract.desktop_research_handoff_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    send_json(conn, 200, inspect_research_handoff(body.read_all().text()))
    return
  }
  if path == @town_contract.desktop_research_handoff_start_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    send_json(
      conn,
      200,
      run_research_handoff_action(body.read_all().text(), "start"),
    )
    return
  }
  if path == @town_contract.desktop_research_handoff_reconcile_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    send_json(
      conn,
      200,
      run_research_handoff_action(body.read_all().text(), "reconcile"),
    )
    return
  }
  if path == @town_contract.desktop_moonflow_research_start_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    send_json(
      conn,
      200,
      run_moonflow_research_action(body.read_all().text(), "start"),
    )
    return
  }
  if path == @town_contract.desktop_moonflow_research_reconcile_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    send_json(
      conn,
      200,
      run_moonflow_research_action(body.read_all().text(), "reconcile"),
    )
    return
  }
  if path == @town_contract.desktop_pack_bridge_path() {
    if !(request.meth is Get) {
      send_json(conn, 405, { "ok": false, "error": "GET required" })
      return
    }
    let snapshot = pack_bridge_snapshot() catch {
      error => {
        send_json(conn, 409, { "ok": false, "error": "\{error}" })
        return
      }
    }
    send_json(conn, 200, snapshot)
    return
  }
  if path == @town_contract.desktop_pack_projection_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let result = ingest_pack_bridge_projection(body.read_all().text()) catch {
      error => {
        send_json(conn, 409, { "ok": false, "error": "\{error}" })
        return
      }
    }
    send_json(conn, 200, result)
    return
  }
  if path == @town_contract.desktop_pack_candidate_path() {
    if reject_unsafe_operator_write(request, conn) {
      return
    }
    let result = submit_pack_bridge_candidate(body.read_all().text()) catch {
      error => {
        send_json(conn, 409, { "ok": false, "error": "\{error}" })
        return
      }
    }
    send_json(conn, 200, result)
    return
  }
  if request.meth is Get && path == "/operator-requests.json" {
    send_json(conn, 200, operator_requests_json())
    return
  }
  if request.meth is Get && path == "/watchers/index.json" {
    send_json(conn, 200, watcher_records_json())
    return
  }
  if request.meth is Get && serve_runtime_snapshot(conn, path) {
    return
  }
  if request.meth is Get && path.has_prefix("/book-output/") {
    let relative = path["/book-output/".length():].to_owned()
    if serve_book_output(conn, relative) {
      return
    }
  }
  if request.meth is Get && serve_static(request, conn, path) {
    return
  }
  send_json(conn, 404, { "ok": false, "error": "not found" })
}

///|
async fn main {
  let bind = env_value("MOONTOWN_DESKTOP_BIND").unwrap_or("127.0.0.1:17842")
  let hosted_webide = env_value("MOONTOWN_HOSTED_WEBIDE") == Some("true")
  if hosted_webide &&
    (
      env_value("MOONTOWN_PUBLIC_HOST") is Some(_) ||
      env_value("MOONSUITE_ROOT") != Some("/workspace")
    ) {
    raise Failure("hosted MoonTown requires a private per-user workspace")
  }
  if !bind.has_prefix("127.0.0.1:") &&
    !hosted_webide &&
    (
      env_value("MOONTOWN_PUBLIC_HOST") is None ||
      env_value("MOONTOWN_IDENTITY_ENDPOINT") is None ||
      env_value("MOONTOWN_IDENTITY_HOST") is None
    ) {
    raise Failure("non-loopback MoonTown requires the configured identity gate")
  }
  let settings = @system_settings_runtime.load_and_install_system_settings()
  let server = @http.Server(@socket.Addr::parse(bind), reuse_addr=true)
  println(
    "MoonTown desktop service ready; suite=\{@storage.moontown_active_workspace_root()}",
  )
  // Browsers fetch the entry, MoonBit bundle, styles, sprites, and runtime
  // snapshots concurrently. A single connection stalls bootstrap behind the
  // first keep-alive request, so allow a small bounded local connection pool.
  @async.with_task_group(group => {
    if env_value("MOONTOWN_DESKTOP_SCHEDULES") == Some("1") {
      group.spawn_bg(run_desktop_code_schedule_clock)
    }
    group.spawn_bg(() => {
      for ;; {
        let processed = @hackathon.process_next_competition_benchmark() catch {
          _ => false
        }
        if !processed {
          @async.sleep(1000)
        }
      }
    })
    server.run_forever(
      handle_request,
      max_connections=settings.http_max_connections,
    )
  })
}
