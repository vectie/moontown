// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
/// Pure route-position calculation used by interaction tests and by the live
/// clock wrapper. The caller supplies elapsed time so route geometry can be
/// verified without a browser clock.
fn golden_valley_runtime_agent_world_position_at(
  model : Model,
  seed : Int32,
  agent : EnergyValleyRuntimeAgent,
  elapsed_seconds : Double,
) -> (Double, Double)? {
  golden_valley_runtime_agent_journey_at(model, seed, agent, elapsed_seconds).position
}
