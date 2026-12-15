///|
fn live_post(
  by : String,
  id : String,
  parent : String,
  status : String,
) -> Json {
  {
    "by": by,
    "public": {
      "by": by,
      "id": id,
      "parent": parent,
      "day": "2026-12-15",
      "topic": "Q",
      "why": "same",
      "status": status,
      "measurement": Json::null(),
    },
  }
}

///|
test "receiving a reply during research survives publication, sleep and restart" {
  let log = [live_post("A", "a", "", "ask")]
  let active = begin_wake(initial_life("A"), "arrival", "day", log.length())
  let restart : Life = @json.from_json(ToJson::to_json(active))
  assert_eq(wake_reason(restart, log, "day", 1), Some("resume"))
  let job = begin_wake(restart, "resume", "later", 14)
  assert_eq(job.folder, active.folder)
  assert_eq(job.seen, 1)
  assert_eq(job.day, "day")
  let rule : Wake = { on: ["reply"], after_minutes: 0, intent: "", }
  let resting = sleeping(job, rule, 1)
  log.push(live_post("A", "a1", "a", "ask"))
  log.push(live_post("C", "c", "", "ask"))
  assert_eq(wake_reason(resting, log, "later", 4000), None)
  log.push(live_post("B", "b", "a", "ask"))
  assert_eq(wake_reason(resting, log, "day", 2), Some("reply"))
  let caught = sleeping(
    begin_wake(resting, "reply", "day", log.length()),
    rule,
    3,
  )
  assert_eq(wake_reason(caught, log, "day", 5), None)
}

///|
test "residents choose a timer, measurements, questions, new close or indefinite sleep separately" {
  let s = begin_wake(initial_life("C"), "arrival", "day", 0)
  let rest = sleeping(
    s,
    { on: ["result"], after_minutes: 10, intent: "read", },
    100,
  )
  assert_eq(wake_reason(rest, [], "day", 109), None)
  assert_eq(wake_reason(rest, [], "day", 110), Some("timer"))
  let report = [live_post("C", "new", "", "report")]
  assert_eq(wake_reason(rest, report, "day", 101), Some("result"))
  let witness = sleeping(
    initial_life("B"),
    { on: ["evidence", "close"], after_minutes: 0, intent: "", },
    100,
  )
  assert_eq(wake_reason(witness, report, "", 101), Some("evidence"))
  assert_eq(wake_reason(witness, [], "tomorrow", 101), Some("close"))
  let quiet = sleeping(s, { on: [], after_minutes: 0, intent: "", }, 1)
  assert_eq(wake_reason(quiet, report, "tomorrow", 999), None)
  let ask = sleeping(
    s,
    { on: ["question"], after_minutes: 0, intent: "", },
    100,
  )
  assert_eq(
    wake_reason(ask, [live_post("B", "q", "", "ask")], "day", 102),
    Some("question"),
  )
}

///|
test "existing tracking and wiki changes route back to their owner without a discussion" {
  let events = incoming_updates(
    [live_post("A", "a", "", "replayed"), live_post("B", "b", "", "leads")],
    "new",
    [
      { "id": "a", "at": "new", "new_outcomes": 1 },
      { "id": "b", "at": "old", "new_outcomes": 3 },
    ],
    [
      { "parent": "a", "day": "new", "leads_only": [] },
      { "parent": "b", "day": "new", "leads_only": ["paper"] },
    ],
  )
  assert_eq(events.length(), 2)
  for
    (name, reason) in [
      ("A", Some("settlement")),
      ("B", Some("wiki")),
      ("C", None),
    ] {
    let s = sleeping(
      initial_life(name),
      { on: ["reply"], after_minutes: 0, intent: "", },
      100,
    )
    assert_eq(external_reply(s, "new", events), reason)
    assert_eq(external_reply({ ..s, day: "new", }, "new", events), None)
  }
}

///|
test "Mayor cannot assign a question and holds only one repeated self trigger" {
  let rows = [live_post("A", "a", "", "ask"), live_post("A", "b", "", "ask")]
  let s = initial_life("A")
  assert_eq(quiet_once(s, "timer", rows), None)
  rows.push(live_post("A", "c", "", "ask"))
  guard quiet_once(s, "timer", rows) is Some(key) else { fail("no hold") }
  assert_eq(quiet_once({ ..s, held: key, }, "timer", rows), None)
  assert_eq(quiet_once(s, "reply", rows), None)
  assert_eq(quiet_once(s, "close", rows), None)
  assert_eq(quiet_once(initial_life("B"), "timer", rows), None)
}

///|
test "coding may supply source but cannot replace examples, decision, window, or wake plan" {
  let plan : Json = {
    "action": "code",
    "topic": "q",
    "why": "w",
    "need": "",
    "refute": "r",
    "parent": "",
    "history": 6,
    "h": 1,
    "split": "positive",
    "implementation": "constant",
    "examples": [1, 1],
    "wake": { "on": ["result"], "after_minutes": 0, "intent": "see" },
  }
  let shared : Json = { "board": [] }
  assert_true(valid_intent(plan, shared))
  let x = attach_implementation(plan, {
    "moonbit": "src",
    "history": 55,
    "examples": [0, 0],
    "action": "pass",
    "wake": {},
  })
  assert_true(
    x
    is {
      "action": "code",
      "moonbit": "src",
      "history": 6,
      "examples": [1, 1],
      "wake": { "on": ["result"], .. },
      ..
    },
  )
  assert_false(valid_intent(x, shared))
  assert_false(
    valid_intent(
      {
        "action": "pass",
        "why": "w",
        "wake": { "on": [], "after_minutes": 1, "intent": "" },
      },
      shared,
    ),
  )
  assert_false(
    valid_intent(
      {
        "action": "drop",
        "why": "w",
        "refute": "r",
        "need": "",
        "topic": "q",
        "parent": "",
        "wake": { "on": [], "after_minutes": 0, "intent": "" },
      },
      shared,
    ),
  )
}

///|
test "catalog references are exact and reports are never selectable for predictions" {
  let data : Json = {
    "library": [
      { "version": "a", "entry": "score" },
      { "version": "b", "entry": "report" },
    ],
  }
  assert_true(library_request({ "action": "test", "version": "a" }, data))
  assert_true(library_request({ "action": "use", "version": "b" }, data))
  assert_true(library_request({ "action": "inspect", "version": "a" }, data))
  assert_false(library_request({ "action": "test", "version": "b" }, data))
  assert_false(library_request({ "action": "use", "version": "missing" }, data))
  assert_false(
    library_request(
      { "action": "test", "version": "a", "moonbit": "fake" },
      data,
    ),
  )
}

///|
async test "simultaneous publication and recovery reserve one decision and one log record per job" {
  let root = @fs.tmpdir(prefix="live-")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let h : Habitat = {
    root,
    log: [],
    roles: Json::null(),
    updates: [],
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    day: "day",
    limit: 2,
  }
  @async.with_task_group(group => {
    for name in ["A", "B"] {
      group.spawn_bg(() => {
        let s = begin_wake(initial_life(name), "arrival", h.day, 0)
        assert_true(reserve_wake(h, s))
        assert_true(reserve_wake(h, read_life(root, name)))
        let row = live_post(name, name, "", "ask")
        publish_wake(h, row)
        publish_wake(h, row)
      })
    }
  })
  assert_eq(h.log.length(), 2)
  assert_eq(read_daily(root + "/commons/log.json"), Json::array(h.log))
  assert_false(
    reserve_wake(h, begin_wake(initial_life("C"), "arrival", h.day, 2)),
  )
}
