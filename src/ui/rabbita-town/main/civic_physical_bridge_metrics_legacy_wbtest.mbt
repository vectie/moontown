// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn physical_bridge_copy_from_snapshot(
  snapshot : PhysicalBridgeSnapshot,
) -> String {
  ignore(snapshot)
  "线下服务交接方案：设备与遥测未接入，不代表场地已预订或机器人已执行。"
}

///|
fn physical_bridge_base_health_from_inputs(
  pressure : Int32,
  robot_calls : Int32,
  telemetry_signals : Int32,
  worker : WorkerSim?,
) -> Int32 {
  let telemetry_bonus = physical_bridge_telemetry_bonus(telemetry_signals)
  let base = match worker {
    Some(worker) =>
      clamp_metric(
        worker.energy +
        telemetry_bonus -
        physical_bridge_queue_pressure_from_inputs(
          pressure,
          robot_calls,
          telemetry_signals,
          Some(worker),
        ) /
        4,
      )
    None => clamp_metric(48 + telemetry_bonus)
  }
  base
}

///|
fn physical_bridge_queue_pressure_from_inputs(
  pressure : Int32,
  robot_calls : Int32,
  telemetry_signals : Int32,
  worker : WorkerSim?,
) -> Int32 {
  let load_bonus = physical_bridge_load_bonus(robot_calls, telemetry_signals)
  civic_queue_pressure_from_policy(
    physical_bridge_queue_pressure_policy(pressure, load_bonus),
    worker,
  )
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct PhysicalBridgeSnapshot {
  worker_label : String
  stage : String
  robot_calls : Int32
  telemetry_signals : Int32
}

///|
fn physical_bridge_queue_pressure_policy(
  pressure : Int32,
  load_bonus : Int32,
) -> CivicQueuePressurePolicy {
  {
    worker_base: pressure,
    worker_bonus: load_bonus,
    worker_divisor: 2,
    fallback_base: pressure,
    fallback_bonus: load_bonus,
    fallback_divisor: 1,
  }
}
