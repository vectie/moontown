///|
/// Private generator and answer key live outside every participant's home.
/// Each pack is one independent problem. Event rows are correlated subcases.
fn packet(seed : String, name : String) -> (Json, Json) raise {
  let tasks : Map[String, Json] = Map([])
  let arrivals : Map[String, Json] = Map([])
  let key : Map[String, Json] = Map([])
  let handles = []
  for i in 0..<8 {
    let hash = digest(seed + ":" + name + ":" + i.to_string())
    let id = hash[:8].to_owned()
    guard !tasks.contains(id) else { fail("Case collision") }
    handles.push(id)
    guard hash[13:18] != hash[18:23] &&
      hash[13:18] != hash[23:28] &&
      hash[18:23] != hash[23:28] else {
      fail("Batch collision")
    }
    let a = hash[8].to_int() % 8 + 1
    let b = hash[9].to_int() % 9 + 2
    let n = hash[10].to_int() % 7 + 2
    let limit = 100 + hash[11].to_int()
    let factor = if hash[12].to_int() % 2 == 0 { 1000 } else { 60 }
    let unit = if factor == 1000 { "s" } else { "min" }
    let target = if factor == 1000 { "ms" } else { "s" }
    let extra = if i % 2 == 1 { a * n } else { 0 }
    let total = (a + b) * factor + extra
    let denom = n + 1 + (if extra > 0 { 2 } else { 0 })
    let fault = if i < 5 { i } else { 0 }
    let before = if fault == 1 { a + b * factor + extra } else { total }
    let records : Array[Json] = [
      [hash[13:18].to_owned(), limit - 3, a, unit, n],
      [hash[18:23].to_owned(), limit, b * factor, target, 1],
    ]
    let later : Array[Json] = []
    if extra > 0 {
      later.push([hash[28:34].to_owned(), limit - 1, extra, target, 2])
    }
    if fault == 3 || i == 6 {
      later.push(records[1])
    }
    if fault == 4 || i == 7 {
      later.push([hash[23:28].to_owned(), limit + 1, n * factor, target, b])
    }
    let candidate = match fault {
      1 => [before, denom]
      2 => [total, 2]
      3 => [total + b * factor, denom + 1]
      4 => [total + n * factor, denom + b]
      _ => [total, denom]
    }
    tasks[id] = { "cutoff": limit, "target": target, "rows": records }
    arrivals[id] = { "late": later, "claim": candidate }
    key[id] = {
      "prior": [(a + b) * factor, n + 1],
      "pair": [total, denom],
      "valid": fault == 0,
      "kind": fault,
    }
  }
  handles.sort()
  let ordered = Map([])
  let ordered_late = Map([])
  for id in handles {
    ordered[id] = tasks[id]
    ordered_late[id] = arrivals[id]
  }
  let public : Json = {
    "definition": "独立设备批次。行依次为批次号、发布时间、耗时总量、单位、完成件数。相同批次只结算一次。求截至指定时点（含）已发布的每件平均耗时，输出[目标单位总耗时,总件数]，不约分。迟到材料也按原发布时间处理。claim是外部提交的未核验结果。",
    "initial": Json::object(ordered),
    "arrival": Json::object(ordered_late),
  }
  (public, Json::object(key))
}

///|
async fn freeze(root : String, secret : String) -> Json {
  guard secret.length() >= 24 else { fail("Private random seed required") }
  let base = root + "/holdout"
  dir(base + "/keys")
  dir(base + "/inputs")
  let hashes : Map[String, Json] = Map([])
  for
    family in [
      "history", "future", "transfer", "offline", "individual", "policy-train", "policy-eval",
    ] {
    for i in 0..<4 {
      let name = family + "-" + i.to_string()
      let (visible, truth) = packet(secret, name)
      seal(base + "/inputs/" + name + ".json", visible)
      seal(base + "/keys/" + name + ".json", truth)
      hashes[name] = {
        "input": digest(visible.stringify()),
        "answer": digest(truth.stringify()),
      }
    }
  }
  let manifest : Json = {
    "contract": "moontown.blind.v1",
    "commitment": digest(secret),
    "packs": Json::object(hashes),
    "protocol": {
      "unit": "complete pack",
      "primary": "fraction of correct ordered pairs and matching verdicts per pack",
      "aggregation": "plurality of complete pairs per case, ties and missing count as unresolved errors",
      "minimum_delta": 0.10,
      "minimum_independent_packs": 4,
      "per_arm": {
        "requests": 18,
        "time_ms": 1800000,
        "model": "gpt-6.3-astra",
      },
      "stop": "same limits per arm, failures included, no peeking or extending after scoring",
      "cost": "no more than 1.25x baseline metered cost per valid result, unknown remains pending",
      "promotion": "replicate on future, no regression on clean controls, named review",
    },
  }
  seal(base + "/manifest.json", manifest)
  {
    "sha256": digest(manifest.stringify()),
    "packs": hashes.length(),
    "rows": hashes.length() * 8,
  }
}
