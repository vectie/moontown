///|
test "daemon planbook duplicate repair message is stable" {
  assert_eq(
    @planbook_runtime.planbook_daemon_repair_duplicate_message(),
    "PlanBook repair already active; daemon did not create a duplicate repair task.",
  )
}
