///|
/// Only an explicitly budgeted local worker may run this pilot. No cluster
/// endpoint or live model credentials are loaded by this adapter.
fn place(data : Json) -> Json raise {
  guard data
    is {
      "id": String(id),
      "memory_mib": Number(m, ..),
      "time_ms": Number(t, ..),
      "licensed": true,
      "node": "local-cpu",
      ..
    } &&
    m > 0 &&
    m <= 65536 &&
    t > 0 &&
    t <= 3600000 else {
    fail("Requires a local compute grant")
  }
  let model = "evolution-linear-v1"
  let node : @scheduler.NodeSnapshot = {
    node_id: "local-cpu",
    cx7_peer: "",
    state: Active,
    architecture: "cpu",
    memory_free_mib: m.to_int(),
    runtimes: ["moonbit-native"],
    licensed_models: [model],
    ready_models: [model],
    allowed_data_classes: [Confidential],
    warm_models: [],
    queue_depth: 0,
    reliability_per_mille: 1000,
    accelerator_utilization_per_mille: 0,
  }
  let request : @scheduler.PlacementRequirements = {
    workload_id: id,
    model_key: model,
    architecture: "cpu",
    memory_mib: 128,
    runtime: "moonbit-native",
    data_class: Confidential,
    deadline_unix_ms: 1L + t.to_int64(),
    now_unix_ms: 1L,
    estimated_runtime_ms: 100L,
    multi_node: false,
    topology_profile: None,
  }
  let policy : @scheduler.ScorePolicy = {
    version: "local-pilot-1",
    warm_model_weight: 1,
    headroom_weight: 1,
    queue_weight: 1,
    reliability_weight: 1,
    utilization_weight: 1,
    validated_topology_profiles: [],
  }
  ToJson::to_json(@scheduler.place([node], request, policy))
}

///|
async fn main {
  guard @env.args() is [_, op, file] else {
    fail("place GRANT | prepare DRAFT")
  }
  let data = @json.parse(@fs.read_file(file).text(), reject_duplicate_keys=true)
  let result : Json = match op {
    "place" => place(data)
    "prepare" => {
      let draft : @plan_workbench.Draft = @json.from_json(data)
      let review = @plan_workbench.task_handoff(draft, "consider")
      {
        "status": "pending_project_review",
        "review": review,
        "approved": false,
      }
    }
    _ => fail("Unknown operation")
  }
  println(result.stringify())
}
