///|
/// Order the existing nine reviews using the residents' invitations. If a
/// cycle has no leaf, release just one member. Everyone still gets one vote.
fn review_batch(drafts : Array[Json], pending : Array[Bool]) -> Array[Int32] {
  let ready = []
  let mut least = drafts.length() + 1
  let mut pivot = -1
  for i, draft in drafts {
    if !pending[i] {
      continue
    }
    let mut waiting = 0
    if public_draft(i, draft, true) is { "invite": Object(invites), .. } {
      for j, active in pending {
        if j != i && active && invites.contains(j.to_string()) {
          waiting += 1
        }
      }
    }
    if waiting == 0 {
      ready.push(i)
    }
    if waiting < least {
      least = waiting
      pivot = i
    }
  }
  if ready.is_empty() && pivot >= 0 {
    ready.push(pivot)
  }
  ready
}

///|
/// Only the reply addressed to this reader is visible. Explicitly exclude
/// ballots, private rationale and output from an omitted participant.
fn replies_to(
  reports : Array[Json],
  reader : Int32,
  omit : Int32,
) -> Array[Json] {
  let notes : Array[Json] = []
  for i, report in reports {
    if i == reader || i == omit {
      continue
    }
    let response = extract(report)
    guard response is { "handoff": Object(replies), .. } &&
      replies.get(reader.to_string())
      is Some({ "choice": String(choice), "note": String(note), .. }) &&
      choice is ("accept" | "decline" | "regroup") &&
      shareable(note) &&
      note.length() <= 300 &&
      (!(response is { "exit": true, .. }) || choice == "decline") else {
      continue
    }
    notes.push({ "from": i, "choice": choice, "note": note })
  }
  notes
}

///|
async fn relay_review(
  base : String,
  task : String,
  start : Int64,
  drafts : Array[Json],
  omit : Int32,
) -> Array[Json] {
  let pending = Array::makei(9, i => i != omit)
  let reports = Array::make(9, Json::null())
  if omit >= 0 {
    reports[omit] = { "withdrawn": true, "usable": true }
  }
  let ledger : Array[Json] = []
  let terms = "自行决定接受、拒绝、重组或退出。参考同伴提出的检验后独立复核，可用team记录选择和理由。退出填exit:true。handoff可选，仅给尚未提交的同伴，键为对方编号，值含choice（accept、decline或regroup）和note（文字写发现、质疑或分工，勿含数值、答案、记录编号）。不必邀请或回复。"
  while pending.contains(true) {
    let batch = review_batch(drafts, pending)
    for i in batch {
      pending[i] = false
    }
    let available = []
    for i, active in pending {
      if active {
        available.push(i)
      }
    }
    let queries = batch.map(i => {
      let notes = replies_to(reports, i, omit)
      let record : Json = {
        "participant": i,
        "self": drafts[i],
        "public": recipients(drafts, "D", i, omit),
        "pending": available,
        "inbox": notes,
      }
      let prompt = task + terms + record.stringify()
      ledger.push({
        "participant": i,
        "pending": available,
        "prompt_sha256": digest(prompt),
        "received": notes.map(n => permitted(n, ["from", "choice"])),
      })
      prompt
    })
    @async.with_task_group(group => {
      let jobs = Array::makei(batch.length(), j => {
        group.spawn(() => limited(base, 9 + batch[j], queries[j], start))
      })
      for j, job in jobs {
        reports[batch[j]] = job.wait()
      }
    })
  }
  seal(base + "/delivery.json", Json::array(ledger))
  reports
}
