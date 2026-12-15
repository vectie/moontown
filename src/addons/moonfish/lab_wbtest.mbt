///|
test "compile feedback is stable across source formatting" {
  assert_eq(
    lab_diagnostic(
      "Failure: src/example.mbt:11:2-12:34@pkg FAILED: Missing decision fields",
    ),
    "Missing decision fields",
  )
  assert_eq(
    lab_diagnostic("Missing decision fields"),
    "Missing decision fields",
  )
}

///|
test "sample requests are authored against the bound catalog" {
  let catalog : Array[Json] = [["c", "close"], ["vol", "volume"]]
  fn request(window : Int32, col : String, lag : Int32) -> Json {
    {
      "question": "why",
      "reason": "test",
      "refute": "flat",
      "history": window,
      "fields": [col],
      "missing": ["depth"],
      "cross": [["p", "mean", "c", lag]],
    }
  }
  assert_true(valid_scout(request(64, "vol", 63), catalog))
  assert_false(valid_scout(request(65, "vol", 63), catalog))
  assert_false(valid_scout(request(2, "vol", 2), catalog))
  assert_false(valid_scout(request(16, "future", 0), catalog))
}

///|
test "agent decides stop metric, minimum evidence and strict floor" {
  fn result(metric : String, floor : Double, minimum : Int32) -> Json raise {
    let block : Json = {
      "chosen": { "n": 10, "kept": 6, "correct": 5, "alerts": 2, "hits": 1 },
    }
    lab_stop({
      "previous": {
        "stop": { "metric": metric, "floor": floor, "minimum": minimum },
      },
      "observations": [block, block],
    })
  }
  assert_true(result("lift", 0, 20) is { "must_retire": true, .. })
  assert_true(result("accuracy", 0.5, 20) is { "must_retire": false, .. })
  assert_true(result("precision", 0.55, 4) is { "must_retire": true, .. })
  assert_true(result("precision", 0.55, 5) is { "must_retire": false, .. })
  assert_true(
    lab_stop({ "previous": { "action": "pause" }, "observations": [] })
    is { "must_retire": true, .. },
  )
}

///|
test "an abandoned idea cannot be kept or resurrected by renaming variables" {
  fn plan(action : String, name : String, op : String) -> Json {
    {
      "action": action,
      "name": name,
      "idea": "idea",
      "change": "change",
      "refute": "refute",
      "answer": 0,
      "missing": [],
      "h": 2,
      "history": 8,
      "stop": { "metric": "lift", "floor": 0, "minimum": 1 },
      "cross": [[name, op, "c", 1]],
      "program": [["side", "sign", name], ["turn", "id", 0]],
    }
  }
  let first = plan("new", "p", "mean")
  let old : Json = { "previous": first, "must_retire": true }
  assert_true(
    (Some(lab_resolve(plan("keep", "p", "mean"), old)) catch { _ => None })
    is None,
  )
  let paused = lab_resolve(plan("pause", "p", "mean"), old)
  assert_true(paused is { "program": [["side", "id", 0], ..], .. })
  let dupe = plan("replace", "q", "mean")
  assert_true(lab_recycled(dupe, [first]))
  assert_true(lab_recycled(dupe, [first, paused]))
  let next = plan("replace", "q", "rank")
  assert_false(lab_recycled(next, [first]))
  assert_true(lab_recycled(plan("revise", "x", "mean"), [first, next]))
  assert_false(lab_recycled(plan("keep", "q", "rank"), [first, next]))
}
