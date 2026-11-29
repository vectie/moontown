// Retained compatibility helpers used only by white-box regressions.

///|
fn tasks_for_model(model : Model) -> Array[@core.TownTask] {
  match model.state_source {
    StateSourceKind::SnapshotFile =>
      match model.projection_snapshot {
        Some(snapshot) =>
          if projection_snapshot_ready(snapshot) &&
            !snapshot.town.tasks.is_empty() {
            snapshot.town.tasks
          } else {
            []
          }
        _ => []
      }
    StateSourceKind::DemoSimulation => task_specs(model)
  }
}
