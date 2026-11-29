// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn civic_execution_score(
  execution : @core.TaskExecutionRecord?,
  policy : CivicExecutionScorePolicy,
  fallback~ : Int32,
) -> Int32 {
  match execution {
    Some(execution) =>
      civic_execution_score_for_status(execution.status, policy)
    None => fallback
  }
}

///|
fn civic_execution_action_label(
  execution : @core.TaskExecutionRecord?,
  phrases : CivicExecutionActionPhrases,
  fallback~ : String,
) -> String {
  civic_execution_stage_label(execution, phrases, fallback~)
}

///|
fn civic_projected_execution_signal_label(
  source : StateSourceKind,
  execution : @core.TaskExecutionRecord?,
  phrases : CivicExecutionSignalPhrases,
  fallback~ : String,
) -> String {
  if source == StateSourceKind::SnapshotFile {
    "Projection bridge"
  } else {
    civic_execution_signal_label(execution, phrases, fallback~)
  }
}

///|
fn civic_execution_score_for_status(
  status : @core.TaskExecutionStatus,
  policy : CivicExecutionScorePolicy,
) -> Int32 {
  match civic_execution_stage(status) {
    @ui.Packet => policy.packet
    @ui.Running => policy.running
    @ui.Persisting => policy.persisting
    @ui.Review => policy.review
    @ui.Acceptance => policy.review
    @ui.Completed => policy.completed
    @ui.Recovery => policy.recovery
  }
}

///|
fn civic_signal_phrases(
  packet~ : String = "Dispatching",
  running~ : String,
  persisting~ : String,
  review~ : String,
  completed~ : String,
  recovery~ : String = "Needs recovery",
) -> CivicExecutionSignalPhrases {
  { packet, running, persisting, review, completed, recovery, }
}

///|
fn civic_execution_signal_label(
  execution : @core.TaskExecutionRecord?,
  phrases : CivicExecutionSignalPhrases,
  fallback~ : String,
) -> String {
  civic_execution_stage_label(execution, phrases, fallback~)
}

///|
fn civic_task_prompt_or_projected_fallback(
  source : StateSourceKind,
  task : @core.TownTask?,
  projection_fallback~ : String,
  fallback~ : String,
) -> String {
  civic_task_prompt_or_fallback(
    task,
    fallback=if source == StateSourceKind::SnapshotFile {
      projection_fallback
    } else {
      fallback
    },
  )
}

///|
fn civic_projected_execution_stage_label(
  source : StateSourceKind,
  execution : @core.TaskExecutionRecord?,
  phrases : CivicExecutionStagePhrases,
  projection_fallback~ : String,
  fallback~ : String,
) -> String {
  if source == StateSourceKind::SnapshotFile {
    projection_fallback
  } else {
    civic_execution_stage_label(execution, phrases, fallback~)
  }
}

///|
type CivicExecutionActionPhrases = CivicExecutionStagePhrases

///|
type CivicExecutionSignalPhrases = CivicExecutionStagePhrases

///|
fn civic_task_prompt_or_fallback(
  task : @core.TownTask?,
  fallback~ : String,
) -> String {
  match task {
    Some(task) => task.prompt
    None => fallback
  }
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-struct_never_constructed")
priv struct CivicExecutionScorePolicy {
  packet : Int32
  running : Int32
  persisting : Int32
  review : Int32
  completed : Int32
  recovery : Int32
}

///|
fn civic_execution_stage_label(
  execution : @core.TaskExecutionRecord?,
  phrases : CivicExecutionStagePhrases,
  fallback~ : String,
) -> String {
  match execution {
    Some(execution) =>
      civic_execution_stage_label_for_status(execution.status, phrases)
    None => fallback
  }
}

///|
fn civic_execution_stage_label_for_status(
  status : @core.TaskExecutionStatus,
  phrases : CivicExecutionStagePhrases,
) -> String {
  match civic_execution_stage(status) {
    @ui.Packet => phrases.packet
    @ui.Running => phrases.running
    @ui.Persisting => phrases.persisting
    @ui.Review => phrases.review
    @ui.Acceptance => "Acceptance pending"
    @ui.Completed => phrases.completed
    @ui.Recovery => phrases.recovery
  }
}

///|
fn civic_execution_stage(
  status : @core.TaskExecutionStatus,
) -> @ui.ExecutionViewStage {
  @ui.execution_view_stage_for_status(status)
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-struct_never_constructed")
priv struct CivicExecutionStagePhrases {
  packet : String
  running : String
  persisting : String
  review : String
  completed : String
  recovery : String
}
