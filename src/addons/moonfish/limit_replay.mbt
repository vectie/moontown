///|
/// Only a historical experiment may ask a resident who abstained for a
/// blind alternative. Keep their original forecast and its digest unchanged.
async fn replay_plans(
  root : String,
  target : String,
  supplement : Bool,
) -> Json {
  guard limit_dates(root).contains(target) else {
    fail("Unknown sealed forecast")
  }
  let folder = root + "/limit-up/" + target
  let text = @fs.read_file(folder + "/forecast.json").text()
  guard sha(text) == @fs.read_file(folder + "/forecast.json.sha").text() &&
    @json.parse(text)
    is { "day": String(day), "target": String(at), "results": Array(rows), .. } &&
    at == target &&
    rows.length() == research_residents.length() else {
    fail("Unbound forecast")
  }
  let home = folder + (if supplement { "/blind-replay" } else { "/history" })
  daily_dir(home)
  let file = home + "/methods.json"
  if @fs.exists(file) {
    let saved = read_daily(file)
    guard saved is { "forecast_sha": String(key), .. } && key == sha(text) else {
      fail("Stale replay methods")
    }
    return saved
  }
  let plans : Array[Json] = []
  for i, who in research_residents {
    let draft = read_daily(folder + "/" + who + "/final-plan.json")
    guard rows[i] is { "by": String(author), .. } && who == author else {
      fail("Changed roster")
    }
    if draft is { "action": "test", .. } &&
      rows[i] is { "plan_sha": String(key), .. } &&
      key == sha(draft.stringify()) {
      plans.push({ "by": who, "plan": draft, "origin": "frozen" })
    } else if draft is { "action": "pass", .. } &&
      rows[i] is { "status": "abstain", .. } {
      if supplement {
        let roles = @json.parse(
          @env.get_env_var("MOONTOWN_TASK_MODELS").unwrap_or("{}"),
        )
        let window : LimitWindow = {
          day,
          target,
          proof: sha(text),
          folder: home,
        }
        let draft = limit_draft(root, window, roles, [], i, replay=true)
        let plan = if draft is { "action": "pass", "why": String(error), .. } &&
          read_daily(home + "/" + who + "/intent.json")
          is ({ "action": "test", .. } as original) {
          let revision = "\n你的上一版无法执行，尚未计算成绩。保持研究主题，自主简化成可以唯一确定结果的一套公式，明确所有取值，不要多方案。原问题及编译反馈如下。\n" +
            original.stringify() +
            "\n" +
            error
          limit_draft(
            root,
            { ..window, folder: home + "/revision", },
            roles,
            [],
            i,
            replay=true,
            revision~,
          )
        } else {
          draft
        }
        let dir = home + "/revision/" + who
        if plan is { "action": "pass", .. } &&
          @fs.exists(dir + "/translation.json") {
          plans.push({
            "by": who,
            "plan": review_translation(dir),
            "origin": "replay_assisted",
          })
        } else {
          plans.push({ "by": who, "plan": plan, "origin": "replay_only" })
        }
      } else {
        plans.push({ "by": who, "plan": draft, "origin": "abstain" })
      }
    } else {
      fail("Forecast and method disagree for " + who)
    }
  }
  let data : Json = { "day": day, "forecast_sha": sha(text), "designs": plans }
  persist(file, data.stringify())
  data
}

///|
async fn review_translation(dir : String) -> Json {
  let text = @fs.read_file(dir + "/intent.json").text()
  guard @json.parse(text)
    is {
      "action": "test",
      "topic": topic,
      "why": why,
      "refute": stop,
      "implementation": spec,
      "history": Number(n, ..),
      ..
    } &&
    read_daily(dir + "/translation.json")
    is ({
      "intent_sha": String(key),
      "history": Number(actual, ..),
      "filters": filters,
      ..
    } as code) &&
    sha(text) == key &&
    actual >= n &&
    actual <= 55 else {
    fail("Unbound formula translation")
  }
  let intent : Json = {
    "action": "test",
    "topic": topic,
    "why": why,
    "refute": stop,
    "implementation": spec,
    "history": actual,
    "h": 1,
    "filters": filters,
    "amount_unit": "CNY",
    "objective": "next_close_at_limit",
  }
  let plan = formula_candidate(intent, code, false)
  let issue = formula_diagnostic(dir, plan)
  guard issue == "" else { fail(issue) }
  plan
}

///|
fn replay_warmup(plans : Json) -> Int32 raise {
  guard plans is { "designs": Array(items), .. } else { fail("No plans") }
  let mut needed = 55
  for item in items {
    if item
      is {
        "plan": { "filters": { "min_sessions": Number(width, ..), .. }, .. },
        ..
      } {
      guard width == width.trunc() && width > 0 && width <= 85 else {
        fail("Invalid listing window")
      }
      needed = needed.max(width.to_int())
    }
  }
  needed - 55
}

///|
async fn replay_limits(
  root : String,
  target : String,
  supplement~ : Bool = true,
) -> Json {
  let plans = replay_plans(root, target, supplement)
  guard plans is { "day": String(day), "forecast_sha": String(key), .. } else {
    fail("Missing forecast")
  }
  let dir = root +
    "/limit-up/" +
    target +
    (if supplement { "/blind-replay" } else { "/history" })
  let file = dir + "/rolling.json"
  if @fs.exists(file) {
    let saved = read_daily(file)
    guard saved is { "forecast_sha": String(f), "sessions": 30, .. } && f == key else {
      fail("Stale replay")
    }
    return saved
  }
  let tape = limit_archive(root, day, replay_warmup(plans))
  let result = open_compute(dir, {
    "contract": "moonfish.limit-replay.v1",
    "plans": plans,
    "tape": tape,
  })
  guard result
    is {
      "historical_only": true,
      "sessions": 30,
      "forecast_sha": String(f),
      "results": Array(rows),
      ..
    } &&
    f == key &&
    rows.length() == research_residents.length() else {
    fail("Invalid limit replay")
  }
  persist(file, result.stringify())
  result
}

///|
async fn limit_archive(root : String, day : String, extra : Int32) -> Json {
  guard raw_close_source() is Some((_, _, db)) &&
    db.has_suffix("/data/market.sqlite") else {
    fail("No verified snapshot")
  }
  let cache = db[:db.length() - "/data/market.sqlite".length()].to_owned() +
    "/raw/limit-archives"
  let source = root + "/studies/market/" + day + ".json"
  let tape = @integration.run_json(configured("MOONPROJ_WORKER_MOONFISH"), [
    "limit-archive",
    source,
    cache,
    db,
    extra.to_string(),
  ])
  guard tape is { "day": String(d), "calendar_sha": String(proof), .. } &&
    d == day &&
    proof == @fs.read_file(source + ".sha").text() else {
    fail("Changed calendar")
  }
  tape
}

///|
async fn replay_path(folder : String) -> String? {
  for suffix in ["/blind-replay/rolling.json", "/history/rolling.json"] {
    if @fs.exists(folder + suffix) {
      return Some(folder + suffix)
    }
  }
  None
}
