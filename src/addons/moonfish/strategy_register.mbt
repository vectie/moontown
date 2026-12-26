///|
/// At maturity, bind every reported outcome to BOTH original MoonProj
/// receipts and the pre-existing membership file. No retrospective cohort.
async fn check_settlements(dir : String, marks : Array[Json], h : Json) -> Unit {
  let ledger = dir + "/forward"
  let frozen : Map[String, Json] = Map([])
  let settled : Map[String, Json] = Map([])
  for file in @fs.readdir(ledger) {
    guard file.has_suffix(".job.supervision") else { continue }
    let key = file[:file.length() - ".job.supervision".length()].to_owned()
    let replay = ledger + "/" + key + ".replay.supervision"
    let first = read_daily(ledger + "/" + file)
    guard @fs.exists(replay) &&
      read_daily(replay) == first &&
      first
      is {
        "worker": "moonfish",
        "input_sha256": String(input),
        "output_sha256": String(output),
        "reviewed": true,
        "result": result,
        ..
      } &&
      key == input &&
      sha(result.stringify()) == output else {
      continue
    }
    match result {
      { "freeze": { "day": String(d), .. } as group, .. } => frozen[d] = group
      { "outcome": { "signal": String(s), .. }, "mature": true, .. } =>
        settled[s] = result
      _ => ()
    }
  }
  for mark in marks {
    guard mark is { "signal": String(date), .. } &&
      frozen.get(date) is Some({ "h": horizon, .. } as snapshot) &&
      h == horizon &&
      read_daily(ledger + "/" + date + ".json") == snapshot &&
      settled.get(date) is Some({ "outcome": outcome, .. } as result) &&
      read_daily(ledger + "/" + date + ".outcome") == result &&
      outcome == mark else {
      fail("Missing or changed prospective evidence")
    }
  }
}

///|
async fn strategy_study(root : String, row : Json, through : String) -> Json? {
  guard row
    is {
      "folder": String(folder),
      "day": String(day),
      "book": String(book),
      "fingerprint": String(signature),
      "result": String(proof),
      "public": {
        "status": "replayed",
        "id": String(id),
        "measurement": { "early": early, "late": late, .. },
        ..
      } as publication,
      ..
    } &&
    day <= through else {
    return None
  }
  let dir = root + "/commons/" + folder
  if @fs.exists(dir + "/superseded.json") {
    return None
  }
  let evidence = read_daily(dir + "/evidence.json")
  guard evidence
    is {
      "plan": {
        "program": Array(_),
        "h": h,
        "schedule": { "minimum": minimum, "every": every, "basis": basis, .. },
        ..
      } as plan,
      "public": original,
      "proof": String(p),
      ..
    } &&
    !(plan is { "pair": _, .. }) &&
    !(plan is { "split": _, .. }) &&
    !(plan is { "moonbit": _, .. }) else {
    return None
  }
  guard original == publication &&
    proof == p &&
    book == "idea" + sha(evidence.stringify())[:20].to_owned() &&
    open_signature(plan) == signature else {
    fail("Changed study")
  }
  let path = dir + "/tracking.json"
  let mut ready = false
  let mut marks : Array[Json] = []
  if @fs.exists(path) {
    guard read_daily(path)
      is {
        "id": String(key),
        "at": String(at),
        "plan": { "minimum": n, "every": step, .. },
        "basis": frozen,
        "marks": Array(observations),
        "status": String(status),
        ..
      } &&
      key == id &&
      at <= through &&
      n == minimum &&
      step == every &&
      basis == frozen else {
      fail("Changed sampling rule")
    }
    if status == "retired" {
      return None
    }
    ready = status == "review_due"
    marks = observations
    if ready && !marks.any(m => m is { "missing": true, .. }) {
      let trial = read_daily(dir + "/experiment.json")
      guard sha(trial.stringify()) == proof &&
        trial
        is {
          "day": String(d),
          "early": { "summary": a, .. },
          "late": { "summary": b, .. },
          ..
        } &&
        d == day &&
        early == a &&
        late == b else {
        fail("Changed historical evidence")
      }
      check_settlements(dir, marks, h)
    }
  }
  Some({
    "id": id,
    "published": day,
    "signature": signature,
    "early": early,
    "late": late,
    "minimum": minimum,
    "ready": ready,
    "marks": marks,
  })
}

///|
/// Only a completed, reproduced review joins the paper roster. Register
/// effective dates at the actual review time, including after downtime.
async fn refresh_strategies(
  root : String,
  day : String,
  log : Array[Json],
) -> Json {
  let market = publish_daily_market(root, day)
  let dir = root + "/strategies"
  let studies : Array[Json] = []
  let excluded : Array[Json] = []
  for row in log {
    guard row is { "public": { "status": "replayed", "id": id, .. }, .. } &&
      !open_retired(log, row) else {
      continue
    }
    let study = strategy_study(root, row, day) catch {
      e => {
        excluded.push({ "id": id, "reason": e.to_string() })
        continue
      }
    }
    if study is Some(value) {
      studies.push(value)
    }
  }
  let job : Json = {
    "contract": "moonfish.strategy-review.v1",
    "tape": { "day": day, "adjusted": false, "market": market },
    "studies": studies,
  }
  let review = open_compute(dir, job)
  guard review is { "results": Array(rows), .. } &&
    rows.length() == studies.length() else {
    fail("Incomplete review")
  }
  let qualified : Array[Json] = []
  let now = daily_clock().0
  for i, verdict in rows {
    guard verdict
      is {
        "id": String(id),
        "signature": String(key),
        "status": "paper_strategy",
        "historical_pass": true,
        "prospective_pass": true,
        ..
      } else {
      continue
    }
    guard studies[i]
      is { "id": String(original), "signature": String(expected), .. } &&
      original == id &&
      expected == key else {
      fail("Wrong strategy identity")
    }
    let file = dir + "/" + sha(id) + ".json"
    if !@fs.exists(file) {
      persist(
        file,
        (
          {
            "id": id,
            "signature": key,
            "approved": now,
            "through": day,
            "input": sha(job.stringify()),
            "verdict": verdict,
            "orders_enabled": false,
          } : Json).stringify(),
      )
    }
    let receipt = read_daily(file)
    guard receipt is { "verdict": checked, "approved": String(approved), .. } &&
      checked == verdict &&
      approved <= now else {
      fail("Changed admission")
    }
    qualified.push(receipt)
  }
  let summary : Json = {
    "market": market,
    "day": day,
    "studies": rows,
    "promoted": qualified,
    "excluded": excluded,
    "orders_enabled": false,
    "reviewed": true,
    "historical_pass": rows
    .filter(r => r is { "historical_pass": true, .. })
    .length(),
    "prospective_pass": rows
    .filter(r => r is { "prospective_pass": true, .. })
    .length(),
  }
  resident_write(dir + "/registry.json", summary.stringify())
  summary
}

///|
async fn approved_scores(root : String, through : String) -> Array[String] {
  let path = root + "/strategies/registry.json"
  let ids = []
  if @fs.exists(path) &&
    read_daily(path) is { "day": String(d), "promoted": Array(rows), .. } &&
    d <= through {
    for row in rows {
      if row is { "approved": String(at), "id": String(id), .. } &&
        at < through &&
        read_daily(root + "/strategies/" + sha(id) + ".json") == row {
        ids.push(id)
      }
    }
  }
  ids
}
