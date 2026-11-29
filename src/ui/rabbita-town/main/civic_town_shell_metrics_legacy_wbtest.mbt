// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn town_shell_copy_from_snapshot(snapshot : TownShellSnapshot) -> String {
  [
    "Town Shell now carries the Wenyu build lane as a visible district.",
    "\{snapshot.worker_label} is driving the operator surface,",
    "queue pressure sits at \{snapshot.queue_pressure}%,",
    "the runtime feed is \{snapshot.runtime_feed},",
    "and the current build stage is \{snapshot.build_stage}.",
  ].join(" ")
}

///|
fn town_shell_base_health(worker : WorkerSim?) -> Int32 {
  let base = civic_worker_energy_health_base(
    worker,
    town_shell_worker_health_policy(),
  )
  base
}

///|
fn town_shell_worker_health_policy() -> CivicWorkerEnergyHealthPolicy {
  { fallback: 48, load_divisor: 4, energy_bonus: 18, }
}

///|
priv struct TownShellSnapshot {
  worker_label : String
  queue_pressure : Int32
  runtime_feed : String
  build_stage : String
}

///|
fn town_shell_queue_pressure_from_inputs(
  pressure : Int32,
  worker : WorkerSim?,
) -> Int32 {
  civic_queue_pressure_from_policy(
    town_shell_queue_pressure_policy(pressure),
    worker,
  )
}

///|
fn town_shell_queue_pressure_policy(
  pressure : Int32,
) -> CivicQueuePressurePolicy {
  {
    worker_base: pressure,
    worker_bonus: 0,
    worker_divisor: 2,
    fallback_base: pressure,
    fallback_bonus: 0,
    fallback_divisor: 1,
  }
}
