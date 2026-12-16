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
  if @fs.exists(base + "/tool.json") {
    let source = field(read(base + "/tool.json"), "source")
    guard digest(source) == field(card, "implementation") else {
      fail("Changed implementation")
    }
    if !checker_supplied(source) {
      return { "stage": "no_implementation" }
    }
  }
  let owner = field(card, "owner")
  let transfers = base + "/transfers"
  let mut first = Json::null()
  let recipients = Set([])
  let questions = Set([])
  let offline = Set([])
  let demonstrated = Set([])
  let mut fixed = 0
  let mut rejected = 0
  let mut adapted = 0
  let mut failures = 0
  let mut delayed = 0
  let mut valid = 0
  let mut successful_edits = 0
  let mut adopted_valid = 0
  let mut attempts = 0
  let mut regressions = 0
  let mut missed = 0
  let mut alarms = 0
  let mut repeat_ms = 0
  let used = Set([])
  let s = Summary::new()
  let mut implementation_cost = false
  if card is { "origin": String(id), .. } && safe_name(id) {
    let steps = if card
      is { "description": { "trial_question": String(q), .. }, .. } &&
      id == q {
      ["implement"]
    } else {
      ["proposal", "implement"]
    }
    for step in steps {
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
        let success = integer(after, "cases") > 0 &&
          integer(after, "correct") == integer(after, "cases")
        if success {
          valid += 1
        }
        if field(item, "uptake") != "adopt" {
          if success && field(item, "uptake") == "adapt" {
            successful_edits += 1
          }
          continue
        }
        recipients.insert(who)
        regressions += integer(after, "regressions")
        let original = item
          is {
            "verification": {
              "sandbox": { "source_sha256": String(code), .. },
              ..
            },
            ..
          } &&
          !code.is_empty() &&
          code == field(card, "implementation")
        let complete = item is { "baseline": { "missing": 0, .. }, .. } &&
          original &&
          success
        if complete {
          adopted_valid += 1
          if pack.has_prefix("transfer-") {
            demonstrated.insert(who)
          }
          if pack.has_prefix("offline-") &&
            item is { "author_consulted": false, .. } &&
            !field(item, "prior_adoption").is_empty() &&
            field(recall_use(root, base, version, who, run), "record") ==
            field(item, "prior_adoption") {
            offline.insert(who)
          }
        }
        if !questions.contains(pack) {
          if complete {
            fixed += integer(after, "corrections")
          }
          questions.insert(pack)
        }
      }
    }
  }
  let repeated = offline
    .iter()
    .filter(person => demonstrated.contains(person))
    .count()
  let stage = if @fs.exists(base + "/retired.json") {
    "retired"
  } else if recipients.length() > 0 &&
    repeated > 0 &&
    fixed > 0 &&
    regressions == 0 &&
    adopted_valid > 0 {
    "reviewable"
  } else {
    "candidate"
  }
  {
    "case": first,
    "owner": owner,
    "stage": stage,
    "cost_scope": if card is { "description": { "trial_question": _, .. }, .. } {
      "implementation_and_transfer_only"
    } else {
      "proposal_implementation_and_transfer"
    },
    "attempts": attempts,
    "adopters": recipients.length(),
    "unseen_packs": questions.length(),
    "author_absent": repeated,
    "adapted": adapted,
    "refused": rejected,
    "unresolved": delayed,
    "failed": failures,
    "successful": valid,
    "successful_adoptions": adopted_valid,
    "successful_adaptations": successful_edits,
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
