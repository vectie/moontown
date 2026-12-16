///|
/// The owner may compare the frozen inputs of newly authored and reused
/// diagnostics. Only verified metadata goes back to the conversation.
fn input_ref(
  row : Json,
  who : String,
  day : String,
) -> (String, String, String, String)? {
  guard row
    is {
      "by": String(by),
      "day": String(d),
      "folder": String(folder),
      "public": {
        "id": String(id),
        "status": "report"
        | "tool"
        | "reused",
        "measurement": data,
        ..
      },
      ..
    } &&
    who == by &&
    d == day else {
    return None
  }
  match data {
    { "mode": "code", "digest": String(key), "result": String(output), .. }
    | { "mode": "reuse", "version": String(key), "result": String(output), .. } =>
      Some((id, folder, key, output))
    _ => None
  }
}

///|
fn input_tip(log : Array[Json], who : String, day : String) -> String {
  for j in 0..<log.length() {
    if input_ref(log[log.length() - 1 - j], who, day) is Some((id, _, _, _)) {
      return id
    }
  }
  ""
}

///|
async fn thread_inputs(
  root : String,
  log : Array[Json],
  who : String,
  day : String,
) -> Json {
  let snapshots = Map([])
  let out : Array[Json] = []
  for item in log {
    guard input_ref(item, who, day) is Some((id, folder, tool, output)) else {
      continue
    }
    let dir = root + "/commons/" + folder
    let proof = method_sample(root, dir, day, tool, output, snapshots)
    guard proof is { "raw_sha256": String(key), "signals": signals, .. } else {
      continue
    }
    out.push({
      "id": id,
      "verified_input": { "raw_sha256": key, "as_of": day, "signals": signals },
    })
  }
  Json::array(out)
}
