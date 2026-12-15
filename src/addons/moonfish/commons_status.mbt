///|
/// An edge is evidence of explicit uptake, never an award. Measure owners
/// and independent replays separately from messages and hypotheses.
fn open_counts(log : Array[Json]) -> Json {
  let authors : Map[String, String] = Map([])
  let measured = Set([])
  let evidence : Set[String] = Set([])
  let links : Array[Json] = []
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
      links.push({
        "from": parent,
        "to": id,
        "authors": [from, who],
        "status": status,
      })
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
    "wiki_searches": log
    .filter(e => e is { "public": { "status": "leads" | "empty", .. }, .. })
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
    "blocked": retries,
  }
}

///|
async fn open_status(root : String) -> Json {
  let log = open_history(root)
  let base = root + "/commons"
  let current = if @fs.exists(base + "/state.json") {
    read_daily(base + "/state.json")
  } else {
    Json::null()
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
    "last": current,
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
fn open_wake(events : Array[Json]) -> Bool {
  events.any(x => {
    x is { "status": "replayed" | "ask" | "leads" | "tool" | "report", .. }
  })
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

///|
fn open_peer_reply(
  log : Array[Json],
  day : String,
  previous~ : Int32 = 0,
) -> Bool {
  let published : Map[String, String] = Map([])
  for item in log {
    guard item
      is {
        "day": String(at),
        "public": {
          "by": String(who),
          "id": String(id),
          "status": String(state),
          "parent": String(parent),
          ..
        },
        ..
      } else {
      continue
    }
    if at == day &&
      (
        previous == 0 ||
        (
          item is { "folder": String(f), .. } &&
          f.has_prefix(day + "-" + previous.to_string() + "/")
        )
      ) &&
      state == "ask" &&
      published.get(parent) is Some(by) &&
      by != who {
      return true
    }
    if state == "replayed" {
      published[id] = who
    }
  }
  false
}
