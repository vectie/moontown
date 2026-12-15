///|
/// Both desks use the same physical opportunities and the same language.
/// An experiment identifies a quadrant of a two-way table, not a choice ID.
#derive(ToJson, FromJson)
priv struct Proposal {
  a : String
  x : Int32
  b : String
  y : Int32
  exit : String
  metric : String
  direction : Int32
  reason : String
  answer : String
}

///|
let signals : Array[String] = [
  "up", "big", "body", "gap", "hot", "wide", "upper", "trend", "late", "high",
]

///|
fn Proposal::valid(p : Proposal) -> Bool {
  signals.contains(p.a) && p.valid_experiment()
}

///|
fn Proposal::valid_experiment(p : Proposal) -> Bool {
  signals.contains(p.b) &&
  p.a != p.b &&
  p.x is (0 | 1) &&
  p.y is (0 | 1) &&
  p.exit is ("1330" | "1430") &&
  p.metric is ("win" | "loss" | "stress") &&
  (p.direction == 1 || p.direction == -1) &&
  !p.reason.trim().is_empty() &&
  p.reason.length() <= 240
}

///|
/// Changing the order, quadrant, cost threshold, author or narrative cannot
/// mint another result for the same interaction and holding period.
fn Proposal::family(p : Proposal) -> String {
  let pair = if p.a < p.b { p.a + "/" + p.b } else { p.b + "/" + p.a }
  pair + "/" + p.exit
}

///|
fn Proposal::prior(p : Proposal) -> Bool {
  let old = ["up", "big", "body"]
  old.contains(p.a) && old.contains(p.b)
}

///|
priv struct QuoteDay {
  date : String
  flags : Map[String, Bool]
  early : Double
  late : Double
}

///|
/// Only events observable by 10:00. Prior-session flags are unavailable
/// on the first day, which is reserved for context.
fn quote_day(prev : Session, day : Session) -> QuoteDay raise {
  let bar = day.bars["10:00:00"]
  let past = prev.bars["10:00:00"]
  let close = @string.parse_double(bar.close)
  let open = @string.parse_double(bar.open)
  let hi = @string.parse_double(bar.high)
  let lo = @string.parse_double(bar.low)
  let last = @string.parse_double(prev.bars["15:00:00"].close)
  let values = [
    close > open,
    (close - open).abs() * 10000.0 >= 35.0 * open,
    hi > lo && (close - open).abs() * 2.0 >= hi - lo,
    open > last,
    @string.parse_double(bar.volume) > @string.parse_double(past.volume),
    (hi - lo) / open >
    (@string.parse_double(past.high) - @string.parse_double(past.low)) /
    @string.parse_double(past.open),
    hi + lo > close + open,
    last > @string.parse_double(past.open),
    last > @string.parse_double(prev.bars["14:30:00"].open),
    close * 2.0 > hi + lo,
  ]
  let flags : Map[String, Bool] = Map([])
  for i, key in signals {
    flags[key] = values[i]
  }
  guard simulate(day, 16) is Closed(early) else { fail("Unresolved entry") }
  let entry = @string.parse_double(day.bars["11:00:00"].open)
  let late = 10000.0 *
    (@string.parse_double(day.bars["15:00:00"].open) / entry - 1.0)
  { date: day.date, flags, early, late, }
}

///|
fn Proposal::event(p : Proposal, day : QuoteDay) -> Bool {
  let bp = if p.exit == "1330" { day.early } else { day.late }
  match p.metric {
    "win" => bp > 10.0
    "loss" => bp < 10.0
    _ => bp > 20.0
  }
}

///|
/// Condition on the four cell sizes and the outcome totals of each
/// individual signal. Under an additive logit model the nuisance parameters
/// cancel. Only the count in cell 11 is free. Enumerate its exact support.
fn combinations(n : Int32, k : Int32) -> Double {
  if k < 0 || k > n {
    return 0.0
  }
  let mut w = 1.0
  let size = if k < n - k { k } else { n - k }
  for j in 0..<size {
    w = w * (n - j).to_double() / (j + 1).to_double()
  }
  w
}

///|
fn conditional_tail(n : Array[Int32], k : Array[Int32], side : Int32) -> Double {
  let mut all = 0.0
  let mut tail = 0.0
  for y in 0..<(n[3] + 1) {
    let d = y - k[3]
    let w = combinations(n[3], y) *
      combinations(n[0], k[0] + d) *
      combinations(n[1], k[1] - d) *
      combinations(n[2], k[2] - d)
    all += w
    if side * d >= 0 {
      tail += w
    }
  }
  if all <= 0.0 {
    1.0
  } else {
    tail / all
  }
}

///|
#derive(ToJson, FromJson)
priv struct Window {
  counts : Array[Int32]
  hits : Array[Int32]
  control : Int32
  variant : Int32
  removed : Array[Int32]
  size : Int32
  interaction : Double
  excess : Double
  tail : Double
}

///|
fn rate(k : Int32, n : Int32) -> Double {
  if n == 0 {
    0.0
  } else {
    k.to_double() / n.to_double()
  }
}

///|
/// Evaluate outcomes even on excluded days. The reference predicts the
/// event on exactly the proposed dates, stratifying on one signal at a time.
fn measure(p : Proposal, days : Array[QuoteDay]) -> Window {
  let signals = if p.a == "new" { signals + ["new"] } else { signals }
  measure_against(p, days.map(d => (d.flags, p.event(d))), signals)
}

///|
fn measure_against(
  p : Proposal,
  days : Array[(Map[String, Bool], Bool)],
  signals : Array[String],
) -> Window {
  let counts = [0, 0, 0, 0]
  let hits = [0, 0, 0, 0]
  let removed = [0, 0]
  let bins = Array::make(signals.length(), 0)
  let positives = Array::make(signals.length(), 0)
  let chosen = Array::make(signals.length(), 0)
  let mut total = 0
  for i, day in days {
    let (flags, hit) = day
    let a = flags[p.a] == (p.x == 1)
    let b = flags[p.b] == (p.y == 1)
    let cell = (if a { 2 } else { 0 }) + (if b { 1 } else { 0 })
    counts[cell] += 1
    if hit {
      total += 1
      hits[cell] += 1
      if cell == 2 {
        removed[if i < days.length() / 2 { 0 } else { 1 }] += 1
      }
    }
    for j, key in signals {
      if flags[key] {
        bins[j] += 1
        if hit {
          positives[j] += 1
        }
        if cell == 3 {
          chosen[j] += 1
        }
      }
    }
  }
  let dir = p.direction.to_double()
  let joint = rate(hits[3], counts[3])
  let mut excess = dir * (joint - rate(total, days.length()))
  for j in 0..<signals.length() {
    let ref_rate = rate(positives[j], bins[j]) * rate(chosen[j], counts[3]) +
      rate(total - positives[j], days.length() - bins[j]) *
      rate(counts[3] - chosen[j], counts[3])
    let gap = dir * (joint - ref_rate)
    if gap < excess {
      excess = gap
    }
  }
  let interaction = dir *
    (
      joint +
      rate(hits[0], counts[0]) -
      rate(hits[1], counts[1]) -
      rate(hits[2], counts[2])
    )
  {
    counts,
    hits,
    size: days.length(),
    control: hits[2] + hits[3],
    variant: hits[3],
    removed,
    interaction,
    excess,
    tail: conditional_tail(counts, hits, p.direction),
  }
}

///|
fn Window::legacy(w : Window) -> Bool {
  w.size >= 16 &&
  w.removed[0] >= 2 &&
  w.removed[1] >= 2 &&
  w.control - w.variant >= 6
}

///|
fn Window::gate(w : Window, min_cell : Int32, alpha : Double) -> String {
  if w.counts.iter().any(n => n < min_cell) {
    return "sparse"
  }
  if w.excess < 0.03 || w.interaction <= 0.0 {
    return "simple"
  }
  if w.tail > alpha {
    return "weak"
  }
  "pass"
}

///|
/// No validation outcomes are exposed before all 24 proposals are sealed.
fn verdict(
  p : Proposal,
  seen : Bool,
  screen : Window,
  first : Window,
  second : Window,
  peer : Window,
) -> String {
  if p.prior() {
    return "prior"
  }
  if seen {
    return "repeat"
  }
  let early = screen.gate(3, 1.0)
  if early != "pass" {
    return early
  }
  if first.gate(8, 0.05 / 24.0) != "pass" {
    return "validation"
  }
  if second.gate(8, 0.05) != "pass" {
    return "replication"
  }
  if peer.gate(8, 0.05) != "pass" {
    return "transfer"
  }
  "new"
}
