///|
fn map_lab_selected_sites(model : Model) -> Array[GoldenValleyBuilding] {
  if model.map_lab_selected_buildings.is_empty() {
    return []
  }
  let buildings = energy_valley_model_buildings(map_lab_visible_model(model))
  model.map_lab_selected_buildings.filter_map(id => {
    buildings.iter().find_first(building => building.authored_id == Some(id))
  })
}

///|
fn map_lab_toggle_site(model : Model, x : Int32, y : Int32) -> Model {
  let visible = map_lab_visible_model(model)
  guard energy_valley_model_buildings(visible)
    .iter()
    .find_first(site => golden_valley_building_contains(site, x, y))
    is Some(site) &&
    golden_valley_nonempty_authored_id(site) is Some(id) else {
    return {
      ..model,
      map_lab_feedback: "点选自己在本机放置的建筑",
    }
  }
  let selected = model.map_lab_selected_buildings
  {
    ..model,
    map_lab_selected_buildings: if selected.contains(id) {
      selected.filter(value => value != id)
    } else {
      selected + [id]
    },
    map_lab_blocked: None,
    map_lab_feedback: "",
  }
}

///|
fn map_lab_translate_site(
  site : GoldenValleyBuilding,
  dx : Int32,
  dy : Int32,
) -> GoldenValleyBuilding {
  {
    ..site,
    x: site.x + dx,
    y: site.y + dy,
    entrance_x: site.entrance_x.map(x => x + dx),
    entrance_y: site.entrance_y.map(y => y + dy),
  }
}

///|
fn map_lab_stage_move(model : Model, x : Int32, y : Int32) -> Model {
  guard model.map_lab_open &&
    !model.map_lab_review &&
    map_lab_draft_ready(model) else {
    return model
  }
  let live = if model.map_lab_draft is None {
    town_life_refresh_model_from_storage(model)
  } else {
    model
  }
  let selected = map_lab_selected_sites(live)
  guard selected is [anchor, ..] &&
    selected.length() == live.map_lab_selected_buildings.length() else {
    return {
      ..live,
      map_lab_feedback: "所选建筑已变化，请重新选择",
    }
  }
  let scale = energy_valley_semantic_cells_per_planning_cell()
  let dx = x / scale * scale - anchor.x
  let dy = y / scale * scale - anchor.y
  if dx == 0 && dy == 0 {
    return { ..live, map_lab_feedback: "请选择新的位置", }
  }
  let moved = selected.map(site => map_lab_translate_site(site, dx, dy))
  let footprints = moved.map(golden_valley_contract_building_footprint)
  let seed = active_energy_valley_seed()
  let visible = town_life_world_ensure_seed_state(
    map_lab_visible_model(live),
    seed,
  )
  let state = town_life_world_state_for_seed(
    visible.town_life_world_states,
    seed,
  )
  let before = town_life_world_projection(state, seed)
  let mut candidate = visible
  let events : Array[TownLifeWorldEvent] = []
  for building in moved {
    let id = building.authored_id.unwrap_or("")
    guard before.active
      .iter()
      .find_first(item => item.kind == WorldBuilding && item.entity_id == id)
      is Some(item) else {
      return {
        ..live,
        map_lab_feedback: "所选建筑已变化，请重新选择",
      }
    }
    let (dot, stamp, event_id, stamped) = town_life_next_event(
      candidate, "world-move",
    )
    candidate = stamped
    events.push({
      id: event_id,
      dot,
      stamp,
      epoch_id: state.epoch.id,
      kind: WorldBuilding,
      entity_id: id,
      incarnation_id: item.incarnation_id,
      action: WorldMove(WorldBuildingPayload(building)),
      budget_delta: 0,
    })
  }
  let next_state : TownLifeWorldState = {
    ..state,
    events: state.events + events,
  }
  let after = town_life_world_projection(next_state, seed)
  let accepted : Map[String, TownLifeWorldResolvedIncarnation] = Map([])
  for item in after.active {
    accepted[town_life_world_incarnation_key(item)] = item
  }
  // Validate the group together. Reject it if its new footprints lose
  // frontage, overlap another site, or displace an existing active edit.
  let all_accepted = before.active.all(item => {
      accepted.contains(town_life_world_incarnation_key(item))
    }) &&
    events.all(event => {
      after.active.any(item => {
        item.entity_id == event.entity_id &&
        item.incarnation_id == event.incarnation_id &&
        town_life_world_effective_event(item).id == event.id
      })
    })
  if !all_accepted {
    return {
      ..live,
      map_lab_blocked: Some(footprints[0]),
      map_lab_feedback: "整组无法放置，请检查地块范围、临路入口和重叠",
    }
  }
  candidate = town_life_world_apply_projection(
    {
      ..candidate,
      town_life_world_states: town_life_world_replace_state(
        candidate.town_life_world_states,
        next_state,
      ),
    },
    after,
  )
  let staged = map_lab_record_revision(live, candidate, {
    label: "移动 \{selected.length()} 栋建筑",
    footprints,
    before: selected.map(golden_valley_contract_building_footprint),
  })
  { ..staged, map_lab_moving: false, }
}
