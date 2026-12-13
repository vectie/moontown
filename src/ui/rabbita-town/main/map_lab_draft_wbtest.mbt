///|
fn map_lab_batch_fixture() -> Model {
  {
    ..init_model(),
    map_lab_open: true,
    energy_tool: RoadTool,
    quest_done: town_quest_chain().map(quest => quest.id),
  }
}

///|
test "map editor keeps successive edits local and applies the selected history in one write" {
  town_life_transport_test_install_delayed_lock("ok")
  defer town_life_transport_test_remove_delayed_lock()
  let model = map_lab_batch_fixture()
  let seed = active_energy_valley_seed()
  let road = world_mutation_benchmark_road_point(
    ecosystem_contract_world_for_model(model, seed),
  ).unwrap()
  let rows = town_life_transport_test_delayed_lock_row_count()
  let first = map_lab_stage_edit(model, road.x, road.y)
  let park = world_mutation_benchmark_park_point(
    ecosystem_contract_world_for_model(map_lab_visible_model(first), seed),
  ).unwrap()
  let staged = map_lab_stage_edit(
    { ..first, energy_tool: ParkTool, },
    park.x,
    park.y,
  )
  assert_eq(staged.map_lab_draft.unwrap().cursor, 2)
  assert_eq(map_lab_world_basis(staged, seed), map_lab_world_basis(model, seed))
  assert_eq(town_life_transport_test_delayed_lock_row_count(), rows)
  assert_true(
    golden_valley_canonical_road_active(
      map_lab_visible_model(staged),
      road.x,
      road.y,
    ),
  )
  assert_true(
    golden_valley_canonical_park_active(
      map_lab_visible_model(staged),
      park.x,
      park.y,
    ),
  )
  let undone = map_lab_adjust_history(staged, -1)
  assert_false(
    golden_valley_canonical_park_active(
      map_lab_visible_model(undone),
      park.x,
      park.y,
    ),
  )
  assert_true(
    golden_valley_canonical_park_active(
      map_lab_visible_model(map_lab_adjust_history(undone, 1)),
      park.x,
      park.y,
    ),
  )
  let branched = map_lab_stage_edit(
    { ..undone, energy_tool: ParkTool, },
    park.x,
    park.y,
  )
  assert_eq(branched.map_lab_draft.unwrap().revisions.length(), 2)
  assert_eq(
    map_lab_world_basis(map_lab_apply_edit(branched), seed),
    map_lab_world_basis(model, seed),
  )
  let closed = map_lab_set_open(branched, false)
  assert_eq(closed.map_lab_draft.unwrap().cursor, 2)
  let applied = map_lab_apply_edit({ ..branched, map_lab_review: true, })
  assert_true(applied.map_lab_draft is None)
  assert_eq(town_life_transport_test_delayed_lock_row_count(), rows + 1)
  assert_true(golden_valley_canonical_road_active(applied, road.x, road.y))
  assert_true(golden_valley_canonical_park_active(applied, park.x, park.y))
}

///|
test "map editor keeps a stale draft in review without overwriting a newer layout" {
  let model = map_lab_batch_fixture()
  let seed = active_energy_valley_seed()
  let point = world_mutation_benchmark_road_point(
    ecosystem_contract_world_for_model(model, seed),
  ).unwrap()
  let staged = map_lab_stage_edit(model, point.x, point.y)
  let newer = golden_valley_place_road_model(staged, point.x, point.y)
  let reviewed = map_lab_apply_edit({ ..newer, map_lab_review: true, })
  assert_eq(reviewed.map_lab_draft.unwrap().cursor, 1)
  assert_true(reviewed.map_lab_feedback.contains("已变化"))
  assert_eq(
    map_lab_world_basis(reviewed, seed),
    map_lab_world_basis(newer, seed),
  )
}

///|
test "map editor retains all changes when browser storage declines the save" {
  town_life_transport_test_install_delayed_lock("quota")
  defer town_life_transport_test_remove_delayed_lock()
  let model = map_lab_batch_fixture()
  let road = world_mutation_benchmark_road_point(
    ecosystem_contract_world_for_model(model, active_energy_valley_seed()),
  ).unwrap()
  let staged = map_lab_stage_edit(model, road.x, road.y)
  let failed = map_lab_apply_edit({ ..staged, map_lab_review: true, })
  assert_eq(failed.map_lab_draft.unwrap().cursor, 1)
  assert_eq(failed.map_lab_feedback, "浏览器保存失败，可重试")
  assert_false(golden_valley_canonical_road_active(failed, road.x, road.y))
}

///|
test "map editor rejects invalid construction without adding a history entry" {
  let model = { ..map_lab_batch_fixture(), energy_tool: WorkshopTool, }
  let staged = map_lab_stage_edit(model, -12, -16)
  assert_true(staged.map_lab_draft is None)
  assert_eq(staged.map_lab_feedback, "这里不在能源谷范围内")
  let building = golden_valley_custom_building(WorkshopTool, -12, -16, 1).unwrap()
  assert_eq(
    staged.map_lab_blocked.unwrap(),
    golden_valley_contract_building_footprint(building),
  )
}

///|
fn map_lab_move_test_world(
  base : @energy_valley_contract.CompiledTownWorld,
) -> @energy_valley_contract.CompiledTownWorld {
  let provenance = energy_valley_world_delta_provenance()
  let nodes : Array[@energy_valley_contract.RoadNode] = []
  let segments : Array[@energy_valley_contract.RoadSegment] = []
  for x in 0..<42 {
    let point = @energy_valley_contract.world_point(x.to_double() + 0.5, 8.5)
    let node = @energy_valley_contract.road_node(
      ecosystem_contract_scoped_id("road-node", x.to_string()),
      @energy_valley_contract.grid_position(x, 8),
      point,
      provenance,
    )
    if x > 0 {
      let previous = nodes[x - 1]
      segments.push(
        @energy_valley_contract.road_segment(
          ecosystem_contract_scoped_id("road-segment", x.to_string()),
          previous.id,
          node.id,
          [previous.position, point],
          Local,
          4.0,
          [ServiceVehicle],
          provenance,
        ),
      )
    }
    nodes.push(node)
  }
  let boundary = energy_valley_world_delta_polygon(0, 0, 42, 25)
  let lot = energy_valley_world_delta_polygon(0, 9, 42, 16)
  let block = ecosystem_contract_scoped_id("land-block", "move-fixture")
  {
    ..base,
    blueprint_digest: "map-lab-group-move-fixture",
    terrain_regions: [
      @energy_valley_contract.terrain_region(
        ecosystem_contract_scoped_id("terrain-region", "move-fixture"),
        Meadow,
        boundary,
        true,
        provenance,
      ),
    ],
    road_network: @energy_valley_contract.road_network(nodes, segments, [
      nodes[0].id,
    ]),
    places: [],
    land_blocks: [
      @energy_valley_contract.land_block(
        block,
        lot,
        Research,
        [],
        [],
        Free,
        provenance,
      ),
    ],
    parcels: [
      @energy_valley_contract.parcel(
        ecosystem_contract_scoped_id("parcel", "move-fixture"),
        block,
        lot,
        Research,
        [],
        [],
        Free,
        provenance,
      ),
    ],
  }
}

///|
test "map editor moves two selected buildings together and keeps their original identities" {
  let model = map_lab_batch_fixture()
  let seed = active_energy_valley_seed()
  let previous = energy_valley_base_contract_world_for_seed(seed)
  energy_valley_base_contract_world_cache[seed] = map_lab_move_test_world(
    previous,
  )
  defer energy_valley_base_contract_world_cache.set(seed, previous)
  let site_a = golden_valley_custom_building(WorkshopTool, 6, 9, 1).unwrap()
  let site_b = golden_valley_custom_building(WorkshopTool, 21, 9, 2).unwrap()
  let dx = 3
  let dy = 0
  let initial = { ..model, map_lab_evaluating: true, }
  let (first, a) = town_life_world_add_building(initial, site_a, 0)
  let (second, b) = town_life_world_add_building(first, site_b, 0)
  let baseline = {
    ..second,
    map_lab_evaluating: false,
    map_lab_multi: true,
    map_lab_moving: true,
    energy_tool: InspectTool,
  }
  let selected = map_lab_toggle_site(
    map_lab_toggle_site(baseline, a.x, a.y),
    b.x,
    b.y,
  )
  assert_eq(selected.map_lab_selected_buildings, [
    a.authored_id.unwrap(),
    b.authored_id.unwrap(),
  ])
  let invalid = map_lab_stage_move(selected, -100, -100)
  assert_true(invalid.map_lab_draft is None)
  assert_true(invalid.map_lab_blocked is Some(_))
  let moved = map_lab_stage_move(selected, a.x + dx, a.y + dy)
  assert_eq(moved.map_lab_feedback, "")
  assert_eq(moved.map_lab_draft.unwrap().cursor, 1)
  let sites = map_lab_selected_sites(moved)
  assert_eq(sites.map(site => site.authored_id), [a.authored_id, b.authored_id])
  assert_eq(sites.map(site => (site.x, site.y)), [
    (a.x + dx, a.y + dy),
    (b.x + dx, b.y + dy),
  ])
  assert_eq(
    map_lab_world_basis(moved, seed),
    map_lab_world_basis(baseline, seed),
  )
  assert_eq(
    energy_valley_model_budget(map_lab_visible_model(moved)),
    energy_valley_model_budget(baseline),
  )
}
