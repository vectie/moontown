///|
test "oneoff client keeps forms and retained result across interruption but rejects stale result identity" {
  let state : @collaboration_contract.Client = {
    ..@collaboration_contract.Client::new(),
    dirty: false,
    revision: "r-source",
  }
  let pending = state.begin("oneoff-start", state.draft.draft_id)
  assert_eq(
    pending.begin("oneoff-start", state.draft.draft_id).generation,
    pending.generation,
  )
  let work = {
    ..@collaboration_contract.empty_work(state.draft.draft_id, state.revision),
    status: "completed",
    result_digest: "sha256:fixture",
  }
  let reply : @collaboration_contract.Reply = {
    contract_version: "moontown.collaboration.reply.v1",
    request_id: pending.generation.to_string(),
    action: "oneoff-start",
    ok: true,
    error: "",
    books: [],
    drafts: [],
    saved: None,
    prepared: None,
    work: Some(work),
    outcomes: [],
    outcome: None,
    source_listing: None,
  }
  let ready = pending.settle(
    pending.generation,
    "oneoff-start",
    ToJson::to_json(reply).stringify(),
  )
  assert_eq(ready.work, Some(work))
  let form = ready.edit("work_rationale", "Retain the uncertainty")
  assert_false(form.dirty)
  assert_eq(form.work, ready.work)
  let refresh = form.begin("oneoff-read", form.draft.draft_id)
  let interrupted = refresh.settle(
    refresh.generation,
    "oneoff-read",
    "broken response",
  )
  assert_eq(interrupted.work, ready.work)
  assert_eq(
    interrupted.work_fields.get("work_rationale"),
    Some("Retain the uncertainty"),
  )
  let stale = pending.settle(
    pending.generation,
    "oneoff-start",
    ToJson::to_json({ ..reply, work: Some({ ..work, revision: "r-other", }), }).stringify(),
  )
  assert_eq(stale.work, None)
  assert_true(stale.notice.contains("another"))
  let edit = ready.edit("question", "A changed question")
  assert_true(edit.work is None)
  assert_false(edit.begin("oneoff-start", edit.draft.draft_id).busy())
}

///|
test "review drafts belong to one decision and one version of the signed-in result" {
  let initial = @collaboration_contract.Client::new()
  let assigned : @collaboration_contract.WorkDecision = {
    decision_id: "accept",
    reviewer_id: "reviewer-a",
    reviewer_name: "Reviewer A",
    prompt: "Review this result",
    decision: "pending",
    rationale: "",
  }
  let work = {
    ..@collaboration_contract.empty_work(initial.draft.draft_id, "r-source"),
    status: "completed",
    result_digest: "sha256:fixture",
    operator_id: "reviewer-a",
    review_version: 1,
    decisions: [
      assigned,
      { ..assigned, decision_id: "follow-up", },
      { ..assigned, decision_id: "other", reviewer_id: "reviewer-b", },
    ],
  }
  let state = {
    ..initial,
    dirty: false,
    revision: work.revision,
    work: Some(work),
  }
  let same_decision = state
    .edit("work_decision_id", "accept")
    .edit("work_decision", "approve")
  assert_false(same_decision.begin("oneoff-decide", work.draft_id).busy())
  let draft = same_decision.edit("work_rationale", "Reviewed the evidence")
  assert_true(draft.review_decision_ready())
  let different_decision = draft.edit("work_decision_id", "follow-up")
  assert_eq(different_decision.work_fields.get("work_rationale"), None)
  assert_false(different_decision.review_decision_ready())
  let another_reviewer = draft
    .edit("work_decision_id", "other")
    .edit("work_decision", "approve")
    .edit("work_rationale", "Should never be sent")
  assert_false(another_reviewer.begin("oneoff-decide", work.draft_id).busy())

  let refresh = draft.begin("oneoff-read", work.draft_id)
  let reply : @collaboration_contract.Reply = {
    contract_version: "moontown.collaboration.reply.v1",
    request_id: refresh.generation.to_string(),
    action: "oneoff-read",
    ok: true,
    error: "",
    books: [],
    drafts: [],
    saved: None,
    prepared: None,
    work: Some(work),
    outcomes: [],
    outcome: None,
    source_listing: None,
  }
  let unchanged = refresh.settle(
    refresh.generation,
    "oneoff-read",
    ToJson::to_json(reply).stringify(),
  )
  assert_true(unchanged.review_decision_ready())
  for updated in [{ ..work, review_version: 2, }, { ..work, operator_id: "", }] {
    let refreshed = refresh.settle(
      refresh.generation,
      "oneoff-read",
      ToJson::to_json({ ..reply, work: Some(updated), }).stringify(),
    )
    assert_eq(refreshed.work_fields.get("work_rationale"), None)
    assert_false(refreshed.review_decision_ready())
  }

  let pending = draft.begin("oneoff-decide", work.draft_id)
  let decided = pending.settle(
    pending.generation,
    "oneoff-decide",
    ToJson::to_json({
      ..reply,
      action: "oneoff-decide",
      request_id: pending.generation.to_string(),
      work: Some({
        ..work,
        review_version: 2,
        decisions: [
          {
            ..assigned,
            decision: "approve",
            rationale: "Reviewed the evidence",
          },
        ],
      }),
    }).stringify(),
  )
  assert_eq(decided.notice, "决定已提交。")
  assert_eq(decided.work_fields.get("work_rationale"), None)
  assert_false(decided.review_decision_ready())
}
