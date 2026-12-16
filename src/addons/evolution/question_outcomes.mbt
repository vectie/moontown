///|
/// Publish only the shared text. The synthetic author Book binds one
/// anonymous proposal to its own receipt, never to a resident's identity.
async fn offer_question(root : String, pack : String, id : String) -> Json {
  let packet = blind_questions(root, pack)
  guard packet
    is {
      "review": {
        "questions": Array(cards),
        "materials": { "initial": cases, .. },
        ..
      },
      ..
    } &&
    cards.iter().find_first(c => field(c, "id") == id)
    is Some({ "text": text, .. }) &&
    !field(text, "method").is_blank() else {
    fail("No reviewed method")
  }
  let folder = root + "/comparison/" + pack
  let truth = verified(root, pack, key=true)
  let checked = check_findings(packet, read(folder + "/assessment.json"), truth)
  guard checked.get(id) is Some({ "matches": true, "case": String(k), .. }) else {
    fail("Need a matching independent calculation")
  }
  let mut consent = false
  for arm in ["A", "B", "C", "D"] {
    if correct_on(truth, k, read(folder + "/" + arm + "/blind.json")) &&
      panel_votes(root, pack, arm, cases).any(v => {
        v is { "share_method": true, .. } &&
        question_text(v) == Some(text) &&
        correct_on(truth, k, v)
      }) {
      consent = true
    }
  }
  guard consent else { fail("Author did not opt in") }
  let existing = folder + "/offer-" + id + ".json"
  if @fs.exists(existing) {
    let state = field(question_followup(root, folder, id), "stage")
    if state is ("withdrawn" | "retired" | "no_implementation") {
      return { "status": state }
    }
    return read(existing)
  }
  let owner = "trial-" + id
  let note : Json = {
    "trial_question": id,
    "public": text,
    "permission": "method",
  }
  let origin = root + "/candidates/" + owner + "/" + id
  let source = remember(root + "/books/" + owner, origin, note)
  let description : Json = {
    "trial_question": id,
    "check": field(text, "method"),
    "question": field(text, "question"),
    "rival": field(text, "rival"),
    "verify": field(text, "test"),
    "limits": "未验证的候选方法，自行判断适用边界。",
  }
  let result = implement_candidate(root, owner, id, source, description)
  if result is { "version": String(version), .. } {
    seal(existing, result)
    if @fs.exists(root + "/methods/" + version + "/withdrawn.json") {
      return { "status": "withdrawn" }
    }
  }
  result
}

///|
fn correct_on(key : Json, id : String, vote : Json) -> Bool {
  key is Object(items) &&
  items.get(id) is Some({ "pair": p, "valid": v, .. }) &&
  pair(vote, id) == Some((p, v))
}

///|
/// A missing initial answer cannot establish a gain over independent work.
fn beyond_drafts(key : Json, id : String, drafts : Array[Json]) -> Bool {
  drafts.length() == 28 &&
  drafts.all(v => {
    pair(v, id) is Some((_, True | False)) && !correct_on(key, id, v)
  })
}

///|
async fn question_followup(root : String, base : String, id : String) -> Json {
  let file = base + "/offer-" + id + ".json"
  if !@fs.exists(file) {
    return { "stage": "not_offered" }
  }
  let version = field(read(file), "version")
  guard safe_name(version) &&
    read(root + "/methods/" + version + "/candidate.json")
    is {
      "owner": String(owner),
      "origin": String(origin),
      "description": { "trial_question": String(key), .. },
      ..
    } &&
    owner == "trial-" + id &&
    origin == id &&
    key == id else {
    fail("Wrong question reference")
  }
  let summary = uptake(root, version, [])
  permitted(summary, [
    "stage", "attempts", "adopters", "refused", "adapted", "successful_adoptions",
    "corrections_on_first_use", "regressions", "author_absent",
  ])
}

///|
/// No answer key is passed to the judge. Once they have committed their
/// findings, join each card back to the arms that actually submitted it.
async fn question_outcomes(root : String, pack : String) -> Json {
  let packet = blind_questions(root, pack)
  guard packet
    is {
      "review": { "materials": material, "questions": Array(cards), .. },
      ..
    } &&
    material is { "initial": cases, .. } else {
    fail("No trial")
  }
  let input = digest(material.stringify())
  let base = root + "/comparison/" + pack
  let path = base + "/assessment.json"
  let truth = verified(root, pack, key=true)
  let form = if @fs.exists(path) { read(path) } else { Json::null() }
  let checked = if form is Null {
    Map([])
  } else {
    check_findings(packet, form, truth)
  }
  let drafts = []
  if !(form is Null) {
    let first = base + "/A/slot-0/completion.json"
    if @fs.exists(first) {
      drafts.push(extract(read(first)))
    }
    for arm in ["B", "C", "D"] {
      guard read(base + "/" + arm + "/drafts.json") is Array(rows) &&
        rows.length() == 9 else {
        fail("Missing independent drafts")
      }
      for i, row in rows {
        let saved = base +
          "/" +
          arm +
          "/slot-" +
          i.to_string() +
          "/completion.json"
        if @fs.exists(saved) {
          guard extract(read(saved)) == row else {
            fail("Changed initial draft")
          }
        } else if !(row is Null) {
          fail("Missing original answer")
        }
        drafts.push(row)
      }
    }
  }
  let followups : Map[String, Json] = Map([])
  let groups : Map[String, Json] = Map([])
  for arm in ["A", "B", "C", "D"] {
    let votes = panel_votes(root, pack, arm, cases)
    let result = read(base + "/" + arm + "/blind.json")
    let distinct = Set([])
    let mut novel = 0
    let mut excluded = 0
    let mut offers = 0
    let mut adopted = 0
    let mut retained = 0
    let mut rechecked = 0
    let mut candidates = 0
    let beyond = Set([])
    for vote in votes {
      guard question_text(vote) is Some(text) else { continue }
      candidates += 1
      let id = question_id(input, text)
      if distinct.contains(id) {
        continue
      }
      distinct.insert(id)
      guard checked.get(id)
        is Some({ "case": String(k), "matches": true, .. } as review) &&
        correct_on(truth, k, result) &&
        votes.any(v => question_text(v) == Some(text) && correct_on(truth, k, v)) else {
        continue
      }
      rechecked += 1
      if review is { "judgment": "new", .. } {
        novel += 1
        if beyond_drafts(truth, k, drafts) {
          beyond.insert(k)
        }
      }
      if review is { "excluded": true, .. } {
        excluded += 1
      }
      if !votes.any(v => {
          v is { "share_method": true, .. } &&
          question_text(v) == Some(text) &&
          correct_on(truth, k, v)
        }) {
        continue
      }
      if !followups.contains(id) {
        followups[id] = question_followup(root, base, id)
      }
      let later = followups[id]
      if later is { "stage": "candidate" | "reviewable", .. } {
        offers += 1
        if integer(later, "successful_adoptions") > 0 {
          adopted += 1
        }
        if later is { "stage": "reviewable", .. } {
          retained += 1
        }
      }
    }
    groups[arm] = {
      "candidates": candidates,
      "unique_cards": distinct.length(),
      "matched_rechecks": rechecked,
      "reviewed_new": novel,
      "reviewed_exclusions": excluded,
      "new_correct_cases_beyond_drafts": beyond.length(),
      "offered": offers,
      "adopted": adopted,
      "retained": retained,
    }
  }
  {
    "pack": pack,
    "packet": field(packet, "packet"),
    "cards": cards.length(),
    "unreviewed": cards.length() - checked.length(),
    "unresolved": checked
    .values()
    .filter(x => field(x, "judgment") == "unresolved")
    .count(),
    "disagreed": checked
    .values()
    .filter(x => x is { "matches": false, .. })
    .count(),
    "manual_ms": if form is { "manual_ms": n, .. } {
      n
    } else {
      Json::null()
    },
    "arms": Json::object(groups),
    "followups": Json::object(followups),
  }
}
