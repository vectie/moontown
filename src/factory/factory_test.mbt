///|
test "feedback is a simulation and points to a real unit" {
  let verified = @factory.review(@factory.example())
  assert_eq(verified.factory, @factory.controller_line())
  assert_true(
    verified.feedback()
    is {
      "producer": "moontown",
      "measured": false,
      "released": false,
      "selected": "manual-standard",
      "focus": "t1-standard",
      "checks": [
        { "operation": "identify", "outcome": "rework", .. },
        { "reason": "joint_limit", .. },
        { "unit": 2, .. },
      ],
      ..
    },
  )
  assert_true(
    verified.feedback(focus="manual-standard")
    is { "focus": "manual-standard", "next": String(text), .. } &&
    text.contains("wrong_part"),
  )
  assert_true(
    (Some(verified.feedback(focus="missing")) catch { _ => None }) is None,
  )
}

///|
test "reject release, demand, mismatched counts, unsafe ids and impossible event sequences" {
  for
    (old, replacement) in [
      ("released\":false", "released\":true"),
      ("measured\":false", "measured\":true"),
      ("demand_verified\":false", "demand_verified\":true"),
      ("first_pass\":1", "first_pass\":2"),
      ("reworked\":1", "reworked\":0"),
      ("trial-01", "../trial-01"),
      ("unit\":1", "unit\":0"),
      ("operation\":\"pick", "operation\":\"identify"),
      ("outcome\":\"hold", "outcome\":\"rework"),
      ("outcome\":\"pass", "outcome\":\"hold"),
      ("seconds\":5", "seconds\":-5"),
      ("selected\":\"manual-standard", "selected\":\"t1-standard"),
      ("case_id\":\"t1-standard", "case_id\":\"bogus"),
      ("schema\":", "schema\":false,\"schema\":"),
    ] {
    let raw = @factory.example().replace_all(old~, new=replacement)
    assert_true(
      (Some(@factory.review(raw)) catch { _ => None }) is None,
      msg=old,
    )
  }
}

///|
test "second factory with no passing alternative retains a failed retry" {
  let sample = @factory.review(@factory.example()).run
  let case = {
    ..sample.alternatives[0],
    accepted: 0,
    first_pass: 0,
    held: 2,
    units: 2,
    reworked: 1,
  }
  let step = sample.events[0]
  let retry = {
    ..step,
    operation: "inspect",
    outcome: "rework",
    reason: "loose",
  }
  let end = { ..step, outcome: "hold", reason: "unknown_part", }
  let run = {
    ..sample,
    factory_id: "factory-02",
    operations: ["identify", "inspect"],
    alternatives: [case],
    selected: "",
    events: [step, retry, end, { ..end, unit: 2, }],
  }
  let result = @factory.review(ToJson::to_json(run).stringify())
  assert_eq(result.factory.id, "factory-02")
  assert_eq(result.findings.length(), 3)
  assert_true(result.feedback() is { "selected": "", .. })
  let again = {
    ..run,
    events: [step, retry, step, retry, end, { ..end, unit: 2, }],
  }
  assert_true(
    (Some(@factory.review(ToJson::to_json(again).stringify())) catch {
      _ => None
    })
    is None,
  )
}

///|
test "Factory is a valid world place independent of office profile and Books" {
  let place = @factory.controller_line().place(1, 1)
  let anchor = @valley.road_node(
    @valley.stable_id("road", "gate").unwrap(),
    @valley.grid_position(0, 0),
    @valley.world_point(0, 0),
    place.provenance,
  )
  let world = @valley.compiled_town_world(
    "factory.v1",
    @valley.stable_id("blueprint", "test").unwrap(),
    "test",
    1,
    @valley.world_bounds(@valley.world_point(0, 0), @valley.world_point(10, 10)),
    [],
    @valley.road_network([anchor], [], [anchor.id]),
    [],
    [],
    [place],
    [],
  )
  assert_true(
    @valley.validate_world(world).is_empty(),
    msg=@valley.validate_world(world)
      .iter()
      .map(issue => issue.message)
      .collect()
      .join(", "),
  )
  let invalid = { ..place, runtime_binding: None, }
  assert_true(
    @valley.validate_world({ ..world, places: [invalid], }).any(issue => {
      issue.code is InvalidFactory
    }),
  )
}

///|
test "all held remains unselected with an explicit null cost and separate follow-ups" {
  let sample = @factory.review(@factory.example()).run
  let a = {
    ..sample.alternatives[1],
    cost_per_accepted_cny: Some(Json::null()),
    within_targets: Some(false),
  }
  let run = {
    ..sample,
    alternatives: [a],
    selected: "",
    events: sample.events.filter(s => s.case_id == a.id),
  }
  let result = @factory.review(ToJson::to_json(run).stringify())
  assert_true(
    result.feedback()
    is {
      "selected": "",
      "alternatives": [{ "cost_per_accepted_cny": Null, .. }],
      "followups": [
        { "kind": "industry-review", .. },
        { "kind": "simulation", .. },
      ],
      ..
    },
  )
  for
    invalid in [
      { ..run, physical_effects: Some(true), },
      { ..run, kind: Some("building"), },
      {
        ..run,
        alternatives: [{ ..a, cost_per_accepted_cny: Some(Json::number(0)), }],
      },
      { ..run, alternatives: [{ ..a, within_targets: Some(true), }], },
      {
        ..sample,
        targets: Some({ ..sample.targets.unwrap(), min_first_pass_pct: 90, }),
      },
    ] {
    assert_true(
      (Some(@factory.review(ToJson::to_json(invalid).stringify())) catch {
        _ => None
      })
      is None,
    )
  }
}
