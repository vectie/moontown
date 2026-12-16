///|
fn safe_name(name : String) -> Bool {
  name.length() is (1..<=160) &&
  !name.contains("..") &&
  name
  .iter()
  .all(c => c is ('a'..<='z' | 'A'..<='Z' | '0'..<='9' | '-' | '_' | '.'))
}

///|
fn suite(book : String) -> String {
  book + "/.moonsuite/products"
}

///|
fn version_root(book : String) -> String {
  suite(book) + "/moontown/capabilities"
}

///|
fn version_link(id : String, revision : String, body : Json) -> Json {
  {
    "record_id": id,
    "record_version": revision,
    "record_digest": "sha256:" + digest(body.stringify()),
  }
}

///|
async fn publish_plan(book : String, source : Json) -> Json {
  let plan : @experiment.CapabilityExperimentPlan = @json.from_json(source)
  @experiment.validate_capability_experiment_plan(plan)
  guard safe_name(plan.scope_id) && safe_name(plan.experiment_id) else {
    fail("Invalid capability identity")
  }
  let base = version_root(book) + "/plans"
  dir(base)
  let data = ToJson::to_json(plan)
  seal(base + "/" + digest(data.stringify()) + ".json", data)
  version_link(plan.experiment_id, "1", data)
}

///|
async fn active_version(book : String, scope : String) -> Json {
  guard safe_name(scope) else { fail("Invalid scope") }
  let p = read(suite(book) + "/moonflow/capabilities/" + scope + ".json")
  guard p
    is {
      "contract_version": "moonflow.capability_loop.v1",
      "scope_id": String(actual),
      "activation_id": String(id),
      "activation_reviewer_id": String(who),
      "activation_reviewer_authority_ref": String(auth),
      ..
    } &&
    scope == actual &&
    !id.is_blank() &&
    !who.is_blank() &&
    !auth.is_blank() else {
    fail("Unreviewed activation or mismatched scope")
  }
  p
}

///|
/// Resolve the plan by its immutable reference. Flow observations have no
/// experiment column, so bind inside this exact activation before evaluation.
fn score_version(projection : Json, body : Json) -> Json raise {
  let plan : @experiment.CapabilityExperimentPlan = @json.from_json(body)
  @experiment.validate_capability_experiment_plan(plan)
  guard projection
    is {
      "contract_version": "moonflow.capability_loop.v1",
      "activation_id": String(id),
      "scope_id": String(scope),
      "rollout_mode": "canary",
      "status": "active",
      "activated_at": stamp,
      "experiment": link,
      "old_capability": old,
      "new_capability": next,
      "challenger_participant_ids": people,
      "max_observations": limit,
      "observations": Array(rows),
      ..
    } &&
    !id.is_blank() &&
    scope == plan.scope_id &&
    link == version_link(plan.experiment_id, "1", body) &&
    old == ToJson::to_json(plan.baseline_capability) &&
    next == ToJson::to_json(plan.challenger_capability) &&
    old != next &&
    people == ToJson::to_json(plan.challenger_participant_ids) else {
    fail("Activation does not match the versioned plan")
  }
  let bound : Int32 = @json.from_json(limit)
  let activation_time : Int64 = @json.from_json(stamp)
  guard activation_time >= 0 && rows.length() <= bound else {
    fail("Invalid activation bounds")
  }
  let observations : Array[@experiment.CapabilityExperimentObservation] = []
  let ids : Map[String, Json] = Map([])
  let outcomes : Set[String] = Set([])
  let mut at = activation_time
  for row in rows {
    guard row is Object(fields) && !fields.contains("experiment_id") else {
      fail("Ambiguous experiment binding")
    }
    let data = fields.copy()
    data["experiment_id"] = Json::string(plan.experiment_id)
    let item : @experiment.CapabilityExperimentObservation = @json.from_json(
      Json::object(data),
    )
    guard item.recorded_at >= activation_time else {
      fail("Observation predates activation")
    }
    if ids.get(item.observation_id) is Some(prior) {
      guard row == prior else { fail("Conflicting redelivery") }
      continue
    }
    guard !outcomes.contains(item.outcome.record_digest) else {
      fail("Repeated outcome under different identifiers")
    }
    outcomes.insert(item.outcome.record_digest)
    ids[item.observation_id] = row
    observations.push(item)
    at = at.max(item.recorded_at)
  }
  observations.sort_by((a, b) => a.observation_id.compare(b.observation_id))
  let result = @experiment.evaluate_capability_experiment(
    plan,
    observations[:],
    evaluated_at=at,
  )
  let input : Json = {
    "activation": id,
    "activated_at": stamp,
    "plan": link,
    "scope": scope,
    "observations": observations,
  }
  { "input": input, "key": digest(input.stringify()), "result": result }
}

///|
async fn evaluate_version(book : String, scope : String) -> Json {
  let projection = active_version(book, scope)
  guard projection
    is {
      "experiment": { "record_digest": String(reference), .. },
      "status": String(status),
      ..
    } &&
    reference.has_prefix("sha256:") &&
    reference.length() == 71 &&
    safe_name(reference[7:].to_owned()) else {
    fail("Bad plan reference")
  }
  if status != "active" {
    return { "status": status, "pending": false }
  }
  let plan = read(
    version_root(book) + "/plans/" + reference[7:].to_owned() + ".json",
  )
  let record = score_version(projection, plan)
  guard record is { "key": String(hash), "result": result, .. } else {
    fail("Missing result")
  }
  let output = version_root(book) + "/evaluations/" + scope
  dir(output)
  let path = output + "/" + hash + ".json"
  let replay = @fs.exists(path)
  seal(path, record)
  {
    "status": "active",
    "key": hash,
    "replayed": replay,
    "result": result,
    "experiment_outcome": version_link(hash, "1", record),
  }
}

///|
async fn sweep(book : String) -> Json {
  let folder = suite(book) + "/moonflow/capabilities"
  let summaries : Array[Json] = []
  if @fs.exists(folder) {
    for item in @fs.readdir(folder) {
      if !item.has_suffix(".json") {
        continue
      }
      let scope = item[:item.length() - 5].to_owned()
      let event = evaluate_version(book, scope) catch {
        e => ({ "status": "unresolved", "reason": e.to_string() } : Json)
      }
      summaries.push({ "scope": scope, "evaluation": event })
    }
  }
  Json::array(summaries)
}

///|
/// The owner records the named approval separately in a Book. A
/// recommendation alone has no authority to change the routed capability.
async fn settle(book : String, scope : String, review : Json) -> Json {
  let before = active_version(book, scope)
  guard review
    is {
      "settlement_id": String(id),
      "scope_id": String(s),
      "reviewer_id": String(who),
      "reviewer_authority_ref": String(reference),
      "decision": String(action),
      "experiment_outcome": record,
      "review_evidence": evidence,
      ..
    } &&
    safe_name(id) &&
    s == scope &&
    !who.is_blank() &&
    !reference.is_blank() else {
    fail("Named settlement required")
  }
  if before is { "settlement": prior, .. } && prior == review {
    return before
  }
  let auth = read(version_root(book) + "/reviews/" + id + ".json")
  guard auth
    is {
      "reviewer_id": String(owner),
      "authority_ref": String(grant),
      "scope_id": String(bound),
      "authorized": true,
      "experiment_outcome": choice,
      "decision": String(approved),
      "activation_id": String(target),
      ..
    } &&
    who == owner &&
    grant == reference &&
    scope == bound &&
    choice == record &&
    action == approved &&
    evidence == version_link(id, "1", auth) &&
    before is { "activation_id": String(active), .. } &&
    active == target else {
    fail("Review is not bound to this decision")
  }
  if before
    is {
      "status": "promoted",
      "settlement": { "experiment_outcome": last, .. },
      ..
    } {
    guard action == "rollback" && last == record else {
      fail("Rollback must cite prior promotion")
    }
  } else {
    guard evaluate_version(book, scope)
      is {
        "experiment_outcome": actual,
        "result": { "recommendation": String(allowed), .. },
        ..
      } &&
      actual == record &&
      (action == "hold" || action == "rollback" || allowed == action) else {
      fail("Stale or unsupported recommendation")
    }
  }
  let folder = version_root(book) + "/decisions"
  dir(folder)
  let path = folder + "/" + id + ".json"
  seal(path, review)
  guard active_version(book, scope) == before else {
    fail("Activation changed during review")
  }
  let result = @integration.run_json(setting("MOONTOWN_MOONFLOW_BIN"), [
    "settle-capability", book, scope, path,
  ])
  guard active_version(book, scope) == result &&
    result is { "settlement": saved, .. } &&
    saved == review else {
    fail("Settlement not recorded")
  }
  result
}

///|
/// Pin both independently selected references to one immutable task. A
/// retried task keeps its original choice even across promotion or rollback.
async fn select_task(
  book : String,
  scope : String,
  person : String,
  job : String,
  input : Json,
) -> Json {
  guard safe_name(job) && safe_name(scope) && !person.is_blank() else {
    fail("Bad task")
  }
  let base = version_root(book) + "/tasks/" + scope
  dir(base)
  let path = base + "/" + job + ".json"
  let hash = digest(input.stringify())
  if @fs.exists(path) {
    let prior = read(path)
    guard prior is { "participant": String(p), "input": String(k), .. } &&
      p == person &&
      hash == k else {
      fail("Changed task")
    }
    return prior
  }
  let projection = active_version(book, scope)
  let flow = @integration.run_json(setting("MOONTOWN_MOONFLOW_BIN"), [
    "resolve-capability", book, scope, person,
  ])
  let selected = @integration.run_json(
    setting("MOONTOWN_MOONCLAW_SESSION_BIN"),
    ["resolve-capability", book, scope, person],
  )
  guard flow
    is {
      "activation_id": String(id),
      "assignment": arm,
      "selected_capability": capability,
      "experiment": plan,
      ..
    } &&
    selected
    is {
      "activation_id": String(a),
      "assignment": role,
      "selected_capability": tool,
      "experiment": trial,
      "participant_id": String(p),
      "scope_id": String(s),
      ..
    } &&
    s == scope &&
    p == person &&
    id == a &&
    arm == role &&
    capability == tool &&
    plan == trial &&
    projection == active_version(book, scope) else {
    fail("Flow and Claw disagree on selection")
  }
  let out : Json = {
    "job": job,
    "participant": person,
    "input": hash,
    "scope": scope,
    "activation": id,
    "selected": selected,
    "flow": flow,
  }
  seal(path, out)
  out
}

///|
async fn observe_task(
  book : String,
  scope : String,
  job : String,
  observation : Json,
) -> Json {
  guard safe_name(scope) && safe_name(job) else { fail("Bad task") }
  let path = version_root(book) + "/tasks/" + scope + "/" + job
  let task = read(path + ".json")
  guard task
    is {
      "activation": String(active),
      "participant": person,
      "selected": { "assignment": arm, "selected_capability": capability, .. },
      ..
    } &&
    observation
    is {
      "scope_id": String(s),
      "observation_id": String(key),
      "participant_id": p,
      "assignment": a,
      "capability": m,
      ..
    } &&
    s == scope &&
    key == job &&
    p == person &&
    a == arm &&
    m == capability else {
    fail("Wrong selected task")
  }
  let projection = active_version(book, scope)
  guard projection
    is { "activation_id": String(id), "observations": Array(rows), .. } &&
    id == active else {
    fail("Stale task")
  }
  for row in rows {
    if row is { "observation_id": String(k), .. } && k == job {
      guard row == observation else { fail("Conflicting observation") }
      return row
    }
  }
  let source = path + ".observation.json"
  seal(source, observation)
  let result = @integration.run_json(setting("MOONTOWN_MOONFLOW_BIN"), [
    "observe-capability", book, scope, source,
  ])
  guard result is { "observations": Array(events), .. } &&
    events.contains(observation) &&
    active_version(book, scope) == result else {
    fail("Observation not stored")
  }
  observation
}
