///|
/// Keep saved schedules (including user intervals) when a handler is detached.
/// Only installed handlers can run. Legacy installations keep their UI slot.
pub fn installed_schedules(
  daemon : @scheduler.DaemonState,
  addons : @town_host.Addons,
  legacy~ : Bool = false,
) -> Array[@scheduler.ScheduledJob] {
  let defaults = if legacy {
    @scheduler.default_daemon_jobs()
  } else {
    [
      ..@scheduler.core_daemon_jobs(),
      ..@scheduler.default_daemon_jobs().filter(job => {
        addons.job(job.kind) is Some(_)
      }),
    ]
  }
  @scheduler.merge_default_daemon_jobs(daemon.jobs, defaults~)
}

///|
pub async fn run_daemon_scheduled_jobs(
  state : @core.TownState,
  jobs : Array[@scheduler.ScheduledJob],
  context : @town_host.TickContext,
  log_path : String,
  addons : @town_host.Addons,
) -> Unit {
  let tick = context.sequence
  for job in jobs {
    if !daemon_scheduled_job_due(job, tick) {
      continue
    }
    guard addons.job(job.kind) is Some(handler) else { continue }
    append_daemon_log(
      log_path,
      "tick phase=scheduled-job-start sequence=\{tick} job=\{job.id} kind=\{job.kind}",
    )
    if handler(context, job) is Some(event) {
      state.record_event(event)
    }
    append_daemon_log(
      log_path,
      "tick phase=scheduled-job-done sequence=\{tick} job=\{job.id} kind=\{job.kind}",
    )
  }
}
