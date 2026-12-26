///|
pub const MAX_BYTES : Int32 = 8388608

///|
fn valid_id(value : String) -> Bool {
  value.length() >= 1 &&
  value.length() <= 128 &&
  value.iter().next() is Some(head) &&
  (head.is_ascii_alphabetic() || head.is_ascii_digit()) &&
  value
  .iter()
  .all(c => {
    c.is_ascii_alphabetic() ||
    c.is_ascii_digit() ||
    c == '-' ||
    c == '_' ||
    c == '.'
  })
}

///|
fn quantity(value : Double) -> Bool {
  value >= 0 && value.is_finite()
}

///|
fn check_header(run : Run) -> Factory raise {
  let item = run.opportunity
  guard run.schema == "moonsuite.factory.run.v1" &&
    run.evidence_kind == "simulation" &&
    !run.released &&
    !run.measured &&
    !run.physical_effects.unwrap_or(false) &&
    run.kind.unwrap_or("factory") == "factory" &&
    item.schema == "moonsuite.factory.opportunity.v1" &&
    !item.demand_verified else {
    fail("Expected an unreleased v1 simulation and unverified opportunity")
  }
  guard [run.factory_id, run.run_id, run.product_id, run.revision, item.id]
    .iter()
    .all(valid_id) &&
    run.factory_id.has_prefix("factory-") &&
    [run.next, item.question, item.next].iter().all(x => !x.trim().is_empty()) &&
    !item.sources.is_empty() &&
    item.sources.iter().all(x => !x.trim().is_empty()) else {
    fail("Missing factory identity, research source, question or next trial")
  }
  guard run.alternatives.length() >= 1 &&
    run.alternatives.length() <= 128 &&
    run.operations.length() >= 2 &&
    run.operations.length() <= 12 &&
    run.events.length() <= 65536 else {
    fail(
      "Expected 1–128 alternatives, 2–12 stations and at most 65536 events",
    )
  }
  let first = controller_line()
  guard run.factory_id != first.id || run.operations == first.cells else {
    fail("Factory 01 must follow identify, pick, align, fasten, inspect, route")
  }
  let seen = Map([])
  for op in run.operations {
    guard valid_id(op) && !seen.contains(op) else {
      fail("Invalid or repeated operation: " + op)
    }
    seen[op] = true
  }
  { ..first, id: run.factory_id, cells: run.operations, }
}

///|
fn verify_comparison(run : Run) -> Unit raise {
  if run.targets is Some(t) {
    guard [
        t.min_yield_pct,
        t.min_first_pass_pct,
        t.max_cost_per_accepted_cny,
        t.max_elapsed_s,
      ]
      .iter()
      .all(quantity) &&
      t.min_yield_pct <= 100 &&
      t.min_first_pass_pct <= 100 else {
      fail("Invalid yield or cost targets")
    }
  }
  let mut eligible = false
  for a in run.alternatives {
    if a.capability is Some(c) {
      guard c.schema == "moonsuite.factory.capability.v1" &&
        quantity(c.peak_nm) &&
        c.clearance_mm.is_finite() &&
        c.fit_gap_mm.is_finite() &&
        [
          c.min_joint_margin_deg,
          c.shifted_margin_deg,
          c.shifted_peak_nm,
          c.shifted_gap_mm,
          c.cycle_s,
          c.shifted_cycle_s,
          c.load_ratio,
          c.shifted_load_ratio,
        ]
        .iter()
        .all(v => v.unwrap_or(0).is_finite()) else {
        fail("Invalid capability for " + a.id)
      }
    }
    if a.cost_per_accepted_cny is Some(value) {
      guard (value is Null && a.accepted == 0) ||
        (
          value is Number(cost, ..) &&
          a.accepted > 0 &&
          quantity(cost) &&
          (a.cost_cny / a.accepted.to_double() - cost).abs() < 0.000001
        ) else {
        fail("Inconsistent cost per accepted unit for " + a.id)
      }
    }
    let within = match run.targets {
      None => a.accepted > 0 && a.within_targets.unwrap_or(true)
      Some(t) =>
        a.accepted > 0 &&
        a.accepted.to_double() * 100 >= t.min_yield_pct * a.units.to_double() &&
        a.first_pass.to_double() * 100 >=
        t.min_first_pass_pct * a.units.to_double() &&
        a.cost_cny <= t.max_cost_per_accepted_cny * a.accepted.to_double() &&
        a.elapsed_s <= t.max_elapsed_s
    }
    guard a.within_targets.unwrap_or(within) == within else {
      fail("Target flag disagrees for " + a.id)
    }
    if a.id == run.selected {
      eligible = within
    }
  }
  guard run.selected.is_empty() || eligible else {
    fail("Missing or ineligible selected alternative")
  }
}

///|
/// Each successful operation advances one cell. Retry restarts the same
/// serial at the first cell. Only a hold or final pass closes a serial.
fn replay(
  a : Alternative,
  cells : Array[String],
  events : Array[Step],
  findings : Array[Finding],
) -> Unit raise {
  guard a.units > 0 &&
    a.units <= 4096 &&
    [a.wrist_mm, a.elapsed_s, a.human_s, a.adaptation_s, a.cost_cny]
    .iter()
    .all(quantity) &&
    !a.layout.trim().is_empty() &&
    !a.reason.trim().is_empty() &&
    ["manual", "dedicated", "fixed-arm", "t1"].contains(a.platform) else {
    fail("Invalid quantities or platform in " + a.id)
  }
  let mut unit = 1
  let mut index = 0
  let mut retried = false
  let mut accepted = 0
  let mut first_pass = 0
  let mut reworked = 0
  for step in events {
    guard unit <= a.units &&
      unit == step.unit &&
      cells[index] == step.operation &&
      quantity(step.seconds) &&
      !step.reason.trim().is_empty() else {
      fail(
        "\{a.id}: expected serial \{unit} at \{cells[index]} with duration and reason",
      )
    }
    if step.outcome != "pass" {
      findings.push({
        case_id: a.id,
        unit,
        operation: step.operation,
        outcome: step.outcome,
        reason: step.reason,
      })
    }
    match step.outcome {
      "pass" => {
        index += 1
        if index < cells.length() {
          continue
        }
        accepted += 1
        if !retried {
          first_pass += 1
        }
      }
      "hold" => ()
      "rework" if !retried => {
        index = 0
        retried = true
        reworked += 1
        continue
      }
      _ => fail("\{a.id}: invalid outcome or second retry on serial \{unit}")
    }
    index = 0
    unit += 1
    retried = false
  }
  guard unit == a.units + 1 &&
    index == 0 &&
    !retried &&
    accepted == a.accepted &&
    first_pass == a.first_pass &&
    reworked == a.reworked &&
    a.units - accepted == a.held else {
    fail("\{a.id}: incomplete serials or totals disagree with replay")
  }
}

///|
/// Verify the original bytes before deriving any comparison or feedback.
/// Extra product-specific fields stay in the archived input.
/// ```mbt check
/// test {
///   assert_true((Some(@factory.review("{}")) catch { _ => None }) is None)
/// }
/// ```
pub fn review(raw : String) -> Review raise {
  let bytes = @utf8.encode(raw)
  guard bytes.length() <= MAX_BYTES else { fail("Run exceeds 8 MiB") }
  let run : Run = @json.from_json(@json.parse(raw, reject_duplicate_keys=true))
  let factory = check_header(run)
  let by_case : Map[String, Array[Step]] = Map([])
  for a in run.alternatives {
    guard valid_id(a.id) && !by_case.contains(a.id) else {
      fail("Invalid or duplicate alternative")
    }
    by_case[a.id] = []
  }
  for event in run.events {
    guard by_case.get(event.case_id) is Some(steps) else {
      fail("Unknown event case " + event.case_id)
    }
    steps.push(event)
  }
  let findings = []
  for a in run.alternatives {
    replay(a, run.operations, by_case[a.id], findings)
  }
  verify_comparison(run)
  {
    factory,
    run,
    digest: @crypto.bytes_to_hex_string(@crypto.sha256(bytes)),
    findings,
  }
}

///|
/// Start with the highest held fraction. Break ties by rework rate and then
/// input order. The producer's selected alternative stays unchanged.
/// ```mbt check
/// test {
///   assert_eq(@factory.review(@factory.example()).focus_index(), 1)
/// }
/// ```
pub fn Review::focus_index(self : Review) -> Int32 {
  let cases = self.run.alternatives
  let mut result = 0
  for i, item in cases {
    let prior = cases[result]
    let difference = item.held * prior.units - prior.held * item.units
    if difference > 0 ||
      (
        difference == 0 &&
        item.reworked * prior.units > prior.reworked * item.units
      ) {
      result = i
    }
  }
  result
}

///|
/// The operator may point the follow-up at one alternative, but cannot
/// change the simulated decision, evidence, or release from this surface.
/// ```mbt check
/// test {
///   let trial = @factory.review(@factory.example())
///   assert_true(trial.feedback() is { "focus": "t1-standard", .. })
/// }
/// ```
pub fn Review::feedback(self : Review, focus? : String) -> Json raise {
  let run = self.run
  let id = focus.unwrap_or_else(() => run.alternatives[self.focus_index()].id)
  guard run.alternatives.iter().any(a => a.id == id) else {
    fail("Unknown follow-up alternative")
  }
  let issue = match
    self.findings.iter().find_first(x => x.case_id == id && x.outcome == "hold") {
    Some(x) => Some(x)
    None => self.findings.iter().find_first(x => x.case_id == id)
  }
  let next = match issue {
    None => "Repeat \{id} with a second product. " + run.next
    Some(x) =>
      "Retest \{id} at \{x.operation} (\{x.outcome}: \{x.reason}) against the same baseline. " +
      run.next
  }
  let alternatives = run.alternatives.map(a => {
    guard ToJson::to_json(a) is Object(row) else {
      abort("Expected typed alternative")
    }
    row["cost_per_accepted_cny"] = if a.accepted > 0 {
      ToJson::to_json(a.cost_cny / a.accepted.to_double())
    } else {
      Json::null()
    }
    Json::object(row)
  })
  {
    "schema": "moonsuite.factory.feedback.v1",
    "factory": self.factory,
    "factory_id": run.factory_id,
    "run_id": run.run_id,
    "product_id": run.product_id,
    "revision": run.revision,
    "producer": "moontown",
    "released": false,
    "measured": false,
    "physical_effects": false,
    "population": run.population
    .map(s => ToJson::to_json(s))
    .unwrap_or(Json::null()),
    "targets": run.targets.map(t => ToJson::to_json(t)).unwrap_or(Json::null()),
    "evidence_kind": "simulation",
    "run_sha256": self.digest,
    "opportunity": run.opportunity,
    "alternatives": alternatives,
    "checks": self.findings,
    "followups": [
      {
        "kind": "industry-review",
        "opportunity_id": run.opportunity.id,
        "next": run.opportunity.next,
        "unknowns": run.opportunity.unknowns,
        "demand_verified": false,
      },
      {
        "kind": "simulation",
        "baseline_run_id": run.run_id,
        "case_id": id,
        "first_failure": issue
        .map(f => ToJson::to_json(f))
        .unwrap_or(Json::null()),
        "next": next,
        "released": false,
      },
    ],
    "focus": id,
    "selected": run.selected,
    "next": next,
  }
}
