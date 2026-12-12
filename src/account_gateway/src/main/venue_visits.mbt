///|
/// The two sources authorize independently. An unavailable talk removes the
/// invitation without hiding the work. A withdrawn work removes both.
async fn PublicPlatform::resolve_exhibit(
  self : PublicPlatform,
  root : String,
  source : Json,
  now : UInt64,
  editor : String?,
) -> Json? {
  guard source
    is { "activity_id": String(activity), "entry_id": String(entry), .. } else {
    return None
  }
  let work = @activity_program.with_activity(
    activity,
    now,
    editor,
    false,
    "public",
    root,
    binding => {
      guard binding.allow_generation &&
        (editor is None || editor == Some(binding.organizer_id)) else {
        return None
      }
      @creative_contest.exhibited_work(
        binding.state_path,
        binding.config_path,
        entry,
      )
    },
  )
  guard work is Some(art) else { return None }
  let event_id = match source {
    { "event_id": String(id), .. } => id
    _ => ""
  }
  let link = if !event_id.is_empty() && self.neighborhood_path is Some(path) {
    @neighborhood.published_destination(path, event_id, now) catch {
      error => if editor is Some(_) { raise error } else { None }
    }
  } else {
    None
  }
  if editor is Some(_) && !event_id.is_empty() && link is None {
    raise @activity_program.ProgramError::Conflict(
      "请选择已公开的活动或会后笔记。",
    )
  }
  Some({
    "activity_id": activity,
    "work": art,
    "link": link.unwrap_or(Json::null()),
  })
}

///|
async fn PublicPlatform::visit_program(
  self : PublicPlatform,
  route : String,
  id : String,
  action : String,
  payload : Json,
  actor : String?,
  owner : Bool,
  root : String,
  template_path : String,
) -> Json {
  let now = @async.now().reinterpret_as_uint64()
  if route == "window" {
    let window = match @activity_program.selected_exhibit(root, id, now) {
      None => None
      Some(source) => self.resolve_exhibit(root, source, now, None)
    }
    return { "exhibit": window.unwrap_or(Json::null()) }
  }
  if route == "returns" && actor is Some(who) {
    let works = @activity_program.related_works(root, id, who, now, binding => {
      @creative_contest.has_finished_work(
        binding.state_path,
        binding.config_path,
        who,
      )
    })
    return { "account_id": who, "activities": works }
  }
  if action == "set-exhibit" &&
    self.resolve_exhibit(root, payload, now, actor) is None {
    raise @activity_program.ProgramError::Conflict(
      "作品未获橱窗授权或已撤回。",
    )
  }
  @activity_program.execute(
    action,
    payload,
    @async.now().reinterpret_as_uint64(),
    actor,
    owner,
    root,
    template_path,
  )
}
