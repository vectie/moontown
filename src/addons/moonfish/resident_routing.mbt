///|
/// Optional split for the live station only. An operator must qualify the
/// dedicated MoonGate listener first. These are requested deployment names,
/// not proof that any particular inference or KV backend served a request.
priv struct LocalResearch {
  model : String
  endpoint : String
}

///|
fn local_research(roles : Json) -> LocalResearch? raise {
  guard roles is { "local": runtime, .. } else { return None }
  guard runtime
    is {
      "engine": "lunaflux",
      "cache": "lunacake",
      "fallback": false,
      "gateway": String(endpoint),
      "model": String(model),
      ..
    } &&
    roles
    is {
      "thinking": String(thinking),
      "coding": String(coding),
      "emergence": String(idea),
      ..
    } &&
    coding == model &&
    thinking == model &&
    !model.is_blank() &&
    !model.to_lower().has_prefix("gpt-") &&
    (idea == model || idea.has_prefix("gpt-")) else {
    fail(
      "Hybrid research requires a dedicated LunaFlux + LunaCake route without fallback",
    )
  }
  Some({ model, endpoint, })
}

///|
fn local_only(roles : Json) -> Bool raise {
  local_research(roles) is Some(pool) &&
  roles is { "emergence": String(model), .. } &&
  model == pool.model
}

///|
/// An interrupted wake already has a sealed model and may have partial
/// outputs. Keep it for inspection, and reopen the owner's question on a
/// separate serial. A published result must instead finish from its receipt.
async fn cutover_wake(h : Habitat, s : Life, day : String) -> Life {
  guard local_only(h.roles) &&
    s.status is ("working" | "retry") &&
    !s.folder.is_empty() else {
    return s
  }
  let dir = h.root + "/commons/" + s.folder
  guard @fs.exists(dir + "/roles.json") else { return s }
  let old = read_daily(dir + "/roles.json")
  if old is { "emergence": String(name), .. } &&
    local_listener(h.roles, name) is Some(endpoint) &&
    local_listener(old, name) == Some(endpoint) {
    return s
  }
  guard !h.log.any(row => row is { "folder": String(id), .. } && id == s.folder) else {
    fail("Finish published research before route change")
  }
  let next = begin_wake(s, s.reason, day, h.log.length())
  daily_dir(h.root + "/commons/" + next.folder)
  persist(
    h.root + "/commons/" + next.folder + "/predecessor.json",
    ({ "interrupted": s.folder, "reason": "model_change" } : Json).stringify(),
  )
  next
}

///|
fn local_listener(roles : Json, selected : String) -> String? raise {
  match local_research(roles) {
    Some(pool) if selected == pool.model => Some(pool.endpoint)
    _ => None
  }
}

///|
/// Decide where a question runs, never what a resident will study.
/// A new direction chosen by the resident can request a strategic decision.
fn strategic_wake(reason : String, new_question : Bool) -> Bool {
  reason is ("close" | "inquiry" | "explore" | "scout" | "question") ||
  (reason == "followup" && new_question)
}

///|
/// Called under the reservation lock. Seal the route before saving the
/// working cursor. Retry the same job on the same model even after midnight.
async fn reserve_research(h : Habitat, s : Life, resumed : Bool) -> Bool {
  guard local_research(h.roles) is Some(pool) else {
    return resumed || charge_decision(h, s.folder)
  }
  let dir = h.root + "/commons/" + s.folder
  let path = dir + "/roles.json"
  if @fs.exists(path) {
    let prior = read_daily(path)
    guard local_research(prior) is Some(old) &&
      old.model == pool.model &&
      old.endpoint == pool.endpoint else {
      fail("Drain outstanding research before changing the local route")
    }
    return true
  }
  let fresh = if s.reason == "followup" {
    let state = threads(h.root, s.name)
    state.heads.get(state.active) is Some({ next: "new", .. })
  } else {
    false
  }
  let strategic = strategic_wake(s.reason, fresh)
  let cloud = !local_only(h.roles) && strategic && charge_decision(h, s.folder)
  guard h.roles is Object(fields) else { fail("Missing research models") }
  let frozen = fields.copy()
  if !cloud {
    frozen["emergence"] = Json::string(pool.model)
  }
  frozen["strategic"] = Json::boolean(strategic)
  daily_dir(dir)
  resident_write(path, Json::object(frozen).stringify())
  true
}

///|
async fn research_limit(
  root : String,
  day : String,
  limit : Int32,
  hybrid : Bool,
) -> Int32 {
  if hybrid {
    limit.min(research_budget(None))
  } else {
    decision_ceiling(root, day, limit)
  }
}

///|
/// MoonClaw requires a same-model predecessor. Recover an existing Book
/// question on an open turn when the engine changes, never relabel a turn.
async fn compatible_history(
  root : String,
  s : Life,
  head : ResearchHead,
) -> Bool {
  let roles = root + "/commons/" + s.folder + "/roles.json"
  if !@fs.exists(roles) {
    return available_history(root, s.name, head)
  }
  guard read_daily(roles) is { "emergence": String(model), .. } else {
    fail("Missing session route")
  }
  available_history(root, s.name, head, model~)
}

///|
/// Replay today's pre-split decisions without executing a task. A followup
/// that opened without a Book predecessor is a proxy for an explicit "new".
/// Count packets separately from decisions and never read completion text.
async fn preview_routes(root : String) -> Json {
  let day = decision_day(root)
  let base = root + "/commons"
  let keys : Array[String] = @json.from_json(
    read_daily(base + "/live/budget-" + day + ".json"),
  )
  let triggers : Map[String, Int32] = Map([])
  let mut cloud = 0
  let mut routine = 0
  let mut coding = 0
  let mut missing = 0
  let mut new_questions = 0
  for key in keys {
    if key.has_prefix("nomination-") {
      cloud += 1
      continue
    }
    guard key.has_prefix("wake-") && !key.contains("/") else {
      fail("Not a wake ledger")
    }
    let dir = base + "/" + key
    let roles = dir + "/roles.json"
    if @fs.exists(roles) && local_research(read_daily(roles)) is Some(_) {
      fail(
        "Hybrid decisions already active. Only a complete pre-split ledger can be replayed.",
      )
    }
    let path = dir + "/context.json"
    let ctx = if @fs.exists(path) { read_daily(path) } else { Json::null() }
    guard ctx is { "wake": { "reason": String(reason), .. }, .. } else {
      missing += 1
      continue
    }
    triggers[reason] = triggers.get(reason).unwrap_or(0) + 1
    let fresh = reason == "followup" &&
      ctx is { "thread": { "mode": "open", "record": Null, .. }, .. }
    if fresh {
      new_questions += 1
    }
    if strategic_wake(reason, fresh) {
      cloud += 1
    } else {
      routine += 1
    }
    for name in @fs.readdir(dir) {
      if coding_task(name) && @fs.exists(dir + "/" + name + "/question.txt") {
        coding += 1
      }
    }
  }
  {
    "mode": "offline_estimate",
    "day": day,
    "decisions": keys.length(),
    "strategic_candidates": cloud,
    "routine": routine,
    "unclassified": missing,
    "new_followup_estimate": new_questions,
    "coding_packets": coding,
    "triggers": triggers,
  }
}

///|
fn coding_task(id : String) -> Bool {
  id.has_prefix("implement-") ||
  id.has_prefix("fix-score-") ||
  id.has_prefix("repair-")
}
