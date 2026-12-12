///|
/// A printed address is independent of any grant. Only the original organizer
/// can retarget it, within their own published programs, under the registry lock.
fn bind_venue(
  state : Registry,
  payload : Json,
  actor : String,
  now : UInt64,
) -> (Registry, String) raise {
  let target = text(payload, "application_id", 64)
  let grant = find_grant(state, target)
  guard grant.organizer_id == actor && grant_live(grant, now) else {
    raise Denied
  }
  guard state.activities.any(a => {
    a.application_id == target &&
    a.organizer_id == actor &&
    a.status == "published" &&
    a.published_ms > 0UL
  }) else {
    raise Conflict("请先发布活动。")
  }
  let venues = state.venues.unwrap_or([])
  let supplied = text(payload, "venue_id", 64, optional=true)
  let venue : Venue = if supplied.is_empty() {
    let name = text(payload, "name", 48)
    let id = hash("venue:" + target)
    match venues.iter().find_first(v => v.id == id) {
      Some(existing) if existing.application_id == target &&
        existing.name == name => return (state, target)
      Some(_) =>
        raise Conflict("已有常驻码，请从原店铺切换企划。")
      None => ()
    }
    {
      id,
      exhibit: None,
      organizer_id: actor,
      name,
      application_id: target,
      revision: 1,
    }
  } else {
    guard venues.iter().find_first(v => v.id == supplied) is Some(old) &&
      old.organizer_id == actor else {
      raise Denied
    }
    if old.application_id == target {
      return (state, target)
    }
    guard integer(payload, "expected_revision", 1, 2147483647) == old.revision else {
      raise Conflict("店铺指向已变，请刷新核对。")
    }
    {
      ..old,
      exhibit: None,
      application_id: target,
      revision: old.revision + 1,
    }
  }
  guard !venues.any(v => v.application_id == target) else {
    raise Conflict("该企划已关联店铺。")
  }
  let next = {
    ..state,
    venues: Some(venues.filter(v => v.id != venue.id) + [venue]),
  }
  (audit(next, "bind-venue", actor, target, now, venue.id), target)
}

///|
/// Keep withdrawn bindings repairable for their owner. Public readers must
/// never fall through to a different shop or to the default exhibition.
fn venue_projection(state : Registry, actor : String?) -> Array[Json] {
  state.venues
  .unwrap_or([])
  .filter_map(v => {
    let own = actor == Some(v.organizer_id)
    guard own ||
      state.activities.any(a => {
        a.application_id == v.application_id &&
        a.published_ms > 0UL &&
        (a.status == "published" || a.status == "paused")
      }) else {
      return None
    }
    let result : Json = {
      "id": v.id,
      "application_id": v.application_id,
      "name": v.name,
    }
    if own {
      fields(result)["revision"] = ToJson::to_json(v.revision)
      if v.exhibit is Some(work) {
        fields(result)["exhibit"] = ToJson::to_json(work)
      }
    }
    Some(result)
  })
}
