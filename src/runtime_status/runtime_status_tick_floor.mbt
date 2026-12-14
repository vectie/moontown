///|
pub async fn effective_daemon_tick(
  snapshot_path : String,
  daemon : @scheduler.DaemonState,
  state : @core.TownState,
  standing_goals : Array[@core.StandingGoal],
  watcher_records : Array[@core.WatcherRunRecord],
) -> Int32 {
  daemon_tick_floor(
    snapshot_path,
    @daemon_runtime.default_daemon_log_path(snapshot_path~),
    daemon,
    standing_goals,
    watcher_records,
    state,
  )
}

///|
pub async fn daemon_tick_floor(
  snapshot_path : String,
  log_path : String,
  daemon : @scheduler.DaemonState,
  standing_goals : Array[@core.StandingGoal],
  watcher_records : Array[@core.WatcherRunRecord],
  state : @core.TownState,
) -> Int32 {
  @daemon_runtime.daemon_tick_floor(
    snapshot_path, log_path, daemon, standing_goals, watcher_records, state,
  )
}

///|
pub fn daemon_rebased_to_tick_floor(
  daemon : @scheduler.DaemonState,
  tick_floor : Int32,
) -> @scheduler.DaemonState {
  @daemon_runtime.daemon_rebased_to_tick_floor(daemon, tick_floor)
}
