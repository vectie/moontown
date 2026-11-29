///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct ProjectionSnapshot {
  town : @core.TownState
  event_count : Int32
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct VisualAgentSnapshot {
  worker_id : String
  worker_name : String
  book_id : String
  book_title : String
  role : String
  status : String
  phase : String
  task_id : String?
  task_title : String?
  run_id : String?
  sprite_key : String
  zone_key : String
  location : String
  destination : String
  behavior : String
  effect : String
  visible_on_overworld : Bool
  message : String
  grid_x : Int32
  grid_y : Int32
  z : Int32
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct VisualBuildingSnapshot {
  book_id : String
  title : String
  zone_key : String
  running_count : Int32
  waiting_count : Int32
  review_count : Int32
  blocked_count : Int32
  completed_count : Int32
  effect : String
  message : String
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct VisualModuleSnapshot {
  module_id : String
  book_id : String
  status : String
  source : String
  running_count : Int32
  waiting_count : Int32
  review_count : Int32
  blocked_count : Int32
  completed_count : Int32
  active_agent_count : Int32
  message : String
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct VisualProjectionSnapshot {
  tick : Int32
  agents : Array[VisualAgentSnapshot]
  buildings : Array[VisualBuildingSnapshot]
  modules : Array[VisualModuleSnapshot]?
  messages : Array[String]
}

///|
#derive(FromJson)
priv struct DaemonJobSnapshot {
  id : String
  kind : String
  interval_seconds : Int32
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct DaemonSnapshot {
  daemon_id : String
  lease_owner : String
  tick_sequence : Int32
  last_heartbeat_event_count : Int32
  active_goal_ids : Array[String]
  jobs : Array[DaemonJobSnapshot]
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct LiveAutonomySnapshot {
  generated_at_ms : String
  tick : Int32
  status : String
  summary : String
  active_worker_count : Int32
  review_count : Int32
  blocked_count : Int32
  accepted_update_count : Int32
  no_change_count : Int32
  failed_count : Int32
  due_goal_count : Int32
  standing_goal_count : Int32
  enabled_standing_goal_count : Int32
  disabled_standing_goal_count : Int32
  planbook_open_count : Int32
  planbook_repair_active_count : Int32
  book_template_request_count : Int32
  pending_book_template_request_count : Int32
  failed_book_template_request_count : Int32
  book_template_request_summary : String
  book_template_latest_event_summary : String
  latest_watcher_summary : String
  visual_projection_path : String
  journal_path : String
  digest_path : String
  planbook_change_log_path : String
  planbook_engineering_digest_path : String
  latest_change_summary : String
  next_actions : Array[String]
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct StandingGoalSnapshot {
  id : String
  title : String
  prompt : String
  target_book_id : String?
  cadence_ticks : Int32
  next_due_tick : Int32
  last_run_tick : Int32?
  enabled : Bool
  source_policy : String
  quality_threshold : Int32
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct WatcherRunRecordSnapshot {
  goal_id : String
  tick : Int32
  target_book_id : String
  decision : String
  delta_score : Int32
  new_source_count : Int32
  checked_sources_count : Int32?
  new_sources_found : Int32?
  accepted_facts_count : Int32?
  rejected_facts_count : Int32?
  wiki_pages_changed_count : Int32?
  book_changed : String?
  detail : String
  task_id : String?
  run_id : String?
  next_due_tick : Int32
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
#derive(FromJson)
priv struct OperatorRequestSnapshot {
  id : String
  status : String
  created_at : String
  title : String
  prompt : String
  target_book_id : String
  cadence_ticks : Int32
  source_policy : String
  quality_threshold : Int32
  standing_goal_id : String
  material_watch : MaterialWatchSnapshot?
}

///|
#derive(FromJson)
priv struct BookTemplateRequestSnapshot {
  status : String
}

///|
#derive(FromJson)
priv struct BookTemplateRequestLedgerSnapshot {
  requests : Array[BookTemplateRequestSnapshot]
}

///|
#derive(FromJson)
priv struct RequestSubmitResult {
  ok : Bool
  request_id : String?
  standing_goal_id : String?
  status : String?
  error : String?
  material_watch : MaterialWatchSnapshot?
}
