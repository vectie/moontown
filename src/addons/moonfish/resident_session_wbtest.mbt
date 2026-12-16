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
