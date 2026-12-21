///|
fn sample_nomination() -> Json {
  {
    "status": "observed",
    "day": "2026-12-16",
    "by": "I",
    "decision": {
      "action": "nominate",
      "symbol": "000001.SZ",
      "view": "对照",
      "reason": "名次",
      "invalidate": "两日回落",
    },
    "review": {
      "reviewed": true,
      "day": "2026-12-16",
      "raw_through": "2026-12-16",
      "official_through": "2026-12-11",
      "historical_pass": true,
      "prospective_pass": false,
      "scored": false,
      "orders_enabled": false,
      "pick": {
        "symbol": "000001.SZ",
        "name": "样本",
        "rank": 2,
        "close": 10,
      },
      "h": 2,
      "early": { "n": 10, "vs_momentum": 0.2 },
      "late": { "n": 8, "vs_momentum": 0.1 },
    },
  }
}

///|
async test "reviewed decisions enter a private MoonChat once and never after midnight" {
  let root = @fs.tmpdir(prefix="nomination-channel")
  defer @fs.rmdir(root, recursive=true)
  let sample = sample_nomination()
  guard sample
    is { "decision": choice, "review": review, "day": String(day), .. } else {
    fail("sample")
  }
  let close : NominationDay = {
    day,
    folder: root,
    tape: {},
    peers: {},
    proof: "",
    quotes: @async.Mutex(),
  }
  let channel = root + "/private"
  deliver_nomination(close, sample, "2026-12-17", () => channel)
  assert_true(@bus.timeline(channel).is_empty())
  daily_dir(root + "/I")
  persist(root + "/I/review.json", review.stringify())
  persist(root + "/I/decision.json", choice.stringify())
  deliver_nomination(close, sample, day, () => channel)
  deliver_nomination(close, sample, day, () => channel)
  assert_true(
    @bus.timeline(channel) is [{ "alert": true, "room": "market", .. }],
  )
  assert_eq(read_daily(root + "/I/message.json"), @bus.timeline(channel)[0])
}

///|
test "an author can pass and cannot override the score implementation or horizon" {
  assert_true(
    nomination_intent({ "action": "pass", "why": "缺数据" })
    is { "action": "pass", .. },
  )
  let plan : Json = {
    "action": "test",
    "topic": "检验",
    "why": "依据",
    "refute": "边界",
    "history": 12,
    "h": 2,
    "implementation": "算法",
    "schedule": { "basis": "valid", "minimum": 6, "every": 2 },
    "moonbit": "untrusted",
    "pair": true,
    "version": "arbitrary",
  }
  let fixed = nomination_intent(plan)
  assert_true(fixed is { "amount_unit": "CNY", .. })
  assert_false(fixed is { "moonbit": _, .. })
  assert_false(fixed is { "pair": _, .. })
  assert_false(fixed is { "version": _, .. })
  let code : Json = { "h": 5, "cross": [], "program": [["score", "id", "c"]] }
  assert_true(attach_implementation(fixed, code) is { "h": 2, .. })
  guard plan is Object(fields) else { fail("plan") }
  fields["h"] = 6
  assert_true((Some(nomination_intent(plan)) catch { _ => None }) is None)
}

///|
test "nomination requires a reproduced member, judgment, rationale and invalidation" {
  guard sample_nomination()
    is { "decision": reply, "review": { "pick": pick, .. }, .. } else {
    fail("example")
  }
  assert_eq(nomination_pick(reply, [pick]), Some(pick))
  assert_eq(
    nomination_pick({ "action": "pass", "why": "不足" }, [pick]),
    None,
  )
  assert_true((Some(nomination_pick(reply, [])) catch { _ => None }) is None)
  guard reply is Object(fields) else { fail("reply") }
  fields["invalidate"] = ""
  assert_true(
    (Some(nomination_pick(reply, [pick])) catch { _ => None }) is None,
  )
}

///|
test "an expired or rejected review never creates a research alert" {
  let approved = sample_nomination()
  let day = "2026-12-16"
  guard nomination_notice(approved, day) is Some((_, message)) else {
    fail("missing")
  }
  assert_true(
    message.contains("两日回落") &&
    message.contains("2026-12-11") &&
    message.contains("未通过前瞻验证"),
  )
  assert_eq(nomination_notice(approved, "2026-12-17"), None)
  guard approved is { "review": Object(review), .. } else { fail("review") }
  review["historical_pass"] = false
  assert_eq(nomination_notice(approved, day), None)
  review["historical_pass"] = true
  review["orders_enabled"] = true
  assert_eq(nomination_notice(approved, day), None)
}

///|
test "a live slate does not echo the older provisional watch list" {
  let slate = verified_slate({
    "day": "2026-12-16",
    "status": "reviewed",
    "active": { "a": { "verified": false }, "b": { "verified": true } },
  })
  assert_true(slate is { "active": { "b": _, .. }, .. })
  assert_false(slate is { "active": { "a": _, .. }, .. })
}

///|
async test "restart charges only the new nomination step and leaves the research cursor unchanged" {
  let root = @fs.tmpdir(prefix="nomination-budget")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let day = daily_clock().0
  let h : Habitat = {
    root,
    log: [],
    roles: {},
    updates: [],
    day,
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    limit: 3,
    close_team: ["D"],
  }
  let s = begin_wake(initial_life("D"), "explore", day, 0)
  assert_true(reserve_wake(h, s))
  assert_true(nomination_charge(h, day, "D", "hypothesis"))
  assert_true(nomination_charge(h, day, "D", "hypothesis"))
  assert_true(nomination_charge(h, day, "D", "pick"))
  assert_false(nomination_charge(h, day, "G", "hypothesis"))
  assert_false(nomination_charge(h, "2000-01-01", "D", "pick"))
  assert_eq(read_life(root, "D").folder, s.folder)
  assert_true(
    read_daily(root + "/commons/live/budget-" + decision_day(root) + ".json")
    is [_, _, _],
  )
}

///|
test "correcting units cannot rewrite a formula and changes its scientific identity" {
  let old : Json = {
    "program": [["score", "div", "amount", "v"], ["eligible", "id", 1]],
    "history": 10,
    "h": 2,
    "cross": [],
  }
  guard old is Object(spec) else { fail("spec") }
  let next = spec.copy()
  next["amount_unit"] = "CNY"
  let plan = Json::object(next)
  assert_true(unit_correction(old, plan))
  assert_true(open_signature(old) != open_signature(plan))
  assert_true(inherit_method(Map([]), next) == plan)
  next["h"] = 3
  assert_false(unit_correction(old, Json::object(next)))
}
