///|
/// Use a prepared workspace as-is. Discovery never enables a provider,
/// installs a pack, creates a Book or enrolls it in another watch.
pub async fn submit_inquiry(
  workspace : String,
  payload_path : String,
) -> PersistResultOutcome {
  @json.from_json(
    discovery_command(["wiki", "extension", "persist", workspace, payload_path]),
  )
}

///|
/// Read one private log checkpoint, as in moonbook wiki keeper recall.
pub async fn recall_inquiry(workspace : String, source : String) -> Json {
  discovery_command(["wiki", "keeper", "recall", workspace, source])
}

///|
/// Import the owner's event-bound research through moonbook wiki keeper research.
pub async fn remember_research(workspace : String, file : String) -> Json {
  discovery_command(["wiki", "keeper", "research", workspace, file])
}

///|
/// Ask the owner to check frozen variables before disclosing private taste.
pub async fn consider_inquiry(workspace : String, file : String) -> Json {
  discovery_command(["wiki", "keeper", "consider", workspace, file])
}

///|
/// Commit the exact event-bound reading, as in moonbook wiki keeper remember.
pub async fn remember_inquiry(
  workspace : String,
  evidence : String,
  file : String,
) -> Json {
  discovery_command(["wiki", "keeper", "remember", workspace, evidence, file])
}

///|
async fn discovery_command(args : Array[String]) -> Json {
  match installed_moonbook_command() {
    Some(exe) => @integration.run_json(exe, args)
    None =>
      @integration.run_json(
        moonbook_moon_command(),
        ["-C", default_moonbook_root(), "run", "cmd/main", "--", ..args],
      )
  }
}
