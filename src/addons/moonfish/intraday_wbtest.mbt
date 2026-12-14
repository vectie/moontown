///|
fn bar(at : String, start : String, end : String) -> Bar {
  {
    day: "2025-01-02 " + at,
    open: start,
    close: end,
    high: "105",
    low: "99",
    volume: "150",
  }
}

///|
fn example_day() -> Session raise {
  sessions([
    bar("10:00:00", "100", "101"),
    bar("10:30:00", "104", "102"),
    bar("11:00:00", "100", "99"),
    bar("14:00:00", "102", "99"),
    bar("15:00:00", "99", "105"),
  ])[0]
}

///|
test "signal and fill are separated and exit uses bar open" {
  let d = example_day()
  assert_true(simulate(d, 0) is Closed(v) && v > 199.99 && v < 200.01)
  assert_true(simulate(d, 4) is Closed(v) && v < -99.99 && v > -100.01)
  assert_true(simulate(d, 1) is Cash)
  assert_true(simulate(d, 8) is Cash)
  let s = score([d], 0)
  assert_true(s.net_pct is Some(x) && x > 1.899 && x < 1.901)
  assert_true(s.stress_pct is Some(x) && x > 1.799 && x < 1.801)
  let b = score([d], 1)
  assert_true(b.days == 1 && b.trades == 0 && b.net_pct == Some(0.0))
}

///|
test "after-entry gaps block returns and cannot erase a losing day" {
  let d = example_day()
  d.bars.remove("15:00:00")
  assert_true(simulate(d, 4) is OpenRisk)
  let s = score([d], 4)
  assert_true(
    s.unresolved == [d.date] && s.net_pct is None && s.stress_pct is None,
  )
  assert_true(simulate(d, 0) is Closed(_))
  d.bars.remove("10:00:00")
  assert_true(simulate(d, 4) is Absent)
  assert_true(simulate(d, 16) is Closed(_))
}

///|
test "panel ordering, missing outcome and digest mismatch" {
  let day = example_day()
  let days = Array::make(288, day)
  assert_true(
    board(days) is { "rows": Array(rows), .. } &&
    rows[0] is String(bits) &&
    bits.has_prefix("10010000100100000110"),
  )
  assert_true(
    entry_board(days) is { "rows": Array(rows), .. } &&
    rows[0] == Json("1001000010010000"),
  )
  let f : Json = {
    "factor": "3",
    "fixed_on": "12",
    "pairs": "2",
    "metric": "1",
  }
  let row : Json = {
    "answer": f.stringify(),
    "measurement": {
      "pairs": 2,
      "control": 0,
      "variant": 0,
      "split": [0, 0, 0, 0],
    },
  }
  let panel = board(days)
  let evidence : Json = {
    "schema": "moontown.research-candidates.v1",
    "panel": sha(panel.stringify()),
    "examples": [row, { "answer": "not measured" }],
  }
  let plans = nominated(evidence, panel)
  assert_true(plans.contains(3) && plans.contains(7) && plans.length() == 2)
  assert_true(
    (Some(nominated(evidence, entry_board(days))) catch { _ => None }) is None,
  )
  let false_counts = @json.parse(
    evidence.stringify().replace(old="\"control\":0", new="\"control\":1"),
  )
  assert_true(
    (Some(nominated(false_counts, panel)) catch { _ => None }) is None,
  )
}

///|
test "votes and rankings never inspect the holdout" {
  let d = example_day()
  let days = Array::make(364, d)
  let panel = sha(board(discovery_days(days)).stringify())
  let forecast : Json = {
    "factor": "1",
    "fixed_on": "",
    "pairs": "2",
    "metric": "1",
  }
  let evidence : Json = {
    "schema": "moontown.research-candidates.v1",
    "panel": panel,
    "examples": [
      {
        "answer": forecast.stringify(),
        "measurement": {
          "pairs": 2,
          "control": 2,
          "variant": 0,
          "split": [0, 1, 0, 1],
        },
      },
    ],
  }
  for _ in 0..<110 {
    days.push({ ..d, date: "2026-01-01", })
  }
  let before = nominate(days, evidence, "digest", None)
  for _ in 0..<120 {
    days.push({ date: "2026-10-01", bars: Map([]), })
  }
  assert_true(before == nominate(days, evidence, "digest", None))
}

///|
test "reject unordered inputs and missing signals in a peer market" {
  let b = bar("10:00:00", "100", "101")
  assert_true((Some(sessions([b, b])) catch { _ => None }) is None)
  assert_true(
    (Some(sessions([{ ..b, low: "102", }])) catch { _ => None }) is None,
  )
  let d = example_day()
  let good = { ..d, date: "2026-06-01", }
  let missing = { ..good, bars: Map([]), }
  let losing = example_day()
  losing.bars["10:00:00"] = bar("10:00:00", "101", "100")
  losing.bars["14:00:00"] = bar("14:00:00", "99", "99")
  let days = Array::makei(90, i => {
    if i % 2 == 0 {
      good
    } else {
      { ..losing, date: "2026-06-02", }
    }
  })
  let peer = days.copy()
  assert_true(
    evaluation(days, peer, 0, true) is { "holdout_screen_pass": true, .. },
  )
  assert_true(
    evaluation(days, peer, 0, false) is { "holdout_screen_pass": false, .. },
  )
  peer[0] = missing
  assert_true(
    evaluation(days, peer, 0, true)
    is { "513100": { "absent": 1, .. }, "holdout_screen_pass": false, .. },
  )
}

///|
test "the discovery screen requires both halves, no reversals and six switches" {
  let c : Choice = { factor: 0, base: 0, metric: 0, }
  let rows = Array::make(24, "00000000")
  for i in [0, 1, 2, 3, 12] {
    rows[i] = "00001000"
  }
  assert_true(c.outcome(rows) is { "event": false, .. })
  rows[13] = "00001000"
  assert_true(
    c.outcome(rows) is { "event": true, "up": [4, 2], "down": [0, 0], .. },
  )
  rows[23] = "10000000"
  assert_true(c.outcome(rows) is { "event": false, .. })
}

///|
test "new questions cannot recycle an old contrast, even with the fixed factors permuted" {
  let f : Json = { "factor": "2", "fixed_on": "31", "metric": "1" }
  let archive : Json = {
    "examples": [{ "answer": f.stringify(), "measurement": {} }],
  }
  let pool = choice_pool([archive])
  assert_eq(pool.length(), 127)
  assert_false(pool.iter().any(c => c.id() == "1-5-0"))
  assert_eq(Set(pool.map(c => c.id())).length(), 127)
}
