///|
/// Only references live here. The gateway resolves the public entry and event
/// from their respective services before writing and again on each read.
fn set_exhibit(
  state : Registry,
  payload : Json,
  actor : String,
  now : UInt64,
  clear : Bool,
) -> (Registry, String) raise {
  let id = text(payload, "venue_id", 64)
  let target = text(payload, "application_id", 64)
  let venues = state.venues.unwrap_or([])
  guard venues.iter().find_first(v => v.id == id) is Some(venue) &&
    venue.organizer_id == actor &&
    venue.application_id == target else {
    raise Denied
  }
  guard integer(payload, "expected_revision", 1, 2147483647) == venue.revision else {
    raise Conflict("店铺已更新，请刷新核对。")
  }
  let exhibit = if clear {
    None
  } else {
    let activity = find_activity(state, text(payload, "activity_id", 64))
    let entry_id = text(payload, "entry_id", 64)
    guard activity.application_id == target &&
      activity.organizer_id == actor &&
      activity.status == "published" &&
      activity.published_ms > 0UL &&
      grant_live(find_grant(state, target), now) &&
      valid_activity_id(entry_id) else {
      raise Denied
    }
    Some(Exhibit::{
      activity_id: activity.id,
      entry_id,
      event_id: text(payload, "event_id", 80, optional=true),
    })
  }
  if venue.exhibit == exhibit {
    return (state, target)
  }
  let updated = { ..venue, exhibit, revision: venue.revision + 1, }
  let next = {
    ..state,
    venues: Some(venues.map(v => if v.id == id { updated } else { v })),
  }
  let action = if clear { "clear-exhibit" } else { "set-exhibit" }
  (audit(next, action, actor, target, now, id), target)
}

///|
/// Resolve a printed address without adding private selection IDs to public
/// snapshots. The returned pointer alone never authorizes displaying an image.
pub async fn selected_exhibit(
  root : String,
  venue_id : String,
  now : UInt64,
) -> Json? {
  let lock = registry_lock(root)
  defer lock.close()
  defer lock.unlock()
  let state = read_registry(root)
  guard state.venues.unwrap_or([]).iter().find_first(v => v.id == venue_id)
    is Some(venue) &&
    venue.exhibit is Some(work) else {
    return None
  }
  let activity = find_activity(state, work.activity_id)
  guard activity.application_id == venue.application_id &&
    activity.organizer_id == venue.organizer_id &&
    activity.status == "published" &&
    activity.published_ms > 0UL &&
    grant_live(find_grant(state, venue.application_id), now) else {
    return None
  }
  Some(ToJson::to_json(work))
}
