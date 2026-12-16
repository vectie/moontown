///|
async test "paired follow-ups share only the initial decision; regrade the bound branches without model access" {
  let base = @fs.realpath(@fs.tmpdir(prefix="continuity"))
  defer @async.protect_from_cancel(() => @fs.rmdir(base, recursive=true))
  ignore(freeze(base, "public-pair-explicit-test-replay"))
  let pack = "history-0"
  let path = base + "/continuity/" + pack
  guard verified(base, pack)
    is {
      "definition": String(definition),
      "initial": items,
      "arrival": late,
      ..
    } else {
    fail("pack")
  }
  let draft : Json = { "answers": {} }
  let record : Json = { "materials": items, "decision": draft }
  let first = instructions + definition + items.stringify()
  let update = evidence_prompt(late)
  let mut original = ""
  for label in ["initial", "record", "resume"] {
    let slot = path + "/" + label
    dir(slot)
    let prompt = match label {
      "initial" => first
      "resume" => update
      _ => definition + record.stringify() + update
    }
    let req : Json = {
      "model": "moongate/gpt-6.3-astra",
      "action_id": label,
      "prompt": prompt,
      "previous": if label == "resume" {
        original
      } else {
        ""
      },
      "mode": if label == "resume" {
        "resume"
      } else {
        "open"
      },
    }
    if label == "initial" {
      original = digest(req.stringify())
    }
    seal(slot + "/request.json", req)
    let reply : Json = {
      "text": draft.stringify(),
      "conversation": if label == "record" {
        "second"
      } else {
        "first"
      },
      "request": digest(req.stringify()),
    }
    seal(slot + "/completion.json", {
      "model": "gpt-6.3-astra",
      "prompt_hash": digest(prompt),
      "answer": draft,
      "reply": reply,
      "elapsed_ms": "125",
      "usable": true,
    })
  }
  let outcome = continuity_case(base, pack)
  assert_eq(outcome, verify_pair(base, pack, path, outcome))
  assert_true(
    study_review(base, Json::null())
    is {
      "paired_sessions": {
        "attempted": 3,
        "missing": 21,
        "decision": "hold",
        "splits": [
          {
            "resume": {
              "paired_packs": 1,
              "followup_ms": 125,
              "grades": { "missing": 8, .. },
              ..
            },
            ..
          },
          ..,
        ],
        ..
      },
      ..
    },
  )
  let file = path + "/record/completion.json"
  guard read(file) is Object(fields) &&
    fields.get("reply") is Some(Object(response)) else {
    fail("reply")
  }
  response["conversation"] = "first"
  @fs.remove(file)
  seal(file, Json::object(fields))
  assert_true(
    (Some(verify_pair(base, pack, path, outcome)) catch { _ => None }) is None,
  )
}

///|
test "charging both paths fairly requires replicated priced improvements and no failed or missing trials" {
  let slot : Json = {
    "status": "complete",
    "meter": { "elapsed_ms": "101", "bytes": 50 },
    "provider_attempts": 1,
    "verified": [{ "tokens": { "input_tokens": 82 } }],
    "usd": 0.1,
  }
  let rows : Array[Json] = []
  for split in ["history", "future"] {
    for i in 0..<4 {
      rows.push({
        "problem": split + "-" + i.to_string(),
        "slots": [slot, slot, slot],
        "grade": {
          "resume": { "cases": 8, "correct": 8, "clean_correct": 4 },
          "record": { "cases": 8, "correct": 7, "clean_correct": 4 },
        },
      })
    }
  }
  assert_true(
    session_comparison(rows)
    is {
      "decision": "named_review_required",
      "attempted": 24,
      "splits": [
        {
          "resume": {
            "followup_input_tokens": 328,
            "elapsed_ms_including_initial": 808,
            ..
          },
          ..
        },
        ..,
      ],
      ..
    },
  )
  guard rows[6] is { "slots": Array(slots), .. } else { fail("slot") }
  slots[1] = {
    "status": "complete",
    "meter": { "elapsed_ms": 2 },
    "usd": Json::null(),
  }
  assert_true(session_comparison(rows) is { "decision": "hold", .. })
  slots[1] = { "status": "failed", "usd": 0.05 }
  assert_true(
    session_comparison(rows) is { "decision": "hold", "failed": 1, .. },
  )
}
