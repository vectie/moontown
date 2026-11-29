// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn energy_valley_empty_world_delta_for_seed(
  seed : Int32,
) -> EnergyValleyWorldDeltaLedger {
  {
    schema_version: energy_valley_world_delta_schema(),
    base_blueprint_id: "blueprint/wenyu-energy-valley",
    base_blueprint_digest: energy_valley_base_blueprint_digest_for_seed(seed),
    revision: 1,
    budget: 2400,
    operations: [],
    content_digest: Some(energy_valley_saved_operations_digest([])),
    next_authored_building_sequence: 1,
  }
}

///|
fn energy_valley_model_append_delta_operations(
  model : Model,
  operations : Array[SavedWorldDeltaOperation],
  budget : Int32,
  next_authored_building_sequence : Int32,
) -> Model {
  ignore(next_authored_building_sequence)
  let mut next = model
  let mut first_spend = budget - energy_valley_model_budget(model)
  let building_aliases : Map[String, String] = Map([])
  for operation in operations {
    match operation {
      AddBuilding(value) => {
        let (updated, identified) = town_life_world_add_building(
          next,
          value.building,
          first_spend,
        )
        next = updated
        building_aliases[value.id] = golden_valley_nonempty_authored_id(
          identified,
        ).unwrap()
        first_spend = 0
      }
      MoveBuilding(value) => {
        let resolved_id = building_aliases.get(value.id).unwrap_or(value.id)
        let buildings = energy_valley_model_buildings(next)
        let current = match
          buildings.search_by(building => {
            golden_valley_nonempty_authored_id(building) == Some(resolved_id)
          }) {
          Some(index) => Some(buildings[index])
          None =>
            if buildings.length() == 1 {
              Some(buildings[0])
            } else {
              None
            }
        }
        match current {
          Some(building) => {
            let physical_id = golden_valley_nonempty_authored_id(building).unwrap_or(
              resolved_id,
            )
            next = town_life_world_move_entity(
              next,
              WorldBuilding,
              physical_id,
              WorldBuildingPayload({
                ..building,
                x: value.x,
                y: value.y,
                width: value.width,
                depth: value.depth,
                entrance_x: value.entrance_x,
                entrance_y: value.entrance_y,
              }),
            )
          }
          None => ()
        }
      }
      DeleteBuilding(value) =>
        next = town_life_world_delete_entity(
          next,
          WorldBuilding,
          building_aliases.get(value.id).unwrap_or(value.id),
          (budget - energy_valley_model_budget(next)).max(0),
        )
      AddRoad(value) | MoveRoad(value) =>
        for point in value.path {
          let entity_id = "road-cell-\{point.x}-\{point.y}"
          if town_life_world_current_incarnation(next, WorldRoadCell, entity_id)
            is None {
            next = town_life_world_add_road_cell(next, point, first_spend)
            first_spend = 0
          }
        }
      DeleteRoad(_) => ()
      AddPark(value) => {
        next = town_life_world_add_park(next, value.x, value.y, first_spend)
        first_spend = 0
      }
      MovePark(value) =>
        next = town_life_world_move_entity(
          next,
          WorldPark,
          value.id,
          WorldParkPayload(value),
        )
      DeletePark(value) =>
        next = town_life_world_delete_entity(next, WorldPark, value.id, 0)
    }
  }
  next
}
