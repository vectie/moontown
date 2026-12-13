///|
fn energy_valley_block_test_install_reference_assets() -> Unit {
  ignore(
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
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("__wenyuReferenceLabels"),
          @bridge.value("__wenyuReferenceRoadGraph"),
          @bridge.value("__wenyuReferenceBuildings"),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownBlockLayoutReferenceDescriptors",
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
          for item_514 in @bridge.entries(v_roots) {
            let v_root : @bridge.V = item_514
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
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.add(@bridge.value("Wenyu test asset not found: "), v_name),
            ]),
          )
        })
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceLabels",
          @bridge.invoke(v_read, [@bridge.value("wenyu_reference_labels.json")]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceRoadGraph",
          @bridge.invoke(v_read, [@bridge.value("wenyu_reference_roads.json")]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceBuildings",
          @bridge.invoke(v_read, [
            @bridge.value("wenyu_reference_buildings.json"),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn energy_valley_block_test_restore_reference_assets() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_saved : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownBlockLayoutReferenceDescriptors",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_saved))) {
          return @bridge.missing
        }
        for item_102 in @bridge.entries(v_saved) {
          let group_113 : @bridge.V = item_102
          let v_name : @bridge.V = @bridge.get(group_113, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_113, "1")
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
          "__moontownBlockLayoutReferenceDescriptors",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn energy_valley_block_test_clear_compiler_caches() -> Unit {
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
fn energy_valley_block_test_tiles(
  seed : Int32,
) -> Array[Array[ExactEnergyValleyTile]] {
  let tiles : Array[Array[ExactEnergyValleyTile]] = []
  for y in 0..<exact_energy_valley_rows() {
    let row : Array[ExactEnergyValleyTile] = []
    for x in 0..<exact_energy_valley_cols() {
      row.push(exact_energy_valley_tile(seed, x, y))
    }
    tiles.push(row)
  }
  energy_valley_compile_reference_road_network(tiles, seed)
  tiles
}

///|
fn energy_valley_block_test_layout(seed : Int32) -> EnergyValleyRoadBlockLayout {
  let tiles = energy_valley_block_test_tiles(seed)
  energy_valley_road_block_layout(
    seed,
    energy_valley_authoritative_road_network_from_tiles(tiles),
  )
}

///|
test "Wenyu buildings occupy one dry road block with shared spacing" {
  energy_valley_block_test_install_reference_assets()
  energy_valley_block_test_clear_compiler_caches()
  let seed = default_energy_valley_seed
  let layout = energy_valley_block_test_layout(seed)
  assert_eq(layout.blocks.length(), 75)
  let mut block_cell_count = 0
  for block in layout.blocks {
    block_cell_count += block.cells.length()
  }
  assert_eq(block_cell_count, 21078)
  assert_true(layout.regions.length() >= layout.blocks.length())

  let baseline_tiles = energy_valley_block_test_tiles(seed)
  let world = exact_energy_valley_generate_default()
  let ambient_blocks : Map[Int32, Bool] = Map([])
  let placed_footprints : Array[EnergyValleyFootprint] = []
  let mut ambient_count = 0
  for y in 0..<world.rows {
    for x in 0..<world.cols {
      match world.structure_footprint_at(x, y) {
        None => ()
        Some((_, _, width, depth)) => {
          ambient_count += 1
          let identity = match
            energy_valley_road_block_layout_for_footprint(
              layout, x, y, width, depth,
            ) {
            Some(value) => value
            None => fail("ambient footprint crossed a road block or dry region")
          }
          assert_false(ambient_blocks.contains(identity.0))
          ambient_blocks[identity.0] = true
          placed_footprints.push({ x, y, width, height: depth, })
          let building_id = world.tiles[y][x].building_id
          assert_true(
            building_id.unwrap_or("").has_prefix("ambient-wenyu-\{identity.0}-"),
          )
          for yy in y..<(y + depth) {
            for xx in x..<(x + width) {
              let tile = world.tiles[yy][xx]
              assert_eq(tile.building_id, building_id)
              assert_true(tile.terrain != "road")
              assert_true(tile.terrain != "bridge")
              assert_true(tile.terrain != "water")
              assert_true(tile.base_terrain != "wetland")
            }
          }
        }
      }
    }
  }
  assert_true(ambient_count >= 20)
  assert_true(ambient_count <= 41)
  assert_eq(ambient_count, ambient_blocks.length())

  for building in world.buildings {
    assert_true(
      energy_valley_road_block_layout_for_footprint(
        layout,
        building.x,
        building.y,
        building.width,
        building.depth,
      )
      is Some(_),
    )
    let mut buildable = 0
    for y in building.y..<(building.y + building.depth) {
      for x in building.x..<(building.x + building.width) {
        assert_eq(
          world.tiles[y][x].base_terrain,
          baseline_tiles[y][x].base_terrain,
        )
        if energy_valley_parcel_buildable_kind(world.tiles[y][x].base_terrain) {
          buildable += 1
        }
      }
    }
    assert_true(buildable * 2 >= building.width * building.depth)
    placed_footprints.push({
      x: building.x,
      y: building.y,
      width: building.width,
      height: building.depth,
    })
  }
  for left in 0..<placed_footprints.length() {
    for right in (left + 1)..<placed_footprints.length() {
      assert_false(
        energy_valley_footprints_overlap(
          placed_footprints[left],
          placed_footprints[right],
        ),
      )
    }
  }
  let snapshot = ecosystem_world_snapshot(world, [], [], [])
  let compiled = ecosystem_contract_world_from_snapshot(snapshot, seed)
  let contract_issues = @energy_valley_contract.validate_world(compiled)
  assert_eq(ecosystem_contract_issue_summary(contract_issues), "")
  let mut compiled_buildings = 0
  let unassigned_buildings : Array[String] = []
  for place in compiled.places {
    if place.building is Some(_) {
      compiled_buildings += 1
      if place.parcel_id is None {
        unassigned_buildings.push(place.id.to_string())
      }
    }
  }
  assert_true(unassigned_buildings.is_empty())
  assert_true(compiled_buildings >= ambient_count + world.buildings.length())
  energy_valley_block_test_restore_reference_assets()
  energy_valley_block_test_clear_compiler_caches()
}
