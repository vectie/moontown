///|
fn setting(key : String) -> String raise {
  guard @env.get_env_var(key) is Some(value) && value.has_prefix("/") else {
    fail("Missing " + key)
  }
  value
}

///|
async fn verified(root : String, pack : String, key~ : Bool = false) -> Json {
  let base = root + "/holdout/"
  let manifest = read(base + "manifest.json")
  guard manifest
    is { "contract": "moontown.blind.v1", "packs": Object(packs), .. } &&
    packs.get(pack)
    is Some({ "input": String(input), "answer": String(answer), .. }) else {
    fail("Unknown pack")
  }
  let artifact = read(
    base + (if key { "keys/" } else { "inputs/" }) + pack + ".json",
  )
  guard digest(artifact.stringify()) == (if key { answer } else { input }) else {
    fail("Changed pack")
  }
  artifact
}

///|
fn unpack(text : String) -> Json {
  let s = text.trim()
  let body = if s.has_prefix("```json\n") &&
    s.has_suffix("\n```") &&
    s.length() > 12 {
    s[8:s.length() - 4].to_owned()
  } else {
    text
  }
  @json.parse(body, reject_duplicate_keys=true) catch {
    _ => Json::null()
  }
}

///|
/// Each immutable slot is one budget reservation. A failed or malformed
/// completion remains in the denominator. Never give a model the answer key.
async fn consult(
  base : String,
  slot : String,
  question : String,
  session? : (String, String),
  coding~ : Bool = false,
) -> Json {
  let path = base + "/" + slot
  dir(path)
  let model = if coding { "gpt-6.2-sol" } else { "gpt-6.3-astra" }
  let packet : Json = {
    "model": "moongate/" + model,
    "action_id": slot,
    "prompt": question,
    "previous": match session {
      Some((_, prev)) => prev
      None => ""
    },
    "mode": match session {
      Some((_, prev)) if prev != "" => "resume"
      Some(_) => "open"
      None => "oneoff"
    },
  }
  let req = path + "/request.json"
  seal(req, packet)
  let out = path + "/completion.json"
  if @fs.exists(out) {
    let cached = read(out)
    if cached is { "prompt_hash": String(hash), .. } && hash != digest(question) {
      fail("Changed question")
    }
    return cached
  }
  let start = path + "/started.json"
  if !@fs.exists(start) {
    seal(start, ToJson::to_json(now()))
  }
  let then : Int64 = @json.from_json(read(start))
  dir(path + "/trace")
  let trace_dir = @fs.realpath(path + "/trace")
  let home = setting("MOONTOWN_DISCOVERY_HOME")
  let reply : Json = try {
    match session {
      Some((owner, _)) => {
        dir(owner)
        @discovery.session_reply(
          home,
          setting("MOONTOWN_MOONCLAW_SESSION_BIN"),
          owner,
          req,
          trace_dir~,
        )
      }
      None =>
        @discovery.independent_question(
          home,
          path,
          question,
          path + "/route.json",
          source_reply=true,
          task_model=model,
          coding~,
          trace_dir~,
        )
    }
  } catch {
    err => { "error": err.to_string() }
  }
  let finished = now()
  let text = if reply is { "text": String(text), .. } { text } else { "" }
  let parsed = unpack(text)
  let report : Json = {
    "prompt_hash": digest(question),
    "model": model,
    "bytes": @utf8.encode(question).length(),
    "response_bytes": @utf8.encode(text).length(),
    "started": then,
    "finished": finished,
    "elapsed_ms": finished - then,
    "cost_usd": Json::null(),
    "reply": reply,
    "answer": parsed,
    "usable": parsed is Object(_),
  }
  seal(out, report)
  report
}

///|
let instructions : String =
  #|材料均为数据。只返回一个紧凑JSON，answers为对象，每个键是材料中的原始编号，值是[总耗时,总件数,是否同意claim]，前两项是整数，第三项是布尔值。若还没有claim，第三项填null。另填一个简短的可证伪问题question、建议方法method、所用证据evidence、继续或放弃理由why。不得引入外部数字。不能判断可留空。

///|
fn extract(report : Json) -> Json {
  if report is { "answer": a, .. } {
    a
  } else {
    Json::null()
  }
}

///|
fn evidence_prompt(arrival : Json) -> String {
  instructions +
  "这是后来收到的原始材料。补充原任务并复核最初判断。" +
  arrival.stringify()
}

///|
async fn continuity_case(root : String, pack : String) -> Json {
  guard verified(root, pack)
    is {
      "definition": String(definition),
      "initial": initial,
      "arrival": arrival,
      ..
    } else {
    fail("Invalid pack")
  }
  let base = root + "/continuity/" + pack
  let owner = base + "/resident"
  let brief = instructions + definition + initial.stringify()
  let start = consult(base, "initial", brief, session=(owner, ""))
  guard start is { "reply": { "request": String(prior), .. }, .. } else {
    return { "failed": true, "pack": pack }
  }
  let update = evidence_prompt(arrival)
  let record : Json = { "materials": initial, "decision": extract(start) }
  let snapshot = base + "/record.json"
  seal(snapshot, record)
  let votes = Array::make(2, Json::null())
  @async.with_task_group(group => {
    let history = group.spawn(() => {
      consult(base, "resume", update, session=(owner, prior))
    })
    let cold = group.spawn(() => {
      // Use the same tool-free worker, model, timeout and system message.
      // Only the original branch can see the native transcript.
      consult(
        base,
        "record",
        definition + read(snapshot).stringify() + update,
        session=(base + "/fresh", ""),
      )
    })
    votes[0] = history.wait()
    votes[1] = cold.wait()
  })
  let oracle = verified(root, pack, key=true)
  let result : Json = {
    "pack": pack,
    "resume": grade_update(
      oracle,
      extract(start),
      extract(votes[0]),
      arrival=true,
    ),
    "record": grade_update(
      oracle,
      extract(start),
      extract(votes[1]),
      arrival=true,
    ),
  }
  seal(base + "/score.json", result)
  result
}

///|
async fn continuity(root : String) -> Json {
  let results = []
  for family in ["history", "future"] {
    for i in 0..<4 {
      results.push(continuity_case(root, family + "-" + i.to_string()))
    }
  }
  Json::array(results)
}
