///|
fn golden_valley_semantic_road_node_at(
  world : @energy_valley_contract.CompiledTownWorld,
  x : Int32,
  y : Int32,
) -> @energy_valley_contract.RoadNode? {
  for node in world.road_network.nodes {
    // Pedestrian spur nodes may share a threshold coordinate with a road
    // cell. Only source road nodes represent the public carriageway raster.
    if node.id.scope() == "road-node" &&
      node.grid.column == x &&
      node.grid.row == y {
      return Some(node)
    }
  }
  None
}

///|
/// Public walkability is no longer reconstructed from a rendered terrain
/// string. The exact node set accepted into `CompiledTownWorld` is the only
/// road occupancy truth used by placement, player movement and Agents.
fn golden_valley_walkable(
  model : Model,
  seed : Int32,
  x : Int32,
  y : Int32,
) -> Bool {
  golden_valley_semantic_road_node_at(
    ecosystem_contract_world_for_model(model, seed),
    x,
    y,
  )
  is Some(_)
}

///|
fn golden_valley_road_path(
  model : Model,
  seed : Int32,
  start : (Int32, Int32),
  destination : (Int32, Int32),
) -> Array[(Double, Double)]? {
  let world = ecosystem_contract_world_for_model(model, seed)
  match
    (
      golden_valley_semantic_road_node_at(world, start.0, start.1),
      golden_valley_semantic_road_node_at(world, destination.0, destination.1),
    ) {
    (Some(origin), Some(target)) =>
      world.road_network
      .shortest_path(
        origin.id,
        target.id,
        mode=@energy_valley_contract.Pedestrian,
      )
      .map(nodes => {
        let result : Array[(Double, Double)] = []
        for node in nodes {
          result.push((node.position.x, node.position.y))
        }
        result
      })
    _ => None
  }
}

///|
fn golden_valley_path_point(
  path : Array[(Double, Double)],
  distance : Double,
) -> (Double, Double)? {
  if path.length() < 2 || distance >= (path.length() - 1).to_double() {
    return None
  }
  let clamped = if distance < 0.0 { 0.0 } else { distance }
  let index = clamped.floor().to_int()
  let fraction = clamped - index.to_double()
  let current = path[index]
  let next = path[index + 1]
  Some(
    (
      current.0 + (next.0 - current.0) * fraction,
      current.1 + (next.1 - current.1) * fraction,
    ),
  )
}
