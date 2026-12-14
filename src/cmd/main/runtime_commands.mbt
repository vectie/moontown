///|
async fn render_run_command(args : Array[String]) -> String {
  let (book, execution, model, goal, allow_no_change) = @goal_run_arguments.parse_options(
    args,
  )
  @moontown.render_goal_run(
    goal,
    book_id=book,
    wenyu_execution=execution,
    wenyu_model=model,
    wenyu_allow_no_change=allow_no_change,
  )
}

///|
async fn render_live_command(args : Array[String]) -> String {
  match args {
    ["status"] =>
      @live_autonomy_runtime.render_live_autonomy_status(
        addons=@standard.addons(),
      )
    ["refresh"] =>
      @live_autonomy_runtime.refresh_live_autonomy_spine(
        addons=@standard.addons(),
      )
    _ => @moontown.load_or_create_saved_dashboard()
  }
}

///|
async fn render_daemon_command(args : Array[String]) -> String {
  match args {
    [] | ["status"] => @runtime_status.render_saved_town_status()
    ["tick"] => @moontown.daemon_tick_saved_town()
    ["start"] => @daemon_runtime.daemon_start_saved_town()
    ["restart"] =>
      @daemon_runtime.write_daemon_restart_request(reason="manual request")
    ["restart", reason] => @daemon_runtime.write_daemon_restart_request(reason~)
    ["stop"] => @daemon_runtime.daemon_stop_saved_town()
    ["doctor"] => @daemon_runtime.daemon_doctor_saved_town()
    ["supervise", "--worker"] => @moontown.daemon_supervise_saved_town()
    ["supervise", "--once"] =>
      @moontown.daemon_supervise_saved_town(max_checks=1, sleep_ms=0)
    ["run", "--once"] =>
      @moontown.daemon_run_saved_town(max_ticks=1, sleep_ms=0)
    ["run", "--worker"] =>
      @moontown.daemon_run_saved_town(preserve_supervisor=true)
    ["run"] => @moontown.daemon_run_saved_town()
    _ => @moontown.load_or_create_saved_dashboard()
  }
}
