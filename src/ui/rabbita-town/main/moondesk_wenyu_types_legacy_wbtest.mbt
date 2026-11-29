// Retained compatibility helpers used only by white-box regressions.

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct WenyuModuleRuntimeState {
  status_class : String
  status_label : String
  source_label : String
  detail : String
  running_count : Int32
  waiting_count : Int32
  review_count : Int32
  blocked_count : Int32
  completed_count : Int32
  visible_agent_count : Int32
  issue_count : Int32
}
