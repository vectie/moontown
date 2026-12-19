///|
async test "Shanghai decision windows preserve the upgrade day and rotate at 17:00 only" {
  let root = @fs.tmpdir(prefix="decision-days")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let sunset = 1797757200L // 2026-12-20 17:00:00 UTC+8
  assert_eq(decision_day(root, now=sunset - 1L), "2026-12-19")
  assert_eq(decision_day(root, now=sunset), "2026-12-20")
  let ledger = root + "/commons/live/budget-2026-12-20.json"
  persist(ledger, "[\"existing\"]")
  for offset in [-60000L, -1L, 0L, 25200L, 86399L] {
    assert_eq(decision_day(root, now=sunset + offset), "2026-12-20")
  }
  assert_eq(decision_day(root, now=sunset + 86400L), "2026-12-21")
  assert_eq(shanghai_clock(sunset + 25200L).0, "2026-12-21")
  assert_eq(@fs.read_file(ledger).text(), "[\"existing\"]")
}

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
async test "nine residents can all start before any finishes and recover without double charging" {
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
    limit: research_budget(None),
    close_team: [],
  }
  let ledger = root + "/commons/live/budget-" + decision_day(root) + ".json"
  let used = Array::makei(711, i => "previous-" + i.to_string())
  resident_write(ledger, ToJson::to_json(used).stringify())
  // Hold every job open until all nine have independently reserved a slot.
  let arrived : Set[String] = Set([])
  let ready = @async.Semaphore(9, initial_value=0)
  @async.with_timeout(3000, () => {
    @async.with_task_group(group => {
      start_residents(group, i => {
        let name = study_voice(i)
        let s = begin_wake(initial_life(name), "arrival", h.day, 0)
        assert_true(reserve_wake(h, s))
        arrived.insert(name)
        if arrived.length() == 9 {
          for _ in 0..<9 {
            ready.release()
          }
        }
        ready.acquire()
        assert_true(reserve_wake(h, read_life(root, name)))
        let row = live_post(name, name, "", "ask")
        publish_wake(h, row)
        publish_wake(h, row)
      })
    })
  })
  assert_eq(h.log.length(), 9)
  assert_eq(read_daily(root + "/commons/log.json"), Json::array(h.log))
  let next = begin_wake(read_life(root, "A"), "explore", h.day, 9)
  assert_false(reserve_wake(h, next))
  guard read_daily(ledger) is Array(keys) else { fail("missing ledger") }
  assert_eq(keys.length(), 720)
  // The old ledger rolled over during an in-flight job. The cursor is
  // still reserved, even if the calendar changed after a blocked reply.
  resident_write(ledger, "[]")
  let saved = read_life(root, "A")
  save_life(root, { ..saved, status: "blocked", })
  assert_true(reserve_wake(h, begin_wake(saved, "resume", "new day", 9)))
  assert_eq(read_daily(ledger), Json::array([]))
  assert_true(reserve_wake(h, next))
  assert_eq(read_daily(ledger), Json::array([Json::string(next.folder)]))
}

///|
test "Phase 22 passive cursors get one independent search per sealed market day" {
  let before = begin_wake(initial_life("A"), "arrival", "day", 1)
  let policy : Wake = {
    on: ["reply", "evidence"],
    after_minutes: 0,
    intent: "missing source",
  }
  let old = ToJson::to_json(sleeping(before, policy, 1))
  guard old is Object(fields) else { fail("cursor") }
  fields.remove("sought")
  let restored : Life = @json.from_json(old)
  assert_eq(seek_reason(restored, "day"), Some("seek"))
  let job = begin_wake(restored, "seek", "day", 1)
  let resumed = begin_wake(job, "resume", "later", 9)
  assert_eq(resumed.sought, Some("day"))
  let done = sleeping(resumed, policy, 2)
  let restart : Life = @json.from_json(ToJson::to_json(done))
  assert_eq(seek_reason(restart, "day"), None)
  let after_reply = sleeping(begin_wake(restart, "reply", "day", 2), policy, 3)
  assert_eq(seek_reason(after_reply, "day"), None)
  assert_eq(seek_reason(after_reply, "later"), Some("seek"))
  for
    wake in [
      { ..policy, on: [], },
      { ..policy, intent: "", },
      { ..policy, on: ["close", "reply"], },
      { ..policy, after_minutes: 50, },
    ] {
    assert_eq(seek_reason(sleeping(before, wake, 1), "day"), None)
  }
  assert_eq(seek_reason({ ..restored, status: "blocked", }, "day"), None)
}

///|
test "seeking evidence can skip a gap without repeating it or silencing new facts" {
  let wake : Wake = {
    on: ["result", "reply", "evidence"],
    after_minutes: 0,
    intent: "seek",
  }
  let s = sleeping(begin_wake(initial_life("A"), "seek", "day", 0), wake, 0)
  let log = [
    live_post("A", "x", "", "empty"),
    live_post("A", "y", "", "blocked"),
    live_post("A", "z", "", "unavailable"),
  ]
  assert_eq(wake_reason(s, log, "day", 1000), None)
  assert_eq(seek_reason(s, "day"), None)
  log.push(live_post("B", "msg", "x", "ask"))
  assert_eq(wake_reason(s, log, "day", 1001), Some("reply"))
  assert_eq(
    wake_reason(s, [live_post("A", "x", "", "leads")], "day", 1001),
    Some("result"),
  )
}

///|
async test "idle polling after a skipped search consumes no budget, even after restart" {
  let root = @fs.tmpdir(prefix="seek-idle")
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
    limit: 1,
    close_team: [],
  }
  let wake : Wake = {
    on: ["reply"],
    after_minutes: 0,
    intent: "no observation available",
  }
  let state = sleeping(
    begin_wake(initial_life("B"), "seek", "day", 0),
    wake,
    100,
  )
  save_life(root, state)
  let restored = read_life(root, "B")
  for _ in 0..<3 {
    let checked = live_tick(h, 1, restored)
    assert_eq(ToJson::to_json(checked), ToJson::to_json(state))
  }
  assert_eq(@fs.readdir(root + "/commons/live"), ["B.json"])
}

///|
async test "transfer only a cited inspected version to the coder, never the thread or an unverified source" {
  let dir = @fs.tmpdir(prefix="town-handoff")
  defer @fs.rmdir(dir, recursive=true)
  let tool : Json = {
    "entry": "report",
    "moonbit": "pub fn report() { [] }",
    "metrics": ["other"],
  }
  let version = sha(tool.stringify())
  let plan : Json = {
    "action": "code",
    "implementation": "extend " + version,
    "parent": "checked",
  }
  let entry = (id : String, definition : Json) => {
    (
      {
        "public": {
          "status": "inspected",
          "id": id,
          "why": "private notes",
          "measurement": { "version": version, "definition": definition },
        },
      } : Json)
  }
  let old = coding_prompt(plan).unwrap()
  let history = [entry("checked", tool)]
  let complete = implementation_prompt(dir, plan, history).unwrap()
  assert_true(complete.contains("pub fn report"))
  assert_false(complete.contains("private notes"))
  assert_false(complete.contains("other"))
  assert_eq(implementation_prompt(dir, plan, [entry("other", tool)]), Some(old))
  assert_eq(
    implementation_prompt(dir, plan, [
      entry("checked", { "entry": "report", "moonbit": "changed" }),
    ]),
    Some(old),
  )
  let other : Json = {
    "action": "code",
    "implementation": "different",
    "parent": "checked",
  }
  assert_eq(implementation_prompt(dir, other, history), coding_prompt(other))
  daily_dir(dir + "/implement-" + sha(old))
  assert_eq(implementation_prompt(dir, plan, history), Some(old))
  assert_true(
    code_refusal({ "moonbit": "// 缺少原工具\n // fn report() " })
    is Some(_),
  )
  assert_eq(code_refusal({ "moonbit": "///|\npub fn report() { [] }" }), None)
}
