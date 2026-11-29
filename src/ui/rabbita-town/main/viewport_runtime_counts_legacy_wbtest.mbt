// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn ExecutionCountSummary::active_run_flow(
  self : ExecutionCountSummary,
) -> Int32 {
  self.running + self.run_confirmed
}

///|
fn ExecutionCountSummary::issue_count(self : ExecutionCountSummary) -> Int32 {
  self.stale + self.failed
}

///|
fn execution_status_needs_attention(status : @core.TaskExecutionStatus) -> Bool {
  status == Failed || status == Stale || status == ReviewQueued
}
