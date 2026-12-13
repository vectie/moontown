///|
fn authoritative_transport_test_begin_without_transport() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("__moontownEnergyValleyTransport"),
          @bridge.value("__wenyuReferenceLabels"),
          @bridge.value("__wenyuReferenceRoadGraph"),
          @bridge.value("__wenyuReferenceBuildings"),
          @bridge.value("__wenyuReferenceBuildingComponentRows"),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownAuthoritativeTransportTestDescriptors",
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
fn authoritative_transport_test_install_reference() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fs : @bridge.V = @bridge.invoke(
        @bridge.loader(
          @bridge.text(@bridge.call(@bridge.global("process"), "cwd", [])) +
          "/package.json",
        ),
        [@bridge.value("node:fs")],
      )
      let v_path : @bridge.V = @bridge.invoke(
        @bridge.loader(
          @bridge.text(@bridge.call(@bridge.global("process"), "cwd", [])) +
          "/package.json",
        ),
        [@bridge.value("node:path")],
      )
      let v_roots : @bridge.V = @bridge.list([
        @bridge.call(v_path, "resolve", [
          @bridge.call(@bridge.global("process"), "cwd", []),
          @bridge.value("../assets/tilemap"),
        ]),
        @bridge.call(v_path, "resolve", [
          @bridge.call(@bridge.global("process"), "cwd", []),
          @bridge.value("src/ui/assets/tilemap"),
        ]),
      ])
      let v_read : @bridge.V = @bridge.value((v_name : @bridge.V) => {
        for item_242 in @bridge.entries(v_roots) {
          let v_root : @bridge.V = item_242
          let v_candidate : @bridge.V = @bridge.call(v_path, "join", [
            v_root, v_name,
          ])
          if @bridge.truth(@bridge.call(v_fs, "existsSync", [v_candidate])) {
            return @bridge.call(@bridge.global("JSON"), "parse", [
              @bridge.call(v_fs, "readFileSync", [
                v_candidate,
                @bridge.value("utf8"),
              ]),
            ])
          }
        }
        return @bridge.null_value
      })
      let v_labels : @bridge.V = @bridge.invoke(v_read, [
        @bridge.value("wenyu_reference_labels.json"),
      ])
      let v_roads : @bridge.V = @bridge.invoke(v_read, [
        @bridge.value("wenyu_reference_roads.json"),
      ])
      let v_buildings : @bridge.V = @bridge.invoke(v_read, [
        @bridge.value("wenyu_reference_buildings.json"),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_labels)), () => {
              @bridge.value(!@bridge.truth(v_roads))
            }),
            () => @bridge.value(!@bridge.truth(v_buildings)),
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuReferenceLabels",
        v_labels,
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuReferenceRoadGraph",
        v_roads,
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuReferenceBuildings",
        v_buildings,
      )
      |> ignore
      let v_code_for_kind : @bridge.V = @bridge.object([
        ("lowrise", @bridge.value("l")),
        ("row", @bridge.value("r")),
        ("block", @bridge.value("b")),
        ("tower", @bridge.value("t")),
        ("courtyard", @bridge.value("q")),
        ("campus", @bridge.value("c")),
        ("civic", @bridge.value("v")),
        ("industrial", @bridge.value("i")),
      ])
      let v_component_rows : @bridge.V = @bridge.call(
        @bridge.global("Array"),
        "from",
        [
          @bridge.object([
            (
              "length",
              @bridge.get(@bridge.get(v_buildings, "tileGrid"), "height"),
            ),
          ]),
          @bridge.value(() => {
            @bridge.call(
              @bridge.invoke(@bridge.global("Array"), [
                @bridge.get(@bridge.get(v_buildings, "tileGrid"), "width"),
              ]),
              "fill",
              [@bridge.null_value],
            )
          }),
        ],
      )
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_1102 = true
        while true {
          if first_1102 {
            first_1102 = false
          } else {
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_index,
                  @bridge.get(@bridge.get(v_buildings, "components"), "length"),
                  "<",
                ),
              ),
            ) {
            break
          }
          let v_bbox : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_component : @bridge.V = @bridge.get(
            @bridge.get(v_buildings, "components"),
            @bridge.text(v_index),
          )
          let v_code : @bridge.V = @bridge.get(
            v_code_for_kind,
            @bridge.text(@bridge.get(v_component, "type")),
          )
          v_bbox.val = @bridge.get(v_component, "bbox")
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_code)), () => {
                @bridge.value(!@bridge.truth(v_bbox.val))
              }),
            ) {
            continue
          }
          let mut v_y : @bridge.V = @bridge.get(v_bbox.val, "minY")
          let mut first_1341 = true
          while true {
            if first_1341 {
              first_1341 = false
            } else {
              ({
                v_y = @bridge.add(v_y, @bridge.value(1))
                v_y
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_y, @bridge.get(v_bbox.val, "maxY"), "<="),
                ),
              ) {
              break
            }
            let mut v_x : @bridge.V = @bridge.get(v_bbox.val, "minX")
            let mut first_1397 = true
            while true {
              if first_1397 {
                first_1397 = false
              } else {
                ({
                  v_x = @bridge.add(v_x, @bridge.value(1))
                  v_x
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_x, @bridge.get(v_bbox.val, "maxX"), "<="),
                  ),
                ) {
                break
              }
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_buildings, "labelRows"),
                            @bridge.text(v_y),
                          ),
                          @bridge.text(v_x),
                        ),
                        v_code,
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.get(v_component_rows, @bridge.text(v_y)),
                            @bridge.text(v_x),
                          ),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.put(
                  @bridge.get(v_component_rows, @bridge.text(v_y)),
                  @bridge.text(v_x),
                  @bridge.object([
                    ("index", v_index),
                    ("anchorX", @bridge.get(v_bbox.val, "minX")),
                    ("anchorY", @bridge.get(v_bbox.val, "minY")),
                  ]),
                )
                |> ignore
              }
            }
          }
        }
      }
      @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuReferenceBuildingComponentRows",
        v_component_rows,
      )
      |> ignore
      return @bridge.value(true)
    }),
    [],
  ).cast()
}

///|
fn authoritative_transport_test_install() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fs : @bridge.V = @bridge.invoke(
        @bridge.loader(
          @bridge.text(@bridge.call(@bridge.global("process"), "cwd", [])) +
          "/package.json",
        ),
        [@bridge.value("node:fs")],
      )
      let v_path : @bridge.V = @bridge.invoke(
        @bridge.loader(
          @bridge.text(@bridge.call(@bridge.global("process"), "cwd", [])) +
          "/package.json",
        ),
        [@bridge.value("node:path")],
      )
      let v_roots : @bridge.V = @bridge.list([
        @bridge.call(v_path, "resolve", [
          @bridge.call(@bridge.global("process"), "cwd", []),
          @bridge.value("../assets/tilemap"),
        ]),
        @bridge.call(v_path, "resolve", [
          @bridge.call(@bridge.global("process"), "cwd", []),
          @bridge.value("src/ui/assets/tilemap"),
        ]),
      ])
      for item_215 in @bridge.entries(v_roots) {
        let v_root : @bridge.V = item_215
        let v_candidate : @bridge.V = @bridge.call(v_path, "join", [
          v_root,
          @bridge.value("energy-valley-transport-v1.json"),
        ])
        if @bridge.truth(@bridge.call(v_fs, "existsSync", [v_candidate])) {
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyTransport",
            @bridge.call(@bridge.global("JSON"), "parse", [
              @bridge.call(v_fs, "readFileSync", [
                v_candidate,
                @bridge.value("utf8"),
              ]),
            ]),
          )
          |> ignore
          return @bridge.value(true)
        }
      }
      return @bridge.value(false)
    }),
    [],
  ).cast()
}

///|
fn authoritative_transport_test_restore() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_descriptors : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownAuthoritativeTransportTestDescriptors",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_descriptors))) {
          return @bridge.missing
        }
        for item_124 in @bridge.entries(v_descriptors) {
          let group_135 : @bridge.V = item_124
          let v_name : @bridge.V = @bridge.get(group_135, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_135, "1")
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
          "__moontownAuthoritativeTransportTestDescriptors",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn authoritative_transport_test_clear_caches() -> Unit {
  golden_valley_world_cache.clear()
  energy_valley_base_contract_world_cache.clear()
  town_life_world_base_road_cells_cache.clear()
  ecosystem_world_snapshot_cache.clear()
  ecosystem_contract_world_cache.clear()
  ecosystem_contract_world_validation_failed_cache.clear()
  ecosystem_contract_world_validation_summary_cache.clear()
  ecosystem_contract_world_validation_issues_cache.clear()
  ecosystem_contract_snapshot_validation_failed_cache.clear()
  ecosystem_contract_snapshot_validation_summary_cache.clear()
  ecosystem_contract_terrain_kind_lookup_cache.clear()
  ecosystem_contract_terrain_walkable_lookup_cache.clear()
}

///|
fn authoritative_transport_test_same_world(
  left : ExactEnergyValleyWorld,
  right : ExactEnergyValleyWorld,
) -> Bool {
  if left.seed != right.seed ||
    left.cols != right.cols ||
    left.rows != right.rows ||
    left.buildings.length() != right.buildings.length() {
    return false
  }
  for y in 0..<left.rows {
    for x in 0..<left.cols {
      let a = left.tiles[y][x]
      let b = right.tiles[y][x]
      if a.terrain != b.terrain ||
        a.base_terrain != b.base_terrain ||
        a.generated_terrain != b.generated_terrain ||
        a.district != b.district ||
        a.variation != b.variation ||
        a.building_id != b.building_id ||
        a.river_flow != b.river_flow ||
        a.road_mask != b.road_mask ||
        a.structure != b.structure ||
        a.structure_floors != b.structure_floors ||
        a.structure_width != b.structure_width ||
        a.structure_depth != b.structure_depth {
        return false
      }
    }
  }
  for index, a in left.buildings {
    let b = right.buildings[index]
    if a.id != b.id ||
      a.archetype != b.archetype ||
      a.module_key != b.module_key ||
      a.name != b.name ||
      a.glyph != b.glyph ||
      a.style != b.style ||
      a.x != b.x ||
      a.y != b.y ||
      a.width != b.width ||
      a.depth != b.depth ||
      a.entrance_x != b.entrance_x ||
      a.entrance_y != b.entrance_y ||
      a.floors != b.floors ||
      a.vitality != b.vitality {
      return false
    }
  }
  left.landmarks.civic_core_x == right.landmarks.civic_core_x &&
  left.landmarks.civic_core_y == right.landmarks.civic_core_y &&
  left.landmarks.river_crossing_y == right.landmarks.river_crossing_y &&
  left.landmarks.feeder_head_x == right.landmarks.feeder_head_x &&
  left.landmarks.bridge_columns == right.landmarks.bridge_columns &&
  left.landmarks.south_arterial_y == right.landmarks.south_arterial_y
}

///|
test "transport changes presentation and Line 17 without replacing MoonTown" {
  authoritative_transport_test_begin_without_transport()
  assert_true(authoritative_transport_test_install_reference())
  authoritative_transport_test_clear_caches()
  let seed = 20260727
  let fallback = exact_energy_valley_generate_int(seed)
  let fallback_metro = metro_line17_path()
  // The reference road graph is deliberately installed above, so the
  // transport-free baseline is the authored reference Line 17 geometry, not
  // the last-resort hard-coded polyline used when no reference data exists.
  assert_eq(fallback_metro[0], (125.0, 52.0))
  assert_false(authoritative_energy_valley_transport_ready())

  assert_true(authoritative_transport_test_install())
  assert_true(authoritative_energy_valley_transport_ready())
  assert_eq(
    authoritative_energy_valley_transport_digest(),
    "sha256:1c027120c077f569c183f6b1392a5839e20e9b36c080b95629ef86c3f548591e",
  )
  assert_eq(authoritative_energy_valley_transport_record_count(false), 280)
  assert_eq(authoritative_energy_valley_transport_record_count(true), 58)

  let transported = exact_energy_valley_generate_int(seed)
  assert_true(authoritative_transport_test_same_world(fallback, transported))

  let path = metro_line17_path()
  assert_eq(path.length(), 14)
  assert_eq(path[0], (124.829, 51.932))
  assert_eq(path[path.length() - 1], (113.857, 143.0))
  let stations = metro_line17_stations()
  assert_eq(stations.length(), 2)
  assert_eq(
    (stations[0].name, stations[0].x, stations[0].y),
    ("未来科学城北站", 125.0, 52.0),
  )
  assert_eq(
    (stations[1].name, stations[1].x, stations[1].y),
    ("未来科学城站", 126.5, 88.0),
  )
  assert_eq(metro_line17_station_exit_count(), 7)

  authoritative_transport_test_clear_caches()
  let snapshot = ecosystem_contract_town_snapshot(init_model(), seed)
  assert_false(
    snapshot.world.places.any(place => place.id.to_string().has_prefix("osm-")),
  )
  assert_false(
    @energy_valley_contract.has_errors(
      @energy_valley_contract.validate_world(snapshot.world),
    ),
  )
  let mut all_exact_entrances_visible = true
  let expected_exit_positions : Map[String, String] = Map([
    ("未来科学城北站 B 口", "125787:50546"),
    ("未来科学城北站 C 口", "124878:54470"),
    ("未来科学城北站 D 口", "122562:53739"),
    ("未来科学城站 A 口", "126097:87324"),
    ("未来科学城站 B 口", "128060:87197"),
    ("未来科学城站 C 口", "127371:88626"),
    ("未来科学城站 D 口", "126488:91946"),
  ])
  let distinct_exit_positions : Map[String, Bool] = Map([])
  let mut exact_exit_count = 0
  for installation in snapshot.world.installations {
    if installation.kind is @energy_valley_contract.TransitEntrance {
      match town_snapshot_installation_position(installation) {
        Some(point) => {
          let position_key = "\{(point.x * 1000.0).round().to_int()}:\{(point.y * 1000.0).round().to_int()}"
          assert_eq(
            expected_exit_positions.get(installation.label),
            Some(position_key),
          )
          distinct_exit_positions[position_key] = true
          exact_exit_count += 1
          let visible = town_snapshot_transit_entrance_visible(snapshot, point)
          all_exact_entrances_visible = all_exact_entrances_visible && visible
        }
        None => ()
      }
    }
  }
  assert_eq(exact_exit_count, 7)
  assert_eq(distinct_exit_positions.length(), 7)
  assert_true(all_exact_entrances_visible)
  let mut occupied_reference_cell = None
  for y in 0..<golden_valley_rows() {
    for x in 0..<golden_valley_cols() {
      if wenyu_reference_building_kind_from_code(
          reference_building_code_at(x, y),
        )
        is Some(_) {
        occupied_reference_cell = Some(
          @energy_valley_contract.world_point(
            x.to_double() + 0.5,
            y.to_double() + 0.5,
          ),
        )
        break
      }
    }
    if occupied_reference_cell is Some(_) {
      break
    }
  }
  guard occupied_reference_cell is Some(occupied_point) else {
    fail("expected an occupied authored reference cell")
  }
  assert_false(town_snapshot_transit_entrance_visible(snapshot, occupied_point))

  let mut hidden_fixed_road_furniture = false
  let mut visible_woodland_tree = false
  for installation in snapshot.world.installations {
    if town_snapshot_installation_tag(installation, "road-mask:") is Some(_) &&
      (
        installation.kind is @energy_valley_contract.Tree ||
        installation.kind is @energy_valley_contract.Light
      ) &&
      !(installation.provenance.kind is @energy_valley_contract.UserDelta) {
      assert_false(
        town_snapshot_installation_visible_with_transport(installation, true),
      )
      assert_true(
        town_snapshot_installation_visible_with_transport(installation, false),
      )
      hidden_fixed_road_furniture = true
    }
    if installation.kind is @energy_valley_contract.Tree &&
      town_snapshot_installation_tag(installation, "kind:") == Some("woodland") {
      assert_true(
        town_snapshot_installation_visible_with_transport(installation, true),
      )
      visible_woodland_tree = true
    }
  }
  assert_true(hidden_fixed_road_furniture)
  assert_true(visible_woodland_tree)
  let user_road_tree = @energy_valley_contract.installation(
    ecosystem_contract_scoped_id("installation", "user-road-tree-test"),
    "共建行道树",
    @energy_valley_contract.Tree,
    @energy_valley_contract.installation_point(
      @energy_valley_contract.world_point(12.5, 12.5),
    ),
    ecosystem_contract_provenance(true),
    tags=["road-mask:2", "side:1"],
  )
  assert_true(
    town_snapshot_installation_visible_with_transport(user_road_tree, true),
  )

  authoritative_transport_test_restore()
  authoritative_transport_test_clear_caches()
}
