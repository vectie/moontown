///|
/// Bind the cached result to the exact same frozen input on resume.
async fn opening_review(dir : String, name : String, job : Json) -> Json {
  let path = dir + "/" + name + ".json"
  let key = sha(job.stringify())
  if @fs.exists(path) {
    let result = read_daily(path)
    guard @fs.read_file(path + ".proof").text() ==
      key + " " + sha(result.stringify()) else {
      fail("Changed event study or forecast")
    }
    return result
  }
  let result = open_compute(dir, job)
  if result is { "rejected": String(_), .. } {
    return result
  }
  persist(path + ".proof", key + " " + sha(result.stringify()))
  persist(path, result.stringify())
  result
}

///|
async fn opening_input_panel(root : String, target : String) -> Json {
  guard limit_dates(root).contains(target) else { fail("Incomplete calendar") }
  let folder = root + "/limit-up/" + target
  let dir = folder + "/expectation"
  let base = read_daily(folder + "/opening/revision/methods.json")
  guard opening_drafts(dir) is { "search": freeze, "authors": String(code), .. } &&
    freeze is { "through": end, "plans": String(plans), .. } &&
    base is { "day": String(day), .. } &&
    read_daily(folder + "/opening/report.json")
    is {
      "frozen": { "methods": String(hash), .. },
      "development_end": bound,
      "target": String(next),
      ..
    } &&
    hash == sha(base.stringify()) &&
    end == bound &&
    next == target else {
    fail("Changed price controls")
  }
  let panel = read_daily(dir + "/panel.json")
  guard panel
    is {
      "summary": summary,
      "reports": reports,
      "annual": annual,
      "events": events,
      ..
    } &&
    summary is { "last": String(last), .. } &&
    last == day else {
    fail("Missing event panel")
  }
  let index = sha(panel.stringify())
  let job : Json = {
    "contract": "moonfish.expectation-panel.v1",
    "tape": limit_archive(root, day, 5),
    "prior": base,
    "plans": read_daily(dir + "/questions.json"),
    "freeze": freeze,
    "authors": read_daily(dir + "/authors.json"),
    "authors_sha": code,
    "coverage": summary,
    "catalog_sha": index,
    "reports": reports,
    "annual": annual,
    "events": events,
  }
  guard opening_review(dir, "inputs", job)
    is {
      "contract": "moonfish.expectation-inputs.v1",
      "index": String(fingerprint),
      "freeze": String(frozen),
      "authors": String(a),
      "results": Array(rows),
      ..
    } &&
    fingerprint == index &&
    frozen == plans &&
    a == code &&
    rows.length() == research_residents.length() else {
    fail("Unbound event inputs")
  }
  { "index": index, "authors": code, "sessions": 30, "day": day }
}
