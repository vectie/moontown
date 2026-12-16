///|
/// Isolated copies of two publicly submitted experiences. Same blind task,
/// fresh process for every condition including the retry. Nobody sees labels.
async fn individual(root : String, name : String) -> Json {
  guard name.has_prefix("individual-") else { fail("Wrong split") }
  let packet = verified(root, name)
  let task = comparison_task(packet)
  guard read(root + "/comparison/history-0/B/drafts.json") is Array(first) &&
    read(root + "/comparison/history-1/B/drafts.json") is Array(second) &&
    first.length() == 9 &&
    second.length() == 9 else {
    fail("Need non-participating historical copies")
  }
  let memories : Array[Json] = []
  for i in 0..<2 {
    let experience = permitted(
      public_draft(i, if i == 0 { first[i] } else { second[i] }, false),
      ["method", "question", "rival", "test", "evidence"],
    )
    guard !field(experience, "method").is_blank() else {
      fail("Need two independent public histories")
    }
    memories.push(experience)
  }
  let notes : Array[Json] = []
  let base = root + "/individual/" + name
  let labels = ["original", "retry", "remove", "swap", "restore"]
  for i in 0..<2 {
    for label in labels {
      let memory = match label {
        "remove" => Json::null()
        "swap" => memories[1 - i]
        _ => memories[i]
      }
      let response = consult(
        base,
        i.to_string() + "-" + label,
        task +
        "可选择使用隔离副本的先前经历。" +
        memory.stringify(),
      )
      notes.push(extract(response))
    }
  }
  let key = verified(root, name, key=true)
  let contrasts : Array[Json] = []
  for idx, proposal in notes {
    let i = idx / 5
    let signature = permitted(proposal, ["question", "method", "test"])
    let anchor = permitted(notes[i * 5], ["question", "method", "test"])
    contrasts.push({
      "resident": i,
      "condition": labels[idx % 5],
      "choice": signature,
      "exact_repeat": signature == anchor &&
      !field(proposal, "method").is_blank(),
      "score": grade_update(key, notes[i * 5], proposal),
    })
  }
  let out : Json = {
    "conditions": contrasts,
    "pack": name,
    "independent_problems": 1,
    "conclusion": "pending_review",
  }
  seal(base + "/comparison.json", out)
  out
}

///|
async fn ablation(
  root : String,
  pack : String,
  arm : String,
  actor : Int32,
) -> Json {
  guard safe_name(pack) && arm is ("C" | "D") && actor >= 0 && actor < 9 else {
    fail("Require a collaborative arm and participant")
  }
  let folder = root + "/comparison/" + pack + "/" + arm
  guard @fs.exists(root + "/comparison/" + pack + "/score.json") else {
    fail("Score first")
  }
  let original = read(folder + "/blind.json")
  let repeat = arm_trial(root, pack, arm, omit=actor)
  let target = folder + "/ablate-" + actor.to_string()
  let changed = read(target + "/blind.json")
  let truth = verified(root, pack, key=true)
  let comparison : Json = {
    "actor": actor,
    "original": grade_update(truth, Json::null(), original),
    "withdrawn": grade_update(truth, original, changed),
    "replay": permitted(repeat, ["requests", "elapsed_ms", "failed"]),
  }
  seal(target + "/difference.json", comparison)
  comparison
}
