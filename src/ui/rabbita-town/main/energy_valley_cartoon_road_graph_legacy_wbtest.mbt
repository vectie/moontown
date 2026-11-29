// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
extern "js" fn reference_osm_cartoon_road_bridge_count() -> Int32 =
  #| () => globalThis.__moontownEnergyValleyCartoonRoadGraph?.metrics?.bridges ?? 0

///|
fn energy_valley_cartoon_road_rank_visible(
  rank : String,
  _zoom : Double,
) -> Bool {
  match rank {
    "primary" | "secondary" | "local" => true
    _ => false
  }
}
