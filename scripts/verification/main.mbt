///|
async fn main {
  let args = @env.args()
  guard args.length() >= 5 else {
    fail(
      "Expected a verification task, repository, executable, fixtures and evidence directory",
    )
  }
  let task = args[1]
  let count = match task {
    "claim-comparison" | "goal-stagger" => 5
    "goal-table" => if args.length() == 7 { 7 } else { 6 }
    _ => 6
  }
  guard args.length() == count else {
    fail(task + " received unexpected arguments")
  }
  let root = args[count.min(6) - 1]
  if ["goal-merge", "goal-outlook", "goal-stagger"].contains(task) &&
    @fs.path_exists(root) {
    fail("Output must be a new directory")
  }
  mkdir(root)
  let source = match task {
    "goal-effort" | "table-zones" => args[4]
    "goal-table" => args.get(6).unwrap_or("")
    _ => args[2]
  }
  let probe : Probe = {
    task,
    root,
    source,
    binary: args[3],
    extra: args[4],
    results: [],
    inputs: Map([]),
  }
  match task {
    "table-zones" => probe.table_zones()
    "goal-table" => probe.goal_table()
    "claim-comparison" => probe.claim_comparison()
    "goal-effort" => probe.goal_effort()
    "goal-merge" => probe.goal_merge()
    "goal-stagger" => probe.goal_stagger()
    "goal-outlook" => probe.goal_outlook()
    _ => fail(probe.task)
  }
}
