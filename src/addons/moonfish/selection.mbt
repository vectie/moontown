///|
#derive(ToJson)
priv struct Score {
  days : Int32
  trades : Int32
  wins : Int32
  absent : Int32
  unresolved : Array[String]
  net_pct : Double?
  stress_pct : Double?
  drawdown_pct : Double?
}

///|
fn score(days : Array[Session], arm : Int32) -> Score raise {
  let mut nav = 1.0
  let mut stress = 1.0
  let mut high = 1.0
  let mut dd = 0.0
  let mut trades = 0
  let mut wins = 0
  let mut absent = 0
  let unresolved = []
  for day in days {
    match simulate(day, arm) {
      Cash => ()
      Absent => absent += 1
      OpenRisk => unresolved.push(day.date)
      Closed(bp) => {
        trades += 1
        if bp > 10.0 {
          wins += 1
        }
        nav *= 1.0 + (bp - 10.0) / 10000.0
        stress *= 1.0 + (bp - 20.0) / 10000.0
        if nav > high {
          high = nav
        }
        if 1.0 - nav / high > dd {
          dd = 1.0 - nav / high
        }
      }
    }
  }
  fn pct(value : Double) -> Double? {
    if unresolved.is_empty() {
      Some(value * 100.0)
    } else {
      None
    }
  }
  {
    days: days.length(),
    trades,
    wins,
    absent,
    unresolved,
    net_pct: pct(nav - 1.0),
    stress_pct: pct(stress - 1.0),
    drawdown_pct: pct(dd),
  }
}

///|
fn discovery_days(days : Array[Session]) -> Array[Session] raise {
  let train = days.filter(d => d.date < "2025-12-01")
  guard train.length() >= 342 else { fail("Incomplete training data") }
  train[train.length() - 288:].to_owned()
}

///|
/// Freeze candidates from measured contrasts only. Both sides are real
/// strategies even if the proposed direction of effect was wrong.
fn nominated(evidence : Json, panel : Json) -> Set[Int32] raise {
  guard evidence
    is {
      "schema": "moontown.research-candidates.v1",
      "panel": String(key),
      "examples": Array(rows),
      ..
    } &&
    key == sha(panel.stringify()) &&
    panel is { "rows": Array(outcomes), .. } else {
    fail("Wrong research panel")
  }
  let arms : Set[Int32] = Set([])
  let mut offset = 0
  for row in rows {
    guard row is { "measurement": Object(_), .. } else { continue }
    guard row
      is {
        "measurement": {
          "control": control,
          "variant": variant,
          "pairs": count,
          "split": split,
          ..
        },
        "answer": String(reply),
        ..
      } &&
      @json.parse(reply, reject_duplicate_keys=true)
      is {
        "factor": String(f),
        "fixed_on": String(active),
        "metric": String(metric),
        "pairs": String(pairs),
        ..
      } &&
      f.length() == 1 &&
      "1234".contains(f) else {
      fail("Invalid contrast")
    }
    let mut arm = 0
    for c in active {
      guard c is ('1'..<='4') && c.to_string() != f else {
        fail("Invalid fixed factors")
      }
      let bit = 1 << (@string.parse_int(c.to_string()) - 1)
      guard (arm & bit) == 0 else { fail("Duplicate factor") }
      arm += bit
    }
    let treatment = arm + (1 << (@string.parse_int(f) - 1))
    let index = @string.parse_int(metric)
    let n = @string.parse_int(pairs)
    guard index is (1..<=4) &&
      n is (1..<=24) &&
      count == ToJson::to_json(n) &&
      offset + n <= outcomes.length() else {
      fail("Invalid MoonFish allocation")
    }
    let mut off = 0
    let mut on = 0
    let switches = [0, 0, 0, 0]
    for i in 0..<n {
      guard outcomes[offset + i] is String(bits) &&
        bits.length() >= (treatment + 1) * 4 else {
        fail("Unobserved arm")
      }
      let a = bits[4 * arm + index - 1] == '1'
      let b = bits[4 * treatment + index - 1] == '1'
      if a {
        off += 1
      }
      if b {
        on += 1
      }
      if a != b {
        let k = (if i < n / 2 { 0 } else { 2 }) + (if a { 1 } else { 0 })
        switches[k] += 1
      }
    }
    guard control == ToJson::to_json(off) &&
      variant == ToJson::to_json(on) &&
      split == ToJson::to_json(switches) else {
      fail("MoonProj result does not replay")
    }
    offset += n
    arms.insert(arm)
    arms.insert(treatment)
  }
  guard !arms.is_empty() else { fail("No measured contrasts") }
  arms
}

///|
fn nominate(
  days : Array[Session],
  evidence : Json,
  digest : String,
  followup : (Json, String)?,
) -> Json raise {
  let train = discovery_days(days)
  let input = board(train)
  let panel = sha(input.stringify())
  let arms = nominated(evidence, input)
  let inputs = [digest]
  if followup is Some((second, source)) {
    for arm in nominated(second, entry_board(train)) {
      guard arm < 4 else { fail("Entry-only comparison expected") }
      arms.insert(arm)
    }
    inputs.push(source)
  }
  let validation = days.filter(d => {
    d.date >= "2025-12-01" && d.date < "2026-06-01"
  })
  guard validation.length() >= 90 else { fail("Short validation window") }
  let rows : Array[Json] = []
  let mut best = -1
  let mut qualified = false
  let mut top = -100000.0
  for arm in 0..<16 {
    guard arms.contains(arm) else { continue }
    let a = score(train, arm)
    let b = score(validation, arm)
    guard a.net_pct is Some(x) && b.stress_pct is Some(y) && b.absent == 0 else {
      fail("Unresolved selection window")
    }
    let passes = x > 0.0 && y > 0.0 && b.trades >= 20
    rows.push({
      "arm": arm,
      "discovery": a,
      "validation": b,
      "qualified": passes,
    })
    if (passes && !qualified) || (passes == qualified && y > top) {
      best = arm
      top = y
      qualified = passes
    }
  }
  {
    "schema": "moonfish.selection.v1",
    "panel": panel,
    "evidence": inputs,
    "arm": best,
    "qualified": qualified,
    "tested": rows,
    "validation_from": validation[0].date,
    "validation_to": validation.last().unwrap().date,
    "holdout_from": "2026-06-01",
    "round_trip_bp": [10, 20],
  }
}

///|
fn evaluation(
  primary : Array[Session],
  cross : Array[Session],
  arm : Int32,
  qualified : Bool,
) -> Json raise {
  let days = primary.filter(d => d.date >= "2026-06-01")
  let peer = cross.filter(d => d.date >= "2026-06-01")
  guard days.length() >= 90 && days.map(d => d.date) == peer.map(d => d.date) else {
    fail("Insufficient or misaligned holdout calendars")
  }
  let main = score(days, arm)
  let other = score(peer, arm)
  let baseline = score(days, 16)
  let windows : Array[Json] = []
  let mut stable = qualified &&
    main.trades >= 20 &&
    main.absent == 0 &&
    main.stress_pct.unwrap_or(-1.0) > 0.0 &&
    main.net_pct.unwrap_or(-100.0) > baseline.net_pct.unwrap_or(100.0) &&
    other.stress_pct.unwrap_or(-1.0) > 0.0 &&
    other.trades >= 20 &&
    other.absent == 0
  for i in 0..<3 {
    let window = days[days.length() * i / 3:days.length() * (i + 1) / 3].to_owned()
    let result = score(window, arm)
    windows.push({
      "from": window[0].date,
      "through": window.last().unwrap().date,
      "result": result,
    })
    if result.net_pct.unwrap_or(-1.0) <= 0.0 {
      stable = false
    }
  }
  {
    "from": days[0].date,
    "through": days.last().unwrap().date,
    "arm": arm,
    "validation_pass": qualified,
    "holdout_screen_pass": stable,
    "513130": main,
    "513100": other,
    "unconditional_1030_1330": baseline,
    "windows": windows,
  }
}
