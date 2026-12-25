///|
fn sample_thread(
  mode : String,
  id : String,
  previous : String,
  request : String,
  n : Int32,
  base : Int32,
) -> Json {
  {
    "mode": mode,
    "conversation": id,
    "action_id": "wake-" + request,
    "request": request,
    "previous": previous,
    "turns": n,
    "inherited": base,
  }
}

///|
test "fork and return preserve both interests, private judgment and distinct local counts" {
  let choice : Json = {
    "action": "pass",
    "why": "hold",
    "thread": {
      "next": "fork",
      "question": "alternative",
      "judgment": "hypothesis",
    },
  }
  let parent = record_turn(
    no_threads(),
    sample_thread("open", "A", "", "key1", 1, 0),
    choice,
    "initial",
    "today",
  )
  assert_true(pending_inquiry(parent))
  assert_true(
    thread_route(parent, "initial", true)
    is ("fork", Some({ request: "key1", .. })),
  )
  assert_true(
    public_action(choice) == ({ "action": "pass", "why": "hold" } : Json),
  )
  let child = record_turn(
    parent,
    sample_thread("fork", "B", "key1", "key2", 1, 1),
    {
      "thread": {
        "next": "return",
        "question": "counterexample",
        "judgment": "revise",
      },
    },
    "other",
    "today",
  )
  let restored : Threads = @json.from_json(ToJson::to_json(child))
  assert_true(
    thread_route(restored, "other", true)
    is ("resume", Some({ request: "key1", .. })),
  )
  let next = record_turn(
    restored,
    sample_thread("resume", "A", "key1", "key3", 2, 0),
    { "thread": { "next": "wait", "question": "later", "judgment": "waiting" } },
    "measured",
    "today",
  )
  assert_false(pending_inquiry(next))
  assert_true(
    thread_route(next, "other", false)
    is ("resume", Some({ request: "key2", turns: 1, inherited: 1, .. })),
  )
  assert_eq(next.heads["A"].turns, 2)
  assert_eq(parent.heads.length(), 1)
  assert_true(
    (Some(
      record_turn(
        next,
        sample_thread("resume", "A", "key1", "stale", 3, 0),
        choice,
        "x",
        "today",
      ),
    ) catch {
      _ => None
    })
    is None,
  )
  assert_true(
    (Some(
      record_turn(
        no_threads(),
        sample_thread("fork", "X", "key1", "other", 1, 1),
        choice,
        "x",
        "today",
      ),
    ) catch {
      _ => None
    })
    is None,
  )
}

///|
test "raw events, inherited prefixes and incomplete requests never inflate exchanges" {
  let pair : Json = [
    { "desc": { "msg": "UserMessage" } },
    { "desc": { "msg": "AssistantMessageDelta" } },
    { "desc": { "msg": "AssistantMessage" } },
  ]
  guard pair is Array(rows) else { fail("events") }
  let events = rows.copy()
  events.append(rows)
  events.push({ "desc": { "msg": "UserMessage" } })
  assert_eq(local_exchanges(events, 1), 1)
  assert_eq(local_exchanges(events, 0), 2)
}

///|
test "a continuation can remain open without a round counter, or close on its own" {
  let mut s = no_threads()
  let mut prior = ""
  for i in 1..<30 {
    let key = i.to_string()
    let op = if i == 1 { "open" } else { "resume" }
    let next = if i == 29 { "close" } else { "follow" }
    s = record_turn(
      s,
      sample_thread(op, "uuid", prior, key, i, 0),
      { "thread": { "next": next, "question": key, "judgment": "unknown" } },
      "anchor",
      "day",
    )
    prior = key
  }
  assert_eq(s.heads["uuid"].turns, 29)
  assert_true(thread_route(s, "anchor", false) is ("open", None))
  assert_false(pending_inquiry(s))
}

///|
test "revision relates a new judgment to the owner's actual returned observation" {
  let log : Array[Json] = [
    {
      "public": {
        "id": "x",
        "by": "A",
        "status": "replayed",
        "measurement": { "n": 2 },
      },
    },
  ]
  assert_true(thread_result(log, "B", "x") is Null)
  let data : Json = {
    "previous": "prior",
    "result": thread_result(log, "A", "x"),
    "review": Json::null(),
  }
  let thought : Json = {
    "judgment": "new",
    "revision": { "why": "mismatch", "evidence": "x" },
  }
  assert_true(
    thread_revision(data, thought)
    is { "before": "prior", "after": "new", "evidence": "x", .. },
  )
  assert_true(
    thread_revision(data, {
      "judgment": "prior",
      "revision": { "why": "mismatch", "evidence": "x" },
    })
    is Null,
  )
  assert_true(
    thread_revision(data, {
      "judgment": "new",
      "revision": { "why": "mismatch", "evidence": "y" },
    })
    is Null,
  )
}

///|
async test "an exact returned version remains inspectable after leaving the recent list" {
  let root = @fs.tmpdir(prefix="town-search")
  defer @fs.rmdir(root, recursive=true)
  let dir = root + "/commons/wake"
  daily_dir(dir)
  let v = sha("old")
  let input : Json = {
    "library": [],
    "board": [{ "id": "query" }, { "id": "unrelated" }],
    "thread": {
      "result": {
        "id": "query",
        "status": "searched",
        "measurement": { "tools": [{ "entry": "report", "version": v }] },
      },
    },
  }
  let proposal : Json = {
    "parent": "query",
    "version": v,
    "action": "inspect",
    "topic": "q",
    "why": "compare",
    "need": "definition",
    "refute": "no signal",
    "wake": { "on": ["result"], "intent": "read", "after_minutes": 0 },
  }
  assert_true(valid_intent(proposal, input))
  assert_false(
    library_request(
      { "action": "inspect", "parent": "unrelated", "version": v },
      input,
    ),
  )
  assert_false(
    library_request(
      { "action": "inspect", "parent": "query", "version": sha("other") },
      input,
    ),
  )
  assert_false(
    library_request(
      { "action": "test", "parent": "query", "version": v },
      input,
    ),
  )
  let s = {
    ..initial_life("A"),
    folder: "wake",
    status: "blocked",
    issue: "Invalid open proposal A",
    serial: 82,
    failures: 3,
  }
  persist(dir + "/context.json", input.stringify())
  persist(
    dir + "/session-reply.json",
    ({ "text": proposal.stringify() } : Json).stringify(),
  )
  let resumed = resume_decline(root, s)
  assert_eq(resumed.status, "working")
  assert_eq(begin_wake(resumed, "resume", "day", 0).serial, 82)
  persist(dir + "/intent.json", proposal.stringify())
  assert_eq(resume_decline(root, s).status, "blocked")
}

///|
test "a transport failure can hear peer work after its listening time, a failed action cannot" {
  let s = pending_question()
  let a = agenda_for(s, [])
  let blocked = {
    ..s,
    status: "blocked",
    issue: "session-request.json HttpRetryError",
    seen: 0,
    agenda: Some({ ..a, listen_at: 30, explore_at: 120, }),
  }
  let log = [live_post("B", "q", "", "searched")]
  assert_eq(initiative(blocked, log, 29), None)
  assert_eq(initiative(blocked, log, 30), Some("exchange"))
  let transient = "session-request.json MoonGate research HTTP 503 (transient_http)"
  let auth = "session-request.json MoonGate research HTTP 401 (permanent_http)"
  assert_eq(
    initiative({ ..blocked, issue: transient, }, log, 30),
    Some("exchange"),
  )
  assert_eq(initiative({ ..blocked, issue: auth, }, log, 30), None)
  assert_eq(initiative({ ..blocked, seen: 1, }, log, 30), None)
  assert_eq(
    initiative({ ..blocked, issue: "failed implementation", }, log, 30),
    None,
  )
  assert_eq(initiative({ ..blocked, reason: "mayor_pause", }, log, 30), None)
}

///|
async test "legacy interruptions keep the original question, execution and reservation" {
  let root = @fs.tmpdir(prefix="interrupted")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let h = { ..split_fixture(root), roles: {}, }
  let job = begin_wake(initial_life("A"), "explore", "date", 4)
  assert_true(reserve_wake(h, job))
  let s = {
    ..job,
    status: "blocked",
    failures: 3,
    issue: "session-request.json\nopenai.HttpError.HttpError",
  }
  save_life(root, s)
  let dir = root + "/commons/" + job.folder
  daily_dir(dir + "/A")
  let packet : Json = { "action_id": job.folder, "prompt": "Q" }
  persist(dir + "/session-request.json", packet.stringify())
  persist(dir + "/context.json", "{}")
  assert_eq(resume_interrupted(root, s).status, "blocked")
  persist(dir + "/decision.txt", "Q")
  let transient = {
    ..s,
    issue: "session-request.json\nMoonGate research HTTP 502 (transient_http)\n",
  }
  let denied = {
    ..s,
    issue: "session-request.json\nMoonGate research HTTP 401 (permanent_http)",
  }
  assert_eq(resume_interrupted(root, transient).status, "working")
  assert_eq(resume_interrupted(root, denied).status, "blocked")
  let resumed = resume_interrupted(root, s)
  assert_eq(resumed.status, "working")
  assert_eq(resumed.folder, job.folder)
  assert_eq(resumed.seen, 4)
  assert_true(reserve_wake(h, resumed))
  assert_false(charge_decision(h, "other"))
  persist(dir + "/A.json", "{}")
  assert_eq(resume_interrupted(root, s).status, "blocked")
  assert_eq(resume_interrupted(root, transient).status, "blocked")
  let book = { ..s, issue: "FAILED: MoonBook readback failed", }
  persist(dir + "/A/evidence.json", "{}")
  assert_eq(resume_interrupted(root, book).status, "blocked")
  let reply : Json = { "request": sha(packet.stringify()) }
  persist(dir + "/session-reply.json", reply.stringify())
  assert_eq(resume_interrupted(root, book).status, "working")
  persist(dir + "/lifecycle.json", "{}")
  assert_eq(resume_interrupted(root, book).status, "blocked")
}

///|
async test "an implementation PASS is not a measurement or a reason to repeat a session" {
  let root = @fs.tmpdir(prefix="town-pass")
  defer @fs.rmdir(root, recursive=true)
  let job = {
    ..initial_life("A"),
    folder: "wake",
    status: "blocked",
    serial: 30,
    failures: 3,
  }
  let dir = root + "/commons/wake"
  daily_dir(dir + "/implement-spec")
  persist(dir + "/session-reply.json", "{}")
  persist(dir + "/route.json", "{\"model\":\"test\"}")
  let saved : Json = {
    "model": "test",
    "run": "run-oneoff-test",
    "prompt": sha("spec"),
    "text": "PASS",
  }
  persist(dir + "/implement-spec/answer.json", saved.stringify())
  assert_eq(resume_decline(root, job).status, "blocked")
  persist(dir + "/implement-spec/response.sha", sha(saved.stringify()))
  let resumed = resume_decline(root, job)
  assert_eq(resumed.status, "working")
  assert_eq(begin_wake(resumed, "resume", "today", 7).serial, 30)
  let refusal = research_reply(dir, "implement-spec", "spec") catch {
    ImplementationDeclined(_) => Json::null()
    err => raise err
  }
  assert_true(refusal is Null)
  let intent : Json = { "action": "code", "thread": { "next": "follow" } }
  assert_eq(unexecuted(dir, intent, "PASS"), intent)
  assert_true(read_daily(dir + "/declined.json") is { "status": "not_run", .. })
  assert_eq(resume_decline(root, job).status, "blocked")
}

///|
async test "failed code attempts preserve a valid author reply but incomplete runs never count" {
  let root = @fs.tmpdir(prefix="two-failures")
  defer @fs.rmdir(root, recursive=true)
  let dir = root + "/commons/job"
  let job = {
    ..initial_life("B"),
    status: "blocked",
    folder: "job",
    serial: 9,
    failures: 3,
  }
  let work = dir + "/implement-plan"
  daily_dir(dir)
  persist(dir + "/session-reply.json", "{}")
  persist(dir + "/intent.json", "{}")
  for suffix in ["", "-retry"] {
    let base = work + suffix
    let folder = base + "/store/.moonsuite/products/moonclaw/jobs/index"
    daily_dir(folder)
    persist(
      base + "/packet.json",
      ({ "packet_id": "p" + suffix } : Json).stringify(),
    )
    assert_false(terminal_code_failure(work))
    assert_eq(resume_decline(root, job).status, "blocked")
    persist(
      folder + "/runs.json",
      (
        { "runs": [{ "status": "Failed", "id": "run-oneoff-p" + suffix }] } :
        Json).stringify(),
    )
  }
  assert_true(terminal_code_failure(work))
  assert_eq(resume_decline(root, job).status, "working")
  persist(work + "/answer.json", "{}")
  assert_false(terminal_code_failure(work))
}

///|
async test "public group notices reuse the decision without exporting private thread data" {
  let root = @fs.tmpdir(prefix="circle-public")
  defer @fs.rmdir(root, recursive=true)
  assert_true(circle_context(root, "B") is Null)
  daily_dir(root + "/circles")
  persist(
    root + "/circles/pool.json",
    "{\"participants\":[\"B\"],\"credits\":2}",
  )
  assert_true(circle_context(root, "C") is Null)
  let context : Json = { "thread": { "circles": circle_context(root, "B") } }
  let event : Json = { "public": { "by": "B", "id": "abc" } }
  let answer : Json = {
    "thread": {
      "judgment": "PRIVATE",
      "circle": {
        "share": true,
        "action": "form",
        "group": "test",
        "text": "public",
        "extra": "PRIVATE",
      },
    },
  }
  offer_circle(root, "B", context, answer, Json::null())
  assert_false(@fs.exists(root + "/circles/outbox"))
  offer_circle(root, "B", context, answer, event)
  offer_circle(root, "B", context, answer, event)
  let item = read_daily(root + "/circles/outbox/B-" + sha("abc") + ".json")
  assert_true(
    item is { "action": "form", "text": "public", "evidence": "abc", .. },
  )
  assert_false(item.stringify().contains("PRIVATE"))
  assert_false(public_action(answer).stringify().contains("circle"))
  let permit = root + "/circles/pool.json"
  let board : Json = {
    "grant": sha(read_daily(permit).stringify()),
    "withdrawals": sha("[]"),
    "public": { "latest": ["owned"] },
  }
  persist(root + "/circles/board.json", board.stringify())
  assert_true(
    circle_context(root, "B") is { "public": { "latest": ["owned"], .. }, .. },
  )
  daily_dir(root + "/commons")
  persist(root + "/commons/withdrawals.json", "[\"owned\"]")
  assert_true(circle_context(root, "B") is { "public": Null, .. })
  @fs.remove(permit)
  persist(permit, "{\"participants\":[\"A\",\"B\"],\"credits\":3}")
  let changed : Json = { "public": { "by": "B", "id": "later" } }
  offer_circle(root, "B", context, answer, changed)
  assert_false(@fs.exists(root + "/circles/outbox/B-" + sha("later") + ".json"))
}

///|
test "a visible immutable report may outlive the recent catalog without authorizing any forecast" {
  let version = sha("public")
  let report : Json = {
    "status": "report",
    "id": "shown",
    "measurement": { "version": version },
  }
  let shared : Json = { "library": [], "board": [report] }
  let read : Json = { "action": "inspect", "version": version }
  assert_true(library_request(read, shared))
  assert_true(library_request({ "action": "use", "version": version }, shared))
  assert_false(
    library_request({ "action": "test", "version": version }, shared),
  )
  assert_false(
    library_request({ "action": "use", "version": sha("not-shown") }, shared),
  )
  assert_false(
    library_request(read, { "library": [], "board": [], "private": report }),
  )
  assert_false(
    library_request(read, { "library": [], "board": [Json::null()] }),
  )
}

///|
async test "a detached native turn appears once even before the Town index commits it" {
  let root = @fs.tmpdir(prefix="detached")
  defer @fs.rmdir(root, recursive=true)
  let job = "wake-A-7-2026-12-16"
  let home = thread_home(root, "A")
  let work = root + "/commons/" + job
  let native = home + "/.moonsuite/products/moonclaw/conversations/"
  let id = "11111111-1234-4000-8111-123456789012"
  let request : Json = {
    "mode": "open",
    "action_id": job,
    "prompt": "question",
  }
  let hash = sha(request.stringify())
  let reply : Json = {
    "action_id": job,
    "conversation": id,
    "request": hash,
    "text": "answer",
    "turns": 1,
    "inherited": 0,
    "events": 2,
  }
  for path in [work, home + "/turns", native] {
    daily_dir(path)
  }
  persist(work + "/session-request.json", request.stringify())
  persist(home + "/turns/" + hash + ".json", reply.stringify())
  assert_true(detached_replies(root, "A", no_threads()).is_empty())
  let history : Json = {
    "id": id,
    "events": [
      { "desc": { "msg": "UserMessage" } },
      { "desc": { "msg": "AssistantMessage" } },
    ],
  }
  persist(native + id + ".json", history.stringify())
  assert_true(
    session_status(root)
    is {
      "count": 0,
      "turns": 0,
      "native_sessions": 1,
      "native_exchanges": 1,
      "not_indexed": 1,
      ..
    },
  )
  let state = record_turn(
    no_threads(),
    sample_thread("open", id, "", hash, 1, 0),
    { "action": "pass" },
    "",
    "",
  )
  persist(home + "/index.json", ToJson::to_json(state).stringify())
  assert_true(
    session_status(root)
    is {
      "count": 1,
      "turns": 1,
      "native_sessions": 1,
      "native_exchanges": 1,
      "not_indexed": 0,
      ..
    },
  )
}

///|
test "a report receipt can name its own version when the board has only a title" {
  let version = sha("report")
  let shared : Json = {
    "board": [{ "id": "report" }],
    "library": [],
    "thread": {
      "result": {
        "id": "report",
        "status": "report",
        "measurement": { "version": version },
      },
    },
  }
  assert_true(
    library_request(
      { "action": "inspect", "parent": "report", "version": version },
      shared,
    ),
  )
  assert_false(
    library_request(
      { "action": "inspect", "parent": "other", "version": version },
      shared,
    ),
  )
  assert_false(
    library_request(
      { "action": "test", "parent": "report", "version": version },
      shared,
    ),
  )
}

///|
async test "resume the exact completed amendment once, without revisiting a finished study" {
  let root = @fs.tmpdir(prefix="town-amend")
  defer @fs.rmdir(root, recursive=true)
  let dir = root + "/commons/job"
  let blocked = {
    ..initial_life("A"),
    status: "blocked",
    folder: "job",
    issue: "No bounded model response",
    failures: 3,
    serial: 7,
  }
  let base = dir + "/amend-p"
  let index = base + "/store/.moonsuite/products/moonclaw/jobs/index"
  let output = base +
    "/workspace/.moonsuite/products/moonclaw/jobs/run-oneoff-p"
  daily_dir(index)
  daily_dir(output)
  persist(dir + "/session-reply.json", "{}")
  persist(base + "/packet.json", ({ "packet_id": "p" } : Json).stringify())
  persist(
    index + "/runs.json",
    ({ "runs": [{ "id": "run-oneoff-p", "status": "Succeeded" }] } : Json).stringify(),
  )
  assert_eq(resume_decline(root, blocked).status, "blocked")
  persist(output + "/report.md", "{}")
  let resumed = resume_decline(root, blocked)
  assert_eq(resumed.status, "working")
  assert_eq(resumed.serial, blocked.serial)
  assert_eq(
    resume_decline(root, { ..blocked, issue: "Invalid open proposal", }).status,
    "blocked",
  )
  persist(dir + "/thread.json", "{}")
  assert_eq(resume_decline(root, blocked).status, "blocked")
}

///|
async test "preserve a dispatched coding prompt across contract changes for its sealed plan only" {
  let dir = @fs.tmpdir(prefix="town-prompt")
  defer @fs.rmdir(dir, recursive=true)
  let plan : Json = { "action": "code", "implementation": "original" }
  let old = "previous contract"
  let path = dir + "/implement-" + sha(old)
  daily_dir(path)
  persist(path + "/question.txt", old)
  persist(dir + "/intent.json", plan.stringify())
  assert_eq(implementation_prompt(dir, plan, []), Some(old))
  let other : Json = { "action": "code", "implementation": "different" }
  assert_eq(implementation_prompt(dir, other, []), coding_prompt(other))
}

///|
async test "a late outcome recovers the exact publication from its owner even when its thread moved on" {
  let root = @fs.tmpdir(prefix="old-experiment")
  defer @fs.rmdir(root, recursive=true)
  let state = record_turn(
    no_threads(),
    sample_thread("open", "one", "", "earlier", 1, 0),
    {
      "thread": {
        "question": "original question",
        "judgment": "hypothesis one",
        "next": "wait",
      },
    },
    "early",
    "",
  )
  let advanced = record_turn(
    state,
    sample_thread("resume", "one", "earlier", "later", 2, 0),
    {
      "thread": {
        "question": "different question",
        "judgment": "hypothesis two",
        "next": "wait",
      },
    },
    "new",
    "",
  )
  assert_eq(advanced.heads[advanced.anchors["early"]].anchor, "new")
  let old = state.heads["one"]
  let note : Json = {
    "resident": "A",
    "folder": "wake-A-1",
    "published": { "id": "early" },
    "head": ToJson::to_json(old),
    "case": { "id": "one", "question": old.question },
  }
  let ledger = root + "/commons/wake-A-1"
  daily_dir(ledger)
  persist(ledger + "/thread.json", note.stringify())
  let book = root + "/studies/books/A/raw/imported"
  daily_dir(book)
  let proof = sha(note.stringify())
  resident_write(
    book + "/thread" + proof[:20].to_owned() + ".md",
    "# receipt\n" + note.stringify(),
  )
  let log : Array[Json] = [
    {
      "by": "A",
      "folder": "wake-A-1/A",
      "public": { "id": "early", "status": "replayed" },
    },
  ]
  guard experiment_head(root, "A", "early", log) is Some(head) else {
    fail("missing original")
  }
  assert_eq(head.request, "earlier")
  assert_true(
    book_question(root, "A", head) is { "question": "original question", .. },
  )
  assert_true(experiment_head(root, "B", "early", log) is None)
  assert_true(experiment_head(root, "A", "new", log) is None)
}
