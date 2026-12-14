///|
test "comparison only supplies contrasts and weights for the identified variables" {
  let x : Json = {
    "quote": "source",
    "outcome": "arrival",
    "variables": [
      { "name": "time", "effect": "earlier" },
      { "name": "route", "effect": "shorter" },
    ],
  }
  let w : Json = {
    "reason": "observed",
    "verdict": "first",
    "lesson": "measure",
    "weights": [
      {
        "name": "overwrite",
        "effect": "new",
        "contrast": "morning",
        "importance": 7,
      },
      { "contrast": "far", "importance": 6 },
    ],
  }
  assert_true(
    combine_weights(x, w)
    is {
      "variables": [
        { "name": "time", "effect": "earlier", "importance": 7, .. },
        { "name": "route", "effect": "shorter", "importance": 6, .. },
      ],
      ..
    },
  )
  try
    combine_weights(x, {
      "weights": [],
      "lesson": "a",
      "reason": "b",
      "verdict": "first",
    })
  catch {
    _ => ()
  } noraise {
    _ => fail("Lost a variable")
  }
}

///|
async test "a personal choice may change the ranking but not the evidence or provider" {
  let tmp = @fs.realpath(@fs.tmpdir(prefix="decision-check-"))
  defer @fs.rmdir(tmp, recursive=true)
  let dir = tmp + "/case"
  @fs.mkdir(dir)
  @fs.mkdir(tmp + "/weigh-case")
  let gate : Gateway = { url: "http://localhost", model: "moongate/current", }
  let page : Observation = {
    book_id: "alpha",
    path: "raw/log.md",
    text: "observation",
    sha256: digest("observation"),
  }
  let data : Json = {
    "result_id": "case",
    "sha256": page.sha256,
    "route": gate.fingerprint(),
    "analysis": {
      "quote": "observation",
      "reason": "evidence",
      "verdict": "first",
      "variables": [{ "importance": 7 }, { "importance": 6 }],
    },
  }
  let path = tmp + "/weigh-case/basis.json"
  write(path, data.stringify())
  let w : Work = {
    key: "case",
    mode: "learn",
    receiver: "alpha",
    receipt: "",
    parent: None,
    response: Some(digest(data.stringify())),
    attempts: 1,
    stage: "running",
    pid: 0,
  }
  let choice : Json = {
    "quote": "rewrite",
    "reason": "overwrite",
    "verdict": "reject",
    "taste": "small",
    "intuition": "try",
    "switch_if": "if too slow wait",
    "choice": 2,
    "adjustments": [0, 2],
    "action": "observe",
    "disposition": "act",
  }
  let record = decision_record(dir, w, choice.stringify())
  assert_true(
    @json.parse(record)
    is { "quote": "observation", "reason": "evidence", "verdict": "first", .. },
  )
  let receipt = bind_reading(dir, w, gate, page, record)
  assert_eq(
    receipt,
    "keeper-inquiry:" + digest(@fs.read_file(dir + "/reading.json").text()),
  )
  for
    (provider, raw) in [
      ({ ..gate, model: "moongate/other", }, record),
      ({ ..gate, url: "http://different", }, record),
      (gate, record.replace(old="[0,2]", new="[0,0]")),
      (gate, record.replace(old="\"act\"", new="\"publish\"")),
    ] {
    try bind_reading(dir, w, provider, page, raw) catch {
      _ => ()
    } noraise {
      _ => fail("Accepted conflicting decision")
    }
  }
  write(path, data.stringify() + " ")
  try decision_record(dir, w, choice.stringify()) catch {
    _ => ()
  } noraise {
    _ => fail("Changed comparison")
  }
}
