///|
pub fn addon() -> @town_host.Addon {
  Startup("moongate", moongate_daemon_startup_status)
}

///|
fn moongate_daemon_ready_message(base_url : String) -> String {
  "MoonGate available at \{base_url}; town usage/statistics bridge enabled"
}

///|
fn moongate_daemon_unavailable_message(
  base_url : String,
  error : String,
) -> String {
  "MoonGate unavailable at \{base_url}; continuing as standalone MoonTown: \{error}"
}

///|
async fn moongate_daemon_startup_status() -> String {
  let client = @moongate.discover()
  match client.health() {
    Ok(_) => moongate_daemon_ready_message(client.base_url())
    Err(error) => moongate_daemon_unavailable_message(client.base_url(), error)
  }
}
