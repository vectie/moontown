///|
#derive(ToJson)
priv struct Contact {
  sender : String
  receiver : String
  revision : String
  invitation : String
  response : String
  proposal : Exchange
  reply : Exchange
}

///|
/// Count the pair's evidence, independent of order, bystanders and the
/// direction of the invitation. Replaying a prior revision gives no credit.
fn pair_revision(a : Observation, b : Observation) -> String {
  let pair = if a.book_id < b.book_id { [a, b] } else { [b, a] }
  digest(
    ToJson::to_json(pair.map(p => (p.book_id, p.text.trim().to_owned()))).stringify(),
  )
}

///|
fn Work::answers(self : Work, parent : Work) -> Bool {
  self.mode == "reply" &&
  self.parent == Some(parent.key) &&
  parent.mode == "invite" &&
  parent.stage == "review" &&
  !parent.receipt.is_empty() &&
  parent.response == Some(self.key)
}

///|
/// Past revisions remain useful while both grants are active. A new
/// enrollment cannot revive the previous enrollment's collaborations.
async fn contacts(
  root : String,
  state : Journal,
  pages : Array[Observation],
  latest_for~ : Array[String]? = None,
) -> Array[Contact] {
  let result = []
  let members = pages.map(p => p.book_id)
  let parents : Map[String, Work] = Map([])
  for w in state.work {
    if w.mode == "invite" {
      parents[w.key] = w
    }
  }
  // Dispatch needs at most one prior exchange per changed author.
  // Only the explicit groups query reads the full conversation archive.
  let pending = Set(latest_for.unwrap_or([]))
  for i = state.work.length() - 1; i >= 0; i = i - 1 {
    if latest_for is Some(_) && pending.is_empty() {
      break
    }
    let work = state.work[i]
    guard work.mode == "reply" &&
      work.stage == "review" &&
      !work.receipt.is_empty() &&
      work.parent is Some(key) &&
      parents.get(key) is Some(parent) &&
      work.answers(parent) &&
      (latest_for is None || pending.contains(parent.receiver)) &&
      members.contains(work.receiver) &&
      members.contains(parent.receiver) else {
      continue
    }
    let dir = root + "/" + work.key
    let observations = frozen_pages(dir)
    let input : Inquiry = { receiver: work.receiver, observations, }
    guard observations is [a, b] &&
      a.book_id == work.receiver &&
      b.book_id == parent.receiver &&
      circle_key(input, "reply", state.keepers, parent=work.parent) == work.key else {
      continue
    }
    let reply = read_exchange(dir, input, "reply")
    pending.remove(parent.receiver)
    let proposal = read_exchange(
      root + "/" + parent.key,
      { receiver: b.book_id, observations: [b, a], },
      "invite",
    )
    result.push({
      sender: b.book_id,
      receiver: a.book_id,
      revision: pair_revision(a, b),
      invitation: parent.key,
      response: work.key,
      proposal,
      reply,
    })
  }
  result.rev_in_place()
  result
}

///|
/// A refusal closes the link even when the same evidence also produced a
/// reciprocal join. Only fresh evidence can start rebuilding it.
fn network(history : Array[Contact]) -> Json {
  let pairs : Map[String, Array[String]] = Map([])
  let accepted : Map[String, Int32] = Map([])
  let seen : Set[String] = Set([])
  for item in history {
    let ids = [item.sender, item.receiver]
    ids.sort()
    let key = ToJson::to_json(ids).stringify()
    if !pairs.contains(key) {
      pairs[key] = ids
      accepted[key] = 0
    }
    if item.reply.decision == "decline" {
      accepted[key] = 0
    } else if item.reply.decision == "join" && !seen.contains(item.revision) {
      accepted[key] = accepted[key] + 1
    }
    seen.insert(item.revision)
  }
  let links : Array[Json] = []
  let components : Map[String, String] = Map([])
  for key, ids in pairs {
    let rounds = accepted[key]
    if rounds < 2 {
      continue
    }
    links.push({ "members": ids, "rounds": rounds })
    for id in ids {
      if !components.contains(id) {
        components[id] = id
      }
    }
    let left = components[ids[0]]
    let right = components[ids[1]]
    if left != right {
      for id in components.keys().collect() {
        if components[id] == right {
          components[id] = left
        }
      }
    }
  }
  let groups : Array[Array[String]] = []
  for id, leader in components {
    if id == leader {
      let members = components
        .keys()
        .filter(k => components[k] == leader)
        .collect()
      if members.length() >= 3 {
        members.sort()
        groups.push(members)
      }
    }
  }
  { "groups": groups, "links": links, "exchanges": ToJson::to_json(history) }
}

///|
async fn groups(
  root : String,
  state : Journal,
  pages : Array[Observation],
) -> Json {
  network(contacts(root, state, pages))
}
