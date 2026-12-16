///|
fn example_domain() -> Json {
  let cold : Meter = {
    calls: 4,
    repeats: 2,
    ms: 120.0,
    usd: Some(0.5),
    human_ms: Some(0.0),
    verified: 3,
    errors: 0,
    recurrent: 0,
    reused: 0,
  }
  let cached = { ..cold, calls: 2, repeats: 0, ms: 80.0, reused: 2, }
  let pairs : Array[Paired] = Array::makei(4, i => {
    issue: digest(i.to_string()),
    revision: digest("rev"),
    held: true,
    status: "complete",
    opportunities: 3,
    control: cold,
    treatment: cached,
  })
  {
    "schema": "moontown.aggregates.v1",
    "domain": "moonbook",
    "scope": "local",
    "grant": "fixture",
    "floor": 1.0,
    "rows": pairs,
    "authorized": true,
  }
}

///|
test "replay deduplicates workloads and a faster regression never passes" {
  let packet = example_domain()
  guard packet is Object(obj) && packet is { "rows": Array(pairs), .. } else {
    fail("Missing benchmark")
  }
  assert_true(
    domain_report(packet) is { "new_problems": 4, "decision": "review", .. },
  )
  pairs.push(pairs[0])
  assert_true(domain_report(packet) is { "duplicates": 1, "attempts": 4, .. })
  ignore(pairs.pop())
  let first : Paired = @json.from_json(pairs[0])
  pairs[0] = ToJson::to_json({
    ..first,
    treatment: { ..first.treatment, usd: None, },
  })
  assert_true(
    domain_report(packet) is { "cost_complete": false, "decision": "hold", .. },
  )
  pairs[0] = ToJson::to_json({
    ..first,
    treatment: { ..first.treatment, verified: 2, errors: 1, },
  })
  assert_true(
    domain_report(packet) is { "quality_met": false, "decision": "hold", .. },
  )
  obj["domain"] = "community"
  assert_true((Some(domain_report(packet)) catch { _ => None }) is None)
}

///|
test "matched budget requires replicated, fully priced results and intact controls" {
  let a = Summary::new()
  let b = Summary::new()
  for s in [a, b] {
    s.packs = 4
    s.correct = 21
    s.total = 32
    s.clean = 16
    s.usd = 1.0
  }
  a.correct = 24
  assert_false(beats(a, b))
  a.correct = 25
  assert_true(beats(a, b))
  a.clean = 15
  assert_false(beats(a, b))
  a.clean = 16
  a.known = false
  assert_false(beats(a, b))
  a.known = true
  a.retries = 1
  assert_false(beats(a, b))
}

///|
async test "blind panel replay, ablation, transfer of memories and unresolved charges stay separate" {
  let base = @fs.realpath(@fs.tmpdir(prefix="synthetic-council"))
  defer @async.protect_from_cancel(() => @fs.rmdir(base, recursive=true))
  ignore(freeze(base, "public-fixture-for-replay-only"))
  let pack = "history-0"
  let root = base + "/comparison/" + pack
  let task = verified(base, pack)
  guard task is { "initial": Object(cases), .. } else { fail("missing cases") }
  let mock : Json = {
    "answer": {
      "method": "repeat public observation",
      "question": "why",
      "answers": {},
    },
    "usable": true,
    "started": "1",
    "model": "gpt-6.3-astra",
  }
  for arm in ["A", "B", "C", "D", "C/ablate-3"] {
    for i in 0..<(if arm == "A" { 1 } else { 18 }) {
      let folder = root + "/" + arm + "/slot-" + i.to_string()
      dir(folder)
      seal(folder + "/started.json", "1")
      seal(folder + "/completion.json", mock)
    }
  }
  let trial = compare_arms(base, pack)
  assert_eq(trial, compare_arms(base, pack))
  assert_true(
    trial
    is {
      "arms": [
        { "requests": 1, .. },
        { "requests": 18, .. },
        { "requests": 18, .. },
        { "requests": 18, .. },
      ],
      ..
    },
  )
  assert_true(
    ablation(base, pack, "C", 3) is { "withdrawn": { "missing": 8, .. }, .. },
  )
  assert_true(
    study_review(base, Json::null())
    is {
      "decision": "hold",
      "comparisons": [
        { "A": { "attempts": 1, .. }, "B": { "attempts": 18, .. }, .. },
        ..,
      ],
      ..
    },
  )
  assert_true(
    (Some(compare_arms(base, "future-0")) catch { _ => None }) is None,
  )
  let second = base + "/comparison/history-1/B"
  dir(second)
  seal(second + "/drafts.json", read(root + "/B/drafts.json"))
  for i in 0..<2 {
    for variant in ["original", "retry", "remove", "swap", "restore"] {
      let d = base + "/individual/individual-0/" + i.to_string() + "-" + variant
      dir(d)
      seal(d + "/completion.json", mock)
    }
  }
  let audit = individual(base, "individual-0")
  assert_true(audit is { "conditions": Array(rows), .. } && rows.length() == 10)
  assert_eq(cases.length(), 8)
}

///|
async test "a counterexample retires the card and the owner may independently revoke permission" {
  if @env.get_env_var("MOONTOWN_MOONBOOK_BIN") is None {
    return
  }
  let root = @fs.realpath(@fs.tmpdir(prefix="retired"))
  defer @async.protect_from_cancel(() => @fs.rmdir(root, recursive=true))
  let card : Json = { "owner": "A", "description": { "check": "sample" } }
  let version = digest(card.stringify())
  let folder = root + "/methods/" + version
  let run = folder + "/transfers/B/transfer-0"
  dir(run)
  seal(folder + "/candidate.json", card)
  let mock : Json = {
    "counter": true,
    "report": {
      "reader": "B",
      "version": version,
      "pack": "transfer-0",
      "after": { "failed": 1 },
      "uptake": "adopt",
      "execution": "success",
    },
  }
  seal(run + "/submitted.json", mock)
  let out = persist_transfer(root, folder, run, "B", "transfer-0", mock)
  assert_eq(out, transfer(root, version, "B", "transfer-0"))
  assert_true(uptake(root, version, []) is { "stage": "retired", .. })
  assert_true(
    (Some(transfer(root, version, "C", "offline-0")) catch { _ => None })
    is None,
  )
  assert_true(
    (Some(withdraw(root, version, "C", "counter")) catch { _ => None }) is None,
  )
  ignore(withdraw(root, version, "A", "revoke"))
  assert_true(uptake(root, version, []) is { "stage": "withdrawn", .. })
}
