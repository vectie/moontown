///|
/// A small multi-choice action space over the actual Qwen4 vocabulary.
/// IDs 0..93 are ASCII ! through ~. A..D are 32 through 35.
const DIM : Int32 = 94

///|
const FIRST : Int32 = 32

///|
const DRAWS : Int32 = 32

///|
const PROJECTION_SCALE : Double = 16.0

///|
#derive(FromJson)
priv struct OptionRow {
  id : String
  event : Bool
}

///|
#derive(FromJson)
priv struct Task {
  id : String
  kind : String
  held : Bool
  series : String
  prompt : String
  options : Array[OptionRow]
}

///|
#derive(FromJson)
priv struct Study {
  schema : String
  selection : String
  cases : Array[Task]
}

///|
#derive(ToJson, FromJson)
priv struct Query {
  id : String
  turn : Int32
  prompt : String
}

///|
#derive(ToJson, FromJson)
priv struct TaskList {
  dataset : String
  rows : Array[Query]
}

///|
#derive(ToJson, FromJson)
priv struct Forward {
  id : String
  turn : Int32
  prompt_sha : String
  tokens : Array[Int32]
  generated : Int32
  raw : Array[Double]
}

///|
#derive(ToJson, FromJson)
priv struct Pass {
  dataset : String
  actor : String
  inputs : String
  results : Array[Forward]
}

///|
fn digest(b : Bytes) -> String {
  @publication_fs.sha256_bytes(b).as_string()
}

///|
fn sha(s : String) -> String {
  digest(@utf8.encode(s))
}

///|
async fn read_json(path : String) -> Json {
  guard @fs.file_size(path) <= 16777216L else { fail("Unexpected input size") }
  @json.parse(@fs.read_file(path).text(), reject_duplicate_keys=true)
}

///|
async fn save(path : String, value : Json) -> String {
  let s = value.stringify()
  @fs.write_file(path, s, create_mode=CreateNew, permission=0o600)
  sha(s)
}

///|
fn rotate(q : Task, turn : Int32) -> Query raise {
  let lines = q.prompt.split("\n").map(s => s.to_owned()).collect()
  let size = lines.length()
  guard size >= 6 && turn >= 0 && turn < 4 && q.options.length() == 4 else {
    fail("Invalid menu")
  }
  let options = lines[size - 5:size - 1].to_owned()
  for i in 0..<4 {
    let prefix = ["A．", "B．", "C．", "D．"][i]
    guard options[i].has_prefix(prefix) else { fail("Missing choice") }
    lines[size - 5 + i] = prefix + options[(i + turn) % 4][2:].to_owned()
  }
  { id: q.id, turn, prompt: lines.join("\n"), }
}

///|
fn plan(study : Study, dataset : String) -> TaskList raise {
  guard study.schema == "moonfish.policy.v1" && study.cases.length() == 45 else {
    fail("Unexpected study")
  }
  ignore(@identity.Sha256Digest::parse(study.selection))
  let unique : Set[String] = Set([])
  let choices : Set[String] = Set([])
  let rows = []
  for task in study.cases {
    guard !unique.contains(task.id) && task.kind is ("discover" | "check") else {
      fail("Repeated or invalid task")
    }
    unique.insert(task.id)
    if task.kind == "discover" {
      for c in task.options {
        guard !choices.contains(c.id) else { fail("Reused contrast") }
        choices.insert(c.id)
      }
    } else {
      guard task.options.filter(o => o.event).length() == 1 &&
        !task.series.is_empty() else {
        fail("Invalid check")
      }
    }
    for turn in 0..<4 {
      rows.push(rotate(task, turn))
    }
  }
  { dataset, rows, }
}

///|
fn parse_output(query : Query, response : Json) -> Forward raise {
  guard response
    is {
      "model": "moonfish-qwen4",
      "prompt_token_ids": Array(ids),
      "choices": [
        {
          "token_ids": [Number(id, ..)],
          "logprobs": { "content": [{ "top_logprobs": Array(top), .. }], .. },
          ..
        },
      ],
      ..
    } else {
    fail("Missing token evidence")
  }
  let tokens : Array[Int32] = @json.from_json(Json::array(ids))
  let raw = Array::make(DIM, 1.0)
  for x in top {
    guard x is { "token": String(t), "logprob": Number(p, ..), .. } &&
      p <= 0.0 &&
      p > -1000.0 else {
      fail("Missing raw probabilities")
    }
    let i = if t.has_prefix("token_id:") {
      @string.parse_int(t[9:].to_owned())
    } else if t.length() == 1 {
      t[0].to_int() - 33
    } else {
      -1
    }
    if i >= 0 && i < DIM {
      raw[i] = p
    }
  }
  guard !tokens.is_empty() && raw.iter().all(p => p <= 0.0) else {
    fail("Incomplete projected support")
  }
  {
    id: query.id,
    turn: query.turn,
    prompt_sha: sha(query.prompt),
    tokens,
    generated: id.to_int(),
    raw,
  }
}

///|
async fn complete(request : Json) -> Json {
  let r = @shell.Cmd(
    "curl",
    [
      "--noproxy", "*", "--silent", "--show-error", "--max-time", "150", "-H", "Content-Type: application/json",
      "--data-binary", "@-", "http://127.0.0.1:18994/v1/chat/completions",
    ],
    stdin=Text(request.stringify()),
  ).output()
  r.check()
  let result = @json.parse(r.stdout(), reject_duplicate_keys=true)
  if result is { "error": err, .. } {
    fail(err.stringify())
  }
  result
}

///|
async fn forward(inputs : String, actor : String, path : String) -> Unit {
  let queries : TaskList = @json.from_json(read_json(inputs))
  let input_sha = sha(@fs.read_file(inputs).text())
  ignore(@identity.Sha256Digest::parse(actor))
  let results = []
  let support = Array::makei(DIM, i => i)
  for i, query in queries.rows {
    let payload : Json = {
      "model": "moonfish-qwen4",
      "messages": [{ "role": "user", "content": query.prompt }],
      "temperature": 0.0,
      "top_p": 1.0,
      "max_tokens": 1,
      "logprobs": true,
      "logprob_token_ids": support,
      "return_token_ids": true,
      "return_tokens_as_token_ids": true,
      "chat_template_kwargs": { "enable_thinking": false },
      "seed": 431,
    }
    let response = complete(payload)
    let row = parse_output(query, response)
    results.push(row)
    if i % 20 == 0 {
      println("forward " + i.to_string())
    }
  }
  let pass : Pass = {
    dataset: queries.dataset,
    actor,
    inputs: input_sha,
    results,
  }
  println(save(path, ToJson::to_json(pass)))
}

///|
fn verify(study : Study, dataset : String, pass : Pass) -> Unit raise {
  let q = plan(study, dataset)
  ignore(@identity.Sha256Digest::parse(pass.actor))
  guard pass.dataset == dataset &&
    pass.inputs == sha(ToJson::to_json(q).stringify()) &&
    pass.results.length() == q.rows.length() else {
    fail("Missing or unrelated rollouts")
  }
  for i, row in pass.results {
    let expected = q.rows[i]
    guard row.raw.length() == DIM &&
      row.raw.iter().all(p => p <= 0.0 && p > -1000.0) &&
      row.id == expected.id &&
      row.turn == expected.turn &&
      row.prompt_sha == sha(expected.prompt) &&
      !row.tokens.is_empty() &&
      row.tokens.iter().all(v => v >= 0 && v < 248320) &&
      row.generated >= 0 &&
      row.generated < 248320 else {
      fail("Invalid decision receipt")
    }
  }
}
