///|
/// Absent fields stay absent so the viewer can distinguish a default
/// camera from a step with an explicit focus point.
fn optional(step : @bridge.V, key : String, item : @bridge.V) -> Unit {
  if @bridge.present(item) {
    @bridge.put(step, key, item) |> ignore
  }
}

///|
pub fn assembly(
  name~ : String,
  detail~ : String,
  chapter~ : Int32,
  to~ : Double,
  installs~ : @bridge.V,
  focus~ : @bridge.V = @bridge.missing,
  tool_target~ : @bridge.V = @bridge.missing,
) -> @bridge.V {
  let step = @bridge.object([
    ("kind", @bridge.value("assembly")),
    ("name", @bridge.value(name)),
    ("detail", @bridge.value(detail)),
    ("chapter", @bridge.value(chapter)),
    ("mode", @bridge.value("assemble")),
    ("to", @bridge.value(to)),
  ])
  optional(step, "focus", focus)
  @bridge.put(step, "installs", installs) |> ignore
  optional(step, "toolTarget", tool_target)
  step
}

///|
/// Measurement and fault callbacks are carried through unchanged.
pub fn inspection(
  kind~ : String,
  name~ : String,
  detail~ : String,
  chapter~ : Int32,
  from_time~ : @bridge.V = @bridge.missing,
  to~ : Double,
  samples~ : @bridge.V = @bridge.missing,
  metric~ : String,
  unit~ : @bridge.V,
  limit~ : Double,
  measure~ : @bridge.V,
  fixture~ : String,
  tool_target~ : @bridge.V = @bridge.missing,
  focus~ : @bridge.V = @bridge.missing,
  calibration~ : @bridge.V = @bridge.missing,
  fault~ : @bridge.V,
) -> @bridge.V {
  let step = @bridge.object([
    ("kind", @bridge.value(kind)),
    ("name", @bridge.value(name)),
    ("detail", @bridge.value(detail)),
    ("chapter", @bridge.value(chapter)),
    ("mode", @bridge.value("run")),
    ("to", @bridge.value(to)),
    ("metric", @bridge.value(metric)),
    ("unit", unit),
    ("limit", @bridge.value(limit)),
    ("measure", measure),
    ("fixture", @bridge.value(fixture)),
    ("fault", fault),
  ])
  optional(step, "from", from_time)
  optional(step, "samples", samples)
  optional(step, "toolTarget", tool_target)
  optional(step, "focus", focus)
  optional(step, "calibration", calibration)
  step
}
