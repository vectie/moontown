// Retained compatibility helpers used only by white-box regressions.

///|
fn model_projection_snapshot_waiting(model : Model) -> Bool {
  model.state_source == StateSourceKind::SnapshotFile &&
  !projection_snapshot_is_ready(model.projection_snapshot)
}
