///|
/// Seal the comparison only when every pool, label count, price-only forecast
/// and simple control was reproduced on the same session by the same author.
fn impact_reconcile(prior : Json, report : Json) -> Unit raise {
  guard prior is { "results": Array(old), "calendar": calendar, .. } &&
    report
    is {
      "calendar": actual,
      "historical_only": true,
      "results": Array(rows),
      ..
    } &&
    actual == calendar &&
    rows.length() == research_residents.length() &&
    old.length() == rows.length() else {
    fail("Changed panel")
  }
  for i, row in rows {
    guard row is { "by": String(name), "daily": Array(days), .. } &&
      old[i] is { "by": String(other), "daily": Array(before), .. } &&
      name == other &&
      days.length() == 30 &&
      days.length() == before.length() else {
      fail("Changed dates")
    }
    for j, now in days {
      guard now is Object(a) &&
        before[j] is { "day": d, "target": t, "untouched": Object(b), .. } &&
        a.get("day") == Some(d) &&
        a.get("target") == Some(t) &&
        [
          "eligible", "known", "actual", "price", "turnover", "day_gain", "five_day_gain",
        ].all(k => a.contains(k) && a.get(k) == b.get(k)) else {
        fail("Control drift " + name + " " + j.to_string())
      }
    }
  }
}

///|
async fn replay_impact(
  root : String,
  target : String,
  revision~ : Bool = false,
) -> Json {
  guard limit_dates(root).contains(target) else { fail("No closed study") }
  let folder = root + "/limit-up/" + target
  let shared = folder + "/impact"
  let dir = if revision { shared + "/revision" } else { shared }
  let registration = if revision {
    impact_revise(shared)
  } else {
    impact_freeze(shared)
  }
  let base = read_daily(folder + "/opening/revision/methods.json")
  guard registration is { "proposals": freeze, "criteria": String(rules), .. } &&
    freeze is { "through": bound, "plans": String(plan), .. } &&
    base is { "day": String(day), .. } &&
    read_daily(folder + "/opening/report.json")
    is {
      "frozen": { "methods": String(hash), .. },
      "development_end": end,
      "target": String(next),
      ..
    } &&
    sha(base.stringify()) == hash &&
    bound == end &&
    next == target else {
    fail("Wrong price controls")
  }
  let catalog = read_daily(shared + "/catalog.json")
  guard catalog is { "summary": coverage, "events": events, .. } &&
    coverage is { "last": String(last), .. } &&
    last == day else {
    fail("Incomplete search archive")
  }
  let job : Json = {
    "contract": "moonfish.impact.v1",
    "tape": limit_archive(root, day, 5),
    "prior": base,
    "plans": read_daily(dir + "/plans.json"),
    "criteria": read_daily(dir + "/criteria.json"),
    "freeze": freeze,
    "criteria_sha": rules,
    "coverage": coverage,
    "catalog_sha": sha(catalog.stringify()),
    "events": events,
  }
  let report = open_compute(dir, job)
  guard report
    is {
      "contract": "moonfish.impact-review.v1",
      "freeze": String(p),
      "criteria_sha": String(c),
      ..
    } &&
    p == plan &&
    c == rules else {
    fail("Wrong impact trial")
  }
  let prior = read_daily(folder + "/overnight/report.json")
  impact_reconcile(prior, report)
  let path = dir + "/report.json"
  persist(path, report.stringify())
  {
    "report": path,
    "previous": sha(prior.stringify()),
    "sessions": 30,
    "reviewed": true,
    "scored": false,
    "orders_enabled": false,
  }
}
