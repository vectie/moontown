// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn resident_twins_copy_from_snapshot(
  snapshot : ResidentTwinsSnapshot,
) -> String {
  ignore(snapshot)
  "居民需求与计划示例；未接入真实个人资料或私人记忆。"
}

///|
fn resident_twins_queue_pressure_from_inputs(
  pressure : Int32,
  review_queue_count : Int32,
  worker : WorkerSim?,
) -> Int32 {
  let review_weight = review_queue_count * 16
  civic_queue_pressure_from_policy(
    resident_twins_queue_pressure_policy(pressure, review_weight),
    worker,
  )
}

///|
fn resident_twins_base_health(worker : WorkerSim?) -> Int32 {
  let base = civic_worker_energy_health_base(
    worker,
    resident_twins_worker_health_policy(),
  )
  base
}

///|
fn resident_twins_queue_pressure_policy(
  pressure : Int32,
  review_weight : Int32,
) -> CivicQueuePressurePolicy {
  {
    worker_base: pressure,
    worker_bonus: review_weight,
    worker_divisor: 3,
    fallback_base: pressure,
    fallback_bonus: review_weight,
    fallback_divisor: 1,
  }
}

///|
fn resident_twins_worker_health_policy() -> CivicWorkerEnergyHealthPolicy {
  { fallback: 54, load_divisor: 4, energy_bonus: 22, }
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct ResidentTwinsSnapshot {
  worker_label : String
  active_twin_label : String
  private_scope_count : Int32
  review_queue_count : Int32
  build_stage : String
}
