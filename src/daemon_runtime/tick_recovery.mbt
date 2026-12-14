///|
pub async fn daemon_tick_floor(
  snapshot_path : String,
  log_path : String,
  daemon : @scheduler.DaemonState,
  standing_goals : Array[@core.StandingGoal],
  watcher_records : Array[@core.WatcherRunRecord],
  state : @core.TownState,
) -> Int32 {
  let mut floor = daemon.tick_sequence
  for
    candidate in [
      latest_daemon_log_sequence(log_path),
      latest_live_autonomy_journal_tick(snapshot_path),
      latest_standing_goal_tick(standing_goals),
      latest_watcher_record_tick(watcher_records),
      latest_execution_task_tick(state),
    ] {
    if candidate > floor {
      floor = candidate
    }
  }
  floor
}

///|
pub fn daemon_rebased_to_tick_floor(
  daemon : @scheduler.DaemonState,
  tick_floor : Int32,
) -> @scheduler.DaemonState {
  if tick_floor <= daemon.tick_sequence {
    return daemon
  }
  @scheduler.DaemonState::new(
    daemon_id=daemon.daemon_id,
    lease_owner=daemon.lease_owner,
    tick_sequence=tick_floor,
    last_heartbeat_event_count=daemon.last_heartbeat_event_count,
    active_goal_ids=daemon.active_goal_ids,
    jobs=daemon.jobs,
  )
}

///|
pub fn latest_execution_task_tick(state : @core.TownState) -> Int32 {
  let mut tick = 0
  for execution in state.executions {
    let value = @core.tick_from_task_id(execution.task_id)
    if value > tick {
      tick = value
    }
  }
  tick
}

///|
pub fn latest_watcher_record_tick(
  records : Array[@core.WatcherRunRecord],
) -> Int32 {
  let mut tick = 0
  for record in records {
    if record.tick > tick {
      tick = record.tick
    }
  }
  tick
}

///|
pub fn latest_standing_goal_tick(goals : Array[@core.StandingGoal]) -> Int32 {
  let mut tick = 0
  for goal in goals {
    match goal.last_run_tick {
      Some(last_run_tick) => if last_run_tick > tick { tick = last_run_tick }
      None => ()
    }
  }
  tick
}

///|
pub async fn latest_live_autonomy_journal_tick(snapshot_path : String) -> Int32 {
  let mut latest = 0
  let journal_path = @live_autonomy_policy.town_journal_path_for_snapshot(
    snapshot_path,
  )
  if @fs.exists(journal_path) {
    for line in @fs.read_file(journal_path).text().split("\n") {
      let trimmed = line.trim()
      if trimmed == "" {
        continue
      }
      let parsed = @json.parse(trimmed) catch { _ => continue }
      let spine : @live_autonomy_policy.LiveAutonomyJournalTick = @json.from_json(
        parsed,
      ) catch {
        _ => continue
      }
      if spine.tick > latest {
        latest = spine.tick
      }
    }
  }
  let live_path = @live_autonomy_policy.live_autonomy_path_for_snapshot(
    snapshot_path,
  )
  if @fs.exists(live_path) {
    let parsed = @json.parse(@fs.read_file(live_path).text()) catch {
      _ => return latest
    }
    let spine : @live_autonomy_policy.LiveAutonomyJournalTick = @json.from_json(
      parsed,
    ) catch {
      _ => return latest
    }
    if spine.tick > latest {
      latest = spine.tick
    }
  }
  latest
}
