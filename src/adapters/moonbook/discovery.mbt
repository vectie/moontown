///|
/// Use a prepared workspace as-is. Discovery never enables a provider,
/// installs a pack, creates a Book or enrolls it in another watch.
pub async fn submit_inquiry(
  workspace : String,
  payload_path : String,
) -> PersistResultOutcome {
  let args = ["wiki", "extension", "persist", workspace, payload_path]
  let response = match installed_moonbook_command() {
    Some(exe) => @integration.run_json(exe, args)
    None =>
      @integration.run_json(
        moonbook_moon_command(),
        ["-C", default_moonbook_root(), "run", "cmd/main", "--", ..args],
      )
  }
  @json.from_json(response)
}
