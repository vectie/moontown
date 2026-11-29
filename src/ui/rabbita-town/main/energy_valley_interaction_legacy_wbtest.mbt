// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn golden_valley_custom_building_has_road_access(
  model : Model,
  building : GoldenValleyBuilding,
) -> Bool {
  let world = ecosystem_contract_world_for_model(
    model,
    active_energy_valley_seed(),
  )
  golden_valley_custom_building_has_road_access_in_world(world, building)
}
