///|
priv struct Pair {
  a : String
  b : String
  hint : String
}

///|
#derive(ToJson)
priv struct Trail {
  a : String
  b : String
  name : String
  wave : Int32
  layer : String
  url : String
  page : Int32
}

///|
priv struct Graph {
  visited : Set[String]
  trails : Array[Trail]
  names : Map[String, String]
  pairs : Array[Pair]
  baseline : String
}

///|
fn graph(data : Json) -> Graph raise {
  guard data
    is {
      "nodes": Object(nodes),
      "edges": Array(rows),
      "stats": { "date": String(day), .. },
      ..
    } else {
    fail("Missing MoonProp atlas")
  }
  let names = Map([])
  let active = Set([])
  for id, node in nodes {
    guard node is { "name": String(name), "roles": Array(roles), .. } else {
      fail("Missing role list")
    }
    names[id] = name
    if !roles.is_empty() {
      active.insert(id)
    }
  }
  let pairs : Array[Pair] = []
  let seen = Set([])
  // Prefer item disclosures to company-only rows for the same pair.
  for generic in [false, true] {
    for row in rows {
      guard row
        is { "from": String(a), "to": String(b), "item": String(hint), .. } &&
        (row is { "reporter": _, .. }) == generic &&
        (active.contains(a) || active.contains(b)) &&
        (listed(a) || listed(b)) &&
        !seen.contains(a + ">" + b) else {
        continue
      }
      guard names.contains(a) && names.contains(b) else {
        fail("Dangling edge")
      }
      seen.insert(a + ">" + b)
      let detail = match row {
        { "time": String(t), .. } => t + " 企业往来，品类未知"
        { "doc": String(y), .. } => y + "年文件 " + hint
        _ => hint
      }
      pairs.push(Pair::{ a, b, hint: detail, })
    }
  }
  guard !pairs.is_empty() else { fail("No research anchors") }
  { names, pairs, baseline: day, trails: [], visited: Set([]), }
}

///|
fn listed(id : String) -> Bool {
  id.length() == 6 && id.iter().all(c => c is ('0'..<='9'))
}

///|
#derive(FromJson, ToJson)
priv struct Route {
  side : String
  kind : String
  keyword : String
}

///|
#derive(FromJson, ToJson)
priv struct Plan {
  edge : Int32
  question : String
  left : String
  right : String
  topic : String
  terms : Array[String]
  routes : Array[Route]?
}

///|
#derive(FromJson, ToJson)
priv struct Source {
  code : String
  issuer : String
  title : String
  date : String
  url : String
  digest : String
  page : Int32
  text : String
  kind : String?
}

///|
#derive(FromJson, ToJson)
priv struct Search {
  issuer : String
  form : String
  terms : Array[String]
}

///|
#derive(FromJson, ToJson)
priv struct Check {
  query : Search
  index : String
  matches : Int32
  attempts : Int32
  failures : Int32
  hits : Array[String]
  details : Json?
}

///|
#derive(FromJson, ToJson)
priv struct Note {
  wave : Int32
  layer : String
  a : String
  b : String
  plan : Plan
  checks : Array[Check]
  state : String
  finding : String
  gap : String
  lead : String
  evidence : Array[Source]
}

///|
fn summary(n : Note, g : Graph) -> Json {
  {
    "wave": n.wave,
    "layer": n.layer,
    "relationship": g.names[n.a] + separator(g, n.a, n.b) + g.names[n.b],
    "question": n.plan.question,
    "tried": n.checks.map(c => {
      c.query.issuer +
      " " +
      c.query.form +
      " 命中" +
      c.hits.length().to_string()
    }),
    "discovered": n.checks
    .filter(c => c.details is Some(_) && !c.hits.is_empty())
    .map(c => c.query.form + " " + c.hits[0]),
    "sources": n.evidence.map(s => s.kind.unwrap_or("公告") + " " + s.title),
    "state": n.state,
    "finding": n.finding,
    "gap": n.gap,
    "lead": n.lead,
  }
}

///|
fn frontier(
  g : Graph,
  notes : Array[Note],
  layer : String,
  offset : Int32,
) -> Array[Int32] {
  let history = notes.rev()
  let mine = history.filter(n => n.layer == layer).get(0)
  let near = Set([])
  let focus = Set([])
  for n in history {
    near.insert(n.a)
    near.insert(n.b)
    if !n.lead.is_empty() {
      for id, name in g.names {
        if name == n.lead {
          near.insert(id)
        }
      }
    }
  }
  if mine is Some(last) {
    focus.insert(last.a)
    focus.insert(last.b)
  }
  let out = []
  let rest = []
  let misc = []
  let repeats = []
  let seed_count = g.pairs.length() - g.trails.length()
  for j in 0..<seed_count {
    let i = (j + offset) % seed_count
    let p = g.pairs[i]
    if g.visited.contains(layer + p.a + ">" + p.b) {
      repeats.push(i)
    } else if focus.contains(p.a) || focus.contains(p.b) {
      out.push(i)
    } else if near.contains(p.a) || near.contains(p.b) {
      rest.push(i)
    } else if !p.hint.contains("品类未知") || (listed(p.a) && listed(p.b)) {
      misc.push(i)
    }
  }
  // Every third wave also sample less connected firms and untyped counterparties.
  if offset / 29 % 3 == 2 {
    for j in 0..<seed_count {
      let i = (j + offset) % seed_count
      let p = g.pairs[i]
      if !near.contains(p.a) &&
        !near.contains(p.b) &&
        !misc.contains(i) &&
        misc.length() < 48 &&
        !repeats.contains(i) {
        misc.push(i)
      }
    }
  }
  let adjacent = out + rest
  let leads : Array[Int32] = []
  // Spread untried names across residents. Preserve freedom to follow an
  // established connection instead. Do not requeue a trail after 14 notes.
  let seat = layers.search_by(x => x == layer).unwrap()
  let mut next = 0
  for i in seed_count..<g.pairs.length() {
    let p = g.pairs[i]
    if !g.visited.contains(p.a + ">" + p.b) {
      if next % layers.length() == seat {
        leads.push(i)
      }
      next += 1
    }
  }
  let choices = leads.rev()[:leads.length().min(10)].to_owned()
  // With a different source type, revisit an unresolved link even if a
  // previous filing search was exhausted. Pair indices are local to a run.
  for n in history {
    if !n.gap.is_blank() &&
      n.state != "互证" &&
      !n.checks.any(c => c.details is Some(_) && n.layer == layer) &&
      g.pairs.search_by(p => p.a == n.a && p.b == n.b) is Some(i) &&
      !choices.contains(i) &&
      g.pairs[i].hint.contains("同页提及") == false {
      choices.push(i)
    }
  }
  for
    i in adjacent[:adjacent.length().min(28)].to_owned() +
    misc[:misc.length().min(36)].to_owned() {
    if !choices.contains(i) {
      choices.push(i)
    }
  }
  if !choices.is_empty() {
    choices
  } else if !repeats.is_empty() {
    repeats
  } else {
    [offset % g.pairs.length()]
  }
}

///|
fn describe(g : Graph, i : Int32) -> String {
  let p = g.pairs[i]
  let a = if listed(p.a) { "[上市]" } else { "" }
  let b = if listed(p.b) { "[上市]" } else { "" }
  "\{i} \{g.names[p.a]}\{a}\{separator(g,p.a,p.b)}\{g.names[p.b]}\{b}　\{p.hint}"
}

///|
fn separator(g : Graph, a : String, b : String) -> String {
  if g.trails.any(t => t.a == a && t.b == b) {
    " ↔? "
  } else {
    " → "
  }
}

///|
/// A literal name on a cited page is a new question, never a new sale.
/// Rebuild the same frontier from the append-only waves on restart.
fn expand(g : Graph, n : Note) -> Unit {
  g.visited.insert(n.a + ">" + n.b)
  g.visited.insert(n.layer + n.a + ">" + n.b)
  if n.lead.is_empty() {
    return
  }
  for s in n.evidence {
    if !s.text.contains(n.lead) || (s.code != n.a && s.code != n.b) {
      continue
    }
    let matches = [ for id, name in g.names if name == n.lead => id ]
    if matches.length() > 1 {
      return
    }
    let b = matches
      .get(0)
      .unwrap_or(
        "lead-" + n.wave.to_string() + "-" + g.trails.length().to_string(),
      )
    let a = s.code
    if a == b ||
      g.pairs.any(p => (p.a == a && p.b == b) || (p.b == a && p.a == b)) {
      return
    }
    g.names[b] = n.lead
    g.trails.push({
      a,
      b,
      name: n.lead,
      wave: n.wave,
      layer: n.layer,
      url: s.url,
      page: s.page,
    })
    g.pairs.push({
      a,
      b,
      hint: s.date + " 同页提及，是否有关、方向和内容都待核",
    })
    return
  }
}
