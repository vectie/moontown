///|
/// Short overlapping terms work for unsegmented questions. The question
/// never leaves Town. Only public fields enter matching.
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
/// Jaccard similarity. No special score for a pinned version or an author.
fn overlap(terms : Set[(Char, Char)], label : String) -> Double {
  let words = method_terms(label)
  let mut hits = 0
  for term in words {
    if terms.contains(term) {
      hits += 1
    }
  }
  if hits == 0 {
    return 0.0
  }
  hits.to_double() / (terms.length() + words.length() - hits).to_double()
}

///|
/// A public result can measure a variable absent from its title. Surface
/// the best matching label without copying the table or disclosing values.
fn capability(terms : Set[(Char, Char)], card : Json) -> (Double, String) {
  let mut best = 0.0
  let mut label = ""
  if !terms.is_empty() &&
    card
    is {
      "measurement": { "audit": { "metrics": Object(metrics), .. }, .. },
      ..
    } {
    for key, _ in metrics {
      let score = overlap(terms, key)
      if score > best || (score == best && key < label) {
        best = score
        label = key
      }
    }
  }
  (best, label)
}

///|
/// Join the reader's visible journal with the registry by author and
/// immutable version. A search hit alone cannot expose a withdrawn tool.
fn method_shelf(
  catalog : Array[Json],
  log : Array[Json],
  reader : String,
  question : String,
  serial : Int32,
  pin~ : String = "",
  requested~ : Set[String] = Set([]),
) -> Array[Json] {
  let terms = method_terms(question)
  let registry : Map[String, Json] = Map([])
  for item in catalog {
    if item is { "version": String(v), .. } {
      registry[v] = item
    }
  }
  let dropped : Map[(String, String), Json] = Map([])
  let tried : Map[String, String] = Map([])
  let ranked : Array[(Double, Bool, Int32, String, String, Json)] = []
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
    if status == "drop" &&
      card is { "parent": String(parent), "topic": String(claim), .. } {
      dropped[(by, parent)] = { "id": id, "topic": claim }
    }
    if by == reader &&
      card
      is { "comparison": { "base": { "version": String(parent), .. }, .. }, .. } &&
      !tried.contains(parent) {
      tried[parent] = "derived"
    }
    guard card is { "measurement": { "version": String(v), .. }, .. } else {
      continue
    }
    if by == reader && status is ("reused" | "inspected") && !tried.contains(v) {
      tried[v] = status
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
    let (match_score, metric) = capability(terms, card)
    let suggestion : Json = {
      "id": id,
      "author": by,
      "topic": topic,
      "entry": entry,
      "language": language,
      "version": v,
    }
    if suggestion is Object(fields) {
      if dropped.get((by, id)) is Some(limit) {
        fields["abandoned_claim"] = limit
      }
      if !metric.is_empty() {
        fields["metric"] = Json::string(metric)
      }
      if tried.get(v) is Some(last) {
        fields["your_last_use"] = Json::string(last)
      }
      if card
        is {
          "comparison": {
            "base": { "origin": origin, .. },
            "change": change,
            ..
          },
          ..
        } {
        fields["derived_from"] = origin
        fields["change"] = change
      }
    }
    ranked.push(
      (
        overlap(terms, topic).max(match_score),
        tried.contains(v),
        j,
        by,
        v,
        suggestion,
      ),
    )
  }
  ranked.sort_by((a, b) => {
    let (x, used_x, i, _, _, _) = a
    let (y, used_y, j, _, _, _) = b
    if x != y {
      y.compare(x)
    } else if used_x != used_y {
      used_x.compare(used_y)
    } else {
      i.compare(j)
    }
  })
  // One representative per publishing Book plus the versions the reader
  // explicitly looked up. Keep a rotating path to less obvious discoveries.
  let peers = []
  let own = []
  let more = []
  let seen = Set([])
  for (_, tried_before, _, author, v, item) in ranked {
    if !seen.contains(author) || v == pin || requested.contains(v) {
      seen.insert(author)
      if author == reader {
        own.push(item)
      } else {
        peers.push(item)
      }
    } else if author != reader && !tried_before {
      more.push(item)
    }
  }
  if !more.is_empty() {
    peers.push(more[serial % more.length()])
  }
  [..peers, ..own]
}

///|
fn shelf_for_question(
  items : Array[Json],
  log : Array[Json],
  s : Life,
  context : Json,
) -> Array[Json] {
  let mut focus = s.wake.intent
  let mut pin = ""
  let requested = Set([])
  fn collect(rows : Array[Json]) -> Unit {
    for m in rows {
      if m is { "version": String(v), .. } {
        requested.insert(v)
      }
    }
  }
  if context is { "library": Array(found), .. } {
    collect(found)
  }
  if context is { "thread": thread, .. } {
    if thread is { "question": String(q), .. } {
      focus += " " + q
    }
    if thread is { "result": result, .. } {
      if result is { "need": String(need), .. } {
        focus += " " + need
      }
      if result is { "measurement": { "version": String(v), .. }, .. } {
        pin = v
      }
      if result
        is {
          "status": "searched",
          "measurement": { "tools": Array(hits), .. },
          ..
        } {
        collect(hits)
      }
    }
  }
  method_shelf(items, log, s.name, focus, s.serial, pin~, requested~)
}

///|
async fn attach_methods(
  root : String,
  s : Life,
  log : Array[Json],
  context : Json,
) -> Unit {
  guard context is Object(fields) && fields.contains("library") else { return }
  let shelf = shelf_for_question(library_index(root), log, s, context)
  fields["library"] = Json::array(shelf)
}

///|
fn method_matches(item : Json, handle : String) -> Bool {
  item is { "id": String(key), "version": String(v), .. } &&
  (key == handle || v == handle)
}

///|
/// Independent implementations may arrive at the very same correction.
/// Compare immutable inputs and results, not free-form change descriptions.
#derive(Eq)
priv struct MethodProof {
  author : String
  origin : String
  base : String
  version : String
  tape : String
  before : String
  after : String
}

///|
fn method_proof(record : Json) -> MethodProof? {
  guard record
    is {
      "public": {
        "status": "report"
        | "tool",
        "measurement": { "version": String(v), "result": String(result), .. },
        "comparison": {
          "base": {
            "version": String(base),
            "origin": String(origin),
            "author": String(author),
            ..
          },
          "version": String(version),
          "raw_sha256": String(tape),
          "before": String(before),
          "after": String(after),
          "change": String(change),
          ..
        },
        ..
      },
      ..
    } &&
    v == version &&
    v != base &&
    result == after &&
    !change.is_blank() &&
    [v, base, tape, before, after].all(digest => digest.length() == 64) else {
    return None
  }
  Some({ author, origin, base, version, tape, before, after, })
}

///|
/// The registry keeps one manifest per definition. Resolve a second
/// publication only with the original visible, matching paired evidence.
fn cited_method(catalog : Array[Json], log : Array[Json], id : String) -> Json? {
  let cited = log.filter(row => {
    row
    is {
      "public": {
        "status": "report"
        | "tool",
        "id": String(k),
        "measurement": { "version": String(v), .. },
        ..
      },
      ..
    } &&
    (k == id || v == id)
  })
  guard !cited.is_empty() else { return None }
  if cited.length() == 1 && method_shelf(catalog, cited, "", "", 0) is [item] {
    return Some(item)
  }
  guard method_proof(cited[0]) is Some(proof) &&
    cited.all(row => method_proof(row) == Some(proof)) &&
    log.any(row => {
      row
      is {
        "public": {
          "status": "report"
          | "tool",
          "id": String(k),
          "by": String(owner),
          "measurement": { "version": String(v), .. },
          ..
        },
        ..
      } &&
      k == proof.origin &&
      owner == proof.author &&
      v == proof.base
    }) else {
    return None
  }
  let matching = log.filter(row => method_proof(row) == Some(proof))
  guard method_shelf(catalog, matching, "", "", 0) is [item] else {
    return None
  }
  if id == proof.version {
    return Some(item)
  }
  guard cited
    is [
      {
        "public": {
          "by": String(by),
          "id": String(key),
          "topic": String(topic),
          ..
        },
        ..
      },
    ] &&
    key == id &&
    item is Object(fields) else {
    return None
  }
  let reference = fields.copy()
  reference["id"] = Json::string(id)
  reference["author"] = Json::string(by)
  reference["topic"] = Json::string(topic)
  if cited[0]
    is { "public": { "comparison": { "change": change, .. }, .. }, .. } {
    reference["change"] = change
  }
  Some(Json::object(reference))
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
    !shelf.any(item => method_matches(item, id)) else {
    return (selected_method(raw, context), context)
  }
  guard cited_method(library_index(root), log, id) is Some(item) else {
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
    items.filter(card => method_matches(card, id))
    is [
      {
        "id": String(origin),
        "version": String(v),
        "entry": String(entry),
        "author": String(author),
        ..
      },
    ] else {
    return choice
  }
  let out = fields.copy()
  out["method_id"] = Json::string(origin)
  if out.get("parent") is (None | Some("")) {
    out["parent"] = Json::string(origin)
  }
  if action == "code" {
    out["basis"] = {
      "version": v,
      "entry": entry,
      "origin": origin,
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
