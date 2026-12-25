///|
fn pending_question() -> Life {
  let s = sleeping(
    begin_wake(initial_life("A"), "result", "day", 1),
    { on: ["reply", "close"], after_minutes: 0, intent: "original question", },
    1,
  )
  { ..s, read_at: Some(0), }
}

///|
test "a prior close subscriber can explore again without inventing market days" {
  let old = ToJson::to_json(pending_question())
  guard old is Object(fields) else { fail("old") }
  fields.remove("agenda")
  let s : Life = @json.from_json(old)
  let log = [live_post("A", "first", "", "ask")]
  assert_eq(initiative(s, log, 5), Some("explore"))
  let idle = sleeping(s, { on: [], after_minutes: 0, intent: "", }, 5)
  assert_eq(initiative(idle, log, 5), None)
  let job = begin_wake(s, "explore", "day", 1)
  let plan : Json = { "action": "pass", "wake": { "explore_minutes": 1440 } }
  let done = finish_interest(job, idle.wake, plan, Json::null(), log, 5)
  assert_eq(done.wake.intent, "original question")
  let restored : Life = @json.from_json(ToJson::to_json(done))
  assert_eq(initiative(restored, log, 124), None)
  assert_eq(initiative(restored, log, 125), Some("explore"))
  assert_eq(wake_reason(restored, log, "day", 125), None)
  assert_eq(wake_reason(restored, log, "next", 6), Some("close"))
  let a = restored.agenda.unwrap()
  let long = { ..restored, agenda: Some({ ..a, explore_at: 1445, }), }
  assert_eq(restore_interests(long).agenda.unwrap().explore_at, 125)
  assert_eq(
    initiative({ ..restored, status: "blocked", }, log, 125),
    Some("explore"),
  )
}

///|
test "a parked reply restores its owner and parks the other timer across restart" {
  let log = [live_post("A", "first", "", "ask")]
  let next = live_post("A", "second", "", "report")
  let job = begin_wake(pending_question(), "explore", "day", 1)
  let later : Wake = {
    on: ["close"],
    after_minutes: 45,
    intent: "second question",
  }
  let done = finish_interest(
    job,
    later,
    {
      "action": "code",
      "parent": "",
      "wake": { "explore_minutes": 32, "read_minutes": 60 },
    },
    next,
    log,
    100,
  )
  let restart : Life = @json.from_json(ToJson::to_json(done))
  assert_eq(restart.agenda.unwrap().active, "second")
  assert_eq(restart.agenda.unwrap().waiting.length(), 1)
  assert_eq(restart.agenda.unwrap().waiting[0].anchor, "first")
  assert_eq(restart.agenda.unwrap().explore_at, 132)
  log.push(next)
  let context = with_interests(restart, log, { "board": [{ "id": "second" }] })
  assert_true(
    context
    is {
      "board": [_, { "id": "first", .. }],
      "active": "second",
      "interests": [{ "anchor": "first", .. }],
      ..
    },
  )
  log.push(live_post("B", "reaction", "first", "report"))
  let focused = ready_interest(restart, log, "day", 102, [])
  assert_eq(focused.wake.intent, "original question")
  assert_eq(wake_reason(focused, log, "day", 102), Some("reply"))
  let follow = begin_wake(focused, "reply", "day", log.length())
  let done = finish_interest(
    follow,
    focused.wake,
    { "action": "pass", "wake": { "explore_minutes": 90 } },
    Json::null(),
    log,
    103,
  )
  assert_eq(done.agenda.unwrap().explore_at, 132)
  assert_eq(wake_reason(done, log, "day", 104), None)
  let due = ready_interest(done, log, "day", 145, [])
  assert_eq(due.wake.intent, "second question")
  assert_eq(due.read_at, Some(160))
  assert_eq(wake_reason(due, log, "day", 145), Some("timer"))
  assert_eq(ready_interest(follow, log, "day", 160, []).folder, follow.folder)
}

///|
test "exchange coalesces peer work, excludes own output and consumes only the prefix read" {
  let log = [live_post("A", "first", "", "ask")]
  let job = begin_wake(pending_question(), "explore", "day", 1)
  let plan : Json = { "action": "pass", "wake": {} }
  let first = finish_interest(job, job.wake, plan, Json::null(), log, 10)
  log.push(live_post("A", "own", "", "idea"))
  log.push(live_post("B", "no", "", "duplicate"))
  log.push(live_post("C", "no2", "", "empty"))
  assert_eq(initiative(first, log, 40), None)
  log.push(live_post("B", "read", "", "idea"))
  assert_eq(initiative(first, log, 39), None)
  assert_eq(initiative(first, log, 40), Some("exchange"))
  let exchange = begin_wake(first, "exchange", "day", log.length())
  let second = finish_interest(
    exchange,
    exchange.wake,
    plan,
    Json::null(),
    log,
    41,
  )
  assert_eq(initiative(second, log, 71), None)
  log.push(live_post("C", "during", "", "report"))
  assert_eq(initiative(second, log, 71), Some("exchange"))
  assert_eq(initiative({ ..second, reason: "mayor_pause", }, log, 75), None)
}

///|
test "a single active author cannot crowd out another hypothesis or expose private notes" {
  let source : Json = {
    "by": "C",
    "private": "do not share",
    "public": {
      "by": "C",
      "id": "seed",
      "status": "idea",
      "topic": "cause",
      "refute": "test",
      "need": "source",
      "measurement": {
        "variable": "cost",
        "definition": "price minus fee",
        "boundary": "proposal",
        "source": { "url": "paper", "abstract": "long text" },
      },
    },
  }
  let log = [source, live_post("B", "b", "", "ask")]
  for j in 0..<16 {
    log.push(live_post("A", j.to_string(), "", "idea"))
  }
  log.push(live_post("A", "drop", "15", "drop"))
  let cards = exchange_board(log)
  assert_eq(cards.length(), 3)
  assert_true(cards[0] is { "id": "14", .. })
  assert_true(
    cards[2]
    is {
      "id": "seed",
      "refute": "test",
      "measurement": {
        "variable": "cost",
        "source": { "url": "paper", .. },
        ..
      },
      ..
    },
  )
  assert_false(cards[2].stringify().contains("long text"))
  assert_false(cards[2].stringify().contains("do not share"))
  assert_true(source.stringify().contains("long text"))
}

///|
test "a citation, explicit adaptation and reproduced result have different counts" {
  let log = [live_post("B", "origin", "", "ask")]
  let plan : Json = { "parent": "origin", "change": "change definition" }
  assert_eq(peer_change(plan, log, "B"), None)
  assert_eq(peer_change(plan, [], "A"), None)
  assert_eq(peer_change(plan, log, "A"), Some("change definition"))
  log.push(live_post("A", "cite", "origin", "ask"))
  log.push({
    "public": {
      "id": "follow",
      "parent": "origin",
      "by": "C",
      "status": "ask",
      "change": "new method",
    },
  })
  log.push({
    "public": {
      "id": "blocked",
      "parent": "origin",
      "by": "C",
      "status": "blocked",
      "change": "broken",
    },
  })
  assert_true(
    open_counts(log)
    is {
      "cross_resident": [_, _, _],
      "peer_followups": [_],
      "peer_distinct_results": 0,
      ..
    },
  )
  log.push({
    "public": {
      "id": "measure",
      "parent": "follow",
      "by": "C",
      "status": "report",
      "measurement": { "result": "hash" },
    },
  })
  log.push({
    "public": {
      "id": "repeat",
      "parent": "measure",
      "by": "C",
      "status": "replayed",
    },
    "result": "hash",
  })
  log.push({
    "public": {
      "id": "citeonly",
      "parent": "measure",
      "by": "A",
      "status": "replayed",
    },
    "result": "unrelated",
  })
  assert_true(
    open_counts(log)
    is { "peer_followups": [_], "peer_distinct_results": 1, .. },
  )
}

///|
async test "decision 720 can resume after restart and decision 721 waits" {
  let root = @fs.tmpdir(prefix="interest-budget")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let h : Habitat = {
    root,
    log: [],
    roles: {},
    updates: [],
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    day: "day",
    limit: research_budget(None),
    close_team: [],
  }
  let ledger = root + "/commons/live/budget-" + decision_day(root) + ".json"
  let used : Array[String] = Array::makei(719, i => "previous-" + i.to_string())
  resident_write(ledger, ToJson::to_json(used).stringify())
  let s = { ..pending_question(), due: 900, }
  let job = begin_wake(s, "explore", "day", 1)
  assert_true(reserve_wake(h, job))
  let failed = { ..job, status: "retry", retry_at: Some(80), }
  save_life(root, failed)
  let restart = read_life(root, "A")
  assert_eq(wake_reason(restart, [], "day", 79), None)
  assert_eq(wake_reason(restart, [], "day", 80), Some("resume"))
  let resumed = begin_wake(restart, "resume", "day", 1)
  assert_eq(resumed.due, 900)
  assert_eq(resumed.folder, job.folder)
  assert_true(reserve_wake(h, resumed))
  assert_false(reserve_wake(h, begin_wake(resumed, "explore", "day", 1)))
  guard read_daily(ledger) is Array(keys) else { fail("budget") }
  assert_eq(keys.length(), 720)
  assert_eq(read_life(root, "A").folder, job.folder)
}

///|
test "an unrelated local result does not wake a parked measurement" {
  let log = [live_post("A", "first", "", "ask")]
  let prior : Wake = { on: ["result"], after_minutes: 0, intent: "earlier", }
  let job = begin_wake(
    { ..pending_question(), wake: prior, },
    "explore",
    "day",
    1,
  )
  let next = live_post("A", "second", "", "report")
  let state = finish_interest(
    job,
    { on: ["close"], after_minutes: 0, intent: "later", },
    { "action": "code", "parent": "", "wake": {} },
    next,
    log,
    100,
  )
  log.push(next)
  let chosen = ready_interest(state, log, "day", 108, [])
  assert_eq(chosen.agenda.unwrap().active, "second")
  assert_eq(wake_reason(chosen, log, "day", 108), None)
}

///|
test "expired reading clocks coalesce across restart without silencing the active question" {
  let s = { ..pending_question(), reason: "browse", }
  let next = coalesce_idle(
    s,
    { "action": "pass", "wake": { "read_minutes": 30 } },
    100,
  )
  let restored : Life = @json.from_json(ToJson::to_json(next))
  assert_eq(restored.wake.intent, s.wake.intent)
  let log = [live_post("A", "old", "", "idea")]
  let fresh = [..log, live_post("B", "new", "", "report")]
  for reason in ["browse", "scout", "explore", "seek"] {
    assert_true(repeated_idle(restored, reason, "day", log, 129))
    assert_false(repeated_idle(restored, reason, "day", log, 130))
    assert_false(repeated_idle(restored, reason, "day", fresh, 101))
    assert_false(repeated_idle(restored, reason, "new", log, 101))
  }
  for
    reason in [
      "timer", "reply", "read", "case_reply", "followup", "close", "resume",
    ] {
    assert_false(repeated_idle(restored, reason, "day", log, 101))
  }
}

///|
test "a failed search does not reopen the catalog after a settlement" {
  let quiet = coalesce_idle(
    { ..pending_question(), reason: "case_update", },
    { "action": "pass", "wake": {} },
    100,
  )
  let rows = [
    live_post("A", "old", "", "idea"),
    live_post("G", "lookup", "", "empty"),
    Json::null(),
    live_post("C", "retry", "", "duplicate"),
  ]
  assert_true(repeated_idle(quiet, "seek", "day", rows, 101))
  assert_false(repeated_idle(quiet, "case_update", "day", rows, 101))
  rows.push(live_post("G", "next", "", "leads"))
  assert_false(repeated_idle(quiet, "seek", "day", rows, 101))
}
