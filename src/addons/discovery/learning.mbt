///|
/// Opt-in, Book-local evidence. A circle grant never implies a grant to learn
/// from a private log, and a local grant is never added to the circle board.
#derive(ToJson, FromJson)
priv struct Learner {
  grant : Keeper
  until : Int64
  epoch : Int32
  last : String
  head : String?
  focus : Interest?
}

///|
#derive(ToJson, FromJson)
priv struct Interest {
  origin : String
  relation : String
}

///|
/// A private log grant on its own does not authorize long-term retention.
fn Learner::remembers(self : Learner) -> Bool {
  self.grant.share_with == "@self-memory" ||
  self.grant.share_with == "@self-research"
}

///|
/// An untested question is not a reason to discard a line of inquiry.
/// An observed result can refine it, or retire it in favour of a new one.
fn Learner::advance(self : Learner, work : Work, view : Reflection) -> Learner {
  if self.head != work.parent {
    return self
  }
  let focus = if view.verdict == "open" && self.focus is Some(_) {
    self.focus
  } else {
    Some(Interest::{ origin: work.key, relation: view.interest, })
  }
  { ..self, head: Some(work.key), focus, }
}

///|
async fn learning_command(
  root : String,
  catalog : String,
  args : Array[String],
) -> String {
  let lock = lock_dir(root)
  defer lock.close()
  defer lock.unlock()
  let state = load(root)
  guard state.circle is Some(_) else { fail("Open a discovery circle first") }
  let learners = state.learners.unwrap_or({})
  match args {
    ["unlearn", id] => {
      guard learners.contains(id) else { fail("No local learner") }
      learners.remove(id)
    }
    ["learn", id, source]
    | ["learn", id, source, _]
    | ["learn", id, source, _, "--memory"]
    | ["learn", id, source, "--memory", "--research"]
    | ["learn", id, source, _, "--memory", "--research"] => {
      let research = args.length() >= 5 && args.last() == Some("--research")
      let durable = research ||
        (args.length() >= 4 && args.last() == Some("--memory"))
      let until = if args.length() == 6 ||
        (args.length() == 5 && !research) ||
        (args.length() == 4 && !durable) {
        @string.parse_int64(args[3])
      } else {
        0L
      }
      guard until == 0L || until > @env.now().reinterpret_as_int64() else {
        fail("Grant expired")
      }
      guard !learners.contains(id) &&
        learners.length() < 8 &&
        @moonbook.load_catalog_file(catalog) is Some(entries) &&
        @moonbook.find_catalog_entry(entries, id) is Some(entry) else {
        fail("Choose a registered Book without a local learner (maximum eight)")
      }
      guard !learners
        .values()
        .any(l => l.grant.workspace_root == entry.workspace_root) &&
        !state.keepers
        .iter()
        .any(k => k.workspace_root == entry.workspace_root && k.source == source) else {
        fail("Use a separate, unshared experience log")
      }
      let grant : Keeper = {
        book_id: id,
        workspace_root: entry.workspace_root,
        source,
        share_with: if research {
          "@self-research"
        } else if durable {
          "@self-memory"
        } else {
          "@self"
        },
      }
      ignore(read_page(grant, entries, 16384))
      learners[id] = {
        grant,
        until,
        epoch: state.work.length(),
        last: "",
        head: None,
        focus: None,
      }
    }
    _ =>
      fail(
        "Use learn <book-id> <raw/log> [until-ms] [--memory] or unlearn <book-id>",
      )
  }
  save(root, { ..state, learners: Some(learners), })
  "Updated private discovery for " + args[1]
}

///|
async fn experiences(
  state : Journal,
  catalog : String,
) -> Map[String, Observation] {
  let result : Map[String, Observation] = Map([])
  guard state.learners is Some(learners) &&
    !learners.is_empty() &&
    @moonbook.load_catalog_file(catalog) is Some(entries) else {
    return result
  }
  for id, learner in learners {
    let k = learner.grant
    if k.book_id != id ||
      (k.share_with != "@self" && !learner.remembers()) ||
      (
        learner.until != 0L &&
        learner.until <= @env.now().reinterpret_as_int64()
      ) {
      continue
    }
    let page = read_page(k, entries, 16384) catch { _ => continue }
    if !page.text.trim().is_empty() {
      result[id] = page
    }
  }
  result
}

///|
fn Learner::key(self : Learner, observation : Observation) -> String {
  "learn-" +
  digest(
    ToJson::to_json(
      ("learning-v1", self.grant, self.until, self.epoch, observation),
    ).stringify(),
  )
}

///|
/// Appending a new line leaves preceding receipts intact. Editing an earlier
/// record breaks continuity. Do not reintroduce a removed fact via a summary.
fn continuation(before : String, after : String) -> String? {
  let old = before.trim_end(chars="\r\n")
  guard after.strip_prefix(old) is Some(rest) &&
    (rest.trim().is_empty() || rest.has_prefix("\n") || rest.has_prefix("\r\n")) else {
    return None
  }
  Some(rest.trim().to_owned())
}

///|
async fn captured_experience(dir : String) -> Array[Observation] {
  @json.from_json(@json.parse(@fs.read_file(dir + "/experience.json").text()))
}

///|
async fn authorized(
  dir : String,
  state : Journal,
  work : Work,
  pages : Array[Observation],
  personal : Map[String, Observation],
) -> Bool {
  if work.mode == "research" {
    guard state.study is Some(study) &&
      study.status == "running" &&
      study.bound(state, pages) &&
      study.owns(work) &&
      study.active().contains(work.receiver) else {
      return false
    }
  }
  if work.mode == "reply" {
    guard state.work.iter().find_first(w => work.answers(w)) is Some(parent) &&
      current_grants(dir + "/../" + parent.key, state, parent, pages) else {
      return false
    }
  }
  if !private_mode(work.mode) {
    return current_grants(dir, state, work, pages)
  }
  guard state.learners is Some(learners) &&
    learners.get(work.receiver) is Some(l) &&
    personal.get(work.receiver) is Some(current) &&
    captured_experience(dir) is [captured] else {
    return false
  }
  (if work.mode != "learn" {
    l.remembers() && work.mode + "-" + l.key(captured) == work.key
  } else {
    l.key(captured) == work.key
  }) &&
  captured.book_id == work.receiver &&
  captured.sha256 == digest(captured.text) &&
  (l.until == 0L || l.until > @env.now().reinterpret_as_int64()) &&
  continuation(captured.text, current.text) is Some(_)
}

///|
/// Keep the last conjecture separate from a short history of actual observations.
/// Follow this enrolment's verified receipt chain only. Never reuse a peer's
/// answer or let the model's own explanations count as observations.
async fn recall(
  root : String,
  state : Journal,
  learner : Learner,
  head : String,
  page : Observation,
) -> Json {
  let episodes : Array[String] = []
  let mut cursor = Some(head)
  let mut previous = Json::null()
  for _ in 0..<3 {
    guard cursor is Some(key) &&
      state.work
      .iter()
      .find_first(w => {
        w.key == key &&
        w.receiver == page.book_id &&
        w.stage == "review" &&
        w.mode == "learn" &&
        !w.receipt.is_empty()
      })
      is Some(w) else {
      break
    }
    let dir = root + "/" + key
    guard captured_experience(dir) is [past] &&
      learner.key(past) == key &&
      continuation(past.text, page.text) is Some(_) else {
      break
    }
    let view = read_reflection(dir)
    let episode = @fs.read_file(dir + "/workspace/input/fresh.txt").text()
    guard past.text.contains(episode) && episode.contains(view.quote) else {
      fail("Observation no longer matches its citation")
    }
    if key == head {
      previous = view.perspective()
    }
    episodes.push(if episode.length() <= 300 { episode } else { view.quote })
    if view.verdict == "reject" {
      break
    }
    cursor = w.parent
  }
  {
    "你从经历中自行选定的研究线索": learner.focus
    .map(f => Json::string(f.relation))
    .unwrap_or(Json::null()),
    "此前亲历的观察（近到远）": episodes,
    "上次的猜想（未经证实）": previous,
  }
}

///|
async fn schedule_learning(
  root : String,
  state : Journal,
  pages : Map[String, Observation],
) -> Unit {
  guard state.learners is Some(learners) else { return }
  let mut dirty = false
  for id, learner in learners {
    if state.work.length() >= state.limit {
      break
    }
    guard pages.get(id) is Some(page) && page.sha256 != learner.last else {
      continue
    }
    // Wait for an in-flight reading of a prefix. Never build a new judgment
    // on a result lacking a verified MoonBook acknowledgement.
    if state.work
      .iter()
      .any(w => {
        private_mode(w.mode) &&
        w.receiver == id &&
        ["queued", "running", "writing", "uncertain"].contains(w.stage)
      }) {
      continue
    }
    let mode = if learner.remembers() { "variables" } else { "learn" }
    let key = if learner.remembers() {
      "variables-" + learner.key(page)
    } else {
      learner.key(page)
    }
    let mut parent = None
    let mut fresh = page.text.trim().to_owned()
    let mut previous = Json::null()
    let mut request = None
    let mut comparison = None
    let mut required_route = None
    if learner.remembers() {
      let checkpoint = load_personal_memory(learner, page)
      if checkpoint.research is Some({ "route": String(route), .. }) {
        required_route = Some(route)
      }
      fresh = checkpoint.fresh
      request = Some(checkpoint.prompt)
      comparison = Some(checkpoint.comparison_prompt)
      if checkpoint.memory
        is { "result_id": String(prior), "route": String(route), .. } {
        parent = Some(prior)
        required_route = Some(route)
      }
    } else if learner.head is Some(head) &&
      state.work
      .iter()
      .any(w => {
        w.key == head &&
        w.receiver == id &&
        w.stage == "review" &&
        w.mode == "learn"
      }) &&
      captured_experience(root + "/" + head) is [past] &&
      learner.key(past) == head &&
      continuation(past.text, page.text) is Some(delta) {
      fresh = delta
      parent = Some(head)
      previous = recall(root, state, learner, head, page)
    }
    dirty = true
    learners[id] = {
      ..learner,
      last: page.sha256,
      head: parent,
      focus: if parent is None || learner.remembers() {
        None
      } else {
        learner.focus
      },
    }
    if fresh.is_empty() || state.work.iter().any(w => w.key == key) {
      continue
    }
    let inquiry : Inquiry = { receiver: id, observations: [page], }
    prepare(
      root + "/" + key,
      key,
      inquiry,
      match request {
        Some(prompt) => prompt
        None => learning_prompt(fresh, previous)
      },
      mode~,
    )
    if required_route is Some(route) {
      write(root + "/" + key + "/required-route", route)
    }
    if comparison is Some(template) {
      write(root + "/" + key + "/comparison.txt", template)
    }
    write(root + "/" + key + "/workspace/input/fresh.txt", fresh)
    state.work.push({
      key,
      receiver: id,
      mode,
      parent,
      response: None,
      attempts: 0,
      stage: "queued",
      pid: 0,
      receipt: "",
    })
  }
  if dirty {
    save(root, state)
  }
}

///|
/// Local draft for the owner to review. Joining the circle still requires a
/// separate page grant. Never export scores, personal history or feelings.
async fn question_draft(
  state : Journal,
  catalog : String,
  id : String,
) -> String {
  guard state.learners is Some(grants) &&
    grants.get(id) is Some(learner) &&
    learner.remembers() &&
    experiences(state, catalog).get(id) is Some(page) else {
    fail("No current private grant")
  }
  let checkpoint = load_personal_memory(learner, page)
  guard checkpoint.fresh.is_empty() &&
    checkpoint.memory
    is {
      "question": String(question),
      "decision": {
        "hypothesis": String(hypothesis),
        "refutation": String(refutation),
        "disposition": String(choice),
        "how": String(how),
        ..
      },
      ..
    } else {
    fail("Wait for the latest reading")
  }
  let plan = match choice {
    "act" => "拟检验"
    "wait" => "重启条件"
    _ => "放弃理由"
  }
  "问题 · " +
  question +
  "\n假说 · " +
  hypothesis +
  "\n" +
  plan +
  " · " +
  how +
  "\n反证 · " +
  refutation
}

///|
async fn interests(
  root : String,
  state : Journal,
  pages : Map[String, Observation],
) -> Json {
  let result : Array[Json] = []
  guard state.learners is Some(learners) else { return [] }
  for id, learner in learners {
    if learner.remembers() {
      guard pages.get(id) is Some(page) else { continue }
      let memory = load_personal_memory(learner, page).memory
      if memory
        is {
          "result_id": String(key),
          "evidence_id": String(receipt),
          "focus": focus,
          ..
        } {
        result.push({
          "book_id": id,
          "key": key,
          "evidence_id": receipt,
          "focus": focus,
          "memory": memory,
        })
      }
      continue
    }
    guard learner.head is Some(key) &&
      state.work
      .iter()
      .find_first(w => {
        w.key == key &&
        w.mode == "learn" &&
        w.stage == "review" &&
        w.receiver == id
      })
      is Some(work) &&
      authorized(root + "/" + key, state, work, [], pages) else {
      continue
    }
    result.push({
      "book_id": id,
      "key": key,
      "parent": work.parent.map(k => Json::string(k)).unwrap_or(Json::null()),
      "evidence_id": work.receipt,
      "focus": learner.focus
      .map(f => ToJson::to_json(f))
      .unwrap_or(Json::null()),
      "reflection": ToJson::to_json(read_reflection(root + "/" + key)),
    })
  }
  ToJson::to_json(result)
}
