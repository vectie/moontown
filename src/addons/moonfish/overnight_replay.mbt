///|
/// Each prior score has its own history filter. Reproduce the old
/// unsealed picks before comparing any new scores on the stricter pool.
fn night_reconcile(old : Json, fresh : Json) -> Unit raise {
  guard old is { "results": Array(before), .. } &&
    fresh
    is { "results": Array(now), "historical_only": true, "scored": false, .. } &&
    now.length() == research_residents.length() &&
    before.length() == now.length() else {
    fail("Different rosters")
  }
  for i, author in now {
    guard author is { "by": String(who), "daily": Array(days), .. } &&
      before[i]
      is {
        "by": String(orig),
        "lanes": { "firstopen": { "daily": Array(rows), .. }, .. },
        ..
      } &&
      orig == who &&
      days.length() == 30 &&
      rows.length() == days.length() else {
      fail("Different histories")
    }
    for j, d in days {
      guard d
        is {
          "day": signal,
          "target": target,
          "unsealed": {
            "price": price,
            "eligible": count,
            "actual": positive,
            ..
          },
          ..
        } &&
        rows[j]
        is {
          "signal": s,
          "target": t,
          "pick": prior,
          "eligible": n,
          "pool_hits": hits,
          ..
        } &&
        signal == s &&
        target == t &&
        price == prior &&
        count == n &&
        positive == hits else {
        fail("Old price selection drifted for " + who + " " + j.to_string())
      }
    }
  }
}

///|
async fn replay_nights(root : String, target : String) -> Json {
  guard limit_dates(root).contains(target) else { fail("No closed study") }
  let prior = root + "/limit-up/" + target + "/opening"
  let dir = root + "/limit-up/" + target + "/overnight"
  let base = read_daily(prior + "/revision/methods.json")
  let original = read_daily(prior + "/report.json")
  guard original is { "development_end": bound, .. } &&
    read_daily(dir + "/early.json") is { "summary": { "last": early, .. }, .. } &&
    bound == early else {
    fail("Unexpected MoonFind development window")
  }
  let freeze = night_methods(dir)
  let answers = read_daily(dir + "/plans.json")
  guard base is { "day": String(day), .. } &&
    original
    is {
      "development_end": earlier,
      "target": String(next),
      "frozen": { "methods": String(hash), .. },
      ..
    } &&
    next == target &&
    hash == sha(base.stringify()) &&
    freeze is { "through": through, "plans": String(key), .. } &&
    earlier == through &&
    key == sha(answers.stringify()) else {
    fail("Different study boundary")
  }
  let search = read_daily(dir + "/catalog.json")
  guard search is { "summary": coverage, "events": events, .. } &&
    coverage is { "last": String(end), .. } &&
    end == day else {
    fail("Index not current")
  }
  let tape = limit_archive(root, day, 5)
  let job : Json = {
    "contract": "moonfish.overnight.v1",
    "tape": tape,
    "diagnostics": "channel-ablation",
    "prior": base,
    "plans": answers,
    "freeze": freeze,
    "coverage": coverage,
    "catalog_sha": sha(search.stringify()),
    "events": events,
  }
  let report = open_compute(dir, job)
  guard report
    is {
      "contract": "moonfish.overnight-review.v1",
      "freeze": String(checked),
      "cases": cases,
      "diagnostics": diagnostics,
      ..
    } &&
    report is Object(fields) &&
    checked == key else {
    fail("Unbound overnight trial")
  }
  fields.remove("cases")
  fields.remove("diagnostics")
  night_reconcile(read_daily(prior + "/revision.json"), report)
  persist(dir + "/report.json", report.stringify())
  persist(dir + "/cases.json", cases.stringify())
  persist(dir + "/diagnostics.json", diagnostics.stringify())
  {
    "report": dir + "/report.json",
    "sessions": 30,
    "historical_only": true,
    "reviewed": true,
    "orders_enabled": false,
  }
}
