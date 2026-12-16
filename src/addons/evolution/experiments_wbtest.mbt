///|
test "late evidence, withdrawal and false alarms remain visible, abstention is not success" {
  let key : Json = {
    "a": { "pair": [1, 2], "valid": true },
    "b": { "pair": [2, 2], "valid": false },
    "c": { "pair": [3, 4], "valid": true },
    "d": { "pair": [8, 4], "valid": false },
  }
  let old : Json = {
    "answers": { "a": [1, 2, null], "b": [2, 2, null], "d": [9, 4, null] },
  }
  let new : Json = {
    "answers": { "a": [1, 2, true], "b": [1, 2, true], "d": [9, 4, false] },
  }
  assert_true(
    grade_update(key, old, new, arrival=true)
    is {
      "maintained": 1,
      "unfounded_changes": 1,
      "wrong_persistence": 1,
      "missed": 1,
      "missing": 1,
      "correct": 1,
      ..
    },
  )
  let other : Json = { "answers": { "a": [2, 2, false] } }
  assert_true(regressed(key, new, other))
  assert_true(!regressed(key, other, new))
  assert_eq(pair(elect([new, other], key), "a"), None)
  assert_true(pair(elect([new, other], key, without=1), "a") is Some((_, True)))
  let drafts : Array[Json] = [
    {
      "answers": { "a": [2, 2, true] },
      "invite": { "1": "help" },
      "method": "sum",
      "private": "secret",
    },
    new,
  ]
  assert_true(recipients(drafts, "B", 1, -1).is_empty())
  assert_eq(recipients(drafts, "C", 1, -1), [
    { "participant": 0, "method": "sum" },
  ])
  assert_true(recipients(drafts, "D", 1, -1) is [{ "invite": _, .. }])
  assert_true(recipients(drafts, "D", 1, 0).is_empty())
  assert_eq(counted_vote({ "exit": true }), Json::null())
}

///|
async test "sealed independent inputs cannot be changed between replay and scoring" {
  let root = @fs.realpath(@fs.tmpdir(prefix="new-problems"))
  defer @async.protect_from_cancel(() => @fs.rmdir(root, recursive=true))
  let seed = "fixture-independent-of-the-blind-run"
  let first = freeze(root, seed)
  assert_eq(first, freeze(root, seed))
  assert_true(first is { "packs": 28, "rows": 224, .. })
  assert_true(verified(root, "future-0") != verified(root, "history-0"))
  let file = root + "/holdout/inputs/history-0.json"
  @fs.remove(file)
  seal(file, Json::null())
  assert_true((Some(verified(root, "history-0")) catch { _ => None }) is None)
}

///|
let reviewed_source = "fn check(rows : Array[Array[Int]], cutoff : Int, _claim : Array[Int]) -> Array[Int] { let keys = Set([]); let mut total = 0; let mut n = 0; for row in rows { if row[1] <= cutoff && !keys.contains(row[0]) { keys.insert(row[0]); total += row[2] * row[3]; n += row[4] } }; [total,n] }"

///|
async test "published checker actually runs via Flow, Claw, Proj, Fort and Book on a disposable task" {
  if @env.get_env_var("MOONTOWN_REVIEWED_CHECKER_SHA256") is None {
    return
  }
  let book = @fs.realpath(@fs.tmpdir(prefix="method-test"))
  defer @async.protect_from_cancel(() => @fs.rmdir(book, recursive=true))
  let source = reviewed_source
  assert_eq(
    digest(source),
    @env.get_env_var("MOONTOWN_REVIEWED_CHECKER_SHA256").unwrap(),
  )
  let item : Json = {
    "method": "reviewed",
    "source": source,
    "revision": "1",
    "observation": "synthetic",
    "review": "owner-fixture-only",
  }
  let next = catalog(book, item)
  assert_eq(catalog(book, item), next)
  guard fixture_plan() is Object(plan) else { fail("bad plan") }
  plan["challenger_capability"] = next
  let link = publish_plan(book, Json::object(plan))
  guard fixture_activation(link) is Object(activation) else {
    fail("bad activation")
  }
  activation["new_capability"] = next
  let file = book + "/activation.json"
  seal(file, Json::object(activation))
  ignore(
    @integration.run_json(setting("MOONTOWN_MOONFLOW_BIN"), [
      "activate-capability", book, file, "canary", "101",
    ]),
  )
  let (data, key) = packet("isolated-test", "one-use")
  let task : Json = { "materials": data, "reference": key, "at": "124" }
  let run = execute_method(book, "demo", "B", "new-task", task)
  assert_true(
    run
    is {
      "review": { "grade": { "correct": 8, .. }, .. },
      "outcome": { "answers": { "sandbox": { "backend": _, .. }, .. }, .. },
      ..
    },
  )
  assert_eq(execute_method(book, "demo", "B", "new-task", task), run)
  assert_true(
    active_version(book, "demo")
    is { "observations": [{ "accepted": true, .. }], .. },
  )
}

///|
test "new facts change the target; the initial answer is assessed with only what was known then" {
  let key : Json = {
    "a": { "prior": [2, 2], "pair": [3, 4], "valid": true },
    "b": { "prior": [2, 2], "pair": [3, 4], "valid": false },
    "c": { "prior": [2, 2], "pair": [3, 4], "valid": false },
    "d": { "prior": [4, 2], "pair": [4, 2], "valid": true },
    "e": { "prior": [4, 2], "pair": [4, 2], "valid": true },
  }
  let old : Json = {
    "answers": {
      "a": [2, 2, null],
      "b": [2, 2, null],
      "c": [1, 1, null],
      "d": [4, 2, null],
      "e": [4, 2, null],
    },
  }
  let revised : Json = {
    "answers": {
      "a": [3, 4, true],
      "b": [2, 2, false],
      "c": [3, 4, false],
      "d": [4, 2, true],
      "e": [9, 1, true],
    },
  }
  assert_true(
    grade_update(key, old, revised, arrival=true)
    is {
      "correct": 3,
      "maintained": 1,
      "evidence_updates": 1,
      "stale": 1,
      "wrong_persistence": 0,
      "regressions": 1,
      "unfounded_changes": 1,
      "corrections": 1,
      ..
    },
  )
  let now : Json = {
    "answers": { "a": [3, 4, false], "b": [3, 4, false], "c": [3, 4, false] },
  }
  assert_true(
    grade_update(key, revised, now)
    is { "corrections": 1, "regressions": 2, .. },
  )
}
