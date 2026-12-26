///|
/// The physical-work registry lives separately from the town's Books and
/// buildings. It owns the ordered workcells and their return path, never
/// an actuator connection or a release decision.
#derive(Eq, ToJson, FromJson, Debug)
pub(all) struct Factory {
  id : String
  kind : String
  work : String
  cells : Array[String]
}

///|
/// Factory 01 is an unpowered controller assembly simulation.
/// ```mbt check
/// test {
///   let plant = @factory.controller_line()
///   assert_eq(plant.work, "physical")
///   assert_eq(plant.cells[4], "inspect")
/// }
/// ```
pub fn controller_line() -> Factory {
  {
    id: "factory-01",
    kind: "factory",
    work: "physical",
    cells: ["identify", "pick", "align", "fasten", "inspect", "route"],
  }
}

///|
/// Model a freestanding workcell floor without an office interior or
/// fictitious road binding. The street graph supplies pedestrian directions.
/// ```mbt check
/// test {
///   let floor = @factory.controller_line().place(12, 4)
///   assert_true(floor.kind is Factory && floor.building is None)
///   assert_eq(floor.interaction_slots.length(), 6)
/// }
/// ```
pub fn Factory::place(self : Factory, x : Double, y : Double) -> @valley.Place {
  let binding = @valley.runtime_binding(TownRuntime, self.id, "factory.review")
  let slots = self.cells.mapi((index, op) => {
    let p = @valley.world_point(x + index.to_double() + 0.5, y + 0.5)
    @valley.interaction_slot(
      @valley.stable_id("workcell", self.id + "/" + op).unwrap(),
      Workstation,
      op,
      p,
      1,
      None,
      Some(binding),
    )
  })
  let end = x + self.cells.length().to_double()
  @valley.place(
    @valley.stable_id("factory", self.id).unwrap(),
    self.id,
    Factory,
    None,
    @valley.polygon([
      @valley.world_point(x, y),
      @valley.world_point(end, y),
      @valley.world_point(end, y + 1),
      @valley.world_point(x, y + 1),
    ]),
    [],
    [PhysicalWork, RuntimeWork],
    slots,
    None,
    Some(binding),
    @valley.provenance("factory", "v1", Procedural, Bounded),
  )
}

///|
#derive(FromJson, ToJson)
pub(all) struct Opportunity {
  schema : String
  id : String
  question : String
  sources : Array[String]
  unknowns : Array[String]
  demand_verified : Bool
  next : String
  study_sha256 : String?
  as_of : String?
  falsifiers : Array[String]?
  commercial_hypothesis : String?
  engineering_hypothesis : String?
}

///|
#derive(FromJson, ToJson)
pub(all) struct Targets {
  min_yield_pct : Double
  min_first_pass_pct : Double
  max_cost_per_accepted_cny : Double
  max_elapsed_s : Double
}

///|
#derive(FromJson, ToJson)
pub(all) struct Capability {
  schema : String
  nominal : Bool
  shifted : Bool
  peak_nm : Double
  peak_applicable : Bool
  clearance_mm : Double
  fit_gap_mm : Double
  nominal_reason : String
  shift_reason : String
  limiting_joint : String?
  min_joint_margin_deg : Double?
  shifted_joint : String?
  shifted_margin_deg : Double?
  shifted_peak_nm : Double?
  shifted_gap_mm : Double?
  cycle_s : Double?
  shifted_cycle_s : Double?
  load_ratio : Double?
  shifted_load_ratio : Double?
}

///|
#derive(FromJson, ToJson)
pub(all) struct Alternative {
  id : String
  platform : String
  layout : String
  wrist_mm : Double
  units : Int32
  accepted : Int32
  first_pass : Int32
  reworked : Int32
  held : Int32
  elapsed_s : Double
  human_s : Double
  adaptation_s : Double
  cost_cny : Double
  reason : String
  // Omitted on compact runs, null on a run with no accepted units.
  cost_per_accepted_cny : Json?
  within_targets : Bool?
  capability : Capability?
}

///|
#derive(FromJson, ToJson)
pub(all) struct Step {
  case_id : String
  unit : Int32
  operation : String
  outcome : String
  reason : String
  seconds : Double
}

///|
#derive(FromJson, ToJson)
pub(all) struct Run {
  schema : String
  factory_id : String
  run_id : String
  product_id : String
  revision : String
  evidence_kind : String
  released : Bool
  measured : Bool
  opportunity : Opportunity
  operations : Array[String]
  alternatives : Array[Alternative]
  selected : String
  next : String
  events : Array[Step]
  population : String?
  targets : Targets?
  physical_effects : Bool?
  kind : String?
  selection_rule : String?
}

///|
#derive(FromJson, ToJson, Eq, Debug)
pub(all) struct Finding {
  case_id : String
  unit : Int32
  operation : String
  outcome : String
  reason : String
}

///|
pub struct Review {
  factory : Factory
  run : Run
  digest : String
  findings : Array[Finding]
}
