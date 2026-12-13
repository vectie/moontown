// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn reference_osm_cartoon_road_bridge_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyCartoonRoadGraph",
            ),
            "metrics",
          ),
          "bridges",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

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
