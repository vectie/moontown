///|
fn lab_stop(input : Json) -> Json raise {
  guard input is Object(entries) &&
    input is { "previous": plan, "observations": Array(blocks), .. } else {
    fail("Missing stop evidence")
  }
  let result = entries.copy()
  if plan is { "action": "pause", .. } {
    result["must_retire"] = true
    return Json::object(result)
  }
  guard plan
    is {
      "stop": {
        "metric": String(metric),
        "floor": Number(floor, ..),
        "minimum": Number(minimum, ..),
        ..
      },
      ..
    } else {
    fail("Missing stop")
  }
  let mut total = 0.0
  let mut numerator = 0.0
  for b in blocks {
    guard b
      is {
        "chosen": {
          "n": Number(n, ..),
          "kept": Number(k, ..),
          "correct": Number(c, ..),
          "hits": Number(h, ..),
          "alerts": Number(a, ..),
          ..
        },
        ..
      } else {
      fail("No chosen metric")
    }
    total += if metric == "precision" { a } else { n }
    numerator += match metric {
      "lift" => c - k
      "accuracy" => c
      "precision" => h
      _ => fail("Unknown stop")
    }
  }
  result["statistic"] = { "numerator": numerator, "denominator": total }
  result["must_retire"] = ToJson::to_json(
    total >= minimum && numerator / total < floor,
  )
  Json::object(result)
}

///|
fn lab_key(plan : Json) -> String raise {
  let refs = character_terms(plan)
  guard plan is { "h": h, .. } &&
    refs.get("side") is Some(direction) &&
    refs.get("turn") is Some(turn) else {
    fail("Missing forecast")
  }
  sha(([h, direction, turn] : Json).stringify())
}

///|
fn lab_recycled(plan : Json, prior : Array[Json]) -> Bool raise {
  if plan is { "action": "pause", .. } {
    return false
  }
  let key = lab_key(plan)
  let mut retired = plan is { "action": "replace", .. }
  for i = prior.length() - 1; i >= 0; i = i - 1 {
    let prev = prior[i]
    if retired && !(prev is { "action": "pause", .. }) && lab_key(prev) == key {
      return true
    }
    if prev is { "action": "replace" | "pause", .. } {
      retired = true
    }
  }
  false
}
