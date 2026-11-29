// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn social_square_copy_from_snapshot(snapshot : SocialSquareSnapshot) -> String {
  [
    "示例合作方向 \{snapshot.match_count} 组；未发送邀请。",
    "真实介绍需要双方同意，不提供未经验证的匹配概率。",
  ].join(" ")
}

///|
fn social_square_base_health(worker : WorkerSim?) -> Int32 {
  let base = civic_worker_energy_health_base(
    worker,
    social_square_worker_health_policy(),
  )
  base
}

///|
fn social_square_queue_pressure_from_inputs(
  pressure : Int32,
  match_count : Int32,
  worker : WorkerSim?,
) -> Int32 {
  civic_queue_pressure_from_policy(
    social_square_queue_pressure_policy(pressure, match_count),
    worker,
  )
}

///|
fn social_square_worker_health_policy() -> CivicWorkerEnergyHealthPolicy {
  { fallback: 54, load_divisor: 5, energy_bonus: 22, }
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct SocialSquareSnapshot {
  worker_label : String
  match_count : Int32
  queue_pressure : Int32
  stage : String
}

///|
fn social_square_queue_pressure_policy(
  pressure : Int32,
  match_count : Int32,
) -> CivicQueuePressurePolicy {
  {
    worker_base: pressure,
    worker_bonus: match_count * 8,
    worker_divisor: 2,
    fallback_base: pressure,
    fallback_bonus: match_count * 4,
    fallback_divisor: 1,
  }
}
