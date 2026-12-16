///|
/// A circle is replayed from public acts. No founder privileges. Leaving
/// revokes future exercise of responsibility, never erases a dissent.
#derive(ToJson, FromJson)
priv struct Act {
  id : String
  by : String
  group : String
  action : String
  text : String
  evidence : String
  target : String
  credits : Int32
}

///|
#derive(ToJson)
priv struct Circle {
  topic : String
  origin : String
  founder : String
  members : Map[String, Bool]
  invitations : Map[String, String]
  dissent : Array[String]
  demand : Map[String, String]
  deliveries : Map[String, String]
  mut responsible : String
  mut credits : Int32
  mut dissolved : Bool
  mut continued : Bool
}

///|
fn start_circle(a : Act, parent : String) -> Circle {
  {
    topic: a.text,
    origin: parent,
    founder: a.by,
    members: Map([(a.by, true)]),
    invitations: Map([]),
    dissent: [],
    demand: Map([]),
    deliveries: Map([]),
    responsible: "",
    credits: 0,
    dissolved: false,
    continued: false,
  }
}

///|
fn circle_state(
  log : Array[Act],
  people : Array[String],
  budget : Int32,
) -> Map[String, Circle] raise {
  guard budget >= 0 else { fail("Invalid public pool") }
  let pool : Map[String, Circle] = Map([])
  let seen = Set([])
  let mut available = budget
  for event in log {
    let person = event.by
    let id = event.group
    guard safe_name(id) &&
      safe_name(event.id) &&
      !seen.contains(event.id) &&
      safe_name(person) &&
      people.contains(person) &&
      !event.text.is_blank() &&
      !event.evidence.is_blank() &&
      (event.action == "request" || event.credits == 0) else {
      fail("Invalid public contribution")
    }
    seen.insert(event.id)
    if event.action == "form" {
      guard !pool.contains(id) else { fail("Existing circle") }
      pool[id] = start_circle(event, "")
      continue
    }
    guard pool.get(id) is Some(c) && !c.dissolved else { fail("Closed circle") }
    let peer = event.target
    match event.action {
      "join" | "decline" => {
        guard c.invitations.get(person) == Some(peer) &&
          c.members.contains(peer) else {
          fail("No invitation")
        }
        c.invitations.remove(person)
        if event.action == "join" {
          c.members[person] = true
        }
      }
      "need" => {
        guard !c.members.contains(person) &&
          !c.demand.values().contains(event.evidence) else {
          fail("Demand must be independent")
        }
        c.demand[person] = event.evidence
      }
      "used" => {
        guard safe_name(peer) &&
          c.demand.contains(person) &&
          !c.members.contains(person) &&
          c.deliveries.get(peer) is Some(author) &&
          author != person &&
          c.demand[person] != event.evidence else {
          fail("Caller has no independent result")
        }
        c.deliveries["accepted:" + person] = event.evidence
      }
      _ => {
        guard c.members.contains(person) else { fail("Not a participant") }
        match event.action {
          "invite" => {
            guard people.contains(peer) &&
              !c.members.contains(peer) &&
              !c.invitations.contains(peer) else {
              fail("Invalid invitation")
            }
            c.invitations[peer] = person
          }
          "request" => {
            guard event.credits > 0 && event.credits <= available else {
              fail("Insufficient shared credits")
            }
            available -= event.credits
            c.credits += event.credits
          }
          "split" => {
            guard safe_name(peer) && !pool.contains(peer) else {
              fail("Invalid split")
            }
            pool[peer] = start_circle(event, id)
          }
          "dissent" => c.dissent.push(event.id)
          "own" => {
            guard c.responsible == "" || c.responsible == person else {
              fail("Already owned")
            }
            c.responsible = person
          }
          "release" => {
            guard c.responsible == person else { fail("Wrong owner") }
            c.responsible = ""
          }
          "deliver" => c.deliveries[event.id] = person
          "post" => ()
          "leave" | "dissolve" => {
            guard event.action == "leave" || c.members.length() == 1 else {
              fail("Others may continue")
            }
            c.members.remove(person)
            if c.responsible == person {
              c.responsible = ""
            }
            for key in c.invitations.keys().to_array() {
              if c.invitations[key] == person {
                c.invitations.remove(key)
              }
            }
            c.dissolved = c.members.is_empty()
          }
          _ => fail("Unknown public act")
        }
        if !c.members.contains(c.founder) &&
          person != c.founder &&
          event.action is ("post" | "deliver" | "own" | "split") {
          c.continued = true
        }
      }
    }
  }
  pool
}

///|
fn proposed(c : Circle) -> Bool {
  !c.dissolved &&
  c.continued &&
  c.responsible != "" &&
  c.members.contains(c.responsible) &&
  c.demand.length() >= 2 &&
  c.deliveries.keys().any(x => x.has_prefix("accepted:"))
}

///|
/// A single append-only sequence owns the shared budget. Contending writers
/// cannot spend the final credit twice. Replaying after a crash finishes
/// writing the shared Book without creating a second public act.
async fn history(root : String) -> (Array[Act], Array[String], Int32) {
  let folder = root + "/circles"
  let permit = read(folder + "/pool.json")
  guard permit is { "participants": names, "credits": cap, .. } else {
    fail("Missing shared grant")
  }
  let people : Array[String] = @json.from_json(names)
  let total : Int32 = @json.from_json(cap)
  let log = []
  while true {
    let file = folder + "/" + log.length().to_string() + ".json"
    if !@fs.exists(file) {
      break
    }
    let act : Act = @json.from_json(read(file))
    log.push(act)
  }
  (log, people, total)
}

///|
async fn contribution(root : String, act : Act) -> Json {
  let (log, people, total) = history(root)
  let revoked = withdrawn_ids(root)
  guard !revoked.contains(act.evidence) &&
    !hidden_groups(log, revoked).contains(act.group) else {
    fail("Withdrawn group evidence")
  }
  let idx = log.length()
  let body = ToJson::to_json(act)
  if log.filter(r => r.id == act.id).get(0) is Some(old) {
    guard ToJson::to_json(old) == body else { fail("Changed public act") }
  } else {
    log.push(act)
    ignore(circle_state(log, people, total))
    seal(root + "/circles/" + idx.to_string() + ".json", body)
  }
  let states = circle_state(log, people, total)
  let base = root + "/circles/books/" + act.group
  let receipt = remember(base, base + "/receipts", body)
  let group = states[act.group]
  {
    "shared": receipt,
    "group": ToJson::to_json(group),
    "may_propose": proposed(group),
  }
}

///|
async fn circle_turn(root : String, resident : String, material : Json) -> Json {
  let (log, people, total) = history(root)
  guard people.contains(resident) &&
    safe_name(resident) &&
    material
    is {
      "share": true,
      "author": String(by),
      "id": String(key),
      "summary": String(summary),
      ..
    } &&
    resident == by &&
    !key.is_blank() &&
    !summary.is_blank() else {
    fail("Requires your own public evidence")
  }
  let revoked = withdrawn_ids(root)
  guard !revoked.contains(key) else { fail("Withdrawn source") }
  let base = root + "/circles/decisions/" + resident
  let ticket = digest(key)
  let path = base + "/" + ticket + "/context.json"
  dir(base + "/" + ticket)
  if !@fs.exists(path) {
    let board = public_groups(log, people, total, revoked)
    seal(path, {
      "your_id": resident,
      "residents": people,
      "board": board,
      "withdrawals": digest(ToJson::to_json(revoked).stringify()),
      "your_public_evidence": summary,
    })
  }
  let context = read(path)
  guard field(context, "withdrawals") ==
    digest(ToJson::to_json(revoked).stringify()) else {
    fail("Previous group context withdrawn")
  }
  let prompt = "是否基于你的新观察自愿参与？自由决定研究方向或不做。只返回 JSON，action 选 pass/form/invite/join/decline/post/dissent/request/split/leave/dissolve/need/deliver/used/own/release，group 为英文短标识，text 是愿公开的想法或理由，target 为受邀人/邀请人、分组新名或你实际使用的交付记录编号，credits 仅申请资源时为正整数，否则为 0。不能替他人同意。need 和 used 只用于本人真实需求及已核实的独立成效。" +
    context.stringify()
  let reply = extract(consult(base, ticket, prompt))
  guard reply is { "action": String(action), .. } else {
    return { "status": "unresolved" }
  }
  if action == "pass" {
    return { "status": "pass" }
  }
  let credits = if reply is { "credits": Number(n, ..), .. } {
    n.to_int()
  } else {
    0
  }
  contribution(root, {
    id: resident + "-" + ticket,
    by: resident,
    action,
    group: field(reply, "group"),
    target: field(reply, "target"),
    text: field(reply, "text"),
    evidence: key,
    credits,
  })
}

///|
async fn handoff(root : String, id : String) -> Json {
  let (log, people, total) = history(root)
  guard !hidden_groups(log, withdrawn_ids(root)).contains(id) &&
    circle_state(log, people, total).get(id) is Some(c) &&
    proposed(c) else {
    fail("No transferable proposal")
  }
  let allowed = log.filter(a => a.group == id && a.action == "used")
  let mut proof = false
  for adopted in allowed {
    let file = root + "/circles/proofs/" + digest(adopted.evidence) + ".json"
    if @fs.exists(file) &&
      read(file)
      is {
        "delivery": String(target),
        "group": String(name),
        "user": String(who),
        "result": String(evidence),
        "verified": true,
        "reviewer": String(reviewer),
        ..
      } &&
      evidence == adopted.evidence &&
      who == adopted.by &&
      id == name &&
      target == adopted.target &&
      reviewer != who &&
      reviewer != c.deliveries[target] &&
      !reviewer.is_blank() {
      proof = true
    }
  }
  guard proof else { fail("Independent delivery evidence missing") }
  let body = ToJson::to_json(log.filter(x => x.group == id))
  let key = digest(body.stringify())
  let base = root + "/circles/proposals/" + key
  dir(base)
  seal(base + "/evidence.json", body)
  let draft : Json = {
    "key": key,
    "project_id": id,
    "prepared_at": "revision-" +
    log.filter(x => x.group == id).length().to_string(),
    "notes": body.stringify(),
    "owners": [
      { "id": c.responsible, "name": c.responsible, "role": "volunteer" },
    ],
    "tasks": [
      {
        "id": "consider",
        "name": c.topic,
        "owner": c.responsible,
        "milestone": "",
        "cost": "",
        "dependencies": [],
      },
    ],
    "currency": "",
    "limit": "",
    "contingency": "",
    "milestones": [],
    "risks": [],
  }
  let proposed = base + "/review.json"
  if @fs.exists(proposed) {
    return read(proposed)
  }
  let file = base + "/draft.json"
  seal(file, draft)
  let intake = @integration.run_json(
    setting("MOONTOWN_EVOLUTION_SERVICES_BIN"),
    ["prepare", file],
  )
  guard intake is { "approved": false, "status": "pending_project_review", .. } else {
    fail("Missing planning handoff")
  }
  seal(proposed, intake)
  intake
}
