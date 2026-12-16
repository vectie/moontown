///|
async fn withdraw(
  root : String,
  version : String,
  author : String,
  reason : String,
) -> Json {
  guard safe_name(version) && !reason.is_blank() else {
    fail("Unknown withdrawal")
  }
  let base = root + "/methods/" + version
  let card = read(base + "/candidate.json")
  guard version == digest(card.stringify()) && field(card, "owner") == author else {
    fail("Only the source author can withdraw")
  }
  let out : Json = { "owner": author, "why": reason, "version": version }
  seal(base + "/withdrawn.json", out)
  out
}

///|
async fn uptake(root : String, version : String, logs : Array[Json]) -> Json {
  guard safe_name(version) else { fail("Bad candidate") }
  let base = root + "/methods/" + version
  if @fs.exists(base + "/withdrawn.json") {
    return { "stage": "withdrawn" }
  }
  let card = read(base + "/candidate.json")
  guard version == digest(card.stringify()) else { fail("Changed card") }
  let owner = field(card, "owner")
  let transfers = base + "/transfers"
  let mut first = Json::null()
  let recipients = Set([])
  let questions = Set([])
  let offline = Set([])
  let mut fixed = 0
  let mut rejected = 0
  let mut adapted = 0
  let mut failures = 0
  let mut delayed = 0
  let mut valid = 0
  let mut attempts = 0
  let mut regressions = 0
  let mut missed = 0
  let mut alarms = 0
  let mut repeat_ms = 0
  let used = Set([])
  let s = Summary::new()
  let mut implementation_cost = false
  if card is { "origin": String(id), .. } && safe_name(id) {
    for step in ["proposal", "implement"] {
      s.account(
        meter(root + "/candidates/" + owner + "/" + id + "/" + step, logs, used),
      )
    }
    implementation_cost = true
  }
  if @fs.exists(transfers) {
    let readers = @fs.readdir(transfers)
    readers.sort()
    for who in readers {
      if !safe_name(who) || who == owner {
        continue
      }
      let packs = @fs.readdir(transfers + "/" + who)
      packs.sort()
      for pack in packs {
        let run = transfers + "/" + who + "/" + pack
        attempts += 1
        for label in ["independent", "choose", "adapt"] {
          if @fs.exists(run + "/" + label + "/started.json") {
            s.account(meter(run + "/" + label, logs, used))
          }
        }
        if !@fs.exists(run + "/result.json") {
          delayed += 1
          continue
        }
        guard read(run + "/result.json")
          is {
            "result": {
              "version": String(v),
              "reader": String(r),
              "pack": String(p),
              "after": after,
              ..
            } as item,
            "memory": memory,
            ..
          } &&
          p == pack &&
          v == version &&
          r == who &&
          field(memory, "record") == digest(item.stringify()) else {
          fail("Wrong reuse receipt")
        }
        if first is Null {
          first = item
        }
        repeat_ms += integer(item, "rework_ms")
        if field(item, "uptake") == "reject" {
          rejected += 1
          continue
        }
        if field(item, "uptake") == "adapt" {
          adapted += 1
        }
        if field(item, "execution") != "success" {
          failures += 1
          continue
        }
        missed += integer(after, "missed")
        alarms += integer(after, "false_alarms")
        if integer(after, "failed") == 0 && integer(after, "missing") == 0 {
          valid += 1
        }
        if field(item, "uptake") != "adopt" {
          continue
        }
        recipients.insert(who)
        regressions += integer(after, "unfounded_changes")
        if !questions.contains(pack) {
          fixed += integer(after, "corrections")
          questions.insert(pack)
        }
        if pack.has_prefix("offline-") {
          offline.insert(who)
        }
      }
    }
  }
  let stage = if @fs.exists(base + "/retired.json") {
    "retired"
  } else if recipients.length() > 0 &&
    offline.length() > 0 &&
    fixed > 0 &&
    regressions == 0 &&
    valid > 0 {
    "reviewable"
  } else {
    "candidate"
  }
  {
    "case": first,
    "owner": owner,
    "stage": stage,
    "attempts": attempts,
    "adopters": recipients.length(),
    "unseen_packs": questions.length(),
    "author_absent": offline.length(),
    "adapted": adapted,
    "refused": rejected,
    "unresolved": delayed,
    "failed": failures,
    "successful": valid,
    "corrections_on_first_use": fixed,
    "regressions": regressions,
    "missed": missed,
    "false_alarms": alarms,
    "rework_ms": repeat_ms,
    "metered_calls": s.exchanges,
    "usd_per_correction": if implementation_cost && s.known && fixed > 0 {
      ToJson::to_json(s.usd / fixed.to_double())
    } else {
      Json::null()
    },
  }
}

///|
async fn nominate(root : String, version : String, book : String) -> Json {
  let summary = uptake(root, version, [])
  guard field(summary, "stage") == "reviewable" else {
    fail("Need verified transfer and offline use")
  }
  let path = root + "/methods/" + version
  let card = read(path + "/candidate.json")
  let source = field(read(path + "/tool.json"), "source")
  let review = read(version_root(book) + "/reviews/" + version + ".json")
  guard review
    is {
      "reviewer_id": String(who),
      "authority_ref": String(approval),
      "method": String(target),
      "source_sha256": String(hash),
      "decision": "candidate",
      "reviewed": true,
      ..
    } &&
    !who.is_blank() &&
    !approval.is_blank() &&
    target == version &&
    digest(source) == hash &&
    field(card, "implementation") == hash else {
    fail("Unreviewed implementation")
  }
  catalog(book, {
    "method": version,
    "revision": "1",
    "source": source,
    "observation": field(card, "origin"),
    "review": digest(review.stringify()),
    "adoption": digest(summary.stringify()),
  })
}
