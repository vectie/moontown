///|
/// Independent walk. Start a fresh supervised worker with exactly one session,
/// previous holdings, yesterday's decision and disclosures available by then.
/// No outcomes or future rows from the batch may enter a step.
async fn verify_daily(dir : String) -> Json {
  let path = dir + "/paper.job"
  guard read_daily(path)
    is { "mode": "replay", "rows": Array(rows), "filings": Array(filings), .. } &&
    supervised_result(path)
    is { "history": Array(history), "accounts": expected, .. } &&
    history.length() == rows.length() else {
    fail("Expected a complete replay")
  }
  let root = dir + "/walk"
  daily_dir(root)
  let mut previous : Json = Json::array([])
  let mut locked = Json::null()
  let mut verified = 0
  for i, row in rows {
    guard row
      is {
        "session": { "day": String(day), "since": String(since), .. },
        "pool": Array(pool),
        ..
      } else {
      fail("Missing frozen session")
    }
    let events = filings.filter(f => {
      f is { "announced": String(d), "symbol": String(s), .. } &&
      d >= since &&
      d <= day &&
      pool.any(c => c is { "symbol": String(id), .. } && id == s)
    })
    let input : Map[String, Json] = Map([])
    input["contract"] = "moonfish.daily.v1"
    input["mode"] = "close"
    input["rows"] = Json::array([row])
    input["filings"] = Json::array(events)
    input["previous"] = previous
    if i > 0 {
      input["locked"] = locked
    }
    let file = root + "/" + day + ".job"
    persist(file, Json::object(input).stringify())
    guard supervised_result(file)
      is { "history": [receipt], "accounts": updated, "next": next, .. } &&
      receipt == history[i] else {
      fail("Opening orders or decision changed at " + day)
    }
    previous = updated
    locked = next
    verified += 1
  }
  guard previous == expected else { fail("Terminal balances differ") }
  let audit : Json = {
    "status": "matched",
    "days": verified,
    "accounts_sha256": sha(previous.stringify()),
  }
  persist(dir + "/walk.json", audit.stringify())
  audit
}
