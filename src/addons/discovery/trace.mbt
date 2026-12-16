///|
/// One transport, two independent observations. No fallback to chronology,
/// provider order or session identity. Keep prices, user IDs and headers out.
pub fn trace_join(
  claw : Json,
  logs : Array[Json],
  expected : String,
  used : Set[String],
) -> Json raise {
  guard claw
    is {
      "schema": "moonclaw.round.v1",
      "roundKey": String(key),
      "requestSha256": String(hash),
      "model": String(requested),
      ..
    } &&
    key.length() == 36 &&
    hash.length() == 64 &&
    hash.iter().all(c => c is ('a'..<='f' | '0'..<='9')) &&
    expected == "moongate/" + requested else {
    fail("Invalid MoonClaw trace")
  }
  let matches = logs.filter(row => {
    row is { "route": { "roundKey": String(id), .. }, .. } && id == key
  })
  guard matches
    is [
      {
        "app_type": "openclaw",
        "request_id": String(request),
        "request_model": String(selector),
        "model": String(actual),
        "status_code": 200,
        "latency_ms": Number(ms, ..),
        "route": {
          "requestSha256": String(body),
          "outcome": "completed",
          "sentModel": String(sent),
          ..
        },
        ..
      },
    ] &&
    !request.is_empty() &&
    selector == requested &&
    actual == requested &&
    sent == requested &&
    body == hash &&
    !used.contains(key) &&
    !used.contains(request) else {
    fail("Missing, reused or mismatched MoonGate evidence for " + key)
  }
  used.insert(key)
  used.insert(request)
  {
    "round": key,
    "request": request,
    "request_sha256": hash,
    "latency_ms": ms.to_int(),
  }
}

///|
/// A missing or ambiguous trace does not interrupt a research job. Only a
/// receipt frozen with its forecast can be promoted to a training candidate.
async fn trace_artifact(dir : String, work : Work) -> String? {
  let path = dir + "/trace-" + work.attempts.to_string()
  guard @fs.exists(path) &&
    @fs.readdir(path) is [name] &&
    name.has_suffix(".json") &&
    @fs.file_size(path + "/" + name) < 2048L else {
    return None
  }
  Some(
    "trace:" + digest(work.key + "\n" + @fs.read_file(path + "/" + name).text()),
  )
}

///|
async fn trace_receipt(
  dir : String,
  work : Work,
  gate : Gateway,
  logs : Array[Json],
  used : Set[String],
) -> Json {
  let path = dir + "/trace-" + work.attempts.to_string()
  guard work.attempts > 0 &&
    @fs.exists(path) &&
    @fs.readdir(path) is [name] &&
    name.has_suffix(".json") else {
    fail("Expected one trace for the settled attempt of " + work.key)
  }
  let row = @json.parse(
    @fs.read_file(path + "/" + name).text(),
    reject_duplicate_keys=true,
  )
  guard row is { "roundKey": String(key), .. } && name == key + ".json" else {
    fail("Changed trace receipt")
  }
  trace_join(row, logs, gate.model, used)
}

///|
/// Reconstruct the exact pre-outcome task, then check against the accepted
/// forecast and cached MoonProj receipts. Never execute a missing assignment.
async fn trace_example(
  root : String,
  state : Journal,
  gate : Gateway,
  study : Study,
  entry : Entry,
  sources : Array[Observation],
  latest : Array[Contact],
  panel : Panel,
  logs : Array[Json],
  used : Set[String],
) -> Json {
  guard sources.iter().find_first(p => p.book_id == entry.owner) is Some(own) &&
    state.work.iter().find_first(w => w.key == entry.key) is Some(work) &&
    work.mode == "research" &&
    work.stage == "review" &&
    work.parent == Some(study.token()) &&
    work.receiver == entry.owner &&
    work.receipt == entry.receipt &&
    !work.receipt.is_empty() else {
    fail("Missing committed forecast")
  }
  let input : Inquiry = {
    receiver: entry.owner,
    observations: [own, ..sources.filter(p => p.book_id != entry.owner)],
  }
  guard circle_key(input, "research", state.keepers, parent=work.parent) ==
    work.key else {
    fail("Research scope changed")
  }
  let dir = root + "/" + work.key
  let run = job_dir(dir + "/workspace", work.key)
  let prompt = research_prompt(study, input, latest)
  let answer = ToJson::to_json(entry.forecast)
  guard model_matches(run, gate) &&
    @json.parse(@fs.read_file(dir + "/packet.json").text())
    is { "packet_id": String(packet), "request_text": String(task), .. } &&
    packet == work.key &&
    task == prompt &&
    ToJson::to_json(
      parse_forecast(@fs.read_file(run + "/report.md").text(), own, study),
    ) ==
    answer &&
    @json.parse(@fs.read_file(dir + "/forecast.json").text()) == answer &&
    trace_artifact(dir, work) is Some(link) &&
    state.keepers.iter().find_first(k => k.book_id == entry.owner)
    is Some(keeper) else {
    fail("Changed MoonClaw task or forecast " + entry.id)
  }
  let question : @moonbook.BookResult = @json.from_json(
    @json.parse(@fs.read_file(dir + "/question.json").text()),
  )
  let events = keeper.workspace_root + "/events"
  guard question.artifacts.contains("forecast:" + digest(answer.stringify())) &&
    question.artifacts.contains(link) &&
    @fs.readdir(events).filter(n => n.contains(work.key)) is [event] &&
    verify(
      @json.from_json(@json.parse(@fs.read_file(events + "/" + event).text())),
      work,
      question,
    ).receipt ==
    entry.receipt else {
    fail("Unbound MoonBook trace")
  }
  let route = trace_receipt(dir, work, gate, logs, used)
  let mut measurement : Json = Json::null()
  if entry.measured is Some(m) {
    guard m.split is Some(split) &&
      @fs.exists(dir + "/assignment.json") &&
      @fs.exists(dir + "/assignment.result.json") &&
      ToJson::to_json(
        project_measure(
          dir,
          work,
          panel,
          entry.forecast.contrast(study.design),
          m.offset,
        ),
      ) ==
      ToJson::to_json(m) &&
      @json.parse(@fs.read_file(dir + "/assignment.result.json").text())
      is { "ticket": String(ticket), .. } else {
      fail("Missing or changed measurement")
    }
    measurement = {
      "ticket": ticket,
      "pairs": m.pairs,
      "control": m.control,
      "variant": m.variant,
      "split": split,
    }
  }
  if entry.forecast.readback is Some(value) && value != "-" {
    guard @fs.exists(dir + "/method.json") &&
      @fs.exists(dir + "/method.result.json") else {
      fail("Missing MoonProj method evidence")
    }
  }
  let check = project_check(dir, work, study, entry.forecast)
  guard ToJson::to_json(check) == ToJson::to_json(entry.method_check) else {
    fail("Changed method result")
  }
  let row : Map[String, Json] = {
    "id": Json(entry.id),
    "participant": Json(digest(study.id + "/" + entry.owner)),
    "work": Json(work.key),
    "book_receipt": Json(digest(work.receipt)),
    "trace": route,
    "prompt": Json(prompt),
    "answer": Json(answer.stringify()),
  }
  if measurement is Object(_) {
    row["measurement"] = measurement
  }
  if check is Some(c) {
    row["method"] = ToJson::to_json(c)
  }
  Json::object(row)
}

///|
async fn export_trace(
  root : String,
  catalog : String,
  state : Journal,
  usage : String,
  args : Array[String],
) -> String {
  guard !state.paused &&
    state.gateway is Some(gate) &&
    state.study is Some(current) &&
    current.completed_experiment() &&
    @fs.kind(usage) == Regular &&
    @fs.file_size(usage) <= 64000000L &&
    @json.parse(@fs.read_file(usage).text(), reject_duplicate_keys=true)
    is { "requestLogs": Array(logs), .. } &&
    logs.length() <= 500 else {
    fail("Require settled MoonProj study and local MoonGate usage store")
  }
  let sources = social_pages(state, board(state, catalog).pages).filter(p => {
    current.members.contains(p.book_id)
  })
  guard current.bound(state, sources) else {
    fail("Shared sources or grants changed")
  }
  let panel_text = @fs.read_file(root + "/" + current.id + ".panel").text()
  guard digest(panel_text) == current.dataset else {
    fail("Changed experiment panel")
  }
  let panel = parse_panel(panel_text, current.allowance)
  let study = prior_discoveries(root, state, current)
  let prefix = { ..current, rounds: [], spent: 0, }
  let latest = contacts(root, state, sources, latest_for=Some(current.members))
  let used : Set[String] = Set([])
  let rows : Array[Json] = []
  for round in current.rounds {
    let mut offset = prefix.spent
    for entry in round.entries {
      if entry.measured is Some(m) {
        guard m.offset == offset else { fail("Non-contiguous experiment") }
        offset += m.pairs
      }
      rows.push(
        trace_example(
          root, state, gate, prefix, entry, sources, latest, panel, logs, used,
        ),
      )
    }
    prefix.spent = offset
    prefix.rounds.push(round)
  }
  guard !rows.is_empty() &&
    prefix.spent == current.spent &&
    study.feedback()
    is { "conclusions": findings, "reward": reward, "loss": loss, .. } else {
    fail("No complete research evidence")
  }
  let data : Json = {
    "schema": "moontown.research-candidates.v1",
    "study": study.id,
    "panel": study.dataset,
    "source_model": gate.model,
    "target": "Qwen4-35B-A3B",
    "examples": rows,
    "conclusions": findings,
  }
  let bytes = data.stringify() + "\n"
  let hash = digest(bytes)
  if args is [_, _, _, "--reviewed", approved, file] {
    guard approved == hash else { fail("Review digest changed") }
    @fs.write_file(file, bytes, permission=0o600, create_mode=CreateNew)
  }
  let summary : Json = {
    "study": study.id,
    "sha256": hash,
    "model": gate.model,
    "examples": rows.length(),
    "reward": reward,
    "loss": loss,
    "written": args.length() == 6,
  }
  summary.stringify()
}
