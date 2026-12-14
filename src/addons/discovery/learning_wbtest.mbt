///|
fn observed(quote : String) -> Reflection {
  {
    interest: "delivery",
    hypothesis: "handoffs are lost",
    question: "Where is the gap?",
    experiment: "Compare two sessions",
    refutation: "No omissions",
    verdict: "first",
    reason: "First observation",
    quote,
  }
}

///|
async fn start_reader() -> (String, String, String, Journal) {
  let (root, catalog, grants) = pair()
  enable(root, catalog, [], 10)
  ignore(learning_command(root, catalog, ["learn", "cafe", "raw/notes.md"]))
  let state = load(root)
  schedule_learning(root, state, experiences(state, catalog))
  (root, catalog, grants[0].workspace_root, load(root))
}

///|
async test "learners see no other Book, cannot share their log, never enter circle matching" {
  let (root, catalog, _, state) = start_reader()
  let job = root + "/" + state.work[0].key
  assert_eq(board(state, catalog).pages.length(), 0)
  let packet = @fs.read_file(job + "/packet.json").text()
  assert_true(packet.contains("cafe initial"))
  assert_false(
    packet.contains("lab initial") || packet.contains("DO_NOT_SHARE"),
  )
  assert_eq(
    @fs.read_file(job + "/workspace/input/fresh.txt").text(),
    "cafe initial",
  )
  try membership(root, catalog, ["join", "cafe", "raw/notes.md"]) catch {
    _ => ()
  } noraise {
    _ => fail("shared local source")
  }
  membership(root, catalog, ["join", "lab", "raw/notes.md"])
  try learning_command(root, catalog, ["learn", "lab", "raw/notes.md"]) catch {
    _ => ()
  } noraise {
    _ => fail("learned from shared source")
  }
  let current = load(root)
  assert_true(findings(root, current) is [])
  assert_true(interests(root, current, experiences(current, catalog)) is [])
}

///|
async test "restore one verified private receipt and use only its tentative interpretation on the next line" {
  let (root, catalog, book, state) = start_reader()
  let prior = { ..state.work[0], stage: "writing", attempts: 1, }
  let dir = root + "/" + prior.key
  let view = observed("cafe initial")
  write(dir + "/reflection.json", ToJson::to_json(view).stringify())
  let result = @moonbook.BookResult::new(
    result_id=prior.key,
    summary=view.summary(),
    requires_review=true,
    notify_town=false,
  )
  write(dir + "/question.json", ToJson::to_json(result).stringify())
  state.work[0] = prior
  save(root, state)
  @fs.mkdir(book + "/events")
  let event = result.to_executable_book_event(
    book_id="cafe",
    evidence_id=Some("receipt"),
  )
  write(
    book + "/events/" + prior.key + ".json",
    ToJson::to_json(event).stringify(),
  )
  ignore(tick(root, catalog))
  assert_eq(tick(root, catalog).length(), 0)
  let restored = load(root)
  assert_true(
    interests(root, restored, experiences(restored, catalog))
    is [{ "evidence_id": "receipt", .. }],
  )
  write(book + "/raw/notes.md", "cafe initial\nCounter sample")
  schedule_learning(root, restored, experiences(restored, catalog))
  let after = load(root)
  assert_eq(after.work.length(), 2)
  assert_eq(after.work[1].parent, Some(prior.key))
  let next = root + "/" + after.work[1].key
  let prompt = @fs.read_file(next + "/packet.json").text()
  assert_true(
    prompt.contains(view.hypothesis) && prompt.contains("Counter sample"),
  )
  assert_true(prompt.contains("cafe initial"))
  assert_false(prompt.contains(view.reason))
  assert_eq(
    @fs.read_file(next + "/workspace/input/fresh.txt").text(),
    "Counter sample",
  )
  write(book + "/raw/notes.md", "replacement")
  assert_false(
    authorized(next, after, after.work[1], [], experiences(after, catalog)),
  )
  assert_true(interests(root, after, experiences(after, catalog)) is [])
  ignore(tick(root, catalog))
  let replaced = load(root)
  assert_eq(replaced.work[1].stage, "superseded")
  schedule_learning(root, replaced, experiences(replaced, catalog))
  assert_eq(replaced.work[2].parent, None)
  assert_false(
    @fs.read_file(root + "/" + replaced.work[2].key + "/packet.json")
    .text()
    .contains(view.hypothesis),
  )
}

///|
async test "expiry, revocation and re-enrolment invalidate earlier private work without enabling it again" {
  let (root, catalog, book, state) = start_reader()
  let work = state.work[0]
  let job = root + "/" + work.key
  write(book + "/raw/notes.md", "cafe initial\nlate note")
  let pages = experiences(state, catalog)
  assert_true(authorized(job, state, work, [], pages))
  schedule_learning(root, state, pages)
  assert_eq(state.work.length(), 1)
  let map = state.learners.unwrap()
  map["cafe"] = { ..map["cafe"], until: 1L, }
  assert_true(experiences(state, catalog).is_empty())
  assert_false(authorized(job, state, work, [], pages))
  ignore(learning_command(root, catalog, ["unlearn", "cafe"]))
  ignore(learning_command(root, catalog, ["learn", "cafe", "raw/notes.md"]))
  let reopened = load(root)
  assert_false(
    authorized(job, reopened, work, [], experiences(reopened, catalog)),
  )
  ignore(tick(root, catalog))
  assert_eq(load(root).work[0].stage, "superseded")
  @moonbook.save_catalog_file(catalog, [])
  assert_true(experiences(reopened, catalog).is_empty())
}

///|
test "judgments require a fresh verbatim observation and a falsifiable next question" {
  let view = observed("a new observation")
  let new = { ..view, verdict: "reject", }
  ignore(parse_reflection(ToJson::to_json(view).stringify(), view.quote, true))
  ignore(parse_reflection(ToJson::to_json(new).stringify(), view.quote, false))
  for
    bad in [
      view,
      { ..new, quote: "earlier opinion", },
      { ..new, refutation: " ", },
      { ..new, verdict: "agree", },
    ] {
    try
      parse_reflection(ToJson::to_json(bad).stringify(), view.quote, false)
    catch {
      _ => ()
    } noraise {
      _ => fail("unfounded judgment")
    }
  }
  assert_eq(continuation("one\r\n", "one\r\ntwo"), Some("two"))
  assert_eq(continuation("one", "one more"), None)
  assert_eq(continuation("one\n", "one\n\n"), Some(""))
}

///|
async test "an open hypothesis keeps its own focus across restart, a rejected one can be replaced, a late receipt cannot rewind it" {
  let (root, _, _, state) = start_reader()
  let learners = state.learners.unwrap()
  let initial = state.work[0]
  let view = observed("cafe initial")
  learners["cafe"] = learners["cafe"].advance(initial, view)
  save(root, state)
  let first = load(root).learners.unwrap()["cafe"]
  let next = { ..initial, key: "later", parent: Some(initial.key), }
  let changed = { ..view, interest: "different topic", verdict: "open", }
  let second = first.advance(next, changed)
  assert_eq(second.head, Some("later"))
  assert_eq(second.focus.unwrap().origin, initial.key)
  assert_eq(second.focus.unwrap().relation, view.interest)
  let reset = second.advance(
    { ..initial, key: "verified-counter", parent: second.head, },
    { ..changed, verdict: "reject", },
  )
  assert_eq(reset.focus.unwrap().origin, "verified-counter")
  assert_eq(reset.focus.unwrap().relation, changed.interest)
  assert_eq(reset.advance(next, view).head, reset.head)
}
