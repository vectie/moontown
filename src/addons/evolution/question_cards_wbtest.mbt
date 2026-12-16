///|
async fn mock_answer(folder : String, answer : Json) -> Unit {
  dir(folder)
  seal(folder + "/started.json", "1")
  seal(folder + "/completion.json", {
    "model": "gpt-6.3-astra",
    "started": "1",
    "usable": true,
    "answer": answer,
  })
}

///|
async fn mock_panel(base : String) -> (String, String, Json) {
  ignore(freeze(base, "fixture-independent-questions"))
  let pack = "history-0"
  let root = base + "/comparison/" + pack
  let key = verified(base, pack, key=true)
  guard key is Object(cases) &&
    cases.keys().next() is Some(k) &&
    cases.get(k) is Some({ "pair": [x, y], "valid": v, .. }) else {
    fail("Missing test data")
  }
  let triple : Json = [x, y, v]
  let wrong : Json = [0, 1, false]
  for arm in ["A", "B", "C", "D"] {
    for i in 0..<(if arm == "A" { 1 } else { 18 }) {
      let q = match arm {
        "A" => "why"
        "B" | "C" => "which time"
        _ => "which units"
      }
      let answers : Map[String, Json] = Map([
        (k, if i < 9 { wrong } else { triple }),
      ])
      let vote : Json = {
        "question": q,
        "method": "audit",
        "rival": "incomplete data",
        "test": "compute again",
        "private": "do not export",
        "share_method": arm == "D",
        "answers": Json::object(answers),
        "team": arm,
        "why": "do not export",
      }
      mock_answer(root + "/" + arm + "/slot-" + i.to_string(), vote)
    }
  }
  ignore(compare_arms(base, pack))
  let masked = blind_questions(base, pack)
  assert_eq(masked, blind_questions(base, pack))
  guard masked
    is {
      "packet": String(hash),
      "review": { "questions": Array(cards), .. },
      ..
    } &&
    cards.length() == 3 else {
    fail("Anonymize duplicate submissions")
  }
  for
    hidden in [
      "do not export", "share_method", "team", "participant", "answers", "votes",
      "arm", "slot-",
    ] {
    assert_false(masked.stringify().contains(hidden))
  }
  let rows : Array[Json] = []
  let mut offered = ""
  let mut private = ""
  for card in cards {
    let id = field(card, "id")
    guard card is { "text": text, .. } else { fail("No question") }
    let q = field(text, "question")
    if q == "which units" {
      offered = id
    }
    if q == "which time" {
      private = id
    }
    rows.push({
      "id": id,
      "case": k,
      "reason": "review",
      "judgment": if q == "which units" {
        "new"
      } else {
        "known"
      },
      "calculation": "recalculated rows",
      "excluded_because": "observed counterexample",
      "answer": if q == "why" {
        wrong
      } else {
        triple
      },
    })
  }
  let form : Json = {
    "packet": hash,
    "manual_ms": 8,
    "reviewer": "fixture",
    "findings": rows,
  }
  (offered, private, form)
}

///|
async test "blind claim review distinguishes unreviewed, duplicate, failed calculation and results beyond all drafts" {
  let base = @fs.realpath(@fs.tmpdir(prefix="review-questions"))
  defer @async.protect_from_cancel(() => @fs.rmdir(base, recursive=true))
  let (_, private, form) = mock_panel(base)
  let pack = "history-0"
  assert_true(
    question_outcomes(base, pack) is { "cards": 3, "unreviewed": 3, .. },
  )
  assert_true(
    (Some(assess_questions(base, pack, { "packet": "other" })) catch {
      _ => None
    })
    is None,
  )
  let proof = assess_questions(base, pack, form)
  assert_eq(proof, assess_questions(base, pack, form))
  let result = question_outcomes(base, pack)
  assert_true(
    result
    is {
      "cards": 3,
      "unreviewed": 0,
      "disagreed": 1,
      "arms": {
        "A": { "matched_rechecks": 0, .. },
        "B": {
          "candidates": 9,
          "unique_cards": 1,
          "matched_rechecks": 1,
          "reviewed_new": 0,
          ..
        },
        "C": { "new_correct_cases_beyond_drafts": 0, .. },
        "D": {
          "reviewed_new": 1,
          "reviewed_exclusions": 1,
          "new_correct_cases_beyond_drafts": 1,
          "adopted": 0,
          ..
        },
        ..
      },
      ..
    },
  )
  assert_true(
    study_review(base, Json::null()) is { "question_reviews": [detail], .. } &&
    detail == result,
  )
  assert_true(
    (Some(offer_question(base, pack, private)) catch { _ => None }) is None,
  )
  assert_false(@fs.exists(base + "/candidates"))
  let file = base + "/comparison/history-0/D/submitted.json"
  let ballot = read(file)
  guard ballot is { "votes": Array(votes), .. } && votes[0] is Object(fields) else {
    fail("No ballots")
  }
  fields["share_method"] = false
  @fs.remove(file)
  seal(file, ballot)
  assert_true((Some(blind_questions(base, pack)) catch { _ => None }) is None)
}

///|
test "one prior success or one missing answer prevents a claim beyond the initial drafts" {
  let key : Json = { "k": { "pair": [3, 2], "valid": true } }
  let drafts = Array::make(28, ({ "answers": { "k": [4, 2, true] } } : Json))
  assert_true(beyond_drafts(key, "k", drafts))
  drafts[7] = Json::null()
  assert_false(beyond_drafts(key, "k", drafts))
  drafts[7] = { "answers": { "k": [3, 2, true] } }
  assert_false(beyond_drafts(key, "k", drafts))
}

///|
async test "shared question runs through the method worker and a different Book, then leaves the active counts on withdrawal" {
  if @env.get_env_var("MOONTOWN_REVIEWED_CHECKER_SHA256") is None {
    return
  }
  let root = @fs.realpath(@fs.tmpdir(prefix="question-offer"))
  defer @async.protect_from_cancel(() => @fs.rmdir(root, recursive=true))
  let (id, _, form) = mock_panel(root)
  let pack = "history-0"
  ignore(assess_questions(root, pack, form))
  let author = "trial-" + id
  let origin = root + "/candidates/" + author + "/" + id
  mock_answer(origin + "/implement", { "source": reviewed_source })
  let offer = offer_question(root, pack, id)
  assert_eq(offer, offer_question(root, pack, id))
  let version = field(offer, "version")
  assert_false(version.is_empty())
  for name in ["transfer-0", "offline-0"] {
    let path = root + "/methods/" + version + "/transfers/Reader/" + name
    guard verified(root, name, key=true) is Object(cases) else {
      fail("No cases")
    }
    let decisions : Map[String, Json] = Map([])
    for id, _ in cases {
      decisions[id] = [0, 1, true]
    }
    mock_answer(path + "/independent", { "answers": Json::object(decisions) })
    mock_answer(path + "/choose", {
      "choice": "adopt",
      "why": "test the method",
    })
    let received = transfer(root, version, "Reader", name)
    assert_true(
      received
      is {
        "result": { "execution": "success", "after": { "correct": 8, .. }, .. },
        ..
      },
    )
    assert_eq(received, transfer(root, version, "Reader", name))
  }
  assert_true(
    question_outcomes(root, pack)
    is {
      "arms": { "D": { "offered": 1, "adopted": 1, "retained": 1, .. }, .. },
      ..
    },
  )
  ignore(withdraw(root, version, author, "stop"))
  assert_true(
    question_outcomes(root, pack)
    is {
      "arms": { "D": { "offered": 0, "adopted": 0, "retained": 0, .. }, .. },
      ..
    },
  )
  assert_true(offer_question(root, pack, id) is { "status": "withdrawn", .. })
}

///|
async test "a separate judge sees the anonymous pool once, with one shared meter outside arm budgets" {
  let base = @fs.realpath(@fs.tmpdir(prefix="independent-judge"))
  defer @async.protect_from_cancel(() => @fs.rmdir(base, recursive=true))
  let (_, _, form) = mock_panel(base)
  let pack = "history-0"
  let folder = base + "/comparison/" + pack + "/judge"
  guard form is { "findings": Array(rows), .. } else { fail("No fixture") }
  mock_answer(folder, { "findings": rows })
  let receipt = judge_questions(base, pack)
  assert_true(receipt is { "assessed": 3, .. })
  assert_eq(receipt, judge_questions(base, pack))
  let prompt = field(read(folder + "/request.json"), "prompt")
  for
    hidden in [
      "share_method", "do not export", "participant", "votes", "answers", "assignment",
      "history-0", "slot-", "trial-",
    ] {
    assert_false(prompt.contains(hidden))
  }
  assert_true(
    study_review(base, Json::null())
    is {
      "question_reviews": [
        {
          "judge": { "status": "complete", "usd": Null, .. },
          "unreviewed": 0,
          "manual_ms": 0,
          "arms": { "D": { "matched_rechecks": 1, .. }, .. },
          ..
        },
      ],
      "comparisons": [
        { "A": { "attempts": 1, .. }, "D": { "attempts": 18, .. }, .. },
        ..,
      ],
      ..
    },
  )
}

///|
test "verification can be prose or an ordered list but cannot contain blank steps" {
  assert_true(has_verification({ "verify": "repeat" }))
  assert_true(has_verification({ "verify": ["freeze", "replay"] }))
  assert_false(has_verification({ "verify": [] }))
  assert_false(has_verification({ "verify": ["run", " "] }))
  assert_false(has_verification({ "verify": ["run", true] }))
  assert_false(has_verification({ "verify": null }))
}

///|
async test "a commented refusal stays unimplemented even when replayed from a sealed coding slot" {
  let root = @fs.realpath(@fs.tmpdir(prefix="no-checker"))
  defer @async.protect_from_cancel(() => @fs.rmdir(root, recursive=true))
  let origin = root + "/candidates/A/observations"
  let reason = "///|\n  // fn check(rows) is undefined for this evidence"
  let description : Json = { "check": "trend" }
  let old = checker_spec + description.stringify()
  mock_answer(origin + "/implement", { "source": reason })
  seal(origin + "/implement/request.json", {
    "model": "moongate/gpt-6.2-sol",
    "action_id": "implement",
    "prompt": old,
    "previous": "",
    "mode": "oneoff",
  })
  assert_true(
    implement_candidate(root, "A", "observations", Json::null(), description)
    is { "status": "no_implementation", .. },
  )
  assert_false(@fs.exists(root + "/methods"))
  assert_true(checker_request(root, "adapt", "").contains("含截止时点"))
  assert_true(checker_supplied("// comment\n".repeat(2000) + reviewed_source))
  let card : Json = {
    "owner": "A",
    "description": description,
    "implementation": digest(reason),
  }
  let version = digest(card.stringify())
  let base = root + "/methods/" + version
  dir(base)
  seal(base + "/candidate.json", card)
  seal(base + "/tool.json", { "source": reason })
  assert_true(uptake(root, version, []) is { "stage": "no_implementation", .. })
  assert_true(
    (Some(transfer(root, version, "B", "transfer-0")) catch { _ => None })
    is None,
  )
  assert_false(@fs.exists(base + "/transfers"))
}
