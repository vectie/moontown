///|
async fn main {
  match @env.args() {
    [_, source] => {
      let session : @communication_hall.HallSession = @json.from_json(
        @json.parse(@fs.read_file(source).text()),
      )
      let count = @communication_hall.publish(session)
      println(
        "Published \{session.building_id}/\{session.id} at event \{count}",
      )
    }
    [_, "append", building, session, after, source] => {
      let events : Array[@communication_hall.HallEvent] = @json.from_json(
        @json.parse(@fs.read_file(source).text()),
      )
      let count = @communication_hall.append(
        building,
        session,
        @string.parse_int(after),
        events,
      )
      println("Published \{building}/\{session} at event \{count}")
    }
    _ =>
      fail(
        "Usage: communication_hall_writer SESSION_JSON | append BUILDING SESSION AFTER EVENTS_JSON",
      )
  }
}
