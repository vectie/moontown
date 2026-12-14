///|
pub async fn daemon_tick_saved_town(
  addons~ : @town_host.Addons = @town_host.Addons::empty(),
  allow_bootstrap~ : Bool = false,
  snapshot_path~ : String = @storage.default_snapshot_path(),
  book_catalog_path~ : String = @moonbook.default_catalog_path(),
  respect_runtime_lock~ : Bool = true,
) -> String {
  ignore(@system_settings_runtime.load_and_install_system_settings())
  if respect_runtime_lock &&
    @daemon_runtime.daemon_tick_runtime_lock_active(snapshot_path) {
    return "MoonTown daemon tick skipped because another live daemon worker is already ticking. Use the existing daemon loop instead of overlapping manual ticks."
  }
  let context = prepare_daemon_tick_context(
    snapshot_path,
    book_catalog_path,
    allow_bootstrap~,
  )
  append_daemon_context_phase_log(context, "start")
  run_daemon_supervision_phase(context, snapshot_path)
  append_daemon_context_phase_log(context, "standing-goals")
  let standing_goals = run_daemon_standing_goal_phase(
    context.state,
    context.mayor,
    context.catalog,
    context.paths,
    snapshot_path,
    context.next_tick_sequence,
  )
  let tick : @town_host.TickContext = {
    snapshot_path,
    book_catalog_path,
    sequence: context.next_tick_sequence,
    has_live_execution: @core.live_external_execution_count(context.state) > 0,
  }
  let jobs = @daemon_runtime.installed_schedules(
    context.daemon,
    addons,
    legacy=allow_bootstrap,
  )
  @daemon_runtime.run_daemon_scheduled_jobs(
    context.state,
    jobs,
    tick,
    context.paths.log_path,
    addons,
  )
  let events = addons.run_tick(tick)
  finish_daemon_tick(
    context, snapshot_path, jobs, standing_goals, events, addons,
  )
}

///|
async fn run_daemon_supervision_phase(
  context : DaemonTickContext,
  snapshot_path : String,
) -> Unit {
  append_daemon_context_phase_log(context, "supervision")
  run_supervision_cycle(
    context.state,
    context.mayor,
    context.catalog,
    snapshot_path~,
    standing_goals=context.standing_goals,
    tick=Some(context.next_tick_sequence),
  )
}
