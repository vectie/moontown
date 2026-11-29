// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn runtime_state_from_energy_valley(
  state : EnergyValleyRuntimeState,
  civic : WenyuTownModule,
  issue_count : Int32,
) -> WenyuModuleRuntimeState {
  let counts = energy_valley_runtime_counts_for_module(state, civic)
  let active_agent_count = energy_valley_runtime_active_agents_for_module(
    state, civic,
  ).length()
  if state.phase == Live {
    let acceptance_pending = energy_valley_runtime_tasks_for_module(
      state, civic,
    ).any(task => task.status == "awaiting_acceptance")
    let kind = if acceptance_pending &&
      counts.running == 0 &&
      counts.review == 0 &&
      counts.blocked == 0 {
      Acceptance
    } else {
      module_runtime_status_kind_from_counts(counts)
    }
    return wenyu_module_runtime_state_from_counts(
      module_runtime_status_class(kind),
      module_runtime_status_label(kind),
      "Runtime",
      if acceptance_pending {
        "Book review approved; goal acceptance remains unevaluated. " +
        energy_valley_runtime_phase_detail(state)
      } else {
        energy_valley_runtime_phase_detail(state)
      },
      counts,
      active_agent_count,
      issue_count,
    )
  }
  if energy_valley_runtime_tasks_for_module(state, civic).is_empty() {
    return wenyu_module_runtime_state_from_counts(
      "module-status-calm",
      "Quiet",
      "Runtime",
      energy_valley_runtime_phase_detail(state),
      counts,
      0,
      issue_count,
    )
  }
  let status = match state.phase {
    Stale => ("module-status-projected", "Stale")
    Unavailable => ("module-status-projected", "Unavailable")
    Error => ("module-status-alert", "Runtime error")
    Loading | Live => ("module-status-projected", "Loading")
  }
  wenyu_module_runtime_state_from_counts(
    status.0,
    status.1,
    "Runtime",
    energy_valley_runtime_phase_detail(state),
    counts,
    0,
    issue_count,
  )
}

///|
fn runtime_state_from_execution(
  execution : @core.TaskExecutionRecord,
  active_agent_count : Int32,
  issue_count : Int32,
) -> WenyuModuleRuntimeState {
  let status_kind = module_execution_status_kind(execution.status)
  wenyu_module_runtime_state_from_counts(
    module_runtime_status_class(status_kind),
    module_runtime_status_label(status_kind),
    "Execution",
    execution.summary,
    module_runtime_counts_from_status_kind(status_kind),
    active_agent_count,
    issue_count,
  )
}

///|
fn wenyu_module_runtime_state_from_counts(
  status_class : String,
  status_label : String,
  source_label : String,
  detail : String,
  counts : ModuleRuntimeCounts,
  visible_agent_count : Int32,
  issue_count : Int32,
) -> WenyuModuleRuntimeState {
  {
    status_class,
    status_label,
    source_label,
    detail,
    running_count: counts.running,
    waiting_count: counts.waiting,
    review_count: counts.review,
    blocked_count: counts.blocked,
    completed_count: counts.completed,
    visible_agent_count,
    issue_count,
  }
}

///|
fn energy_valley_runtime_counts_for_module(
  state : EnergyValleyRuntimeState,
  civic : WenyuTownModule,
) -> ModuleRuntimeCounts {
  if !energy_valley_runtime_can_claim_active_work(state) {
    return module_runtime_counts()
  }
  let mut counts = module_runtime_counts()
  for task in energy_valley_runtime_tasks_for_module(state, civic) {
    match task.status {
      "running" => counts = { ..counts, running: counts.running + 1, }
      "queued" | "assigned" | "awaiting_acceptance" =>
        counts = { ..counts, waiting: counts.waiting + 1, }
      "waiting_review" => counts = { ..counts, review: counts.review + 1, }
      "blocked" | "failed" =>
        counts = { ..counts, blocked: counts.blocked + 1, }
      "completed" => counts = { ..counts, completed: counts.completed + 1, }
      _ => ()
    }
  }
  counts
}

///|
fn civic_health_runtime_counts(
  health : CivicServiceHealthSnapshot,
  status_kind : CivicHealthStatusKind,
) -> ModuleRuntimeCounts {
  module_runtime_counts(
    waiting=if status_kind is Waiting { 1 } else { 0 },
    review=health.latest_review_items,
    blocked=if civic_health_status_kind_is_blocked(status_kind) { 1 } else { 0 },
    completed=if health.proven_by_result { 1 } else { 0 },
  )
}

///|
fn civic_health_runtime_issue_count(
  base_issue_count : Int32,
  health : CivicServiceHealthSnapshot,
) -> Int32 {
  base_issue_count + health.missing_required_paths.length()
}

///|
fn module_config_runtime_status(
  issue_count : Int32,
) -> ModuleConfigRuntimeStatus {
  if issue_count > 0 {
    { class: "module-status-unbound", label: "Needs config", }
  } else {
    { class: "module-status-calm", label: "Configured", }
  }
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct ModuleConfigRuntimeStatus {
  class : String
  label : String
}
