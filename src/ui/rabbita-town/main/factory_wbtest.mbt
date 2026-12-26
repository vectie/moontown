///|
test "factory is physical, opens independently and returns to the same town" {
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let idle = { ..init_model(), street_living_room: true, }
  assert_true(street_factory.kind is Factory)
  assert_true(street_factory.building is None)
  assert_true(street_factory.traits.contains(PhysicalWork))
  assert_eq(street_factory.interaction_slots.length(), 6)
  let menu = disclosure_test_html(render_street_header(dispatch, idle))
  assert_true(menu.contains("工厂 01"))
  let (_, floor) = street_open_destination(dispatch, idle, "factory-01")
  assert_true(floor.factory_panel.open)
  assert_false(street_visit_allowed(floor))
  let empty = disclosure_test_html(render_energy_valley_page(dispatch, floor))
  assert_true(empty.contains("factory-run") && empty.contains("查看示例"))
  assert_false(empty.contains("energy-valley-canvas"))
  let (_, demo) = update(dispatch, FactoryEvent(ShowExample), floor)
  let active = disclosure_test_html(render_energy_valley_page(dispatch, demo))
  assert_true(active.contains("joint_limit"))
  assert_true(active.contains("manual-standard") && active.contains("3.25"))
  assert_true(
    active.contains("需求待核验") && active.contains("导出反馈"),
  )
  let (_, other) = update(dispatch, FactoryEvent(SelectCase(0)), demo)
  assert_eq(other.factory_panel.serial, 2)
  assert_eq(other.factory_panel.steps.length(), 7)
  let rework = disclosure_test_html(render_energy_valley_page(dispatch, other))
  assert_true(
    rework.contains("wrong_part") && rework.contains("返工后复测"),
  )
  let (_, first) = update(dispatch, FactoryEvent(Serial(1)), other)
  let (_, exceptional) = update(dispatch, FactoryEvent(NextException), first)
  assert_eq(exceptional.factory_panel.serial, 2)
  let (_, back) = update(dispatch, FactoryEvent(LeaveFloor), first)
  assert_false(back.factory_panel.open)
  assert_true(back.factory_panel.trial is None)
  assert_true(back.street_living_room)
}

///|
test "failed or stale imports never replace a verified review" {
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let panel = initial_factory_panel("factory-01")
  let previous = factory_import(panel, Ok(("good.json", @factory.example())))
  let bad = factory_import(previous, Ok(("bad.json", "{}")))
  assert_eq(bad.source, "good.json")
  assert_true(!bad.issue.is_empty() && bad.trial is Some(_))
  let started = {
    ..init_model(),
    factory_panel: { ..previous, loading: true, generation: 9, },
  }
  let (_, old) = update(
    dispatch,
    FactoryEvent(ReadRun(8, Err("旧回调"))),
    started,
  )
  assert_true(old.factory_panel.loading && old.factory_panel.issue.is_empty())
  let (_, newer) = update(
    dispatch,
    FactoryEvent(ReadRun(9, Err("无法读取"))),
    started,
  )
  assert_false(newer.factory_panel.loading)
  assert_eq(newer.factory_panel.issue, "无法读取")
}

///|
test "archive filters study paths without reading unrelated files" {
  let digest = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
  assert_true(factory_run_name("moonlink/study/fixture/run.json"))
  assert_true(factory_run_name("runs/" + digest + ".json"))
  assert_true(factory_run_name("factory/runs/" + digest + ".json"))
  assert_false(factory_run_name("factory/outbox/" + digest + ".json"))
  assert_false(factory_run_name("runs/schedule.json"))
  assert_false(factory_run_name("moonlink/study/feedback.json"))
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let file : FactoryFile = {
    name: "study/one/run.json",
    file: @bridge.missing,
  }
  let panel = {
    ..initial_factory_panel("factory-01"),
    files: [file, { ..file, name: "study/two/run.json", }],
    filename: file.name,
  }
  let body = disclosure_test_html(render_factory_panel(dispatch, panel))
  assert_true(
    body.contains("切换批次") &&
    body.contains("study/two/run.json") &&
    body.contains("webkitdirectory"),
  )
}
