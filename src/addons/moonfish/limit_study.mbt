///|
/// The last 31 sessions are entirely withheld, including the first
/// validation signal. Only earlier summary counts can reach the authors.
fn development_tape(tape : Json) -> Json raise {
  guard tape is { "sessions": Array(sessions), "adjusted": false, .. } &&
    sessions.length() >= 90 else {
    fail("Missing blind window")
  }
  let prefix = sessions[:sessions.length() - 31].to_owned()
  guard prefix.last() is Some({ "source": { "day": day, .. }, .. }) else {
    fail("Missing cutoff")
  }
  {
    "day": day,
    "sessions": prefix,
    "adjusted": false,
    "calendar_sha": sha(Json::array(prefix).stringify()),
  }
}

///|
async fn lane_evaluate(
  home : String,
  stage : String,
  plans : Json,
  tape : Json,
) -> Json {
  let job : Json = {
    "contract": "moonfish.limit-lanes.v1",
    "stage": stage,
    "plans": plans,
    "tape": tape,
  }
  let result = open_compute(home, job)
  guard result
    is {
      "stage": String(s),
      "historical_only": historical,
      "results": Array(rows),
      "forecast_sha": key,
      ..
    } &&
    (historical is true) == !(stage is ("forward" | "prospect")) &&
    (plans is { "objective": "next_open_at_limit", .. }) ==
    (result is { "objective": "next_open_at_limit", .. }) &&
    plans is { "forecast_sha": f, .. } &&
    key == f &&
    s == stage &&
    rows.length() == research_residents.length() else {
    fail("Unbound study")
  }
  persist(home + "/" + stage + ".json", result.stringify())
  result
}

///|
async fn lane_baseline(root : String, target : String) -> Json {
  guard limit_dates(root).contains(target) else { fail("Unknown forecast") }
  let prior = root + "/limit-up/" + target + "/blind-replay/methods.json"
  replay_plans(root, target, @fs.exists(prior))
}

///|
async fn revise_lanes(root : String, target : String) -> Json {
  let draft = lane_designs(root, target, Json::null())
  let baseline = lane_baseline(root, target)
  let dir = root + "/limit-up/" + target + "/lanes"
  guard baseline is { "day": String(day), "forecast_sha": f, .. } &&
    draft is { "forecast_sha": d, .. } &&
    f == d else {
    fail("Unknown baseline")
  }
  let tape = limit_archive(root, day, replay_warmup(baseline).max(5))
  let early = development_tape(tape)
  let dev = lane_evaluate(dir, "development", draft, early)
  lane_designs(root, target, dev)
}

///|
fn lane_summary(report : Json) -> Json raise {
  guard report is { "results": Array(results), .. } else {
    fail("Missing lane results")
  }
  let summaries : Array[Json] = []
  for result in results {
    guard result is { "by": by, "lanes": Object(lanes), .. } else {
      fail("Missing author")
    }
    let scores : Map[String, Json] = Map([])
    for lane, row in lanes {
      guard row is Object(fields) else { fail("Invalid score") }
      let copy = fields.copy()
      copy.remove("daily")
      scores[lane] = Json::object(copy)
    }
    summaries.push({ "by": by, "lanes": scores })
  }
  Json::array(summaries)
}

///|
async fn previous_lanes(
  root : String,
  target : String,
  opening~ : Bool = false,
) -> Set[String] {
  let seen : Set[String] = Set([])
  for date in limit_dates(root) {
    let file = root +
      "/limit-up/" +
      date +
      (if opening { "/opening/report.json" } else { "/lanes/report.json" })
    if date < target &&
      @fs.exists(file) &&
      read_daily(file) is { "audit": { "tests": Array(tests), .. }, .. } {
      for item in tests {
        if item is { "signature": String(key), .. } {
          seen.insert(key)
        }
      }
    }
  }
  seen
}

///|
async fn study_lanes(root : String, target : String) -> Json {
  let prior = lane_baseline(root, target)
  finish_study(root, target, prior)
}

///|
async fn finish_study(root : String, target : String, prior : Json) -> Json {
  guard prior is { "day": String(day), "forecast_sha": proof, .. } else {
    fail("Invalid baseline")
  }
  let opening = prior is { "objective": "next_open_at_limit", .. }
  let dir = root +
    "/limit-up/" +
    target +
    (if opening { "/opening" } else { "/lanes" })
  let file = dir + "/report.json"
  if @fs.exists(file) {
    return read_daily(file)
  }
  let revised = if opening {
    let seed = lane_designs(root, target, Json::null(), opening_base=prior)
    let tape = limit_archive(root, day, 5)
    guard tape is { "calendar_sha": k, .. } &&
      k == proof &&
      seed is { "forecast_sha": d, .. } &&
      d == proof else {
      fail("Changed opening calendar")
    }
    let dev = lane_evaluate(dir, "development", seed, development_tape(tape))
    lane_designs(root, target, dev, opening_base=prior)
  } else {
    revise_lanes(root, target)
  }
  let draft = read_daily(dir + "/seed/methods.json")
  let now = daily_clock()
  let frozen = dir + "/freeze.json"
  if !@fs.exists(frozen) {
    persist(
      frozen,
      (
        {
          "day": day,
          "target": target,
          "at": now.0,
          "minute": now.1,
          "methods": sha(revised.stringify()),
          "draft": sha(draft.stringify()),
          "baseline": sha(prior.stringify()),
          "forecast_sha": proof,
        } : Json).stringify(),
    )
  }
  guard read_daily(frozen)
    is {
      "methods": String(m),
      "draft": String(seed),
      "baseline": String(b),
      "forecast_sha": key,
      ..
    } &&
    m == sha(revised.stringify()) &&
    seed == sha(draft.stringify()) &&
    b == sha(prior.stringify()) &&
    key == proof else {
    fail("Methods changed after freeze")
  }
  let tape = limit_archive(root, day, replay_warmup(prior).max(5))
  if opening {
    guard tape is { "calendar_sha": k, .. } &&
      k == proof &&
      revised is { "forecast_sha": d, "objective": "next_open_at_limit", .. } &&
      d == proof else {
      fail("Changed opening methods")
    }
    if limit_open(day, target, daily_clock()) {
      opening_prospect(dir, day, target, revised, tape)
    }
  }
  let original = lane_evaluate(dir, "legacy", prior, tape)
  let initial = lane_evaluate(dir, "draft", draft, tape)
  let latest = lane_evaluate(dir, "revision", revised, tape)
  let dev = read_daily(dir + "/development.json")
  guard latest is { "first": String(first), "sources": sources, .. } &&
    dev is { "day": String(through), .. } &&
    through < first else {
    fail("Development overlaps evaluation")
  }
  let gate = lane_gate_report(
    revised,
    latest,
    prior,
    original,
    previous_lanes(root, target, opening~),
  )
  let report : Json = {
    "day": day,
    "target": target,
    "first": first,
    "development_end": through,
    "sessions": 30,
    "legacy": lane_summary(original),
    "draft": lane_summary(initial),
    "revision": lane_summary(latest),
    "audit": gate,
    "sources": sources,
    "frozen": read_daily(frozen),
    "historical_only": true,
    "orders_enabled": false,
  }
  if opening && report is Object(fields) {
    fields["objective"] = "next_open_at_limit"
  }
  persist(file, report.stringify())
  report
}
