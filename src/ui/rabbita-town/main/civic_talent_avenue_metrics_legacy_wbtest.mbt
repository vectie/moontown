// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn talent_avenue_copy_from_snapshot(snapshot : TalentAvenueSnapshot) -> String {
  [
    "人才展示示例 \{snapshot.graph_entities} 张。",
    "示例不是认证、实际成就或接待记录。",
  ].join(" ")
}

///|
fn talent_avenue_base_health_from_inputs(
  pressure : Int32,
  activity_score : Int32,
  verified_cards : Int32,
  worker : WorkerSim?,
) -> Int32 {
  match worker {
    Some(worker) =>
      clamp_metric(
        worker.energy +
        talent_avenue_verified_card_bonus(verified_cards) -
        talent_avenue_queue_pressure_from_inputs(
          pressure,
          activity_score,
          Some(worker),
        ) /
        4,
      )
    None => 44
  }
}

///|
fn talent_avenue_queue_pressure_from_inputs(
  pressure : Int32,
  activity_score : Int32,
  worker : WorkerSim?,
) -> Int32 {
  civic_queue_pressure_from_policy(
    talent_avenue_queue_pressure_policy(pressure, activity_score),
    worker,
  )
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct TalentAvenueSnapshot {
  worker_label : String
  stage : String
  graph_entities : Int32
  verified_cards : Int32
}

///|
fn talent_avenue_queue_pressure_policy(
  pressure : Int32,
  activity_score : Int32,
) -> CivicQueuePressurePolicy {
  {
    worker_base: 0,
    worker_bonus: activity_score,
    worker_divisor: 2,
    fallback_base: pressure,
    fallback_bonus: activity_score,
    fallback_divisor: 2,
  }
}
