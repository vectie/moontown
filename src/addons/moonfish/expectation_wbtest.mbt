///|
test "event revision sees exactly first block through the last observed opening" {
  let sessions : Array[Json] = Array::makei(60, i => {
    ({ "source": { "day": i } } : Json)
  })
  let tape : Json = {
    "sessions": sessions,
    "calendar_sha": "fixture",
    "adjusted": false,
  }
  guard opening_cut(tape, 15)
    is { "day": Number(44, ..), "sessions": Array(a), .. } else {
    fail("Not cut")
  }
  assert_eq(a.length(), 45)
  let person : Json = {
    "by": "A",
    "probes": [],
    "query": {},
    "daily": sessions[30:].to_owned(),
  }
  guard opening_packet(person, 0) is { "daily": Array(days), .. } &&
    opening_packet(person, 15) is { "daily": Array(holdout), .. } else {
    fail("Missing authors")
  }
  assert_eq(days + holdout, sessions[30:].to_owned())
  assert_eq(days.last(), a.last())
}

///|
test "diagnose recall separately from filtered, runner-up, and missing labels" {
  let inputs : Array[Json] = []
  let days : Array[Json] = []
  for i in 0..<15 {
    inputs.push({
      "target": i,
      "rows": [{ "code": "top", "b": [1] }, { "code": "other", "b": [2] }],
    })
    let values : Json = if i == 0 { [0.1, Json::null()] } else { [0.1, 0.01] }
    let outcome : Json = if i == 1 {
      { "status": "unknown" }
    } else {
      { "hit": false }
    }
    days.push({
      "target": i,
      "actual": 2,
      "captured": ["other"],
      "after": outcome,
      "prediction": {
        "reason": "selected",
        "symbol": "top",
        "evidence": { "b": [1] },
        "probability": 0.1,
        "event_probabilities": values,
      },
    })
  }
  let result = event_feedback({ "by": "A", "daily": days }, {
    "by": "A",
    "daily": inputs,
  })
  assert_true(
    result
    is {
      "recalled": Number(15, ..),
      "unseen": Number(15, ..),
      "counts": {
        "missed_ranked": Number(14, ..),
        "missed_filtered": Number(1, ..),
        "wrong_pick": Number(14, ..),
        "unknown": Number(1, ..),
        ..
      },
      ..
    },
  )
  assert_false(result.stringify().contains("other"))
  assert_false(result.stringify().contains("top"))
}

///|
test "flag mistaken seven-column guard but accept seven rows" {
  assert_true(incompatible_event_shape("if b[3].length() < 7 { return None }"))
  assert_false(
    incompatible_event_shape(
      "if b.length() < 7 || b[4].length() < 6 { return None }",
    ),
  )
}

///|
async test "an opening formula cannot run with the OHLCV-only replay contract" {
  assert_true(
    try {
      ignore(library_replay("", { "entry": "opening" }, Json::null()))
      false
    } catch {
      e => e.to_string().contains("overnight event panel")
    },
  )
}

///|
/// Optional integration check. Poison the target bar of the last training
/// example and every later price with stale data. Remove every later release.
/// Only the untouched archive is ever used to evaluate investment outcomes.
async test "real event panel is invariant to later bars and disclosures" {
  guard @env.get_env_var("MOONTOWN_OPENING_TEST_DIR") is Some(dir) else {
    return
  }
  let root = dir.split("/limit-up/").to_array()[0].to_owned()
  let prior = read_daily(dir + "/../opening/revision/methods.json")
  guard prior is { "day": String(day), .. } &&
    read_daily(dir + "/inputs.json") is { "results": Array(rows), .. } &&
    rows[0] is { "daily": Array(days), .. } &&
    days[14] is { "day": String(signal), "target": String(next), .. } else {
    fail("No open study")
  }
  let tape = limit_archive(root, day, 5)
  guard tape is { "sessions": Array(frames), .. } &&
    frames[frames.length() - 17]
    is {
      "source": { "day": String(anchor), "bars": bars, "names": names, .. },
      ..
    } &&
    anchor == signal else {
    fail("Unpaired market")
  }
  for session in frames[frames.length() - 16:] {
    guard session is { "source": Object(source), .. } else { fail("No bars") }
    source["bars"] = bars
    source["names"] = names
  }
  let panel = read_daily(dir + "/panel.json")
  guard panel is Object(fields) &&
    panel
    is {
      "summary": coverage,
      "events": Array(events),
      "reports": Array(reports),
      "annual": annual,
      ..
    } else {
    fail("No archive")
  }
  let early = events.filter(e => {
    e is { "available": String(at), .. } && at < next + " 09:15:00"
  })
  let estimates = reports.filter(r => {
    r is { "at": String(at), .. } && at <= signal + " 15:00:00"
  })
  assert_true(
    early.length() < events.length() && estimates.length() < reports.length(),
  )
  fields["events"] = Json::array(early)
  fields["reports"] = Json::array(estimates)
  let authors = read_daily(dir + "/authors.json")
  let job : Json = {
    "contract": "moonfish.expectation-panel.v1",
    "tape": tape,
    "prior": prior,
    "plans": read_daily(dir + "/questions.json"),
    "freeze": read_daily(dir + "/search.json"),
    "authors": authors,
    "authors_sha": sha(authors.stringify()),
    "coverage": coverage,
    "catalog_sha": sha(panel.stringify()),
    "reports": estimates,
    "annual": annual,
    "events": early,
  }
  let scratch = @fs.tmpdir(prefix="town-opening-audit")
  defer @fs.rmdir(scratch, recursive=true)
  let task = scratch + "/prefix.job"
  persist(task, job.stringify())
  guard supervised_result(task) is { "results": Array(changed), .. } &&
    changed.length() == 9 else {
    fail("No comparison")
  }
  let mut different = false
  for i, item in changed {
    assert_true(opening_packet(rows[i], 0) == opening_packet(item, 0))
    if opening_packet(rows[i], 15) != opening_packet(item, 15) {
      different = true
    }
  }
  assert_true(different)
}

///|
async test "opening resume binds the exact submitted features and the returned probabilities" {
  let dir = @fs.tmpdir(prefix="town-ledger-resume")
  defer @fs.rmdir(dir, recursive=true)
  let packet : Json = { "rows": [1, 2, 3] }
  let value : Json = { "scores": [0.1] }
  persist(dir + "/prior.json", value.stringify())
  persist(
    dir + "/prior.json.proof",
    sha(packet.stringify()) + " " + sha(value.stringify()),
  )
  assert_eq(opening_review(dir, "prior", packet), value)
  assert_true(
    try {
      ignore(opening_review(dir, "prior", { "rows": [3, 2, 1] }))
      false
    } catch {
      e => e.to_string().contains("Changed event study")
    },
  )
}
