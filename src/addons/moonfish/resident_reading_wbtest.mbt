///|
test "literature stays on its owner's clock across restart, holidays and a new close" {
  let pending : Wake = {
    on: ["close", "reply"],
    after_minutes: 0,
    intent: "waiting",
  }
  let s = sleeping(
    begin_wake(initial_life("A"), "arrival", "fri", 0),
    pending,
    5,
  )
  let old = ToJson::to_json(s)
  guard old is Object(fields) else { fail("state") }
  fields.remove("read_at")
  let migrated : Life = @json.from_json(old)
  assert_eq(browse_reason(migrated, 10), Some("browse"))
  let job = begin_wake(migrated, "browse", "fri", 1)
  assert_eq(browse_reason(job, 10), None)
  let done = schedule_reading(
    sleeping(job, pending, 11),
    { "wake": { "read_minutes": 90 } },
    11,
  )
  let restart : Life = @json.from_json(ToJson::to_json(done))
  assert_eq(browse_reason(restart, 100), None)
  assert_eq(browse_reason(restart, 101), Some("browse"))
  assert_eq(wake_reason(restart, [], "fri", 101), None)
  assert_eq(wake_reason(restart, [], "mon", 101), Some("close"))
  let off = schedule_reading(restart, { "wake": { "read_minutes": 0 } }, 250)
  assert_eq(browse_reason(off, 9999), None)
  assert_eq(browse_reason({ ..s, due: 30, }, 12), None)
  assert_eq(browse_reason({ ..s, wake: { ..pending, on: [], }, }, 12), None)
  assert_eq(schedule_reading(job, {}, 5).read_at, Some(365))
}

///|
test "a resident can follow a screened abstract through a busy board and cannot invent the source" {
  let leads = wiki_leads(
    {
      "schema": "moonfind.watch.v1",
      "query": "new evidence",
      "records": [
        {
          "title": "Article",
          "published": "2025-09-20",
          "source": "arxiv",
          "url": "https://arxiv.org/abs/example",
          "summary": "Abstract only",
          "access": "free-paper",
          "revision": "2026-01-01",
        },
        {
          "title": "Index",
          "published": "2026-01-02",
          "source": "news",
          "url": "https://example.org",
          "summary": "Unscreened",
        },
      ],
    },
    "new evidence",
  )
  assert_true(
    leads[0] is { "abstract": "Abstract only", "revision": "2026-01-01", .. },
  )
  assert_false(leads[1] is { "abstract": _, .. })
  let hit : Json = {
    "by": "A",
    "public": {
      "id": "x",
      "by": "A",
      "status": "leads",
      "topic": "Q",
      "parent": "",
      "measurement": {
        "mode": "wiki",
        "query": "new evidence",
        "selection": "book-terms.v1",
        "searched": "sat",
        "leads_only": leads,
      },
    },
  }
  guard hit is { "public": card, .. } else { fail("missing card") }
  let listing = reading_index(card).stringify()
  assert_true(listing.contains("https://arxiv.org/abs/example"))
  assert_false(listing.contains("Abstract only"))
  assert_true(hit.stringify().contains("Abstract only"))
  assert_eq(wiki_date(hit, "fri"), "sat")
  assert_eq(wiki_date({}, "fri"), "fri")
  let rows = [live_post("C", "z", "", "report"), hit]
  for j in 0..<14 {
    rows.push(live_post("B", j.to_string(), "", "ask"))
  }
  let s = sleeping(
    begin_wake(initial_life("A"), "browse", "fri", 0),
    { on: ["evidence", "result"], after_minutes: 0, intent: "check", },
    0,
  )
  assert_eq(wake_reason(s, rows, "fri", 10), Some("read"))
  let reading = begin_wake(s, "read", "fri", rows.length())
  let context = reading_context(reading, rows, { "reason": "read" }, "sat")
  let plan : Json = {
    "action": "idea",
    "lead": 1,
    "parent": "x",
    "topic": "T",
    "why": "W",
    "refute": "R",
    "need": "N",
    "variable": "V",
    "definition": "D",
    "boundary": "B",
    "wake": {
      "on": ["reply"],
      "intent": "read",
      "after_minutes": 0,
      "read_minutes": 30,
    },
  }
  assert_true(valid_intent(plan, context))
  assert_true(
    paper_idea(plan, rows)
    is Some(
      {
        "read": "abstract",
        "source": { "url": "https://arxiv.org/abs/example", .. },
        ..
      },
    ),
  )
  assert_eq(wake_reason(sleeping(reading, s.wake, 10), rows, "fri", 11), None)
  guard plan is Object(args) else { fail("plan") }
  args["lead"] = 2
  assert_true(paper_idea(plan, rows) is Some({ "read": "title", .. }))
  args["lead"] = 3
  assert_false(valid_intent(plan, context))
  args["lead"] = 1
  args["parent"] = "z"
  assert_false(valid_intent(plan, context))
}

///|
async test "a saved reading decision can finish without the quote feed or a new close" {
  let root = @fs.tmpdir(prefix="town-reading")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let h : Habitat = {
    root,
    log: [],
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    limit: 1,
    close_team: [],
    roles: {},
    updates: [],
    day: "",
  }
  let s = sleeping(
    begin_wake(initial_life("A"), "arrival", "fri", 0),
    { on: ["close"], after_minutes: 0, intent: "study", },
    1,
  )
  let dir = root + "/commons/" + begin_wake(s, "browse", "fri", 0).folder
  daily_dir(dir)
  let choice : Json = {
    "action": "pass",
    "why": "cannot verify",
    "wake": {
      "on": ["close"],
      "intent": "another idea",
      "after_minutes": 0,
      "read_minutes": 60,
    },
  }
  persist(dir + "/A.json", choice.stringify())
  let before = minute_now()
  let done = live_tick(h, 0, s)
  assert_true(done.read_at is Some(at) && at >= before + 60)
  assert_eq(done.day, "fri")
  assert_eq(done.reason, "browse")
  assert_true(
    read_daily(dir + "/context.json")
    is { "last_close": "fri", "wake": { "reason": "browse", .. }, .. },
  )
  let idle = live_tick(h, 0, read_life(root, "A"))
  assert_eq(ToJson::to_json(idle), ToJson::to_json(done))
  assert_true(h.log.is_empty())
  let timer = { ..done, due: 1, }
  assert_eq(ToJson::to_json(live_tick(h, 0, timer)), ToJson::to_json(timer))
  assert_true(
    read_daily(root + "/commons/live/budget-" + decision_day(root) + ".json")
    is [_],
  )
}

///|
async test "an overnight search must not be returned as a new hit at the same day's close" {
  let rows : Array[Json] = [
    {
      "by": "A",
      "day": "2026-12-15",
      "folder": "absent",
      "public": {
        "by": "A",
        "status": "leads",
        "id": "x",
        "measurement": { "query": "field", "searched": "2026-12-16" },
      },
    },
  ]
  assert_eq(desk_watches(rows).length(), 1)
  assert_true(desk_refresh("absent", "2026-12-16", rows).is_empty())
}

///|
async test "research-only catch-up never fetches or imports a late external watch" {
  let root = @fs.tmpdir(prefix="published-watch")
  defer @fs.rmdir(root, recursive=true)
  let day = "2026-12-24"
  let rows : Array[Json] = [
    {
      "by": "A",
      "day": "2026-12-21",
      "folder": "item",
      "public": {
        "by": "A",
        "id": "event",
        "status": "leads",
        "measurement": { "query": "market volatility" },
      },
    },
  ]
  daily_dir(root + "/commons/item")
  daily_dir(root + "/commons/live")
  let file = root + "/commons/item/watch-" + day + ".json"
  assert_eq(desk_refresh(root, day, rows, cached_only=true), [])
  assert_false(@fs.exists(file))
  persist(file, "{\"day\":\"2026-12-24\"}")
  let receipt = root + "/commons/live/close-" + day + ".json"
  resident_write(
    receipt,
    ({ "day": day, "observed": false, "research_only": true } : Json).stringify(),
  )
  assert_eq(published_watches(root, day, rows), [])
  resident_write(receipt, ({ "day": day, "observed": true } : Json).stringify())
  assert_eq(published_watches(root, day, rows).length(), 1)
}
