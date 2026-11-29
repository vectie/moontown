// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn physical_bridge_telemetry_bonus(telemetry_signals : Int32) -> Int32 {
  telemetry_signals * 5
}

///|
fn physical_bridge_telemetry_signal_count(model : Model) -> Int32 {
  ignore(model)
  // No device adapter supplies telemetry yet. This compatibility value is not
  // an observed zero; user surfaces render the unavailable label above.
  0
}

///|
fn physical_bridge_load_bonus(
  robot_calls : Int32,
  telemetry_signals : Int32,
) -> Int32 {
  robot_calls + telemetry_signals * 4
}
