///|
#derive(ToJson, FromJson)
priv struct Wake {
  on : Array[String]
  after_minutes : Int32
  intent : String
}

///|
/// seen is the length of the snapshot the resident actually read, including
/// neither its own subsequent result nor events received while at work.
#derive(ToJson, FromJson)
priv struct Life {
  name : String
  day : String
  seen : Int32
  serial : Int32
  folder : String
  reason : String
  status : String
  wake : Wake
  due : Int32
  retry_at : Int32?
  failures : Int32
  issue : String
  held : String
  pause_until : Int32?
  idle_until : Int32?
  sought : String?
  read_at : Int32?
  agenda : Agenda?
}

///|
fn initial_life(name : String) -> Life {
  {
    name,
    day: "",
    seen: 0,
    serial: 0,
    folder: "",
    reason: "",
    status: "new",
    wake: { on: [], after_minutes: 0, intent: "", },
    due: 0,
    retry_at: None,
    failures: 0,
    issue: "",
    held: "",
    pause_until: None,
    idle_until: None,
    sought: None,
    read_at: None,
    agenda: None,
  }
}

///|
fn minute_now() -> Int32 {
  (@env.now().reinterpret_as_int64() / 60000L).to_int()
}

///|
fn wake_reason(
  s : Life,
  log : Array[Json],
  day : String,
  now : Int32,
) -> String? {
  if s.status == "new" {
    return Some("arrival")
  }
  if s.status == "working" {
    return Some("resume")
  }
  if s.status == "retry" {
    return if now >= s.retry_at.unwrap_or(s.due) {
      Some("resume")
    } else {
      None
    }
  }
  let events = s.wake.on
  if s.day != day && events.contains("close") {
    return Some("close")
  }
  let unread = log[s.seen.min(log.length()):]
  // Finish reading the requested source even when a peer published first.
  if events.contains("result") &&
    unread.any(row => {
      row
      is {
        "public": {
          "by": String(author),
          "status": "leads",
          "measurement": {
            "leads_only": [_, ..],
            "selection": "book-terms.v1",
            ..
          },
          ..
        },
        ..
      } &&
      author == s.name
    }) {
    return Some("read")
  }
  let mut broadcast = None
  for row in unread {
    guard row
      is {
        "public": {
          "by": String(by),
          "status": String(status),
          "parent": String(parent),
          ..
        },
        ..
      } else {
      continue
    }
    // A fruitless attempt is recorded without prompting another decision.
    if !publication_has_content(row) {
      continue
    }
    if by == s.name {
      if events.contains("result") &&
        status
        is ("report"
        | "idea"
        | "tool"
        | "replayed"
        | "leads"
        | "searched"
        | "inspected"
        | "reused") {
        return Some("result")
      }
      continue
    }
    if row is { "public": { "measurement": { "reused_from": _, .. }, .. }, .. } {
      continue
    }
    if events.contains("reply") &&
      parent != "" &&
      log.any(x => {
        x is { "public": { "id": String(k), "by": String(author), .. }, .. } &&
        author == s.name &&
        k == parent
      }) {
      return Some("reply")
    }
    // A broad subscription shares the exchange clock. Keep looking for
    // a direct reply or a personal result even when the feed is busy.
    if broadcast is Some(_) || (s.agenda is Some(a) && now < a.listen_at) {
      continue
    }
    if events.contains("question") && status is ("ask" | "idea") {
      broadcast = Some("question")
    } else if events.contains("tool") && status is ("tool" | "report") {
      broadcast = Some("tool")
    } else if events.contains("evidence") &&
      status is ("replayed" | "leads" | "report" | "reused") {
      broadcast = Some("evidence")
    }
  }
  if s.due > 0 && now >= s.due {
    Some("timer")
  } else {
    broadcast
  }
}

///|
/// When subscribed work is quiet, the resident may seek evidence
/// independently. The sealed close, not a poll, supplies the opportunity.
/// A chosen timer, explicit rest or a pending market close takes priority.
fn seek_reason(s : Life, day : String) -> String? {
  guard s.status == "sleeping" &&
    s.due == 0 &&
    s.sought != Some(day) &&
    !s.wake.intent.trim().is_empty() &&
    !s.wake.on.is_empty() &&
    !s.wake.on.contains("close") else {
    return None
  }
  Some("seek")
}

///|
/// The Mayor sees public statements only. Suppress a single self-trigger
/// on identical recent evidence. Outside news and a new close bypass it.
fn town_observer(log : Array[Json]) -> Json {
  let posts : Array[@commons.Bulletin] = []
  for row in log {
    guard row
      is {
        "public": {
          "by": String(resident),
          "status": String(status),
          "topic": String(topic),
          "why": String(text),
          "day": String(day),
          "measurement": measurement,
          ..
        },
        ..
      } else {
      continue
    }
    let evidence = sha(([day, measurement] : Json).stringify())
    posts.push({
      resident,
      action: if status == "replayed" {
        "test"
      } else {
        "post"
      },
      topic,
      peer: "",
      evidence,
      text,
    })
  }
  @commons.observe(posts, research_residents, [])
}

///|
fn quiet_once(s : Life, reason : String, log : Array[Json]) -> String? {
  guard reason is ("timer" | "result") &&
    town_observer(log) is { "holds": Array(holds), .. } else {
    return None
  }
  for h in holds {
    if h is { "resident": String(name), "evidence": String(key), .. } &&
      name == s.name &&
      key != s.held {
      return Some(key)
    }
  }
  None
}

///|
fn begin_wake(s : Life, reason : String, day : String, seen : Int32) -> Life {
  if reason == "resume" {
    return { ..s, status: "working", retry_at: None, }
  }
  let serial = s.serial + 1
  let folder = "wake-" + s.name + "-" + serial.to_string() + "-" + day
  {
    ..s,
    serial,
    folder,
    day,
    seen,
    reason,
    sought: if reason == "seek" {
      Some(day)
    } else {
      s.sought
    },
    status: "working",
    pause_until: None,
    idle_until: None,
    due: if reason is ("exchange" | "explore" | "scout") {
      s.due
    } else {
      0
    },
    failures: 0,
    issue: "",
  }
}

///|
fn sleeping(s : Life, wake : Wake, now : Int32) -> Life {
  {
    ..s,
    wake,
    status: "sleeping",
    failures: 0,
    issue: "",
    due: if wake.after_minutes > 0 {
      now + wake.after_minutes
    } else {
      0
    },
  }
}

///|
/// An unsuccessful lookup is a receipt for its author, not a new source
/// for the other residents. A masked row also keeps its old log position.
fn publication_has_content(row : Json) -> Bool {
  row is { "public": { "status": String(status), .. }, .. } &&
  !(status is ("empty" | "blocked" | "duplicate" | "unavailable")) &&
  !(row
  is {
    "public": { "status": "searched", "measurement": { "tools": [], .. }, .. },
    ..
  })
}
