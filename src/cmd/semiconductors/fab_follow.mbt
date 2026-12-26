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
  learning : Json?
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
    learning: r.learning,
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
  let gaps = fab_recovery(seeds, waves)
  let answered = Set::from_array(
    waves
    .map(w => w.facts)
    .flatten()
    .filter(f => f.field != "差异")
    .map(f => f.row),
  )
  let pending = seeds.filter(s => !answered.contains(s.row))
  if !pending.is_empty() {
    gaps.push({
      via: "原图待补证 · 交叉查证",
      issuer: "",
      form: "批量查证",
      terms: pending.map(s => s.name),
      rows: pending.map(s => s.row),
    })
  }
  if prev.checks.any(c => c.query.form == "环评" && c.pages > 0) &&
    !prev.checks.any(c => c.query.via.has_prefix("选址复读")) {
    let known = Set::from_array(located.map(f => f.row))
    for c in prev.checks {
      if c.query.form == "环评" &&
        c.pages > 0 &&
        c.query.rows.any(r => !known.contains(r)) {
        queue.push(fab_reread(c.query))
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
    // Site follow-up must not displace independent upstream and downstream
    // reads. They also provide the simultaneous baseline for MoonFind.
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
    fab_neighbors(g, makers, queries, supply, offer)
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
  gaps + queue
}

///|
/// When a first-tier frontier is exhausted, follow edges in the same
/// direction through peers whose filings we have actually read. The path
/// explains a search, never an asserted relationship with the final fab.
fn fab_neighbors(
  g : Graph,
  makers : Set[String],
  checks : Array[FabCheck],
  supply : Bool,
  offer : (FabQuery) -> Unit,
) -> Unit {
  let tried = Set([])
  let read = Set([])
  for c in checks {
    if c.query.form == "年度报告" {
      tried.insert(c.query.issuer)
      if c.pages > 0 {
        read.insert(c.query.issuer)
      }
    }
  }
  let paths = Map([])
  let edges : Map[String, Array[String]] = Map([])
  let queue = makers.to_array()
  for id in queue {
    paths[id] = g.names[id]
  }
  for p in g.pairs {
    let (from, peer) = if supply { (p.b, p.a) } else { (p.a, p.b) }
    if listed(peer) {
      if !edges.contains(from) {
        edges[from] = []
      }
      edges[from].push(peer)
    }
  }
  let mut count = 0
  for i = 0; i < queue.length(); i = i + 1 {
    let id = queue[i]
    for peer in edges.get(id).unwrap_or([]) {
      if paths.contains(peer) {
        continue
      }
      let path = if supply {
        g.names[peer] + " → " + paths[id]
      } else {
        paths[id] + " → " + g.names[peer]
      }
      paths[peer] = path
      if read.contains(peer) {
        queue.push(peer)
      }
      if tried.contains(peer) {
        continue
      }
      offer({
        via: (if supply { "上游" } else { "下游" }) + " · " + path,
        issuer: peer,
        form: "年度报告",
        terms: [
          g.names[id],
          "晶圆厂",
          "晶圆制造",
          "代工",
          "产线",
          "万片",
          "投产",
        ],
        rows: [],
      })
      count += 1
      if count == 2 {
        return
      }
    }
  }
}

///|
fn fab_reread(q : FabQuery) -> FabQuery {
  // A changed question reuses the raw capture without replaying its old
  // short excerpt. A new "via" label alone does not change the packet.
  {
    ..q,
    via: "选址复读 · " + q.issuer,
    terms: [
      q.terms[0],
      q.terms[1],
      "建设地点",
      "厂址",
      "位于",
      "厂区",
      "建设规模",
      "生产线",
    ],
  }
}

///|
/// Follow a proposed plant into later filings without assigning a permit
/// to a production line. Revisit index-only matches on a separate route.
fn fab_recovery(
  seeds : Array[FabSeed],
  waves : Array[FabWave],
) -> Array[FabQuery] {
  let checks = waves.map(w => w.checks).flatten()
  let facts = waves.rev().map(w => w.facts).flatten()
  let follow : Array[FabQuery] = []
  let attachments : Array[FabQuery] = []
  let compare : Array[Int32] = []
  let retried = Set([])
  for f in facts {
    guard f.row >= 0 &&
      f.source.kind == Some("环评") &&
      !retried.contains(f.row) else {
      continue
    }
    retried.insert(f.row)
    if facts.any(x => x.row == f.row && x.scope is ("量产" | "停止")) {
      continue
    }
    let s = seeds[f.row]
    let place = if s.name.has_prefix(s.city) { s.name } else { s.city + s.name }
    if compare.length() < 8 &&
      !checks.any(c => {
        c.query.form == "投产复查" && c.query.rows.contains(f.row)
      }) {
      compare.push(f.row)
    }
    if attachments.length() < 2 &&
      !checks.any(c => {
        c.query.via.has_prefix("附件复查") && c.query.rows.contains(f.row)
      }) &&
      !facts.any(x => {
        x.row == f.row &&
        x.source.kind == Some("环评") &&
        x.source.url.to_lower().has_suffix(".pdf")
      }) {
      attachments.push({
        issuer: s.city + s.name,
        via: "附件复查 · " + place,
        form: "环评",
        terms: [
          s.name,
          s.city,
          "建设内容",
          "实际建设",
          "生产规模",
          "生产工艺",
          "产能",
          "投产",
        ],
        rows: [s.row],
      })
    }
    for kind in ["环保验收", "排污许可"] {
      if checks.any(c => c.query.form == kind && c.query.rows.contains(f.row)) {
        continue
      }
      follow.push({
        issuer: s.city + s.name,
        via: "投产追查 · " + place,
        form: kind,
        terms: [
          s.name,
          s.city,
          "生产地址",
          "生产线",
          "验收",
          "排污许可",
          "投产",
        ],
        rows: [s.row],
      })
      break
    }
    if follow.length() >= 3 {
      break
    }
  }
  let extra = []
  for c in checks {
    let q = c.query
    // Only the single-name search has a retryable disclosure index.
    // A batch with no endorsed reader already has its own recovery path.
    if !q.via.has_prefix("原图 · ") ||
      c.matches == 0 ||
      c.pages != 0 ||
      checks.any(p => {
        p.query.via.has_prefix("索引复查") && p.query.form == q.form
      }) ||
      q.rows.iter().all(r => facts.any(f => f.row == r && f.field != "差异")) {
      continue
    }
    extra.push({ ..q, via: "索引复查 · " + q.terms[1], })
    if extra.length() >= 4 {
      break
    }
  }
  if !compare.is_empty() {
    follow.push({
      issuer: "",
      via: "已读文档 · 对照项目进度",
      form: "投产复查",
      terms: compare.map(r => seeds[r].name),
      rows: compare,
    })
  }
  attachments + follow + extra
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
      seeds~,
      prior=journal.waves,
    )
    if reads.any(r => r.query.form == "批量查证" && r.learning is None) {
      fail(
        "MoonFind could not complete the outstanding questions. Retry this round.",
      )
    }
    // A completed experiment with no hits still needs a zero-yield review.
    // Unavailable transport without a decision receipt remains retryable.
    guard reads.any(r => {
        !r.sources.is_empty() ||
        r.learning
        is Some(
          { "inspection": { "session": String(_), "route": String(_), .. }, .. },
        )
      }) ||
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
    fab_report(h, journal.waves, wave, reads)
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
