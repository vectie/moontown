// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn golden_valley_primary_building_status(
  tasks : Array[EnergyValleyRuntimeWorkItem],
) -> String {
  for
    status in [
      "running", "waiting_review", "blocked", "assigned", "queued", "failed", "awaiting_acceptance",
      "completed",
    ] {
    if tasks.any(task => task.status == status) {
      return status
    }
  }
  ""
}

///|
fn golden_valley_runtime_agent_work_status(
  state : EnergyValleyRuntimeState,
  agent : EnergyValleyRuntimeAgent,
) -> String {
  match energy_valley_runtime_task_for_agent(state, agent) {
    Some(task) => task.status
    None => agent.status
  }
}
