///|
test "reject unsupported queries, future inputs, unit errors and constant spreads" {
  assert_true(topic("intraday volume"))
  for q in ["https://example.org", "inside:prompt", "v=03", "- -", "ETF\n"] {
    assert_false(topic(q))
  }
  let v : Variable = {
    formula: ["V", "PV", "D", "T"],
    gap: "volume",
    paper: 1,
    lookback: 20,
    percentile: 25,
  }
  assert_true(v.valid(1))
  assert_false(v.valid(0))
  for
    f in [
      ["V", "C", "D", "T"],
      ["D", "D", "O", "O"],
      ["exit", "entry", "C", "O"],
      ["C", "O", "C", "O"],
    ] {
    let bad = { ..v, formula: f, }
    assert_false(bad.valid(1))
  }
  let swapped = { ..v, formula: ["D", "T", "V", "PV"], percentile: 73, }
  assert_eq(v.family(), swapped.family())
  assert_eq(fingerprint([true, false, false]), fingerprint([false, true, true]))
}

///|
test "rank uses prior observations and cannot read future prices" {
  let v : Variable = {
    formula: ["V", "PV", "H", "H"],
    gap: "v",
    paper: 1,
    lookback: 5,
    percentile: 50,
  }
  let data = Array::makei(9, _ => {
    [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0]
  })
  assert_false(custom(v, data, 6))
  data[6][4] = 1.2
  assert_true(custom(v, data, 6))
  data[6][6] = 1.5
  data[7][4] = 50.0
  assert_true(custom(v, data, 6))
}

///|
test "as-of packet binds the exact source, revision and digest" {
  fn packet(end : String, bad : Bool) -> Json {
    let item : Json = {
      "source": "arxiv",
      "access": "free-paper",
      "key": "arxiv:a",
      "url": "https://arxiv.org/abs/a",
      "published": "2020-01-01T00:00:00Z",
      "revision": end,
      "title": "title",
      "summary": "summary",
    }
    {
      "schema": "moonfind.asof.v1",
      "before": "2024-06-01",
      "cards": [
        {
          "topic": "test",
          "record": item,
          "digest": if bad {
            ""
          } else {
            sha(item.stringify())
          },
        },
      ],
    }
  }
  assert_eq(papers(packet("2024-05-31T23:59:59Z", false)).length(), 1)
  for p in [packet("2024-05-01", true), packet("2024-06-01", false)] {
    assert_true((Some(papers(p)) catch { _ => None }) is None)
  }
}

///|
test "strip only a whole JSON code fence without rewriting submitted values" {
  let raw = "{\"query\":\"overnight intraday momentum volume price confirmation\"}"
  assert_true(topic("overnight intraday momentum volume price confirmation"))
  let wrapped = "```json\n" + raw + "\n```"
  assert_eq(json_envelope(wrapped), raw)
  assert_eq(json_envelope("ignore " + wrapped), "ignore " + wrapped)
  assert_eq(json_envelope(wrapped + "\nextra"), wrapped + "\nextra")
}

///|
test "both arms are structured, and a missing source remains invalid" {
  let req = inference("test", 1)
  let a = @json.parse(structured(req, 0, 3))
  let b = @json.parse(structured(req, 1, 3))
  guard a
    is {
      "response_format": {
        "json_schema": { "schema": { "required": Array(old), .. }, .. },
        ..
      },
      ..
    } &&
    b
    is {
      "response_format": {
        "json_schema": { "schema": { "required": Array(new), .. }, .. },
        ..
      },
      ..
    } else {
    fail("Missing grammar")
  }
  assert_eq(old.length(), 8)
  assert_eq(new.length(), 13)
  assert_true(new.contains("paper") && new.contains("formula"))
  let raw : Json = {
    "a": "new",
    "b": "hot",
    "x": 1,
    "y": 0,
    "gap": "volume",
    "formula": ["V", "PV", "H", "H"],
    "lookback": 11,
    "percentile": 50,
    "metric": "win",
    "exit": "1330",
    "direction": 1,
    "reason": "flag",
  }
  assert_true(
    (Some(candidate(raw, 1, [Json::null()])) catch { _ => None }) is None,
  )
}
