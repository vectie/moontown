///|
async fn finish_daemon_tick(
  context : DaemonTickContext,
  snapshot_path : String,
  jobs : Array[@scheduler.ScheduledJob],
  standing_goals : Array[@core.StandingGoal],
  events : Array[@core.TownEvent],
  addons : @town_host.Addons,
) -> String {
  let state = context.state
  let paths = context.paths
  let tick_sequence = context.next_tick_sequence
  @daemon_runtime.append_daemon_tick_phase_log(
    paths.log_path,
    "checkpoint",
    tick_sequence,
  )
  persist_town_checkpoint(state, snapshot_path)
  let health = @health.inspect_town(state)
  let (next_daemon, tick, _) = @scheduler.plan_daemon_tick(
    context.daemon,
    state,
    health,
    standing_goals~,
    jobs~,
  )
  @daemon_runtime.save_daemon_state(paths.daemon_path, next_daemon)
  state.record_event(
    @core.TownEvent::new(
      id="event-daemon-\{tick.sequence}",
      kind="daemon",
      detail=tick.summary,
    ),
  )
  for event in events {
    state.record_event(event)
  }
  persist_town_checkpoint(state, snapshot_path)
  @daemon_runtime.append_daemon_tick_phase_log(
    paths.log_path,
    "done",
    tick_sequence,
  )
  let report = addons.report(snapshot_path, tick)
  addons.publish(snapshot_path)
  report
}
