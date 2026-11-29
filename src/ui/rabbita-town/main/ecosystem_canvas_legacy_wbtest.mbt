// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn ecosystem_canvas_attention_tone(
  place : EcosystemPlace,
  presence : EcosystemPlacePresenceView,
) -> String {
  if place.attention.urgency >= 80 {
    "urgent"
  } else if presence.runtime_inside_count > 0 ||
    presence.runtime_arriving_count > 0 {
    "live"
  } else if place.attention.social >= 75 {
    "social"
  } else {
    "ambient"
  }
}
