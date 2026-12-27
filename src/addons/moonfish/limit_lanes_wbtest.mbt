///|
test "three expressions compile independently, reject future inputs and preserve identity" {
  let inputs : Json = {
    "topic": "t",
    "why": "x",
    "refute": "y",
    "history": 6,
    "debut": "div(sub(c, l),sub(hp,l))",
    "repeatup": "mean(v,5)",
    "entry": "neg(lag(o,1))",
  }
  let graph = lane_expressions(inputs)
  let plan = lane_plan(graph, "debut")
  assert_true(
    plan
    is { "program": Array(rows), "filters": { "exclude_sealed": true, .. }, .. } &&
    rows.length() == 6,
  )
  assert_false(plan.stringify().contains("repeatup"))
  assert_true(
    lane_plan(graph, "repeatup")
    is { "filters": { "exclude_sealed": false, .. }, .. },
  )
  let key = lane_signature(plan, "debut")
  assert_eq(
    key,
    lane_signature(
      @json.parse(plan.stringify().replace_all(old="expr0", new="other")),
      "debut",
    ),
  )
  assert_false(key == lane_signature(plan, "entry"))
  guard inputs is Object(fields) else { fail("Invalid input") }
  fields["entry"] = "lag(o,-1)"
  assert_true(
    (Some(lane_plan(lane_expressions(inputs), "entry")) catch { _ => None })
    is None,
  )
  for v in ["next", "div(c,o))", "lag(c,)", "open(foo)"] {
    fields["entry"] = Json::string(v)
    assert_true((Some(lane_expressions(inputs)) catch { _ => None }) is None)
  }
}

///|
test "neither development inputs nor reward can reach across calendar cutoffs" {
  let dates : Array[Json] = Array::makei(90, i => {
    ({ "source": { "day": i.to_string() } } : Json)
  })
  let snapshot : Json = { "sessions": dates, "adjusted": false }
  let original = development_tape(snapshot)
  guard original is { "day": "58", "sessions": Array(dev), .. } else {
    fail("cutoff")
  }
  assert_eq(dev.length(), 59)
  dates[59] = Json::null()
  assert_eq(development_tape(snapshot), original)
  let days : Array[Json] = Array::makei(31, i => {
    ({ "day": i.to_string() } : Json)
  })
  assert_eq(lane_end({ "days": days }, "0", "1"), Some("30"))
  assert_eq(lane_end({ "days": days }, "0", "2"), None)
  assert_eq(lane_end({ "days": days[:30].to_owned() }, "0", "1"), None)
}

///|
fn gate_rows(n : Int32) -> Array[Json] {
  Array::makei(30, i => {
    (
      {
        "signal": "2026-12-25",
        "target": "2026-12-28",
        "pick": { "hit": i < n },
        "controls": {
          "day_gain": { "hit": false },
          "five_day_gain": { "hit": false },
          "turnover": { "hit": false },
        },
        "pool_hits": 1,
        "known": 100,
      } : Json)
  })
}

///|
test "a draw, a lucky day, or one good half never earns a discovery" {
  assert_eq(lane_tail(1, 0), 0.5)
  assert_true(lane_gate(gate_rows(0)) is { "verdict": "simple", .. })
  assert_true(lane_gate(gate_rows(15)) is { "verdict": "unstable", .. })
  let lucky = gate_rows(1)
  lucky[15] = lucky[0]
  assert_true(lane_gate(lucky) is { "verdict": "weak", .. })
  assert_true(lane_gate(gate_rows(25)) is { "verdict": "replicated", .. })
  let rows = gate_rows(30)
  rows[3] = { "pick": { "status": "unknown" } }
  assert_true(lane_gate(rows) is { "verdict": "unobserved", .. })
}

///|
test "only a frozen prospective confirmation pays and it cannot pay twice" {
  let plan : Json = { "program": [["score", "id", "c"], ["eligible", "id", 1]] }
  let methods : Json = {
    "designs": [
      { "by": "X", "lanes": { "debut": plan, "repeatup": plan, "entry": plan } },
    ],
  }
  let gate : Json = {
    "audit": {
      "tests": [
        {
          "by": "X",
          "lane": "debut",
          "signature": lane_signature(plan, "debut"),
          "candidate": true,
        },
      ],
    },
    "frozen": {
      "methods": sha(methods.stringify()),
      "day": "2026-12-25",
      "target": "2026-12-28",
      "at": "2026-12-27",
      "minute": 800,
    },
  }
  let result : Json = {
    "daily": gate_rows(30),
    "plan_sha": sha(plan.stringify()),
  }
  let forward : Json = {
    "stage": "forward",
    "sessions": 30,
    "first": "2026-12-25",
    "day": "2027-02-05",
    "reviewed": true,
    "results": [
      {
        "by": "X",
        "lanes": { "debut": result, "repeatup": result, "entry": result },
      },
    ],
  }
  let seen = Set([])
  assert_true(lane_awards(gate, methods, forward, seen) is { "reward": 1, .. })
  assert_true(lane_awards(gate, methods, forward, seen) is { "reward": 0, .. })
  guard forward is Object(fields) else { fail("missing") }
  fields["stage"] = "revision"
  assert_true(
    (Some(lane_awards(gate, methods, forward, Set([]))) catch { _ => None })
    is None,
  )
}
