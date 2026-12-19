///|
#derive(FromJson, ToJson)
priv struct FabCheck {
  query : FabQuery
  index : String
  matches : Int32
  attempts : Int32
  failures : Int32
  documents : Array[String]
  pages : Int32
}

///|
#derive(FromJson, ToJson)
priv struct FabWave {
  day : String
  checks : Array[FabCheck]
  facts : Array[FabFact]
  leads : Array[FabLead]
  rejected : Int32
}

///|
#derive(FromJson, ToJson)
priv struct FabJournal {
  atlas : String
  graph : String
  waves : Array[FabWave]
}

///|
fn fab_check(r : FabRead) -> FabCheck {
  {
    query: r.query,
    index: r.index,
    matches: r.matches,
    attempts: r.attempts,
    failures: r.failures,
    documents: Set::from_array(r.sources.map(s => s.digest)).to_array(),
    pages: r.sources.length(),
  }
}

///|
/// Follow only names read in documents or already present in an edge.
/// Read both sides even when the highest-degree peers are all suppliers.
fn fab_next(
  g : Graph,
  seeds : Array[FabSeed],
  waves : Array[FabWave],
) -> Array[FabQuery] {
  let visited = Set([])
  let makers = Set([])
  let queue : Array[FabQuery] = []
  let queries = waves.map(w => w.checks).flatten()
  for c in queries {
    visited.insert((c.query.issuer, c.query.form))
    if c.query.via.has_prefix("制造环节") {
      makers.insert(c.query.issuer)
    }
  }
  fn offer(q : FabQuery) -> Unit {
    if !visited.contains((q.issuer, q.form)) {
      visited.insert((q.issuer, q.form))
      queue.push(q)
    }
  }
  // Re-open a substantially larger local archive when address evidence lags.
  let since = queries
    .rev()
    .search_by(c => c.query.form == "厂址复查")
    .unwrap_or(queries.length())
  let located = waves
    .map(w => w.facts)
    .flatten()
    .filter(f => f.field == "厂址")
  // When environmental documents have yielded plant evidence, spend the
  // next wave on the remaining location gaps and re-read the specific
  // projects whose process details were found without their site.
  let prev = waves.last().unwrap()
  let active = prev.facts.filter(f => {
    f.source.kind is Some("环评") && f.row >= 0
  })
  if !active.is_empty() &&
    !prev.checks.any(c => c.query.via.has_prefix("选址复读")) {
    let known = Set::from_array(located.map(f => f.row))
    for c in prev.checks {
      if c.query.form == "环评" &&
        active.any(f => c.query.rows.contains(f.row) && !known.contains(f.row)) {
        queue.push({ ..c.query, via: "选址复读 · " + c.query.issuer, })
      }
    }
    let candidates = seeds.copy()
    let progress = waves.map(w => w.facts).flatten()
    fn score(s : FabSeed) -> Int32 {
      let evidence = progress.filter(f => f.row == s.row)
      let known_fields = Set::from_array(evidence.map(f => f.field)).length()
      if s.sizes.is_empty() {
        return -1
      }
      known_fields * 2 + s.name.length().min(4)
    }
    candidates.sort_by((a, b) => score(b).compare(score(a)))
    for s in candidates {
      if known.contains(s.row) || s.sizes.is_empty() {
        continue
      }
      let place = s.city + s.name
      offer({
        via: "环评 · " + place,
        issuer: place,
        form: "环评",
        terms: [s.name, s.city, "生产线", "晶圆", "建设地点"],
        rows: [s.row],
      })
      if queue.length() >= 8 {
        break
      }
    }
    if !queue.is_empty() {
      return queue
    }
  }
  if since >= 24 && located.length() < seeds.length() {
    queue.push({
      via: "已读文档 · 生产地点",
      issuer: "",
      form: "厂址复查",
      terms: [
        "晶圆厂", "英寸", "晶圆制造", "芯片制造", "功率半导体",
        "晶圆代工", "8吋", "12吋",
      ],
      rows: [],
    })
  }
  for supply in [true, false] {
    let before = queue.length()
    for pair in g.pairs {
      let (peer, fab) = if supply { (pair.a, pair.b) } else { (pair.b, pair.a) }
      if !makers.contains(fab) || makers.contains(peer) || !listed(peer) {
        continue
      }
      let via = (if supply { "上游" } else { "下游" }) +
        " · " +
        g.names[pair.a] +
        " → " +
        g.names[pair.b]
      offer({
        via,
        issuer: peer,
        form: "年度报告",
        terms: [
          g.names[fab],
          "晶圆厂",
          "晶圆制造",
          "代工",
          "产线",
          "万片",
          "投产",
        ],
        rows: [],
      })
      if queue.length() - before >= 2 {
        break
      }
    }
  }
  // Give a clue identified by the readers priority over a generic synonym.
  let leads = waves.rev().map(w => w.leads).flatten()
  let rank : Map[String, Int32] = Map([])
  let new_sites = waves.map(w => w.facts).flatten().filter(f => f.row == -1)
  for lead in leads {
    let count = rank.get(lead.term).unwrap_or(0)
    let new_line = new_sites.any(f => {
      f.source.digest == lead.source.digest &&
      (f.site.contains(lead.term) || f.source.text.contains(lead.term))
    })
    let peer = queries.any(c => {
      c.documents.contains(lead.source.digest) &&
      (
        c.query.via.has_prefix("供需") ||
        c.query.via.has_prefix("上游") ||
        c.query.via.has_prefix("下游")
      )
    })
    rank[lead.term] = count +
      1 +
      (if peer { 4 } else { 0 }) +
      (if new_line { 2 } else { 0 })
  }
  leads.sort_by((a, b) => rank[b.term].compare(rank[a.term]))
  let before = queue.length()
  for lead in leads {
    if lead.term.iter().any(c => c is ('/' | '\\' | '\r' | '\n' | ':' | '@')) {
      continue
    }
    let word = lead.term
    let terms = [
      word, "晶圆", "生产线", "万片", "产能", "投产", "工艺", "厂区",
    ]
    offer({
      via: "追读 · " + lead.source.issuer + " → " + word,
      issuer: "",
      form: word,
      terms,
      rows: [],
    })
    if queue.length() - before >= 6 {
      break
    }
  }
  // Ask a separate channel for project addresses when filings cannot locate a line.
  let mapped = Set::from_array(located.map(f => f.row))
  let start = queue.length()
  for s in seeds {
    if mapped.contains(s.row) {
      continue
    }
    let place = s.city + s.name
    if !queries.any(c => c.query.rows.contains(s.row) && c.pages == 0) {
      continue
    }
    offer({
      via: "环评 · " + place,
      issuer: place,
      form: "环评",
      terms: [s.name, s.city, "生产线", "晶圆", "建设地点"],
      rows: [s.row],
    })
    if queue.length() - start >= 3 {
      break
    }
  }
  for c in queries {
    if c.pages != 0 || !c.query.via.has_prefix("制造环节") {
      continue
    }
    let name = g.names[c.query.issuer]
    offer({ ..c.query, form: "招股说明书", via: "补查 · " + name, })
    if queue.length() >= 16 {
      break
    }
  }
  queue
}

///|
fn fab_merge(
  day : String,
  reads : Array[FabRead],
  notes : Array[FabNotes],
  prior : Array[FabWave],
) -> FabWave {
  let seen = Set([])
  let leads : Array[FabLead] = []
  let facts = []
  let mut rejected = 0
  for wave in prior {
    for f in wave.facts {
      seen.insert(
        (f.source.digest, f.source.page, f.row, f.field, f.source.text),
      )
    }
  }
  for note in notes {
    rejected += note.rejected
    for fact in note.facts {
      let key = (
        fact.source.digest,
        fact.source.page,
        fact.row,
        fact.field,
        fact.source.text,
      )
      if seen.contains(key) {
        continue
      }
      seen.insert(key)
      facts.push(fact)
    }
    for lead in note.leads {
      if !leads.any(old => old.term == lead.term) {
        leads.push(lead)
      }
    }
  }
  { day, checks: reads.map(fab_check), facts, leads, rejected, }
}

///|
async fn fab_study(
  h : Host,
  prop : String,
  mode : String,
  g : Graph,
  seeds : Array[FabSeed],
  queries : Array[FabQuery],
) -> Unit {
  let scan = mode == "scan"
  let target = if scan { 0 } else { @string.parse_int(mode) }
  guard scan || target > 0 else {
    fail("Use fabs:scan or fabs:<cumulative round>")
  }
  let journal_path = h.root + "/fabs.json"
  let released = prop + "/docs/project/cn-semiconductors/fab-research.json"
  let base = fab_key(Json(seeds).stringify())
  let seed = if @fs.exists(journal_path) { journal_path } else { released }
  let journal : FabJournal = if @fs.exists(seed) {
    @json.from_json(@json.parse(@fs.read_file(seed).text()))
  } else {
    { atlas: base, graph: g.baseline, waves: [], }
  }
  guard journal.atlas == base &&
    journal.graph == g.baseline &&
    journal.waves.iter().all(w => w.day <= h.epoch) else {
    fail("Check the wafer atlas, supply graph and observation date")
  }
  if scan {
    let reads = fab_batch(h, queries, "map")
    println(
      "原图 \{seeds.length()} 条 · 查询 \{reads.length()} 次 · 命中 \{reads.filter(r=> !r.sources.is_empty()).length()} 次",
    )
    return
  }
  while journal.waves.length() < target {
    if @fs.exists(h.root + "/pause") {
      fail("Fab study paused")
    }
    let n = journal.waves.length() + 1
    let requests = if n == 1 {
      queries
    } else {
      fab_next(g, seeds, journal.waves)
    }
    if requests.is_empty() {
      println("暂无新线索")
      break
    }
    let reads = fab_batch(
      h,
      requests,
      if n == 1 {
        "map"
      } else {
        n.to_string()
      },
    )
    guard reads.any(r => !r.sources.is_empty()) ||
      reads.iter().all(r => r.failures == 0) else {
      fail("No readable sources, retry this round")
    }
    let notes = if n == 1 {
      // The two lanes are stable even when a long issuer report stalls.
      fab_review(h, seeds, reads.filter(r => r.query.rows.is_empty())) +
      fab_review(h, seeds, reads.filter(r => !r.query.rows.is_empty()))
    } else {
      fab_review(h, seeds, reads)
    }
    let wave = fab_audit(
      h,
      seeds,
      reads,
      fab_merge(h.epoch, reads, notes, journal.waves),
    )
    journal.waves.push(wave)
    fab_write(journal_path, Json(journal))
    println(
      "第 \{n} 轮 · \{reads.length()} 次检索 · \{wave.facts.length()} 项摘录 · \{wave.leads.length()} 条待查",
    )
  }
  if journal.waves.is_empty() {
    fail("No completed study")
  }
  if !@fs.exists(journal_path) {
    fab_write(journal_path, Json(journal))
  }
  let project = @shell.Cmd("node", [
    prop + "/docs/project/cn-semiconductors/build-fabs.mjs",
    "--publish",
    journal_path,
  ]).output(timeout_ms=30000)
  if project.exit_code() != 0 {
    fail("MoonProp: " + project.stderr())
  }
  println("晶圆厂研究 " + journal_path)
}
