///|
async fn pair() -> (String, String, Array[Keeper]) {
  let root = @fs.realpath(@fs.tmpdir(prefix="town-inquiry-"))
  let catalog = root + "/books.json"
  let books = []
  let grants = []
  for id in ["cafe", "lab"] {
    let workspace_root = root + "/" + id
    @fs.mkdir(workspace_root + "/raw", recursive=true)
    @fs.mkdir(workspace_root + "/wiki")
    write(workspace_root + "/wiki/index.md", "Index")
    write(workspace_root + "/raw/notes.md", id + " initial")
    write(workspace_root + "/raw/private.md", "DO_NOT_SHARE")
    books.push(
      @moonbook.BookCatalogEntry::new(id~, name=id, purpose=id, workspace_root~),
    )
    grants.push(Keeper::{
      book_id: id,
      workspace_root,
      source: "raw/notes.md",
      share_with: if id == "cafe" {
        "lab"
      } else {
        "cafe"
      },
    })
  }
  @moonbook.save_catalog_file(catalog, books)
  (root + "/discovery", catalog, grants)
}

///|
async test "baseline, empty changes and duplicate evidence never create a peer consensus" {
  let (root, catalog, keepers) = pair()
  enable(root, catalog, keepers, 4)
  assert_eq(tick(root, catalog).length(), 0)
  let state = load(root)
  let before = observe(keepers, catalog)
  assert_eq(branches(state.last, before).length(), 0)
  assert_eq(
    branches(state.last, [
      { ..before[0], text: "", sha256: digest(""), },
      before[1],
    ]).length(),
    0,
  )
  let copy = { ..before[1], text: before[0].text, sha256: before[0].sha256, }
  let signals = branches(state.last, [before[0], copy])
  assert_eq(signals.length(), 1)
  assert_eq(signals[0].observations.length(), 1)
  assert_eq(signals[0].receiver, "lab")
}

///|
async test "an unchanged peer can discover a connection without reading any proposal or unrelated raw file" {
  let (root, catalog, keepers) = pair()
  enable(root, catalog, keepers, 8)
  let state = load(root)
  let source = keepers[0].workspace_root + "/raw/notes.md"
  write(source, "new observation")
  let first = observe(keepers, catalog)
  schedule(root, state, first)
  assert_eq(state.work.length(), 2)
  assert_eq(state.work[0].receiver, "cafe")
  assert_eq(state.work[1].receiver, "lab")
  let own_packet = @fs.read_file(
    root + "/" + state.work[0].key + "/packet.json",
  ).text()
  let peer = @fs.read_file(root + "/" + state.work[1].key + "/packet.json").text()
  assert_false(own_packet.contains("lab initial"))
  assert_true(peer.contains("lab initial") && peer.contains("new observation"))
  assert_false((own_packet + peer).contains("DO_NOT_SHARE"))
  write(keepers[1].workspace_root + "/wiki/index.md", "a generated proposal")
  let reloaded = load(root)
  schedule(root, reloaded, observe(keepers, catalog))
  assert_eq(reloaded.work.length(), 2)
  write(source, "contradiction")
  schedule(root, reloaded, observe(keepers, catalog))
  assert_eq(reloaded.work.length(), 4)
  write(source, "new observation")
  schedule(root, reloaded, observe(keepers, catalog))
  assert_eq(reloaded.work.length(), 4)
  assert_eq(
    @fs.read_file(root + "/" + state.work[0].key + "/packet.json").text(),
    own_packet,
  )
}

///|
async test "recheck both grants, canonical raw paths and catalog roots before dispatch" {
  let (root, catalog, keepers) = pair()
  for
    wrong in [
      { ..keepers[0], source: "wiki/index.md", },
      { ..keepers[0], source: "raw/../wiki/index.md", },
      { ..keepers[0], share_with: "other", },
      { ..keepers[0], workspace_root: keepers[1].workspace_root, },
    ] {
    try observe([wrong, keepers[1]], catalog) catch {
      _ => ()
    } noraise {
      _ => fail("unexpected read grant")
    }
  }
  enable(root, catalog, keepers, 2)
  @fs.remove(keepers[1].workspace_root + "/raw/notes.md")
  @fs.symlink(
    target=keepers[0].workspace_root + "/raw/private.md",
    keepers[1].workspace_root + "/raw/notes.md",
    force_symlink=true,
  )
  try tick(root, catalog) catch {
    _ => ()
  } noraise {
    _ => fail("accepted symlink")
  }
  @moonbook.save_catalog_file(catalog, [])
  try tick(root, catalog) catch {
    _ => ()
  } noraise {
    _ => fail("accepted revoked catalog")
  }
  assert_eq(load(root).work.length(), 0)
}

///|
async test "crash after MoonBook commit reconciles the existing event without appending again" {
  let (root, catalog, keepers) = pair()
  enable(root, catalog, keepers, 2)
  let state = load(root)
  write(keepers[0].workspace_root + "/raw/notes.md", "new observation")
  schedule(root, state, observe(keepers, catalog))
  let work = { ..state.work[0], stage: "writing", attempts: 1, }
  let result = @moonbook.BookResult::new(
    result_id=work.key,
    summary="A possibility?",
    requires_review=true,
    notify_town=false,
  )
  write(
    root + "/" + work.key + "/question.json",
    ToJson::to_json(result).stringify(),
  )
  state.work[0] = work
  state.work[1] = { ..state.work[1], stage: "cancelled", }
  save(root, state)
  ignore(tick(root, catalog))
  assert_eq(load(root).work[0].stage, "uncertain")
  let events = keepers[0].workspace_root + "/events"
  @fs.mkdir(events)
  let event = result.to_executable_book_event(
    book_id=work.receiver,
    evidence_id=Some("EV-original"),
  )
  write(events + "/" + work.key + ".json", ToJson::to_json(event).stringify())
  ignore(tick(root, catalog))
  let recovered = load(root)
  assert_eq(recovered.work[0].receipt, "EV-original")
  assert_eq(recovered.work[0].stage, "review")
  assert_eq(tick(root, catalog).length(), 0)
  assert_eq(@fs.readdir(events).length(), 1)
  assert_eq(recovered.work[1].attempts, 0)
}
