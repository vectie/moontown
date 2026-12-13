///|
test "communication hall cursor routes require unambiguous workspace identities" {
  assert_true(
    communication_hall_route("/api/communication-hall/valley-market/sessions")
    is Some(HallSessions("valley-market")),
  )
  assert_true(
    communication_hall_route(
      "/api/communication-hall/valley-market/sessions/run-17/events/100",
    )
    is Some(HallEvents("valley-market", "run-17", 100)),
  )
  assert_true(
    communication_hall_route(
      "/api/communication-hall/valley-market/sessions/run-17/inbox/investor-a/9",
    )
    is Some(HallInbox("valley-market", "run-17", "investor-a", 9)),
  )
  for
    path in [
      "/api/communication-hall/%2e%2e/sessions", "/api/communication-hall/valley-market/sessions/../events/100",
      "/api/communication-hall/valley-market/sessions/run-17/events/-1", "/api/communication-hall/valley-market/sessions/run-17/events/1/extra",
    ] {
    assert_true(communication_hall_route(path) is None)
  }
}
