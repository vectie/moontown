///|
/// Aggregate only complete answers. Neither voting nor attribution sees the
/// sealed result. Equal counts deliberately yield no decision.
fn elect(
  votes : Array[Json],
  cases : Json,
  without~ : Int32 = -1,
) -> Json raise {
  guard cases is Object(records) else { fail("No inputs") }
  let winners : Map[String, Json] = Map([])
  for id, _ in records {
    let counts : Map[String, Int32] = Map([])
    let options : Map[String, Json] = Map([])
    for i, v in votes {
      if i == without {
        continue
      }
      guard pair(v, id) is Some(([a, b], True | False as verdict)) else {
        continue
      }
      let option : Json = [a, b, verdict]
      let tag = option.stringify()
      counts[tag] = counts.get(tag).unwrap_or(0) + 1
      options[tag] = option
    }
    let mut top = 0
    let mut best = ""
    for tag, count in counts {
      if count > top {
        top = count
        best = tag
      } else if count == top {
        best = ""
      }
    }
    if best != "" {
      winners[id] = options[best]
    }
  }
  { "answers": Json::object(winners) }
}

///|
fn shareable(text : String) -> Bool {
  !text.iter().any(c => c is ('0'..<='9' | '[' | ']' | '{' | '}')) &&
  !text.is_blank()
}

///|
fn public_draft(actor : Int32, draft : Json, invite : Bool) -> Json {
  let exposed : Map[String, Json] = Map([])
  exposed["participant"] = Json::number(actor.to_double())
  if draft is Object(fields) {
    for key in ["evidence", "question", "method", "rival", "test"] {
      if fields.get(key) is Some(String(value)) && shareable(value) {
        exposed[key] = Json::string(value[:value.length().min(500)].to_owned())
      }
    }
    if invite && fields.get("invite") is Some(Object(items)) {
      let requests = Map([])
      for person, offer in items {
        if offer is String(text) &&
          text.length() <= 160 &&
          shareable(text) &&
          person.length() == 1 &&
          person[0] is ('0'..<='8') {
          requests[person] = offer
        }
      }
      exposed["invite"] = Json::object(requests)
    }
  }
  Json::object(exposed)
}

///|
fn recipients(
  drafts : Array[Json],
  arm : String,
  actor : Int32,
  omit : Int32,
) -> Array[Json] {
  let result = []
  if arm == "C" || arm == "D" {
    for i, draft in drafts {
      if i != actor && i != omit {
        result.push(public_draft(i, draft, arm == "D"))
      }
    }
  }
  result
}

///|
fn comparison_task(packet : Json) -> String raise {
  guard packet
    is {
      "definition": String(definition),
      "initial": initial,
      "arrival": arrivals,
      ..
    } else {
    fail("No input")
  }
  instructions +
  definition +
  "原始记录和后续提交如下。另填竞争解释rival、检验test。公开字段question、rival、test、method、evidence供匿名复核，只用文字，不含组别、身份、数字、编号、答案或表格。" +
  ([initial, arrivals] : Json).stringify()
}

///|
async fn limited(
  base : String,
  slot : Int32,
  task : String,
  start : Int64,
) -> Json {
  guard slot >= 0 && slot < 18 else { fail("Request budget exhausted") }
  let id = "slot-" + slot.to_string()
  let prior = base + "/" + id + "/completion.json"
  if @fs.exists(prior) {
    let receipt = read(prior)
    if receipt is { "prompt_hash": String(pin), .. } && pin != digest(task) {
      fail("Review prompt changed")
    }
    return receipt
  }
  let left = start + 1800000L - now()
  if left <= 0 {
    return { "usable": false, "missed_deadline": true }
  }
  @async.with_timeout(left.to_int(), () => consult(base, id, task)) catch {
    @async.TimeoutError => { "usable": false, "missed_deadline": true }
    e => raise e
  }
}

///|
async fn panel(
  base : String,
  task : String,
  arm : String,
  start : Int64,
  drafts : Array[Json],
  omit : Int32,
) -> Array[Json] {
  let is_review = !drafts.is_empty()
  if is_review && arm == "D" {
    return relay_review(base, task, start, drafts, omit)
  }
  let reports = Array::make(9, Json::null())
  @async.with_task_group(group => {
    let jobs = Array::makei(9, i => {
      group.spawn(() => {
        if i == omit {
          return ({ "withdrawn": true, "usable": true } : Json)
        }
        let peer = recipients(drafts, arm, i, omit)
        let terms = if arm == "D" {
          "可以自由提出分工或邀请，invite为对象，键为对方编号0到8，值为希望对方独立研究的问题。也可以独立工作。"
        } else {
          ""
        }
        let instruction = if is_review {
          "独立复核自己的草稿。"
        } else {
          "先单独作答。"
        }
        let record : Json = {
          "participant": i,
          "self": if is_review {
            drafts[i]
          } else {
            Json::null()
          },
          "public": peer,
        }
        limited(
          base,
          (if is_review { 9 } else { 0 }) + i,
          task + instruction + terms + record.stringify(),
          start,
        )
      })
    })
    for i, j in jobs {
      reports[i] = j.wait()
    }
  })
  reports
}

///|
fn counted_vote(v : Json) -> Json {
  if v is { "exit": true, .. } {
    Json::null()
  } else {
    v
  }
}

///|
async fn arm_trial(
  root : String,
  pack : String,
  arm : String,
  omit~ : Int32 = -1,
) -> Json {
  guard arm is ("A" | "B" | "C" | "D") &&
    omit >= -1 &&
    omit < 9 &&
    (omit < 0 || arm is ("C" | "D")) else {
    fail("Unknown arm")
  }
  let folder = root + "/comparison/" + pack + "/" + arm
  let base = if omit < 0 {
    folder
  } else {
    folder + "/ablate-" + omit.to_string()
  }
  let data = verified(root, pack)
  guard data is { "initial": cases, .. } else { fail("Missing cases") }
  let task = comparison_task(data) +
    "可选填share_method:true同意将本次公开方法匿名交给其他研究者实现和试用。不填视为不分享。"
  dir(base)
  let result = base + "/submitted.json"
  if @fs.exists(result) {
    return read(result)
  }
  let file = base + "/start.json"
  if !@fs.exists(file) {
    seal(file, ToJson::to_json(now()))
  }
  let start : Int64 = @json.from_json(read(file))
  let reports = []
  let drafts = []
  let votes = []
  if arm == "A" {
    let mut previous = Json::null()
    for i in 0..<18 {
      let query = task +
        "可用剩余次数" +
        (18 - i).to_string() +
        "。上次作答如下，若仍有值得独立核对之处，填continue_check:true，否则结束。" +
        previous.stringify()
      let report = limited(base, i, query, start)
      reports.push(report)
      let next = extract(report)
      if next is Null {
        break
      }
      if drafts.is_empty() {
        drafts.push(next)
      }
      previous = next
      if !(next is { "continue_check": true, .. }) {
        break
      }
    }
    votes.push(previous)
  } else {
    if omit < 0 {
      let round = panel(base, task, arm, start, [], -1)
      reports.append(round)
      drafts.append(round.map(extract))
      seal(base + "/drafts.json", Json::array(drafts))
    } else {
      guard read(folder + "/drafts.json") is Array(original) &&
        original.length() == 9 else {
        fail("Missing original")
      }
      drafts.append(original)
    }
    let decisions = panel(base, task, arm, start, drafts, omit)
    reports.append(decisions)
    for i, decision in decisions {
      let answer = extract(decision)
      votes.push(if i == omit { Json::null() } else { counted_vote(answer) })
    }
  }
  let outcome = elect(votes, cases)
  let preliminary = elect(drafts, cases, without=omit)
  let anonymous = base + "/blind.json"
  seal(anonymous, outcome)
  let proposal : Json = {
    "withdrawals": reports
    .filter(r => extract(r) is { "exit": true, .. })
    .length(),
    "issues": votes
    .filter(v => ["question", "rival", "test"].all(k => !field(v, k).is_blank()))
    .length(),
    "pack": pack,
    "arm": arm,
    "withdrawn_contributor": omit,
    "submitted": digest(outcome.stringify()),
    "draft": preliminary,
    "requests": reports.filter(r => r is { "started": _, .. }).length(),
    "failed": reports.filter(r => !(r is { "usable": true, .. })).length(),
    "elapsed_ms": now() - start,
    "votes": votes,
    "metered_cost": Json::null(),
  }
  seal(result, proposal)
  proposal
}

///|
async fn compare_arms(root : String, pack : String) -> Json {
  guard pack.has_prefix("history-") || pack.has_prefix("future-") else {
    fail("Wrong split")
  }
  let data = verified(root, pack)
  if pack.has_prefix("future-") {
    for i in 0..<4 {
      guard @fs.exists(
        root + "/comparison/history-" + i.to_string() + "/score.json",
      ) else {
        fail("Complete replay before fresh questions")
      }
    }
  }
  guard data is { "initial": cases, .. } else { fail("No material") }
  let submissions = []
  for arm in ["A", "B", "C", "D"] {
    submissions.push(arm_trial(root, pack, arm))
  }
  // Freeze all four submissions before consulting the scoring key.
  let truth = verified(root, pack, key=true)
  let report : Array[Json] = []
  for row in submissions {
    guard row
      is {
        "arm": String(label),
        "submitted": String(hash),
        "draft": draft,
        "votes": Array(votes),
        "requests": requests,
        "failed": failed,
        "elapsed_ms": elapsed,
        ..
      } else {
      fail("Incomplete submission")
    }
    let decision = elect(votes, cases)
    guard digest(decision.stringify()) == hash else {
      fail("Changed submission")
    }
    let result = grade_update(truth, draft, decision)
    let leave_one_out = []
    if votes.length() > 1 {
      for i in 0..<votes.length() {
        leave_one_out.push(
          grade_update(truth, draft, elect(votes, cases, without=i)),
        )
      }
    }
    report.push({
      "arm": label,
      "grade": result,
      "frozen_draft": grade_update(truth, Json::null(), draft),
      "requests": requests,
      "failures": failed,
      "elapsed_ms": elapsed,
      "remove_vote": leave_one_out,
      "claims": permitted(row, ["withdrawals", "issues"]),
    })
  }
  let summary : Json = {
    "pack": pack,
    "arms": report,
    "decision": "pending",
    "cost_usd": Json::null(),
  }
  seal(root + "/comparison/" + pack + "/score.json", summary)
  summary
}
