///|
/// Replay an unexposed implementation failure against the archived close.
/// The live store, Book, budget, feedback ledger and channel are never used
/// as outputs. Each owner has a separate scratch station.
async fn rehearse_nomination(
  root : String,
  day : String,
  who : String,
  archive~ : Bool = false,
) -> Json {
  guard day.length() == 10 &&
    day.iter().all(c => c is ('0'..<='9' | '-')) &&
    day < daily_clock().0 &&
    research_residents.search_by(s => s == who) is Some(i) else {
    fail("Expected a past close and registered owner")
  }
  let base = close_directory(root, day)
  let source = base + "/" + who
  let intent = read_daily(source + "/intent.json")
  let roles = read_daily(source + "/roles.json")
  guard @fs.exists(base + "/market.sha") &&
    @fs.exists(base + "/market.json") &&
    (
      archive ||
      (
        @fs.exists(source + "/issue.txt") &&
        !@fs.exists(source + "/screen.json") &&
        !@fs.exists(source + "/selection.txt") &&
        !@fs.exists(source + "/decision.json") &&
        !@fs.exists(source + "/result.json") &&
        intent is { "action": "test", .. }
      )
    ) &&
    local_only(roles) &&
    local_research(roles) is Some(_) else {
    fail("Only a local unscreened implementation may be rehearsed")
  }
  let raw = @fs.read_file(base + "/market.json").text()
  let proof = sha(raw)
  guard @fs.read_file(base + "/market.sha").text() == proof &&
    @json.parse(raw)
    is {
      "tape": { "day": String(d), "adjusted": false, .. } as tape,
      "peers": peers,
      ..
    } &&
    d == day else {
    fail("Changed archived close")
  }
  if archive && intent is { "action": "pass", .. } {
    return {
      "by": who,
      "day": day,
      "status": "preserved_pass",
      "simulation": true,
      "published": false,
      "orders_enabled": false,
    }
  }
  let trial = root +
    "/rehearsals/" +
    (if archive { "verified-inputs/" } else { "selection-context/" }) +
    day +
    "/" +
    who
  let dir = trial + "/screen"
  daily_dir(dir)
  persist(dir + "/market.sha", proof)
  persist(dir + "/roles.json", roles.stringify())
  persist(dir + "/intent.json", intent.stringify())
  if @fs.exists(dir + "/outcome.json") {
    return rehearsal_summary(day, who, dir, read_daily(dir + "/outcome.json"))
  }
  let plan = if @fs.exists(dir + "/definition.json") {
    read_daily(dir + "/definition.json")
  } else {
    try {
      if archive && @fs.exists(source + "/screen.json") {
        let frozen = read_daily(source + "/definition.json")
        guard read_daily(source + "/screen.json")
          is { "plan_sha": String(fp), .. } &&
          sha(frozen.stringify()) == fp else {
          fail("Changed screened formula")
        }
        frozen
      } else if archive && intent is { "action": "test", .. } {
        audit_score_code(dir, intent, implement_intent(dir, intent))
      } else if @fs.exists(source + "/definition.json") {
        compile_intent(dir, intent, read_daily(source + "/definition.json"))
      } else {
        implement_intent(dir, intent)
      }
    } catch {
      ImplementationDeclined(reason) =>
        return {
          "day": day,
          "by": who,
          "status": "not_compiled",
          "why": reason,
          "simulation": true,
          "reviewed": false,
          "published": false,
          "orders_enabled": false,
        }
      e => raise e
    }
  }
  persist(dir + "/definition.json", plan.stringify())
  let h : Habitat = {
    root: trial,
    log: open_history(trial),
    roles,
    updates: [],
    day,
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    limit: 0,
    close_team: [],
  }
  let close : NominationDay = {
    day,
    folder: trial,
    tape,
    peers,
    proof,
    quotes: @async.Mutex(),
  }
  let result = decide_nomination(h, close, i, dir, plan, replay=true)
  persist(dir + "/outcome.json", result.stringify())
  rehearsal_summary(day, who, dir, result)
}

///|
async fn rehearsal_summary(
  day : String,
  who : String,
  dir : String,
  result : Json,
) -> Json {
  guard result is { "status": status, .. } else {
    fail("Missing rehearsal result")
  }
  {
    "day": day,
    "by": who,
    "status": status,
    "symbol": if result is { "decision": { "symbol": s, .. }, .. } {
      s
    } else {
      Json::null()
    },
    "simulation": true,
    "reviewed": @fs.exists(dir + "/review.json"),
    "published": false,
    "orders_enabled": false,
  }
}
