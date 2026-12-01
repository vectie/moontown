///|
fn map_lab_road_draft_fixture() -> (Model, SavedWorldDeltaGridPoint) {
  let model = {
    ..init_model(),
    map_lab_open: true,
    energy_tool: RoadTool,
    quest_done: town_quest_chain().map(quest => quest.id),
  }
  let world = ecosystem_contract_world_for_model(
    model,
    active_energy_valley_seed(),
  )
  (model, world_mutation_benchmark_road_point(world).unwrap())
}

///|
test "map editor validates a road without saving or spending before Apply" {
  town_life_transport_test_install_delayed_lock("ok")
  defer town_life_transport_test_remove_delayed_lock()
  let (model, point) = map_lab_road_draft_fixture()
  let seed = active_energy_valley_seed()
  let rows = town_life_transport_test_delayed_lock_row_count()
  let staged = map_lab_stage_edit(model, point.x, point.y)
  let draft = staged.map_lab_draft.unwrap()
  assert_eq(draft.error, "")
  assert_true(draft.budget_delta == -30 || draft.budget_delta == -120)
  assert_eq(map_lab_world_basis(staged, seed), map_lab_world_basis(model, seed))
  assert_eq(town_life_transport_test_delayed_lock_row_count(), rows)
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let (_, cancelled) = update(dispatch, DiscardMapLabDraft, staged)
  assert_true(cancelled.map_lab_open && cancelled.map_lab_draft is None)
  assert_eq(
    map_lab_world_basis(cancelled, seed),
    map_lab_world_basis(model, seed),
  )

  let (_, applied) = update(dispatch, ApplyMapLabDraft, staged)
  assert_true(applied.map_lab_open && applied.map_lab_draft is None)
  assert_true(golden_valley_canonical_road_active(applied, point.x, point.y))
  assert_eq(
    energy_valley_model_budget(applied),
    energy_valley_model_budget(model) + draft.budget_delta,
  )
  let (_, repeated) = update(dispatch, ApplyMapLabDraft, applied)
  assert_eq(
    map_lab_world_basis(repeated, seed),
    map_lab_world_basis(applied, seed),
  )
}

///|
test "map editor refreshes a stale draft before a competing change can be applied" {
  let (model, point) = map_lab_road_draft_fixture()
  let staged = map_lab_stage_edit(model, point.x, point.y)
  assert_eq(staged.map_lab_draft.unwrap().error, "")
  let newer = golden_valley_place_road_model(staged, point.x, point.y)
  let reviewed = map_lab_apply_edit(newer)
  assert_eq(reviewed.map_lab_draft.unwrap().error, "已是道路")
  assert_eq(
    reviewed.map_lab_feedback,
    "地图已有变化，请重新检查预览",
  )
  let seed = active_energy_valley_seed()
  assert_eq(
    map_lab_world_basis(reviewed, seed),
    map_lab_world_basis(newer, seed),
  )
}

///|
test "map editor retains the draft after browser storage declines it" {
  town_life_transport_test_install_delayed_lock("quota")
  defer town_life_transport_test_remove_delayed_lock()
  let (model, point) = map_lab_road_draft_fixture()
  let staged = map_lab_stage_edit(model, point.x, point.y)
  let failed = map_lab_apply_edit(staged)
  assert_true(failed.map_lab_draft is Some(_))
  assert_eq(failed.map_lab_feedback, "浏览器保存失败，可重试")
  assert_false(golden_valley_canonical_road_active(failed, point.x, point.y))
}

///|
test "map editor clips invalid placement through the existing footprint checks" {
  let model = { ..init_model(), map_lab_open: true, energy_tool: WorkshopTool, }
  let staged = map_lab_stage_edit(model, -12, -16)
  let draft = staged.map_lab_draft.unwrap()
  assert_eq(draft.error, "这里不在能源谷范围内")
  assert_eq(draft.budget_delta, 0)
  let building = golden_valley_custom_building(WorkshopTool, -12, -16, 1).unwrap()
  assert_eq(
    draft.footprint,
    golden_valley_contract_building_footprint(building),
  )
  assert_true(map_lab_set_open(staged, false).map_lab_draft is None)
}

///|
test "map editor shows the exact accepted building footprint without creating its record" {
  let model = { ..init_model(), map_lab_open: true, energy_tool: WorkshopTool, }
  let seed = active_energy_valley_seed()
  let world = ecosystem_contract_world_for_model(model, seed)
  let expected = world_mutation_benchmark_building(world).unwrap()
  let preview = map_lab_stage_edit(model, expected.x, expected.y)
  let draft = preview.map_lab_draft.unwrap()
  assert_eq(draft.error, "")
  assert_eq(draft.budget_delta, -golden_valley_tool_cost(WorkshopTool))
  assert_eq(
    draft.footprint,
    golden_valley_contract_building_footprint(expected),
  )
  assert_eq(
    map_lab_world_basis(preview, seed),
    map_lab_world_basis(model, seed),
  )
  assert_eq(preview.posts.length(), model.posts.length())
}
