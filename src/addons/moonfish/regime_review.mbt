///|
fn compact_regime(block : Json) -> Json raise {
  guard block is { "first": first, "last": last, "books": Object(books), .. } else {
    fail("No policy paths")
  }
  let summary = Map([])
  for k, book in books {
    guard book is Array(accounts) else { fail("No accounts") }
    let horizons = []
    for record in accounts {
      guard record is Object(row) else { fail("No balances") }
      let fields = row.copy()
      fields.remove("path")
      horizons.push(Json::object(fields))
    }
    summary[k] = Json::array(horizons)
  }
  { "first": first, "last": last, "books": Json::object(summary) }
}

///|
fn regime_report(
  design : Json,
  rules : Array[Hypothesis],
  experience : Array[Array[Json]],
  blocks : Array[Json],
  first : Json,
  second : Json,
) -> Json raise {
  let train = []
  let periods = []
  for block in blocks {
    train.append(regime_observations(block, "sh"))
    periods.push(compact_regime(block))
  }
  let validation = regime_observations(first, "sh")
  let replication = regime_observations(second, "sh")
  let transfer = regime_observations(second, "sz")
  let seen = Set([])
  let mut reward = 0
  let mut loss = 0
  let mut checks = 0
  let mut regressible = 0
  let scores : Array[Json] = []
  for i, rule in rules {
    let p = rule.question()
    let key = p.family()
    let prior = measure_against(p, train, regime_keys)
    let a = measure_against(p, validation, regime_keys)
    let b = measure_against(p, replication, regime_keys)
    let c = measure_against(p, transfer, regime_keys)
    let status = verdict(p, seen.contains(key), prior, a, b, c)
    seen.insert(key)
    if status == "new" {
      reward += 1
    }
    let record = experience[i % 3][i / 3]
    guard record is { "id": String(id), "readback": check, .. } else {
      fail("Missing agent experiment")
    }
    if check is { "loss": Number(amount, ..), "baseline": String(basis), .. } {
      loss += amount.to_int()
      checks += 1
      if basis != "" {
        regressible += 1
      }
    }
    scores.push({
      "id": id,
      "hypothesis": rule,
      "screen": prior,
      "validation": a,
      "replication": b,
      "transfer": c,
      "verdict": status,
    })
  }
  {
    "design": design,
    "families": seen.length(),
    "reward": reward,
    "loss": loss,
    "checks": checks,
    "comparable": regressible,
    "experiments": scores,
    "feedback": experience,
    "discovery": periods,
    "validation": compact_regime(first),
    "replication": compact_regime(second),
    "orders_enabled": false,
  }
}
