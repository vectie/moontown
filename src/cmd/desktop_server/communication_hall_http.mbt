///|
let communication_hall_prefix = "/api/communication-hall/"

///|
enum CommunicationHallRead {
  HallSessions(String)
  HallManifest(String, String)
  HallEvents(String, String, Int32)
  HallInbox(String, String, String, Int32)
}

///|
fn communication_hall_cursor(text : String) -> Int32? {
  guard re"^[0-9]{1,5}$".execute(text) is Some(_) else { return None }
  Some(@string.parse_int(text)) catch {
    _ => None
  }
}

///|
fn communication_hall_route(path : String) -> CommunicationHallRead? {
  guard path.has_prefix(communication_hall_prefix) else { return None }
  let parts = path[communication_hall_prefix.length():].split("/").to_array()
  match parts {
    [building, "sessions"] if @communication_hall.valid_id(building.to_owned()) =>
      Some(HallSessions(building.to_owned()))
    [building, "sessions", id] if @communication_hall.valid_id(
        building.to_owned(),
      ) &&
      @communication_hall.valid_id(id.to_owned()) =>
      Some(HallManifest(building.to_owned(), id.to_owned()))
    [building, "sessions", id, "events", cursor] if @communication_hall.valid_id(
        building.to_owned(),
      ) &&
      @communication_hall.valid_id(id.to_owned()) &&
      communication_hall_cursor(cursor.to_owned()) is Some(after) =>
      Some(HallEvents(building.to_owned(), id.to_owned(), after))
    [building, "sessions", id, "inbox", actor, cursor] if @communication_hall.valid_id(
        building.to_owned(),
      ) &&
      @communication_hall.valid_id(id.to_owned()) &&
      @communication_hall.valid_id(actor.to_owned()) &&
      communication_hall_cursor(cursor.to_owned()) is Some(after) =>
      Some(
        HallInbox(building.to_owned(), id.to_owned(), actor.to_owned(), after),
      )
    _ => None
  }
}

///|
async fn communication_hall_read(route : CommunicationHallRead) -> Json? {
  match route {
    HallSessions(building) =>
      Some({
        "building_id": building,
        "sessions": @communication_hall.list(building),
      })
    HallManifest(building, id) =>
      @communication_hall.load(building, id).map(@communication_hall.manifest)
    HallEvents(building, id, cursor) =>
      @communication_hall.load(building, id).map(session => {
        @communication_hall.event_page(session, cursor)
      })
    HallInbox(building, id, actor, cursor) =>
      @communication_hall.load(building, id).bind(session => {
        @communication_hall.inbox_page(session, actor, cursor)
      })
  }
}

///|
async fn handle_communication_hall(
  request : @http.Request,
  path : String,
  conn : @http.ServerConnection,
) -> Bool {
  guard path.has_prefix(communication_hall_prefix) else { return false }
  guard request.meth is Get else {
    send_json(conn, 405, {
      "error": "The communication hall is read-only over HTTP",
    })
    return true
  }
  guard communication_hall_route(path) is Some(route) else {
    send_json(conn, 404, { "error": "Unknown communication hall endpoint" })
    return true
  }
  let output = communication_hall_read(route) catch {
    _ => {
      send_json(conn, 503, {
        "error": "The communication session could not be read",
      })
      return true
    }
  }
  match output {
    Some(body) => send_json(conn, 200, body)
    None => send_json(conn, 404, { "error": "Communication session not found" })
  }
  true
}
