///|
/// One suite-owned audience. A Book cannot enrol itself by editing its
/// contents or choosing a matching tag. No partner IDs enter a grant.
async fn membership(
  root : String,
  catalog : String,
  args : Array[String],
) -> Unit {
  let lock = lock_dir(root)
  defer lock.close()
  defer lock.unlock()
  let state = load(root)
  guard state.circle is Some(expiry) else {
    fail("This workspace uses paired grants")
  }
  let id = args[1]
  match args {
    ["join" | "socialize", _, source] | ["join" | "socialize", _, source, _] => {
      guard !expiry.contains(id) && state.keepers.length() < 8 else {
        fail("Already enrolled or this circle has eight Books")
      }
      let until : Int64 = if args.length() == 4 {
        @string.parse_int64(args[3])
      } else {
        0L
      }
      guard until == 0L || until > @env.now().reinterpret_as_int64() else {
        fail("Grant expired")
      }
      guard @moonbook.load_catalog_file(catalog) is Some(entries) &&
        @moonbook.find_catalog_entry(entries, id) is Some(entry) &&
        !state.keepers.iter().any(k => k.workspace_root == entry.workspace_root) else {
        fail("Choose a distinct registered Book")
      }
      if state.learners is Some(learners) &&
        learners
        .values()
        .any(l => {
          l.grant.workspace_root == entry.workspace_root &&
          l.grant.source == source
        }) {
        fail("The private experience log cannot be a shared page")
      }
      let keeper : Keeper = {
        book_id: id,
        workspace_root: entry.workspace_root,
        source,
        // Rejoining starts a new relationship history. No earlier packet
        // can have been scheduled at or after this journal position.
        share_with: if args[0] == "socialize" {
          "@social/" + state.work.length().to_string()
        } else {
          "@circle"
        },
      }
      ignore(read_page(keeper, entries, 4096))
      state.keepers.push(keeper)
      state.last.push("")
      expiry[id] = until
      save(root, state)
    }
    ["leave", _] => {
      guard expiry.contains(id) else { fail("Book is not enrolled") }
      let keepers = []
      let last = []
      for i, k in state.keepers {
        if k.book_id != id {
          keepers.push(k)
          last.push(state.last[i])
        }
      }
      expiry.remove(id)
      save(root, { ..state, keepers, last, })
    }
    _ =>
      fail(
        "Use join or socialize <book-id> <raw/page> [until-ms] or leave <book-id>",
      )
  }
}

///|
priv struct Board {
  pages : Array[Observation]
  unavailable : Array[String]
}

///|
/// Read each page once. A broken or expired source cannot stall the others.
async fn board(state : Journal, catalog : String) -> Board {
  guard state.circle is Some(expiry) &&
    @moonbook.load_catalog_file(catalog) is Some(entries) else {
    fail("Missing discovery catalog")
  }
  let pages = []
  let unavailable = []
  for keeper in state.keepers {
    let id = keeper.book_id
    guard expiry.get(id) is Some(until) &&
      (until == 0L || until > @env.now().reinterpret_as_int64()) &&
      (keeper.share_with == "@circle" || keeper.social()) else {
      unavailable.push(id)
      continue
    }
    let page = read_page(keeper, entries, 4096) catch {
      _ => {
        unavailable.push(id)
        continue
      }
    }
    if !page.text.trim().is_empty() {
      pages.push(page)
    } else {
      unavailable.push(id)
    }
  }
  pages.sort_by((a, b) => a.book_id.compare(b.book_id))
  { pages, unavailable, }
}

///|
/// A change is read from the perspective of its own Book. No central
/// classifier, subject dictionary or goal chooses a counterpart.
fn circle_branches(
  state : Journal,
  pages : Array[Observation],
) -> Array[Inquiry] {
  let result = []
  // For a copied observation, prefer the owner already on record. The
  // replica cannot open a second branch or appear as corroboration.
  let known : Set[String] = Set([])
  for i, k in state.keepers {
    if pages
      .iter()
      .any(p => p.book_id == k.book_id && p.sha256 == state.last[i]) {
      known.insert(k.book_id)
    }
  }
  let distinct : Array[Observation] = []
  let texts : Set[String] = Set([])
  for prior in [true, false] {
    for page in pages {
      let value = page.text.trim().to_owned()
      if known.contains(page.book_id) == prior && !texts.contains(value) {
        distinct.push(page)
        texts.insert(value)
      }
    }
  }
  distinct.sort_by((a, b) => a.book_id.compare(b.book_id))
  for i, k in state.keepers {
    guard distinct.iter().find_first(p => p.book_id == k.book_id) is Some(own) &&
      own.sha256 != state.last[i] else {
      continue
    }
    let input = [own]
    for p in distinct {
      if p.book_id != own.book_id {
        input.push(p)
      }
    }
    if input.length() >= 2 {
      result.push({ receiver: k.book_id, observations: input, })
    }
  }
  result
}

///|
/// Restrict the identity to the actual participants. An unrelated join does
/// not change an existing challenge. The same read never owns two attempts.
fn circle_key(
  inquiry : Inquiry,
  mode : String,
  keepers : Array[Keeper],
  parent~ : String? = None,
) -> String raise {
  let grants : Array[Keeper] = []
  for item in inquiry.observations {
    guard keepers.iter().find_first(k => k.book_id == item.book_id) is Some(k) else {
      fail("Missing source grant")
    }
    grants.push(k)
  }
  let kind = if mode == "reply" || mode == "research" {
    guard parent is Some(key) else { fail("Missing invitation or study round") }
    mode + "/" + key
  } else {
    mode
  }
  "circle-" +
  digest(
    ToJson::to_json(("discovery-circle-v1", kind, grants, inquiry)).stringify(),
  )
}

///|
async fn enqueue(
  root : String,
  state : Journal,
  inquiry : Inquiry,
  mode : String,
  prior~ : String = "",
  parent~ : String? = None,
) -> String {
  let key = if state.circle is Some(_) {
    circle_key(inquiry, mode, state.keepers, parent~)
  } else {
    inquiry.key(state.keepers)
  }
  if state.work.iter().any(w => w.key == key) {
    return key
  }
  prepare(root + "/" + key, key, inquiry, prior, mode~)
  state.work.push({
    key,
    receiver: inquiry.receiver,
    mode,
    parent,
    response: None,
    attempts: 0,
    stage: "queued",
    pid: 0,
    receipt: "",
  })
  key
}

///|
async fn schedule_circle(
  root : String,
  state : Journal,
  pages : Array[Observation],
) -> Unit {
  let social = social_pages(state, pages)
  if !social.is_empty() {
    schedule_social(root, state, social)
  }
  let pending = circle_branches(
    state,
    pages.filter(o => !social.iter().any(s => s.book_id == o.book_id)),
  )
  if pending.is_empty() {
    return
  }
  // Leave slots for normal invitations before funding a single comparison.
  // Identical prompts, same initiator, one independently chosen source omitted.
  let common = if state.work.length() + 2 * pending.length() < state.limit {
    common_source(root, state)
  } else {
    None
  }
  let mut comparison : (Inquiry, String)? = None
  for inquiry in pending {
    let previous_count = state.work.length()
    let key = enqueue(root, state, inquiry, "seek")
    if comparison is None &&
      state.work.length() > previous_count &&
      common is Some(id) &&
      inquiry.receiver != id {
      let reduced = inquiry.observations.filter(o => o.book_id != id)
      if reduced.length() >= 2 &&
        reduced.length() < inquiry.observations.length() {
        comparison = Some(({ ..inquiry, observations: reduced, }, key))
      }
    }
    for i, k in state.keepers {
      if k.book_id == inquiry.receiver {
        state.last[i] = inquiry.observations[0].sha256
      }
    }
  }
  if comparison is Some((input, key)) {
    ignore(enqueue(root, state, input, "contrast", parent=Some(key)))
  }
  save(root, state)
}

///|
/// Consider only the last four first readings. Challenges and comparison
/// runs cannot vote to keep their own subject in circulation.
async fn common_source(root : String, state : Journal) -> String? {
  let mut common : Array[String] = []
  let mut count = 0
  for i = state.work.length() - 1; i >= 0; i = i - 1 {
    let work = state.work[i]
    if work.mode != "seek" || work.stage != "review" {
      continue
    }
    let finding : Finding = @json.from_json(
      @json.parse(@fs.read_file(root + "/" + work.key + "/finding.json").text()),
    )
    let ids : Set[String] = Set([])
    for citation in finding.citations() {
      ids.insert(citation.book_id)
    }
    common = if count == 0 {
      ids.iter().collect()
    } else {
      common.filter(id => ids.contains(id))
    }
    count += 1
    if common.is_empty() {
      return None
    }
    if count == 4 {
      return if common.length() == 1 { Some(common[0]) } else { None }
    }
  }
  None
}

///|
async fn frozen_pages(dir : String) -> Array[Observation] {
  @json.from_json(
    @json.parse(
      @fs.read_file(dir + "/workspace/input/observations.json").text(),
    ),
  )
}

///|
/// Revoke pending access when a grant, root, or source revision changes.
/// Do not publish stale results. A completed write can still be reconciled.
async fn current_grants(
  dir : String,
  state : Journal,
  work : Work,
  pages : Array[Observation],
) -> Bool {
  let observations = frozen_pages(dir)
  observations
  .iter()
  .all(o => {
    pages
    .iter()
    .any(p => {
      p.book_id == o.book_id &&
      p.path == o.path &&
      p.sha256 == o.sha256 &&
      p.text == o.text
    })
  }) &&
  circle_key(
    { receiver: work.receiver, observations, },
    work.mode,
    state.keepers,
    parent=work.parent,
  ) ==
  work.key
}
