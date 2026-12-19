///|
#derive(FromJson)
priv struct Origin {
  issuer : String
  kind : String
  title : String
}

///|
async fn catalog(h : Host) -> Array[Origin] {
  let r = @shell.Cmd(h.find, [h.root + "/find", "origins"]).output(
    timeout_ms=15000,
    max_output_bytes=3000000,
  )
  r.check()
  @json.from_json(@json.parse(r.stdout()))
}

///|
/// The conversation remembers fourteen turns. Reach back into the full
/// ledger to recover neglected questions, without feeding it all to the model.
fn coverage(
  g : Graph,
  layer : String,
  archive : Array[Note],
  choices : Array[Int32],
  origins : Array[Origin],
) -> (String, String) {
  let kinds = match layer {
    "产品" => ["产品目录", "招投标"]
    "工厂" => ["环评", "招投标"]
    "协作" => ["客户认证", "招投标"]
    _ => ["论文", "专利"]
  }
  let scores = Map([])
  let last = Map([])
  let tried = Set([])
  let covered = Set([])
  for k in kinds {
    scores[k] = 0
  }
  for n in archive {
    last[n.a + ">" + n.b] = n.wave
    for c in n.checks {
      if scores.contains(c.query.form) {
        scores[c.query.form] += if c.hits.is_empty() { 1 } else { 4 }
        tried.insert(c.query.issuer + "/" + c.query.form)
        if n.layer == layer && !c.hits.is_empty() {
          covered.insert(c.query.issuer + "/" + c.query.form)
        }
      }
    }
  }
  let weak = if scores[kinds[0]] <= scores[kinds[1]] {
    kinds[0]
  } else {
    kinds[1]
  }
  let turn = archive.last().map(n => n.wave).unwrap_or(0)
  let options = []
  let seen = Set([])
  for n in archive.rev() {
    let key = n.a + ">" + n.b
    if n.layer != layer ||
      n.gap.is_blank() ||
      seen.contains(key) ||
      n.state == "互证" {
      continue
    }
    let reusable = origins.filter(o => {
      (o.issuer == n.a || o.issuer == n.b) &&
      kinds.contains(o.kind) &&
      !covered.contains(o.issuer + "/" + o.kind)
    })
    if reusable.is_empty() && last[key] + 2 > turn {
      continue
    }
    seen.insert(key)
    let remaining = [n.a, n.b].filter(id => {
      listed(id) && !tried.contains(id + "/" + weak)
    })
    if remaining.is_empty() && reusable.is_empty() {
      continue
    }
    let priority = remaining.length() * 3 +
      (if n.evidence.is_empty() { 0 } else { 1 })
    options.push(
      (priority + (if reusable.is_empty() { 0 } else { 10 }), n, reusable),
    )
    if options.length() >= 40 {
      break
    }
  }
  options.sort_by((a, b) => b.0.compare(a.0))
  let out = []
  for (_, n, reusable) in options {
    guard g.pairs.search_by(p => p.a == n.a && p.b == n.b) is Some(index) else {
      continue
    }
    if !choices.contains(index) {
      choices.push(index)
    }
    let extra = reusable
      .get(0)
      .map(o => {
        " MoonFind有可复查的" +
        g.names[o.issuer] +
        o.kind +
        "《" +
        o.title +
        "》，优先用该资料补证。"
      })
      .unwrap_or("")
    out.push(describe(g, index) + " 待查 " + n.gap + extra)
    if out.length() >= 5 {
      break
    }
  }
  (out.join("\n"), weak)
}
