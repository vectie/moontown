// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
/// Structural performance guard: road-cell count never increases cheap spatial
/// validation passes. Full TownSnapshot compilation is outside CRDT projection.
fn town_life_world_fast_path_validation_pass_bound(
  state : TownLifeWorldState,
) -> Int32 {
  ignore(state)
  2
}

///|
fn town_life_world_move_entity(
  model : Model,
  kind : TownLifeWorldKind,
  entity_id : String,
  payload : TownLifeWorldPayload,
) -> Model {
  if kind == WorldRoadCell ||
    !town_life_world_payload_matches_kind(kind, payload) {
    return model
  }
  let seed = active_energy_valley_seed()
  let current = town_life_world_ensure_seed_state(
    town_life_refresh_model_from_storage(model),
    seed,
  )
  let incarnation = match
    town_life_world_current_incarnation(current, kind, entity_id) {
    Some(value) => value
    None => return model
  }
  let state = town_life_world_state_for_seed(
    current.town_life_world_states,
    seed,
  )
  let (dot, stamp, event_id, stamped) = town_life_next_event(
    current, "world-move",
  )
  town_life_world_store_event(
    stamped,
    {
      id: event_id,
      dot,
      stamp,
      epoch_id: state.epoch.id,
      kind,
      entity_id,
      incarnation_id: incarnation.incarnation_id,
      action: WorldMove(payload),
      budget_delta: 0,
    },
    seed,
  )
}
