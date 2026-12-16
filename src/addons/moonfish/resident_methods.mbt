///|
/// Short overlapping terms work for unsegmented questions. The question
/// never leaves Town. Search the registered titles, not other Books.
fn method_terms(s : String) -> Set[(Char, Char)] {
  let terms = Set([])
  let mut previous : Char? = None
  for ch in s.to_lower() {
    if ch is ('a'..<='z' | '0'..<='9' | '一'..<='鿿') {
      if previous is Some(p) {
        terms.insert((p, ch))
      }
      previous = Some(ch)
    } else {
      previous = None
    }
  }
  terms
}

///|
/// Join a Book-visible publication with the registry. Never use a
/// registry title to expose a withdrawn or as-yet unpublished method.
fn method_shelf(
  catalog : Array[Json],
  log : Array[Json],
  reader : String,
  question : String,
  serial : Int32,
  pin~ : String = "",
) -> Array[Json] {
  let terms = method_terms(question)
  let registry : Map[String, Json] = Map([])
  for item in catalog {
    if item is { "version": String(v), .. } {
      registry[v] = item
    }
  }
  let dropped : Map[(String, String), Json] = Map([])
  let tried = Set([])
  let ranked : Array[(Int32, Int32, String, Json)] = []
  for j in 0..<log.length() {
    guard log[log.length() - 1 - j]
      is {
        "public": {
          "id": String(id),
          "by": String(by),
          "status": String(status),
          ..
        } as card,
        ..
      } else {
      continue
    }
    // A falsified hypothesis can leave behind a useful measurement.
    // An explicit withdrawal is already absent from visible_history.
    if status == "drop" &&
      card is { "parent": String(parent), "topic": String(claim), .. } {
      dropped[(by, parent)] = { "id": id, "topic": claim }
    }
    guard card is { "measurement": { "version": String(v), .. }, .. } else {
      continue
    }
    if by == reader && status is ("reused" | "inspected") {
      tried.insert(v)
    }
    guard status is ("report" | "tool") &&
      registry.get(v)
      is Some(
        {
          "author": String(owner),
          "entry": String(entry),
          "topic": String(topic),
          "language": language,
          ..
        },
      ) &&
      by == owner else {
      continue
    }
    registry.remove(v)
    let words = method_terms(topic)
    let mut hits = 0
    for term in words {
      if terms.contains(term) {
        hits += 1
      }
    }
    let score = 1000 * hits / (terms.length() + words.length()).max(1)
    let card : Json = {
      "id": id,
      "author": by,
      "topic": topic,
      "entry": entry,
      "language": language,
      "version": v,
    }
    if dropped.get((by, id)) is Some(limit) && card is Object(fields) {
      fields["abandoned_claim"] = limit
    }
    // Prefer previously unseen work on ties. Rotate among equally
    // relevant suggestions without naming or assigning a collaborator.
    ranked.push(
      (
        if v == pin {
          1001
        } else {
          score
        },
        if tried.contains(v) {
          j + log.length()
        } else {
          j
        },
        by,
        card,
      ),
    )
  }
  ranked.sort_by((a, b) => {
    let (x, i, _, _) = a
    let (y, j, _, _) = b
    if x == y {
      i.compare(j)
    } else {
      y.compare(x)
    }
  })
  let peers = []
  let own = []
  let more = []
  let seen = Set([])
  for (_, _, author, item) in ranked {
    if author == reader {
      if own.length() < 3 {
        own.push(item)
      }
    } else if !seen.contains(author) {
      seen.insert(author)
      peers.push(item)
    } else {
      more.push(item)
    }
  }
  let choices = peers.copy()
  for j in 0..<more.length().min(4) {
    let idx = if j < 3 { j } else { 3 + serial % (more.length() - 3) }
    choices.push(more[idx])
  }
  [..choices, ..own]
}

///|
async fn attach_methods(
  root : String,
  s : Life,
  log : Array[Json],
  context : Json,
) -> Unit {
  guard context is Object(fields) && fields.contains("library") else { return }
  let items = library_index(root)
  let focus = if context is { "thread": { "question": String(q), .. }, .. } {
    q
  } else {
    ""
  }
  let pin = if context
    is {
      "thread": {
        "result": { "measurement": { "version": String(v), .. }, .. },
        ..
      },
      ..
    } {
    v
  } else {
    ""
  }
  let shelf = method_shelf(
    items,
    log,
    s.name,
    focus + " " + s.wake.intent,
    s.serial,
    pin~,
  )
  if fields.get("library") is Some(Array(found)) {
    let prior = Set([])
    for m in shelf {
      if m is { "version": String(v), .. } {
        prior.insert(v)
      }
    }
    for m in found {
      if m is { "version": String(v), .. } && !prior.contains(v) {
        shelf.push(m)
        prior.insert(v)
      }
    }
  }
  fields["library"] = Json::array(shelf)
}

///|
/// A continuing session can remember an exact public handle long after
/// the recommendation disappears. Resolve only against the reader's
/// frozen, visible publications and the current verified registry.
async fn resolve_method(
  root : String,
  raw : Json,
  context : Json,
  log : Array[Json],
) -> (Json, Json) {
  guard raw
    is { "method_id": String(id), "action": "inspect" | "use" | "code", .. } &&
    !id.is_blank() &&
    context is Object(fields) &&
    context is { "library": Array(shelf), .. } &&
    !shelf.any(item => item is { "id": String(k), .. } && k == id) else {
    return (selected_method(raw, context), context)
  }
  let cited = log.filter(row => {
    row
    is { "public": { "status": "report" | "tool", "id": String(k), .. }, .. } &&
    k == id
  })
  guard cited.length() == 1 &&
    method_shelf(library_index(root), cited, "", "", 0) is [item] else {
    return (raw, context)
  }
  let copy = fields.copy()
  copy["library"] = Json::array([..shelf, item])
  let visible = Json::object(copy)
  (selected_method(raw, visible), visible)
}

///|
/// The short publication id is a handle for exactly one frozen version.
/// Neither the provider nor the author is selected by the scheduler.
fn selected_method(choice : Json, shared : Json) -> Json {
  guard choice is Object(fields) &&
    choice is { "method_id": String(id), "action": String(action), .. } &&
    !id.is_empty() &&
    action is ("inspect" | "use" | "code") &&
    shared is { "library": Array(items), .. } &&
    items.filter(card => card is { "id": String(k), .. } && k == id)
    is [
      {
        "version": String(v),
        "entry": String(entry),
        "author": String(author),
        ..
      },
    ] else {
    return choice
  }
  let out = fields.copy()
  if out.get("parent") is (None | Some("")) {
    out["parent"] = Json::string(id)
  }
  if action == "code" {
    out["basis"] = {
      "version": v,
      "entry": entry,
      "origin": id,
      "author": author,
    }
  } else if !out.contains("version") {
    out["version"] = Json::string(v)
  }
  Json::object(out)
}

///|
fn method_choice_valid(choice : Json, shared : Json) -> Bool {
  guard choice is { "method_id": String(id), "action": String(action), .. } else {
    return !(choice is { "basis": _, .. }) &&
      !(choice is { "method_id": _, .. })
  }
  guard shared is { "library": Array(items), .. } &&
    items.filter(x => x is { "id": String(k), .. } && k == id)
    is [
      { "author": String(by), "version": String(v), "entry": String(entry), .. },
    ] else {
    return false
  }
  if action == "code" {
    choice is { "basis": basis, "change": String(change), .. } &&
    !change.is_blank() &&
    basis ==
    ({ "origin": id, "version": v, "entry": entry, "author": by } : Json) &&
    (choice is { "split": "report", .. }) == (entry == "report")
  } else {
    action is ("inspect" | "use") &&
    choice is { "version": String(key), .. } &&
    key == v &&
    !(choice is { "basis": _, .. })
  }
}

///|
async fn prepare_base(root : String, dir : String, plan : Json) -> Unit {
  guard plan is { "basis": { "version": String(v), .. }, .. } else { return }
  let path = dir + "/method-base.json"
  if !@fs.exists(path) {
    persist(path, load_tool(root, v).stringify())
  }
}

///|
/// Re-execute the unchanged source through the same supervisor on the
/// exact same tape. A new result alone says nothing about improvement.
async fn compare_base(
  dir : String,
  plan : Json,
  current : Json,
  tape : Json,
) -> Json {
  guard plan
    is {
      "basis": { "version": String(v), .. } as basis,
      "change": String(change),
      ..
    } &&
    current is { "version": String(next), "result": String(output), .. } else {
    return Json::null()
  }
  let base = read_daily(dir + "/../method-base.json")
  guard sha(base.stringify()) == v && v != next else {
    fail("Unchanged or missing base")
  }
  let folder = dir + "/baseline"
  daily_dir(folder)
  let prior = library_replay(folder, base, tape)
  guard prior is { "result": String(previous), "audit": audit, .. } else {
    fail("No baseline")
  }
  let shared : Array[Json] = []
  if audit is { "metrics": Object(old), .. } &&
    current is { "audit": { "metrics": Object(fresh), .. }, .. } {
    for label, x in old {
      if fresh.get(label) is Some(y) {
        shared.push({ "metric": label, "before": x, "after": y })
      }
    }
  }
  let proof : Json = {
    "base": basis,
    "change": change,
    "version": next,
    "raw_sha256": sha(tape.stringify()),
    "before": previous,
    "after": output,
    "common_metrics": shared,
  }
  persist(dir + "/comparison.json", proof.stringify())
  proof
}
