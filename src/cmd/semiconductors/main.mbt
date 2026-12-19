///|
let layers : Array[String] = ["产品", "工厂", "协作", "技术演化"]

///|
async fn investigate(
  h : Host,
  g : Graph,
  wave : Int32,
  layer : String,
  prior : Array[Note],
) -> Note? {
  let id = "atlas-" + wave.to_string() + "-" + layer
  let choices = frontier(
    g,
    prior,
    layer,
    (wave - 1) * 29 + layers.search_by(x => x == layer).unwrap() * 17,
  )
  let draft = ask(h, id + "-question", prompt(g, layer, choices, prior))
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
  for q in searches(g, plan, prior, layer) {
    let check = read_packet(h, q, found) catch {
      _ =>
        Check::{
          query: q,
          index: "",
          matches: 0,
          attempts: 0,
          failures: 1,
          hits: [],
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
        if (s.code == p.a || s.code == p.b) &&
          found.length() < 22 &&
          !found.any(t => t.digest == s.digest && t.page == s.page) {
          found.push(s)
        }
      }
    }
  }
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
}

///|
async fn project(file : String) -> Unit {
  if @env.get_env_var("MOONTOWN_MOONPROP_ROOT") is Some(prop) &&
    !prop.is_blank() {
    guard file.has_prefix("/") else {
      fail("Use an absolute research directory for projection")
    }
    let result = @shell.Cmd("moon", [
      "-C", prop, "run", "tools/datasets", "--", "semiconductors", "project", file,
    ]).output(timeout_ms=60000)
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
async fn run(args : Array[String]) -> Unit {
  guard args is [atlas, root, find, epoch, home, session, count] else {
    fail(
      "semiconductors ATLAS.json PRIVATE_ROOT DATASET_BIN YYYY-MM-DD HOME SESSION TARGET",
    )
  }
  let watch = count == "watch"
  let target = if watch { 0 } else { @string.parse_int(count) }
  guard watch || target > 0 else {
    fail("Use a positive absolute target or watch")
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
    { baseline: g.baseline, epoch, completed: 0, notes: [], }
  }
  guard g.baseline == journal.baseline && epoch >= journal.epoch else {
    fail("Check baseline and cache date")
  }
  for n in journal.notes {
    expand(g, n)
  }
  if !watch && target <= journal.completed {
    if @fs.exists(path) {
      project(path)
    }
    println("已完成 \{journal.completed} 轮")
    return
  }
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
  guard @fs.exists(find) && @fs.exists(session) else {
    fail("Missing MoonFind or session executable")
  }
  let h : Host = { root, find, epoch, home, session, model, }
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
    let before = completed
    @field.explore(
      layers,
      all,
      completed~,
      target=if watch { completed + 1 } else { target },
      paused=() => @fs.exists(root + "/pause"),
      speak=(wave, layer, prior) => {
        investigate(h, g, wave, layer, prior) catch {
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
          { baseline: g.baseline, epoch, completed: wave, notes: all, },
          g,
        )
        project(path)
        for n in notes {
          println(summary(n, g).stringify())
        }
      },
    )
    if !watch || before == completed || quiet >= 3 {
      break
    }
    for _ in 0..<60 {
      if @fs.exists(root + "/pause") {
        return
      }
      @async.sleep(5000)
    }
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
