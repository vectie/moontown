///|
/// Optional second measurement. Do not repair a proposal or retroactively
/// establish a baseline for the main study with an easier arithmetic prompt.
fn check_request(w : Window) -> String {
  let prompt = "只做一次独立读数复核。在相同的64个交易日，对照组命中\{w.control}天，实验组命中\{w.variant}天。计算实验组命中天数减去对照组命中天数，保留正负方向。只输出一个整数，不要解释。"
  let job : Json = {
    "model": "moonfish-qwen4",
    "messages": [{ "role": "user", "content": prompt }],
    "temperature": 0,
    "top_p": 1,
    "seed": 430,
    "max_tokens": 40,
    "return_token_ids": true,
    "logprobs": true,
    "chat_template_kwargs": { "enable_thinking": false },
  }
  job.stringify() + "\n"
}

///|
async fn check_in_isolation(
  dir : String,
  run : String,
  brief~ : String? = None,
  calendar~ : String? = None,
) -> String {
  let status = @json.parse(
    match (brief, calendar) {
      (None, None) => explore(dir, run)
      (Some(file), None) => invent(dir, run, file)
      (_, Some(root)) => information(dir, run, root)
    },
  )
  guard status is { "status": "complete", "sha256": String(study), .. } else {
    fail("Finish the original study before independent readback")
  }
  guard @json.parse(@fs.read_file(run + "/report.json").text())
    is { "findings": { "entries": Array(entries), .. }, .. } else {
    fail("Missing proposals")
  }
  let out = run + "/audit"
  @fs.mkdir(out, allow_exist=true, permission=0o700)
  let pending : Array[Json] = []
  let results : Array[Json] = []
  let histories : Map[String, Array[Json]] = Map([])
  let used = Set([])
  for row in entries {
    guard row is { "screen": value, "id": String(id), .. } else {
      fail("Missing trial")
    }
    let screen : Window = @json.from_json(value)
    let request = check_request(screen)
    let key = sha(request)
    persist(out + "/" + id + ".request", request)
    let file = out + "/" + id + "." + key + ".response"
    if !@fs.exists(file) {
      pending.push({ "id": id, "request": key })
      continue
    }
    let raw = @fs.read_file(file).text()
    guard @json.parse(raw, reject_duplicate_keys=true)
      is {
        "id": String(uid),
        "model": "moonfish-qwen4",
        "choices": [
          {
            "message": { "content": String(answer), .. },
            "finish_reason": String(stop),
            ..
          },
        ],
        ..
      } &&
      !used.contains(uid) else {
      fail("Missing or repeated arithmetic result")
    }
    used.insert(uid)
    let scope = sha(study + "/separate/" + id[3:].to_owned())
    if !histories.contains(scope) {
      histories[scope] = []
    }
    let text = answer.trim().to_owned()
    let response = if stop == "stop" { text } else { "-" }
    let receipt = if pending.is_empty() {
      readback(out, id, id, scope, Some(screen), response, histories[scope])
    } else {
      Json::null()
    }
    results.push({
      "id": id,
      "request": key,
      "response": sha(raw),
      "check": receipt,
    })
  }
  if !pending.is_empty() {
    let jobs : Json = { "round": 1, "pending": pending }
    return jobs.stringify()
  }
  let result : Json = { "study": study, "independent_readback": results }
  let bytes = result.stringify()
  persist(out + "/report.json", bytes)
  let done : Json = { "status": "complete", "sha256": sha(bytes) }
  done.stringify()
}
