///|
/// An owner's question outlives a model conversation. The index contains only
/// immutable references. Delivery is acknowledged with the new head, never
/// merely because a different conversation observed a longer public log.
#derive(ToJson, FromJson)
priv struct Delivery {
  anchor : String
  event : String
  offset : Int32
  notice : Json?
}

///|
#derive(ToJson, FromJson)
priv struct Inbox {
  cursor : Int32
  queued : Array[Delivery]
  accepted : Map[String, Bool]
}

///|
fn append_replies(
  state : Threads,
  s : Life,
  log : Array[Json],
  previous : Inbox?,
) -> Inbox {
  let old = previous.unwrap_or({
    cursor: s.seen,
    queued: [],
    accepted: Map([]),
  })
  let queue = old.queued.copy()
  let ids = old.accepted.copy()
  for i in old.cursor.min(log.length())..<log.length() {
    guard log[i]
      is {
        "public": {
          "by": String(by),
          "id": String(id),
          "parent": String(anchor),
          "status": String(status),
          ..
        } as card,
        ..
      } &&
      anchor != "" &&
      by != s.name &&
      !ids.contains(id) &&
      !(status is ("duplicate" | "empty" | "unavailable" | "blocked")) &&
      !(card is { "measurement": { "reused_from": _, .. }, .. }) &&
      state.anchors.get(anchor) is Some(k) &&
      state.heads.get(k) is Some(head) else {
      continue
    }
    let subscribed = if head.watch is Some(on) {
      on.contains("reply")
    } else {
      s.agenda is Some(a) &&
      (
        (a.active == anchor && s.wake.on.contains("reply")) ||
        a.waiting.any(w => w.anchor == anchor && w.wake.on.contains("reply"))
      )
    }
    if subscribed {
      queue.push({ anchor, event: id, offset: i, notice: None, })
      ids[id] = true
    }
  }
  { cursor: log.length(), queued: queue, accepted: ids, }
}

///|
fn delivered(inbox : Inbox?, id : String) -> Inbox? {
  match inbox {
    Some(box) => Some({ ..box, queued: box.queued.filter(x => x.event != id), })
    None => None
  }
}

///|
/// Public withdrawals apply to subsequent reads. Do not change log offsets
/// or previously sealed predictions. The private Book never leaves its owner.
async fn visible_history(
  root : String,
  owner : String,
  rows : Array[Json],
) -> Array[Json] {
  let path = root + "/commons/withdrawals.json"
  if !@fs.exists(path) {
    return rows
  }
  let withdrawn : Array[String] = @json.from_json(read_daily(path))
  public_rows(rows, owner, withdrawn)
}

///|
fn public_rows(
  rows : Array[Json],
  owner : String,
  withdrawn : Array[String],
) -> Array[Json] {
  if withdrawn.is_empty() {
    return rows
  }
  let hidden = Set::from_array(withdrawn)
  rows.map(row => {
    if row is { "public": { "by": String(by), "id": String(id), .. }, .. } &&
      (owner == "" || by != owner) &&
      hidden.contains(id) {
      Json::null()
    } else {
      row
    }
  })
}

///|
async fn collect_inbox(h : Habitat, s : Life, state : Threads) -> Inbox {
  let rows = h.log
  if state.inbox is Some(inbox) &&
    inbox.cursor == rows.length() &&
    inbox.queued.is_empty() &&
    h.updates.is_empty() {
    return inbox
  }
  let log = visible_history(h.root, s.name, rows)
  let next = append_replies(state, s, log, state.inbox)
  for change in h.updates {
    guard change
      is {
        "by": String(who),
        "parent": String(parent),
        "kind": String(kind),
        ..
      } &&
      who == s.name else {
      continue
    }
    // A previously frozen close may predate thread indexing. Return its
    // actual outcome to its author without resuming an unrelated question.
    if state.anchors.get(parent) is Some(link) {
      guard state.heads.get(link) is Some(head) &&
        head.watch.unwrap_or(s.wake.on).any(k => k is ("reply" | "result")) else {
        continue
      }
    } else if !(change
      is {
        "from_close": true,
        "kind": "settlement",
        "feedback": { "marks": [_, ..], .. },
        ..
      }) {
      continue
    }
    let id = "update-" + sha(h.day + "/" + kind + "/" + parent)
    if !next.accepted.contains(id) {
      next.accepted[id] = true
      let note : Json = {
        "id": id,
        "by": who,
        "status": kind,
        "parent": parent,
        "date": h.day,
      }
      if change
        is {
          "feedback": {
            "experiment": String(key),
            "at": String(at),
            "marks": Array(marks),
            ..
          } as data,
          ..
        } &&
        key == parent &&
        at == h.day &&
        kind == "settlement" &&
        note is Object(fields) {
        fields["forward"] = data
        if !marks.is_empty() {
          fields["observed"] = {
            "audit": data,
            "result": sha(data.stringify()),
          }
        }
      }
      next.queued.push({
        anchor: parent,
        event: id,
        offset: -1,
        notice: Some(note),
      })
    }
  }
  let valid = next.queued.filter(x => {
    if x.notice is Some(_) {
      return true
    }
    x.offset < log.length() &&
    log[x.offset]
    is { "public": { "id": String(key), "parent": String(parent), .. }, .. } &&
    key == x.event &&
    parent == x.anchor
  })
  // Preserve order within each stream. A busy public discussion should
  // not bury a matured forecast in an ever-growing queue of peer replies.
  let settlements = valid.filter(x => {
    x.notice is Some({ "status": "settlement", .. })
  })
  let ordered = if settlements.is_empty() {
    valid
  } else {
    [
      ..settlements,
      ..valid.filter(x => !(x.notice is Some({ "status": "settlement", .. }))),
    ]
  }
  let ready = { ..next, queued: ordered, }
  if ToJson::to_json(state.inbox) != ToJson::to_json(ready) {
    daily_dir(thread_home(h.root, s.name))
    resident_write(
      thread_home(h.root, s.name) + "/index.json",
      ToJson::to_json({ ..state, inbox: Some(ready), }).stringify(),
    )
  }
  ready
}

///|
fn focus_delivery(s : Life, log : Array[Json], item : Delivery) -> Life {
  let a = agenda_for(s, log)
  if a.active == item.anchor {
    return s
  }
  for w in a.waiting {
    if w.anchor == item.anchor {
      return swap_interest(s, a, w)
    }
  }
  swap_interest(s, a, {
    anchor: item.anchor,
    wake: { on: ["reply"], after_minutes: 0, intent: "", },
    due: 0,
    read_at: None,
  })
}

///|
async fn book_question(
  root : String,
  who : String,
  head : ResearchHead,
) -> Json {
  guard head.receipt is Some(key) else { return Json::null() }
  let file = root +
    "/studies/books/" +
    who +
    "/raw/imported/thread" +
    key[:20].to_owned() +
    ".md"
  let content = @fs.read_file(file).text()
  let note = @json.parse(content.split("\n").last().unwrap_or("").to_owned())
  guard sha(note.stringify()) == key &&
    note
    is {
      "resident": String(owner),
      "head": { "request": String(request), .. },
      "case": record,
      ..
    } &&
    owner == who &&
    request == head.request else {
    fail("Changed personal question")
  }
  record
}

///|
async fn available_history(
  root : String,
  who : String,
  head : ResearchHead,
  model? : String,
) -> Bool {
  let home = thread_home(root, who)
  let file = home +
    "/.moonsuite/products/moonclaw/conversations/" +
    head.conversation +
    ".json"
  let receipt = home + "/turns/" + head.request + ".json"
  if !@fs.exists(file) || !@fs.exists(receipt) {
    return false
  }
  // An interrupted job may have an uncommitted tail. Only an exact prefix
  // may be resumed. Recover a new conversation from the last Book entry.
  let prior = read_daily(receipt)
  if model is Some(selected) &&
    !(prior is { "model": String(previous), .. } &&
    previous == "moongate/" + selected) {
    return false
  }
  let count = if prior is { "events": Number(n, ..), .. } {
    n.to_int()
  } else {
    -1
  }
  read_daily(file) is { "events": Array(events), .. } &&
  events.length() == count
}

///|
fn question_note(
  s : Life,
  head : ResearchHead,
  choice : Json,
  data : Json,
  prior : Threads,
) -> Json {
  let merge = if choice
    is {
      "thread": { "merge_with": String(id), "merge_reason": String(reason), .. },
      ..
    } &&
    !reason.is_blank() &&
    data is { "parked": Array(others), .. } &&
    others.any(x => x is { "id": String(candidate), .. } && candidate == id) {
    prior.heads
    .values()
    .filter(h => h.question_id == Some(id))
    .take(1)
    .to_array()
    .get(0)
  } else {
    None
  }
  let parent = if data is { "parent_request": String(key), .. } {
    key
  } else {
    ""
  }
  {
    "id": head.question_id.unwrap_or(head.conversation),
    "owner": s.name,
    "visibility": "private",
    "prefix": s.seen,
    "parent": parent,
    "request": head.request,
    "question": head.question,
    "judgment": head.judgment,
    "next": head.next,
    "anchor": head.anchor,
    "date": s.day,
    "inputs": sha(data.stringify()),
    "observation": if data is { "delivery": { "date": _, .. } as marker, .. } {
      marker
    } else {
      Json::null()
    },
    "evidence": if data is { "delivery": { "id": id, .. }, .. } {
      id
    } else if data is { "result": { "id": id, .. }, .. } {
      id
    } else {
      Json::null()
    },
    "merge": if merge is Some(h) &&
      choice is { "thread": { "merge_reason": reason, .. }, .. } {
      (
        {
          "request": h.request,
          "id": h.question_id,
          "reason": reason,
          "judgment": h.judgment,
        } : Json)
    } else {
      Json::null()
    },
    "rival": if choice is { "thread": { "rival": r, .. }, .. } {
      r
    } else {
      Json::null()
    },
    "refute": if choice is { "refute": refute, .. } {
      refute
    } else {
      Json::null()
    },
    "wake": if choice is { "wake": wake, .. } {
      wake
    } else {
      Json::null()
    },
    "stop": if choice is { "thread": { "stop": stop, .. }, .. } {
      stop
    } else if head.next == "close" {
      Json::string(head.judgment)
    } else {
      Json::null()
    },
  }
}

///|
/// Only the unread tail affects scheduling. Keep indices stable for receipts.
fn trigger_view(rows : Array[Json], s : Life, box : Inbox?) -> Array[Json] {
  guard box is Some(mail) && s.seen < rows.length() else { return rows }
  let mut filtered = None
  for i in s.seen..<rows.length() {
    if rows[i] is { "public": { "id": String(key), .. }, .. } &&
      mail.accepted.contains(key) {
      let copy = match filtered {
        Some(values) => values
        None => rows.copy()
      }
      copy[i] = Json::null()
      filtered = Some(copy)
    }
  }
  filtered.unwrap_or(rows)
}
