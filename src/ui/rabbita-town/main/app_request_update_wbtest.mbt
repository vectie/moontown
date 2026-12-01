///|
test "request readiness treats whitespace as missing text" {
  assert_true(!has_text(""))
  assert_true(!has_text("   \n  "))
  assert_true(has_text(" watch OPC "))
}

///|
test "request submission models expose clear ready and missing states" {
  let model = init_model()
  let operator_submitting = operator_request_submitting_model(model)
  assert_true(operator_submitting.request_submitting)
  assert_true(operator_submitting.request_status.contains("Saving this watch"))
  let operator_missing = operator_request_missing_required_fields_model(model)
  assert_true(operator_missing.request_status.contains("title and a request"))
  let book_submitting = book_template_request_submitting_model(model)
  assert_true(book_submitting.book_request_submitting)
  assert_eq(book_submitting.book_request_status, "")
  let book_missing = book_template_request_missing_required_fields_model(model)
  assert_eq(
    book_missing.book_request_status,
    "请填写名称和至少一个资料网站。",
  )
}

///|
test "request result parser handles invalid and mismatched json" {
  let invalid = parse_request_submit_result("{bad json")
  assert_true(!invalid.ok)
  assert_eq(invalid.error.unwrap(), "Request endpoint returned invalid JSON.")
  let mismatched = parse_request_submit_result("{\"ok\":\"yes\"}")
  assert_true(!mismatched.ok)
  assert_eq(
    mismatched.error.unwrap(),
    "Request endpoint response did not match the expected contract.",
  )
}

///|
test "request status message helpers keep operator and book paths distinct" {
  assert_eq(
    operator_request_success_status("goal-opc", "request-1", "accepted"),
    "Watch accepted. MoonTown will run it on the next check.",
  )
  assert_eq(
    operator_request_failure_status("network error"),
    "Could not confirm the save. The watch may already be saved. Check accepted watches before trying again. Details: network error",
  )
  assert_eq(
    book_template_request_failure_status("missing website"),
    "提交未确认，请先核对研究状态。missing website",
  )
}

///|
test "operator request result model clears submit flag and refreshes ledgers" {
  let model = { ..init_model(), request_submitting: true, }
  let next = operator_request_success_model(
    model, "goal-opc", "request-1", "accepted",
  )
  assert_true(!next.request_submitting)
  assert_true(next.request_status.contains("Watch accepted"))
  assert_true(!next.request_status.contains("request-1"))
  assert_eq(next.standing_goals_version, standing_goals_version())
  assert_eq(next.operator_requests_version, operator_requests_version())
}

///|
test "book template result model clears submit flag and refreshes request state" {
  let model = book_template_request_submitting_model(init_model())
  let (_, next) = book_template_request_result_update(
    "{\"ok\":true,\"request_id\":\"book-request-1\",\"status\":\"pending\"}", model,
  )
  assert_true(!next.book_request_submitting)
  assert_eq(next.book_request_status, "研究请求已排队。")
  assert_true(!next.book_request_status.contains("book-request-1"))
  assert_eq(next.live_autonomy_version, live_autonomy_version())
  assert_eq(
    next.book_template_requests_version,
    book_template_requests_version(),
  )
}

///|
test "book submission keeps one pending draft and requires an actual receipt" {
  let draft = {
    ..init_model(),
    book_request_title: "Energy reports",
    book_request_websites: "https://example.org/reports",
  }
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let mut writes = 0
  let mut sent_title = ""
  let capture = fn(_, model : Model) {
    writes += 1
    sent_title = model.book_request_title
    @rabbita.none
  }
  let (_, pending) = submit_book_template_request_update(
    dispatch,
    draft,
    submit=capture,
  )
  assert_false(book_template_request_ready(pending))
  let edited = update_book_template_request_form(
    pending,
    BookTemplateRequestTitle("Changed during save"),
  )
  assert_eq(edited.book_request_title, draft.book_request_title)
  let (_, repeated) = submit_book_template_request_update(
    dispatch,
    edited,
    submit=capture,
  )
  assert_eq(writes, 1)
  assert_eq(sent_title, draft.book_request_title)
  assert_true(repeated.book_request_submitting)
  for body in ["{\"ok\":true}", "{\"ok\":true,\"request_id\":\" \"}"] {
    let (_, next) = book_template_request_result_update(body, repeated)
    assert_false(next.book_request_submitting)
    assert_true(next.book_request_status.has_prefix("提交未确认"))
    assert_eq(next.book_request_title, draft.book_request_title)
    let (_, idle) = book_template_request_result_update(
      "{\"ok\":true,\"request_id\":\"late\"}", next,
    )
    assert_eq(idle.book_request_status, next.book_request_status)
  }
}
