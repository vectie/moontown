// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn golden_valley_building_road_path(
  model : Model,
  seed : Int32,
  from : GoldenValleyBuilding,
  destination : GoldenValleyBuilding,
) -> Array[(Double, Double)]? {
  match
    (
      golden_valley_nearest_road(model, seed, from),
      golden_valley_nearest_road(model, seed, destination),
    ) {
    (Some(start), Some(end)) => golden_valley_road_path(model, seed, start, end)
    _ => None
  }
}

///|
fn golden_valley_commute_point(
  path : Array[(Double, Double)],
  elapsed_seconds : Double,
  speed : Double,
  phase_offset : Double,
  dwell_seconds : Double,
) -> (Double, Double)? {
  if path.length() < 2 {
    return None
  }
  let route_distance = (path.length() - 1).to_double()
  let cycle_distance = route_distance * 2.0 + dwell_seconds * speed * 2.0
  let travelled = elapsed_seconds * speed + phase_offset
  let cycle_index = (travelled / cycle_distance).floor()
  let phase = travelled - cycle_index * cycle_distance
  let dwell_distance = dwell_seconds * speed
  if phase < route_distance {
    golden_valley_path_point(path, phase)
  } else if phase < route_distance + dwell_distance {
    None
  } else if phase < route_distance * 2.0 + dwell_distance {
    let inbound = route_distance - (phase - route_distance - dwell_distance)
    golden_valley_path_point(
      path,
      if inbound >= route_distance {
        route_distance - 0.001
      } else {
        inbound
      },
    )
  } else {
    None
  }
}

///|
fn golden_valley_nearest_road(
  model : Model,
  seed : Int32,
  building : GoldenValleyBuilding,
) -> (Int32, Int32)? {
  golden_valley_semantic_node_for_building(model, seed, building).map(node => {
    (node.grid.column, node.grid.row)
  })
}

///|
fn golden_valley_semantic_node_for_building(
  model : Model,
  seed : Int32,
  building : GoldenValleyBuilding,
) -> @energy_valley_contract.RoadNode? {
  let world = ecosystem_contract_world_for_model(model, seed)
  match town_world_place_for_visual_building(world, building) {
    None => None
    Some(place) =>
      match place.primary_entrance() {
        Some(portal) =>
          match portal.road_node_id {
            Some(node_id) => world.road_network.find_node(node_id)
            None => None
          }
        None => None
      }
  }
}
