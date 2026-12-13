///|
/// src/ui/rabbita-town/energy_valley_osm_block_graph.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_canonical : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value(
                "../assets/tilemap/energy-valley-osm-block-graph-v1.json",
              ),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v_fixture : @bridge.V = @bridge.value(() => {
      @bridge.invoke(@bridge.global("structuredClone"), [v_canonical])
    })
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "calibrated OSM block graph carries 338 connected intersections",
      ),
      @bridge.value(() => {
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateEnergyValleyOsmBlockGraph"),
            [@bridge.invoke(v_fixture, [])],
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_canonical, "metrics"),
          @bridge.object([
            ("intersections", @bridge.value(338)),
            ("routingNodes", @bridge.value(157)),
            ("totalNodes", @bridge.value(495)),
            ("edges", @bridge.value(775)),
            ("components", @bridge.value(11)),
            ("cycleRank", @bridge.value(291)),
            ("bridges", @bridge.value(22)),
            ("bridgeSpanVertices", @bridge.value(59)),
            (
              "kinds",
              @bridge.object([
                ("t", @bridge.value(181)),
                ("complex", @bridge.value(100)),
                ("cross", @bridge.value(57)),
              ]),
            ),
            (
              "confidence",
              @bridge.object([
                ("medium", @bridge.value(121)),
                ("high", @bridge.value(153)),
                ("review", @bridge.value(64)),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_canonical, "points"), "length"),
          @bridge.value(338),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.construct(@bridge.global("Set"), [
              @bridge.call(@bridge.get(v_canonical, "points"), "map", [
                @bridge.value((v_point : @bridge.V) => {
                  @bridge.get(v_point, "id")
                }),
              ]),
            ]),
            "size",
          ),
          @bridge.value(338),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "OSM block graph fails closed on topology and calibration drift",
      ),
      @bridge.value(() => {
        let v_missing_edge : @bridge.V = @bridge.invoke(v_fixture, [])
        @bridge.call(
          @bridge.get(@bridge.get(v_missing_edge, "graph"), "edges"),
          "pop",
          [],
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateEnergyValleyOsmBlockGraph"),
            [v_missing_edge],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_endpoint_drift : @bridge.V = @bridge.invoke(v_fixture, [])
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.get(v_endpoint_drift, "graph"), "edges"),
                @bridge.text(@bridge.value(0)),
              ),
              "pathMillis",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.text(@bridge.value(0)),
          @bridge.add(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(@bridge.get(v_endpoint_drift, "graph"), "edges"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "pathMillis",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateEnergyValleyOsmBlockGraph"),
            [v_endpoint_drift],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_scale_drift : @bridge.V = @bridge.invoke(v_fixture, [])
        @bridge.put(
          @bridge.get(v_scale_drift, "calibration"),
          "scaleMetresPerTile",
          @bridge.add(
            @bridge.get(
              @bridge.get(v_scale_drift, "calibration"),
              "scaleMetresPerTile",
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateEnergyValleyOsmBlockGraph"),
            [v_scale_drift],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "OSM block graph acceptance publishes only a fully validated graph",
      ),
      @bridge.value(() => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
          @bridge.invoke(v_fixture, []),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "acceptEnergyValleyOsmBlockGraph"),
            [],
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyOsmBlockGraphValidated",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
          {
            let object_1897 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_1897,
              @bridge.invoke(v_fixture, []),
            ])
            |> ignore
            @bridge.put(object_1897, "schema", @bridge.value("wrong-schema"))
            |> ignore
            object_1897
          },
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "acceptEnergyValleyOsmBlockGraph"),
            [],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyOsmBlockGraphValidated",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyOsmBlockGraph",
          ),
          @bridge.null_value,
        ])
        |> ignore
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
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.object([])
  })
}
