///|
fn fab_page(s : Source) -> String {
  s.digest + ":" + s.page.to_string()
}

///|
/// A zero from the batch means something different if other readers filled
/// the gap. Report where they found the first supported field and let the
/// next planner decide which leads to try, without supplying a target URL.
fn fab_peer_lessons(waves : Array[FabWave]) -> Json {
  let known = Set([])
  let gains = []
  for w in waves {
    let batch = Set([])
    for c in w.checks {
      if c.learning is Some({ "inspection": { "pages": Array(pages), .. }, .. }) {
        for p in pages {
          if p is String(id) {
            batch.insert(id)
          }
        }
      }
    }
    for f in w.facts {
      if f.row < 0 || f.field == "差异" || known.contains((f.row, f.field)) {
        continue
      }
      known.insert((f.row, f.field))
      if !batch.contains(fab_page(f.source)) {
        gains.push((f.row, f.field, f.via, f.source.issuer))
      }
    }
  }
  let leads = Set([])
  for w in waves.rev() {
    for l in w.leads {
      if leads.length() < 16 {
        leads.insert((l.term, l.source.issuer))
      }
    }
    if leads.length() >= 16 {
      break
    }
  }
  {
    "otherRoutes": gains[(gains.length() - 8).max(0):].to_owned(),
    "leads": leads.to_array(),
  }
}

///|
/// Keep the other lanes as a concurrent baseline. Even if two lanes reach
/// different pages supporting the same field, it is not an exclusive gain.
fn fab_feedback(
  prior : Array[FabWave],
  wave : FabWave,
  reads : Array[FabRead],
  check : FabCheck,
) -> Json? {
  guard check.learning
    is Some(
      { "inspection": { "session": String(id), "pages": Array(pages), .. }, .. },
    ) else {
    return None
  }
  let shared = Set([])
  for r in reads {
    if r.query.form != "批量查证" {
      for s in r.sources {
        if pages.contains(Json(fab_page(s))) {
          shared.insert(fab_page(s))
        }
      }
    }
  }
  let known = Set([])
  for w in prior {
    for f in w.facts {
      if f.row >= 0 && f.field != "差异" {
        known.insert((f.row, f.field))
      }
    }
  }
  let reviewed = []
  for f in wave.facts {
    let key = fab_page(f.source)
    let kind = if f.row < 0 {
      "candidate"
    } else if f.field == "差异" {
      "dispute"
    } else {
      "fact"
    }
    let returned = pages.contains(Json(key))
    if kind == "fact" && (!returned || shared.contains(key)) {
      known.insert((f.row, f.field))
    }
    if returned {
      reviewed.push((f.row, f.field, key, kind))
    }
  }
  Some({
    "kind": "批量回评",
    "session": id,
    "targets": check.query.rows,
    "baseline": known.to_array(),
    "shared": shared.to_array(),
    "reviewed": reviewed,
  })
}

///|
async fn fab_report(
  h : Host,
  prior : Array[FabWave],
  wave : FabWave,
  reads : Array[FabRead],
) -> Unit {
  for c in wave.checks {
    if c.learning is Some(Object(obj)) &&
      fab_feedback(prior, wave, reads, c) is Some(review) {
      let reply = @shell.Cmd(h.find, [
        h.root + "/find",
        "discover",
        h.epoch,
        review.stringify(),
      ]).output(timeout_ms=15000, max_output_bytes=64000)
      reply.check()
      let outcome = @json.parse(reply.stdout())
      guard outcome
        is { "newFields": Array(fields), "newRows": Array(rows), .. } else {
        fail("MoonFind review was incomplete")
      }
      obj["outcome"] = outcome
      println(
        "MoonFind 独立补证 \{rows.length()} 条 · 新增字段 \{fields.length()} 项",
      )
    }
  }
}
