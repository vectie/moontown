///|
test "a reply forest preserves singletons, fragments and sibling withdrawals" {
  let log = [
    live_post("A", "start", "", "ask"),
    live_post("A", "other", "", "ask"),
    live_post("B", "first", "start", "idea"),
    live_post("B", "abandoned", "first", "drop"),
    live_post("C", "evidence", "start", "replayed"),
    live_post("C", "missing", "later", "ask"),
    live_post("B", "later", "", "ask"),
  ]
  let view = observe_commons(log)
  assert_true(
    view.summary
    is {
      "mainlines": 1,
      "shared_mainlines": 1,
      "raw_titles": 1,
      "singletons": 2,
      "fragments": 1,
      "branches": 1,
      "fork_points": 1,
      "replies": 3,
      "peer_replies": 2,
      "measurements": 1,
      ..
    },
  )
  assert_true(
    view.lines[0] is { "path": ["start", "evidence"], "subtree": 4, .. },
  )
  assert_true(
    view.lines[2]
    is { "kind": "branch", "fork_at": "start", "tip_status": "drop", .. },
  )
  assert_true(view.nodes["missing"] is { "parent": "", .. })
  let conflict = observe_commons([..log, log[0]])
  assert_false(conflict.nodes.contains("start"))
  assert_true(conflict.summary is { "ambiguous_ids": 1, "fragments": 3, .. })
  assert_eq(observe_commons([]).lines.length(), 0)
}

///|
test "a reply and a method can come from different lines without merging them" {
  let v = sha("source")
  let fresh = sha("modified")
  let r = sha("result")
  let log : Array[Json] = [
    {
      "book": "private",
      "public": {
        "id": "origin",
        "parent": "",
        "by": "A",
        "topic": "one",
        "status": "report",
        "measurement": { "version": v, "result": r },
      },
    },
    live_post("B", "question", "", "ask"),
    {
      "public": {
        "id": "work",
        "parent": "question",
        "topic": "two",
        "by": "C",
        "status": "report",
        "measurement": { "version": fresh, "result": r },
        "comparison": {
          "base": { "author": "A", "version": v, "origin": "origin" },
          "version": fresh,
          "before": sha("old"),
          "after": r,
          "raw_sha256": sha("tape"),
          "change": "different window",
        },
      },
    },
  ]
  let view = observe_commons(log)
  assert_true(view.nodes["work"] is { "root": "question", .. })
  assert_true(
    view.relations
    is [
      {
        "kind": "derivation",
        "from": "origin",
        "to": "work",
        "cross_root": true,
        ..
      },
    ],
  )
  assert_false(ToJson::to_json(view).stringify().contains("private"))
  assert_eq(
    observe_commons(public_rows(log, "", ["origin"])).relations.length(),
    0,
  )
  assert_eq(observe_commons([log[1], log[2], log[0]]).relations.length(), 0)
}

///|
async test "observation survives restart and invalidates on a withdrawal without touching decisions" {
  let root = @fs.tmpdir(prefix="mayor")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let day = decision_day(root)
  let ledger = root + "/commons/live/budget-" + day + ".json"
  resident_write(ledger, "[\"one\"]")
  resident_write(root + "/decision-limit-" + day + ".json", "810")
  assert_eq(decision_ceiling(root, day, 720), 810)
  assert_eq(decision_ceiling(root, "other", 720), 720)
  let path = root + "/mayor/observation.json"
  let log = [live_post("A", "origin", "", "ask")]
  let cursor = observation_cursor()
  snapshot_commons(root, log, 720, cursor)
  log.push(live_post("B", "child", "origin", "idea"))
  snapshot_commons(root, log, 720, cursor)
  let first = read_daily(path)
  assert_true(
    first
    is {
      "limit": 810,
      "decisions": 1,
      "observation": { "mainlines": 1, .. },
      ..
    },
  )
  snapshot_commons(root, log, 720, observation_cursor())
  assert_eq(first, read_daily(path))
  resident_write(root + "/commons/withdrawals.json", "[\"origin\"]")
  snapshot_commons(root, log, 720, cursor)
  assert_true(
    read_daily(path)
    is { "observation": { "records": 1, "fragments": 1, .. }, .. },
  )
  assert_eq(@fs.read_file(ledger).text(), "[\"one\"]")
  assert_false(@fs.exists(root + "/commons/live/A.json"))
}

///|
test "a change in wording does not sever a path, drop a sibling or reset a result" {
  let log = [
    live_post("A", "s", "", "replayed"),
    live_post("B", "d", "s", "drop"),
    live_post("B", "b", "d", "idea"),
    live_post("A", "other", "s", "ask"),
  ]
  guard log[0] is { "public": Object(start), .. } &&
    log[2] is { "public": Object(tip), .. } else {
    fail("fixture")
  }
  start["topic"] = "日间成交量"
  tip["topic"] = "组合证书"
  let view = observe_commons(log)
  assert_true(view.summary is { "mainlines_without_shared_bigrams": 1, .. })
  assert_true(
    view.lines[0]
    is {
      "question": "日间成交量",
      "current": "组合证书",
      "latest_measurement": "s",
      "latest_drop": "d",
      "path": ["s", "d", "b"],
      ..
    },
  )
  assert_true(view.lines[1] is { "start": "other", "latest_drop": Null, .. })
}

///|
async test "a dated extension admits decision 810 exactly once and never 811" {
  let root = @fs.tmpdir(prefix="mayor-budget")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let h : Habitat = {
    root,
    log: [],
    roles: {},
    updates: [],
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    day: "previous market close",
    limit: 720,
    close_team: [],
  }
  let today = decision_day(root)
  let ledger = root + "/commons/live/budget-" + today + ".json"
  let reserved = Array::makei(809, i => "earlier-" + i.to_string())
  resident_write(ledger, ToJson::to_json(reserved).stringify())
  assert_false(charge_decision(h, "new"))
  resident_write(root + "/decision-limit-" + today + ".json", "810")
  assert_true(charge_decision(h, "new"))
  assert_true(charge_decision(h, "new"))
  assert_false(charge_decision(h, "another"))
  guard read_daily(ledger) is Array(keys) else { fail("ledger") }
  assert_eq(keys.length(), 810)
}
