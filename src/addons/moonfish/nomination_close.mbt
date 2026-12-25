///|
priv struct NominationDay {
  day : String
  folder : String
  tape : Json
  peers : Json
  proof : String
  quotes : @async.Mutex
}

///|
fn close_directory(root : String, day : String) -> String {
  root + "/nominations/" + day
}

///|
/// A corrected input gets its own receipts. The original author, formula
/// and empty result stay available for audit. Never replace a stock choice.
async fn nomination_home(folder : String, who : String) -> String {
  let dir = folder + "/" + who
  let correction = dir + "/correction"
  if !@fs.exists(correction + "/definition.json") {
    return dir
  }
  guard read_daily(dir + "/screen.json") is { "picks": [], .. } &&
    read_daily(dir + "/result.json") is { "status": "abstained", .. } &&
    !@fs.exists(dir + "/selection.txt") &&
    read_daily(dir + "/definition.json") is Object(plan) &&
    unit_correction(
      Json::object(plan),
      read_daily(correction + "/definition.json"),
    ) else {
    fail("Invalid input correction")
  }
  correction
}

///|
fn unit_correction(old : Json, current : Json) -> Bool {
  guard old is Object(plan) && !plan.contains("amount_unit") else {
    return false
  }
  let expected = plan.copy()
  expected["amount_unit"] = "CNY"
  current == Json::object(expected)
}

///|
/// No catch-up recommendations for previous sessions. Use the daily
/// refresh receipt even if the slower adjusted publication is behind.
async fn prepare_nominations(root : String, day : String) -> NominationDay? {
  let folder = close_directory(root, day)
  let packet = folder + "/market.json"
  if !@fs.exists(packet) || !@fs.exists(folder + "/market.sha") {
    guard raw_close_source() is Some((latest, source, db)) && latest == day else {
      return None
    }
    let fresh = matched_close(source, db, day)
    daily_dir(folder)
    let text = fresh.stringify()
    resident_write(packet, text)
    persist(folder + "/market.sha", sha(text))
  }
  let proof = @fs.read_file(folder + "/market.sha").text()
  let text = @fs.read_file(packet).text()
  guard proof == sha(text) &&
    @json.parse(text)
    is { "tape": tape, "peers": peers, "coverage": coverage, .. } &&
    tape is { "day": String(d), "adjusted": false, "days": Array(days), .. } &&
    d == day &&
    days.length() == 85 else {
    fail("Changed raw close")
  }
  persist(folder + "/coverage.json", coverage.stringify())
  Some({ day, folder, tape, peers, proof, quotes: @async.Mutex(), })
}

///|
async fn nomination_status(root : String, day : String) -> Json {
  let folder = close_directory(root, day)
  let market = folder + "/coverage.json"
  if !@fs.exists(market) {
    return { "day": day, "status": "awaiting_close" }
  }
  let outcomes : Array[Json] = []
  for resident in research_residents {
    let dir = nomination_home(folder, resident)
    let state : Json = if @fs.exists(dir + "/result.json") {
      read_daily(dir + "/result.json")
    } else if @fs.exists(dir + "/issue.txt") {
      { "status": "pending", "issue": @fs.read_file(dir + "/issue.txt").text() }
    } else {
      { "status": "waiting" }
    }
    outcomes.push({ "by": resident, "result": state })
  }
  {
    "day": day,
    "coverage": read_daily(market),
    "residents": outcomes,
    "watch": if @fs.exists(folder + "/watch.json") {
      read_daily(folder + "/watch.json")
    } else {
      Json::null()
    },
    "orders_enabled": false,
    "scored": false,
  }
}

///|
fn close_key(day : String, who : String, stage : String) -> String {
  "nomination-" + day + "-" + who + "-" + stage
}

///|
/// Protect the possible close even before a delayed feed arrives. A weekday
/// holiday releases at midnight, when this station can no longer nominate.
/// A receipt of abstention also releases an unused second decision.
async fn close_reservations(
  root : String,
  team : Array[String],
  used : Array[String],
  now : Int64,
) -> Array[String] {
  let (day, minute) = shanghai_clock(now)
  if minute < 17 * 60 || team.is_empty() {
    return []
  }
  let weekday = @time.PlainDateTime::from_unix_second(
      now + 28800L,
      0,
      @time.utc_offset,
    )
    .to_plain_date()
    .weekday()
  let base = close_directory(root, day)
  if weekday is (Saturday | Sunday) && !@fs.exists(base + "/market.sha") {
    return []
  }
  let pending = []
  for name in team {
    let first = close_key(day, name, "hypothesis")
    let second = close_key(day, name, "pick")
    if !used.contains(first) {
      pending.push(first)
    } else if !used.contains(second) &&
      @fs.exists(base + "/" + name + "/result.json") {
      continue
    }
    if !used.contains(second) {
      pending.push(second)
    }
  }
  pending
}

///|
async fn nomination_charge(
  h : Habitat,
  day : String,
  who : String,
  stage : String,
) -> Bool {
  h.writes.acquire()
  defer h.writes.release()
  let now = @env.now().reinterpret_as_int64() / 1000L
  day == shanghai_clock(now).0 &&
  charge_decision(h, close_key(day, who, stage), now~)
}

///|
async fn nomination_quotes(close : NominationDay, symbol : String) -> Json {
  if close.tape is { "sessions": [], .. } {
    return Json::null()
  }
  close.quotes.acquire()
  defer close.quotes.release()
  let folder = close.folder + "/quotes"
  let path = folder +
    "/" +
    symbol[7:].to_owned().to_lower() +
    symbol[:6].to_owned() +
    ".json"
  if !@fs.exists(path) && @fs.exists(folder) {
    @async.sleep(5000)
  }
  let active = Map([])
  active[symbol] = Json::null()
  guard observation_quotes(folder, active, close.day) is Object(all) else {
    fail("No history")
  }
  all[symbol]
}

///|
/// Read only the raw publisher's small completion receipt. The adjusted
/// index can legitimately lag behind by several sessions.
async fn raw_close_source() -> (String, String, String)? {
  let index = configured("MOONFISH_RESEARCH_INDEX")
  guard index.has_suffix("/data/research-index.json") else {
    fail("Missing research dataset")
  }
  let product = index[:index.length() - "/data/research-index.json".length()].to_owned()
  let latest = product + "/raw/nas-refresh/research-input.json"

  if @fs.exists(latest) &&
    read_daily(latest)
    is {
      "stages": {
        "public_daily_close": {
          "status": "complete",
          "through": String(day),
          ..
        },
        ..
      },
      ..
    } {
    Some((day, latest, product + "/data/market.sqlite"))
  } else {
    None
  }
}

///|
async fn matched_close(source : String, db : String, day : String) -> Json {
  let fresh = @integration.run_json(configured("MOONPROJ_WORKER_MOONFISH"), [
    "nomination-close",
    source,
    configured("MOONFISH_QUANTDB"),
    day,
    db,
  ])
  guard fresh is { "coverage": { "sessions": Array(rows), .. }, .. } &&
    rows.last()
    is Some(
      {
        "day": String(d),
        "traded": Number(n, ..),
        "matched": Number(m, ..),
        ..
      },
    ) &&
    d == day &&
    n >= 2800 &&
    m >= 2800 else {
    fail("Incomplete second-source close")
  }

  fresh
}
