///|
async fn bound_period(root : String, period : String) -> (String, Json) {
  let paths = @fs.readdir(root).filter(s => {
    s.has_prefix(period + "-") && s.has_suffix(".json")
  })
  guard paths is [file] else {
    fail("One frozen input per period required for " + period)
  }
  let text = @fs.read_file(root + "/" + file).text()
  let sum = sha(text)
  guard file == period + "-" + sum + ".json" else {
    fail("Changed snapshot " + period)
  }
  (sum, @json.parse(text, reject_duplicate_keys=true))
}

///|
let earnings_signals : Array[String] = ["growth", "mid", "above", "below"]

///|
fn earnings_test(a : String, y : Int32) -> Proposal {
  {
    a,
    b: "trend",
    x: 1,
    y,
    exit: "close",
    metric: "win",
    direction: if a == "below" {
      -1
    } else {
      1
    },
    reason: "main board earnings",
    answer: "-",
  }
}

///|
fn score_report(
  key : String,
  raw : Json,
  tests : Map[String, Window],
) -> Json raise {
  guard raw is Object(m) &&
    raw is { "bits": Array(bits), "n": Number(n, ..), .. } &&
    n == bits.length().to_double() &&
    bits.length() is (1..<=1000) else {
    fail("Invalid review size")
  }
  let names = earnings_signals + ["trend"]
  let rows : Array[(Map[String, Bool], Bool)] = []
  for item in bits {
    let value : Int32 = @json.from_json(item)
    guard value is (0..<=63) else { fail("Unexpected condition") }
    let flags : Map[String, Bool] = Map([])
    for i, name in names {
      flags[name] = (value & (1 << i)) != 0
    }
    rows.push((flags, value >= 32))
  }
  let outcomes : Map[String, Json] = Map([])
  for a in earnings_signals {
    for y in 0..<2 {
      let id = a + "-" + y.to_string()
      let w = measure_against(earnings_test(a, y), rows, names)
      tests[key + "-" + id] = w
      outcomes[id] = ToJson::to_json(w)
    }
  }
  let result = m.copy()
  result.remove("bits")
  result["measurements"] = Json::object(outcomes)
  Json::object(result)
}

///|
async fn expectation_study(
  feeds : String,
  prices : String,
  run : String,
) -> String {
  @fs.mkdir(run, recursive=true, allow_exist=true, permission=0o700)
  let periods = ["2025-12-31", "2026-03-31", "2026-06-30", "2026-09-30"]
  let sources : Array[Json] = []
  let packets = []
  for period in periods {
    let (source, calendar) = bound_period(feeds, period)
    let (marks, quotes) = bound_period(prices, period)
    guard calendar
      is {
        "schema": "moonfind.earnings.v1",
        "period": String(p),
        "precision": "day",
        "cohort": {
          "pairs": Array(rows),
          "excluded": drops,
          "issuers": issuers,
          ..
        },
        ..
      } &&
      p == period &&
      quotes
      is {
        "schema": "moonfish.earnings-sessions.v1",
        "source": String(h),
        "adjustment": "unadjusted",
        "sessions": sessions,
        "bars": values,
        ..
      } &&
      h == source else {
      fail("Unpaired filing and quote snapshots")
    }
    sources.push({
      "period": p,
      "filings": source,
      "quotes": marks,
      "issuers": issuers,
      "excluded": drops,
      "matched": rows.length(),
    })
    packets.push((rows, sessions, values))
  }
  let design : Json = {
    "protocol": "moontown.mainboard-expectations.v1",
    "inputs": sources,
    "signal": earnings_signals,
    "state": "previous session close above open, both states",
    "event": "first session strictly after notice, close > open by 10 bp",
    "periods": periods,
    "screen": periods[0],
    "diagnostic": periods[1],
    "validation": periods[2],
    "replication": periods[3],
    "transfer": "other exchange, replication period",
    "alpha": 0.05,
    "budget": 24,
  }
  persist(run + "/design.json", design.stringify())
  let tests : Map[String, Window] = Map([])
  let tables : Map[String, Json] = Map([])
  let venues = ["SH", "SZ"]
  let history : Array[Json] = []
  for i, packet in packets {
    let (rows, sessions, values) = packet
    let period = periods[i]
    let assignment : Json = {
      "contract": "moonfish.earnings-panel.v1",
      "period": period,
      "rows": rows,
      "history": history,
      "sessions": sessions,
      "bars": values,
    }
    let path = run + "/" + period + ".job"
    persist(path, assignment.stringify())
    guard supervised_result(path)
      is {
        "contract": "moonfish.earnings-result.v1",
        "period": String(p),
        "boards": Object(boards),
        "reviewed": true,
        ..
      } &&
      p == period else {
      fail("Missing board review")
    }
    for venue in venues {
      let key = period + "-" + venue
      guard boards.get(venue) is Some(summary) else { fail("Missing cohort") }
      tables[key] = score_report(key, summary, tests)
    }
    history.append(rows)
  }
  let checks : Map[String, Json] = Map([])
  for i, venue in venues {
    for name in earnings_signals {
      for y in 0..<2 {
        let suffix = "-" + name + "-" + y.to_string()
        let key = venue + suffix
        let result = verdict(
          earnings_test(name, y),
          false,
          tests[periods[0] + "-" + key],
          tests[periods[2] + "-" + key],
          tests[periods[3] + "-" + key],
          tests[periods[3] + "-" + venues[1 - i] + suffix],
        )
        checks[key] = Json(result)
      }
    }
  }
  // Daily records can cluster by disclosure date. This historical diagnostic
  // can reject a hypothesis, but cannot mint any learning credit.
  let summary : Json = {
    "design": design,
    "boards": tables,
    "verdicts": checks,
    "scored": false,
  }
  let report = summary.stringify()
  persist(run + "/report.json", report)
  let done : Json = {
    "status": "complete",
    "sha256": sha(report),
    "checks": checks,
  }
  done.stringify()
}
