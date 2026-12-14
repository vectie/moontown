///|
const PROJECT_EXECUTOR = "moonproj.paired-experiment.v1"

///|
#derive(FromJson)
priv struct ProjectResult {
  contract : String
  ticket : String
  pairs : Int32
  control : Int32
  variant : Int32
  gains : Array[Int32]
  losses : Array[Int32]
  verdict : String
}

///|
#derive(ToJson, FromJson)
priv struct MethodResult {
  contract : String
  ticket : String
  basis : String
  baseline : String
  expected : Int32
  correct : Bool
  loss : Int32
}

///|
async fn project_binary() -> String {
  guard @env.get_env_var("MOONTOWN_MOONPROJ_BIN") is Some(path) &&
    path.has_prefix("/") &&
    @fs.kind(path) == Regular else {
    fail("Set MOONTOWN_MOONPROJ_BIN to the paired_experiment executable")
  }
  path
}

///|
/// The child is a pure local measurement. A crash after its receipt and
/// before the round commit reuses the exact response. No model in this path.
async fn project_call(
  dir : String,
  stem : String,
  work : Work,
  payload : Json,
  validate : (Json, String) -> Unit raise,
) -> Json {
  let ticket = digest(
    ToJson::to_json((work.key, work.receipt, payload)).stringify(),
  )
  guard payload is Object(fields) else { fail("Invalid assignment") }
  fields["ticket"] = Json::string(ticket)
  let path = dir + "/" + stem + ".json"
  let result = dir + "/" + stem + ".result.json"
  if @fs.exists(path) {
    guard @fs.read_file(path).text() == payload.stringify() else {
      fail("Changed assignment")
    }
  } else {
    write(path, payload.stringify())
  }
  if @fs.exists(result) {
    let cached = @json.parse(@fs.read_file(result).text())
    validate(cached, ticket)
    return cached
  }
  let reply = @integration.run_json(project_binary(), [path])
  validate(reply, ticket)
  write(result, reply.stringify())
  reply
}

///|
async fn project_measure(
  dir : String,
  work : Work,
  panel : Panel,
  c : Contrast,
  offset : Int32,
) -> Measurement {
  let rows = assigned_pairs(panel, c, offset)
  let job : Json = {
    "contract": PROJECT_EXECUTOR,
    "pairs": c.pairs,
    "target_pp": c.target_pp,
    "rows": rows,
  }
  let raw = project_call(dir, "assignment", work, job, (reply, ticket) => {
    let r : ProjectResult = @json.from_json(reply)
    guard r.contract == "moonproj.paired-result.v1" &&
      r.ticket == ticket &&
      r.pairs == c.pairs &&
      r.gains.length() == 2 &&
      r.losses.length() == 2 &&
      r.control >= 0 &&
      r.control <= c.pairs &&
      r.variant >= 0 &&
      r.variant <= c.pairs &&
      ["met", "missed", "opposite"].contains(r.verdict) else {
      fail("Invalid measurement receipt")
    }
    for i in 0..<2 {
      let limit = if i == 0 { c.pairs / 2 } else { c.pairs - c.pairs / 2 }
      guard r.gains[i] >= 0 &&
        r.losses[i] >= 0 &&
        r.gains[i] <= limit &&
        r.losses[i] <= limit - r.gains[i] else {
        fail("Invalid split counts")
      }
    }
    let both = r.control - r.losses[0] - r.losses[1]
    guard both >= 0 &&
      both + r.gains[0] + r.gains[1] == r.variant &&
      r.control + r.variant - both <= r.pairs else {
      fail("Inconsistent totals")
    }
  })
  let r : ProjectResult = @json.from_json(raw)
  {
    offset,
    pairs: r.pairs,
    control: r.control,
    variant: r.variant,
    verdict: r.verdict,
    split: Some([r.gains[0], r.losses[0], r.gains[1], r.losses[1]]),
  }
}

///|
/// Send one author's observed inputs only. MoonProj owns the comparison
/// conditions, retention of a baseline and any regression decision.
async fn project_check(
  dir : String,
  work : Work,
  study : Study,
  forecast : Forecast,
) -> MethodResult? {
  guard forecast.readback is Some(value) && value != "-" else { return None }
  let scope = digest(
    ToJson::to_json((study.id, study.binding, work.receiver)).stringify(),
  )
  let history : Array[Json] = []
  let results : Map[String, Measurement] = Map([])
  fn record(f : Forecast) -> Unit raise {
    guard f.readback is Some(text) && text != "-" else { return }
    let m = results[f.basis]
    history.push({
      "scope": scope,
      "basis": f.basis,
      "pairs": m.pairs,
      "control": m.control,
      "variant": m.variant,
      "answer": @string.parse_int(text),
    })
  }
  for round in study.rounds {
    for e in round.entries {
      if e.owner == work.receiver && e.method_check is Some(_) {
        record(e.forecast)
      }
      if e.measured is Some(m) {
        results[e.id] = m
      }
    }
  }
  record(forecast)
  let raw = project_call(
    dir,
    "method",
    work,
    { "contract": "moonproj.delta-check.v1", "history": history },
    (reply, ticket) => {
      let result : MethodResult = @json.from_json(reply)
      guard result.ticket == ticket &&
        result.contract == "moonproj.delta-result.v1" &&
        result.basis == forecast.basis &&
        (result.loss == 0 || result.loss == 1) else {
        fail("Invalid method receipt")
      }
    },
  )
  Some(@json.from_json(raw))
}
