///|
/// The candidate travels as a public description plus references. Neither
/// a private Book nor the answer key is present in the implementation prompt.
async fn remember(book : String, audit : String, note : Json) -> Json {
  let key = "evo" + digest(note.stringify())[:24].to_owned()
  dir(audit)
  dir(book)
  let file = key + ".md"
  let path = audit + "/" + file
  let exe = setting("MOONTOWN_MOONBOOK_BIN")
  let body = "# " + key + "\n\n" + note.stringify() + "\n"
  if !@fs.exists(path) {
    @fs.write_file(path, body, permission=0o600, create_mode=CreateNew)
  }
  guard @fs.read_file(path).text() == body else { fail("Changed source") }
  if !@fs.exists(book + "/AGENTS.md") {
    ignore(@integration.run_checked(exe, ["wiki", "init", book]))
  }
  let raw = book + "/raw/imported/" + file
  if !@fs.exists(raw) {
    ignore(@integration.run_checked(exe, ["wiki", "ingest", book, path]))
  }
  guard @fs.read_file(raw).text() == body &&
    @integration.run_checked(exe, ["wiki", "query", book, key]).stdout.contains(
      "wiki/sources/" + file,
    ) else {
    fail("Book did not return the source")
  }
  let record : Json = {
    "id": key,
    "source_sha256": digest(body),
    "record": digest(note.stringify()),
  }
  seal(audit + "/" + key + ".receipt", record)
  record
}

///|
fn field(data : Json, key : String) -> String {
  guard data is Object(fields) && fields.get(key) is Some(String(v)) else {
    return ""
  }
  v
}

///|
fn permitted(data : Json, keys : Array[String]) -> Json {
  let result = Map([])
  if data is Object(fields) {
    for key in keys {
      if fields.get(key) is Some(v) {
        result[key] = v
      }
    }
  }
  Json::object(result)
}

///|
fn checker_rows(data : Json) -> (Array[String], Array[Json]) raise {
  guard data is { "initial": Object(first), "arrival": Object(rest), .. } else {
    fail("Missing rows")
  }
  let ids = first.keys().to_array()
  ids.sort()
  let cases : Array[Json] = []
  for id in ids {
    guard first[id]
      is { "target": String(unit), "cutoff": cut, "rows": Array(batch), .. } &&
      rest.get(id) is Some({ "late": Array(late), "claim": claim, .. }) else {
      fail("Missing input")
    }
    let numbers : Array[Json] = []
    let aliases : Map[String, Int32] = Map([])
    for row in batch + late {
      guard row is [String(key), stamp, qty, String(src), num] else {
        fail("Malformed batch")
      }
      if !aliases.contains(key) {
        aliases[key] = aliases.length() + 1
      }
      let multiplier = if src == unit {
        1
      } else if src == "s" && unit == "ms" {
        1000
      } else if src == "min" && unit == "s" {
        60
      } else {
        fail("Unknown unit")
      }
      numbers.push([aliases[key], stamp, qty, multiplier, num])
    }
    cases.push({ "rows": numbers, "cutoff": cut, "claim": claim })
  }
  (ids, cases)
}

///|
async fn supervised_check(base : String, data : Json, source : String) -> Json {
  let (ids, rows) = checker_rows(data)
  let request : Json = {
    "contract": "moontown.check.v1",
    "cases": rows,
    "source": source,
  }
  dir(base)
  let hash = digest(request.stringify())
  let path = base + "/" + hash + ".json"
  seal(path, request)
  let receipt = @integration.run_json(setting("MOONTOWN_MOONPROJ_BIN"), [
    "supervise", "check", path,
  ])
  guard receipt
    is {
      "worker": "check",
      "reviewed": true,
      "input_sha256": String(input),
      "output_sha256": String(output),
      "result": {
        "source_sha256": String(code),
        "output": Array(values),
        "enforcement": "Degraded"
        | "Enforced",
        ..
      } as result,
      ..
    } &&
    input == hash &&
    output == digest(result.stringify()) &&
    code == digest(source) &&
    values.length() == ids.length() else {
    fail("Missing MoonProj or MoonFort receipt")
  }
  let answers : Map[String, Json] = Map([])
  for i, id in ids {
    guard values[i] is [a, b] && rows[i] is { "claim": claim, .. } else {
      fail("Missing pair")
    }
    answers[id] = [a, b, values[i] == claim]
  }
  {
    "answers": Json::object(answers),
    "receipt": output,
    "supervision": hash,
    "sandbox": permitted(result, [
      "backend", "enforcement", "unverified_limits", "source_sha256",
    ]),
  }
}

///|
let checker_spec : String =
  #|给定检查方法，针对这个新数据接口写纯 MoonBit 函数 fn check(rows : Array[Array[Int]], cutoff : Int, claim : Array[Int]) -> Array[Int] 。每行五项是批次整数编号、发布时间、总耗时、到目标单位的倍数和完成件数。返回你复核的[目标单位总耗时,总件数]。只允许函数体和纯辅助函数，不用import、外部函数、主函数或打印。仅返回JSON，source是源码字符串。未决定的事项可以拒绝。不要假设方法必然适用。

///|
/// Preserve the original contract for sealed slots. New requests get the
/// public row semantics only, never a held-out record or its answer.
async fn checker_request(
  base : String,
  slot : String,
  detail : String,
) -> String {
  let path = base + "/" + slot + "/request.json"
  if @fs.exists(path) && field(read(path), "prompt") == checker_spec + detail {
    return checker_spec + detail
  }
  checker_spec +
  "每个子例独立。按原发布时间筛选，含截止时点。同一批次只计一次。耗时乘换算倍数再求和，件数按原值求和，不约分。claim 为未经核验的外部申报。若方法无法用于这些字段，返回空 source 和 reason，不要用注释或无关的通用计算代替所提方法。" +
  detail
}

///|
/// A refusal can be a nonempty MoonBit comment. Actual compilation and
/// evaluation still belong to the supervised worker.
fn checker_supplied(source : String) -> Bool {
  source.length() <= 8192 &&
  source
  .split("\n")
  .any(line => {
    let declaration = line.trim()
    declaration.has_prefix("fn check(") ||
    declaration.has_prefix("pub fn check(")
  })
}

///|
/// Keep the author's order and original MoonBook note. A list of steps is
/// valid evidence, not an opt-out. Do not coerce objects into prose.
fn has_verification(offer : Json) -> Bool {
  match offer {
    { "verify": Array(steps), .. } =>
      !steps.is_empty() && steps.all(s => s is String(text) && !text.is_blank())
    _ => !field(offer, "verify").is_blank()
  }
}

///|
async fn propose(root : String, log_path : String, author : String) -> Json {
  guard safe_name(author) && read(log_path) is Array(rows) else {
    fail("Invalid source")
  }
  let withdrawals = log_path.split("/").to_array()
  let path = withdrawals[:withdrawals.length() - 1]
    .map(x => x.to_owned())
    .join("/") +
    "/withdrawals.json"
  let excluded : Array[String] = if @fs.exists(path) {
    @json.from_json(read(path))
  } else {
    []
  }
  let observations : Array[Json] = []
  for row in rows {
    if row
      is { "public": { "by": String(owner), "id": String(_), .. } as card, .. } &&
      owner == author &&
      !excluded.contains(field(card, "id")) {
      observations.push(
        permitted(card, ["id", "topic", "why", "refute", "status", "parent"]),
      )
    }
  }
  guard observations.length() >= 2 else { fail("Need repeated experience") }
  let seen = observations[(observations.length() - 12).max(0):].to_owned()
  let base = root +
    "/candidates/" +
    author +
    "/" +
    digest(Json::array(seen).stringify())
  let question = "回看自己实际的公开研究。哪些反复出现的失误或意外成功值得留下一种可被反例推翻的方法？可拒绝。仅返回JSON，share是否同意分享，observations为至少两个实际相关的原始id，check为检查方法，when为适用前提，counter为反例，verify为核验步骤，retire为何时停用，时序和人工介入不明确时标注未知。不要猜后续题目。" +
    Json::array(seen).stringify()
  let authoring = consult(base, "proposal", question)
  let offer = extract(authoring)
  let source = remember(root + "/books/" + author, base, {
    "observations": seen,
    "offer": offer,
    "input": digest(question),
    "interventions": "unknown",
  })
  guard offer is { "share": true, .. } else {
    return { "status": "not_shared", "source": source }
  }
  guard offer is { "observations": Array(citations), .. } &&
    Set::from_array(citations.map(v => v.stringify())).length() >= 2 &&
    citations.all(x => seen.any(y => y is { "id": id, .. } && id == x)) &&
    has_verification(offer) &&
    ["when", "check", "counter", "retire"].all(k => !field(offer, k).is_blank()) else {
    return { "status": "incomplete_proposal", "source": source }
  }
  let description = permitted(offer, [
    "check", "when", "counter", "verify", "retire", "observations",
  ])
  implement_candidate(
    root,
    author,
    digest(Json::array(seen).stringify()),
    source,
    description,
  )
}

///|
async fn implement_candidate(
  root : String,
  author : String,
  origin : String,
  source : Json,
  description : Json,
) -> Json {
  let base = root + "/candidates/" + author + "/" + origin
  let code = consult(
    base,
    "implement",
    checker_request(base, "implement", description.stringify()),
    coding=true,
  )
  let answer = extract(code)
  let tool = field(answer, "source")
  if answer is { "declined": true, .. } || !checker_supplied(tool) {
    return { "status": "no_implementation", "source": source }
  }
  let card : Json = {
    "origin": origin,
    "implementation": digest(tool),
    "owner": author,
    "source": source,
    "description": description,
    "role": "candidate",
    "human_correction": "unknown",
  }
  let version = digest(card.stringify())
  dir(root + "/methods/" + version)
  seal(root + "/methods/" + version + "/tool.json", { "source": tool })
  seal(root + "/methods/" + version + "/candidate.json", card)
  { "status": "candidate", "version": version }
}

///|
/// An offline trial is a repeat by the same reader. Recover only their own
/// adoption and rationale from Book. The old answers and scores stay hidden.
async fn recall_use(
  root : String,
  base : String,
  version : String,
  reader : String,
  run : String,
) -> Json {
  let link = run + "/prior.json"
  let prior = if @fs.exists(link) { field(read(link), "record") } else { "" }
  let book = root + "/books/" + reader
  for i in 0..<4 {
    let pack = "transfer-" + i.to_string()
    let path = base + "/transfers/" + reader + "/" + pack + "/result.json"
    guard @fs.exists(path) &&
      read(path)
      is {
        "memory": {
          "id": String(id),
          "record": String(hash),
          "source_sha256": String(source),
          ..
        },
        "result": {
          "uptake": "adopt",
          "execution": "success",
          "reader": String(who),
          "version": String(v),
          "pack": String(p),
          ..
        } as report,
        ..
      } &&
      reader == who &&
      v == version &&
      pack == p &&
      (prior == "" || prior == hash) else {
      continue
    }
    let body = "# " + id + "\n\n" + report.stringify() + "\n"
    guard hash == digest(report.stringify()) &&
      id == "evo" + hash[:24].to_owned() &&
      digest(body) == source &&
      @fs.read_file(book + "/raw/imported/" + id + ".md").text() == body &&
      @integration.run_checked(setting("MOONTOWN_MOONBOOK_BIN"), [
        "wiki", "query", book, id,
      ]).stdout.contains("wiki/sources/" + id + ".md") else {
      fail("Previous Book adoption changed")
    }
    let note : Json = { "record": hash, "reason": field(report, "reason") }
    seal(link, note)
    return note
  }
  fail("Need this reader's previous adoption before an offline retest")
}

///|
async fn transfer(
  root : String,
  version : String,
  reader : String,
  pack : String,
) -> Json {
  guard safe_name(version) &&
    safe_name(pack) &&
    safe_name(reader) &&
    (pack.has_prefix("transfer-") || pack.has_prefix("offline-")) else {
    fail("Invalid transfer")
  }
  let base = root + "/methods/" + version
  let run = base + "/transfers/" + reader + "/" + pack
  if @fs.exists(base + "/withdrawn.json") {
    fail("Owner withdrew permission")
  }
  if @fs.exists(run + "/result.json") {
    return read(run + "/result.json")
  }
  if @fs.exists(base + "/retired.json") && !@fs.exists(run + "/submitted.json") {
    fail("Method unavailable")
  }
  let card = read(base + "/candidate.json")
  guard digest(card.stringify()) == version &&
    card is { "owner": String(owner), "description": description, .. } &&
    reader != owner else {
    fail("Reader must be independent")
  }
  let implementation = field(read(base + "/tool.json"), "source")
  guard digest(implementation) == field(card, "implementation") &&
    checker_supplied(implementation) else {
    fail("Missing or changed implementation")
  }
  let data = verified(root, pack)
  let task = comparison_task(data)
  let pending = run + "/submitted.json"
  if @fs.exists(pending) {
    return persist_transfer(root, base, run, reader, pack, read(pending))
  }
  let prior = if pack.has_prefix("offline-") {
    dir(run)
    recall_use(root, base, version, reader, run)
  } else {
    Json::null()
  }
  let original = consult(run, "independent", task)
  let previous = if prior is Null {
    ""
  } else {
    "你曾使用该方法，以下是你当时写下的理由，可以与这次不同。" +
    field(prior, "reason")
  }
  let reply = consult(
    run,
    "choose",
    task +
    "可自愿选择该方法，choice填adopt、adapt或reject，why写原因，adaptation写改写内容。未使用也独立作答，勿把描述当成结论。" +
    description.stringify() +
    previous,
  )
  let decision = extract(reply)
  let action = field(decision, "choice")
  let eligible = (
      action == "adopt" ||
      (action == "adapt" && !field(decision, "adaptation").is_blank())
    ) &&
    !field(decision, "why").is_blank()
  let at = now()
  let trial = if eligible {
    let changes = if action == "adapt" {
      field(decision, "adaptation")
    } else {
      ""
    }
    let source = if action == "adapt" {
      let prompt = checker_request(
        run,
        "adapt",
        description.stringify() + changes,
      )
      field(extract(consult(run, "adapt", prompt, coding=true)), "source")
    } else {
      implementation
    }
    if !checker_supplied(source) {
      Json::null()
    } else {
      supervised_check(run, data, source) catch {
        e => ({ "execution_error": e.to_string() } : Json)
      }
    }
  } else {
    Json::null()
  }
  let key = verified(root, pack, key=true)
  let control = extract(original)
  let chosen = if eligible {
    trial
  } else if action == "reject" {
    decision
  } else {
    Json::null()
  }
  let report : Json = {
    "pack": pack,
    "reader": reader,
    "owner": owner,
    "version": version,
    "uptake": action,
    "reason": field(decision, "why"),
    "adaptation": field(decision, "adaptation"),
    "verification": trial,
    "baseline": grade_update(key, Json::null(), control),
    "after": grade_update(key, control, chosen),
    "rework_ms": integer(reply, "elapsed_ms") + (now() - at).to_int(),
    "control_ms": integer(original, "elapsed_ms"),
    "execution": if eligible && trial is { "answers": _, .. } {
      "success"
    } else if eligible {
      "failed"
    } else {
      "skipped"
    },
    "prior_adoption": field(prior, "record"),
    "author_consulted": false,
    "review": "pending",
  }
  let submitted : Json = {
    "report": report,
    "counter": action == "adopt" &&
    trial is { "answers": _, .. } &&
    regressed(key, control, trial),
  }
  seal(pending, submitted)
  persist_transfer(root, base, run, reader, pack, submitted)
}

///|
async fn persist_transfer(
  root : String,
  base : String,
  run : String,
  reader : String,
  pack : String,
  input : Json,
) -> Json {
  guard input is { "report": report, "counter": counter, .. } else {
    fail("Lost submission")
  }
  if counter is True {
    seal(base + "/retired.json", {
      "counterexample": digest(report.stringify()),
      "reader": reader,
      "pack": pack,
      "reason": "regression",
    })
  }
  let receipt = remember(root + "/books/" + reader, run, report)
  let out : Json = { "result": report, "memory": receipt }
  seal(run + "/result.json", out)
  out
}

///|
fn regressed(key : Json, before : Json, after : Json) -> Bool raise {
  guard key is Object(items) else { fail("Missing key") }
  for id, truth in items {
    let record : Json = Json::object(Map([(id, truth)]))
    if grade_update(record, Json::null(), before) is { "correct": 1, .. } &&
      !(grade_update(record, Json::null(), after) is { "correct": 1, .. }) {
      return true
    }
  }
  false
}
