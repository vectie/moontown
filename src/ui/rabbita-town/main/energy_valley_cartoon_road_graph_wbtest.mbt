///|
fn install_cartoon_road_graph_test_fixture() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_points : @bridge.V = @bridge.list([
          @bridge.object([
            ("id", @bridge.value("a")),
            ("xMillis", @bridge.value(10000)),
            ("yMillis", @bridge.value(10000)),
          ]),
          @bridge.object([
            ("id", @bridge.value("b")),
            ("xMillis", @bridge.value(30000)),
            ("yMillis", @bridge.value(10000)),
          ]),
          @bridge.object([
            ("id", @bridge.value("c")),
            ("xMillis", @bridge.value(30000)),
            ("yMillis", @bridge.value(30000)),
          ]),
          @bridge.object([
            ("id", @bridge.value("d")),
            ("xMillis", @bridge.value(10000)),
            ("yMillis", @bridge.value(30000)),
          ]),
        ])
        let v_edge : @bridge.V = @bridge.value((
          v_id : @bridge.V,
          v_from : @bridge.V,
          v_to : @bridge.V,
          v_path_millis : @bridge.V,
        ) => {
          @bridge.object([
            ("id", v_id),
            ("from", v_from),
            ("to", v_to),
            ("pathMillis", v_path_millis),
            ("confidence", @bridge.value("high")),
            ("bridgeSpans", @bridge.list([])),
          ])
        })
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
          @bridge.object([
            (
              "schema",
              @bridge.value("moontown.energy-valley.osm_block_graph.v1"),
            ),
            ("metrics", @bridge.object([("intersections", @bridge.value(4))])),
            ("points", v_points),
            (
              "graph",
              @bridge.object([
                ("routingNodes", @bridge.list([])),
                (
                  "edges",
                  @bridge.list([
                    @bridge.invoke(v_edge, [
                      @bridge.value("ab"),
                      @bridge.value("a"),
                      @bridge.value("b"),
                      @bridge.list([
                        @bridge.list([
                          @bridge.value(10000),
                          @bridge.value(10000),
                        ]),
                        @bridge.list([
                          @bridge.value(30000),
                          @bridge.value(10000),
                        ]),
                      ]),
                    ]),
                    @bridge.invoke(v_edge, [
                      @bridge.value("bc"),
                      @bridge.value("b"),
                      @bridge.value("c"),
                      @bridge.list([
                        @bridge.list([
                          @bridge.value(30000),
                          @bridge.value(10000),
                        ]),
                        @bridge.list([
                          @bridge.value(30000),
                          @bridge.value(30000),
                        ]),
                      ]),
                    ]),
                    @bridge.invoke(v_edge, [
                      @bridge.value("cd"),
                      @bridge.value("c"),
                      @bridge.value("d"),
                      @bridge.list([
                        @bridge.list([
                          @bridge.value(30000),
                          @bridge.value(30000),
                        ]),
                        @bridge.list([
                          @bridge.value(10000),
                          @bridge.value(30000),
                        ]),
                      ]),
                    ]),
                    @bridge.invoke(v_edge, [
                      @bridge.value("da"),
                      @bridge.value("d"),
                      @bridge.value("a"),
                      @bridge.list([
                        @bridge.list([
                          @bridge.value(10000),
                          @bridge.value(30000),
                        ]),
                        @bridge.list([
                          @bridge.value(10000),
                          @bridge.value(10000),
                        ]),
                      ]),
                    ]),
                  ]),
                ),
              ]),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraphValidated",
          @bridge.value(true),
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyCartoonRoadGraph",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn clear_cartoon_road_graph_test_fixture() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraphValidated",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyCartoonRoadGraph",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "cartoon graph preserves every reviewed intersection and routed edge" {
  install_cartoon_road_graph_test_fixture()
  assert_eq(reference_osm_cartoon_road_graph_prepare(), true)
  assert_eq(reference_osm_cartoon_road_node_count(), 4)
  assert_eq(reference_osm_cartoon_road_junction_count(), 4)
  assert_eq(reference_osm_cartoon_road_edge_count(), 4)
  assert_eq(reference_osm_cartoon_road_cycle_count(), 1)
  clear_cartoon_road_graph_test_fixture()
}

///|
test "cartoon road hierarchy retains the complete network at every zoom" {
  assert_eq(energy_valley_cartoon_road_rank_visible("primary", 0.20), true)
  assert_eq(energy_valley_cartoon_road_rank_visible("secondary", 0.20), true)
  assert_eq(energy_valley_cartoon_road_rank_visible("secondary", 0.34), true)
  assert_eq(energy_valley_cartoon_road_rank_visible("local", 0.20), true)
  assert_eq(energy_valley_cartoon_road_rank_visible("local", 0.34), true)
  assert_eq(energy_valley_cartoon_road_rank_visible("unknown", 1.00), false)
}
