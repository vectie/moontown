// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn ai_garden_copy_from_snapshot(snapshot : AiGardenSnapshot) -> String {
  ignore(snapshot)
  "AI 学习任务示例；真实工具试用和学习测评未接入。"
}

///|
fn ai_garden_base_health_from_inputs(
  pressure : Int32,
  scenario_count : Int32,
  worker : WorkerSim?,
) -> Int32 {
  let scenario_bonus = ai_garden_scenario_bonus(scenario_count)
  let base = match worker {
    Some(worker) =>
      clamp_metric(
        worker.energy +
        scenario_bonus -
        ai_garden_queue_pressure_from_inputs(
          pressure,
          scenario_count,
          Some(worker),
        ) /
        4,
      )
    None => clamp_metric(50 + scenario_bonus)
  }
  base
}

///|
fn ai_garden_queue_pressure_from_inputs(
  pressure : Int32,
  scenario_count : Int32,
  worker : WorkerSim?,
) -> Int32 {
  civic_queue_pressure_from_policy(
    ai_garden_queue_pressure_policy(pressure, scenario_count),
    worker,
  )
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct AiGardenSnapshot {
  worker_label : String
  stage : String
  scenario_count : Int32
  tool_trial : String
  workshop : String
  queue_pressure : Int32
}

///|
fn ai_garden_queue_pressure_policy(
  pressure : Int32,
  scenario_count : Int32,
) -> CivicQueuePressurePolicy {
  {
    worker_base: pressure,
    worker_bonus: scenario_count * 6,
    worker_divisor: 3,
    fallback_base: pressure,
    fallback_bonus: scenario_count * 5,
    fallback_divisor: 1,
  }
}
