///|
fn specimen(name : String) -> Json {
  version_link(name, "1", Json::string(name))
}

///|
fn fixture_plan() -> Json {
  {
    "contract_version": "moontown.capability_experiment.v1",
    "experiment_id": "duration",
    "scope_id": "demo",
    "baseline_capability": specimen("old"),
    "challenger_capability": specimen("new"),
    "baseline_participant_ids": ["A"],
    "challenger_participant_ids": ["B"],
    "minimum_observations_per_arm": 1,
    "minimum_accepted_rate_delta": 0.2,
    "maximum_challenger_rejection_rate": 0.3,
  }
}

///|
fn fixture_activation(link : Json) -> Json {
  {
    "contract_version": "moonbook.bookkeeper.capability_activation_request.v1",
    "request": specimen("request"),
    "receipt": specimen("receipt"),
    "scope_id": "demo",
    "rollout_mode": "canary",
    "challenger_participant_ids": ["B"],
    "max_observations": 6,
    "experiment": link,
    "old_capability": specimen("old"),
    "new_capability": specimen("new"),
    "rollback": specimen("undo"),
    "activation_review": specimen("review"),
    "activation_reviewer_id": "test-reviewer",
    "activation_reviewer_authority_ref": "fixture-only",
    "requested_at": "100",
    "adoption_authorized": true,
    "source_side_effects_applied": false,
    "activation_side_effects_applied": false,
  }
}

///|
fn sample_row(who : String, success : Bool) -> Json {
  {
    "observation_id": who,
    "scope_id": "demo",
    "participant_id": who,
    "assignment": if who == "A" {
      "baseline"
    } else {
      "challenger"
    },
    "capability": specimen(if who == "A" { "old" } else { "new" }),
    "outcome": specimen(who + "-result"),
    "reward_evidence": specimen(who + "-report"),
    "accepted": success,
    "recorded_at": "120",
  }
}

///|
test "Flow evidence lacks an experiment ID and cannot migrate across scope or version" {
  let plan = fixture_plan()
  let link = version_link("duration", "1", plan)
  guard fixture_activation(link) is Object(map) else { fail("bad fixture") }
  map["contract_version"] = "moonflow.capability_loop.v1"
  map["activation_id"] = "canary"
  map["status"] = "active"
  map["activated_at"] = "101"
  map["observations"] = [sample_row("A", true), sample_row("B", false)]
  let original = score_version(Json::object(map), plan)
  assert_true(
    original is { "result": { "recommendation": "rollback", .. }, .. },
  )
  map["observations"] = [
    sample_row("B", false),
    sample_row("A", true),
    sample_row("A", true),
  ]
  assert_eq(score_version(Json::object(map), plan), original)
  map["observations"] = [sample_row("A", true), sample_row("A", false)]
  assert_true(
    (Some(score_version(Json::object(map), plan)) catch { _ => None }) is None,
  )
  map["observations"] = [sample_row("A", true)]
  for
    field in [
      "scope_id", "experiment", "old_capability", "new_capability", "challenger_participant_ids",
    ] {
    let changed = map.copy()
    changed[field] = "other"
    assert_true(
      (Some(score_version(Json::object(changed), plan)) catch { _ => None })
      is None,
    )
  }
}

///|
async fn review_fixture(
  book : String,
  outcome : Json,
  decision : String,
  at : String,
) -> Unit {
  let grant : Json = {
    "reviewer_id": "test-reviewer",
    "authority_ref": "fixture-only",
    "scope_id": "demo",
    "authorized": true,
    "experiment_outcome": outcome,
    "decision": decision,
    "activation_id": "canary",
  }
  let request : Json = {
    "contract_version": "moonflow.capability_loop.v1",
    "settlement_id": decision,
    "scope_id": "demo",
    "decision": decision,
    "experiment_outcome": outcome,
    "reviewer_id": "test-reviewer",
    "reviewer_authority_ref": "fixture-only",
    "review_evidence": version_link(decision, "1", grant),
    "settled_at": at,
  }
  let base = version_root(book) + "/reviews"
  dir(base)
  assert_true((Some(settle(book, "demo", request)) catch { _ => None }) is None)
  seal(base + "/" + decision + ".json", grant)
  let done = settle(book, "demo", request)
  assert_eq(settle(book, "demo", request), done)
}

///|
async test "real Flow and Claw select the next task, isolate old jobs and roll back after review" {
  if @env.get_env_var("MOONTOWN_MOONFLOW_BIN") is None {
    return
  }
  let book = @fs.realpath(@fs.tmpdir(prefix="capability-test"))
  defer @async.protect_from_cancel(() => @fs.rmdir(book, recursive=true))
  let link = publish_plan(book, fixture_plan())
  let file = book + "/activation.json"
  seal(file, fixture_activation(link))
  ignore(
    @integration.run_json(setting("MOONTOWN_MOONFLOW_BIN"), [
      "activate-capability", book, file, "canary", "101",
    ]),
  )
  assert_true(
    evaluate_version(book, "demo")
    is {
      "replayed": false,
      "result": { "recommendation": "hold", "evidence_complete": false, .. },
      ..
    },
  )
  assert_true(sweep(book) is [{ "evaluation": { "replayed": true, .. }, .. }])
  for who in ["A", "B"] {
    let selected = select_task(book, "demo", who, who, Json::string(who))
    assert_true(
      selected is { "selected": { "selected_capability": v, .. }, .. } &&
      v == specimen(if who == "A" { "old" } else { "new" }),
    )
    let row = sample_row(who, who == "B")
    assert_eq(observe_task(book, "demo", who, row), row)
    assert_eq(observe_task(book, "demo", who, row), row)
  }
  guard evaluate_version(book, "demo")
    is {
      "experiment_outcome": result,
      "result": { "recommendation": "promote", .. },
      ..
    } else {
    fail("unexpected recommendation")
  }
  assert_true(
    select_task(book, "demo", "A", "pending", "1")
    is { "selected": { "assignment": "baseline", .. }, .. },
  )
  review_fixture(book, result, "promote", "150")
  assert_true(
    select_task(book, "demo", "A", "next", "2")
    is { "selected": { "assignment": "challenger", .. }, .. },
  )
  assert_true(
    select_task(book, "demo", "A", "pending", "1")
    is { "selected": { "assignment": "baseline", .. }, .. },
  )
  review_fixture(book, result, "rollback", "170")
  assert_true(
    select_task(book, "demo", "B", "reverted", "3")
    is { "selected": { "assignment": "baseline", .. }, .. },
  )
  assert_eq(@fs.readdir(version_root(book) + "/evaluations/demo").length(), 2)
}
