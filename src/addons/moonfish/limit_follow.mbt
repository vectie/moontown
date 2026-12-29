///|
async fn debut_feedback(root : String, target : String, i : Int32) -> Json {
  let dir = root + "/limit-up/" + target + "/lanes"
  guard read_daily(dir + "/report.json")
    is { "revision": Array(after), "draft": Array(before), "day": day, .. } &&
    read_daily(dir + "/revision/methods.json")
    is { "designs": Array(designs), .. } &&
    designs[i] is { "by": String(who), "answer": { "debut": expr, .. }, .. } &&
    who == study_voice(i) &&
    before[i] is { "by": String(b), "lanes": { "debut": initial, .. }, .. } &&
    b == who &&
    after[i] is { "by": String(a), "lanes": { "debut": result, .. }, .. } &&
    a == who else {
    fail("Missing own first-board measure")
  }
  {
    "through": day,
    "initial": initial,
    "revised": result,
    "formula": expr,
    "historical_only": true,
  }
}

///|
/// Evaluate only the next thirty completed sessions, even after downtime.
/// The match is anchored on a recorded trading day, not a civil-day offset.
fn lane_end(tape : Json, signal : String, target : String) -> String? {
  guard tape is { "days": Array(days), .. } &&
    days.search_by(x => x is { "day": String(at), .. } && at == signal)
    is Some(i) &&
    days.get(i + 1) is Some({ "day": String(first), .. }) &&
    first == target &&
    days.get(i + 30) is Some({ "day": String(last), .. }) else {
    return None
  }
  Some(last)
}

///|
/// Only newly discovered, independently reproduced, forward-confirmed
/// methods can earn research credit. Replaying a receipt has no side effect.
fn lane_awards(
  report : Json,
  methods : Json,
  forward : Json,
  seen : Set[String],
) -> Json raise {
  guard report
    is { "audit": { "tests": Array(tests), .. }, "frozen": frozen, .. } &&
    frozen
    is {
      "methods": String(key),
      "day": String(day),
      "target": String(target),
      "at": String(at),
      "minute": Number(minute, ..),
      ..
    } &&
    limit_open(day, target, (at, minute.to_int())) &&
    sha(methods.stringify()) == key &&
    methods is { "designs": Array(designs), .. } &&
    forward
    is {
      "results": Array(rows),
      "first": String(first),
      "day": String(last),
      "stage": "forward",
      "sessions": 30,
      "reviewed": true,
      ..
    } &&
    first == day &&
    rows.length() == designs.length() else {
    fail("Missing prospective freeze")
  }
  let entries : Array[Json] = []
  let opening = methods is { "objective": "next_open_at_limit", .. }
  guard opening == (forward is { "objective": "next_open_at_limit", .. }) else {
    fail("Different forward objective")
  }
  let keys = if opening { opening_lanes } else { limit_lanes }
  for i, d in designs {
    guard d is { "by": String(who), "lanes": Object(programs), .. } &&
      rows[i] is { "by": String(name), "lanes": Object(lanes), .. } &&
      name == who else {
      fail("Changed author")
    }
    for lane in keys {
      let plan = programs[lane]
      let signature = lane_signature(plan, lane)
      let eligible = tests.any(t => {
        t
        is {
          "candidate": true,
          "signature": String(id),
          "by": String(a),
          "lane": String(l),
          ..
        } &&
        id == signature &&
        a == who &&
        l == lane
      })
      guard lanes[lane]
        is { "daily": Array(days), "plan_sha": String(hash), .. } &&
        hash == sha(plan.stringify()) &&
        days.get(0) is Some({ "signal": String(s), "target": String(t), .. }) &&
        s == day &&
        t == target else {
        fail("Different prospective method")
      }
      let gate = lane_gate(days, lane~)
      let qualifies = eligible &&
        gate is { "verdict": "replicated", .. } &&
        !seen.contains(signature)
      if qualifies {
        seen.insert(signature)
      }
      entries.push({
        "by": who,
        "lane": lane,
        "signature": signature,
        "gate": gate,
        "reward": if qualifies {
          1
        } else {
          0
        },
      })
    }
  }
  {
    "through": last,
    "reward": entries.filter(row => row is { "reward": 1, .. }).length(),
    "entries": entries,
    "orders_enabled": false,
  }
}

///|
async fn latest_lane_study(root : String, through : String) -> String? {
  for d in limit_dates(root).rev_iter() {
    if d <= through &&
      @fs.exists(root + "/limit-up/" + d + "/lanes/report.json") {
      return Some(d)
    }
  }
  None
}

///|
/// A cohort is not retuned against overlapping validation days. The next
/// independent study starts only after the frozen cohort has matured.
async fn follow_lanes(root : String, w : LimitWindow) -> Unit {
  guard latest_lane_study(root, w.target) is Some(target) && target < w.target else {
    return
  }
  let dir = root + "/limit-up/" + target + "/lanes"
  let report = read_daily(dir + "/report.json")
  guard report is { "day": String(signal), "frozen": freeze, .. } &&
    freeze == read_daily(dir + "/freeze.json") &&
    freeze is { "at": String(at), "minute": Number(minute, ..), .. } &&
    limit_open(signal, target, (at, minute.to_int())) else {
    return
  }
  guard lane_end(study_tape(root, w.day), signal, target) is Some(last) else {
    return
  }
  let receipt = dir + "/reward.json"
  if !@fs.exists(receipt) {
    let methods = read_daily(dir + "/revision/methods.json")
    let tape = limit_archive(root, last, 5)
    let result = lane_evaluate(dir, "forward", methods, tape)
    let award = lane_awards(
      report,
      methods,
      result,
      previous_lanes(root, target),
    )
    persist(receipt, award.stringify())
  }
  if limit_open(w.day, w.target, daily_clock()) {
    ignore(study_lanes(root, w.target))
  }
}
