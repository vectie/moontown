///|
test "repair keeps the decision and visible parent without a second evidence upload" {
  let large = "未读原文".repeat(9000)
  let public : Json = {
    "wake": { "reason": "read" },
    "board": [{ "id": "visible", "record": large }],
    "library": [{ "id": "other", "code": large }],
  }
  let proposal : Json = { "parent": "visible", "why": "retain reasoning" }
  let repair = repair_intent_prompt(proposal, public, "original contract")
  assert_true(repair.contains("original contract"))
  assert_true(repair.contains("retain reasoning"))
  assert_true(repair.contains("\"visible_parent\":\"visible\""))
  assert_false(repair.contains("未读原文"))
  let hidden = repair_intent_prompt({ "parent": "unknown" }, public, large)
  assert_true(hidden.contains("\"visible_parent\":\"\""))
  for value in [proposal, Json::null(), { "why": large }] {
    assert_true(
      research_tokens(repair_intent_prompt(value, public, large)) <=
      NEW_INPUT_TARGET,
    )
  }
}

///|
async test "all local reopens an interrupted cloud wake without rewriting it or charging another decision" {
  let root = @fs.tmpdir(prefix="local-wake")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let fixture = split_fixture(root)
  guard fixture.roles is Object(roles) else { fail("fixture") }
  roles["emergence"] = "fixture"
  let day = decision_day(root)
  let old = begin_wake(initial_life("A"), "followup", day, 0)
  let dir = root + "/commons/" + old.folder
  daily_dir(dir)
  let previous : Json = { "emergence": "gpt-old" }
  persist(dir + "/roles.json", previous.stringify())
  let now = cutover_wake(fixture, old, day)
  assert_eq(now.serial, old.serial + 1)
  assert_true(reserve_wake(fixture, now))
  assert_eq(read_daily(dir + "/roles.json"), previous)
  assert_eq(cutover_wake(fixture, now, day).folder, now.folder)
  assert_true(charge_decision(fixture, "close"))
  assert_false(@fs.exists(root + "/commons/live/budget-" + day + ".json"))
}

///|
test "snapshot tools receive only the supplied view and hide full bodies until selected" {
  let pages = Map([])
  let material : Json = {
    "shared": {
      "board": [{ "id": "abc", "topic": "t", "why": "full-text" }],
      "thread": { "question": "q", "inputs": [1] },
    },
    "your_recent_pages": ["private"],
  }
  let view = evidence_material(material, pages)
  assert_false(view.stringify().contains("full-text"))
  assert_false(view.stringify().contains("private"))
  assert_true(pages["board/1"] is { "why": "full-text", .. })
  assert_eq(pages["thread/inputs"], [1])
  assert_eq(pages["book/1"], "private")
  assert_eq(pages.length(), 3)
}

///|
test "large method indexes are deferred without losing the question or full methods" {
  let pages = Map([])
  let methods : Array[Json] = Array::makei(100, i => {
    "id": i,
    "topic": Array::make(100, "变量").join(""),
    "program": "formula",
  })
  let material : Json = {
    "shared": { "published_methods": methods, "thread": { "question": "why?" } },
    "your_recent_pages": [],
  }
  let fixed = 3000
  let view = evidence_material(material, pages, fixed~)
  assert_true(fixed + research_tokens(view.stringify()) <= NEW_INPUT_TARGET)
  assert_true(
    view
    is {
      "shared": {
        "published_methods": { "key": "index/published_methods", .. },
        "thread": { "question": "why?", .. },
        ..
      },
      ..
    },
  )
  guard pages["index/published_methods"] is Array(index) else {
    fail("missing index")
  }
  assert_eq(index.length(), methods.length())
  for i, entry in index {
    guard entry is { "key": String(key), .. } else { fail("missing key") }
    assert_eq(pages[key], methods[i])
  }
}

///|
test "a model call awaiting a tool result is not a finished exchange" {
  let events : Array[Json] = [
    { "desc": { "msg": "UserMessage" } },
    { "desc": { "msg": "AssistantMessage", "tool_calls": [{ "id": "call" }] } },
  ]
  assert_eq(local_exchanges(events, 0), 0)
  events.push({ "desc": { "msg": "PostToolCall" } })
  events.push({ "desc": { "msg": "AssistantMessage", "tool_calls": [] } })
  assert_eq(local_exchanges(events, 0), 1)
}

///|
test "a settlement shows the measured outcome and keeps the review behind the receipt" {
  let forward : Json = { "experiment": "f", "marks": [{ "vs_pool": 0.17 }] }
  let data : Json = {
    "status": "settlement",
    "forward": forward,
    "observed": { "audit": forward },
  }
  let material : Json = {
    "shared": { "thread": { "delivery": data } },
    "your_recent_pages": [],
  }
  let pages = Map([])
  let view = evidence_material(material, pages)
  assert_true(
    view
    is {
      "shared": { "thread": { "delivery": { "forward": f, .. }, .. }, .. },
      ..
    } &&
    f == forward,
  )
  assert_false(view.stringify().contains("audit"))
  assert_eq(pages["thread/delivery"], data)
}

///|
test "a source-shaped research proposal is a specification, never an approved implementation" {
  let plan : Json = {
    "action": "code",
    "moonbit": "draft",
    "parent": "f",
    "metrics": ["x"],
  }
  let intent = author_specification(plan)
  assert_true(
    intent
    is { "implementation": String(t), "parent": "f", "metrics": ["x"], .. } &&
    t.contains("draft"),
  )
  assert_false(intent is { "moonbit": _, .. })
  assert_true(coding_prompt(intent) is Some(_))
  assert_false(valid_intent(intent, { "board": [] }))
  assert_eq(author_specification(intent), intent)
}

///|
test "pre-signal balance and benchmark returns cannot be confused with forward excess" {
  let receipt : Json = {
    "experiment": "f",
    "marks": [
      {
        "balance": [{ "ret5": 5.61 }],
        "gross": -3.13,
        "pool": -2.61,
        "momentum": -2.16,
        "vs_pool": -0.52,
        "vs_momentum": -0.97,
      },
      { "delta": 1.1 },
    ],
  }
  let original = receipt.stringify()
  let view = settlement_preview(receipt)
  assert_true(
    view
    is {
      "experiment": "f",
      "marks": [
        { "gross": -3.13, "vs_pool": -0.52, "vs_momentum": -0.97, .. },
        { "delta": 1.1, .. },
      ],
      ..
    },
  )
  assert_false(view.stringify().contains("ret5"))
  assert_false(view.stringify().contains("-2.16"))
  assert_eq(receipt.stringify(), original)
}

///|
async test "a test with a draft resumes under the same id and requires independent implementation" {
  let root = @fs.tmpdir(prefix="dual-proposal")
  defer @fs.rmdir(root, recursive=true)
  let state = {
    ..pending_question(),
    status: "blocked",
    issue: "Invalid open proposal A",
    failures: 3,
  }
  let dir = root + "/commons/" + state.folder
  daily_dir(dir)
  let inputs : Json = { "board": [{ "id": "original" }], "market": {} }
  let raw : Json = {
    "action": "test",
    "implementation": "compare the groups",
    "program": [["untrusted"]],
    "cross": [],
    "topic": "q",
    "why": "evidence",
    "refute": "condition",
    "need": "input",
    "parent": "original",
    "schedule": { "every": 2, "minimum": 30, "basis": "scheduled" },
    "history": 6,
    "h": 2,
    "wake": { "on": ["result"], "after_minutes": 0, "intent": "review" },
  }
  let proposal = author_specification(raw)
  assert_false(valid_intent(raw, inputs))
  assert_true(valid_intent(proposal, inputs))
  assert_false(proposal is { "program": _, .. })
  assert_false(proposal is { "cross": _, .. })
  assert_true(
    proposal
    is {
      "implementation": "compare the groups",
      "schedule": { "minimum": 30, .. },
      ..
    },
  )
  assert_true(coding_prompt(proposal) is Some(_))
  assert_false(valid_open_proposal(proposal, inputs))
  let bare : Json = { "action": "test", "program": [["draft"]], "cross": [] }
  assert_eq(author_specification(bare), bare)
  persist(dir + "/context.json", inputs.stringify())
  persist(
    dir + "/session-reply.json",
    ({ "text": raw.stringify() } : Json).stringify(),
  )
  let resumed = resume_decline(root, state)
  assert_eq(resumed.status, "working")
  assert_eq(resumed.folder, state.folder)
  persist(dir + "/intent.json", proposal.stringify())
  assert_eq(resume_decline(root, state).status, "blocked")
}
