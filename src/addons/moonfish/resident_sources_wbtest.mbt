///|
async test "live residents have nine distinct Books, no invented historical case and complete watch coverage" {
  let root = @fs.tmpdir(prefix="live-roster")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let books : Set[String] = Set([])
  let rows : Array[Json] = []
  for i, name in research_residents {
    assert_eq(study_voice(i), name)
    books.insert(study_book(root, i))
    rows.push(live_post(name, "id-" + name, "", "leads"))
    if i >= 3 {
      assert_eq(open_personal(root, i), "")
    }
  }
  assert_eq(books.length(), 9)
  assert_eq(desk_watches(rows).length(), 9)
  guard open_status(root) is { "residents": Array(states), .. } else {
    fail("missing")
  }
  assert_eq(states.length(), 9)
  assert_true(states[8] is { "name": "I", "status": "new", .. })
  let readers = peer_board(initial_life("I"), rows)
  assert_eq(readers.length(), 8)
  assert_false(readers.any(c => c is { "by": "I", .. }))
  assert_true(readers.any(c => c is { "by": "A", .. }))
  assert_true(readers.any(c => c is { "by": "H", .. }))
}

///|
test "external evidence has its own deadline, independent of an idle topic and peer chatter" {
  let log = [
    live_post("A", "a", "", "report"),
    live_post("A", "b", "a", "report"),
  ]
  let s = { ..pending_question(), day: "2026-12-15", seen: 2, }
  let prior = {
    ..s,
    agenda: Some({ ..agenda_for(s, log), explore_at: 200, listen_at: 90, }),
  }
  assert_eq(initiative(prior, log, 2), Some("scout"))
  let working = begin_wake(prior, "scout", s.day, 2)
  let pass : Json = { "action": "pass", "wake": { "source_minutes": 35 } }
  let parked = finish_interest(working, s.wake, pass, Json::null(), log, 4)
  let restart : Life = @json.from_json(ToJson::to_json(parked))
  assert_eq(initiative(restart, log, 38), None)
  log.push(live_post("H", "new", "", "idea"))
  assert_eq(initiative(restart, log, 39), Some("scout"))
  let ask = begin_wake(restart, "exchange", s.day, 3)
  let reply = finish_interest(
    ask,
    s.wake,
    { "action": "pass", "wake": {} },
    Json::null(),
    log,
    38,
  )
  assert_eq(reply.agenda.unwrap().source_at, Some(39))
  let next = finish_interest(
    working,
    s.wake,
    { "action": "pass", "wake": { "source_minutes": 0 } },
    Json::null(),
    log,
    4,
  )
  assert_eq(initiative(next, log, 39), Some("exchange"))
  assert_eq(wake_reason(next, log, "later", 39), Some("close"))
  let lone = begin_wake(initial_life("I"), "scout", s.day, 3)
  let empty : Wake = { on: [], after_minutes: 0, intent: "", }
  let quiet = finish_interest(
    lone,
    empty,
    { "action": "pass", "wake": {} },
    Json::null(),
    log,
    4,
  )
  assert_eq(initiative(quiet, log, 500), None)
  let appointment = finish_interest(lone, empty, pass, Json::null(), log, 4)
  assert_eq(initiative(appointment, log, 39), Some("scout"))
}

///|
test "scouting exposes a peer's audit and negative evidence without inheriting its private Book or forcing a query" {
  let row : Json = {
    "by": "C",
    "private": "private-note",
    "public": {
      "id": "prior",
      "by": "C",
      "topic": "why",
      "status": "report",
      "need": "measure",
      "refute": "counter",
      "measurement": {
        "result": "key",
        "source": "secret-source",
        "audit": { "metrics": { "sample": 7 } },
      },
    },
  }
  let s = begin_wake(initial_life("F"), "scout", "day", 1)
  let packet = scout_context(s, [row], { "reason": "scout" }, "today")
  assert_false(packet.stringify().contains("private-note"))
  assert_false(packet.stringify().contains("secret-source"))
  assert_true(
    packet
    is {
      "board": [
        {
          "id": "prior",
          "refute": "counter",
          "observed": { "audit": { "metrics": { "sample": 7, .. }, .. }, .. },
          ..
        },
      ],
      ..
    },
  )
  let wake : Json = { "on": ["result"], "after_minutes": 0, "intent": "read" }
  assert_true(
    valid_intent(
      { "action": "pass", "why": "no useful source", "wake": wake },
      packet,
    ),
  )
  assert_true(
    valid_intent(
      {
        "action": "wiki",
        "query": "unassigned terms",
        "parent": "prior",
        "why": "gap",
        "topic": "question",
        "need": "data",
        "refute": "test",
        "wake": wake,
      },
      packet,
    ),
  )
  assert_false(
    valid_intent(
      {
        "action": "wiki",
        "query": "unassigned terms",
        "parent": "hidden",
        "why": "gap",
        "topic": "question",
        "need": "data",
        "refute": "test",
        "wake": wake,
      },
      packet,
    ),
  )
  let lead : Json = {
    "by": "F",
    "public": {
      "id": "lead",
      "by": "F",
      "parent": "prior",
      "status": "leads",
      "topic": "read",
      "measurement": {
        "selection": "book-terms.v1",
        "leads_only": [{ "title": "paper" }],
      },
    },
  }
  let log = [row, lead]
  for i in 0..<18 {
    log.push(live_post("E", i.to_string(), "", "ask"))
  }
  let read = reading_context({ ..s, reason: "read", }, log, {}, "today")
  assert_true(
    read is { "inspiration": { "id": "prior", "observed": _, .. }, .. },
  )
}

///|
test "same-day peers can read one screened snapshot without duplicating a search or waking bystanders" {
  let old : Json = {
    "fingerprint": "hash",
    "public": {
      "id": "s",
      "parent": "",
      "by": "A",
      "status": "leads",
      "measurement": {
        "draft": "private-draft",
        "note": "private-note",
        "searched": "today",
        "checked": "clock",
        "query": "words",
        "selection": "book-terms.v1",
        "leads_only": [{ "title": "paper", "abstract": "abstract" }],
      },
    },
  }
  let log = [old]
  assert_eq(shared_reading(log, "G", "yesterday", "hash"), None)
  assert_eq(shared_reading(log, "A", "today", "hash"), None)
  assert_eq(shared_reading(log, "G", "today", "unrelated"), None)
  guard shared_reading(log, "G", "today", "hash") is Some(packet) else {
    fail("no paper")
  }
  assert_false(packet.stringify().contains("private-"))
  assert_true(
    packet
    is {
      "reused_from": "s",
      "leads_only": [{ "abstract": "abstract", .. }],
      ..
    },
  )
  log.push({
    "fingerprint": "hash",
    "public": {
      "by": "G",
      "id": "copy",
      "status": "leads",
      "parent": "s",
      "measurement": packet,
    },
  })
  assert_eq(shared_reading(log, "G", "today", "hash"), None)
  let waiting = sleeping(
    begin_wake(initial_life("G"), "scout", "day", 1),
    { on: ["result", "evidence", "reply"], after_minutes: 0, intent: "read", },
    1,
  )
  assert_eq(wake_reason(waiting, log, "day", 1), Some("read"))
  assert_eq(wake_reason({ ..waiting, name: "A", }, log, "day", 1), None)
  assert_true(open_counts(log) is { "wiki_searches": 1, "wiki_reuses": 1, .. })
}

///|
test "source-inspired experiments require a recorded citation chain and distinct output" {
  let log = [live_post("G", "g", "", "ask")]
  log.push({
    "public": {
      "by": "I",
      "id": "q",
      "parent": "g",
      "status": "leads",
      "change": "new explanation",
    },
  })
  log.push({
    "public": {
      "by": "I",
      "id": "i",
      "parent": "q",
      "status": "idea",
      "measurement": { "mode": "hypothesis", "source": { "url": "paper" } },
    },
  })
  log.push({
    "public": {
      "by": "D",
      "id": "mention",
      "parent": "i",
      "status": "report",
      "measurement": { "result": "unrelated" },
    },
  })
  assert_true(
    open_counts(log)
    is { "peer_source_distinct_results": 0, "source_distinct_results": 0, .. },
  )
  log.push({
    "public": {
      "by": "I",
      "id": "measure",
      "parent": "i",
      "status": "report",
      "measurement": { "result": "proof" },
    },
  })
  log.push({
    "public": {
      "by": "I",
      "id": "again",
      "parent": "measure",
      "status": "report",
      "measurement": { "result": "proof" },
    },
  })
  assert_true(
    open_counts(log)
    is {
      "peer_source_distinct_results": 1,
      "measured_source_urls": 1,
      "source_distinct_results": 1,
      ..
    },
  )
}

///|
test "a burst of broadcasts waits for one exchange without delaying a direct reply or own result" {
  let log = [live_post("A", "a", "", "ask")]
  let rule : Wake = {
    on: ["reply", "result", "tool", "evidence"],
    after_minutes: 0,
    intent: "read",
  }
  let rest = { ..pending_question(), wake: rule, }
  let done = finish_interest(
    begin_wake(rest, "exchange", "day", 1),
    rule,
    { "action": "pass", "wake": {} },
    Json::null(),
    log,
    10,
  )
  log.push(live_post("I", "one", "", "report"))
  log.push(live_post("G", "two", "", "report"))
  assert_eq(wake_reason(done, log, "day", 39), None)
  assert_eq(wake_reason(done, log, "day", 40), Some("tool"))
  let next = finish_interest(
    begin_wake(done, "tool", "day", 3),
    rule,
    { "action": "pass", "wake": {} },
    Json::null(),
    log,
    41,
  )
  assert_eq(initiative(next, log, 42), None)
  log.push(live_post("I", "three", "", "report"))
  assert_eq(wake_reason(next, log, "day", 42), None)
  log.push(live_post("B", "reply", "a", "idea"))
  assert_eq(wake_reason(next, log, "day", 42), Some("reply"))
  assert_eq(wake_reason(next, log, "day", 71), Some("reply"))
  assert_eq(
    wake_reason(
      next,
      [..log[:4].to_owned(), live_post("A", "mine", "", "report")],
      "day",
      42,
    ),
    Some("result"),
  )
}
