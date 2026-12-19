///|
fn split_fixture(root : String) -> Habitat {
  {
    root,
    log: [],
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    updates: [],
    day: "",
    limit: 1,
    close_team: [],
    roles: {
      "emergence": "gpt-test",
      "coding": "fixture",
      "thinking": "fixture",
      "local": {
        "model": "fixture",
        "gateway": "http://127.0.0.1:15725",
        "engine": "lunaflux",
        "cache": "lunacake",
        "fallback": false,
      },
    },
  }
}

///|
async test "hybrid budgets strategic decisions once, leaves routine work uncapped and pins a retry" {
  let root = @fs.tmpdir(prefix="split-ledger")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let h = split_fixture(root)
  let day = decision_day(root)
  let ledger = root + "/commons/live/budget-" + day + ".json"
  resident_write(root + "/decision-limit-" + day + ".json", "810")
  assert_eq(research_limit(root, day, 900, true), 720)
  let a = begin_wake(initial_life("A"), "followup", day, 0)
  assert_true(reserve_wake(h, a))
  assert_false(@fs.exists(ledger))
  let b = begin_wake(initial_life("B"), "explore", day, 0)
  assert_true(reserve_wake(h, b))
  assert_true(reserve_wake(h, b))
  let c = begin_wake(initial_life("C"), "close", day, 0)
  assert_true(reserve_wake(h, c))
  for job in [a, c] {
    let route = read_daily(root + "/commons/" + job.folder + "/roles.json")
    assert_true(
      route
      is {
        "emergence": "fixture",
        "coding": "fixture",
        "thinking": "fixture",
        ..
      },
    )
  }
  let roles = read_daily(root + "/commons/" + b.folder + "/roles.json")
  assert_true(
    roles
    is {
      "emergence": "gpt-test",
      "coding": "fixture",
      "thinking": "fixture",
      ..
    },
  )
  assert_eq(local_listener(roles, "fixture"), Some("http://127.0.0.1:15725"))
  assert_true(local_listener(roles, "gpt-test") is None)
  for i in 0..<research_residents.length() {
    let s = begin_wake(read_life(root, study_voice(i)), "read", day, 0)
    assert_true(reserve_wake(h, s))
  }
  assert_eq(read_daily(ledger), ToJson::to_json([b.folder]))
  assert_true(strategic_wake("followup", true))
  assert_false(strategic_wake("followup", false))
  for task in ["implement-v", "fix-score-v", "repair-v-retry"] {
    assert_true(coding_task(task))
  }
}

///|
test "wrong runtime, fallback and cloud coding do not enable hybrid mode" {
  for field in ["engine", "cache", "fallback", "coding", "thinking"] {
    let h = split_fixture("unused")
    guard h.roles is Object(fields) &&
      h.roles is { "local": Object(settings), .. } else {
      fail("fixture")
    }
    if field is ("coding" | "thinking") {
      fields[field] = "gpt-test"
    } else if field == "fallback" {
      settings[field] = true
    } else {
      settings[field] = "other"
    }
    let failed = try {
      ignore(local_research(h.roles))
      false
    } catch {
      _ => true
    }
    assert_true(failed)
  }
}

///|
async test "local handoff cannot resume a native cloud conversation" {
  let root = @fs.tmpdir(prefix="split-history")
  defer @fs.rmdir(root, recursive=true)
  let state = record_turn(
    no_threads(),
    sample_thread("open", "first", "", "key", 1, 0),
    { "action": "pass", "why": "hold" },
    "start",
    "day",
  )
  let head = state.heads[state.active]
  let s = begin_wake(initial_life("A"), "followup", "day", 0)
  let home = thread_home(root, s.name)
  daily_dir(home + "/turns")
  daily_dir(home + "/.moonsuite/products/moonclaw/conversations")
  daily_dir(root + "/commons/" + s.folder)
  resident_write(
    home + "/.moonsuite/products/moonclaw/conversations/first.json",
    ({ "events": [] } : Json).stringify(),
  )
  resident_write(
    home + "/turns/key.json",
    ({ "events": 0, "model": "moongate/gpt-test" } : Json).stringify(),
  )
  let roles = root + "/commons/" + s.folder + "/roles.json"
  resident_write(roles, ({ "emergence": "gpt-test" } : Json).stringify())
  assert_true(compatible_history(root, s, head))
  resident_write(roles, ({ "emergence": "fixture" } : Json).stringify())
  assert_false(compatible_history(root, s, head))
}
