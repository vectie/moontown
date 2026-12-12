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

///|
async test "a demonstration is explicit, survives an older editor and can be removed" {
  let root = @fs.tmpdir(prefix="neighborhood-demo-")
  defer @fs.rmdir(root, recursive=true)
  let path = root + "/state.json"
  let draft = event_draft()
  guard draft is Object(values) else { fail("fixture") }
  values["equipment"] = "https://elsewhere.invalid/"
  reject(path, "save-event", draft, Some("host"), "invalid", host=true)
  values["equipment"] = "ST-01"
  ignore(call(path, "save-event", draft, Some("host"), host=true))
  let old = call(path, "save-event", event_draft(), Some("host"))
  assert_true(
    old is { "mine": { "events": [{ "equipment": "ST-01", .. }], .. }, .. },
  )
  values["equipment"] = ""
  let next = call(path, "save-event", draft, Some("host"))
  assert_true(
    next is { "mine": { "events": [{ "equipment": "", .. }], .. }, .. },
  )
}

///|
async test "the shop never routes to an unpublished, cancelled or expired event" {
  let root = @fs.tmpdir(prefix="neighborhood-visit-")
  defer @fs.rmdir(root, recursive=true)
  let path = root + "/state.json"
  assert_eq(@neighborhood.published_destination(path, "walk", 10UL), None)
  published_event(path)
  assert_true(
    @neighborhood.published_destination(path, "walk", 11UL)
    is Some({ "id": "walk", "section": "events", .. }),
  )
  assert_eq(@neighborhood.published_destination(path, "walk", 2000UL), None)
  ignore(
    call(path, "cancel-event", { "event_id": "walk" }, Some("host"), now=500UL),
  )
  assert_eq(@neighborhood.published_destination(path, "walk", 501UL), None)
}
