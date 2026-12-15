///|
test "regime opposites count as the same family and cannot access an outcome column" {
  let q : Hypothesis = {
    a: "flow",
    x: 1,
    b: "spread",
    y: 0,
    direction: -1,
    reason: "idea",
    rival: "alternative",
    refute: "test",
  }
  let opposite = { ..q, a: q.b, b: q.a, y: 1, direction: 1, }
  assert_true(q.valid() && opposite.valid())
  assert_eq(q.question().family(), opposite.question().family())
  assert_false({ ..q, a: "tomorrow", }.valid())
  assert_false({ ..q, b: "flow", }.valid())
  assert_false({ ..q, direction: 0, }.valid())
}

///|
test "abstentions and unmatched exchanges never become wins" {
  let fields : Map[String, Bool] = Map([])
  for key in regime_keys {
    fields[key] = true
  }
  let block : Json = {
    "evidence": [
      { "flags": fields, "sh": { "win": false }, "sz": null },
      { "flags": fields, "sh": null, "sz": { "win": true } },
    ],
  }
  assert_true(regime_observations(block, "sh") is [(_, false)])
  assert_true(regime_observations(block, "sz") is [(_, true)])
}

///|
test "actor pilots use disjoint observations and exclude unpublished fields" {
  let sample : Json = {
    "evidence": Array::makei(33, i => {
      (
        { "flags": {}, "sh": { "net_bp": i }, "sz": null, "ignore": "hidden" } :
        Json)
    }),
  }
  let first = pilot_slice(sample, 0)
  let last = pilot_slice(sample, 2)
  assert_true(first[10] is { "sh": 10, .. } && last[0] is { "sh": 22, .. })
  assert_false(research_prompt(first, []).contains("hidden"))
}

///|
test "after-study interpretation is actor-local and cannot change a verdict" {
  let report : Json = {
    "experiments": Array::makei(9, i => "case" + i.to_string()),
    "reward": 99,
  }
  let summaries : Map[String, Json] = Map([])
  for i in 0..<9 {
    summaries["agent" + i.to_string()] = { "sh_in": { "n": i } }
  }
  let audit : Json = { "validation": summaries, "replication": summaries }
  let prompt = failure_prompt(1, report, audit)
  assert_true(
    prompt.contains("case1") &&
    prompt.contains("case4") &&
    prompt.contains("case7"),
  )
  assert_false(prompt.contains("case8") || prompt.contains("reward"))
  let lines = review_note(
    {
      "round": 2,
      "observation": "weak",
      "limit": "scarce",
      "next": "wait",
      "reward": 100,
    },
    1,
  )
  assert_eq(lines[1], "## r2-a2")
  assert_false(lines.join("").contains("100"))
  assert_true(
    (Some(
      review_note(
        { "round": 4, "observation": "weak", "limit": "scarce", "next": "wait" },
        0,
      ),
    ) catch {
      _ => None
    })
    is None,
  )
}
