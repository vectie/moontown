///|
test "shared expressions survive local renaming and reject repeat measurement across sessions" {
  let x : Json = {
    "h": 2,
    "history": 6,
    "program": [
      ["v1", "mul", "o", "c"],
      ["score", "id", "v1"],
      ["eligible", "id", 1],
    ],
  }
  let y : Json = {
    "h": 2,
    "history": 6,
    "program": [["score", "mul", "c", "o"], ["eligible", "id", 1]],
  }
  let key = open_signature(x)
  assert_eq(open_signature(y), key)
  assert_true(
    open_signature({
      "h": 2,
      "history": 6,
      "program": [["score", "mul", "c", "o"], ["eligible", "id", 1]],
      "pair": { "controls": [["ret", 5, 0.3]] },
    }) !=
    key,
  )
  assert_true(
    open_known(
      [
        {
          "fingerprint": key,
          "day": "2026-10-10",
          "public": { "status": "replayed" },
        },
      ],
      key,
    ),
  )
  assert_false(
    open_known([{ "fingerprint": key, "public": { "status": "blocked" } }], key),
  )
}

///|
test "unobserved parent, made up measurement and implicit connections do not count" {
  let card : Json = {
    "action": "match",
    "parent": "a",
    "topic": "question",
    "why": "rationale",
    "need": "",
    "refute": "counterexample",
    "pair": {},
  }
  assert_false(valid_open_proposal(card, { "board": [] }))
  assert_false(
    valid_open_proposal(card, { "board": [{ "id": "a", "status": "ask" }] }),
  )
  assert_true(
    valid_open_proposal(card, { "board": [{ "id": "a", "status": "replayed" }] }),
  )
  assert_true(
    valid_open_proposal({ "action": "pass", "why": "nothing changed" }, {
      "board": [],
    }),
  )
  let log : Array[Json] = [
    { "public": { "by": "A", "id": "a", "status": "replayed", "parent": "" } },
    { "public": { "by": "A", "id": "b", "status": "ask", "parent": "a" } },
    { "public": { "by": "B", "id": "c", "status": "ask", "parent": "a" } },
    {
      "public": {
        "by": "C",
        "id": "d",
        "status": "blocked",
        "parent": "unknown",
      },
    },
  ]
  assert_true(
    open_counts(log)
    is {
      "questions": 2,
      "experimenters": 1,
      "replayed": 1,
      "blocked": 1,
      "cross_resident": [{ "from": "a", "to": "c", .. }],
      ..
    },
  )
}

///|
test "exchange cadence starts after design and pauses on stale or unchanged evidence" {
  let rule : FieldSchedule = { every: 3, minimum: 12, }
  assert_false(rule.due(0))
  assert_true(rule.due(1))
  assert_false(rule.due(2))
  assert_true(rule.due(4))
  assert_false(open_wake([]))
  assert_false(open_wake([{ "status": "blocked" }, { "status": "duplicate" }]))
  assert_true(open_wake([{ "status": "ask" }]))
  let close : Json = {
    "schema": "moontown.daily.v1",
    "through": "2026-12-15",
    "mode": "close",
    "orders_enabled": false,
  }
  assert_true(open_usable(close, "2026-12-15"))
  assert_false(open_usable(close, "2026-12-16"))
  assert_false(
    open_usable({ "mode": "close", "through": "2026-12-15" }, "2026-12-15"),
  )
}

///|
test "registration does not match a variable against itself or use a fractional lookback" {
  assert_false(study_variable("vol", 1.5))
  assert_false(study_variable("wick", 5))
  assert_false(
    valid_design({
      "question": "q",
      "mechanism": "m",
      "rival": "r",
      "reject": "x",
      "missing": "z",
      "factor": ["ret", 5],
      "near": [["ret", 5, 0.3]],
      "h": 2,
      "higher": true,
      "cut": 0.0,
    }),
  )
}

///|
test "a peer request unlocks an optional replication only on the day of the request" {
  let log : Array[Json] = [
    {
      "day": "yesterday",
      "public": { "by": "A", "id": "a", "status": "replayed", "parent": "" },
    },
    {
      "day": "today",
      "public": { "by": "A", "id": "b", "status": "ask", "parent": "a" },
    },
  ]
  assert_false(open_peer_reply(log, "today"))
  log.push({
    "day": "today",
    "public": { "by": "B", "id": "c", "status": "ask", "parent": "a" },
  })
  assert_true(open_peer_reply(log, "today"))
  assert_false(open_peer_reply(log, "tomorrow"))
}

///|
test "independent implementations can produce identical evidence and distinct review schedules" {
  let log : Array[Json] = [
    {
      "by": "A",
      "result": "same",
      "public": { "id": "a", "by": "A", "parent": "", "status": "replayed" },
    },
    {
      "by": "B",
      "result": "same",
      "public": { "id": "b", "by": "B", "parent": "a", "status": "replayed" },
    },
    {
      "by": "B",
      "public": { "id": "c", "by": "B", "parent": "a", "status": "drop" },
    },
  ]
  assert_true(
    open_counts(log)
    is { "distinct_results": 1, "experimenters": 2, "replayed": 2, .. },
  )
  assert_false(open_retired(log, log[0]))
  log.push({
    "by": "A",
    "public": { "id": "d", "by": "A", "parent": "a", "status": "drop" },
  })
  assert_true(open_retired(log, log[0]))
  assert_false(open_retired(log, log[1]))
  assert_true(
    open_mark("scheduled", "s", { "delta": Json::null() })
    is Some({ "signal": "s", "missing": true, .. }),
  )
  assert_true(open_mark("valid", "s", { "delta": Json::null() }) is None)
  assert_true(
    open_mark("valid", "s", { "delta": 0 }) is Some({ "delta": 0, .. }),
  )
}
