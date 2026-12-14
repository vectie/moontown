///|
async fn make_circle() -> (String, String, Array[Keeper]) {
  let (root, catalog, grants) = pair()
  guard @moonbook.load_catalog_file(catalog) is Some(entries) else {
    fail("catalog")
  }
  for id in ["hall", "hidden"] {
    let workspace_root = root + "-" + id
    @fs.mkdir(workspace_root + "/raw", recursive=true)
    @fs.mkdir(workspace_root + "/wiki")
    write(workspace_root + "/wiki/index.md", "Index")
    write(workspace_root + "/raw/notes.md", id + " signal")
    entries.push(
      @moonbook.BookCatalogEntry::new(id~, name=id, purpose=id, workspace_root~),
    )
  }
  @moonbook.save_catalog_file(catalog, entries)
  enable(root, catalog, [], 10)
  for id in ["cafe", "lab", "hall"] {
    membership(root, catalog, ["join", id, "raw/notes.md"])
  }
  (root, catalog, grants)
}

///|
async test "enrollment discovers independent partners and never imports private notes or unlisted Books" {
  let (root, catalog, grants) = make_circle()
  let state = load(root)
  let current = board(state, catalog)
  assert_eq(current.pages.length(), 3)
  assert_eq(current.unavailable.length(), 0)
  schedule_circle(root, state, current.pages)
  assert_eq(state.work.length(), 3)
  for work in state.work {
    let file = root + "/" + work.key + "/packet.json"
    let packet = @fs.read_file(file).text()
    assert_false(packet.contains("hidden"))
    assert_false(packet.contains("DO_NOT_SHARE"))
    let pages = frozen_pages(root + "/" + work.key)
    assert_eq(pages.length(), 3)
    assert_eq(pages[0].book_id, work.receiver)
  }
  let restored = load(root)
  write(grants[0].workspace_root + "/wiki/index.md", "model hypothesis")
  assert_eq(
    circle_branches(restored, board(restored, catalog).pages).length(),
    0,
  )
  write(grants[1].workspace_root + "/raw/notes.md", "new offer")
  let updated = board(restored, catalog)
  let branches = circle_branches(restored, updated.pages)
  assert_eq(branches.length(), 1)
  assert_eq(branches[0].receiver, "lab")
  let prior = restored.work[0]
  assert_false(
    current_grants(root + "/" + prior.key, restored, prior, updated.pages),
  )
}

///|
fn sample() -> Finding {
  {
    need: { book_id: "cafe", quote: "cafe initial", },
    offer: { book_id: "lab", quote: "lab initial", },
    tension: { book_id: "hall", quote: "hall signal", },
    question: "Is the old answer wrong?",
    experiment: "A reversible test",
    refutation: "No effect",
  }
}

///|
async test "reject invented, misattributed, same-owner and disconnected evidence" {
  let (root, catalog, _) = make_circle()
  let state = load(root)
  let inquiry = circle_branches(state, board(state, catalog).pages)[0]
  let good = sample()
  ignore(parse_finding(ToJson::to_json(good).stringify(), inquiry))
  for
    invalid in [
      { ..good, need: { book_id: "cafe", quote: "hall signal", }, },
      { ..good, tension: { book_id: "hidden", quote: "hidden signal", }, },
      { ..good, offer: good.need, },
      { ..good, need: good.tension, },
      { ..good, refutation: " ", },
    ] {
    try parse_finding(ToJson::to_json(invalid).stringify(), inquiry) catch {
      _ => ()
    } noraise {
      _ => fail("Ungrounded proposal accepted")
    }
  }
}

///|
async test "independent challenge receives just cited raw pages, shared once across converging initiators" {
  let (root, catalog, _) = make_circle()
  membership(root, catalog, ["join", "hidden", "raw/notes.md"])
  let state = load(root)
  let pages = board(state, catalog).pages
  schedule_circle(root, state, pages)
  let replies : Array[String] = []
  for i in 0..<2 {
    let work = state.work[i]
    let proposal = sample()
    write(
      root + "/" + work.key + "/finding.json",
      ToJson::to_json(proposal).stringify(),
    )
    replies.push(challenge(root, state, work))
  }
  assert_eq(replies[0], replies[1])
  assert_eq(state.work.length(), 5)
  assert_eq(state.work[4].receiver, "hall")
  state.work[0] = {
    ..state.work[0],
    stage: "review",
    response: Some(replies[0]),
  }
  assert_true(
    findings(root, state) is [{ "response": String(k), "parent": Null, .. }] &&
    k == replies[0],
  )
  let dir = root + "/" + replies[0]
  let packet = @fs.read_file(dir + "/packet.json").text()
  assert_false(packet.contains("hidden"))
  assert_false(packet.contains(sample().question))
  assert_eq(frozen_pages(dir).length(), 3)
  assert_eq(frozen_pages(dir)[0].book_id, "hall")
  membership(root, catalog, ["leave", "hidden"])
  let rest = load(root)
  assert_true(
    current_grants(dir, rest, state.work[4], board(rest, catalog).pages),
  )
}

///|
async test "expire or withdraw grants before launch and do not treat copied notes as independent" {
  let (root, catalog, grants) = make_circle()
  let state = load(root)
  schedule_circle(root, state, board(state, catalog).pages)
  membership(root, catalog, ["leave", "lab"])
  membership(root, catalog, ["leave", "hall"])
  ignore(tick(root, catalog))
  assert_true(
    load(root).work.iter().all(w => w.stage == "superseded" && w.attempts == 0),
  )
  write(grants[1].workspace_root + "/raw/notes.md", " cafe initial ")
  membership(root, catalog, [
    "join",
    "lab",
    "raw/notes.md",
    (@env.now() + 60000UL).to_string(),
  ])
  let restored = load(root)
  assert_eq(
    circle_branches(restored, board(restored, catalog).pages).length(),
    0,
  )
  guard restored.circle is Some(deadlines) else { fail("Missing grant") }
  deadlines["lab"] = 1L
  let current = board(restored, catalog)
  assert_eq(current.pages.length(), 1)
  assert_eq(current.unavailable, ["lab"])
}

///|
async test "legacy paired grants never become permission to share with a whole circle" {
  let (root, catalog, grants) = pair()
  enable(root, catalog, grants, 4)
  let fixture : Json = {
    "keepers": grants,
    "last": ["first", "second"],
    "paused": false,
    "limit": 4,
    "work": [
      {
        "key": "idea-old",
        "receiver": "cafe",
        "mode": "local",
        "stage": "review",
        "attempts": 1,
        "pid": 0,
        "receipt": "EV-1",
      },
    ],
  }
  write(root + "/journal.json", fixture.stringify())
  let paired = load(root)
  assert_true(paired.circle is None)
  enable(root, catalog, [], 6)
  let opened = load(root)
  assert_eq(opened.keepers.length(), 0)
  assert_eq(opened.work[0].receipt, "EV-1")
  assert_eq(opened.limit, 7)
  assert_eq(tick(root, catalog).length(), 0)
}

///|
async test "one late arrival can open a new question, an exact copy cannot" {
  let (root, catalog, _) = make_circle()
  let state = load(root)
  schedule_circle(root, state, board(state, catalog).pages)
  write(root + "-hidden/raw/notes.md", "  lab initial  ")
  membership(root, catalog, ["join", "hidden", "raw/notes.md"])
  let larger = load(root)
  assert_eq(circle_branches(larger, board(larger, catalog).pages).length(), 0)
  write(root + "-hidden/raw/notes.md", "new observation")
  let pending = circle_branches(larger, board(larger, catalog).pages)
  assert_eq(pending.length(), 1)
  assert_eq(pending[0].receiver, "hidden")
  assert_eq(pending[0].observations.length(), 4)
  assert_true(
    profile(true, "moongate/test").stringify().contains("system_prompt"),
  )
  assert_false(
    profile(false, "moongate/test").stringify().contains("system_prompt"),
  )
  try
    parse_finding(
      "A plausible story with no machine-readable quotes",
      pending[0],
    )
  catch {
    _ => ()
  } noraise {
    _ => fail("Prose cannot create a Book event")
  }
}

///|
async test "only fresh evidence with spare budget opens one independent comparison without the recurrent source" {
  let (root, catalog, grants) = make_circle()
  membership(root, catalog, ["join", "hidden", "raw/notes.md"])
  let state = load(root)
  schedule_circle(root, state, board(state, catalog).pages)
  assert_eq(state.work.length(), 4)
  let first = sample()
  let other : Citation = { book_id: "hidden", quote: "hidden signal", }
  let findings = [
    first,
    { ..first, tension: other, },
    { ..first, need: first.tension, tension: other, },
    { ..first, need: other, tension: first.tension, },
  ]
  for i, item in state.work {
    write(
      root + "/" + item.key + "/finding.json",
      ToJson::to_json(findings[i]).stringify(),
    )
    state.work[i] = { ..item, stage: "review", }
  }
  assert_eq(common_source(root, state), Some("lab"))
  schedule_circle(root, state, board(state, catalog).pages)
  assert_eq(state.work.length(), 4)
  save(root, state)
  let scarce = { ..load(root), limit: 6, }
  write(grants[0].workspace_root + "/raw/notes.md", "a new question")
  let pages = board(state, catalog).pages
  schedule_circle(root, scarce, pages)
  assert_eq(scarce.work.length(), 5)
  schedule_circle(root, state, pages)
  assert_eq(state.work.length(), 6)
  assert_eq(state.work[5].mode, "contrast")
  assert_eq(state.work[5].parent, Some(state.work[4].key))
  let inputs = frozen_pages(root + "/" + state.work[5].key)
  assert_eq(inputs.length(), 3)
  assert_eq(inputs[0].book_id, "cafe")
  assert_false(inputs.iter().any(o => o.book_id == "lab"))
  schedule_circle(root, state, pages)
  assert_eq(state.work.length(), 6)
}
