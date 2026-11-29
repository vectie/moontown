// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn vitality_dashboard_copy_from_snapshot(
  snapshot : VitalityDashboardSnapshot,
) -> String {
  ignore(snapshot)
  "居民、积分、活动和服务响应统计未接入；任务记录不等于真实地区活力。"
}

///|
fn vitality_dashboard_queue_pressure_from_inputs(
  pressure : Int32,
  active_quests : Int32,
  worker : WorkerSim?,
) -> Int32 {
  let quest_load = active_quests * 5
  civic_queue_pressure_from_policy(
    vitality_dashboard_queue_pressure_policy(pressure, quest_load),
    worker,
  )
}

///|
fn vitality_dashboard_queue_pressure_policy(
  pressure : Int32,
  quest_load : Int32,
) -> CivicQueuePressurePolicy {
  {
    worker_base: pressure,
    worker_bonus: quest_load,
    worker_divisor: 3,
    fallback_base: pressure,
    fallback_bonus: quest_load / 2,
    fallback_divisor: 1,
  }
}

///|
fn vitality_dashboard_base_health_from_inputs(
  energy : Int32,
  stability : Int32,
  return_signal : Int32,
  worker : WorkerSim?,
) -> Int32 {
  let base = match worker {
    Some(worker) =>
      clamp_metric((worker.energy + stability + return_signal) / 3)
    None => clamp_metric((energy + stability) / 2)
  }
  base
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct VitalityDashboardSnapshot {
  worker_label : String
  joins_today : Int32
  active_quests : Int32
  events_today : Int32
  achievement_broadcasts : Int32
  response_minutes : Int32
  agent_actions : Int32
  return_signal : Int32
  build_stage : String
}
