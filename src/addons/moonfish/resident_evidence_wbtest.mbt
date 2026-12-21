///|
async test "all local reopens an interrupted cloud wake without rewriting it or charging another decision" {
  let root = @fs.tmpdir(prefix="local-wake")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let fixture = split_fixture(root)
  guard fixture.roles is Object(roles) else { fail("fixture") }
  roles["emergence"] = "fixture"
  let day = decision_day(root)
  let old = begin_wake(initial_life("A"), "followup", day, 0)
  let dir = root + "/commons/" + old.folder
  daily_dir(dir)
  let previous : Json = { "emergence": "gpt-old" }
  persist(dir + "/roles.json", previous.stringify())
  let now = cutover_wake(fixture, old, day)
  assert_eq(now.serial, old.serial + 1)
  assert_true(reserve_wake(fixture, now))
  assert_eq(read_daily(dir + "/roles.json"), previous)
  assert_eq(cutover_wake(fixture, now, day).folder, now.folder)
  assert_true(charge_decision(fixture, "close"))
  assert_false(@fs.exists(root + "/commons/live/budget-" + day + ".json"))
}

///|
test "snapshot tools receive only the supplied view and hide full bodies until selected" {
  let pages = Map([])
  let material : Json = {
    "shared": {
      "board": [{ "id": "abc", "topic": "t", "why": "full-text" }],
      "thread": { "question": "q", "inputs": [1] },
    },
    "your_recent_pages": ["private"],
  }
  let view = evidence_material(material, pages)
  assert_false(view.stringify().contains("full-text"))
  assert_false(view.stringify().contains("private"))
  assert_true(pages["board/1"] is { "why": "full-text", .. })
  assert_eq(pages["thread/inputs"], [1])
  assert_eq(pages["book/1"], "private")
  assert_eq(pages.length(), 3)
}

///|
test "a model call awaiting a tool result is not a finished exchange" {
  let events : Array[Json] = [
    { "desc": { "msg": "UserMessage" } },
    { "desc": { "msg": "AssistantMessage", "tool_calls": [{ "id": "call" }] } },
  ]
  assert_eq(local_exchanges(events, 0), 0)
  events.push({ "desc": { "msg": "PostToolCall" } })
  events.push({ "desc": { "msg": "AssistantMessage", "tool_calls": [] } })
  assert_eq(local_exchanges(events, 0), 1)
}
