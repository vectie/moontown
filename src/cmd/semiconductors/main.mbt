///|
let layers : Array[String] = ["产品", "工厂", "协作", "技术演化"]

///|
async fn investigate(
  h : Host,
  g : Graph,
  wave : Int32,
  layer : String,
  prior : Array[Note],
  archive : Array[Note],
  origins : Array[Origin],
) -> Note? {
  let id = "atlas-" + wave.to_string() + "-" + layer
  let choices = frontier(
    g,
    prior,
    layer,
    (wave - 1) * 29 + layers.search_by(x => x == layer).unwrap() * 17,
  )
  let (gaps, weak) = coverage(g, layer, archive, choices, origins)
  let draft = ask(
    h,
    id + "-question",
    prompt(g, layer, choices, prior, gaps, weak),
  )
  if draft is { "stop": true, .. } {
    return None
  }
  let plan : Plan = @json.from_json(draft)
  guard choices.contains(plan.edge) &&
    plan.terms.length() is (1..<=6) &&
    plan.terms.iter().all(s => s.trim().length() is (2..<=32)) &&
    !plan.question.is_blank() else {
    fail("Invalid proposal")
  }
  let p = g.pairs[plan.edge]
  let found = []
  let checks = []
  let requests : Array[(Search, Json?)] = []
  for route in plan.routes.unwrap_or([]) {
    guard requests.length() < 2 &&
      route.kind
      is ("产品目录"
      | "客户认证"
      | "环评"
      | "招投标"
      | "专利"
      | "论文") &&
      route.side is ("左" | "右") else {
      continue
    }
    let who = if route.side == "左" { p.a } else { p.b }
    let q : Search = { issuer: who, form: route.kind, terms: plan.terms, }
    requests.push(
      (
        q,
        Some({
          "issuer": who,
          "subject": g.names[who],
          "kind": route.kind,
          "topic": route.keyword,
          "terms": q.terms,
        }),
      ),
    )
  }
  // Spend at most one additional lookup on an underexplored channel.
  // The resident chooses the pair and the first one or two routes.
  if !requests.any(r => r.0.form == weak) {
    let who = [p.a, p.b].filter(id => listed(id))
    if !who.is_empty() {
      let first = who.get(wave % who.length()).unwrap()
      let target = who
        .iter()
        .find_first(id => {
          !archive.any(n => {
            n.checks.any(c => c.query.issuer == id && c.query.form == weak)
          })
        })
        .unwrap_or(first)
      let q : Search = { issuer: target, form: weak, terms: plan.terms, }
      requests.push(
        (
          q,
          Some({
            "issuer": target,
            "subject": g.names[target],
            "kind": weak,
            "topic": "",
            "terms": q.terms,
          }),
        ),
      )
    }
  }
  for q in searches(g, plan, prior, layer) {
    requests.push((q, None))
  }
  for (q, request) in requests {
    let check = read_packet(h, q, found, request) catch {
      _ =>
        Check::{
          query: q,
          index: "",
          matches: 0,
          attempts: 0,
          failures: 1,
          hits: [],
          details: request.map(r => {
            ({ "request": r, "documents": [], "reused": [] } : Json)
          }),
        }
    }
    checks.push(check)
  }
  let empty : Note = {
    wave,
    layer,
    a: p.a,
    b: p.b,
    plan,
    checks,
    state: "未找到",
    finding: "",
    gap: plan.question,
    lead: "",
    evidence: [],
  }
  if found.is_empty() {
    return Some(
      if checks.any(c => c.failures > 0) {
        { ..empty, state: "读取不全", }
      } else {
        empty
      },
    )
  }
  // Re-open relevant earlier pages to let residents compare dated observations.
  for old in prior.rev() {
    if old.a == p.a || old.b == p.b || old.a == p.b || old.b == p.a {
      for s in old.evidence {
        if (s.code == p.a || s.code == p.b || (old.a == p.a && old.b == p.b)) &&
          found.length() < 22 &&
          !found.any(t => t.digest == s.digest && t.page == s.page) {
          found.push(s)
        }
      }
    }
  }
  // Keep the two enterprises and new independent sources together in
  // short context. A long filing must not crowd out new field material.
  let selected = found.filter(s => s.kind is None)
  let external = found.filter(s => s.kind is Some(_))
  found.clear()
  found.append(selected[:selected.length().min(9)].to_owned())
  found.append(external)
  let review : Review = @json.from_json(
    ask(
      h,
      id + "-check",
      review_prompt(layer, describe(g, plan.edge), plan.question, found),
    ),
  ) catch {
    _ => return Some({ ..empty, state: "复核中断", })
  }
  let (state, evidence, lead) = assess(review, found)
  Some({
    ..empty,
    state,
    finding: if evidence.is_empty() {
      ""
    } else {
      review.finding
    },
    gap: review.gap,
    lead,
    evidence,
  })
}

///|
#derive(ToJson, FromJson)
priv struct Journal {
  baseline : String
  epoch : String
  completed : Int32
  notes : Array[Note]
  product : Product?
}

///|
async fn project(file : String) -> Unit {
  if @env.get_env_var("MOONTOWN_MOONPROP_ROOT") is Some(prop) &&
    !prop.is_blank() {
    guard file.has_prefix("/") else {
      fail("Use an absolute research directory for projection")
    }
    let output = if @env.get_env_var("MOONTOWN_CHIPS_PREVIEW") is Some(dir) &&
      !dir.is_blank() {
      ["preview", file, dir]
    } else {
      ["project", file]
    }
    let result = @shell.Cmd(
      "moon",
      ["-C", prop, "run", "tools/datasets", "--", "semiconductors"] + output,
    ).output(timeout_ms=60000)
    if result.exit_code() != 0 {
      fail("MoonProp projection: " + result.stderr())
    }
  }
}

///|
async fn save(file : String, j : Journal, g : Graph) -> Unit {
  let data = Json(j)
  if data is Object(fields) {
    fields["trails"] = Json(g.trails)
  }
  @fs.write_file(
    file + ".part",
    data.stringify(indent=2) + "\n",
    permission=0o600,
  )
  @fs.rename(file + ".part", file, replace=true)
}

///|
async fn primary_model(home : String) -> String {
  guard @json.parse(
      @fs.read_file(home + "/.moonsuite/products/moonclaw/moonclaw.json").text(),
    )
    is {
      "agents": {
        "defaults": { "model": { "primary": String(model), .. }, .. },
        ..
      },
      ..
    } else {
    fail("Missing MoonClaw session configuration")
  }
  model
}

///|
async fn run(args : Array[String]) -> Unit {
  if args is ["blind-review", .. rest] {
    blind_review(rest.to_owned())
    return
  }
  if args is ["blind-verify", .. rest] {
    blind_verify(rest.to_owned())
    return
  }
  if args is ["blind", .. rest] {
    blind_run(rest.to_owned())
    return
  }
  guard args is [atlas, root, find, epoch, home, session, count] else {
    fail(
      "semiconductors ATLAS.json PRIVATE_ROOT DATASET_BIN YYYY-MM-DD HOME SESSION TARGET",
    )
  }
  if count.strip_prefix("fabs:") is Some(mode) {
    let prop = @env.get_env_var("MOONTOWN_MOONPROP_ROOT").unwrap_or("")
    guard !prop.is_blank() && @fs.exists(find) else {
      fail("Expected MoonProp root and MoonFind")
    }
    @fs.mkdir(root, recursive=true, allow_exist=true, permission=0o700)
    let lock = @fs.open(
      root + "/fabs.lock",
      mode=ReadWrite,
      create_mode=OpenOrCreate,
      permission=0o600,
    )
    defer lock.close()
    guard lock.try_lock(Exclusive) else { fail("Fab study already running") }
    let model = if mode == "scan" { "" } else { primary_model(home) }
    fab_run(
      { root, find, epoch, home, session, model, },
      @json.parse(@fs.read_file(atlas).text()),
      prop,
      mode.to_owned(),
    )
    return
  }
  let focus = count.has_prefix("product:")
  let mode = if focus { count[8:].to_owned() } else { count }
  if focus && mode == "watch" {
    fail("Use product:follow or product:<round>")
  }
  let follow = mode == "follow"
  let watch = mode == "watch" || follow
  let archive = focus && (mode == "inventory" || mode == "study")
  let target = if watch || archive { 0 } else { @string.parse_int(mode) }
  guard watch || target > 0 || (focus && target == 0) else {
    fail("Use a positive absolute target, watch or follow")
  }
  let g = graph(@json.parse(@fs.read_file(atlas).text()))
  @fs.mkdir(root, recursive=true, allow_exist=true, permission=0o700)
  let lock = @fs.open(
    root + "/station.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
    permission=0o600,
  )
  defer lock.close()
  guard lock.try_lock(Exclusive) else { fail("Station already running") }
  let path = root + "/research.json"
  // A new local cache should continue the published study, even on a new machine.
  let published = @env.get_env_var("MOONTOWN_MOONPROP_ROOT").unwrap_or("")
  let seed = if !@fs.exists(path) && !published.is_blank() {
    published + "/docs/project/cn-semiconductors/research.json"
  } else {
    path
  }
  let journal : Journal = if @fs.exists(seed) {
    @json.from_json(@json.parse(@fs.read_file(seed).text()))
  } else {
    { baseline: g.baseline, epoch, completed: 0, notes: [], product: None, }
  }
  guard g.baseline == journal.baseline && epoch >= journal.epoch else {
    fail("Check baseline and cache date")
  }
  for n in journal.notes {
    expand(g, n)
  }
  let reached = if focus {
    journal.product.map(p => p.rounds).unwrap_or(-1)
  } else {
    journal.completed
  }
  if !archive && !watch && target <= reached {
    if !@fs.exists(path) {
      save(path, journal, g)
    }
    project(path)
    println("已完成 \{reached} 轮")
    return
  }
  let model = primary_model(home)
  guard @fs.exists(find) && @fs.exists(session) else {
    fail("Missing MoonFind or session executable")
  }
  let origin_seed = published + "/docs/project/cn-semiconductors/origins.json"
  let cache = root + "/find/origins"
  if !archive &&
    !published.is_blank() &&
    @fs.exists(origin_seed) &&
    !@fs.exists(cache + "/catalog.json") {
    @fs.mkdir(cache, recursive=true, allow_exist=true, permission=0o700)
    @fs.write_file(
      cache + "/catalog.json",
      @fs.read_file(origin_seed).text(),
      permission=0o600,
    )
  }
  let references = published + "/docs/project/cn-semiconductors/references.json"
  if !archive &&
    !published.is_blank() &&
    @fs.exists(references) &&
    !@fs.exists(cache + "/references.json") {
    @fs.mkdir(cache, recursive=true, allow_exist=true, permission=0o700)
    @fs.write_file(
      cache + "/references.json",
      @fs.read_file(references).text(),
      permission=0o600,
    )
  }
  if focus {
    let h : Host = { root, find, epoch, home, session, model, }
    if @fs.exists(root + "/pause") {
      return
    }
    let product = if journal.product is Some(p) {
      p
    } else {
      let selection = choose(h, g, journal.notes)
      println(Json(selection).stringify())
      let p : Product = {
        selection,
        steps: [],
        rounds: 0,
        links: None,
        inventory: None,
        study: None,
      }
      save(path, { ..journal, epoch, product: Some(p), }, g)
      p
    }
    println("产品 " + product.selection.model)
    if archive {
      let revised = inventory(h, product, study=mode == "study")
      save(path, { ..journal, epoch, product: Some(revised), }, g)
      project(path)
      return
    }
    for i, t in product.steps {
      product.steps[i] = qualify(product, t)
    }
    follow_product(h, path, g, journal, product, target, follow)
    return
  }
  let mut day = epoch
  let all = journal.notes
  let seen = Set([])
  for n in all {
    for s in n.evidence {
      seen.insert(s.digest)
    }
  }
  let mut completed = journal.completed
  let mut quiet = 0
  for ;; {
    if @fs.exists(root + "/pause") {
      break
    }
    if follow {
      let clock = @shell.Cmd("date", ["+%F"]).output(timeout_ms=5000)
      clock.check()
      let stamp = clock.stdout().trim().to_owned()
      if stamp > day && stamp.length() == 10 {
        day = stamp
      }
    }
    let h : Host = { root, find, epoch: day, home, session, model, }
    let before = completed
    let origins = catalog(h) catch {
      e => {
        @stdio.stderr.write("MoonFind 数据目录不可用 \{e}\n")
        []
      }
    }
    @field.explore(
      layers,
      all,
      completed~,
      target=completed + 1,
      paused=() => @fs.exists(root + "/pause"),
      speak=(wave, layer, prior) => {
        investigate(h, g, wave, layer, prior, all, origins) catch {
          e => {
            @stdio.stderr.write("\{layer} 调研中断 \{e}\n")
            None
          }
        }
      },
      publish=(wave, notes) => {
        if notes.is_empty() {
          println("没有新问题或所有会话中断")
          return
        }
        completed = wave
        let start = seen.length()
        for n in notes {
          for s in n.evidence {
            seen.insert(s.digest)
          }
        }
        quiet = if seen.length() == start { quiet + 1 } else { 0 }
        all.append(notes)
        for n in notes {
          expand(g, n)
        }
        save(
          path,
          {
            baseline: g.baseline,
            epoch: day,
            completed: wave,
            notes: all,
            product: journal.product,
          },
          g,
        )
        project(path)
        for n in notes {
          println(summary(n, g).stringify())
        }
      },
    )
    if !follow &&
      (
        before == completed ||
        (!watch && completed >= target) ||
        (watch && quiet >= 3)
      ) {
      break
    }
    if !watch {
      continue
    }
    let minutes = interval_minutes(follow, before == completed, quiet)
    println("已完成 \{completed} 轮，\{minutes} 分钟后继续")
    for _ in 0..<(minutes * 12) {
      if @fs.exists(root + "/pause") {
        return
      }
      @async.sleep(5000)
    }
  }
}

///|
fn interval_minutes(follow : Bool, silent : Bool, quiet : Int32) -> Int32 {
  if !follow {
    5
  } else if silent || quiet >= 3 {
    360
  } else {
    30
  }
}

///|
async fn main {
  run(@env.args()[1:].to_owned()) catch {
    e => {
      @stdio.stderr.write("MoonTown: \{e}\n")
      @env.exit(1)
    }
  }
}
