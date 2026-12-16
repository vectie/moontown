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

///|
test "broader budget is distinct from a reason to keep spending it" {
  assert_eq(research_budget(None), 720)
  assert_eq(research_budget(Some("10")), 10)
}

///|
test "search requests are scoped, results bind to the authored query and stay leads" {
  assert_true(public_query("A股 主板"))
  assert_false(public_query("https://example.org/data"))
  assert_false(public_query("/tmp/private"))
  let snapshot : Json = {
    "schema": "moonfind.watch.v1",
    "query": "A股 主板",
    "records": [
      {
        "title": "Article",
        "published": "2026-10-01",
        "source": "news",
        "url": "https://example.org",
        "summary": "untrusted body",
      },
      {
        "title": "File",
        "published": "2026-10-01",
        "source": "news",
        "url": "file:///etc/hosts",
      },
    ],
  }
  let leads = wiki_leads(snapshot, "A股 主板")
  assert_eq(leads.length(), 1)
  assert_false(Json::array(leads).stringify().contains("untrusted"))
  let mismatch = try {
    ignore(wiki_leads(snapshot, "other"))
    false
  } catch {
    _ => true
  }
  assert_true(mismatch)
}

///|
test "a code tool must exist in the resident's visible context before reuse" {
  let reuse : Json = {
    "action": "test",
    "topic": "q",
    "why": "why",
    "refute": "stop",
    "need": "",
    "parent": "m",
    "reuse": true,
  }
  assert_false(
    valid_open_proposal(reuse, { "board": [{ "id": "m", "status": "leads" }] }),
  )
  assert_true(
    valid_open_proposal(reuse, { "board": [{ "id": "m", "status": "tool" }] }),
  )
  let x : Json = {
    "action": "code",
    "h": 2,
    "history": 6,
    "split": "top",
    "program": [["score", "id", "c"], ["eligible", "id", 1]],
  }
  assert_true(extension_signature(x) != open_signature(x))
}

///|
test "offer the resident's unresolved questions without imposing a topic or exposing a peer's notes" {
  let log : Array[Json] = [
    {
      "by": "A",
      "public": { "id": "a", "topic": "first", "need": "x", "status": "ask" },
    },
    {
      "by": "B",
      "public": { "id": "b", "topic": "not mine", "need": "z", "status": "ask" },
    },
    {
      "by": "A",
      "public": { "id": "c", "topic": "next", "need": "y", "status": "ask" },
    },
  ]
  assert_eq(open_backlog(log, "A").length(), 2)
  assert_true(open_backlog(log, "B").is_empty())
  log.push({
    "by": "B",
    "public": { "id": "d", "status": "leads", "parent": "a" },
  })
  let own = open_backlog(log, "A")
  assert_eq(own.length(), 1)
  assert_true(own[0] is { "id": "c", .. })
}

///|
/// Moon test may overlap async cases in one process. Both live fixtures
/// temporarily select a different Book via the same environment variable.
let scratch_book_lock : @async.Mutex = @async.Mutex()

///|
async test "optional live MoonDesk Wiki to MoonFind bridge, isolated Book and same-day resume" {
  guard @env.get_env_var("MOONTOWN_DESK_LIVE_TEST") == Some("1") else { return }
  scratch_book_lock.acquire()
  defer scratch_book_lock.release()
  let root = @fs.tmpdir(prefix="town-desk-bridge")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/wiki")
  @fs.write_file(root + "/book.json", "{\"id\":\"scratch\"}")
  let previous = @env.get_env_var("MOONTOWN_RESEARCH_WIKI")
  @env.set_env_var("MOONTOWN_RESEARCH_WIKI", root + "/wiki")
  defer (if previous is Some(path) {
    @env.set_env_var("MOONTOWN_RESEARCH_WIKI", path)
  } else {
    @env.unset_env_var("MOONTOWN_RESEARCH_WIKI")
  })
  let plan : Json = {
    "topic": "公开资料检索验证",
    "query": "survivorship bias stock returns",
    "refute": "来源未经验证",
    "need": "示例",
  }
  let test_day = daily_clock().0
  let (state, first) = wiki_trial(root, root, test_day, "smoke", plan)
  let (_, again) = wiki_trial(root, root, test_day, "smoke", plan)
  assert_eq(first, again)
  guard first is { "note": String(note), "leads_only": Array(leads), .. } else {
    fail("No source note")
  }
  assert_true(@fs.exists(root + "/" + note))
  assert_true(state == "leads" && !leads.is_empty())
  assert_true(
    first is { "searched": String(at), "checked": _, .. } && at == test_day,
  )
  println(
    "MoonFind public leads in isolated Book: " + leads.length().to_string(),
  )
}

///|
test "a newer Book watch replaces its owner's slot, stopping never reopens older queries" {
  let log : Array[Json] = [
    { "by": "A", "public": { "status": "leads", "id": "a" } },
    { "by": "B", "public": { "status": "leads", "id": "b" } },
    { "by": "A", "public": { "status": "empty", "id": "c" } },
  ]
  assert_true(desk_watches(log) == [log[2], log[1]])
  log.push({ "by": "A", "public": { "status": "drop", "parent": "c" } })
  assert_true(desk_watches(log) == [log[1]])
}

///|
test "tool reuse follows prior versions, not the speaker being answered" {
  let post = (
    owner : String,
    status : String,
    version : String,
    result : String,
  ) => {
    (
      {
        "public": {
          "by": owner,
          "id": owner + status + result,
          "parent": "Breportoriginal",
          "status": status,
          "measurement": { "version": sha(version), "result": sha(result) },
        },
      } : Json)
  }
  let log = [
    post("C", "reused", "v", "before publication"),
    post("B", "report", "v", "original"),
    post("D", "tool", "w", "own"),
    post("D", "reused", "w", "own"),
    post("C", "reused", "v", "original"),
    post("C", "reused", "v", "fresh"),
    post("A", "report", "v", "another author"),
    post("B", "reused", "v", "ambiguous"),
  ]
  assert_true(
    open_counts(log)
    is {
      "reused": 5,
      "tool_reuse": {
        "self_runs": 1,
        "peer_runs": 2,
        "peer_versions": 1,
        "peer_same_result": 1,
        "unattributed": 2,
        ..
      },
      ..
    },
  )
}
