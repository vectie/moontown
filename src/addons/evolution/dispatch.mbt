///|
/// A method candidate is content-addressed. The reviewed Flow activation
/// authorises dispatch, publication alone cannot route a job.
async fn catalog(book : String, artifact : Json) -> Json {
  guard artifact
    is {
      "method": String(id),
      "revision": String(rev),
      "source": String(src),
      "observation": String(origin),
      "review": String(review),
      ..
    } &&
    safe_name(id) &&
    safe_name(rev) &&
    !origin.is_blank() &&
    !src.is_blank() &&
    !review.is_blank() else {
    fail("Incomplete method provenance")
  }
  let reference = version_link(id, rev, artifact)
  let folder = version_root(book) + "/artifacts"
  dir(folder)
  let doc = remember(book, folder, artifact)
  seal(folder + "/" + digest(artifact.stringify()) + ".json", {
    "method": artifact,
    "wiki": doc,
  })
  reference
}

///|
async fn execute_method(
  book : String,
  scope : String,
  who : String,
  task : String,
  work : Json,
) -> Json {
  guard work is { "materials": data, "reference": truth, "at": stamp, .. } &&
    truth is Object(key) &&
    data is { "initial": Object(cases), .. } &&
    cases.length() > 0 &&
    cases.length() == key.length() &&
    cases.keys().all(k => key.contains(k)) else {
    fail("Need a separate reference for every case")
  }
  let pin = select_task(book, scope, who, task, work)
  guard pin
    is {
      "activation": String(active),
      "selected": {
        "assignment": arm,
        "selected_capability": {
          "record_digest": String(hash),
          "record_id": String(id),
          "record_version": String(rev),
          ..
        } as selected,
        ..
      },
      ..
    } &&
    hash.has_prefix("sha256:") &&
    hash.length() == 71 &&
    safe_name(hash[7:].to_owned()) else {
    fail("Invalid artifact")
  }
  let base = version_root(book)
  let body = read(base + "/artifacts/" + hash[7:].to_owned() + ".json")
  guard body
    is {
      "method": {
        "source": String(source),
        "method": String(name),
        "revision": String(revision),
        ..
      } as artifact,
      "wiki": wiki,
      ..
    } &&
    id == name &&
    rev == revision &&
    selected == version_link(id, rev, artifact) else {
    fail("Changed method")
  }
  let path = base + "/tasks/" + scope + "/" + task
  let result_path = path + "/execution.json"
  let state = active_version(book, scope)
  if @fs.exists(result_path) {
    let completed = read(result_path)
    guard completed is { "selected": p, "observation": row, .. } && p == pin else {
      fail("Invalid saved execution")
    }
    if state is { "status": "active", "activation_id": String(a), .. } &&
      a == active {
      ignore(observe_task(book, scope, task, row))
    }
    return completed
  }
  guard state is { "activation_id": String(a), "status": String(status), .. } &&
    a == active &&
    (
      status == "active" ||
      (status == "promoted" && arm is "challenger") ||
      (status == "rolled_back" && arm is "baseline")
    ) else {
    fail("Cannot start work using an obsolete assignment")
  }
  let result = supervised_check(path, data, source)
  let score = grade_update(truth, Json::null(), result)
  let outcome : Json = {
    "answers": result,
    "materials": digest(data.stringify()),
    "wiki": wiki,
  }
  let evaluation : Json = { "key": digest(truth.stringify()), "grade": score }
  let event : Json = {
    "observation_id": task,
    "scope_id": scope,
    "participant_id": who,
    "assignment": arm,
    "capability": selected,
    "outcome": version_link(task, "1", outcome),
    "reward_evidence": version_link(task + "-review", "1", evaluation),
    "accepted": score is { "missing": 0, "failed": 0, .. },
    "recorded_at": stamp,
  }
  let complete : Json = {
    "selected": pin,
    "outcome": outcome,
    "review": evaluation,
    "observation": event,
  }
  seal(result_path, complete)
  if status == "active" {
    ignore(observe_task(book, scope, task, event))
  }
  complete
}
