///|
/// The existing QR lands in the public neighborhood. Explicit spatial/work
/// links retain their destination; closing the panel makes refresh predictable.
fn neighborhood_route_requested(
  public_platform : Bool,
  community : String,
  layer : String,
  request : String,
  area : String,
  panel : String,
) -> Bool {
  if community == "0" {
    false
  } else if community == "1" {
    true
  } else {
    public_platform &&
    layer.is_empty() &&
    request.is_empty() &&
    area.is_empty() &&
    panel.is_empty()
  }
}

///|
fn initial_neighborhood_requested() -> Bool {
  // The public QR now arrives in the living room. Explicit content links still
  // open the existing neighborhood sheet directly.
  if initial_street_living_room() &&
    current_browser_query_param("community") != "1" {
    return false
  }
  neighborhood_route_requested(
    public_platform_enabled(),
    current_browser_query_param("community"),
    current_browser_query_param("layer"),
    current_browser_query_param("request"),
    current_browser_query_param("area"),
    current_browser_query_param("panel"),
  )
}

///|
fn neighborhood_content_key(state : NeighborhoodState) -> String {
  if !["events", "stories"].contains(state.section) {
    return ""
  }
  if state.selected_id.is_empty() {
    return state.section
  }
  state.section + "/" + state.selected_id
}

///|
fn neighborhood_content_route(key : String) -> (String, String) {
  for section in ["stories", "events"] {
    if key == section {
      return (section, "")
    }
    if key.strip_prefix(section + "/") is Some(id) &&
      id.length() <= 80 &&
      id
      .to_owned()
      .iter()
      .all(c => c is ('a'..<='z' | 'A'..<='Z' | '0'..<='9' | '-' | '_')) {
      return (section, id.to_owned())
    }
  }
  ("events", "")
}
