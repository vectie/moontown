///|
fn integer(row : Json, key : String) -> Int32 {
  if row is Object(m) && m.get(key) is Some(Number(v, ..)) {
    v.to_int()
  } else if key == "elapsed_ms" && row is { "elapsed_ms": String(v), .. } {
    @string.parse_int(v) catch {
      _ => 0
    }
  } else {
    0
  }
}

///|
fn gate_price(raw : Json) -> Double? {
  let usd = if raw is { "total_cost_usd": Number(n, ..), .. } {
    n
  } else {
    @string.parse_double(field(raw, "total_cost_usd")) catch {
      _ => 0.0
    }
  }
  if usd > 0.0 &&
    !usd.is_inf() &&
    !(raw is { "route": { "pricingKnown": false, .. }, .. }) {
    Some(usd)
  } else {
    None
  }
}

///|
/// Only accept an exact event + byte hash join, even when a tariff is missing.
/// Lack of attribution never makes an attempt free or successful.
async fn meter(path : String, logs : Array[Json], used : Set[String]) -> Json {
  let record = path + "/completion.json"
  if !@fs.exists(record) {
    return {
      "status": if @fs.exists(path + "/started.json") {
        "unresolved"
      } else {
        "missing"
      },
    }
  }
  let data = read(record)
  let meta = permitted(data, [
    "model", "bytes", "response_bytes", "elapsed_ms", "usable", "prompt_hash",
  ])
  let folder = path + "/trace"
  let matches : Array[Json] = []
  let mut bill = 0.0
  let mut known = true
  let mut attempts = 0
  if @fs.exists(folder) {
    for file in @fs.readdir(folder) {
      if !file.has_suffix(".json") {
        continue
      }
      attempts += 1
      let link = @discovery.trace_join(
        read(folder + "/" + file),
        logs,
        "moongate/" + field(data, "model"),
        used,
      ) catch {
        _ => Json::null()
      }
      guard link is { "request": String(request), .. } else {
        known = false
        continue
      }
      let raw = logs
        .iter()
        .find_first(r => field(r, "request_id") == request)
        .unwrap()
      matches.push({
        "latency_ms": integer(link, "latency_ms"),
        "request_sha256": field(link, "request_sha256"),
        "tokens": permitted(raw, [
          "input_tokens", "output_tokens", "cache_read_tokens",
        ]),
      })
      if gate_price(raw) is Some(usd) {
        bill += usd
      } else {
        known = false
      }
    }
  }
  {
    "status": if data is { "usable": true, .. } {
      "complete"
    } else {
      "failed"
    },
    "meter": meta,
    "provider_attempts": attempts,
    "verified": matches,
    "usd": if known && attempts > 0 {
      ToJson::to_json(bill)
    } else {
      Json::null()
    },
  }
}

///|
priv struct Summary {
  mut correct : Int32
  mut total : Int32
  mut clean : Int32
  mut packs : Int32
  mut failures : Int32
  mut tasks : Int32
  mut rounds : Int32
  mut usd : Double
  mut known : Bool
  mut retries : Int32
  mut exchanges : Int32
  mut elapsed : Double
  mut effort : Double
  mut labor_known : Bool
  mut withdrawals : Int32
  mut questions : Int32
  mut corrected : Int32
  mut lost : Int32
}

///|
fn Summary::new() -> Summary {
  {
    correct: 0,
    total: 0,
    clean: 0,
    packs: 0,
    failures: 0,
    tasks: 0,
    rounds: 0,
    usd: 0.0,
    known: true,
    retries: 0,
    exchanges: 0,
    elapsed: 0.0,
    effort: 0.0,
    labor_known: true,
    withdrawals: 0,
    questions: 0,
    corrected: 0,
    lost: 0,
  }
}

///|
fn Summary::account(self : Summary, m : Json) -> Unit {
  self.tasks += 1
  self.rounds += integer(m, "provider_attempts")
  if m is { "usd": Number(cost, ..), .. } {
    self.usd += cost
  } else {
    self.known = false
  }
  if m is { "verified": Array(items), .. } {
    self.exchanges += items.length()
  }
  self.retries += (integer(m, "provider_attempts") - 1).max(0)
}

///|
fn Summary::price(self : Summary) -> Json {
  if self.known && self.correct > 0 {
    ToJson::to_json(self.usd / self.correct.to_double())
  } else {
    Json::null()
  }
}

///|
fn Summary::report(self : Summary) -> Json {
  {
    "problems": self.packs,
    "attempts": self.tasks,
    "observed_calls": self.rounds,
    "verified_calls": self.exchanges,
    "transport_retries": self.retries,
    "correct": self.correct,
    "denominator": self.total,
    "clean_correct": self.clean,
    "failures": self.failures,
    "provider_usd_per_correct": self.price(),
    "elapsed_ms": self.elapsed,
    "withdrawals": self.withdrawals,
    "question_candidates": self.questions,
    "corrections": self.corrected,
    "regressions": self.lost,
    "manual_ms": if self.labor_known && self.tasks > 0 {
      ToJson::to_json(self.effort)
    } else {
      Json::null()
    },
  }
}

///|
fn beats(a : Summary, b : Summary) -> Bool {
  a.packs >= 4 &&
  b.packs == a.packs &&
  a.total > 0 &&
  a.total == b.total &&
  a.clean >= b.clean &&
  a.correct - b.correct >= (a.total + 9) / 10 &&
  a.lost == 0 &&
  a.known &&
  b.known &&
  a.labor_known &&
  b.labor_known &&
  a.effort <= b.effort &&
  a.retries == 0 &&
  b.retries == 0 &&
  a.price() is Number(p, ..) &&
  b.price() is Number(q, ..) &&
  p <= q * 1.25
}

///|
async fn study_review(root : String, usage : Json) -> Json {
  let logs = if usage is { "requestLogs": Array(rows), .. } { rows } else { [] }
  let used = Set([])
  let mut first = Json::null()
  let mut ready = true
  let trials : Array[Json] = []
  let repeats : Array[Json] = []
  let questions : Array[Json] = []
  for family in ["history", "future"] {
    let scores = Array::makei(4, _ => Summary::new())
    for i in 0..<4 {
      let name = family + "-" + i.to_string()
      let base = root + "/comparison/" + name
      let sessions = root + "/continuity/" + name
      let receipts : Array[Json] = []
      for part in ["initial", "resume", "record"] {
        receipts.push(meter(sessions + "/" + part, logs, used))
      }
      let summary = sessions + "/score.json"
      repeats.push({
        "problem": name,
        "slots": receipts,
        "grade": if @fs.exists(summary) {
          verify_pair(root, name, sessions, read(summary))
        } else {
          Json::null()
        },
      })
      if !@fs.exists(base + "/score.json") {
        continue
      }
      let truth = verified(root, name, key=true)
      let outcomes = question_outcomes(root, name)
      if outcomes is Object(m) && @fs.exists(base + "/judge/started.json") {
        m["judge"] = meter(base + "/judge", logs, used)
      }
      questions.push(outcomes)
      for j, arm in ["A", "B", "C", "D"] {
        let dir = base + "/" + arm
        let item = read(dir + "/submitted.json")
        let record = read(dir + "/blind.json")
        guard digest(record.stringify()) == field(item, "submitted") &&
          item is { "draft": draft, "elapsed_ms": elapsed, .. } else {
          fail("Missing decision")
        }
        let verified_grade = grade_update(truth, draft, record)
        let s = scores[j]
        s.packs += 1
        s.elapsed += (@json.from_json(elapsed) : Int64).to_double()
        s.correct += integer(verified_grade, "correct")
        s.total += integer(verified_grade, "cases")
        s.clean += integer(verified_grade, "clean_correct")
        s.corrected += integer(verified_grade, "corrections")
        s.lost += integer(verified_grade, "regressions")
        s.failures += integer(item, "failed")
        s.questions += integer(item, "issues")
        s.withdrawals += integer(item, "withdrawals")
        let human = dir + "/labor.json"
        if @fs.exists(human) &&
          read(human)
          is {
            "submission": String(hash),
            "manual_ms": Number(ms, ..),
            "reviewer": String(who),
            ..
          } &&
          hash == field(item, "submitted") &&
          ms >= 0.0 &&
          !who.is_blank() {
          s.effort += ms
        } else {
          s.labor_known = false
        }
        let n = s.tasks
        for k in 0..<18 {
          let slot = dir + "/slot-" + k.to_string()
          if @fs.exists(slot + "/started.json") {
            s.account(meter(slot, logs, used))
          }
        }
        if s.tasks - n != integer(item, "requests") ||
          s.tasks == n ||
          s.tasks - n > 18 ||
          (arm != "A" && s.tasks - n != 18) {
          s.known = false
        }
        if first is Null {
          first = {
            "pack": name,
            "arm": arm,
            "input_sha": digest(verified(root, name).stringify()),
            "submission": field(item, "submitted"),
            "grade": verified_grade,
          }
        }
      }
    }
    let sufficient = beats(scores[3], scores[0]) &&
      beats(scores[3], scores[1]) &&
      beats(scores[3], scores[2])
    ready = ready && sufficient
    trials.push({
      "family": family,
      "A": scores[0].report(),
      "B": scores[1].report(),
      "C": scores[2].report(),
      "D": scores[3].report(),
      "passes_threshold": sufficient,
    })
  }
  let report : Json = {
    "case": first,
    "packs_planned": 8,
    "comparisons": trials,
    "question_reviews": questions,
    "continuity": repeats,
    "paired_sessions": session_comparison(repeats),
    "decision": if ready {
      "named_review_required"
    } else {
      "hold"
    },
    "promotion": false,
  }
  dir(root + "/reviews")
  seal(root + "/reviews/" + digest(report.stringify()) + ".json", report)
  report
}
