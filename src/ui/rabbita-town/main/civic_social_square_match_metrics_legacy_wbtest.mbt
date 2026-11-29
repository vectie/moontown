// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn social_square_lead_match_from_inputs(
  tick : Int32,
  matches : Array[SocialMatchSim],
) -> SocialMatchSim {
  matches[tick % matches.length()]
}

///|
fn social_square_match_count() -> Int32 {
  social_matches().length()
}
