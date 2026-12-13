///|
/// Old consent was limited to this edition. Never extend it implicitly.
fn Entry::may_retain(self : Entry) -> Bool {
  self.state == "approved" &&
  self.showcase == Some(true) &&
  self.retain == Some(true)
}

///|
/// Read one approved, opted-in entry without advancing voting, claiming a
/// guest session, or building a gallery. Recheck on every display refresh.
pub async fn exhibited_work(
  path : String,
  config_path : String,
  entry_id : String,
) -> Json? {
  let config = load_config(config_path)
  let file = lock(path)
  defer file.close()
  defer file.unlock()
  let state = read(path, config)
  guard state.entries.iter().find_first(e => e.id == entry_id) is Some(entry) &&
    entry.may_retain() else {
    return None
  }
  Some(public_entry(entry, state))
}

///|
/// A return link needs no prompts, counts, review decisions or guest claims.
pub async fn has_finished_work(
  path : String,
  config_path : String,
  actor : String,
) -> Bool {
  guard !actor.is_empty() && !actor.has_prefix("guest:") else { return false }
  let config = load_config(config_path)
  let file = lock(path)
  defer file.close()
  defer file.unlock()
  read(path, config).generations.any(job => {
    job.actor == actor && job.state == "completed"
  })
}
