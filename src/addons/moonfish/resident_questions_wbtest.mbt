///|
async test "parked question regains the counterexample once after unrelated work and a restart" {
  let root = @fs.tmpdir(prefix="questions")
  defer @fs.rmdir(root, recursive=true)
  let response : Json = {
    "wake": { "on": ["reply"] },
    "thread": { "next": "wait", "question": "why", "judgment": "first" },
  }
  let first = record_turn(
    no_threads(),
    sample_thread("open", "x", "", "k1", 1, 0),
    response,
    "p",
    "today",
  )
  let busy = record_turn(
    first,
    sample_thread("open", "y", "", "k2", 1, 0),
    {
      "thread": {
        "next": "follow",
        "question": "other",
        "judgment": "separate",
      },
    },
    "q",
    "today",
  )
  let log = [live_post("A", "p", "", "ask"), live_post("A", "q", "", "ask")]
  let s = { ..initial_life("A"), day: "today", status: "sleeping", seen: 2, }
  let h : Habitat = {
    root,
    log,
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    limit: 720,
    close_team: [],
    roles: Json::null(),
    day: "today",
    updates: [],
  }
  let notice = live_post("B", "r", "p", "report")
  log.push(notice)
  let box = collect_inbox(h, s, busy)
  guard box.queued is [item] else { fail("Lost anchor") }
  log.push(notice)
  let restart = threads(root, "A")
  let more = collect_inbox(h, { ..s, seen: 4, }, restart)
  assert_eq(more.queued.length(), 1)
  let focus = focus_delivery(s, log, item)
  let context = thread_route(restart, agenda_for(focus, log).active, false)
  assert_true(
    context is ("resume", Some({ conversation: "x", judgment: "first", .. })),
  )
  assert_eq(restart.heads["y"].judgment, "separate")
  let after = delivered(Some(more), "r")
  log.push(notice)
  assert_true(append_replies(restart, s, log, after).queued.is_empty())
  assert_true(trigger_view(log, s, after)[4] is Null)
  let revisions = {
    ..h,
    updates: [
      { "by": "A", "parent": "p", "kind": "settlement" },
      { "by": "A", "parent": "p", "kind": "wiki" },
    ],
  }
  let received = collect_inbox(revisions, s, { ..restart, inbox: after, })
  guard received.queued is [a, b] else { fail("External update was lost") }
  assert_true(a.notice is Some({ "status": "settlement", .. }))
  assert_true(b.notice is Some({ "status": "wiki", .. }))
  let seen = delivered(delivered(Some(received), a.event), b.event)
  assert_true(
    collect_inbox(revisions, s, { ..restart, inbox: seen, }).queued.is_empty(),
  )
  persist(root + "/commons/withdrawals.json", "[\"r\"]")
  assert_true(collect_inbox(h, s, threads(root, "A")).queued.is_empty())
  assert_true(visible_history(root, "A", log)[2] is Null)
  assert_eq(visible_history(root, "B", log)[2], notice)
}

///|
async test "a lost transcript recovers the Book question without rewriting any forecast" {
  let root = @fs.tmpdir(prefix="questions")
  defer @fs.rmdir(root, recursive=true)
  let action : Json = {
    "refute": "falsifier",
    "thread": { "next": "wait", "question": "unknown", "judgment": "keep" },
  }
  let head = record_turn(
      no_threads(),
      sample_thread("open", "x", "", "k1", 1, 0),
      action,
      "p",
      "today",
    ).heads["x"]
  let s = initial_life("A")
  let record = question_note(
    s,
    head,
    action,
    { "parent_request": "yesterday" },
    no_threads(),
  )
  let note : Json = {
    "case": record,
    "resident": "A",
    "head": ToJson::to_json(head),
  }
  let key = sha(note.stringify())
  let path = root + "/studies/books/A/raw/imported"
  daily_dir(path)
  persist(
    path + "/thread" + key[:20].to_owned() + ".md",
    "title\n" + note.stringify(),
  )
  let archived = { ..head, receipt: Some(key), }
  assert_false(available_history(root, "A", archived))
  assert_true(
    book_question(root, "A", archived)
    is {
      "id": "x",
      "parent": "yesterday",
      "refute": "falsifier",
      "judgment": "keep",
      ..
    },
  )
  assert_eq(sha(note.stringify()), key)
}
