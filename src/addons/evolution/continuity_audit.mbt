///|
/// Re-score after sealing. The transcript of the original branch and the
/// record-only copy must diverge at exactly the first reply.
async fn verify_pair(
  root : String,
  name : String,
  base : String,
  saved : Json,
) -> Json {
  let key = verified(root, name, key=true)
  let initial = read(base + "/initial/completion.json")
  let start = extract(initial)
  let original = read(base + "/initial/request.json")
  guard initial
    is {
      "reply": { "request": String(parent), "conversation": String(owner), .. },
      ..
    } &&
    parent == digest(original.stringify()) &&
    !owner.is_empty() &&
    initial is { "reply": reply, .. } &&
    unpack(field(reply, "text")) == start &&
    original is { "mode": "open", "model": String(model), .. } &&
    model == "moongate/gpt-6.3-astra" &&
    verified(root, name)
    is {
      "initial": materials,
      "arrival": arrival,
      "definition": String(definition),
      ..
    } &&
    field(original, "prompt") ==
    instructions + definition + materials.stringify() else {
    fail("Unbound shared history")
  }
  let record : Json = { "materials": materials, "decision": start }
  guard read(base + "/record.json") == record else {
    fail("Unbound question record")
  }
  let update = evidence_prompt(arrival)
  let result = Map([])
  result["pack"] = Json::string(name)
  for arm in ["resume", "record"] {
    let dir = base + "/" + arm
    let request = read(dir + "/request.json")
    let response = read(dir + "/completion.json")
    let prior = if arm == "resume" { parent } else { "" }
    let prompt = if arm == "resume" {
      update
    } else {
      definition + record.stringify() + update
    }
    guard field(request, "model") == model &&
      field(request, "previous") == prior &&
      field(request, "mode") ==
      (if arm == "resume" { "resume" } else { "open" }) &&
      field(request, "prompt") == prompt &&
      field(response, "prompt_hash") == digest(prompt) else {
      fail("Unequal evidence or protocol")
    }
    if response is { "usable": true, "reply": reply, .. } {
      guard field(reply, "request") == digest(request.stringify()) &&
        !field(reply, "conversation").is_empty() &&
        (field(reply, "conversation") == owner) == (arm == "resume") &&
        extract(response) == unpack(field(reply, "text")) else {
        fail("Changed conversation or answer")
      }
    }
    result[arm] = grade_update(key, start, extract(response), arrival=true)
  }
  let actual = Json::object(result)
  guard actual == saved else { fail("Changed paired score") }
  actual
}

///|
/// Each arm bears its whole history. The actual shared request is counted
/// just once in the study ledger. No inference from unmatched time windows.
fn arm_metrics(rows : Array[Json], index : Int32) -> Json {
  let totals : Map[String, Int32] = Map([])
  let mut paired = 0
  let mut bytes = 0
  let mut tokens = 0
  let mut duration = 0
  let mut failures = 0
  let mut unknown = 0
  let mut retry = 0
  let mut attempts = 0
  let mut fees = 0.0
  let mut unpriced = false
  let mut untraced = false
  let mut spent = 0
  for row in rows {
    guard row is { "slots": Array(slots), "grade": grade, .. } &&
      slots.length() == 3 else {
      continue
    }
    let follow = slots[index]
    for slot in [slots[0], follow] {
      if slot is { "meter": meta, .. } {
        attempts += 1
        spent += integer(meta, "elapsed_ms")
      }
      if slot is { "usd": Number(value, ..), .. } {
        fees += value
      } else {
        unpriced = true
      }
      retry += (integer(slot, "provider_attempts") - 1).max(0)
      if slot is { "status": "failed", .. } {
        failures += 1
      }
      if slot is { "status": "missing" | "unresolved", .. } {
        unknown += 1
      }
    }
    if follow is { "meter": meta, .. } {
      bytes += integer(meta, "bytes")
      duration += integer(meta, "elapsed_ms")
    }
    if follow
      is {
        "verified": [{ "tokens": { "input_tokens": Number(n, ..), .. }, .. }],
        ..
      } &&
      integer(follow, "provider_attempts") == 1 {
      tokens += n.to_int()
    } else {
      untraced = true
    }
    guard grade is Object(fields) &&
      fields.get(if index == 1 { "resume" } else { "record" }) is Some(score) else {
      continue
    }
    if slots.all(x => x is { "status": "complete", .. }) {
      paired += 1
    }
    for
      k in [
        "cases", "clean", "correct", "clean_correct", "evidence_updates", "corrections",
        "maintained", "regressions", "stale", "unfounded_changes", "wrong_persistence",
        "missed", "false_alarms", "missing",
      ] {
      totals[k] = totals.get(k).unwrap_or(0) + integer(score, k)
    }
  }
  let correct = totals.get("correct").unwrap_or(0)
  {
    "paired_packs": paired,
    "grades": totals,
    "attempts_including_initial": attempts,
    "failed_slots": failures,
    "pending_slots": unknown,
    "retries": retry,
    "elapsed_ms_including_initial": spent,
    "followup_ms": duration,
    "followup_prompt_bytes": bytes,
    "followup_input_tokens": if untraced || rows.is_empty() {
      Json::null()
    } else {
      ToJson::to_json(tokens)
    },
    "usd_per_correct": if unpriced || correct == 0 {
      Json::null()
    } else {
      ToJson::to_json(fees / correct.to_double())
    },
  }
}

///|
fn session_comparison(rows : Array[Json]) -> Json {
  let splits : Array[Json] = []
  let mut review = true
  let mut requests = 0
  let mut failed = 0
  let mut missing = 0
  let mut pending = 0
  let mut complete = 0
  for row in rows {
    if row is { "slots": Array(slots), .. } {
      for slot in slots {
        match field(slot, "status") {
          "complete" => complete += 1
          "failed" => failed += 1
          "missing" => missing += 1
          _ => pending += 1
        }
        if field(slot, "status") != "missing" {
          requests += 1
        }
      }
    }
  }
  for split in ["history", "future"] {
    let batch = rows.filter(row => field(row, "problem").has_prefix(split + "-"))
    let a = arm_metrics(batch, 1)
    let b = arm_metrics(batch, 2)
    let ok = if a
      is {
        "paired_packs": 4,
        "retries": 0,
        "grades": x,
        "usd_per_correct": Number(p, ..),
        ..
      } &&
      b
      is {
        "paired_packs": 4,
        "retries": 0,
        "grades": y,
        "usd_per_correct": Number(q, ..),
        ..
      } {
      integer(x, "cases") == 32 &&
      integer(y, "cases") == 32 &&
      integer(x, "clean_correct") >= integer(y, "clean_correct") &&
      integer(x, "regressions") == 0 &&
      integer(x, "correct") - integer(y, "correct") >= 4 &&
      p <= q * 1.25
    } else {
      false
    }
    splits.push({
      "split": split,
      "resume": a,
      "record": b,
      "passes_threshold": ok,
    })
    review = review && ok
  }
  {
    "splits": splits,
    "attempted": requests,
    "failed": failed,
    "complete": complete,
    "missing": missing,
    "unresolved": pending,
    "decision": if review {
      "named_review_required"
    } else {
      "hold"
    },
  }
}
