///|
/// The observer sees no Books, private thread keys, prompts or job folders.
/// Reply ancestry is a forest. Method transfers are a separate graph and
/// never change the ancestor of a question.
#derive(ToJson)
priv struct CommonsView {
  summary : Json
  lines : Array[Json]
  nodes : Map[String, Json]
  relations : Array[Json]
}

///|
priv struct DiscussionPoint {
  id : String
  by : String
  status : String
  topic : String
  parent : String
  root : String
  depth : Int32
  missing : Bool
  children : Array[String]
  mut next : String
  measured : Bool
  mut results : Int32
  mut span : Int32
  mut size : Int32
  mut path : String
}

///|
fn observe_commons(rows : Array[Json]) -> CommonsView {
  let index : Map[String, DiscussionPoint] = Map([])
  let order : Array[DiscussionPoint] = []
  let papers : Array[Json] = []
  let ids = Set([])
  let repeated = Set([])
  for row in rows {
    if row is { "public": { "id": String(id), .. }, .. } {
      if ids.contains(id) {
        repeated.insert(id)
      }
      ids.insert(id)
    }
  }
  let voices = Set([])
  let titles = Set([])
  let mut gaps = 0
  let mut replies = 0
  let mut peer_replies = 0
  let mut measurements = 0
  let mut factors = 0
  let mut linked_factors = 0
  let mut cross_author = 0
  for row in rows {
    guard row is { "public": post, .. } &&
      post
      is {
        "id": String(id),
        "by": String(by),
        "parent": String(prior),
        "status": String(status),
        "topic": String(topic),
        ..
      } &&
      !id.is_empty() &&
      !by.is_empty() &&
      !repeated.contains(id) else {
      continue
    }
    let (root, parent, depth) = match index.get(prior) {
      Some(p) => {
        p.children.push(id)
        replies += 1
        if by != p.by {
          peer_replies += 1
        }
        (p.root, p.id, p.depth + 1)
      }
      None => {
        if prior != "" {
          gaps += 1
        }
        (id, "", 0)
      }
    }
    let measured = if status == "replayed" ||
      (
        status is ("tool" | "report" | "reused") &&
        post is { "measurement": { "result": String(key), .. }, .. } &&
        key.length() == 64
      ) {
      1
    } else {
      0
    }
    measurements += measured
    if status == "replayed" {
      factors += 1
      if index.get(parent) is Some(source) {
        linked_factors += 1
        if source.by != by {
          cross_author += 1
        }
      }
    }
    let point : DiscussionPoint = {
      id,
      by,
      topic,
      status,
      root,
      parent,
      depth,
      missing: prior != "" && parent == "",
      children: [],
      next: "",
      measured: measured == 1,
      results: measured,
      span: 1,
      size: 1,
      path: id,
    }
    index[id] = point
    order.push(point)
    voices.insert(by)
    titles.insert(topic)
    papers.push({ "public": post })
  }
  // Collapse each suffix once. Prefer a path with more actual measurements,
  // then length, then publication order. This is a reading aid, never a vote.
  let mut forks = 0
  for i = order.length() - 1; i >= 0; i = i - 1 {
    let p = order[i]
    if p.children.length() > 1 {
      forks += 1
    }
    for child in p.children {
      let c = index[child]
      p.size += c.size
      if p.next == "" ||
        c.results > index[p.next].results ||
        (c.results == index[p.next].results && c.span > index[p.next].span) {
        p.next = child
      }
    }
    if p.next != "" {
      p.results += index[p.next].results
      p.span += index[p.next].span
    }
  }
  let paths : Map[String, Array[String]] = Map([])
  let nodes : Map[String, Json] = Map([])
  let tips : Map[String, Int32] = Map([])
  let mut roots = 0
  let mut singles = 0
  let mut mainlines = 0
  let mut shared = 0
  let mut max_depth = 0
  let shared_roots = Set([])
  for p in order {
    if p.parent == "" {
      roots += 1
      if !p.missing {
        if p.size == 1 {
          singles += 1
        } else {
          mainlines += 1
        }
      }
    } else {
      let parent = index[p.parent]
      if parent.next == p.id {
        p.path = parent.path
      }
      if parent.by != p.by {
        shared_roots.insert(p.root)
      }
    }
    if p.children.is_empty() {
      tips[p.status] = tips.get(p.status).unwrap_or(0) + 1
    }
    if p.depth > max_depth {
      max_depth = p.depth
    }
    if p.path == p.id {
      paths[p.id] = []
    }
    paths[p.path].push(p.id)
    nodes[p.id] = {
      "by": p.by,
      "topic": p.topic,
      "status": p.status,
      "root": p.root,
      "parent": p.parent,
      "line": p.path,
      "depth": p.depth,
      "children": p.children,
      "measured": p.measured,
    }
  }
  let lines : Array[Json] = []
  let mut disjoint = 0
  for p in order {
    guard p.id == p.path else { continue }
    let kind = if p.parent != "" {
      "branch"
    } else if p.missing {
      "fragment"
    } else if p.size == 1 {
      "single"
    } else {
      if shared_roots.contains(p.id) {
        shared += 1
      }
      "main"
    }
    let path = paths[p.id]
    let tip = index[path.last().unwrap()]
    let question = index[p.root].topic
    // A vocabulary change is a clue, not a finding that a question was
    // abandoned. Do not convert it into a score for the agent.
    let vocabulary = method_terms(question)
    let comparable = !vocabulary.is_empty() &&
      !method_terms(tip.topic).is_empty()
    let similarity = overlap(vocabulary, tip.topic)
    if kind == "main" && comparable && similarity == 0.0 {
      disjoint += 1
    }
    let mut last_result = Json::null()
    let mut last_drop = Json::null()
    let participants = Set([])
    for id in path {
      let step = index[id]
      participants.insert(step.by)
      if step.measured {
        last_result = Json::string(id)
      }
      if step.status == "drop" {
        last_drop = Json::string(id)
      }
    }
    lines.push({
      "kind": kind,
      "root": p.root,
      "start": p.id,
      "fork_at": p.parent,
      "path": path,
      "subtree": p.size,
      "measurements": p.results,
      "tip": tip.id,
      "tip_status": tip.status,
      "question": question,
      "current": tip.topic,
      "authors": participants.iter().collect(),
      "latest_measurement": last_result,
      "latest_drop": last_drop,
      "title_overlap": if comparable {
        Json::number(similarity)
      } else {
        Json::null()
      },
    })
  }
  let edges = []
  let activity = open_counts(papers, edges~)
  let relations : Array[Json] = []
  let mut bridges = 0
  let mut peer_methods = 0
  for edge in edges {
    let (a, b, kind) = edge
    let origin = index[a]
    let target = index[b]
    if origin.root != target.root {
      bridges += 1
    }
    if origin.by != target.by {
      peer_methods += 1
    }
    relations.push({
      "from": a,
      "to": b,
      "kind": kind,
      "cross_root": origin.root != target.root,
      "cross_line": origin.path != target.path,
      "cross_author": origin.by != target.by,
    })
  }
  let summary : Json = {
    "mode": "observe",
    "records": order.length(),
    "voices": voices.length(),
    "raw_titles": titles.length(),
    "mainlines": mainlines,
    "shared_mainlines": shared,
    "mainlines_without_shared_bigrams": disjoint,
    "singletons": singles,
    "fragments": gaps,
    "ambiguous_ids": repeated.length(),
    "fork_points": forks,
    "branches": lines.length() - roots,
    "max_depth": max_depth,
    "replies": replies,
    "peer_replies": peer_replies,
    "tip_status": tips,
    "measurements": measurements,
    "factor_replays": factors,
    "linked_factor_replays": linked_factors,
    "peer_linked_factor_replays": cross_author,
    "method_edges": edges.length(),
    "cross_root_methods": bridges,
    "cross_author_methods": peer_methods,
    "tool_reuse": if activity is { "tool_reuse": counts, .. } {
      counts
    } else {
      Json::null()
    },
  }
  { summary, lines, nodes, relations, }
}

///|
const MAYOR_PAUSE_MINUTES : Int32 = 10

///|
/// Follow only a public, uninterrupted chain of the author's own unanswered
/// questions on one tape. A sibling, a result or an external reply to the
/// branch invalidates the pause. One stable key covers the entire chain.
fn quiet_chain(
  log : Array[Json],
  who : String,
  anchor : String,
  day : String,
) -> String? {
  if anchor.is_empty() {
    return None
  }
  let mut link = anchor
  let mut oldest = ""
  let mut count = 0
  let answered = Set([])
  for i = log.length() - 1; i >= 0 && link != ""; i = i - 1 {
    guard log[i]
      is {
        "public": {
          "by": String(by),
          "day": String(date),
          "status": String(status),
          "parent": String(parent),
          "id": String(id),
          ..
        },
        ..
      } else {
      continue
    }
    if id != link {
      if parent != "" {
        answered.insert(parent)
      }
      if by == who {
        break
      }
      continue
    }
    if answered.contains(id) {
      return None
    }
    if status != "ask" || date != day || by != who {
      break
    }
    oldest = id
    link = parent
    count += 1
  }
  if count >= 3 {
    Some(sha("self-questions/" + oldest))
  } else {
    None
  }
}

///|
/// No graph or public text on disk. On-demand queries recheck visibility.
/// The resident journal is append-only while the station owns turn.lock.
priv struct ObservationCursor {
  mut seen : Int32
  mut revoked : String
  mut summary : Json
}

///|
fn observation_cursor() -> ObservationCursor {
  { seen: -1, revoked: "", summary: Json::null(), }
}

///|
async fn snapshot_commons(
  root : String,
  log : Array[Json],
  base : Int32,
  cursor : ObservationCursor,
  hybrid~ : Bool = false,
) -> Unit {
  let now = @env.now().reinterpret_as_int64() / 1000L
  let day = decision_day(root, now~)
  let file = root + "/commons/withdrawals.json"
  let revoked = if @fs.exists(file) { @fs.read_file(file).text() } else { "[]" }
  let ledger = root + "/commons/live/budget-" + day + ".json"
  let keys : Array[String] = if @fs.exists(ledger) {
    @json.from_json(read_daily(ledger))
  } else {
    []
  }
  let used = keys.length()
  let reserved = close_reservations(root, research_residents, keys, now).length()
  let limit = research_limit(root, day, base, hybrid)
  if cursor.seen != log.length() || cursor.revoked != revoked {
    let hidden : Array[String] = @json.from_json(@json.parse(revoked))
    let size = log.length()
    cursor.summary = observe_commons(public_rows(log, "", hidden)).summary
    cursor.seen = size
    cursor.revoked = revoked
  }
  let snapshot : Json = {
    "budget_scope": if hybrid {
      "cloud_decisions"
    } else {
      "all_decisions"
    },
    "day": day,
    "decisions": used,
    "close_charged": keys.filter(k => k.has_prefix("nomination-")).length(),
    "close_reserved": reserved,
    "research_remaining": (limit - used - reserved).max(0),
    "limit": limit,
    "observation": cursor.summary,
  }
  daily_dir(root + "/mayor")
  resident_write(root + "/mayor/observation.json", snapshot.stringify())
}

///|
/// A failed observer may report an error, never hold the resident write
/// lock, wake a resident, cancel its task or consume a decision.
async fn watch_commons(
  root : String,
  log : Array[Json],
  base : Int32,
  hybrid : Bool,
) -> Unit {
  let cursor = observation_cursor()
  let issue = root + "/commons/live/observation-error.txt"
  while true {
    try {
      snapshot_commons(root, log, base, cursor, hybrid~)
      if @fs.exists(issue) {
        @fs.remove(issue)
      }
    } catch {
      e => resident_write(issue, e.to_string()) catch { _ => () }
    }
    @async.sleep(30000)
  }
}
