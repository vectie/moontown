///|
/// Keep this boundary intentionally small. No previous plan, term, document,
/// entity, page or expected answer crosses into MoonFind's archive search.
fn inventory_request(model : String, study~ : Bool = false) -> Json {
  {
    "kind": if study {
      "自主研读"
    } else {
      "存量复查"
    },
    "subject": model,
  }
}

///|
fn inventory_gap(p : Product) -> String {
  if p.study
    is Some(
      {
        "model": String(model),
        "plan": { "subject": String(subject), "project": String(project), .. },
        "observed": { "next": String(next), .. },
        ..
      },
    ) &&
    model == p.selection.model &&
    !next.is_blank() {
    return subject + " " + project + " " + next
  }
  if p.inventory
    is Some(
      {
        "profile": { "model": String(part), .. },
        "plan": { "project": String(project), "subject": String(company), .. },
        "reread": { "review": { "next": String(open), .. }, .. },
        ..
      },
    ) &&
    part == p.selection.model &&
    !open.is_blank() {
    return company + " " + project + " " + open
  }
  if p.inventory
    is Some(
      {
        "profile": { "model": String(model), .. },
        "status": { "next": String(question), .. },
        ..
      },
    ) &&
    model == p.selection.model {
    question
  } else {
    ""
  }
}

///|
async fn inventory(h : Host, p : Product, study~ : Bool = false) -> Product {
  let model = p.selection.model
  let env = Map([])
  env["MOONFIND_SUITE_HOME"] = @env.get_env_var("MOONFIND_SUITE_HOME").unwrap_or(
    h.home,
  )
  env["MOONFIND_MOONCLAW_SESSION"] = @env.get_env_var(
    "MOONFIND_MOONCLAW_SESSION",
  ).unwrap_or(h.session)
  let result = @shell.Cmd(
    h.find,
    [
      h.root + "/find",
      "discover",
      h.epoch,
      inventory_request(model, study~).stringify(),
    ],
    env~,
  ).output(timeout_ms=1500000, max_output_bytes=1000000)
  if result.exit_code() != 0 {
    fail(result.stderr()[:result.stderr().length().min(480)].to_owned())
  }
  let report = @json.parse(result.stdout())
  if study {
    guard report
      is {
        "model": String(part),
        "observed": { "observations": Array(records), .. },
        ..
      } &&
      model == part else {
      fail("Mismatched independent reading")
    }
    println(
      "自主研读 \{model} 找到 \{records.length()} 条可回查记录",
    )
    return { ..p, study: Some(report), }
  }
  guard report
    is {
      "profile": { "model": String(subject), .. },
      "table": { "rows": Array(rows), "remaining": Number(missing, ..), .. },
      ..
    } &&
    subject == model else {
    fail("Mismatched archive report")
  }
  println(
    "存量复查 \{model} 读回 \{rows.length()} 条，仍缺 \{missing} 条",
  )
  { ..p, inventory: Some(report), }
}
