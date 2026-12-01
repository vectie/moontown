///|
test "operator request submit labels reflect pending state" {
  assert_eq(operator_request_submit_label(false), "保存关注")
  assert_eq(operator_request_submit_label(true), "保存中…")
}

///|
test "book template request submit labels reflect pending state" {
  assert_eq(book_template_request_submit_label(false), "创建研究")
  assert_eq(book_template_request_submit_label(true), "提交中…")
}

///|
test "book composer freezes all fields while its submission is pending" {
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let model = init_model()
  let pending = disclosure_test_html(
    render_book_template_composer(
      dispatch,
      book_template_request_submitting_model(model),
    ),
  )
  let fields = pending
    .split(">")
    .filter(tag => tag.contains("<input") || tag.contains("<textarea"))
    .collect()
  assert_eq(fields.length(), 6)
  assert_true(fields.all(tag => tag.contains("disabled")))
  assert_true(pending.contains("提交中…"))
}

///|
test "book template target label uses professional default copy" {
  assert_eq(book_template_request_target_label(), "Queues a new book")
}

///|
test "book template intro explains durable PDF evidence workflow" {
  let intro = book_template_request_intro()
  assert_true(intro.contains("fetch PDFs"))
  assert_true(intro.contains("approved websites"))
  assert_true(intro.contains("extract text"))
  assert_true(intro.contains("accepted knowledge changes"))
}

///|
test "operator request summary includes accepted request details" {
  let request : OperatorRequestSnapshot = {
    id: "request-1",
    status: "accepted",
    created_at: "2026-06-06T08:00:00Z",
    title: "Track OPC news",
    prompt: "Watch official sources.\nNotify only on source-backed change.",
    target_book_id: "research-opc",
    cadence_ticks: 60,
    source_policy: "web-first",
    quality_threshold: 85,
    standing_goal_id: "watch-opc",
    material_watch: None,
  }
  let summary = operator_request_last_summary_from_snapshot(request)
  assert_true(summary.contains("Last accepted watch: Track OPC news"))
  assert_true(summary.contains("for research-opc"))
  assert_true(summary.contains("Status accepted"))
  assert_true(summary.contains("check interval 60 ticks"))
  assert_true(summary.contains("quality 85%"))
  assert_true(summary.contains("Request: Watch official sources."))
  assert_true(!summary.contains("request-1"))
  assert_true(!summary.contains("watch-opc"))
  assert_true(!summary.contains("web-first"))
}

///|
test "operator request empty summary is explicit" {
  assert_true(
    operator_request_empty_last_summary().contains(
      "No watches have been accepted",
    ),
  )
}
