///|
/// Contract with each product's local meter. Only paired aggregates enter
/// Town. One row is one distinct workload, including unsuccessful attempts.
#derive(FromJson, ToJson)
priv struct Meter {
  calls : Int32
  repeats : Int32
  ms : Double
  usd : Double?
  human_ms : Double?
  verified : Int32
  errors : Int32
  recurrent : Int32
  reused : Int32
}

///|
#derive(FromJson, ToJson)
priv struct Paired {
  issue : String
  revision : String
  held : Bool
  status : String
  opportunities : Int32
  control : Meter
  treatment : Meter
}

///|
fn sane(a : Meter, n : Int32) -> Bool {
  a.calls >= 0 &&
  a.repeats >= 0 &&
  a.repeats <= a.calls &&
  a.ms >= 0.0 &&
  a.usd.unwrap_or(0.0) >= 0.0 &&
  a.verified >= 0 &&
  a.errors >= 0 &&
  a.verified + a.errors <= n &&
  a.human_ms.unwrap_or(0.0) >= 0.0 &&
  a.recurrent >= 0 &&
  a.recurrent <= a.errors &&
  a.reused >= 0 &&
  a.reused <= a.verified
}

///|
fn totals(rows : Array[Meter]) -> Json {
  let mut calls = 0
  let mut repeats = 0
  let mut ms = 0.0
  let mut usd = 0.0
  let mut manual = 0.0
  let mut prices = 0
  let mut staffed = 0
  let mut valid = 0
  let mut errors = 0
  let mut recurrent = 0
  let mut reused = 0
  for x in rows {
    calls += x.calls
    repeats += x.repeats
    ms += x.ms
    if x.usd is Some(fee) {
      usd += fee
      prices += 1
    }
    if x.human_ms is Some(t) {
      manual += t
      staffed += 1
    }
    valid += x.verified
    errors += x.errors
    recurrent += x.recurrent
    reused += x.reused
  }
  let known = prices == rows.length() && prices > 0
  {
    "calls": calls,
    "repeats": repeats,
    "elapsed_ms": ms,
    "verified": valid,
    "errors": errors,
    "verified_reuse": reused,
    "recurring_errors": recurrent,
    "human_ms": if staffed == rows.length() && staffed > 0 {
      ToJson::to_json(manual)
    } else {
      Json::null()
    },
    "usd": if known {
      ToJson::to_json(usd)
    } else {
      Json::null()
    },
    "per_verified_usd": if known && valid > 0 {
      ToJson::to_json(usd / valid.to_double())
    } else {
      Json::null()
    },
  }
}

///|
fn domain_report(data : Json) -> Json raise {
  guard data
    is {
      "schema": "moontown.aggregates.v1",
      "scope": String(scope),
      "domain": String(domain),
      "grant": String(grant),
      "floor": Number(floor, ..),
      "rows": Array(records),
      "authorized": true,
      ..
    } &&
    safe_name(scope) &&
    !grant.is_blank() &&
    domain
    is ("moongate"
    | "lunanexa"
    | "moonbook"
    | "moonfind"
    | "moondesk"
    | "moonedit"
    | "mooncast"
    | "moonmoon"
    | "moonphys"
    | "moonmold"
    | "moonwatt"
    | "moonlink"
    | "community") &&
    floor > 0.0 &&
    floor <= 1.0 &&
    (domain != "community" || data is { "consent": true, .. }) else {
    fail("Missing approved aggregate scope")
  }
  let all : Map[String, Paired] = Map([])
  let counts : Map[String, Int32] = Map([])
  let held = []
  let mut opportunities = 0
  let mut failures = 0
  let mut go = true
  let mut first = Json::null()
  for item in records {
    let row : Paired = @json.from_json(item)
    guard row.issue.length() == 64 &&
      row.revision.length() == 64 &&
      row.opportunities > 0 &&
      sane(row.control, row.opportunities) &&
      sane(row.treatment, row.opportunities) &&
      row.status
      is ("complete" | "failed" | "withdrawn" | "missing" | "unresolved") else {
      fail("Invalid aggregate")
    }
    if all.get(row.issue) is Some(old) {
      guard ToJson::to_json(old) == ToJson::to_json(row) else {
        fail("Reused issue")
      }
      continue
    }
    all[row.issue] = row
    counts[row.status] = counts.get(row.status).unwrap_or(0) + 1
    if row.status == "complete" && first is Null {
      first = ToJson::to_json(row)
    }
    if !row.held {
      continue
    }
    held.push(row)
    opportunities += row.opportunities
    let a = row.control
    let b = row.treatment
    if row.status != "complete" {
      failures += 1
      go = false
    }
    if b.verified < a.verified ||
      b.errors > a.errors ||
      b.recurrent > a.recurrent ||
      b.verified.to_double() < floor * row.opportunities.to_double() {
      go = false
    }
  }
  let before = totals(held.map(r => r.control))
  let after = totals(held.map(r => r.treatment))
  let measured = before is { "usd": Number(_), "human_ms": Number(_), .. } &&
    after is { "usd": Number(_), "human_ms": Number(_), .. }
  let better = if before
    is {
      "elapsed_ms": Number(t, ..),
      "repeats": Number(n, ..),
      "per_verified_usd": Number(p, ..),
      "recurring_errors": Number(e, ..),
      "verified_reuse": Number(u, ..),
      "human_ms": Number(m, ..),
      ..
    } &&
    after
    is {
      "elapsed_ms": Number(tt, ..),
      "repeats": Number(nn, ..),
      "per_verified_usd": Number(pp, ..),
      "recurring_errors": Number(ee, ..),
      "verified_reuse": Number(uu, ..),
      "human_ms": Number(mm, ..),
      ..
    } {
    tt <= t &&
    pp <= p &&
    mm <= m &&
    nn <= n &&
    (if domain is ("moonbook" | "moonfind") {
      ee < e || uu > u
    } else {
      pp < p || tt < t || nn < n || mm < m
    })
  } else {
    false
  }
  {
    "case": first,
    "scope": scope,
    "grant": grant,
    "domain": domain,
    "attempts": all.length(),
    "status": counts,
    "duplicates": records.length() - all.length(),
    "new_problems": held.length(),
    "incomplete": failures,
    "opportunities": opportunities,
    "control": before,
    "treatment": after,
    "quality_floor": floor,
    "quality_met": go && !held.is_empty(),
    "cost_complete": measured,
    "decision": if go && measured && held.length() >= 4 && better {
      "review"
    } else {
      "hold"
    },
  }
}

///|
async fn compare_domain(root : String, input : Json) -> Json {
  let result = domain_report(input)
  let path = root +
    "/domains/" +
    field(result, "domain") +
    "/" +
    field(result, "scope")
  dir(path)
  seal(path + "/" + digest(input.stringify()) + ".json", result)
  result
}
