///|
test "history is bound to the screened symbol, signal day, and tape units" {
  let picks : Array[Json] = [{ "symbol": "600000.SH" }]
  let tape : Json = {
    "adjusted": false,
    "day": "2026-12-25",
    "days": [
      { "day": "2026-12-23", "bars": { "600000.SH": [1, 2, 1, 2, 40, 3] } },
      { "day": "2026-12-24", "bars": {} },
      { "day": "2026-12-25", "bars": { "600000.SH": [3, 4, 2, 4, 50, 1.2345] } },
    ],
  }
  assert_true(
    selection_history(tape, picks, "600000.SH", 2)
    is {
      "rows": [["2026-12-24", Null], ["2026-12-25", 3, 4, 2, 4, 50, 12345]],
      ..
    },
  )
  assert_true(
    (Some(selection_history(tape, picks, "600001.SH", 2)) catch { _ => None })
    is None,
  )
  guard tape is Object(fields) else { fail("fixture") }
  fields["day"] = "2026-12-24"
  assert_true(
    (Some(selection_history(tape, picks, "600000.SH", 2)) catch { _ => None })
    is None,
  )
}

///|
test "compiler repairs lag zero, shorthand and shared nested lags without shadowing user names" {
  let value = canonical_formula({
    "program": [
      ["lagtmp2", "lag", "open", 0],
      ["close", "id", "high"],
      ["ret", "div", "close", "lag", "volume", 1],
      ["val", "mul", "close", "lag", "volume", 1],
      ["future", "lag", "c", -1],
    ],
    "cross": [["top", "rank", "low", 0]],
  })
  assert_true(
    value
    is {
      "program": [
        ["lagtmp2", "id", "o"],
        ["close", "id", "hp"],
        ["lagtmp2x", "lag", "v", 1],
        ["ret", "div", "close", "lagtmp2x"],
        ["val", "mul", "close", "lagtmp2x"],
        ["future", "lag", "c", -1],
      ],
      "cross": [["top", "rank", "l", 0]],
      ..
    },
  )
  assert_eq(canonical_formula(value), value)
  assert_true(has_future_lag(["x", "lag", "c", -1]))
  assert_true(has_future_lag(["x", "gt", "c", ["lag", "amount", -1]]))
  assert_true(has_future_lag(["x", "gt", "c", "lag(amount, -1)"]))
  assert_false(has_future_lag(["x", "gt", "c", -1]))
}

///|
test "a compiled score can still be one bar short or ignore C(t)" {
  let plan : Json = {
    "implementation": "C(t)",
    "history": 22,
    "cross": [],
    "program": [
      ["base", "mean", "amount", 20],
      ["past", "lag", "base", 2],
      ["score", "id", "past"],
      ["old", "lag", "c", 2],
      ["eligible", "gt", "old", 1],
      ["unused", "id", "c"],
    ],
  }
  assert_false(missing_today(plan).is_empty())
  assert_true(
    align_explicit_mean("（t-22 至 t-3）成交额均值", plan)
    is { "history": 23, "program": [_, ["past", "lag", "base", 3], ..], .. },
  )
  assert_eq(align_explicit_mean("t-22 至 t-3 无关的条件", plan), plan)
  assert_eq(
    align_explicit_mean(
      "t-22 至 t-3成交额均值和t-21 至 t-2成交额均值", plan,
    ),
    plan,
  )
}

///|
test "restore an author's search and separate formula draft from executable fields" {
  let wiki : Json = { "action": "wiki", "need": "source", "query": "a b" }
  assert_true(
    author_specification(wiki) is { "why": "source", "query": "a b", .. },
  )
  let code : Json = {
    "action": "test",
    "why": "q",
    "program": [["score", "id", "c"]],
    "cross": [],
    "h": 2,
  }
  let draft = author_specification(code)
  assert_true(
    draft is { "implementation": String(s), "h": 2, .. } && s.contains("score"),
  )
  assert_false(draft is { "program": _, .. })
  assert_eq(author_specification(draft), draft)
}

///|
test "raw close keeps the adjusted cursor and rejects one missing main-board match" {
  let bars : Map[String, Json] = Map([])
  for i in 0..<2800 {
    bars[i.to_string()] = []
  }
  let days = Array::make(85, Json::null())
  days[83] = { "day": "2026-12-18" }
  days[84] = { "day": "2026-12-21", "bars": bars }
  let tape : Json = {
    "day": "2026-12-21",
    "through": "2026-12-18",
    "adjusted": false,
    "sessions": [{ "date": "2026-12-21", "commit": "receipt" }],
    "days": days,
  }
  let row : Json = {
    "day": "2026-12-21",
    "complete": true,
    "traded": 2800,
    "matched": 2800,
    "missing": 0,
    "conflicts": [],
  }
  let proof : Json = {
    "day": "2026-12-21",
    "official_through": "2026-12-18",
    "sessions": [row],
    "eligible": 2799,
    "amount_excluded": 0,
    "adjusted": false,
    "orders_enabled": false,
  }
  assert_true(
    strategy_market(tape, proof, "key")
    is {
      "adjusted_through": "2026-12-18",
      "verified_through": "2026-12-21",
      ..
    },
  )
  guard row is Object(fields) else { fail("fixture") }
  fields["matched"] = 2799
  assert_true(
    (Some(strategy_market(tape, proof, "key")) catch { _ => None }) is None,
  )
}

///|
/// Optional read-only acceptance using the installed session journal.
/// Verify mature marks even when no study has reached its final review.
async test "both forecast receipts and all original market marks are intact" {
  guard @env.get_env_var("MOONTOWN_STRATEGY_AUDIT_ROOT") is Some(root) else {
    return
  }
  guard read_daily(root + "/strategies/registry.json")
    is { "studies": Array(studies), "day": String(day), .. } else {
    fail("Missing registry")
  }
  let log = open_history(root)
  let mut total = 0
  for study in studies {
    guard study is { "id": String(id), .. } &&
      log.filter(p => p is { "public": { "id": String(k), .. }, .. } && k == id)
      is [row] &&
      row
      is {
        "folder": String(folder),
        "public": { "measurement": { "h": h, .. }, .. },
        ..
      } &&
      strategy_study(root, row, day) is Some({ "marks": Array(marks), .. }) else {
      fail("Missing study")
    }
    let valid = marks.filter(m => !(m is { "missing": true, .. }))
    if !valid.is_empty() {
      check_settlements(root + "/commons/" + folder, valid, h)
      total += valid.length()
    }
  }
  assert_true(total > 0)
  println("Verified prospective marks: " + total.to_string())
}

///|
async test "recompile archived drafts without reopening the original decision" {
  guard @env.get_env_var("MOONTOWN_DRAFT_AUDIT") is Some(dir) else { return }
  let work = @fs.tmpdir(prefix="draft-audit-")
  defer @fs.rmdir(work, recursive=true)
  let intent = read_daily(dir + "/intent.json")
  guard @fs.readdir(dir).filter(s => s.has_prefix("implement-")) is [folder] &&
    read_daily(dir + "/" + folder + "/answer.json")
    is { "text": String(text), .. } else {
    fail("Missing implementation")
  }
  let parsed = @json.parse(json_envelope(text))
  let candidate = formula_candidate(intent, parsed, false)
  assert_eq(formula_diagnostic(work, candidate), "")
}

///|
async test "paper approval becomes usable only after its actual review, with the original receipt" {
  let root = @fs.tmpdir(prefix="strategy-clock-")
  defer @fs.rmdir(root, recursive=true)
  let receipt : Json = {
    "id": "idea",
    "approved": "2026-12-25",
    "through": "2026-12-23",
    "orders_enabled": false,
  }
  let registry : Json = {
    "day": "2026-12-23",
    "market": { "sha256": "snapshot" },
    "promoted": [receipt],
    "orders_enabled": false,
  }
  assert_true(
    strategy_status(root) is { "status": "awaiting_verified_market", .. },
  )
  daily_dir(root + "/strategies")
  persist(root + "/strategies/registry.json", registry.stringify())
  persist(root + "/strategies/" + sha("idea") + ".json", receipt.stringify())
  assert_true(approved_scores(root, "2026-12-25").is_empty())
  assert_eq(approved_scores(root, "2026-12-28"), ["idea"])
  assert_true(strategy_status(root) is { "signals": [], .. })
}
