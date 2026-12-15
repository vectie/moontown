///|
fn feedback_entry(id : String, split : Array[Int32]) -> Entry {
  let forecast = {
    ..forecast_example(),
    fixed_on: "23",
    pairs: "16",
    readback: Some("-"),
  }
  let measured : Measurement = {
    offset: 0,
    control: split[1] + split[3],
    variant: split[0] + split[2],
    pairs: 16,
    verdict: "opposite",
    split: Some(split),
  }
  {
    ..vote("cafe", "start", "-"),
    id,
    forecast,
    allocation: "granted",
    measured: Some(measured),
  }
}

///|
fn feedback_trial(entries : Array[Entry]) -> Study {
  let s = example_study()
  {
    ..s,
    design: { ..s.design, factors: ["A", "B", "C"], ceiling: 32, },
    executor: Some(PROJECT_EXECUTOR),
    rounds: [
      { number: 1, entries, teams: [], abstained: [], changes: [], spent: 0, },
    ],
  }
}

///|
test "uncontrolled screens keep leads out of rewards, traces and known discoveries" {
  let old = feedback_trial([feedback_entry("a", [0, 3, 0, 3])])
  let s = { ..old, screening_only: Some(true), }
  assert_true(
    s.feedback()
    is { "reward": 0, "leads": [_], "conclusions": [], "loss": 0, .. },
  )
  assert_true(s.retain_discoveries().is_empty())
  assert_true(old.feedback() is { "reward": 1, .. })
}

///|
test "a refutation can earn one discovery, independent of wording, target, author and order" {
  let a = feedback_entry("a", [0, 3, 0, 3])
  let b = {
    ..a,
    id: "b",
    owner: "lab",
    forecast: {
      ..a.forecast,
      question: "A different story",
      fixed_on: "32",
      target_pp: "-5",
    },
  }
  let trial = feedback_trial([a, b])
  let replay : Study = @json.from_json(ToJson::to_json(trial))
  for s in [trial, replay, feedback_trial([b, a])] {
    assert_true(
      s.feedback()
      is {
        "reward": 1,
        "conclusions": [{ "pairs": 32, "fixed_on": "23", "delta": -12, .. }],
        "loss": 0,
        ..
      },
    )
  }
  let other = { ..b, forecast: { ..b.forecast, metric: "2", }, }
  assert_true(feedback_trial([a, other]).feedback() is { "reward": 2, .. })
  let next = {
    ..feedback_trial([b]),
    dataset: "new-seed",
    known: Some(trial.retain_discoveries()),
  }
  assert_true(
    next.feedback()
    is { "reward": 0, "conclusions": [{ "replication": true, .. }], .. },
  )
  assert_true(
    { ..next, binding: "another group", }.feedback() is { "reward": 1, .. },
  )
}

///|
test "silence, mixed signs, inadequate evidence and unsupported forecasts cannot buy a discovery" {
  let a = feedback_entry("a", [0, 0, 0, 0])
  let b = feedback_entry("b", [0, 1, 0, 3])
  let c = feedback_entry("c", [0, 4, 0, 3])
  let d = feedback_entry("d", [1, 0, 0, 0])
  let hit = { ..a, measured: Some({ ..a.measured.unwrap(), verdict: "met", }), }
  for
    entries in [
      [a, b],
      [b, a],
      [hit],
      [c, d],
      [d, c],
      [feedback_entry("e", [7, 0, 0, 0])],
      [feedback_entry("f", [3, 0, 0, 3])],
      [{ ..c, measured: None, allocation: "denied", }],
      [{ ..c, measured: Some({ ..c.measured.unwrap(), pairs: 15, }), }],
      [{ ..c, measured: Some({ ..c.measured.unwrap(), split: None, }), }],
    ] {
    assert_true(
      feedback_trial(entries).feedback() is { "reward": 0, "loss": 0, .. },
    )
  }
}

///|
test "MoonProj alone supplies loss, one private correction never changes the group reward" {
  let entry = feedback_entry("a", [0, 3, 0, 3])
  let check : MethodResult = {
    contract: "moonproj.delta-result.v1",
    ticket: "secret",
    basis: "result",
    baseline: "earlier",
    expected: -19,
    correct: false,
    loss: 1,
  }
  let s = feedback_trial([{ ..entry, method_check: Some(check), }])
  assert_true(s.feedback() is { "reward": 1, "loss": 1, .. })
  let screen = { ..s, screening_only: Some(true), }
  assert_true(screen.feedback() is { "reward": 0, "loss": 1, .. })
  assert_true(screen.research_context("cafe").contains("核对符号"))
  let own = s.research_context("cafe")
  assert_true(own.contains("核对符号"))
  assert_false(own.contains("-19") || own.contains("secret"))
  assert_false(s.research_context("lab").contains("核对符号"))
  let neutral = { ..check, loss: 0, baseline: "", }
  let first = feedback_trial([{ ..entry, method_check: Some(neutral), }])
  assert_true(first.feedback() is { "reward": 1, "loss": 0, .. })
}

///|
async test "MoonProj measurement reuses a settled receipt and rejects a changed assignment" {
  let (root, _, state, _, _) = research_setup()
  let work = state.work[0]
  let panel = tiny_panel()
  let dir = root + "/" + work.key
  let c = forecast_example().contrast(panel.design)
  let rows = assigned_pairs(panel, c, 0)
  assert_eq(rows, ["01", "01", "00", "00"])
  let job : Json = {
    "contract": PROJECT_EXECUTOR,
    "pairs": 4,
    "target_pp": 50,
    "rows": rows,
  }
  let ticket = digest(
    ToJson::to_json((work.key, work.receipt, job)).stringify(),
  )
  let receipt : Json = {
    "ticket": ticket,
    "contract": "moonproj.paired-result.v1",
    "pairs": 4,
    "control": 0,
    "variant": 2,
    "gains": [2, 0],
    "losses": [0, 0],
    "verdict": "met",
  }
  write(dir + "/assignment.result.json", receipt.stringify())
  assert_eq(project_measure(dir, work, panel, c, 0).split, Some([2, 0, 0, 0]))
  try project_measure(dir, work, panel, { ..c, target_pp: 51, }, 0) catch {
    _ => ()
  } noraise {
    _ => fail("Accepted a different forecast")
  }
}

///|
async test "replay both real research panels with discovery retention and no model" {
  let data = @json.parse(
    @fs.read_file("docs/project/phase8-experiments.json").text(),
  )
  guard data is { "studies": [a, b], "runs": Array(runs), .. } else {
    fail("Missing live observations")
  }
  assert_eq(runs.length(), 48)
  let first : Study = @json.from_json(a)
  let next : Study = @json.from_json(b)
  assert_true(first.feedback() is { "reward": 3, "loss": 2, .. })
  let second = { ..next, known: Some(first.retain_discoveries()), }
  for id in first.members {
    let records = first.own_experience(id)
    assert_eq(records.length(), 5)
    for r in records {
      guard r is { "result": String(k), "evidence": String(ev), .. } else {
        fail("Owner")
      }
      assert_true(
        first.rounds
        .iter()
        .any(round => {
          round.entries
          .iter()
          .any(e => e.key == k && e.owner == id && e.receipt == ev)
        }),
      )
    }
    let discoveries = [..records, ..second.own_experience(id)].filter(x => {
      !(x is { "discovery": "", .. })
    })
    assert_eq(discoveries.length(), if id == "u3" { 4 } else { 2 })
  }
  guard second.feedback()
    is {
      "reward": 3,
      "loss": 0,
      "checks": Array(checks),
      "conclusions": Array(findings),
      ..
    } else {
    fail("Expected a replication and three new discoveries")
  }
  assert_eq(checks.length(), 11)
  assert_true(checks.iter().all(c => c is { "correct": true, .. }))
  assert_eq(findings.filter(c => c is { "replication": true, .. }).length(), 1)
  assert_eq(second.retain_discoveries().length(), 6)
  let restarted : Study = @json.from_json(ToJson::to_json(second))
  assert_true(restarted.feedback() == second.feedback())
  let again = { ..second, known: Some(second.retain_discoveries()), }
  assert_true(again.feedback() is { "reward": 0, "loss": 0, .. })
}
