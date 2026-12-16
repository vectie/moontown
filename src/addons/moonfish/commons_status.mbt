///|
/// An edge is evidence of explicit uptake, never an award. Measure owners
/// and independent replays separately from messages and hypotheses.
fn open_counts(log : Array[Json]) -> Json {
  let authors : Map[String, String] = Map([])
  let measured = Set([])
  let evidence : Set[String] = Set([])
  let links : Array[Json] = []
  let adapted : Set[String] = Set([])
  let followups : Array[Json] = []
  let peer_results : Set[String] = Set([])
  let mut questions = 0
  let mut retries = 0
  for record in log {
    guard record
      is {
        "public": {
          "id": String(id),
          "parent": String(parent),
          "by": String(who),
          "status": String(status),
          ..
        },
        ..
      } else {
      continue
    }
    if authors.get(parent) is Some(from) && from != who {
      if record is { "public": { "change": String(change), .. }, .. } &&
        !change.is_blank() &&
        !(status is ("blocked" | "duplicate" | "empty" | "unavailable" | "drop")) {
        adapted.insert(id)
        followups.push({
          "from": parent,
          "to": id,
          "authors": [from, who],
          "change": change,
          "status": status,
        })
      }
      links.push({
        "from": parent,
        "to": id,
        "authors": [from, who],
        "status": status,
      })
    }
    // Follow an explicit change through this author's own investigation.
    // A citation by itself, or a new author, cannot inherit a measurement.
    if authors.get(parent) == Some(who) && adapted.contains(parent) {
      adapted.insert(id)
    }
    if adapted.contains(id) {
      if status == "replayed" &&
        record is { "result": String(key), .. } &&
        key != "" {
        peer_results.insert(key)
      } else if status is ("report" | "tool" | "reused") &&
        record
        is {
          "public": { "measurement": { "result": String(key), .. }, .. },
          ..
        } &&
        key != "" {
        peer_results.insert(key)
      }
    }
    authors[id] = who
    match status {
      "replayed" => {
        measured.insert(who)
        if record is { "result": String(key), .. } && key != "" {
          evidence.insert(key)
        }
      }
      "ask" => questions += 1
      "blocked" => retries += 1
      _ => ()
    }
  }
  {
    "questions": questions,
    "replayed": log
    .filter(e => e is { "public": { "status": "replayed", .. }, .. })
    .length(),
    "experimenters": measured.length(),
    "distinct_results": evidence.length(),
    "reading_hypotheses": log
    .filter(e => e is { "public": { "status": "idea", .. }, .. })
    .length(),
    "wiki_searches": log
    .filter(e => e is { "public": { "status": "leads" | "empty", .. }, .. })
    .length(),
    "reused": log
    .filter(e => e is { "public": { "status": "reused", .. }, .. })
    .length(),
    "code_tools": log
    .filter(e => e is { "public": { "status": "tool" | "report", .. }, .. })
    .length(),
    "moonbit_tools": log
    .filter(e => {
      e
      is {
        "public": {
          "status": "tool"
          | "report",
          "measurement": { "language": "moonbit", .. },
          ..
        },
        ..
      }
    })
    .length(),
    "cross_resident": links,
    "peer_followups": followups,
    "peer_distinct_results": peer_results.length(),
    "blocked": retries,
  }
}

///|
async fn open_status(root : String) -> Json {
  let log = open_history(root)
  let base = root + "/commons"
  let residents : Array[Json] = []
  for i in 0..<3 {
    residents.push(ToJson::to_json(read_life(root, study_voice(i))))
  }
  let path = base + "/live/budget-" + daily_clock().0 + ".json"
  let used = if @fs.exists(path) && read_daily(path) is Array(keys) {
    keys.length()
  } else {
    0
  }
  let pending : Array[Json] = []
  let topics : Array[Json] = []
  for entry in log {
    guard entry is { "public": _, "folder": String(folder), .. } else {
      continue
    }
    let path = base + "/" + folder + "/tracking.json"
    if @fs.exists(path) &&
      read_daily(path)
      is {
        "id": id,
        "at": d,
        "plan": plan,
        "pending": Array(frozen),
        "marks": Array(marks),
        "status": status,
        ..
      } {
      pending.push({
        "id": id,
        "as_of": d,
        "schedule": plan,
        "signals": frozen.length(),
        "mature": marks.filter(m => !(m is { "missing": true, .. })).length(),
        "missing": marks.filter(m => m is { "missing": true, .. }).length(),
        "status": status,
      })
    }
    topics.push(desk_reviewed(root, entry))
  }
  {
    "residents": residents,
    "decisions_today": used,
    "mayor": town_observer(log),
    "activity": open_counts(log),
    "tracking_errors": if @fs.exists(base + "/tracking.json") &&
      read_daily(base + "/tracking.json") is Array(reports) {
      reports.filter(r => r is { "status": "blocked", .. })
    } else {
      []
    },
    "tracking": pending,
    "journal": topics,
    "scored": false,
    "orders_enabled": false,
  }
}

///|
fn open_usable(report : Json, day : String) -> Bool {
  report
  is {
    "schema": "moontown.daily.v1",
    "mode": "close",
    "orders_enabled": false,
    "through": String(stamp),
    ..
  } &&
  day == stamp
}
