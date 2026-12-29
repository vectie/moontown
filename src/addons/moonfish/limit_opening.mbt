///|
/// Reapply the frozen close scores to the new populations. Do not pass
/// prices, tickers, previous results or narratives to the opening authors.
fn opening_controls(prior : Json, day : String, proof : String) -> Json raise {
  guard prior is { "day": String(old), "designs": Array(items), .. } &&
    old < day &&
    items.length() == research_residents.length() else {
    fail("Missing previous close methods")
  }
  let designs : Array[Json] = []
  for i, item in items {
    guard item is { "by": String(who), "lanes": Object(lanes), .. } &&
      who == study_voice(i) else {
      fail("Changed roster")
    }
    let programs : Map[String, Json] = Map([])
    for j, key in opening_lanes {
      guard lanes.get(limit_lanes[j]) is Some(Object(source)) &&
        source.get("filters") is Some(Object(filters)) else {
        fail("Missing score")
      }
      let plan = source.copy()
      let policy = filters.copy()
      policy["exclude_sealed"] = Json::boolean(key == "firstopen")
      plan["filters"] = Json::object(policy)
      plan["objective"] = "next_open_at_limit"
      programs[key] = Json::object(plan)
    }
    designs.push({ "by": who, "lanes": programs })
  }
  {
    "day": day,
    "objective": "next_open_at_limit",
    "forecast_sha": proof,
    "previous_sha": sha(prior.stringify()),
    "designs": designs,
  }
}

///|
async fn opening_base(root : String) -> (String, Json) {
  guard raw_close_source() is Some((day, path, _)) &&
    next_exchange_day(read_daily(path), day) is Some(target) &&
    latest_lane_study(root, day) is Some(previous) else {
    fail("Missing dated calendar or previous cohort")
  }
  let prior = read_daily(
    root + "/limit-up/" + previous + "/lanes/revision/methods.json",
  )
  ignore(study_tape(root, day))
  let proof = @fs.read_file(root + "/studies/market/" + day + ".json.sha").text()
  (target, opening_controls(prior, day, proof))
}

///|
async fn opening_seed(root : String) -> Json {
  let (target, base) = opening_base(root)
  lane_designs(root, target, Json::null(), opening_base=base)
}

///|
/// Only publish a timestamped research watch before the next auction.
/// The double-run receipt stays separate from the approved strategy path.
async fn opening_prospect(
  dir : String,
  day : String,
  target : String,
  plans : Json,
  tape : Json,
) -> Unit {
  let file = dir + "/watch.json"
  if @fs.exists(file) {
    return
  }
  guard limit_open(day, target, daily_clock()) else {
    fail("Outside opening window")
  }
  let result = lane_evaluate(dir, "prospect", plans, tape)
  let now = daily_clock()
  guard limit_open(day, target, now) &&
    result
    is { "day": String(d), "sessions": 0, "results": rows, "proof": key, .. } &&
    d == day else {
    fail("Late or mismatched opening forecast")
  }
  let watch : Json = {
    "objective": "next_open_at_limit",
    "day": day,
    "target": target,
    "proof": key,
    "methods": sha(plans.stringify()),
    "sealed_at": now.0,
    "minute": now.1,
    "results": rows,
    "mode": "research_only",
    "orders_enabled": false,
  }
  persist(file, watch.stringify())
}

///|
async fn opening_status(root : String) -> Json {
  let mut report = Json::null()
  let mut watch = Json::null()
  let mut reviewed = Json::null()
  for date in limit_dates(root).rev_iter() {
    let dir = root + "/limit-up/" + date + "/opening"
    if watch is Null && @fs.exists(dir + "/watch.json") {
      watch = read_daily(dir + "/watch.json")
    }
    if reviewed is Null && @fs.exists(dir + "/settled.json") {
      reviewed = read_daily(dir + "/settled.json")
    }
    if @fs.exists(dir + "/report.json") {
      report = read_daily(dir + "/report.json")
      let award = if @fs.exists(dir + "/reward.json") {
        read_daily(dir + "/reward.json")
      } else {
        Json::null()
      }
      return {
        "watch": watch,
        "report": report,
        "forward_reward": award,
        "last_review": reviewed,
      }
    }
  }
  { "watch": watch, "report": report, "last_review": reviewed }
}

///|
async fn opening_feedback(
  root : String,
  through : String,
  who : String,
) -> Json {
  for date in limit_dates(root).rev_iter() {
    let path = root + "/limit-up/" + date + "/opening/settled.json"
    if date <= through &&
      @fs.exists(path) &&
      read_daily(path) is { "target": String(d), "results": Array(rows), .. } &&
      d == date {
      for row in rows {
        if row is { "by": String(author), "lanes": lanes, .. } && author == who {
          return { "day": date, "lanes": lanes }
        }
      }
    }
  }
  Json::null()
}

///|
async fn settle_openings(root : String, day : String) -> Unit {
  for target in limit_dates(root) {
    let dir = root + "/limit-up/" + target + "/opening"
    if target > day ||
      !@fs.exists(dir + "/watch.json") ||
      @fs.exists(dir + "/settled.json") {
      continue
    }
    let watch = read_daily(dir + "/watch.json")
    guard watch
      is {
        "target": String(t),
        "day": String(signal),
        "proof": String(key),
        ..
      } &&
      target == t &&
      key ==
      @fs.read_file(root + "/studies/market/" + signal + ".json.sha").text() else {
      fail("Unbound opening watch")
    }
    ignore(study_tape(root, target))
    let result = open_compute(dir, {
      "contract": "moonfish.opening-review.v1",
      "watch": watch,
      "tape": limit_archive(root, target, 5),
    })
    guard result is { "watch_sha": String(hash), "target": String(at), .. } &&
      at == target &&
      hash == sha(watch.stringify()) else {
      fail("Wrong opening review")
    }
    persist(dir + "/settled.json", result.stringify())
  }
}

///|
/// Keep one frozen set of hypotheses across the entire prospective window.
/// A later signal uses new market data but cannot change the methods.
async fn study_opening(root : String) -> Json {
  let (target, base) = opening_base(root)
  guard base is { "day": String(day), .. } else { fail("Missing market day") }
  settle_openings(root, day)
  let dir = root + "/limit-up/" + target + "/opening"
  for previous in limit_dates(root).rev_iter() {
    let home = root + "/limit-up/" + previous + "/opening"
    guard previous < target && @fs.exists(home + "/report.json") else {
      continue
    }
    let report = read_daily(home + "/report.json")
    let methods = read_daily(home + "/revision/methods.json")
    guard report is { "day": String(first), "frozen": frozen, .. } &&
      frozen == read_daily(home + "/freeze.json") &&
      frozen
      is {
        "methods": String(key),
        "at": String(at),
        "minute": Number(m, ..),
        ..
      } &&
      sha(methods.stringify()) == key else {
      fail("Changed opening methods")
    }
    if !limit_open(first, previous, (at, m.to_int())) {
      break
    }
    guard lane_end(study_tape(root, day), first, previous) is Some(last) else {
      if limit_open(day, target, daily_clock()) &&
        !@fs.exists(dir + "/watch.json") {
        daily_dir(dir)
        opening_prospect(dir, day, target, methods, limit_archive(root, day, 5))
      }
      return opening_status(root)
    }
    if !@fs.exists(home + "/reward.json") {
      let forward = lane_evaluate(
        home,
        "forward",
        methods,
        limit_archive(root, last, 5),
      )
      let award = lane_awards(
        report,
        methods,
        forward,
        previous_lanes(root, previous, opening=true),
      )
      persist(home + "/reward.json", award.stringify())
    }
    break
  }
  ignore(finish_study(root, target, base))
  opening_status(root)
}
