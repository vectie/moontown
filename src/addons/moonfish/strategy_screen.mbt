///|
/// Only use a strategy from a previous publication, on a new real close.
/// The admissions ledger is independent of all nine discretionary choices.
async fn screen_strategies(
  h : Habitat,
  close : NominationDay,
  registry : Json,
) -> Unit {
  guard registry is { "day": String(day), "promoted": Array(qualified), .. } &&
    day == close.day &&
    day == daily_clock().0 else {
    return
  }
  for admission in qualified {
    guard admission
      is {
        "id": String(id),
        "signature": String(key),
        "approved": String(at),
        "through": String(end),
        "verdict": { "historical_pass": true, "prospective_pass": true, .. },
        ..
      } &&
      at < day &&
      end < day &&
      h.log.filter(e => {
        e is { "public": { "id": String(i), .. }, .. } && i == id
      })
      is [event] &&
      event is { "folder": String(folder), .. } &&
      !open_retired(h.log, event) else {
      continue
    }
    let dir = h.root + "/strategies/signals/" + day + "/" + sha(id)
    let path = dir + "/signal.json"
    if @fs.exists(path) {
      continue
    }
    daily_dir(dir)
    let source = h.root + "/commons/" + folder
    guard !@fs.exists(source + "/superseded.json") &&
      read_daily(source + "/evidence.json") is { "plan": plan, .. } &&
      open_signature(plan) == key else {
      fail("Changed approved recipe")
    }
    let screen = open_compute(dir, {
      "contract": "moonfish.nomination.v1",
      "stage": "screen",
      "plan": plan,
      "tape": close.tape,
      "peers": close.peers,
    })
    guard screen is { "plan_sha": String(digest), "picks": Array(rows), .. } &&
      digest == sha(plan.stringify()) else {
      fail("Unbound strategy screen")
    }
    let review : Json = if rows is [{ "symbol": String(code), .. } as pick, ..] {
      let result = open_compute(dir, {
        "contract": "moonfish.nomination.v1",
        "stage": "review",
        "tape": close.tape,
        "peers": close.peers,
        "plan": plan,
        "pick": pick,
        "history": nomination_quotes(close, code),
      })
      guard result is { "plan_sha": String(fp), "pick": checked, .. } &&
        fp == digest &&
        checked == pick else {
        fail("Changed strategy pick")
      }
      result
    } else {
      Json::null()
    }
    if daily_clock().0 != day {
      return
    }
    let signal : Json = {
      "day": day,
      "strategy": id,
      "signature": key,
      "market": close.proof,
      "prospective_pass": true,
      "status": if review is { "historical_pass": true, .. } {
        "paper_candidate"
      } else if rows.is_empty() {
        "empty"
      } else {
        "withheld"
      },
      "qualification": admission,
      "current_review": review,
      "orders_enabled": false,
    }
    persist(path, signal.stringify())
  }
}

///|
async fn strategy_status(root : String) -> Json {
  let base = root + "/strategies"
  if !@fs.exists(base + "/registry.json") {
    return { "status": "awaiting_verified_market", "orders_enabled": false }
  }
  let registry = read_daily(base + "/registry.json")
  guard registry is Object(fields) &&
    registry
    is {
      "day": String(day),
      "market": { "sha256": String(proof), .. },
      "promoted": Array(studies),
      ..
    } else {
    fail("Missing strategy registry")
  }
  let signals : Array[Json] = []
  for study in studies {
    guard study is { "id": String(id), .. } else { fail("Missing strategy id") }
    let file = base + "/signals/" + day + "/" + sha(id) + "/signal.json"
    if !@fs.exists(file) {
      continue
    }
    let record = read_daily(file)
    guard record
      is {
        "qualification": receipt,
        "market": String(key),
        "day": String(at),
        "orders_enabled": false,
        ..
      } &&
      key == proof &&
      at == day &&
      receipt == study else {
      fail("Stale strategy signal")
    }
    signals.push(record)
  }
  fields["signals"] = Json::array(signals)
  registry
}
