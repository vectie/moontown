///|
fn test_book_release(version : String, name : String) -> String {
  let release : Json = {
    "schema": "moonbook.competition.v1",
    "book_id": "contest-event-river-ai",
    "version": version,
    "brief": ToJson::to_json({ ..program_test_brief(), name, }),
    "program": ToJson::to_json(program_test_program()),
  }
  release.stringify(indent=2) + "\n"
}

///|
async test "organizer publishes and archives exact competition Book revisions" {
  let root = @fs.realpath(@fs.tmpdir(prefix="competition-book-"))
  defer @fs.rmdir(root, recursive=true)
  let path = root + "/hackathons.json"
  let release = test_book_release("1.0.0", "First brief")
  let first : Json = { "release": release, "expected_sha256": "" }
  let denied = try {
    let _ = apply_hackathon_action(
      "publish-book-revision",
      first,
      20UL,
      path~,
      actor_id=Some("member"),
    )
    false
  } catch {
    _ => true
  }
  assert_true(denied)
  assert_true(!@fs.exists(path))
  let state = apply_hackathon_action(
    "publish-book-revision",
    first,
    20UL,
    path~,
    actor_id=Some("mayor"),
    actor_is_operator=true,
  )
  let receipt = state.book_publications[0]
  assert_eq(receipt.ledger_revision, state.revision)
  assert_eq(
    receipt.sha256,
    @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(release))),
  )
  assert_eq(state.programs[0].state, "open")
  assert_eq(state.challenges[0].name, "First brief")
  let directory = path + ".books/contest-event-river-ai/"
  let archive = directory + "raw/contest-express/releases/"
  assert_eq(@fs.read_file(archive + receipt.sha256 + ".json").text(), release)
  assert_true(@fs.exists(directory + "book.toml"))
  let duplicate = apply_hackathon_action(
    "publish-book-revision",
    first,
    30UL,
    path~,
    actor_id=Some("mayor"),
    actor_is_operator=true,
  )
  assert_eq(duplicate.revision, state.revision)
  let next_release = test_book_release("1.1.0", "Updated brief")
  let stale : Json = { "release": next_release, "expected_sha256": "" }
  let reused : Json = {
    "release": test_book_release("1.0.0", "Different bytes"),
    "expected_sha256": receipt.sha256,
  }
  for payload in [stale, reused] {
    let blocked = try {
      let _ = apply_hackathon_action(
        "publish-book-revision",
        payload,
        40UL,
        path~,
        actor_id=Some("mayor"),
        actor_is_operator=true,
      )
      false
    } catch {
      _ => true
    }
    assert_true(blocked)
  }
  let payload : Json = {
    "release": next_release,
    "expected_sha256": receipt.sha256,
  }
  let _ = apply_hackathon_action(
    "publish-book-revision",
    payload,
    40UL,
    path~,
    actor_id=Some("mayor"),
    actor_is_operator=true,
  )
  let blocked = try {
    let _ = apply_hackathon_action(
      "save-program",
      { "brief": program_test_brief(), "program": program_test_program() },
      50UL,
      path~,
      actor_id=Some("mayor"),
      actor_is_operator=true,
    )
    false
  } catch {
    _ => true
  }
  assert_true(blocked)
  let reloaded = load_hackathons(path~)
  assert_eq(reloaded.book_publications.length(), 2)
  assert_eq(reloaded.challenges[0].name, "Updated brief")
  assert_eq(
    @fs.read_file(archive + reloaded.book_publications[1].sha256 + ".json").text(),
    next_release,
  )
  assert_eq(@fs.read_file(archive + receipt.sha256 + ".json").text(), release)
}
