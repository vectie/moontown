///|
async test "an explicit room survives legacy edits and never follows the wording" {
  let root = @fs.tmpdir(prefix="neighborhood-room-")
  defer @fs.rmdir(root, recursive=true)
  let path = root + "/state.json"
  let draft = event_draft()
  guard draft is Object(values) else { fail("fixture") }
  values["place_id"] = "unknown-room"
  reject(path, "save-event", draft, Some("host"), "invalid", host=true)
  values["place_id"] = "future-center-g3"
  ignore(call(path, "save-event", draft, Some("host"), host=true))
  let updated = call(path, "save-event", event_draft(), Some("host"))
  assert_true(
    updated
    is {
      "mine": { "events": [{ "place_id": String("future-center-g3"), .. }], .. },
      ..
    },
  )
  values["place_id"] = ""
  values["location"] = "未来中心 G 座三层"
  let detached = call(path, "save-event", draft, Some("host"))
  assert_true(
    detached
    is { "mine": { "events": [{ "place_id": String(""), .. }], .. }, .. },
  )
}
