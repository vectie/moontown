///|
test "a new round cannot accept an in-flight edit for a previous event" {
  let config = fixture_config()
  check_round({}, config)
  check_round({ "expected_event_id": "coffee-01" }, config)
  let stale = try {
    check_round({ "expected_event_id": "coffee-00" }, config)
    false
  } catch {
    CreativeError::Conflict(_) => true
    _ => false
  }
  assert_true(stale)
}
