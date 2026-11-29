///|
fn indoor_scene_actor_sprite(
  snapshot : @energy_valley_contract.TownSnapshot,
  presence : @energy_valley_contract.ActorPresence,
) -> String {
  match snapshot.find_actor_profile(presence.actor_id) {
    Some(profile) => {
      let family = profile.avatar_family.to_lower()
      if family.contains("mayor") {
        "/tilemap/actors/mayor_walk_1.png"
      } else if family.contains("keeper") {
        "/tilemap/actors/keeper_walk_1.png"
      } else if family.contains("worker") {
        "/tilemap/actors/worker_walk_1.png"
      } else {
        "/tilemap/actors/roster/resident_\{profile.avatar_variant.abs() % 3}.png"
      }
    }
    None => "/tilemap/actors/roster/resident_0.png"
  }
}

///|
fn indoor_scene_kind_key(
  kind : @energy_valley_contract.InteractionKind,
) -> String {
  match kind {
    @energy_valley_contract.Workstation => "workstation"
    @energy_valley_contract.MeetingPoint => "meeting"
    @energy_valley_contract.ExchangeDesk => "exchange"
    @energy_valley_contract.Exhibit => "exhibit"
    @energy_valley_contract.Bench => "bench"
    @energy_valley_contract.Stage => "stage"
    @energy_valley_contract.TransitGate => "gate"
    @energy_valley_contract.ServicePoint => "service"
    @energy_valley_contract.Custom(_) => "workstation"
  }
}

///|
/// A building contract may intentionally give several slots one civic map
/// point. Inside the room those objects still need separate, stable footprints.
/// Civic coordinates are not room-local furniture positions. Use furnishing
/// bays with enough separation for the matching pointer targets.
fn indoor_scene_slot_visual_position(
  place : @energy_valley_contract.Place,
  slot : @energy_valley_contract.InteractionSlot,
  index : Int32,
) -> (Double, Double) {
  let repeated_kind = place.interaction_slots
    .iter()
    .filter(other => other.kind == slot.kind)
    .count() >
    1
  if repeated_kind {
    let column = index % 3
    let row = index / 3
    let row_count = (place.interaction_slots.length() + 2) / 3
    return (
      0.15 + column.to_double() * 0.32,
      0.20 + row.to_double() * 0.65 / (row_count - 1).max(1).to_double(),
    )
  }
  let (bay_x, bay_y) = match slot.kind {
    @energy_valley_contract.ServicePoint => (0.25, 0.15)
    @energy_valley_contract.TransitGate => (0.88, 0.16)
    @energy_valley_contract.Workstation => (0.12, 0.68)
    @energy_valley_contract.ExchangeDesk => (0.86, 0.70)
    @energy_valley_contract.MeetingPoint => (0.50, 0.65)
    @energy_valley_contract.Exhibit => (0.77, 0.32)
    @energy_valley_contract.Bench => (0.45, 0.77)
    @energy_valley_contract.Stage => (0.52, 0.30)
    @energy_valley_contract.Custom(_) =>
      match index % 4 {
        0 => (0.31, 0.42)
        1 => (0.69, 0.42)
        2 => (0.31, 0.62)
        _ => (0.69, 0.62)
      }
  }
  (bay_x, bay_y)
}
