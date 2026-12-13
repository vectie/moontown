///|
/// Energy Valley Canvas focused behavior tests
///
/// Validates that the golden valley world generation produces
/// expected building counts, tile data, and seed stability.

///|
fn setup_world() -> ExactEnergyValleyWorld {
  golden_valley_world(42)
}

///|
test "golden_valley_world produces expected building count" {
  let world = setup_world()
  let building_count = world.buildings.length()
  // Expect at least 1 building (Town Hall) and at most 64
  assert_true(building_count >= 1)
  assert_true(building_count <= 64)
}

///|
test "golden_valley_world produces tile grid" {
  let world = setup_world()
  assert_true(world.tiles.length() > 0)
  assert_eq(world.tiles.length(), world.rows)
  // Every row matches the declared column count
  let mut consistent = true
  for row in world.tiles {
    if row.length() != world.cols {
      consistent = false
    }
  }
  assert_true(consistent)
}

///|
test "golden_valley_world seed stability" {
  let world1 = golden_valley_world(42)
  let world2 = golden_valley_world(42)
  assert_eq(world1.buildings.length(), world2.buildings.length())
  assert_eq(world1.rows, world2.rows)
  assert_eq(world1.cols, world2.cols)
}

///|
test "golden_valley_world accepts different seeds" {
  let world1 = golden_valley_world(1)
  let world2 = golden_valley_world(2)
  assert_true(world1.buildings.length() >= 0)
  assert_true(world2.buildings.length() >= 0)
  assert_true(world1.rows > 0)
  assert_true(world2.cols > 0)
}

///|
test "golden_valley_world buildings have required fields" {
  let world = setup_world()
  let all_valid = world.buildings.all(fn(b) {
    b.name.length() > 0 && b.x >= 0 && b.y >= 0
  })
  assert_true(all_valid)
}

///|
test "public realm night predicate has explicit dusk boundaries" {
  assert_true(golden_public_realm_is_night(5.9))
  assert_false(golden_public_realm_is_night(12.0))
  assert_true(golden_public_realm_is_night(18.5))
}

///|
test "street furniture placement is deterministic and road constrained" {
  let seed = 20260727
  let mut lights = 0
  let mut trees = 0
  for y in 0..<40 {
    for x in 0..<40 {
      let light = golden_public_realm_streetlight_at(
        seed, x, y, "road", 5, true,
      )
      assert_eq(
        light,
        golden_public_realm_streetlight_at(seed, x, y, "road", 5, true),
      )
      if light {
        lights += 1
      }
      if golden_public_realm_street_tree_at(seed, x, y, "road", 10) {
        trees += 1
      }
    }
  }
  assert_true(lights > 0 && lights < 400)
  assert_true(trees > 0 && trees < 250)
  assert_false(
    golden_public_realm_streetlight_at(seed, 12, 12, "plaza", 5, true),
  )
  assert_false(golden_public_realm_street_tree_at(seed, 12, 12, "road", 0))
}

///|
test "plaza furniture never occupies buildings or non plaza terrain" {
  let seed = 20260727
  assert_eq(golden_public_realm_plaza_feature(seed, 4, 8, "road", false), 0)
  assert_eq(golden_public_realm_plaza_feature(seed, 4, 8, "plaza", true), 0)
  let mut furniture = 0
  for y in 0..<80 {
    for x in 0..<80 {
      if golden_public_realm_plaza_feature(seed, x, y, "plaza", false) != 0 {
        furniture += 1
      }
    }
  }
  assert_true(furniture > 0 && furniture < 400)
}

///|
test "boardwalk follows typed waterfront edges only" {
  assert_eq(
    golden_public_realm_boardwalk_mask(
      "grass", "civic-core", "water", "grass", "water", "road",
    ),
    5,
  )
  assert_eq(
    golden_public_realm_boardwalk_mask(
      "road", "civic-core", "water", "water", "water", "water",
    ),
    0,
  )
  assert_eq(
    golden_public_realm_boardwalk_mask(
      "grass", "north-innovation", "water", "water", "water", "water",
    ),
    0,
  )
}

///|
test "boardwalk strokes stay proportional at whole-map zoom" {
  assert_eq(golden_public_realm_boardwalk_casing_width(0.07), 0.8)
  assert_eq(golden_public_realm_boardwalk_deck_width(0.07), 0.5)
  assert_eq(golden_public_realm_boardwalk_shadow_offset(0.07), 0.25)
  assert_eq(golden_public_realm_boardwalk_casing_width(1.0), 8.0)
  assert_eq(golden_public_realm_boardwalk_deck_width(1.0), 6.0)
  // The shortest allowed overview edge is about 2.5px; its casing must no
  // longer be wider than the segment it represents.
  assert_true(golden_public_realm_boardwalk_casing_width(0.07) < 2.5)
}

///|
test "generated Wenyu world exposes a real central waterfront promenade" {
  let snapshot = ecosystem_contract_town_snapshot(init_model(), 20260727)
  let mut boardwalk_edges = 0
  for installation in snapshot.world.installations {
    if installation.kind is @energy_valley_contract.Boardwalk {
      boardwalk_edges += 1
      assert_true(installation.geometry is @energy_valley_contract.AlongPath(_))
    }
  }
  assert_true(boardwalk_edges > 20)
}

///|
test "metro stations materialize all typed exits" {
  assert_eq(metro_line17_station_exit_count(), 4)
  let stations = metro_line17_stations()
  assert_eq(
    metro_station_exit_summary(stations[0]),
    "A / B 口 · 能源谷核心区",
  )
  assert_eq(
    metro_station_exit_summary(stations[1]),
    "C / D 口 · 英才北一街",
  )
}

///|
test "semantic metro alignment stays inside the compiled Wenyu world" {
  let snapshot = ecosystem_contract_town_snapshot(init_model(), 20260727)
  let alignments = snapshot.world.installations.filter(installation => {
    installation.kind is @energy_valley_contract.MetroAlignment
  })
  guard alignments is [alignment] else {
    fail("expected exactly one semantic Line 17 alignment")
  }
  guard alignment.geometry is @energy_valley_contract.AlongPath(points) else {
    fail("Line 17 alignment must remain a semantic path")
  }
  assert_eq(points.length(), metro_line17_path().length())
  for point in points {
    assert_true(snapshot.world.bounds.contains(point))
  }
  let stations = metro_line17_stations()
  assert_eq(stations.length(), 2)
  for station in stations {
    assert_true(
      snapshot.world.find_place(
        ecosystem_contract_id(ecosystem_metro_station_id(station)),
      )
      is Some(_),
    )
  }
  let issues = @energy_valley_contract.validate_snapshot(snapshot)
  assert_false(
    issues.any(issue => {
      issue.code is @energy_valley_contract.PositionOutsideBounds
    }),
  )
}

///|
test "native road ranks expose the intended zoom hierarchy" {
  assert_true(golden_native_road_rank_visible("P", false, true, 0.20))
  assert_false(golden_native_road_rank_visible("S", false, true, 0.339))
  assert_true(golden_native_road_rank_visible("S", false, true, 0.34))
  assert_false(golden_native_road_rank_visible("A", false, true, 0.579))
  assert_true(golden_native_road_rank_visible("A", false, true, 0.58))
  assert_false(golden_native_road_rank_visible(".", false, true, 0.719))
  assert_false(golden_native_road_rank_visible(".", false, true, 1.80))
  assert_true(golden_native_road_rank_visible(".", true, true, 0.20))
  assert_true(golden_native_road_rank_visible(".", false, false, 0.20))
}

///|
test "Line 17 exit detail starts only at close zoom" {
  assert_false(metro_line17_close_detail_visible(0.719))
  assert_true(metro_line17_close_detail_visible(0.72))
}

///|
fn native_schematic_test_install_asset() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("__wenyuReferenceRoadGraph"),
          @bridge.value("__moontownEnergyValleyTransport"),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownNativeSchematicTestDescriptors",
          @bridge.construct(@bridge.global("Map"), [
            @bridge.call(v_names, "map", [
              @bridge.value((v_name : @bridge.V) => {
                @bridge.list([
                  v_name,
                  @bridge.call(
                    @bridge.global("Object"),
                    "getOwnPropertyDescriptor",
                    [@bridge.global("globalThis"), v_name],
                  ),
                ])
              }),
            ]),
          ]),
        )
        |> ignore
        let v_semantic_row : @bridge.V = @bridge.call(
          @bridge.value("."),
          "repeat",
          [@bridge.value(256)],
        )
        let v_presentation_rows : @bridge.V = @bridge.call(
          @bridge.invoke(@bridge.global("Array"), [@bridge.value(144)]),
          "fill",
          [v_semantic_row],
        )
        @bridge.put(
          v_presentation_rows,
          @bridge.text(@bridge.value(7)),
          @bridge.add(
            @bridge.add(
              @bridge.call(v_semantic_row, "slice", [
                @bridge.value(0),
                @bridge.value(4),
              ]),
              @bridge.value("PSA"),
            ),
            @bridge.call(v_semantic_row, "slice", [@bridge.value(7)]),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceRoadGraph",
          @bridge.object([
            ("schema", @bridge.value("moontown.wenyu_road_graph.v1")),
            (
              "rows",
              @bridge.call(
                @bridge.invoke(@bridge.global("Array"), [@bridge.value(144)]),
                "fill",
                [v_semantic_row],
              ),
            ),
            ("presentationRows", v_presentation_rows),
            (
              "line17",
              @bridge.object([
                (
                  "path",
                  @bridge.list([
                    @bridge.list([@bridge.value(203000), @bridge.value(57000)]),
                    @bridge.list([@bridge.value(192000), @bridge.value(76000)]),
                    @bridge.list([@bridge.value(181000), @bridge.value(97000)]),
                  ]),
                ),
                (
                  "stations",
                  @bridge.list([
                    @bridge.object([
                      ("name", @bridge.value("未来科学城北站")),
                      ("xMillis", @bridge.value(203000)),
                      ("yMillis", @bridge.value(57000)),
                      (
                        "exits",
                        @bridge.list([
                          @bridge.object([
                            ("label", @bridge.value("A")),
                            ("destination", @bridge.value("英才北一街")),
                            ("xMillis", @bridge.value(202200)),
                            ("yMillis", @bridge.value(56700)),
                          ]),
                        ]),
                      ),
                    ]),
                    @bridge.object([
                      ("name", @bridge.value("未来科学城站")),
                      ("xMillis", @bridge.value(181000)),
                      ("yMillis", @bridge.value(97000)),
                      (
                        "exits",
                        @bridge.list([
                          @bridge.object([
                            ("label", @bridge.value("B")),
                            ("destination", @bridge.value("能源谷核心区")),
                            ("xMillis", @bridge.value(181800)),
                            ("yMillis", @bridge.value(97400)),
                          ]),
                        ]),
                      ),
                    ]),
                  ]),
                ),
              ]),
            ),
          ]),
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyTransport",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn native_schematic_test_invalidate_presentation_rows() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__wenyuReferenceRoadGraph",
            ),
            "presentationRows",
          ),
          @bridge.text(@bridge.value(0)),
          @bridge.value("."),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn native_schematic_test_restore_asset() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_saved : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownNativeSchematicTestDescriptors",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_saved))) {
          return @bridge.missing
        }
        for item_101 in @bridge.entries(v_saved) {
          let group_112 : @bridge.V = item_101
          let v_name : @bridge.V = @bridge.get(group_112, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_112, "1")
          if @bridge.truth(v_descriptor) {
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              v_name,
              v_descriptor,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
            |> ignore
          }
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownNativeSchematicTestDescriptors",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "native schematic bridge accepts ranked roads and two Line 17 stations" {
  native_schematic_test_install_asset()
  assert_true(reference_road_presentation_snapshot_ready())
  assert_eq(reference_road_presentation_code_at(4, 7), "P")
  assert_eq(reference_road_presentation_code_at(5, 7), "S")
  assert_eq(reference_road_presentation_code_at(6, 7), "A")
  assert_true(reference_line17_snapshot_ready())
  assert_eq(reference_line17_path_count(), 3)
  assert_eq(reference_line17_station_count(), 2)
  let path = metro_line17_path()
  assert_eq(path[0], (203.0, 57.0))
  let stations = metro_line17_stations()
  assert_eq(stations.length(), 2)
  assert_eq(stations[0].name, "未来科学城北站")
  assert_eq(stations[0].exits[0].label, "A")
  let center : TownCanvasRoadCell = {
    node_id: ecosystem_contract_id("road-node/native-center"),
    x: 4,
    y: 7,
    mask: 10,
    road_class: @energy_valley_contract.Arterial,
    bridge: false,
    custom: false,
  }
  let west : TownCanvasRoadCell = {
    node_id: ecosystem_contract_id("road-node/native-west"),
    x: 3,
    y: 7,
    mask: 2,
    road_class: @energy_valley_contract.Local,
    bridge: false,
    custom: false,
  }
  let east : TownCanvasRoadCell = {
    node_id: ecosystem_contract_id("road-node/native-east"),
    x: 5,
    y: 7,
    mask: 8,
    road_class: @energy_valley_contract.Collector,
    bridge: false,
    custom: false,
  }
  let roads : Map[String, TownCanvasRoadCell] = Map([])
  roads[town_canvas_road_key(center.x, center.y)] = center
  roads[town_canvas_road_key(west.x, west.y)] = west
  roads[town_canvas_road_key(east.x, east.y)] = east
  // The far overview hides both secondary and local stubs. District zoom
  // restores the curated secondary; UserDelta restores its local connection
  // independently at every zoom.
  assert_eq(golden_native_road_visible_mask(roads, center, true, 0.20), 0)
  assert_eq(golden_native_road_visible_mask(roads, center, true, 0.34), 2)
  roads[town_canvas_road_key(west.x, west.y)] = { ..west, custom: true, }
  assert_eq(golden_native_road_visible_mask(roads, center, true, 0.20), 8)
  assert_eq(golden_native_road_visible_mask(roads, center, true, 0.34), 10)
  native_schematic_test_invalidate_presentation_rows()
  assert_false(reference_road_presentation_snapshot_ready())
  // Road-rank failure does not discard independently valid Line 17 geometry.
  assert_true(reference_line17_snapshot_ready())
  native_schematic_test_restore_asset()
}
