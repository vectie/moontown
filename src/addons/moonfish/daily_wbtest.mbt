///|
async test "a missed collection does not read today's disclosures into yesterday" {
  let root = @fs.tmpdir(prefix="midnight")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/sources")
  persist(root + "/sources/2000-09-30-late.json", "{}")
  assert_true(
    collect_daily(root, "2000-12-15") is { "status": "missed_window", .. },
  )
  assert_false(@fs.exists(root + "/brief.json"))
  assert_false(@fs.exists(root + "/paper.job"))
}

///|
async test "an observed close survives paper recovery but is never synthesized from it" {
  let root = @fs.tmpdir(prefix="observed-close")
  defer @fs.rmdir(root, recursive=true)
  let day = "2026-12-21"
  daily_dir(root + "/commons/live")
  daily_dir(root + "/studies/market")
  daily_dir(root + "/forward/" + day)
  persist(root + "/forward/" + day + "/recovery.json", "{}")
  assert_true(restore_observed_close(root, "2026-12-22") is None)
  let events : Array[Json] = [{ "cause": "evidence" }]
  let receipt : Json = { "day": day, "observed": true, "updates": events }
  persist(root + "/commons/live/close-" + day + ".json", receipt.stringify())
  let days = Array::make(85, Json::null())
  let tape : Json = { "day": day, "adjusted": false, "days": days }
  let path = root + "/studies/market/" + day + ".json"
  persist(path, tape.stringify())
  assert_true(restore_observed_close(root, "2026-12-22") is None)
  persist(path + ".sha", sha(tape.stringify()))
  assert_true(restore_observed_close(root, day) is None)
  assert_eq(restore_observed_close(root, "2026-12-22"), Some((day, events)))
  assert_false(@fs.exists(root + "/nominations"))
}

///|
test "only two daily windows with an explicit morning cutoff" {
  assert_eq(window(539), "idle")
  assert_eq(window(540), "freeze")
  assert_eq(window(549), "freeze")
  assert_eq(window(550), "idle")
  assert_eq(window(14 * 60), "idle")
  assert_eq(window(1119), "idle")
  assert_eq(window(1120), "close")
  assert_eq(filing_periods("2027-01-04"), ["2026-09-30", "2026-12-31"])
  assert_eq(filing_periods("2026-12-15"), ["2026-06-30", "2026-09-30"])
}

///|
test "accept only the prior reviewed paper forecast and no retrospective signature" {
  let day = "2026-12-15"
  let slate : Json = {
    "entry": day,
    "observed": "2026-12-14",
    "expectation": [],
  }
  let review : Json = { "next": slate, "mode": "close" }
  fn lock(n : Int32) -> Json {
    {
      "schema": "moontown.daily-lock.v1",
      "minute": n,
      "review": sha(review.stringify()),
      "plan": slate,
    }
  }
  assert_eq(checked_lock(lock(540), review, day), slate)
  assert_true(
    (Some(checked_lock(lock(550), review, day)) catch { _ => None }) is None,
  )
  assert_true(
    (Some(checked_lock(lock(540), review, "2026-12-16")) catch { _ => None })
    is None,
  )
  let other : Json = { "next": slate, "mode": "replay" }
  assert_true(
    (Some(checked_lock(lock(540), other, day)) catch { _ => None }) is None,
  )
}

///|
test "daily review keeps deltas readable" {
  assert_eq(pct(-0.055875949), "-5.59%")
  assert_eq(pct(0.0008), "0.08%")
}

///|
// Opt-in archived integration test. No user Book, launchd state or network
// search is used. Run against a private clone of the Phase 13 catalogs.
async test "paper overnight replay, same freeze on restart, recover missed close without retroactive plans" {
  guard @env.get_env_var("MOONTOWN_DAILY_TEST_CATALOGS") is Some(feeds) else {
    return
  }
  let root = "/tmp/town-daily-" + @env.now().to_string()
  daily_dir(root)
  let first = "2026-12-10"
  let second = "2026-12-11"
  daily_dir(root + "/" + first)
  persist(root + "/" + first + "/brief.json", "{}")
  ignore(run_daily(root, feeds, first, first, true))
  let decision = freeze_daily(root, second, first, 540)
  assert_true(
    decision
    is {
      "plan": { "entry": "2026-12-11", "expectation": Array(picks), .. },
      ..
    } &&
    picks.length() == 2,
  )
  assert_eq(freeze_daily(root, second, first, 542), decision)
  recover_daily(root, "2026-12-14")
  let after = read_daily(root + "/" + second + "/report.json")
  assert_true(
    after is { "accounts": Array(books), "next": { "expectation": [], .. }, .. } &&
    books.iter().any(a => a is { "opened": Number(n, ..), .. } && n > 0),
  )
  let recovered = read_daily(root + "/2026-12-14/report.json")
  assert_true(
    recovered is { "accounts": Array(books), .. } &&
    books
    .iter()
    .any(a => a is { "horizon": 1, "closed": Number(n, ..), .. } && n > 0),
  )
  assert_false(@fs.exists(root + "/2026-12-14/decision.json"))
  assert_true(
    freeze_daily(root, "2026-12-15", "2026-12-14", 540)
    is { "status": "no_previous_close", .. },
  )
  recover_daily(root, "2026-12-14")
  assert_eq(read_daily(root + "/2026-12-14/report.json"), recovered)
}

///|
async test "missed raw close survives restart solely as research without retroactive decisions" {
  let root = @fs.tmpdir(prefix="research-close")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let day = "2026-12-24"
  let path = root + "/commons/live/close-" + day + ".json"
  let rows : Array[Json] = [
    {
      "day": day,
      "complete": false,
      "matched": 3183,
      "traded": 3184,
      "missing": 1,
      "conflicts": [],
    },
  ]
  let packet : Json = {
    "tape": {
      "day": day,
      "adjusted": false,
      "days": Array::make(85, Json::null()),
    },
    "coverage": { "day": day, "sessions": Json::array(rows) },
  }
  let rejected = try {
    archive_research_close(root, day, packet)
    false
  } catch {
    _ => true
  }
  assert_true(rejected)
  assert_false(@fs.exists(path))
  rows[0] = {
    "day": day,
    "complete": true,
    "matched": 3184,
    "traded": 3184,
    "missing": 0,
    "conflicts": [],
  }
  archive_research_close(root, day, packet)
  archive_research_close(root, day, packet)
  assert_true(
    read_daily(path) is { "observed": false, "research_only": true, .. },
  )
  assert_eq(restore_observed_close(root, "2026-12-25"), Some((day, [])))
  assert_false(@fs.exists(root + "/nominations"))
  assert_false(@fs.exists(root + "/forward"))
}

///|
test "reconciliation uses the published day even after midnight, never a future session" {
  let index : Json = { "as_of": "2026-12-24" }
  assert_eq(reconciliation_day(index, "2026-12-25"), Some("2026-12-24"))
  assert_eq(reconciliation_day(index, "2026-12-24"), Some("2026-12-24"))
  assert_eq(reconciliation_day(index, "2026-12-23"), None)
}

///|
test "a missed close settles only active forecasts frozen before the tape date" {
  let prior : Json = {
    "status": "observing",
    "at": "2026-12-23",
    "pending": [{ "date": "2026-12-21" }],
    "basis": "scheduled",
  }
  assert_true(pending_before(prior, "2026-12-24"))
  assert_false(pending_before(prior, "2026-12-23"))
  assert_false(pending_before(Json::null(), "2026-12-24"))
  assert_false(
    pending_before(
      {
        "status": "observing",
        "at": "2026-12-23",
        "pending": [],
        "basis": "scheduled",
      },
      "2026-12-24",
    ),
  )
}
