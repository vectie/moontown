///|
/// Scientific identity follows the expression graph, not the proposed title.
fn open_signature(plan : Json) -> String raise {
  if plan is { "moonbit": String(src), "history": w, "h": h, .. } &&
    valid_source_plan(plan) {
    let pair = if plan is { "pair": p, .. } { p } else { Json::null() }
    return sha((["moonbit-v1", src, w, h, pair] : Json).stringify())
  }
  guard plan is { "program": Array(steps), "h": h, "history": w, .. } &&
    steps.all(x => x is [String(_), String(_), _, ..]) else {
    fail("Invalid program rows")
  }
  let terms = character_terms(plan)
  guard terms.get("score") is Some(score) && terms.get("eligible") is Some(pool) else {
    fail("Missing score or eligible")
  }
  if plan is { "pair": pair, .. } {
    sha(([score, pool, w, h, pair] : Json).stringify())
  } else {
    sha(([score, pool, w, h] : Json).stringify())
  }
}

///|
async fn open_compute(dir : String, job : Json) -> Json {
  let raw = job.stringify()
  let label = dir + "/" + sha(raw)
  let path = label + ".job"
  let check = label + ".replay"
  persist(path, raw)
  let result = supervised_result(path)
  guard result
    is {
      "reviewed": true,
      "day": String(day),
      "orders_enabled": false,
      "scored": false,
      ..
    } &&
    job is { "tape": { "day": String(d), .. }, .. } &&
    d == day else {
    fail("Unbound trial")
  }
  if result is { "rejected": String(_), .. } {
    @fs.remove(path)
    return result
  }
  persist(check, raw)
  guard supervised_result(check) == result else {
    fail("Factor replay mismatch")
  }
  @fs.remove(path)
  @fs.remove(check)
  result
}

///|
fn open_brief(result : Json) -> Json raise {
  guard result
    is {
      "early": { "summary": early, .. },
      "late": { "summary": late, .. },
      "freeze": { "h": h, "pool": Array(pool), "lead": Array(lead), .. },
      ..
    } else {
    fail("Missing trial measurements")
  }
  if result is { "freeze": { "pair": pair, .. }, .. } {
    return {
      "h": h,
      "pair": pair,
      "pairs": lead.length(),
      "early": early,
      "late": late,
      "units": "每日匹配均差，高分减对照，百分点。未复权、未计费，仅探索。",
    }
  }
  {
    "h": h,
    "eligible": pool.length(),
    "upper": lead.length(),
    "early": early,
    "late": late,
    "units": "不复权次开到期末开盘毛变动%，vs_momentum 对五日动量组，vs_pool 对全组，drop_best 去最佳日后相对动量，单位百分点。日间样本可能重叠，不计费、不计分。",
  }
}

///|
fn open_known(log : Array[Json], signature : String) -> Bool {
  log.any(x => {
    x
    is { "fingerprint": String(k), "public": { "status": "replayed", .. }, .. } &&
    k == signature
  })
}

///|
async fn open_process(
  root : String,
  folder : String,
  day : String,
  who : Int32,
  decision : Json,
  log : Array[Json],
  tape : Json,
) -> Json {
  let name = study_voice(who)
  let relative = folder + "/" + name
  let dir = root + "/commons/" + relative
  daily_dir(dir)
  if @fs.exists(dir + "/event.json") {
    return read_daily(dir + "/event.json")
  }
  guard decision is { "action": String(action), .. } else {
    fail("Invalid decision")
  }
  let mut plan = decision
  let mut signature = sha(plan.stringify())
  let mut proof = ""
  let mut finding = Json::null()
  let mut status = action
  let reuse = action == "test" && decision is { "reuse": true, .. }
  if action == "match" || reuse {
    let required = if reuse { "tool" } else { "replayed" }
    guard decision is Object(fields) &&
      decision is { "parent": String(parent), .. } &&
      log.filter(e => {
        e is { "public": { "id": String(id), "status": String(state), .. }, .. } &&
        id == parent &&
        state == required
      })
      is [{ "folder": String(f), "book": String(book), .. }] else {
      fail("Unknown comparison source")
    }
    let evidence = read_daily(root + "/commons/" + f + "/evidence.json")
    guard book == "idea" + sha(evidence.stringify())[:20].to_owned() &&
      evidence is { "plan": Object(original), .. } else {
      fail("Changed comparison source")
    }
    plan = inherit_method(fields, original)
  }
  if action is ("wiki" | "code") {
    for attempt in 0..<2 {
      signature = extension_signature(plan)
      let id = sha(relative + signature)[:16].to_owned()
      if log.any(e => {
          e
          is {
            "day": String(at),
            "fingerprint": String(fp),
            "public": { "status": "leads" | "empty" | "tool" | "report", .. },
            ..
          } &&
          fp == signature &&
          (at == day || action == "code")
        }) {
        status = "duplicate"
        break
      }
      if action == "wiki" {
        let (outcome, note) = wiki_trial(root, dir, day, id, plan)
        status = outcome
        finding = note
        break
      }
      finding = code_trial(dir, id, plan, tape)
      guard finding is { "rejected": String(detail), .. } else {
        status = if plan is { "split": "report", .. } {
          "report"
        } else {
          "tool"
        }
        break
      }
      status = "blocked"
      persist(
        dir + "/rejected-" + attempt.to_string() + ".json",
        finding.stringify(),
      )
      if attempt > 0 {
        break
      }
      guard repair_source(root + "/commons/" + folder, name, plan, detail)
        is Some(repaired) else {
        break
      }
      plan = repaired
    }
  }
  if action is ("test" | "match") {
    for attempt in 0..<2 {
      let response = try {
        signature = open_signature(plan)
        if open_known(log, signature) {
          status = "duplicate"
          break
        }
        let input : Json = {
          "contract": "moonfish.factor.v1",
          "plan": plan,
          "tape": tape,
        }
        let result = open_compute(dir, input)
        if result is { "rejected": String(detail), .. } {
          status = "blocked"
          finding = { "rejected": detail }
          break
        }
        proof = sha(result.stringify())
        persist(dir + "/experiment.json", result.stringify())
        finding = open_brief(result)
        status = "replayed"
        break
      } catch {
        e => e.to_string()
      }
      persist(dir + "/error-" + attempt.to_string() + ".txt", response)
      if attempt == 1 ||
        action == "match" ||
        reuse ||
        !response.contains("FAILED:") {
        status = "blocked"
        break
      }
      let detail = response.split(" FAILED: ").last().unwrap_or("").to_owned()
      let diagnosis = if detail.length() < 280 && !detail.contains("/") {
        detail
      } else {
        "检查窗口长度、字段引用、布尔条件与输出名。"
      }
      let task = "自己的试验无法运行。只能修正代码，不能改假设和期限。" +
        open_methods +
        "诊断：" +
        diagnosis +
        plan.stringify()
      let (_, updated) = study_cached_reply(
        root + "/commons/" + folder,
        "repair-" + name + "-" + sha(task),
        task,
      )
      guard updated is Object(fields) && plan is Object(old) else {
        fail("Invalid repair")
      }
      let merged = old.copy()
      for k in ["history", "cross", "program"] {
        if fields.get(k) is Some(value) {
          merged[k] = value
        }
      }
      plan = Json::object(merged)
    }
  }
  guard plan
    is {
      "topic": String(topic),
      "why": String(why),
      "refute": String(stop),
      "need": String(need),
      "parent": String(parent),
      ..
    } else {
    fail("Missing public fields")
  }
  if action == "ask" &&
    log.any(x => {
      x
      is {
        "public": {
          "by": String(by),
          "topic": String(old),
          "status": "ask",
          ..
        },
        ..
      } &&
      name == by &&
      old.trim() == topic.trim()
    }) {
    status = "duplicate"
  }
  let id = sha(relative + signature)[:16].to_owned()
  let shared : Json = {
    "id": id,
    "by": name,
    "day": day,
    "topic": topic,
    "why": why,
    "parent": parent,
    "refute": stop,
    "need": need,
    "status": status,
    "measurement": finding,
  }
  let evidence : Json = {
    "public": shared,
    "plan": plan,
    "proof": proof,
    "orders_enabled": false,
    "scored": false,
  }
  let hash = sha(evidence.stringify())
  let bookid = "idea" + hash[:20].to_owned()
  persist(dir + "/evidence.json", evidence.stringify())
  let page = [
    "# " + bookid,
    day + " · " + name + " · " + topic,
    why,
    "反例与停止条件 · " + stop,
    "待补资料 · " + need,
    "复核状态 · " + status,
    "~~~json\n" + evidence.stringify() + "\n~~~",
  ].join("\n\n")
  remember_paper(study_book(root, who), dir, bookid, hash, page)
  let event : Json = {
    "public": shared,
    "day": day,
    "folder": relative,
    "by": name,
    "book": bookid,
    "source": sha(page),
    "fingerprint": signature,
    "result": proof,
  }
  persist(dir + "/event.json", event.stringify())
  event
}

///|
async fn open_history(root : String) -> Array[Json] {
  let file = root + "/commons/log.json"
  if !@fs.exists(file) {
    return []
  }
  guard read_daily(file) is Array(rows) else { fail("Unreadable commons") }
  for row in rows {
    guard row is { "folder": String(folder), .. } &&
      read_daily(root + "/commons/" + folder + "/event.json") == row else {
      fail("Changed journal")
    }
  }
  rows
}

///|
async fn open_cycle(root : String, follow_only~ : Bool = false) -> Json {
  let (day, minutes) = daily_clock()
  if minutes < 1150 {
    return { "status": "await_close" }
  }
  let base = root + "/commons"
  daily_dir(base)
  let lock = @fs.open(
    base + "/turn.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
  )
  defer lock.close()
  guard lock.try_lock(Exclusive) else { return { "status": "busy" } }
  let report = root + "/forward/" + day + "/report.json"
  guard read_daily(configured("MOONFISH_RESEARCH_INDEX"))
    is { "as_of": String(stamp), .. } &&
    stamp == day &&
    @fs.exists(report) &&
    open_usable(read_daily(report), day) &&
    !@fs.exists(root + "/forward/" + day + "/recovery.json") else {
    return { "status": "await_close" }
  }
  let log = open_history(root)
  if follow_only {
    return open_follow(root, day, log)
  }
  let state = base + "/state.json"
  let mut turn = 1
  if @fs.exists(state) &&
    read_daily(state)
    is { "day": String(prior), "round": Number(n, ..), "changed": changed, .. } &&
    prior == day {
    let last = day + "-" + n.to_int().to_string()
    if read_daily(state) is { "errors": Number(count, ..), .. } &&
      count > 0 &&
      !@fs.exists(base + "/" + last + "/recovery.json") {
      return open_recover(root, last, log)
    }
    if changed is false {
      return { "status": "idle", "day": day }
    }
    let budget = research_budget(@env.get_env_var("MOONTOWN_RESEARCH_ROUNDS"))
    if n >= budget.to_double() {
      return {
        "status": "daily_budget",
        "day": day,
        "rounds": n,
        "resume": "next_close",
      }
    }
    turn = n.to_int() + 1
  }
  let folder = day + "-" + turn.to_string()
  let dir = base + "/" + folder
  let before = log.filter(row => {
    !(row is { "folder": String(f), .. } && f.has_prefix(folder + "/"))
  })
  if turn == 1 && !before.is_empty() {
    ignore(open_follow(root, day, before))
  }
  let choices = open_discuss(
    root,
    day,
    before,
    dir,
    turn > 1 && open_peer_reply(before, day, previous=turn - 1),
  )
  let tape = if choices.any(x => {
      x is { "action": "test" | "match" | "code", .. }
    }) {
    study_tape(root, day)
  } else {
    Json::null()
  }
  let summaries : Array[Json] = []
  let failures : Array[String] = []

  for i, x in choices {
    if x is { "action": "pass", .. } {
      continue
    }
    if x is { "action": "failed", "why": String(error), .. } {
      failures.push(error)
      continue
    }
    let event = open_process(root, folder, day, i, x, log, tape) catch {
      e => {
        failures.push(e.to_string())
        continue
      }
    }
    guard event is { "public": msg, .. } else { fail("No evidence") }
    if !log.contains(event) {
      log.push(event)
      resident_write(base + "/log.json", Json::array(log).stringify())
    }
    summaries.push(msg)
  }
  let result : Json = {
    "day": day,
    "round": turn,
    "changed": open_wake(summaries),
    "events": summaries,
    "errors": failures.length(),
    "orders_enabled": false,
  }
  if !failures.is_empty() {
    resident_write(dir + "/issues.json", ToJson::to_json(failures).stringify())
  }
  persist(dir + "/outcome.json", result.stringify())
  resident_write(state, result.stringify())
  result
}
