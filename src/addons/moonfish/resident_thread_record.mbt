///|
/// An attributable revision requires a different judgment and a direct
/// reference to an observed result. Self-reports do not earn reward.
fn thread_revision(data : Json, thread : Json) -> Json {
  guard data
    is { "previous": String(old), "result": result, "review": review, .. } &&
    thread
    is {
      "judgment": String(updated),
      "revision": { "evidence": String(citation), "why": String(why), .. },
      ..
    } &&
    ![old, updated, citation, why].any(v => v.trim().is_empty()) &&
    updated.trim() != old.trim() else {
    return Json::null()
  }
  let source = if result
    is {
      "id": String(id),
      "status": "replayed"
      | "report"
      | "reused"
      | "tool",
      "measurement": Object(_),
      ..
    } &&
    id == citation {
    result
  } else if result
    is {
      "id": String(id),
      "status": "inspected",
      "measurement": { "definition": Object(_), "version": String(_), .. },
      ..
    } &&
    id == citation {
    result
  } else if data
    is {
      "delivery": {
        "id": String(id),
        "observed": { "audit": _, "result": _, .. },
        ..
      } as evidence,
      ..
    } &&
    id == citation {
    evidence
  } else if review
    is { "experiment": String(id), "review": { "reviewed": true, .. }, .. } &&
    id == citation {
    review
  } else {
    return Json::null()
  }
  {
    "before": old,
    "after": updated,
    "why": why,
    "evidence": citation,
    "digest": sha(source.stringify()),
    "kind": if source is { "status": "inspected", .. } {
      "definition"
    } else {
      "measurement"
    },
  }
}

///|
fn thread_choice(choice : Json) -> (String, String, String) {
  guard choice
    is {
      "thread": {
        "next": String(next),
        "question": String(q),
        "judgment": String(j),
        ..
      },
      ..
    } &&
    !j.trim().is_empty() else {
    return ("wait", "", "")
  }
  let mode = match next {
    "follow" | "fork" | "new" | "return" if !q.trim().is_empty() => next
    "close" => "close"
    _ => "wait"
  }
  (mode, q, j)
}

///|
fn public_action(choice : Json) -> Json {
  guard choice is Object(fields) && fields.contains("thread") else {
    return choice
  }
  let out = fields.copy()
  out.remove("thread")
  Json::object(out)
}

///|
fn record_turn(
  state : Threads,
  reply : Json,
  choice : Json,
  anchor : String,
  review_day : String,
) -> Threads raise {
  guard reply
    is {
      "mode": String(mode),
      "conversation": String(id),
      "request": String(key),
      "previous": String(prior),
      "action_id": String(folder),
      "turns": n,
      "inherited": b,
      ..
    } else {
    fail("Missing thread identity")
  }
  let turns : Int32 = @json.from_json(n)
  let inherited : Int32 = @json.from_json(b)
  let (next, question, judgment) = thread_choice(choice)
  let mut origin = ""
  if mode == "resume" {
    guard state.heads.get(id) is Some(parent) &&
      parent.request == prior &&
      parent.turns + 1 == turns &&
      inherited == parent.inherited else {
      fail("Broken session chain")
    }
    origin = parent.origin
  } else {
    guard !state.heads.contains(id) && turns == 1 else {
      fail("Reused session identity")
    }
    if mode == "fork" {
      guard state.heads.get(state.active) is Some(parent) &&
        parent.request == prior &&
        parent.inherited + parent.turns == inherited else {
        fail("Missing fork parent")
      }
      origin = parent.conversation
    } else if mode != "open" || prior != "" || inherited != 0 {
      fail("Invalid new thread")
    }
  }
  let question_id = if mode == "resume" {
    state.heads[id].question_id.unwrap_or(id)
  } else {
    id
  }
  let head : ResearchHead = {
    question_id: Some(question_id),
    receipt: None,
    watch: if choice is { "wake": { "on": values, .. }, .. } {
      Some(@json.from_json(values))
    } else {
      None
    },
    conversation: id,
    request: key,
    turns,
    inherited,
    origin,
    question,
    judgment,
    next,
    anchor,
  }
  let heads = state.heads.copy()
  let anchors = state.anchors.copy()
  heads[id] = head
  if anchor != "" {
    anchors[anchor] = id
  }
  {
    active: id,
    last: folder,
    review_day,
    heads,
    anchors,
    inputs_seen: state.inputs_seen,
    inbox: state.inbox,
  }
}

///|
async fn finish_thread(
  root : String,
  i : Int32,
  s : Life,
  public : Json,
  choice : Json,
  published : Json,
  archive_only~ : Bool = false,
) -> Unit {
  let dir = root + "/commons/" + s.folder
  let path = dir + "/session-reply.json"
  if !@fs.exists(path) {
    return
  }
  let before = threads(root, s.name)
  if before.last == s.folder {
    return
  }
  let reply = read_daily(path)
  guard public is { "thread": data, "active": String(active), .. } &&
    reply is { "action_id": String(folder), .. } &&
    folder == s.folder else {
    fail("Missing resident thread")
  }
  let anchor = if published is { "public": { "id": String(id), .. }, .. } {
    id
  } else {
    active
  }
  let day = if data is { "review": { "day": String(d), .. }, .. } {
    d
  } else {
    before.review_day
  }
  let advanced = record_turn(before, reply, choice, anchor, day)
  // Close nominations run outside the conversation worker. Bind later
  // settlements to the very thread that consumed that author's review.
  if data
    is {
      "review": { "experiment": String(experiment), "by": String(author), .. },
      ..
    } &&
    author == s.name &&
    !advanced.anchors.contains(experiment) {
    advanced.anchors[experiment] = advanced.active
  }
  let after = if data is { "input_tip": String(tip), .. } {
    { ..advanced, inputs_seen: Some(tip), }
  } else {
    advanced
  }
  let raw_head = after.heads[after.active]
  let head = if data
    is { "record": { "id": String(stable), .. }, "mode": "open", .. } {
    { ..raw_head, question_id: Some(stable), }
  } else {
    raw_head
  }
  let accepted = if data is { "delivery": { "id": String(delivery), .. }, .. } {
    delivered(after.inbox, delivery)
  } else {
    after.inbox
  }
  let thought = if choice is { "thread": value, .. } {
    value
  } else {
    Json::null()
  }
  let revision = thread_revision(data, thought)
  let action = if choice is { "action": String(a), .. } { a } else { "" }
  let details = question_note(s, head, choice, data, before)
  if archive_only && details is Object(note) {
    // The old process did not persist its cursor. Never borrow today's
    // log offset or pretend the requested inspection was executed.
    note["prefix"] = Json::null()
    note["snapshot"] = Json::string(sha(public.stringify()))
    note["disposition"] = "archived_not_run"
  }
  let note : Json = {
    "head": ToJson::to_json(head),
    "case": details,
    "day": s.day,
    "resident": s.name,
    "folder": s.folder,
    "question_received": if data is { "question": q, .. } {
      q
    } else {
      Json::null()
    },
    "read_result": if data
      is { "result": { "id": id, "status": status, .. }, .. } {
      ({ "id": id, "status": status } : Json)
    } else {
      Json::null()
    },
    "published": if published
      is { "public": { "id": id, "status": status, .. }, .. } {
      ({ "id": id, "status": status } : Json)
    } else {
      Json::null()
    },
    "action": action,
    "execution": if @fs.exists(dir + "/declined.json") {
      read_daily(dir + "/declined.json")
    } else {
      Json::null()
    },
    "revision": revision,
  }
  persist(dir + "/thread.json", note.stringify())
  // Keep personal judgments out of both the public board and tool catalog.
  if head.judgment != "" {
    let memory = dir + "/private"
    daily_dir(memory)
    let proof = sha(note.stringify())
    let id = "thread" + proof[:20].to_owned()
    let page = "# " +
      id +
      "\n\n" +
      s.day +
      " · " +
      s.name +
      "\n\n" +
      head.judgment +
      "\n\n" +
      head.question +
      "\n\n" +
      note.stringify()
    remember_paper(study_book(root, i), memory, id, proof, page)
  }
  offer_circle(root, s.name, public, choice, published) catch {
    error => resident_write(dir + "/circle-error.txt", error.to_string())
  }
  let heads = after.heads.copy()
  heads[after.active] = {
    ..head,
    receipt: if head.judgment != "" {
      Some(sha(note.stringify()))
    } else {
      None
    },
  }
  if archive_only {
    // Preserve the active session, inbox, interests and subscriptions.
    // The owner can pick this question up on their next natural wake.
    heads[after.active] = {
      ..heads[after.active],
      next: "wait",
      watch: Some([]),
    }
    resident_write(
      thread_home(root, s.name) + "/index.json",
      ToJson::to_json({ ..before, heads, }).stringify(),
    )
    return
  }
  let anchors = after.anchors.copy()
  if data
    is {
      "delivery": { "status": "settlement", "parent": String(target), .. },
      "mode": "open",
      ..
    } &&
    target == active {
    // A settlement reopening one experiment must not move its siblings.
    anchors[target] = after.active
  } else if data
    is { "record": { "id": String(stable), .. }, "mode": "open", .. } {
    for anchor, conv in after.anchors {
      if before.heads.get(conv) is Some(old) &&
        old.question_id.unwrap_or(conv) == stable {
        anchors[anchor] = after.active
      }
    }
  }
  if note is { "case": { "merge": { "request": String(merged), .. }, .. }, .. } {
    for anchor, conv in after.anchors {
      if before.heads.get(conv) is Some(h) &&
        h.request == merged &&
        conv != after.active {
        anchors[anchor] = after.active
        heads[conv] = { ..h, next: "close", }
      }
    }
  }
  let completed = { ..after, heads, anchors, inbox: accepted, }
  resident_write(
    thread_home(root, s.name) + "/index.json",
    ToJson::to_json(completed).stringify(),
  )
}
