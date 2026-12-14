///|
test "daemon pid liveness requires positive process probe" {
  assert_true(!daemon_pid_effectively_alive(false, 42, true, true))
  assert_true(!daemon_pid_effectively_alive(false, 42, false, true))
  assert_true(!daemon_pid_effectively_alive(false, 0, true, true))
  assert_true(!daemon_pid_effectively_alive(false, 42, true, false))
  assert_true(daemon_pid_effectively_alive(true, 42, false, false))
}

///|
async test "daemon records the worker PID even when its launcher survives it" {
  let path = @fs.tmpdir(prefix="town-pid-") + "/town.json"
  let pid = daemon_current_process_pid(path)
  assert_true(pid > 0)
  assert_eq(
    @process.run("sh", [
      "-c",
      "test \"$PPID\" = \"$1\"",
      "check-worker",
      "\{pid}",
    ]),
    0,
  )
}
