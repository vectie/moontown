///|
/// src/ui/rabbita-town/transport_runtime_disabled.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
  v_source.val = @bridge.value((v_path : @bridge.V) => {
    @bridge.promise(() => {
      return @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            v_path,
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
          @bridge.value("utf8"),
        ]),
      )
    })
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "unreviewed geographic transport cannot activate during bootstrap",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_bootstrap : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_source.val, [@bridge.value("./bootstrap.js")]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_bootstrap,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("loadEnergyValleyTransport"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_bootstrap,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("energy-valley-transport-v1\\.json"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "migration readiness remains owned by the three Wenyu references",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_preferences : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_source.val, [
            @bridge.value("./main/browser_energy_valley_preferences.mbt"),
          ]),
        )
        let v_start : @bridge.V = @bridge.checked_call(
          v_preferences,
          "indexOf",
          [
            @bridge.value(
              "fn browser_energy_valley_authoritative_reference_ready()",
            ),
          ],
        )
        let v_end : @bridge.V = @bridge.checked_call(v_preferences, "indexOf", [
          @bridge.value("\n///|"),
          @bridge.add(v_start, @bridge.value(4)),
        ])
        let v_readiness : @bridge.V = @bridge.checked_call(
          v_preferences,
          "slice",
          [v_start, v_end],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_readiness,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("reference_tile_snapshot_ready\\(\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_readiness,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("reference_road_graph_snapshot_ready\\(\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_readiness,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("reference_building_snapshot_ready\\(\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_readiness,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("transport"),
            @bridge.value("i"),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "metro entrance installations retain calibrated exits and navigable portal fallback",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_installations : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_source.val, [
            @bridge.value("./main/ecosystem_installation_compilation.mbt"),
          ]),
        )
        let v_start : @bridge.V = @bridge.checked_call(
          v_installations,
          "indexOf",
          [@bridge.value("if place.kind is")],
        )
        let v_end : @bridge.V = @bridge.checked_call(
          v_installations,
          "indexOf",
          [@bridge.value("\n  for road in snapshot.roads"), v_start],
        )
        let v_metro_entrances : @bridge.V = @bridge.checked_call(
          v_installations,
          "slice",
          [v_start, v_end],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_metro_entrances,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("None => portal\\.position"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_metro_entrances,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("metro_line17_station_exit_position"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_metro_entrances,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("installation_point\\(position\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_metro_entrances,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("owner_place_id=Some\\(place\\.id\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_metro_entrances,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("portal:\\\\?\\{portal\\.id\\.to_string\\(\\)\\}"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
