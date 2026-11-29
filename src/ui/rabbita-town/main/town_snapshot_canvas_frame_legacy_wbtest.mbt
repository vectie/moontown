// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn golden_valley_accept_canvas_frame(
  snapshot : @energy_valley_contract.TownSnapshot,
) -> Unit {
  golden_valley_accept_canvas_frame_with_runtime_eligibility(
    snapshot,
    town_snapshot_has_live_runtime_canvas_actor(snapshot),
  )
}

///|
fn golden_valley_canvas_frame_building_at_tile(
  x : Int32,
  y : Int32,
) -> TownCanvasBuilding? {
  match golden_valley_canvas_frame() {
    Some(snapshot) => town_snapshot_canvas_building_at_tile(snapshot, x, y)
    None => None
  }
}

///|
fn town_snapshot_has_live_runtime_canvas_actor(
  snapshot : @energy_valley_contract.TownSnapshot,
) -> Bool {
  town_snapshot_canvas_actor_records(snapshot, 0.0, true, None).any(record => {
    record.actor_id.scope() == "runtime-agent"
  })
}
