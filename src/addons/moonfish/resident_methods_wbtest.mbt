///|
test "discover a peer beyond the first page and keep the original private" {
  let entries : Array[Json] = []
  let visible : Array[Json] = []
  for i in 0..<40 {
    let id = i.to_string()
    let author = if i == 31 { "C" } else { "B" }
    let v = sha(id)
    let title = if i == 32 || i == 34 { "交叉计数对照" } else { "其他" }
    entries.push({
      "author": author,
      "entry": "report",
      "version": v,
      "language": "moonbit",
      "topic": title,
      "secret": "not public",
    })
    if i != 34 {
      visible.push({
        "public": {
          "id": id,
          "by": author,
          "topic": title,
          "status": "report",
          "measurement": { "version": v, "definition": "omitted" },
        },
      })
    }
  }
  let shelf = method_shelf(entries, visible, "A", "交叉计数", 0)
  assert_true(shelf[0] is { "id": "32", .. })
  assert_true(shelf.any(c => c is { "author": "C", .. }))
  assert_false(shelf.any(c => c is { "id": "34", .. }))
  assert_false(Json::array(shelf).stringify().contains("not public"))
  assert_false(Json::array(shelf).stringify().contains("omitted"))
  assert_true(shelf.length() <= 15)
  let shared : Json = { "library": shelf, "board": [] }
  let choose : Json = { "method_id": "32", "action": "use" }
  let decision = selected_method(choose, shared)
  assert_true(method_choice_valid(decision, shared))
  assert_true(library_request(decision, shared))
  assert_true(
    decision is { "parent": "32", "version": String(v), .. } && v == sha("32"),
  )
  assert_false(
    method_choice_valid(
      selected_method(
        { "action": "use", "method_id": "32", "version": sha("31") },
        shared,
      ),
      shared,
    ),
  )
  assert_false(
    method_choice_valid(
      selected_method({ "action": "use", "method_id": "34" }, shared),
      shared,
    ),
  )
  visible.push({
    "public": {
      "by": "B",
      "id": "drop",
      "parent": "32",
      "status": "drop",
      "topic": "claim rejected",
    },
  })
  assert_true(
    method_shelf(entries, visible, "A", "交叉计数", 1).any(c => {
      c
      is {
        "id": "32",
        "abandoned_claim": { "id": "drop", "topic": "claim rejected", .. },
        ..
      }
    }),
  )
  visible[32] = Json::null()
  assert_false(
    method_shelf(entries, visible, "A", "交叉计数", 1, pin=sha("32")).any(c => {
      c is { "id": "32", .. }
    }),
  )
}

///|
test "a derivative needs an explicit change and cannot turn a report into a signal" {
  let ctx : Json = {
    "board": [],
    "library": [
      {
        "id": "tool",
        "version": sha("v"),
        "entry": "report",
        "author": "other",
      },
    ],
  }
  let choice : Json = {
    "action": "code",
    "split": "report",
    "method_id": "tool",
    "change": "hold the first column fixed",
    "implementation": "change the second",
    "topic": "direction",
    "refute": "flat",
    "need": "evidence",
    "why": "control",
    "wake": { "intent": "check", "after_minutes": 0, "on": ["result"] },
    "metrics": ["one"],
    "examples": [[0], [1]],
  }
  let picked = selected_method(choice, ctx)
  assert_true(valid_intent(picked, ctx))
  assert_true(
    picked is { "basis": { "origin": "tool", "author": "other", .. }, .. },
  )
  guard picked is Object(fields) else { fail("not selected") }
  fields["change"] = ""
  assert_false(valid_intent(picked, ctx))
  fields["change"] = "cross"
  fields["split"] = "top"
  assert_false(method_choice_valid(picked, ctx))
  assert_false(method_choice_valid({ "action": "code", "basis": {} }, ctx))
}

///|
test "peer inspection, replay and paired derivative have distinct evidence" {
  let version = sha("base")
  let old = sha("old")
  let next = sha("derivative")
  let fresh = sha("fresh")
  let record = (
    id : String,
    by : String,
    action : String,
    v : String,
    result : String,
    data : Json,
  ) => {
    (
      {
        "public": {
          "id": id,
          "parent": "",
          "by": by,
          "status": action,
          "measurement": { "version": v, "result": result },
          "comparison": data,
        },
      } : Json)
  }
  let source = record("a", "A", "report", version, old, Json::null())
  let inspection = record("b", "B", "inspected", version, "", Json::null())
  let replay = record("c", "C", "reused", version, old, Json::null())
  let proof : Json = {
    "base": { "author": "A", "version": version, "origin": "a" },
    "version": next,
    "before": old,
    "after": fresh,
    "raw_sha256": sha("tape"),
    "change": "use a different window",
  }
  let variant = record("d", "D", "report", next, fresh, proof)
  assert_true(
    open_counts([source, inspection, replay, variant, variant])
    is {
      "tool_reuse": {
        "peer_inspections": 1,
        "peer_runs": 1,
        "peer_executors": 2,
        "peer_same_result": 1,
        "peer_derivatives": 1,
        "changed_outputs": 1,
        ..
      },
      ..
    },
  )
  assert_true(
    open_counts([inspection, replay, variant, source])
    is {
      "tool_reuse": {
        "peer_inspections": 0,
        "peer_runs": 0,
        "peer_derivatives": 0,
        ..
      },
      ..
    },
  )
  assert_true(
    open_counts([source, record("d", "D", "report", next, old, proof)])
    is { "tool_reuse": { "peer_derivatives": 0, .. }, .. },
  )
}
