///|
async fn replay_economics(root : String, target : String) -> Json {
  guard limit_dates(root).contains(target) else { fail("Incomplete calendar") }
  let folder = root + "/limit-up/" + target
  let dir = folder + "/economics"
  let base = read_daily(folder + "/opening/revision/methods.json")
  guard econ_conditions(dir)
    is { "freeze": freeze, "conditions": String(rules), .. } &&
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
  let panel = read_daily(dir + "/panel.json")
  guard panel
    is {
      "summary": coverage,
      "events": events,
      "reports": estimates,
      "annual": annual,
      ..
    } &&
    coverage is { "last": String(last), .. } &&
    last == day else {
    fail("Missing economic sources")
  }
  let fingerprint = sha(panel.stringify())
  let job : Json = {
    "contract": "moonfish.economic.v1",
    "evidence_encoding": "nullable",
    "tape": limit_archive(root, day, 5),
    "prior": base,
    "plans": read_daily(dir + "/plans.json"),
    "requirements": read_daily(dir + "/requirements.json"),
    "freeze": freeze,
    "conditions": rules,
    "catalog_sha": fingerprint,
    "coverage": coverage,
    "events": events,
    "reports": estimates,
    "annual": annual,
  }
  let report = open_compute(dir, job)
  guard report
    is {
      "contract": "moonfish.economic-review.v1",
      "freeze": String(p),
      "conditions": String(c),
      "catalog_sha": String(src),
      ..
    } &&
    p == plan &&
    c == rules &&
    src == fingerprint else {
    fail("Unmatched economic replay")
  }
  let original = read_daily(folder + "/overnight/report.json")
  let previous = read_daily(folder + "/impact/revision/report.json")
  impact_reconcile(original, previous)
  impact_reconcile(original, report)
  let path = dir + "/report.json"
  persist(path, report.stringify())
  {
    "report": path,
    "previous": sha(previous.stringify()),
    "sessions": 30,
    "reviewed": true,
    "scored": false,
    "orders_enabled": false,
  }
}
