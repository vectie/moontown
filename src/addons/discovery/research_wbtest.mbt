///|
fn tiny_panel() -> Panel {
  {
    design: {
      label: "paired",
      factors: ["a", "b"],
      metrics: ["x", "y"],
      ceiling: 4,
    },
    rows: ["00110111", "00100110", "00000010", "00000000"],
  }
}

///|
fn example_study() -> Study {
  {
    id: "s",
    binding: "scope",
    dataset: "d",
    design: tiny_panel().design,
    members: ["cafe", "lab", "hall"],
    allowance: 4,
    limit: 3,
    spent: 0,
    rounds: [],
    executor: None,
    known: None,
    remembered: None,
    screening_only: None,
    status: "running",
  }
}

///|
fn forecast_example() -> Forecast {
  {
    action: "start",
    basis: "-",
    quote: "initial",
    question: "What changes?",
    reasoning: "Cross check",
    factor: "1",
    fixed_on: "",
    metric: "1",
    target_pp: "50",
    pairs: "4",
    readback: None,
  }
}

///|
test "individual and group choices share the feedback rule without sharing a private reading" {
  let policy = research_feedback_guidance()
  let personal = choice_prompt({ "个人记忆": "private-reading" })
  let solo = learning_prompt("fresh", Json::null())
  let public = research_prompt(
    example_study(),
    { receiver: "cafe", observations: [], },
    [],
  )
  assert_true(personal.contains("private-reading"))
  assert_false(
    public.contains("private-reading") || public.contains("个人记忆"),
  )
  for prompt in [personal, solo, public] {
    assert_true(prompt.contains(policy))
  }
}

///|
test "paired panels evaluate declared contrasts at an exact boundary without reading adjacent metrics" {
  let panel = parse_panel(ToJson::to_json(tiny_panel()).stringify(), 4)
  let f = forecast_example()
  let c = f.contrast(panel.design)
  let result = measure(panel, c, 0)
  assert_eq(result.control, 0)
  assert_eq(result.variant, 2)
  assert_eq(result.verdict, "met")
  let opposite = { ..c, target_pp: -1, }
  assert_eq(measure(panel, opposite, 0).verdict, "opposite")
  assert_eq(measure(panel, { ..c, target_pp: 51, }, 0).verdict, "missed")
  let fixed = { ..f, fixed_on: "2", }
  assert_eq(measure(panel, fixed.contrast(panel.design), 0).variant, 3)
  assert_eq(measure(panel, { ..c, metric: 2, }, 0).variant, 1)
  assert_eq(measure(panel, { ..c, pairs: 2, }, 2).variant, 0)
  try measure(panel, c, 1) catch {
    _ => ()
  } noraise {
    _ => fail("Invalid case offset")
  }
}

///|
test "reject unsupported claims, held-out outcomes, duplicate controls and unbounded requests" {
  let own : Observation = {
    book_id: "cafe",
    path: "raw/p",
    text: "cafe initial",
    sha256: "",
  }
  let s = example_study()
  let f = forecast_example()
  for
    bad in [
      { ..f, quote: "invented", },
      { ..f, question: "", },
      { ..f, action: "follow", basis: "R7-2", },
      { ..f, metric: "3", },
      { ..f, factor: "0", },
      { ..f, fixed_on: "22", },
      { ..f, fixed_on: "1", },
      { ..f, pairs: "5", },
      { ..f, pairs: "-5", },
      { ..f, target_pp: "0", },
      { ..f, target_pp: "-101", },
    ] {
    try parse_forecast(ToJson::to_json(bad).stringify(), own, s) catch {
      _ => ()
    } noraise {
      _ => fail("Invalid forecast accepted")
    }
  }
  let raw = { ..tiny_panel(), rows: ["101", "000"], }
  try parse_panel(ToJson::to_json(raw).stringify(), 1) catch {
    _ => ()
  } noraise {
    _ => fail("Ragged panel")
  }
}

///|
fn vote(owner : String, action : String, basis : String) -> Entry {
  {
    owner,
    id: "R2-" + owner,
    key: "job",
    receipt: "receipt",
    forecast: { ..forecast_example(), action, basis, },
    allocation: "assessment",
    measured: None,
    method_check: None,
  }
}

///|
test "voluntary split, merger and dissolution are distinct from stopping at the experiment cap" {
  let (teams, changes) = regroup([["a", "b", "c"]], [
    vote("a", "branch", "R1-2"),
    vote("b", "follow", "R1-2"),
    vote("c", "follow", "R1-2"),
  ])
  assert_eq(teams, [["a"], ["b", "c"]])
  assert_eq(changes, ["split"])
  let (combined, merged) = regroup(teams, [
    vote("a", "follow", "R2-b"),
    vote("b", "follow", "R2-b"),
    vote("c", "stop", "R2-c"),
  ])
  assert_eq(combined, [["a", "b"]])
  assert_eq(merged, ["merge"])
  let (empty, ended) = regroup(combined, [
    vote("a", "stop", "R3-1"),
    vote("b", "stop", "R3-1"),
  ])
  assert_true(empty.is_empty())
  assert_eq(ended, ["dissolve"])
}

///|
async test "one shared MoonGate route, never an implicit provider, including on silent results" {
  let root = @fs.realpath(@fs.tmpdir(prefix="town-model-"))
  defer @fs.rmdir(root, recursive=true)
  let gate : Gateway = {
    url: "http://127.0.0.1:15724",
    model: "moongate/selected",
  }
  assert_true(configured_gateway(root) is None)
  route(gate, root, "request")
  let path = job_dir(root, "request")
  assert_true(configured_gateway(path) == Some(gate))
  assert_false(model_matches(path, gate))
  for wrong in ["selected", "codex/selected", "moongate/other"] {
    let invalid : Json = { "model": wrong }
    write(path + "/result.json", invalid.stringify())
    assert_false(model_matches(path, gate))
  }
  let result : Json = { "model": gate.model }
  write(path + "/result.json", result.stringify())
  assert_true(model_matches(path, gate))
  assert_false(model_matches(path, { ..gate, url: "http://127.0.0.1:15721", }))
  for mode in ["peer", "learn", "seek", "invite", "reply", "research"] {
    let json = profile(
      is_circle_mode(mode),
      gate.model,
      independent=independent(mode),
    )
    assert_true(
      json
      is {
        "jobs": {
          "profiles": {
            "town_discovery": {
              "steps": [
                { "metadata": { "model": "moongate/selected", .. }, .. },
              ],
              ..
            },
            ..
          },
          ..
        },
        ..
      },
    )
  }
}
