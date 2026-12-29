///|
test "opening studies keep the close forecast, high aliases and three universes separate" {
  let answer : Json = {
    "topic": "t",
    "why": "x",
    "refute": "y",
    "history": 6,
    "firstopen": "div(c,h)",
    "repeatopen": "mean(v,5)",
    "bothlimit": "neg(lag(hp,1))",
  }
  let graph = lane_expressions(answer, lanes=opening_lanes)
  let first = lane_plan(graph, "firstopen")
  assert_true(
    first
    is {
      "objective": "next_open_at_limit",
      "filters": { "exclude_sealed": true, .. },
      ..
    },
  )
  assert_true(first.stringify().contains("\"hp\""))
  for key in ["repeatopen", "bothlimit"] {
    assert_true(
      lane_plan(graph, key)
      is { "filters": { "exclude_sealed": false, .. }, .. },
    )
  }
  let close : Json = {
    "filters": { "exclude_sealed": true },
    "objective": "next_close_at_limit",
  }
  let rows : Array[Json] = Array::makei(9, i => {
    (
      {
        "by": study_voice(i),
        "lanes": { "debut": close, "repeatup": close, "entry": close },
      } : Json)
  })
  let prior : Json = { "day": "2026-12-25", "designs": rows }
  let copy = prior.stringify()
  let mapped = opening_controls(prior, "2026-12-29", "proof")
  assert_eq(prior.stringify(), copy)
  assert_true(
    mapped is { "designs": Array(items), .. } &&
    items[0]
    is {
      "lanes": {
        "bothlimit": { "filters": { "exclude_sealed": false, .. }, .. },
        ..
      },
      ..
    },
  )
  assert_true(
    (Some(opening_controls(prior, "2026-12-25", "key")) catch { _ => None })
    is None,
  )
}

///|
test "a simple locked and shrinking volume control can reject an otherwise winning method" {
  let days = gate_rows(30)
  assert_true(lane_gate(days) is { "verdict": "replicated", .. })
  for row in days {
    guard row is { "controls": Object(rules), .. } else {
      fail("Missing controls")
    }
    rules["locked_volume"] = { "hit": true }
  }
  assert_true(lane_gate(days, lane="repeatopen") is { "verdict": "simple", .. })
}
