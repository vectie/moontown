///|
test "daemon scheduled jobs honor real interval ticks" {
  let every_tick = @scheduler.default_daemon_jobs().get(0).unwrap()
  let every_two_ticks = @scheduler.default_daemon_jobs().get(3).unwrap()
  let every_ten_ticks = @scheduler.default_daemon_jobs().get(4).unwrap()
  let every_sixty_ticks = @scheduler.default_daemon_jobs().get(5).unwrap()
  assert_true(daemon_scheduled_job_due(every_tick, 7))
  assert_true(!daemon_scheduled_job_due(every_two_ticks, 7))
  assert_true(daemon_scheduled_job_due(every_two_ticks, 8))
  assert_true(!daemon_scheduled_job_due(every_ten_ticks, 9))
  assert_true(daemon_scheduled_job_due(every_ten_ticks, 10))
  assert_true(!daemon_scheduled_job_due(every_sixty_ticks, 59))
  assert_true(daemon_scheduled_job_due(every_sixty_ticks, 60))
}
