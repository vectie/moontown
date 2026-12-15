///|
/// The author's cadence is measured in exchange sessions, never process
/// invocations. A missed date is not reconstructed as a live forecast.
#derive(FromJson, ToJson)
priv struct FieldSchedule {
  every : Int32
  minimum : Int32
}

///|
fn FieldSchedule::due(self : FieldSchedule, elapsed : Int32) -> Bool {
  elapsed > 0 && self.every > 0 && (elapsed - 1) % self.every == 0
}

///|
/// A fixed calendar counts missing observations. A target number of
/// eligible sessions keeps the original grid but waits for enough marks.
async fn open_basis(dir : String, plan : Json, rule : FieldSchedule) -> String {
  let path = dir + "/basis.json"
  let record = if @fs.exists(path) {
    read_daily(path)
  } else if plan is { "schedule": { "basis": String(mode), .. }, .. } {
    ({ "basis": mode } : Json)
  } else {
    guard plan is { "refute": String(stop), .. } else {
      fail("Missing stop rule")
    }
    let prompt = "只翻译既有采样条件。若总数指预先排定的信号日（无效也计入总日数），basis=scheduled。若总数指累计满足有效样本要求的日期（无效不计，仍按原间隔），basis=valid。只返回 JSON {业务字段 basis, every, minimum}，every 和 minimum 是原间隔与原总日数，均为整数。请勿改动。" +
      stop
    let (_, reply) = study_cached_reply(
      dir + "/..",
      "basis-" + sha(prompt),
      prompt,
    )
    guard reply is { "every": Number(e, ..), "minimum": Number(n, ..), .. } &&
      e == rule.every.to_double() &&
      n == rule.minimum.to_double() else {
      fail("Changed sampling rule")
    }
    reply
  }
  guard record is { "basis": String(mode), .. } &&
    mode is ("valid" | "scheduled") else {
    fail("Missing sampling basis")
  }
  persist(path, record.stringify())
  mode
}

///|
fn open_mark(basis : String, signal : String, outcome : Json) -> Json? {
  if outcome is Null || outcome is { "delta": Null, .. } {
    if basis == "scheduled" {
      Some({ "signal": signal, "missing": true, "outcome": outcome })
    } else {
      None
    }
  } else {
    Some(outcome)
  }
}

///|
async fn open_schedule(dir : String, plan : Json) -> FieldSchedule {
  let file = dir + "/cadence.json"
  let raw = if @fs.exists(file) {
    read_daily(file)
  } else if plan is { "schedule": spec, .. } {
    spec
  } else {
    let prompt = "仅将你已写定的采样计划转为 JSON，every 是间隔交易日数，minimum 是所需成熟信号日期数。不得改变数字，未指定填0。" +
      plan.stringify()
    let (_, reply) = study_cached_reply(
      dir + "/..",
      "cadence-" + sha(prompt),
      prompt,
    )
    reply
  }
  let rule : FieldSchedule = @json.from_json(raw)
  guard rule.every is (1..<=10) && rule.minimum is (3..<=40) else {
    fail("Unknown sampling rule")
  }
  persist(file, ToJson::to_json(rule).stringify())
  rule
}

///|
async fn open_track(
  root : String,
  item : Json,
  tape : Json,
  day : String,
  retired : Bool,
) -> Json {
  guard item
    is {
      "folder": String(folder),
      "day": String(then),
      "book": String(bookid),
      "by": String(who),
      "result": String(proof),
      "public": { "id": id, "topic": String(topic), .. },
      ..
    } &&
    tape is { "days": Array(days), "day": String(at), .. } &&
    at == day else {
    fail("Unbound observation")
  }
  let dir = root + "/commons/" + folder
  let source = read_daily(dir + "/evidence.json")
  guard source is { "plan": plan, "proof": String(p), .. } &&
    p == proof &&
    bookid == "idea" + sha(source.stringify())[:20].to_owned() &&
    sha(read_daily(dir + "/experiment.json").stringify()) == p else {
    fail("Changed factor")
  }
  let rule = open_schedule(dir, plan)
  let basis = open_basis(dir, plan, rule)
  let path = dir + "/tracking.json"
  let prior = if @fs.exists(path) { read_daily(path) } else { Json::null() }
  if prior is { "at": String(last), "basis": String(_), .. } && last >= day {
    return prior
  }
  if prior is { "status": "review_due" | "retired", .. } {
    return prior
  }
  let mut anchor = then
  let mut elapsed = 0
  let pending : Array[Json] = []
  let marks : Array[Json] = []
  if prior
    is {
      "pending": Array(open),
      "marks": Array(done),
      "at": String(last),
      "elapsed": Number(n, ..),
      ..
    } {
    pending.append(open)
    marks.append(done)
    anchor = last
    elapsed = n.to_int()
  }
  if marks.length() >= rule.minimum {
    return prior
  }
  guard days.search_by(row => row is { "day": String(s), .. } && s == anchor)
    is Some(i) else {
    fail("Observation window expired")
  }
  let previous = elapsed
  let measured_before = marks.length()
  elapsed += days.length() - 1 - i
  let unresolved : Array[Json] = []
  let ledger = dir + "/forward"
  daily_dir(ledger)
  for frozen in pending {
    guard frozen
      is {
        "date": String(signal),
        "hash": String(hash),
        "due": Number(due, ..),
        ..
      } else {
      fail("Missing forecast")
    }
    if elapsed < due.to_int() {
      unresolved.push(frozen)
      continue
    }
    let snapshot = read_daily(ledger + "/" + signal + ".json")
    guard sha(snapshot.stringify()) == hash else { fail("Changed forecast") }
    let result = open_compute(ledger, {
      "contract": "moonfish.factor.v1",
      "tape": tape,
      "settle": snapshot,
    })
    guard result is { "mature": true, "outcome": outcome, .. } else {
      fail("Premature mark")
    }
    persist(ledger + "/" + signal + ".outcome", result.stringify())
    if open_mark(basis, signal, outcome) is Some(mark) &&
      marks.length() < rule.minimum {
      marks.push(mark)
    }
  }
  if basis == "scheduled" {
    for skip in (previous + 1)..<elapsed {
      if rule.due(skip) &&
        marks.length() + unresolved.length() < rule.minimum &&
        days[i + skip - previous] is { "day": String(missing), .. } {
        marks.push({
          "signal": missing,
          "missing": true,
          "reason": "no_live_freeze",
        })
      }
    }
  }
  if !retired &&
    rule.due(elapsed) &&
    marks.length() + unresolved.length() < rule.minimum {
    let next = open_compute(ledger, {
      "contract": "moonfish.factor.v1",
      "tape": tape,
      "plan": plan,
      "freeze_only": true,
    })
    guard next is { "freeze": cohort, .. } &&
      cohort is { "day": String(now), "h": Number(h, ..), .. } &&
      now == day else {
      fail("No frozen cohort")
    }
    persist(ledger + "/" + day + ".json", cohort.stringify())
    unresolved.push({
      "date": day,
      "hash": sha(cohort.stringify()),
      "due": elapsed + 1 + h.to_int(),
    })
  }
  let state = if retired && unresolved.is_empty() {
    "retired"
  } else if marks.length() >= rule.minimum {
    "review_due"
  } else {
    "observing"
  }
  marks.sort_by((a, b) => {
    if a is { "signal": String(x), .. } && b is { "signal": String(y), .. } {
      x.compare(y)
    } else {
      0
    }
  })
  let record : Json = {
    "id": id,
    "at": day,
    "elapsed": elapsed,
    "plan": rule,
    "basis": basis,
    "new_outcomes": marks.length() - measured_before,
    "pending": unresolved,
    "marks": marks,
    "status": state,
    "scored": false,
    "orders_enabled": false,
  }
  if state == "review_due" {
    let note = dir + "/review"
    daily_dir(note)
    let evidence : Json = {
      "origin": bookid,
      "topic": topic,
      "incoming": record,
    }
    let hash = sha(evidence.stringify())
    let key = "review" + hash[:20].to_owned()
    persist(note + "/evidence.json", evidence.stringify())
    let text = "# " +
      key +
      "\n\n" +
      day +
      " · " +
      topic +
      "\n\n观察期已满，待复核。\n\n~~~json\n" +
      evidence.stringify() +
      "\n~~~"
    remember_paper(root + "/studies/books/" + who, note, key, hash, text)
  }
  resident_write(path, record.stringify())
  record
}

///|
fn open_retired(log : Array[Json], item : Json) -> Bool {
  guard item is { "by": String(who), "public": { "id": String(id), .. }, .. } else {
    return false
  }
  log.any(e => {
    e
    is {
      "by": String(author),
      "public": { "status": "drop", "parent": String(target), .. },
      ..
    } &&
    who == author &&
    target == id
  })
}

///|
async fn open_follow(root : String, day : String, log : Array[Json]) -> Json {
  let active = log.filter(p => {
    p is { "public": { "status": "replayed", .. }, .. }
  })
  if active.is_empty() {
    return []
  }
  let tape = study_tape(root, day)
  let progress : Array[Json] = []
  for item in active {
    let observation = open_track(root, item, tape, day, open_retired(log, item)) catch {
      e => {
        guard item is { "public": { "id": id, .. }, .. } else { raise e }
        ({ "id": id, "status": "blocked", "error": e.to_string() } : Json)
      }
    }
    progress.push(observation)
  }
  let result = Json::array(progress)
  resident_write(root + "/commons/tracking.json", result.stringify())
  result
}

///|
async fn open_feedback(
  root : String,
  who : String,
  log : Array[Json],
) -> Array[Json] {
  let out : Array[Json] = []
  let fresh : Array[Json] = []
  for row in log {
    if row is { "by": String(by), "folder": String(f), .. } &&
      by == who &&
      @fs.exists(root + "/commons/" + f + "/tracking.json") {
      let record = read_daily(root + "/commons/" + f + "/tracking.json")
      if record
        is {
          "id": id,
          "marks": Array(marks),
          "plan": plan,
          "status": status,
          ..
        } &&
        !marks.is_empty() {
        let sample : Json = {
          "id": id,
          "marks": marks,
          "schedule": plan,
          "status": status,
        }
        if record
          is { "at": String(date), "new_outcomes": Number(count, ..), .. } &&
          date == daily_clock().0 &&
          count > 0 {
          fresh.push(sample)
        } else if status is "observing" {
          out.push(sample)
        }
      }
    }
  }
  [..fresh, ..out[(out.length() - 2).max(0):].to_owned()]
}

///|
/// Resume the same packet and evidence, rather than asking everyone again.
async fn open_recover(
  root : String,
  folder : String,
  log : Array[Json],
) -> Json {
  let dir = root + "/commons/" + folder
  let prior = read_daily(dir + "/outcome.json")
  guard prior
    is {
      "day": String(day),
      "round": n,
      "events": Array(events),
      "errors": Number(errors, ..),
      ..
    } &&
    errors > 0 else {
    return prior
  }
  let restored = events.copy()
  let remaining : Array[String] = []
  let board = read_daily(dir + "/context.json")
  let files = @fs.readdir(dir)
  for i in 0..<3 {
    let who = study_voice(i)
    if restored.any(x => x is { "by": String(s), .. } && who == s) {
      continue
    }
    let result = try {
      guard files.filter(s => {
          s.has_prefix("choice-" + who + "-") && !s.has_suffix("-retry")
        })
        is [base] else {
        fail("Missing assignment")
      }
      let task = @fs.read_file(dir + "/" + base + "/question.txt").text()
      guard base == "choice-" + who + "-" + sha(task) else {
        fail("Unbound prompt")
      }
      let (_, x) = study_cached_reply(dir, base, task)
      guard valid_open_proposal(x, board) else { fail("Invalid retry") }
      persist(dir + "/" + who + ".json", x.stringify())
      if x is { "action": "pass", .. } {
        continue
      }
      let e = open_process(root, folder, day, i, x, log, study_tape(root, day))
      Ok(e)
    } catch {
      e => Err(e.to_string())
    }
    match result {
      Ok(event) => {
        guard event is { "public": msg, .. } else { fail("Missing event") }
        if !log.contains(event) {
          log.push(event)
          resident_write(
            root + "/commons/log.json",
            Json::array(log).stringify(),
          )
        }
        restored.push(msg)
      }
      Err(error) => remaining.push(error)
    }
  }
  let receipt : Json = {
    "day": day,
    "round": n,
    "events": restored,
    "changed": open_wake(restored),
    "errors": remaining.length(),
    "orders_enabled": false,
  }
  persist(dir + "/recovery.json", receipt.stringify())
  resident_write(root + "/commons/state.json", receipt.stringify())
  if !remaining.is_empty() {
    persist(dir + "/unresolved.json", ToJson::to_json(remaining).stringify())
  }
  receipt
}
