///|
fn daily_report(
  result : Json,
  mode : String,
  first : String,
  last : String,
) -> Json raise {
  guard result
    is {
      "contract": "moonfish.daily-result.v1",
      "reviewed": true,
      "mode": String(m),
      "accounts": Array(accounts),
      "history": Array(days),
      "changed_sets": changes,
      "signals": signals,
      "next": next,
      ..
    } &&
    mode == m &&
    accounts.length() == 8 &&
    days.get(0) is Some({ "day": String(start), .. }) &&
    start == first &&
    days.last() is Some({ "day": String(end), "plan": plan, .. }) &&
    end == last &&
    plan == next else {
    fail("Incomplete daily paper review")
  }
  let summary : Array[Json] = []
  for account in accounts {
    guard account is Object(data) && account is { "lots": Array(lots), .. } else {
      fail("Missing paper positions")
    }
    let fields = data.copy()
    fields.remove("lots")
    fields["pending"] = Json::number(lots.length().to_double())
    summary.push(Json::object(fields))
  }
  let pending = days.filter(d => d is { "supplemental": true, .. })
  {
    "schema": "moontown.daily.v1",
    "mode": mode,
    "from": first,
    "through": last,
    "sessions": days.length(),
    "changed_sets": changes,
    "signals": signals,
    "provisional_sessions": pending.length(),
    "accounts": summary,
    "next": next,
    "scored": false,
    "orders_enabled": false,
    "gate": "research_only_no_forward_validation",
    "result_sha256": sha(result.stringify()),
  }
}

///|
/// Write a source page in an isolated Book. Never import the replay as an
/// accepted lesson, a personality change, or a validation success.
async fn remember_daily(book : String, dir : String, report : Json) -> Unit {
  guard report
    is {
      "result_sha256": String(hash),
      "from": String(start),
      "through": String(day),
      "mode": String(mode),
      "accounts": Array(accounts),
      ..
    } else {
    fail("Missing daily evidence")
  }
  let id = "daily" + hash[:20].to_owned()
  let label = if mode == "replay" { "历史回放" } else { "日间模拟" }
  let lines = [
    "# " + id,
    "",
    "沪深主板 " +
    start +
    " 至 " +
    day +
    " · " +
    label +
    " · 尚无通过前瞻验证的标的。",
    "",
    "| 组 | 持有交易日 | 累计净收益 | 最大回撤 | 已退出 | 未退出 |",
    "|---|---:|---:|---:|---:|---:|",
  ]
  for r in accounts {
    guard r
      is {
        "arm": String(arm),
        "horizon": h,
        "nav": Number(n, ..),
        "drawdown": Number(dd, ..),
        "closed": c,
        "pending": p,
        ..
      } else {
      fail("Missing daily balance")
    }
    let group = if arm == "baseline" { "原排序" } else { "预期差" }
    lines.push(
      "| " +
      group +
      " | " +
      h.stringify() +
      " | " +
      pct(n - 1.0) +
      " | " +
      pct(dd) +
      " | " +
      c.stringify() +
      " | " +
      p.stringify() +
      " |",
    )
  }
  daily_candidates(lines, report)
  lines.append(["", "结果摘要 SHA-256 " + hash, ""])
  remember_paper(book, dir, id, hash, lines.join("\n"))
}

///|
// The owner's research and closing tasks may finish at the same time.
// Only serialize the Book transaction, never inference or market jobs.
let paper_writes : Map[String, @async.Mutex] = Map([])

///|
async fn remember_paper(
  book : String,
  dir : String,
  id : String,
  hash : String,
  text : String,
  page~ : String? = None,
) -> Unit {
  let exe = configured("MOONTOWN_MOONBOOK_BIN")
  let lock = match paper_writes.get(book) {
    Some(existing) => existing
    None => {
      let created = @async.Mutex()
      paper_writes[book] = created
      created
    }
  }
  lock.acquire()
  defer lock.release()
  let file = id + ".md"
  let wiki = "wiki/sources/" + page.unwrap_or(file)
  let source = dir + "/" + file
  let raw = book + "/raw/imported/" + file
  persist(source, text)
  if !@fs.exists(book + "/AGENTS.md") {
    ignore(@integration.run_checked(exe, ["wiki", "init", book]))
  }
  if @fs.exists(raw) && @fs.read_file(raw).text() != text {
    fail("MoonBook source changed")
  }
  if !@fs.exists(raw) || !@fs.exists(book + "/" + wiki) {
    ignore(@integration.run_checked(exe, ["wiki", "ingest", book, source]))
  }
  let digest = sha(text)
  verify_paper(book, wiki, file, digest)
  persist(
    dir + "/memory.json",
    ({ "id": id, "source_sha256": digest, "reviewed_result": hash } : Json).stringify(),
  )
}

///|
/// A known source has an exact citation. Search results depend on the
/// whole Book and their top three matches cannot certify a particular page.
async fn verify_paper(
  book : String,
  wiki : String,
  file : String,
  digest : String,
) -> Unit {
  let receipt = @integration.run_json(configured("MOONTOWN_MOONBOOK_BIN"), [
    "wiki", "source-receipt", book, wiki,
  ])
  guard receipt
    is {
      "citation": String(page),
      "reference": String(raw),
      "digest": String(value),
      ..
    } &&
    page == wiki &&
    raw == "raw/imported/" + file &&
    value == "sha256:" + digest else {
    fail("MoonBook source receipt mismatch for " + wiki)
  }
}

///|
async fn previous_daily(root : String, prev : String) -> Json {
  let path = root + "/" + prev + "/paper.job"
  if !@fs.exists(path) {
    for d in @fs.readdir(root) {
      if d.length() == 10 &&
        d < prev &&
        @fs.exists(root + "/" + d + "/paper.job") {
        fail(
          "Missing prior settlement " +
          prev +
          "; recover the gap before proceeding",
        )
      }
    }
    return Json::null()
  }
  guard @fs.exists(path + ".supervision") else {
    fail("Prior settlement incomplete")
  }
  let result = supervised_result(path)
  guard result
    is { "mode": "close", "next": { "observed": String(date), .. }, .. } &&
    date == prev &&
    read_daily(root + "/" + prev + "/memory.json")
    is { "reviewed_result": String(key), .. } &&
    key == sha(result.stringify()) else {
    fail("Prior review has wrong session")
  }
  result
}

///|
fn checked_lock(lock : Json, result : Json, day : String) -> Json raise {
  guard lock
    is {
      "schema": "moontown.daily-lock.v1",
      "minute": Number(minute, ..),
      "review": String(hash),
      "plan": plan,
      ..
    } &&
    minute >= 540 &&
    minute < 550 &&
    result is { "next": next, "mode": "close", .. } &&
    next == plan &&
    plan is { "entry": String(entry), .. } &&
    entry == day &&
    hash == sha(result.stringify()) else {
    fail("Unbound or late paper decision")
  }
  plan
}

///|
async fn freeze_daily(
  root : String,
  day : String,
  prev : String,
  minute : Int32,
) -> Json {
  let dir = root + "/" + day
  let path = dir + "/decision.json"
  if !@fs.exists(root + "/" + prev + "/memory.json") ||
    @fs.exists(root + "/" + prev + "/recovery.json") {
    return { "status": "no_previous_close", "day": day }
  }
  let prior = previous_daily(root, prev)
  if prior is Null {
    return { "status": "no_previous_close", "day": day }
  }
  guard prior is { "next": plan, .. } else { fail("Missing slate") }
  if @fs.exists(path) {
    let existing = read_daily(path)
    ignore(checked_lock(existing, prior, day))
    return existing
  }
  guard !@fs.exists(dir + "/paper.job") else { fail("Session already settled") }
  let lock : Json = {
    "schema": "moontown.daily-lock.v1",
    "minute": minute,
    "review": sha(prior.stringify()),
    "plan": plan,
  }
  ignore(checked_lock(lock, prior, day))
  daily_dir(dir)
  persist(path, lock.stringify())
  lock
}

///|
async fn run_daily(
  root : String,
  feeds : String,
  first : String,
  last : String,
  live : Bool,
) -> Json {
  let mode = if live { "close" } else { "replay" }
  let dir = root + "/" + (if live { last } else { first + "_" + last })
  daily_dir(dir)
  let path = dir + "/paper.job"
  let recovery = live && @fs.exists(dir + "/recovery.json")
  let (filings, hashes) = if recovery {
    ([], [])
  } else {
    read_filings(feeds, last)
  }
  if !@fs.exists(path) {
    let market = daily_market(first, last)
    if market is { "status": "stale", .. } {
      return market
    }
    guard market
      is {
        "status": "ready",
        "rows": Array(rows),
        "rule": rule,
        "source": digest,
        ..
      } &&
      rows.get(0) is Some({ "session": { "prev": String(prev), .. }, .. }) else {
      fail("No daily board")
    }
    let job : Map[String, Json] = Map([])
    job["contract"] = "moonfish.daily.v1"
    job["mode"] = Json::string(mode)
    job["rule"] = rule
    job["source"] = digest
    job["filings"] = Json::array(filings)
    job["catalogs"] = ToJson::to_json(hashes)
    job["rows"] = Json::array(rows)
    job["previous"] = Json::array([])
    if live {
      let prior = previous_daily(root, prev)
      if prior is { "accounts": books, .. } {
        job["previous"] = books
      }
      if @fs.exists(dir + "/decision.json") {
        job["locked"] = checked_lock(
          read_daily(dir + "/decision.json"),
          prior,
          last,
        )
      }
      if recovery {
        job["settlement_only"] = true
      } else {
        job["brief"] = Json::string(
          sha(@fs.read_file(dir + "/brief.json").text()),
        )
      }
    }
    persist(path, Json::object(job).stringify())
  }
  let assignment = read_daily(path)
  guard assignment is { "catalogs": ids, "mode": String(m), .. } &&
    ids == ToJson::to_json(hashes) &&
    mode == m else {
    fail("Source set changed. Preserve the existing run.")
  }
  let reviewed = supervised_result(path)
  let report = daily_report(reviewed, mode, first, last)
  if !recovery {
    persist(dir + "/screen.md", screen_review(assignment, reviewed))
  }
  persist(dir + "/report.json", report.stringify())
  remember_daily(root + "/book", dir, report)
  report
}

///|
fn window(minute : Int32) -> String {
  if minute >= 540 && minute < 550 {
    "freeze"
  } else if minute >= 1120 && minute < 1440 {
    "close"
  } else {
    "idle"
  }
}

///|
async fn daily_dispatch(root : String, day : String, minute : Int32) -> Json {
  let stage = window(minute)
  if stage == "idle" {
    return { "status": "outside_window", "day": day }
  }
  let session = trade_date(day)
  if session is Null {
    return { "status": "non_session", "day": day }
  }
  guard session is { "day": String(date), "prev": String(prev), .. } &&
    date == day else {
    fail("Wrong exchange day")
  }
  daily_dir(root)
  if stage == "close" && day < daily_clock().0 {
    return settle_missed(root, day)
  }
  if stage == "freeze" {
    let (now, at) = daily_clock()
    if day != now || window(at) != "freeze" {
      return { "status": "missed_window", "day": day }
    }
    return freeze_daily(root, day, prev, at)
  }
  recover_daily(root, prev)
  let dir = root + "/" + day
  if @fs.exists(dir + "/recovery.json") {
    return run_daily(root, dir + "/sources", day, day, true)
  }
  let brief = collect_daily(dir, day)
  if day < daily_clock().0 || brief is { "status": "missed_window", .. } {
    return settle_missed(root, day)
  }
  guard brief is { "filings": Array(ids), "observed": String(asof), .. } &&
    asof == day &&
    !ids.is_empty() else {
    persist(
      dir + "/recovery.json",
      ({ "day": day, "rank": false, "reason": "no_disclosures" } : Json).stringify(),
    )
    return run_daily(root, dir + "/sources", day, day, true)
  }
  guard read_filings(dir + "/sources", day).1 ==
    @json.from_json(Json::array(ids)) else {
    fail("Changed information digest")
  }
  run_daily(root, dir + "/sources", day, day, true)
}

///|
/// Release a close held over midnight without treating later disclosures
/// as if they had been known before the cutoff. Reuse the settlement ledger.
async fn settle_missed(root : String, day : String) -> Json {
  guard day < daily_clock().0 &&
    trade_date(day) is { "day": String(d), .. } &&
    d == day else {
    fail("Expected a completed exchange day")
  }
  let dir = root + "/" + day
  guard @fs.exists(dir) else { fail("No interrupted close") }
  recover_daily(root, day)
  let recovered = @fs.exists(dir + "/recovery.json") &&
    @fs.exists(dir + "/memory.json")
  {
    "day": day,
    "status": if recovered {
      "settlement_only"
    } else {
      "missed_window"
    },
    "orders_enabled": false,
  }
}

///|
async fn daily_command(args : Array[String]) -> String {
  let (day, minute) = daily_clock()
  let result : Json = match args {
    ["replay", feeds, first, last, root] if last <= day =>
      run_daily(root + "/replay", feeds, first, last, false)
    ["tick", root] => daily_dispatch(root + "/forward", day, minute)
    ["settle-missed", root, date] => settle_missed(root + "/forward", date)
    ["verify", dir] => verify_daily(dir)
    ["collect", root] => collect_daily(root + "/observations/" + day, day)
    _ =>
      fail(
        "Use moonfish daily replay <catalogs> <first> <last> <root> | verify <replay directory> | collect <root> | tick <root>",
      )
  }
  result.stringify()
}
