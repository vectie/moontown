///|
/// Squared distance in the map's projected plane, including its 2:1 slope.
fn map_lab_pick_distance(
  point : @energy_valley_contract.WorldPoint,
  from : @energy_valley_contract.WorldPoint,
  to : @energy_valley_contract.WorldPoint,
) -> Double {
  let px = (point.x - from.x - point.y + from.y) * 32.0
  let py = (point.x - from.x + point.y - from.y) * 16.0
  let dx = (to.x - from.x - to.y + from.y) * 32.0
  let dy = (to.x - from.x + to.y - from.y) * 16.0
  let length = dx * dx + dy * dy
  let fraction = if length <= 0.0 {
    0.0
  } else {
    ((px * dx + py * dy) / length).clamp(min=0.0, max=1.0)
  }
  let x = px - fraction * dx
  let y = py - fraction * dy
  x * x + y * y
}

///|
fn map_lab_pick_road(
  network : @energy_valley_contract.RoadNetwork,
  point : @energy_valley_contract.WorldPoint,
  radius : Double,
) -> String? {
  let mut nearest : String? = None
  let mut distance = radius * radius
  for segment in network.segments {
    for index in 1..<segment.centerline.length() {
      let candidate = map_lab_pick_distance(
        point,
        segment.centerline[index - 1],
        segment.centerline[index],
      )
      if candidate < distance {
        nearest = Some(segment.id.to_string())
        distance = candidate
      }
    }
  }
  nearest
}

///|
fn map_lab_pick_entity(
  world : @energy_valley_contract.CompiledTownWorld,
  layers : Array[MapLabLayer],
  point : @energy_valley_contract.WorldPoint,
  zoom : Double,
) -> String? {
  let radius = 7.0 / zoom.max(0.1)
  if map_lab_layer_enabled(layers, MapLabPortalsSpurs) {
    let mut nearest : String? = None
    let mut distance = radius * radius
    for place in world.places {
      for portal in place.entrances {
        let candidate = map_lab_pick_distance(
          point,
          portal.position,
          portal.position,
        )
        if candidate < distance {
          nearest = Some(portal.id.to_string())
          distance = candidate
        }
      }
    }
    if nearest is Some(_) {
      return nearest
    }
  }
  if map_lab_layer_enabled(layers, MapLabRoadsNavigation) {
    match map_lab_pick_road(world.road_network, point, radius) {
      Some(id) => return Some(id)
      None => ()
    }
  }
  for place in world.places {
    if place.footprint.contains_point(point) {
      return Some(place.id.to_string())
    }
  }
  if map_lab_layer_enabled(layers, MapLabParcelsPrograms) {
    for parcel in world.parcels {
      if parcel.boundary.contains_point(point) {
        return Some(parcel.id.to_string())
      }
    }
  }
  if map_lab_layer_enabled(layers, MapLabLandBlocks) {
    for block in world.land_blocks {
      if block.boundary.contains_point(point) {
        return Some(block.id.to_string())
      }
    }
  }
  if map_lab_layer_enabled(layers, MapLabTerrain) {
    for region in world.terrain_regions {
      if region.boundary.contains_point(point) {
        return Some(region.id.to_string())
      }
    }
  }
  None
}

///|
fn map_lab_canvas_click_model(
  model : Model,
  screen_x : Int32,
  screen_y : Int32,
) -> Model {
  let (world_x, world_y) = golden_valley_screen_to_world(screen_x, screen_y)
  guard golden_valley_canvas_frame() is Some(frame) else { return model }
  let selected_id = map_lab_pick_entity(
    frame.world,
    model.map_lab_layers,
    @energy_valley_contract.world_point(world_x, world_y),
    golden_valley_camera_zoom(),
  ).unwrap_or("")
  { ..model, map_lab_selected_id: selected_id, }
}

///|
fn map_lab_set_open(model : Model, open : Bool) -> Model {
  if model.map_lab_open == open {
    model
  } else {
    {
      ..model,
      map_lab_open: open,
      energy_tool: InspectTool,
      map_lab_review: false,
      map_lab_multi: false,
      map_lab_moving: false,
      map_lab_selected_buildings: [],
      map_lab_blocked: None,
      map_lab_feedback: "",
    }
  }
}
