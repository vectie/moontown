///|
async test "a followup can test its original problem while a new close can only adopt unchanged earlier public scores" {
  let root = @fs.tmpdir(prefix="market-link-")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/studies/market")
  daily_dir(root + "/commons/run/A")
  let day = "2026-12-15"
  persist(root + "/studies/market/" + day + ".json.sha", sha("tape"))
  let log = [
    live_post("B", "idea", "", "idea"),
    live_post("A", "ask", "idea", "ask"),
  ]
  let ctx : Json = { "active": "ask", "thread": {}, "board": [] }
  let s = { ..initial_life("A"), day, reason: "followup", }
  attach_field(root, s, log, ctx)
  assert_true(
    ctx is { "market": { "line": { "links": 2, "replays": 0, .. }, .. }, .. },
  )
  let draft : Json = {
    "action": "test",
    "topic": "q",
    "why": "hypothesis",
    "refute": "stop",
    "need": "outcomes",
    "history": 6,
    "h": 1,
    "schedule": { "basis": "valid", "every": 1, "minimum": 4 },
    "implementation": "spec",
    "parent": "idea",
    "wake": { "on": ["result"], "intent": "measure", "after_minutes": 0 },
  }
  assert_true(valid_intent(draft, ctx))
  let plan = attach_implementation(draft, {
    "program": [["eligible", "id", 1], ["score", "id", "c"]],
    "cross": [],
  })
  let evidence : Json = { "plan": plan }
  persist(root + "/commons/run/A/evidence.json", evidence.stringify())
  let entry : Json = {
    "day": day,
    "folder": "run/A",
    "by": "A",
    "book": "idea" + sha(evidence.stringify())[:20].to_owned(),
    "fingerprint": open_signature(plan),
    "public": {
      "by": "A",
      "id": "score",
      "status": "replayed",
      "refute": "stop",
      "topic": "q",
      "parent": "idea",
      "measurement": { "early": { "n": 6 }, "late": { "n": 5 } },
    },
  }
  log.push(entry)
  assert_true(recent_scores(root, log, day).is_empty())
  let tomorrow = "2026-12-16"
  let packet : Json = { "prior_scores": recent_scores(root, log, tomorrow) }
  let adoption : Json = {
    "action": "adopt",
    "parent": "score",
    "why": "verify",
    "history": 42,
    "h": 4,
  }
  let adopted = adopt_score(root, log, tomorrow, packet, adoption)
  assert_eq(open_signature(adopted), open_signature(plan))
  assert_false(adopted is { "wake": _, .. })
  assert_true(
    (Some(adopt_score(root, log, tomorrow, { "prior_scores": [] }, adoption)) catch {
      _ => None
    })
    is None,
  )
  let hidden = public_rows(log, "", ["score"])
  assert_true(
    (Some(adopt_score(root, hidden, tomorrow, packet, adoption)) catch {
      _ => None
    })
    is None,
  )
  log.push(live_post("A", "drop", "score", "drop"))
  assert_true(recent_scores(root, log, tomorrow).is_empty())
  assert_true(
    (Some(adopt_score(root, log, tomorrow, packet, adoption)) catch {
      _ => None
    })
    is None,
  )
}

///|
async test "a sealed decision to abstain releases the unused pick only" {
  let root = @fs.tmpdir(prefix="unused-pick")
  defer @fs.rmdir(root, recursive=true)
  let now = 1797757200L + 86400L
  let day = shanghai_clock(now).0
  let used = [close_key(day, "A", "hypothesis")]
  let team = ["A", "B"]
  assert_eq(close_reservations(root, team, used, now).length(), 3)
  let home = close_directory(root, day) + "/A"
  daily_dir(home)
  persist(home + "/result.json", ({ "status": "abstained" } : Json).stringify())
  assert_eq(close_reservations(root, team, used, now), [
    close_key(day, "B", "hypothesis"),
    close_key(day, "B", "pick"),
  ])
}

///|
/// Optional offline acceptance with a sealed local snapshot. All worker
/// receipts land in a temporary directory. Never publish or create a pick.
async test "field replay on an operator supplied real close" {
  guard @env.get_env_var("MOONTOWN_FIELD_REPLAY_ROOT") is Some(root) else {
    return
  }
  let day = @env.get_env_var("MOONTOWN_FIELD_REPLAY_DAY").unwrap()
  let folder = close_directory(root, day)
  let raw = @fs.read_file(folder + "/market.json").text()
  assert_eq(sha(raw), @fs.read_file(folder + "/market.sha").text())
  guard @json.parse(raw) is { "tape": tape, "peers": peers, .. } &&
    tape is { "day": String(close), "days": Array(days), .. } &&
    close == day &&
    days.length() == 85 else {
    fail("Invalid close")
  }
  let log = visible_history(root, "", open_history(root)).filter(row => {
    row is { "day": String(d), .. } && d < day
  })
  let scores = recent_scores(root, log, day)
  assert_false(scores.is_empty())
  let offered : Json = { "prior_scores": scores }
  let dir = @fs.tmpdir(prefix="field-replay-")
  defer @fs.rmdir(dir, recursive=true)
  // Exercise a matured historical cohort without inserting it into the
  // prospective ledger or using it for a pick. No author or topic chosen.
  for item in log {
    guard item
      is {
        "folder": String(work),
        "day": String(at),
        "result": String(hash),
        "public": {
          "id": String(id),
          "status": "replayed",
          "measurement": { "h": Number(h, ..), .. },
          ..
        },
        ..
      } &&
      days[days.length() - 2 - h.to_int()] is { "day": String(start), .. } &&
      start == at else {
      continue
    }
    let result = read_daily(root + "/commons/" + work + "/experiment.json")
    guard result is { "freeze": freeze, .. } && sha(result.stringify()) == hash else {
      fail("Changed cohort")
    }
    let settle = open_compute(dir, {
      "contract": "moonfish.factor.v1",
      "tape": tape,
      "settle": freeze,
    })
    guard settle is { "mature": true, "outcome": mark, .. } else {
      fail("missing settlement")
    }
    if open_mark("valid", at, mark) is Some(actual) {
      let arrivals = incoming_updates(
        [item],
        day,
        [
          {
            "id": id,
            "at": day,
            "new_outcomes": 1,
            "changes": [actual],
            "status": "observing",
          },
        ],
        [],
      )
      assert_true(arrivals is [{ "feedback": { "marks": [_], .. }, .. }])
      println(
        ({ "historical_settlement_only": id, "signal": at, "at": day } : Json).stringify(),
      )
    }
  }
  let candidates = []
  for score in scores {
    guard score is { "id": String(parent), "by": by, .. } else {
      fail("Missing origin")
    }
    let plan = adopt_score(root, log, day, offered, {
      "action": "adopt",
      "why": "replay",
      "parent": parent,
    })
    let screen = open_compute(dir, {
      "contract": "moonfish.nomination.v1",
      "tape": tape,
      "peers": peers,
      "stage": "screen",
      "plan": plan,
    })
    let trial = open_compute(dir, {
      "contract": "moonfish.factor.v1",
      "plan": plan,
      "tape": tape,
    })
    guard screen is { "plan_sha": String(hash), "picks": Array(picks), .. } &&
      hash == sha(plan.stringify()) &&
      trial is { "freeze": { "lead": Array(lead), .. }, .. } else {
      fail("not bound")
    }
    if research_priority(score, open_brief(trial)) is Some(priority) {
      candidates.push(priority)
    }
    for pick in picks {
      guard pick is { "symbol": symbol, "rank": Number(rank, ..), .. } &&
        lead.get(rank.to_int() - 1) == Some(symbol) else {
        fail("mismatched rank")
      }
    }
    println(
      (
        {
          "origin": parent,
          "by": by,
          "eligible_picks": picks.length(),
          "replay": open_brief(trial),
        } : Json).stringify(),
    )
  }
  let best = best_lead(candidates)
  guard best
    is {
      "candidate": { "id": id, "by": by, .. },
      "weakest_edge_pp": edge,
      "compared": total,
      ..
    } else {
    fail("no comparable score")
  }
  println(
    (
      {
        "historical_focus": id,
        "author": by,
        "weakest_edge_pp": edge,
        "compared": total,
      } : Json).stringify(),
  )
}

///|
async test "a late weekday close keeps all nine hypotheses and choices inside 720, even on restart" {
  let root = @fs.tmpdir(prefix="close-reserve")
  defer @fs.rmdir(root, recursive=true)
  daily_dir(root + "/commons/live")
  let h = {
    ..split_fixture(root),
    close_team: research_residents,
    limit: 720,
    roles: {},
  }
  let now = 1797757200L + 86400L
  let day = decision_day(root, now~)
  assert_eq(day, "2026-12-21")
  let ledger = root + "/commons/live/budget-" + day + ".json"
  let used = Array::makei(701, i => "wake-" + i.to_string())
  resident_write(ledger, ToJson::to_json(used).stringify())
  assert_true(charge_decision(h, "wake-last", now~))
  assert_false(charge_decision(h, "wake-one-more", now~))
  assert_eq(close_reservations(root, h.close_team, used, now).length(), 18)
  assert_eq(
    close_reservations(root, h.close_team, used, now - 86400L).length(),
    0,
  )
  assert_eq(
    close_reservations(root, h.close_team, used, now + 7L * 3600L).length(),
    0,
  )
  for stage in ["hypothesis", "pick"] {
    for by in research_residents {
      let job = close_key(day, by, stage)
      assert_true(charge_decision(h, job, now=now + 4200L))
      assert_true(charge_decision(h, job, now=now + 4500L))
      assert_false(charge_decision(h, "wake-extra", now=now + 5000L))
    }
  }
  let keys : Array[String] = @json.from_json(read_daily(ledger))
  assert_eq(keys.length(), 720)
  assert_eq(Set::from_array(keys).length(), 720)
  assert_eq(close_reservations(root, h.close_team, keys, now).length(), 0)
}

///|
test "only uninterrupted self questions can pause and a new branch, result or peer releases them" {
  let log = [
    live_post("A", "one", "", "ask"),
    live_post("A", "two", "one", "ask"),
    live_post("A", "three", "two", "ask"),
  ]
  let day = "2026-12-15"
  guard quiet_chain(log, "A", "three", day) is Some(key) else {
    fail("no pause")
  }
  log.push(live_post("A", "four", "three", "ask"))
  assert_eq(quiet_chain(log, "A", "four", day), Some(key))
  assert_eq(quiet_chain(log, "A", "four", "2026-12-16"), None)
  log.push(live_post("B", "answer", "one", "report"))
  assert_eq(quiet_chain(log, "A", "four", day), None)
  log.push(live_post("A", "factor", "answer", "replayed"))
  assert_eq(quiet_chain(log, "A", "factor", day), None)
  let summary = observe_commons(log).summary
  assert_true(
    summary
    is {
      "factor_replays": 1,
      "linked_factor_replays": 1,
      "peer_linked_factor_replays": 1,
      ..
    },
  )
  assert_true(
    field_line(log, "factor")
    is { "origin": { "id": "one", .. }, "replays": 1, "diagnostics": 1, .. },
  )
  assert_true(
    field_line(public_rows(log, "", ["answer"]), "factor")
    is { "incomplete": true, "links": 1, .. },
  )
}

///|
async test "forward changes teach the subscribed question once and missing samples are not observations" {
  let root = @fs.tmpdir(prefix="field-feedback")
  defer @fs.rmdir(root, recursive=true)
  let log = [live_post("A", "a", "", "replayed")]
  let owner = record_turn(
    no_threads(),
    sample_thread("open", "x", "", "k", 1, 0),
    {
      "wake": { "on": ["result"] },
      "thread": { "next": "wait", "judgment": "prior", "question": "why" },
    },
    "a",
    "d",
  )
  let s = initial_life("A")
  let changes : Json = [
    { "signal": "first", "vs_pool": -1.0 },
    { "signal": "gap", "missing": true },
  ]
  let updates = incoming_updates(
    log,
    "today",
    [
      {
        "id": "a",
        "at": "today",
        "new_outcomes": 2,
        "changes": changes,
        "status": "observing",
      },
    ],
    [],
  )
  let h = { ..split_fixture(root), log, updates, day: "today", }
  let inbox = collect_inbox(h, s, owner)
  guard inbox.queued is [{ notice: Some(note), event, .. }] else {
    fail("no feedback")
  }
  assert_true(
    note
    is {
      "observed": {
        "audit": { "marks": [{ "vs_pool": -1, .. }], "missing": 1, .. },
        ..
      },
      ..
    },
  )
  assert_true(
    thread_revision(
      {
        "previous": "prior",
        "review": Json::null(),
        "result": Json::null(),
        "delivery": note,
      },
      {
        "judgment": "new",
        "revision": { "evidence": event, "why": "counterexample" },
      },
    )
    is Object(_),
  )
  assert_true(
    collect_inbox(h, s, { ..owner, inbox: delivered(Some(inbox), event), }).queued.is_empty(),
  )
  assert_true(collect_inbox(h, initial_life("B"), owner).queued.is_empty())
  assert_true(collect_inbox(h, s, no_threads()).queued.is_empty())
  let legacy : Array[Json] = [
    {
      "folder": "nomination-corrected-2026-12-16/A",
      "by": "A",
      "public": {
        "by": "A",
        "id": "old",
        "status": "replayed",
        "topic": "original",
      },
    },
  ]
  let forwarded = incoming_updates(
    legacy,
    "today",
    [
      {
        "id": "old",
        "at": "today",
        "new_outcomes": 2,
        "changes": changes,
        "status": "observing",
      },
    ],
    [],
  )
  let upgraded = { ..h, log: legacy, updates: forwarded, }
  assert_true(
    collect_inbox(upgraded, s, no_threads()).queued
    is [
      {
        anchor: "old",
        notice: Some({ "forward": { "marks": [_], .. }, .. }),
        ..
      },
    ],
  )
  assert_true(
    collect_inbox(upgraded, initial_life("B"), no_threads()).queued.is_empty(),
  )
  let gaps = incoming_updates(
    log,
    "next",
    [
      {
        "id": "a",
        "at": "next",
        "new_outcomes": 1,
        "changes": [{ "missing": true }],
        "status": "observing",
      },
    ],
    [],
  )
  guard collect_inbox({ ..h, day: "next", updates: gaps, }, s, owner).queued
    is [{ notice: Some(gap), .. }] else {
    fail("no gap")
  }
  assert_true(gap is { "forward": { "missing": 1, "marks": [], .. }, .. })
  assert_false(gap is { "observed": _, .. })
}

///|
test "watch prioritizes the weakest relative comparison and never turns a failure into a pass" {
  let day = "2026-12-16"
  let item = sample_nomination()
  guard item is Object(fields) && item is { "review": Object(review), .. } else {
    fail("bad sample")
  }
  fields["status"] = "rejected"
  fields["topic"] = "可检验的问题"
  fields["definition"] = "frozen"
  fields["basis"] = "close"
  review["historical_pass"] = false
  review["plan_sha"] = "frozen"
  review["early"] = {
    "n": 9,
    "gross": -0.4,
    "vs_pool": 0.2,
    "vs_momentum": 0.5,
    "drop_best": -0.02,
  }
  review["late"] = {
    "n": 7,
    "gross": 0.5,
    "vs_pool": 0.6,
    "vs_momentum": 0.1,
    "drop_best": 0.06,
  }
  let lead = review_lead(item, day, "close", "I").unwrap()
  let fragile = research_priority("spike", {
    "early": {
      "n": 10,
      "gross": 0.8,
      "vs_pool": -0.1,
      "vs_momentum": 1,
      "drop_best": 0.4,
    },
    "late": {
      "n": 10,
      "gross": 9,
      "vs_pool": 8,
      "vs_momentum": 6,
      "drop_best": 5,
    },
  }).unwrap()
  let watch = best_lead([fragile, lead])
  assert_true(
    watch
    is {
      "weakest_edge_pp": 0.1,
      "status": "watch_only",
      "candidate": { "by": "I", .. },
      "orders_enabled": false,
      "scored": false,
      ..
    },
  )
  assert_true(
    watch_summary(watch) is Some((title, body)) &&
    title.contains("未通过") &&
    body.contains("两日回落"),
  )
  assert_eq(nomination_notice(item, day), None)
  assert_eq(best_lead([]), Json::null())
  assert_true(review_lead(item, "2026-12-17", "close", "I") is None)
  assert_true(review_lead(item, day, "other", "I") is None)
  assert_true(review_lead(item, day, "close", "A") is None)
  review["reviewed"] = false
  assert_true(review_lead(item, day, "close", "I") is None)
  review["reviewed"] = true
  review["late"] = {
    "n": 1,
    "gross": 3,
    "vs_pool": 4,
    "vs_momentum": 1,
    "drop_best": 3,
  }
  assert_true(review_lead(item, day, "close", "I") is None)
  review["late"] = { "n": 6, "gross": 1 }
  assert_true(review_lead(item, day, "close", "I") is None)
}

///|
async test "offline focus reads a complete historical close without sending an old alert" {
  guard @env.get_env_var("MOONTOWN_FIELD_REVIEW_DAY") is Some(day) else {
    return
  }
  let root = @env.get_env_var("MOONTOWN_FIELD_REPLAY_ROOT").unwrap()
  let close = prepare_nominations(root, day).unwrap()
  guard closing_focus(close) is Some((count, lead)) &&
    count > 0 &&
    watch_summary(lead) is Some(_) else {
    fail("no archived review")
  }
  assert_true(
    lead
    is { "status": "watch_only", "orders_enabled": false, "scored": false, .. },
  )
}
