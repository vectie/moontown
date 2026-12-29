///|
/// A directional exact paired sign test. Days on which both picks have
/// the same result are uninformative about the direction of the edge.
fn lane_tail(wins : Int32, losses : Int32) -> Double {
  let n = wins + losses
  let mut weight = 1.0
  for _ in 0..<n {
    weight *= 0.5
  }
  let mut tail = 0.0
  for k in wins..<=n {
    tail += combinations(n, k) * weight
  }
  tail.min(1.0)
}

///|
let lane_rules : ReadOnlyArray[String] = [
  "day_gain", "five_day_gain", "turnover",
]

///|
fn lane_gate(rows : Array[Json], lane~ : String = "") -> Json raise {
  guard rows.length() == 30 else { fail("Expected thirty outcomes") }
  let mut worst = 0.0
  let mut halves = true
  let mut beat = true
  let stats : Map[String, Json] = Map([])
  let mut complete = true
  let pool = [0.0, 0.0]
  for i, r in rows {
    if r
      is {
        "pick": { "hit": hit, .. },
        "known": Number(total, ..),
        "pool_hits": Number(h, ..),
        ..
      } &&
      total > 0 {
      pool[i / 15] += (if hit is true { 1.0 } else { 0.0 }) - h / total
    } else if !(r is { "pick": { "status": "abstain", .. }, .. }) {
      complete = false
    }
  }
  let rules = lane_rules.iter().collect()
  if lane == "repeatopen" {
    rules.push("locked_volume")
  }
  for rule in rules {
    let mut wins = 0
    let mut losses = 0
    let mut pairs = 0
    let net = [0, 0]
    for i, r in rows {
      guard r is { "pick": { "hit": x, .. }, "controls": Object(controls), .. } &&
        controls.get(rule) is Some({ "hit": y, .. }) else {
        continue
      }
      pairs += 1
      if x is true && y is false {
        wins += 1
        net[i / 15] += 1
      }
      if x is false && y is true {
        losses += 1
        net[i / 15] -= 1
      }
    }
    let p = lane_tail(wins, losses)
    worst = worst.max(p)
    halves = halves && net[0] > 0 && net[1] > 0
    beat = beat && wins > losses
    stats[rule] = {
      "wins": wins,
      "losses": losses,
      "paired": pairs,
      "half_net": net,
      "p": p,
    }
  }
  let cut = 0.05 /
    (research_residents.length() * limit_lanes.length()).to_double()
  let verdict = if !complete {
    "unobserved"
  } else if !beat || pool[0] + pool[1] <= 0 {
    "simple"
  } else if !halves || pool[0] <= 0 || pool[1] <= 0 {
    "unstable"
  } else if worst > cut {
    "weak"
  } else {
    "replicated"
  }
  {
    "verdict": verdict,
    "rules": stats,
    "pool_net": pool,
    "worst_p": worst,
    "threshold": cut,
  }
}

///|
/// An alias, title or dead row cannot change the scientific identity.
/// Also compare selected symbols to catch monotone re-scalings.
fn lane_signature(plan : Json, lane : String) -> String raise {
  let terms = character_terms(plan)
  guard terms.get("score") is Some(score) && terms.get("eligible") is Some(pool) else {
    fail("Missing score")
  }
  sha(([lane, score, pool] : Json).stringify())
}

///|
fn lane_path_key(rows : Array[Json], lane : String) -> String {
  let path = rows.map(row => {
    if row is { "pick": { "symbol": s, .. }, .. } {
      s
    } else {
      Json::null()
    }
  })
  sha(([lane, path] : Json).stringify())
}

///|
fn lane_gate_report(
  plans : Json,
  observations : Json,
  prior : Json,
  old : Json,
  seen : Set[String],
) -> Json raise {
  guard plans is { "designs": Array(designs), .. } &&
    observations is { "results": Array(results), .. } &&
    prior is { "designs": Array(base), .. } &&
    old is { "results": Array(before), .. } &&
    designs.length() == results.length() &&
    results.length() == research_residents.length() else {
    fail("Missing lane results")
  }
  let keys = if plans is { "objective": "next_open_at_limit", .. } {
    opening_lanes
  } else {
    limit_lanes
  }
  for d in base {
    if d is { "plan": { "action": "test", .. } as plan, .. } {
      for lane in keys {
        seen.insert(lane_signature(plan, lane))
      }
    } else if d is { "lanes": Object(programs), .. } {
      for lane in keys {
        seen.insert(lane_signature(programs[lane], lane))
      }
    }
  }
  let paths : Set[String] = Set([])
  for r in before {
    guard r is { "lanes": Object(lanes), .. } else {
      fail("Missing original ranking")
    }
    for lane, item in lanes {
      if item is { "daily": Array(days), .. } {
        paths.insert(lane_path_key(days, lane))
      }
    }
  }
  let reports : Array[Json] = []
  for i, d in designs {
    guard d is { "by": String(who), "lanes": Object(methods), .. } &&
      results[i] is { "by": String(author), "lanes": Object(lanes), .. } &&
      who == author else {
      fail("Unbound author")
    }
    for lane in keys {
      let plan = methods[lane]
      guard lanes[lane] is { "daily": Array(days), "plan_sha": String(key), .. } &&
        key == sha(plan.stringify()) else {
        fail("Unbound formula")
      }
      let signature = lane_signature(plan, lane)
      let behavior = lane_path_key(days, lane)
      let fresh = !seen.contains(signature) && !paths.contains(behavior)
      let gate = lane_gate(days, lane~)
      let candidate = fresh && gate is { "verdict": "replicated", .. }
      reports.push({
        "by": who,
        "lane": lane,
        "signature": signature,
        "behavior": behavior,
        "novel": fresh,
        "gate": gate,
        "candidate": candidate,
      })
      seen.insert(signature)
      paths.insert(behavior)
    }
  }
  {
    "tests": reports,
    "candidates": reports.filter(x => x is { "candidate": true, .. }).length(),
    "reward": 0,
    "historical_only": true,
  }
}
