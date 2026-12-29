///|
fn opening_cut(tape : Json, stop : Int32) -> Json raise {
  guard tape
    is {
      "sessions": Array(rows),
      "calendar_sha": calendar,
      "adjusted": false,
      ..
    } &&
    rows.length() >= 30 &&
    stop is (15 | 30) else {
    fail("Missing market history")
  }
  let end = rows.length() - 30 + stop
  guard rows[end - 1] is { "source": { "day": d, .. }, .. } else {
    fail("Missing settlement date")
  }
  {
    "day": d,
    "sessions": rows[:end].to_owned(),
    "adjusted": false,
    "calendar_sha": calendar,
  }
}

///|
async fn opening_settle(
  dir : String,
  name : String,
  tape : Json,
  base : Json,
  ledger : Array[Json],
) -> Json {
  let raw = Json::array(ledger).stringify()
  persist(dir + "/" + name + "-ledger.json", raw)
  let seal = sha(raw)
  let job : Json = {
    "contract": "moonfish.opening-outcome.v1",
    "tape": tape,
    "prior": base,
    "forecasts": ledger,
    "seal": seal,
  }
  let outcome = opening_review(dir, name + "-results", job)
  guard outcome
    is {
      "contract": "moonfish.settled-expectations.v1",
      "seal": String(key),
      ..
    } &&
    key == seal else {
    fail("Wrong outcome ledger")
  }
  outcome
}

///|
fn opening_join(early : Json, late : Json, changed : Bool) -> Json raise {
  guard early
    is {
      "results": Array(front),
      "calendar": cal,
      "seal": first,
      "day": cut,
      ..
    } &&
    late
    is {
      "results": Array(back),
      "calendar": calendar,
      "seal": second,
      "day": last,
      ..
    } &&
    cal == calendar &&
    front.length() == back.length() else {
    fail("Missing block")
  }
  let results : Array[Json] = []
  for i, a in front {
    guard a is { "by": who, "version": orig, "daily": Array(start), .. } &&
      back[i] is { "by": author, "version": tool, "daily": Array(end), .. } &&
      who == author &&
      (orig != tool) == changed &&
      start.length() == 15 &&
      end.length() == 15 &&
      end[0] is { "day": d, .. } &&
      d == cut else {
      fail("Misaligned comparison")
    }
    results.push({
      "by": who,
      "original": orig,
      "version": tool,
      "daily": start + end,
    })
  }
  {
    "contract": "moontown.opening-replay.v1",
    "results": results,
    "day": last,
    "calendar": cal,
    "development_end": cut,
    "seals": [first, second],
    "revision": changed,
    "historical_only": true,
    "orders_enabled": false,
    "reviewed": true,
    "scored": false,
  }
}

///|
async fn opening_study(root : String, target : String) -> Json {
  let folder = root + "/limit-up/" + target
  let dir = folder + "/expectation"
  guard opening_input_panel(root, target) is { "day": String(day), .. } &&
    read_daily(dir + "/inputs.json") is { "results": Array(people), .. } &&
    read_daily(dir + "/authors.json") is Array(drafts) else {
    fail("Missing event features")
  }
  let base = read_daily(folder + "/opening/revision/methods.json")
  let tape = limit_archive(root, day, 5)
  let first = opening_block(root, dir, people, drafts, revision=false)
  let initial = opening_settle(dir, "prior", opening_cut(tape, 15), base, first)
  guard read_daily(dir + "/original.json") is Array(tools) else {
    fail("Missing registry")
  }
  let changes = opening_update(dir, tools, people, initial)
  let revised = opening_block(root, dir, people, changes, revision=true)
  let unchanged = opening_unchanged(root, dir, people, tools)
  // Both comparison arms must be sealed before the first settlement.
  persist(
    dir + "/holdout-original-ledger.json",
    Json::array(unchanged).stringify(),
  )
  persist(
    dir + "/holdout-revised-ledger.json",
    Json::array(revised).stringify(),
  )
  let full = opening_cut(tape, 30)
  let baseline = opening_join(
    initial,
    opening_settle(dir, "holdout-original", full, base, unchanged),
    false,
  )
  let report = opening_join(
    initial,
    opening_settle(dir, "holdout-revised", full, base, revised),
    true,
  )
  let original = read_daily(folder + "/overnight/report.json")
  impact_reconcile(original, read_daily(folder + "/economics/report.json"))
  impact_reconcile(original, baseline)
  impact_reconcile(original, report)
  persist(dir + "/static.json", baseline.stringify())
  persist(dir + "/report.json", report.stringify())
  {
    "report": dir + "/report.json",
    "static": dir + "/static.json",
    "reviewed": true,
    "scored": false,
    "orders_enabled": false,
  }
}
