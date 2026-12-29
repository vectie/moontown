///|
test "overnight proposals require named signals and seven weights, no calendar targeting" {
  let answer : Json = {
    "filing": [["合同", 2]],
    "policy": ["补贴"],
    "industry": ["扩产"],
    "themes": ["光伏"],
    "avoid": [],
    "weights": [0.5, 0.2, 0.4, 0.7, 0, -1, 0.5],
    "refute": "条件不成立",
    "idea": "扩产",
  }
  assert_true(overnight_valid(answer))
  guard answer is Object(o) else { fail("No input") }
  o["filing"] = [["2026-11-20", 1]]
  assert_false(overnight_valid(answer))
  o["filing"] = [["合同", 1]]
  o["weights"] = [1, 2, 3]
  assert_false(overnight_valid(answer))
}

///|
test "a shift in the price-only control makes the comparison invalid" {
  let baseline : Array[Json] = []
  let evaluated : Array[Json] = []
  for name in research_residents {
    let previous : Json = {
      "signal": "d",
      "target": "t",
      "pick": { "status": "abstain" },
      "eligible": 30,
      "pool_hits": 2,
    }
    let trial : Json = {
      "day": "d",
      "target": "t",
      "unsealed": {
        "price": { "status": "abstain" },
        "eligible": 30,
        "actual": 2,
      },
    }
    baseline.push({
      "by": name,
      "lanes": { "firstopen": { "daily": Array::make(30, previous) } },
    })
    evaluated.push({ "by": name, "daily": Array::make(30, trial) })
  }
  let prior : Json = { "results": baseline }
  let now : Json = {
    "results": evaluated,
    "scored": false,
    "historical_only": true,
  }
  night_reconcile(prior, now)
  guard evaluated[0] is { "daily": [{ "unsealed": Object(row), .. }, ..], .. } else {
    fail("Missing trial")
  }
  row["price"] = { "symbol": "600000.SH" }
  assert_false(
    try {
      night_reconcile(prior, now)
      true
    } catch {
      _ => false
    },
  )
}
