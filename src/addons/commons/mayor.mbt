///|
/// A resident's public bulletin. Private conversations, research scores and
/// notebook contents deliberately have no representation in this contract.
#derive(FromJson, ToJson)
pub(all) struct Bulletin {
  resident : String
  action : String
  topic : String
  peer : String
  evidence : String
  text : String
}

///|
pub fn valid(b : Bulletin, members : Array[String]) -> Bool {
  members.contains(b.resident) &&
  b.action
  is ("pass" | "post" | "invite" | "join" | "decline" | "leave" | "test") &&
  (if b.action is ("invite" | "join" | "decline") {
    members.contains(b.peer) && b.peer != b.resident
  } else {
    b.peer == ""
  }) &&
  (
    b.action == "pass" ||
    (
      b.topic.trim().length() is (1..<=72) &&
      b.text.trim().length() is (1..<=600)
    )
  ) &&
  b.evidence != ""
}

///|
/// Suppress one redundant attempt only. A new source, owner override or
/// distinct question restores eligibility. Neither low reward nor being
/// the only researcher on a subject is evidence of waste.
pub fn observe(
  log : Array[Bulletin],
  members : Array[String],
  unlocked : Array[String],
) -> Json {
  let topics = Set([])
  let voices = Set([])
  let active : Map[String, String] = Map([])
  let pending : Map[String, String] = Map([])
  let last : Map[String, Bulletin] = Map([])
  let repeats : Map[String, Int32] = Map([])
  let mut links = 0
  let mut experiments = 0
  for b in log {
    let id = b.resident
    if b.action is ("pass" | "sleep") {
      repeats[id] = 0
      continue
    }
    topics.insert(b.topic)
    voices.insert(id)
    let duplicate = last.get(id) is Some(old) &&
      old.topic == b.topic &&
      old.evidence == b.evidence &&
      old.action == b.action &&
      old.peer == b.peer &&
      old.text == b.text
    repeats[id] = if duplicate { repeats.get(id).unwrap_or(0) + 1 } else { 1 }
    last[id] = b
    match b.action {
      "invite" => pending[id + "/" + b.peer] = b.topic
      "join" | "decline" => {
        let key = b.peer + "/" + id
        if pending.get(key) == Some(b.topic) {
          if b.action == "join" {
            active[key] = b.topic
            links += 1
          }
          pending.remove(key)
        }
      }
      "leave" => {
        for k in active.keys().collect() {
          if k.has_prefix(id + "/") || k.has_suffix("/" + id) {
            active.remove(k)
          }
        }
        for k in pending.keys().collect() {
          if k.has_prefix(id + "/") || k.has_suffix("/" + id) {
            pending.remove(k)
          }
        }
      }
      "test" => experiments += 1
      _ => ()
    }
  }
  let actions : Array[Json] = []
  for id in members {
    if repeats.get(id).unwrap_or(0) >= 3 && !unlocked.contains(id) {
      let b = last[id]
      actions.push({
        "resident": id,
        "topic": b.topic,
        "evidence": b.evidence,
        "reason": "same_public_output_three_times",
        "skip": 1,
        "reversible": true,
      })
    }
  }
  {
    "members": members.length(),
    "voices": voices.length(),
    "directions": topics.length(),
    "joins": links,
    "groups": active,
    "pending": pending,
    "experiments": experiments,
    "holds": actions,
    "reproducibility": Json::null(),
    "cost": Json::null(),
  }
}

///|
pub fn held(record : Json, id : String, source : String) -> Bool {
  record is { "holds": Array(rows), .. } &&
  rows.any(r => {
    r is { "resident": String(who), "evidence": String(e), .. } &&
    who == id &&
    source == e
  })
}
