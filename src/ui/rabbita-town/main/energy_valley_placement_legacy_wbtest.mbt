// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn energy_valley_modules_are_collision_free(
  modules : Array[WenyuTownModule],
) -> Bool {
  for left_index in 0..<modules.length() {
    let left = modules[left_index]
    let left_footprint : EnergyValleyFootprint = {
      x: left.grid_x,
      y: left.grid_y,
      width: left.footprint_w,
      height: left.footprint_h,
    }
    for right_index in (left_index + 1)..<modules.length() {
      let right = modules[right_index]
      let right_footprint : EnergyValleyFootprint = {
        x: right.grid_x,
        y: right.grid_y,
        width: right.footprint_w,
        height: right.footprint_h,
      }
      if energy_valley_footprints_overlap(left_footprint, right_footprint) {
        return false
      }
    }
  }
  true
}

///|
fn energy_valley_module_has_road_entrance(
  road_network : @energy_valley_contract.RoadNetwork,
  civic : WenyuTownModule,
) -> Bool {
  let road_nodes = ecosystem_road_network_node_lookup(road_network)
  ecosystem_road_network_node_at(road_nodes, civic.entrance_x, civic.entrance_y)
  is Some(_) &&
  (
    (
      civic.entrance_x >= civic.grid_x &&
      civic.entrance_x < civic.grid_x + civic.footprint_w &&
      (
        civic.entrance_y == civic.grid_y - 1 ||
        civic.entrance_y == civic.grid_y + civic.footprint_h
      )
    ) ||
    (
      civic.entrance_y >= civic.grid_y &&
      civic.entrance_y < civic.grid_y + civic.footprint_h &&
      (
        civic.entrance_x == civic.grid_x - 1 ||
        civic.entrance_x == civic.grid_x + civic.footprint_w
      )
    )
  )
}
