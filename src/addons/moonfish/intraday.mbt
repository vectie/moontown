///|
priv enum Fill {
  Cash
  Absent
  OpenRisk
  Closed(Double)
}

///|
/// 10:00 signal. Skip a complete 30-minute bar before the 10:30
/// entry. Only inspect entry and exit availability once a signal fired.
fn simulate(day : Session, arm : Int32) -> Fill raise {
  if arm != 16 {
    guard day.bars.get("10:00:00") is Some(signal) else { return Absent }
    let start = @string.parse_double(signal.open)
    let close = @string.parse_double(signal.close)
    let up = (arm & 1) == 0
    let change = (close - start) * (if up { 1.0 } else { -1.0 })
    if change <= 0.0 || ((arm & 2) != 0 && change * 10000.0 < 35.0 * start) {
      return Cash
    }
    if (arm & 8) != 0 {
      let span = @string.parse_double(signal.high) -
        @string.parse_double(signal.low)
      if change * 2.0 < span {
        return Cash
      }
    }
  }
  guard day.bars.get("11:00:00") is Some(entry) else { return Absent }
  let exit_time = if (arm & 4) == 0 { "14:00:00" } else { "15:00:00" }
  guard day.bars.get(exit_time) is Some(out) else { return OpenRisk }
  Closed(
    10000.0 *
    (@string.parse_double(out.open) / @string.parse_double(entry.open) - 1.0),
  )
}

///|
fn outcome_bits(day : Session) -> String raise {
  let bits = StringBuilder()
  for arm in 0..<16 {
    let bp = match simulate(day, arm) {
      Closed(gross) => gross - 10.0
      Cash => 0.0
      _ => fail("Incomplete discovery session " + day.date)
    }
    for yes in [bp > 0.0, bp < 0.0, bp <= -50.0, bp > 10.0] {
      bits.write_string(if yes { "1" } else { "0" })
    }
  }
  bits.to_string()
}

///|
fn board(days : Array[Session]) -> Json raise {
  guard days.length() == 288 else { fail("Need 288 pre-validation sessions") }
  let rows = policy_rows(days)
  {
    "design": {
      "label": "513130 沪市恒生科技跨境ETF。10点首半小时阳线做多，10:30入、13:30出，无信号空仓，往返10基点。分母含现金日，少亏可能仅因少交易，不能据此推断盈利。",
      "factors": [
        "改为首半小时下跌才做多", "首半小时绝对涨跌幅至少35基点",
        "延长持有至14:30", "首半小时实体至少占高低差一半",
      ],
      "metrics": [
        "扣费盈利日", "扣费亏损日", "净亏至少50基点日", "往返成本提高到20基点后仍盈利的日子",
      ],
      "ceiling": 24,
    },
    "rows": rows,
  }
}

///|
/// The Books receive distinct, historical aggregate observations from
/// the prelude only. No prices or future outcomes go into their pages.
fn observations(prelude : Array[Session]) -> Json raise {
  guard prelude.length() >= 54 else { fail("Insufficient prelude") }
  let inputs : Map[String, Json] = Map([])
  for n, id in ["u2", "u3", "u5"] {
    let pages : Array[String] = []
    for round in 0..<3 {
      let i = 3 * round + n
      let start = prelude.length() * i / 9
      let end = prelude.length() * (i + 1) / 9
      let mut message = "恒生科技跨境ETF \{prelude[start].date} 至 \{prelude[end-1].date}，首半小时定方向，10:30买入，当天卖出，往返10基点。"
      for arm in [0, 1, 4, 5] {
        let mut net = 0.0
        let mut trades = 0
        let mut wins = 0
        for d in start..<end {
          if simulate(prelude[d], arm) is Closed(gross) {
            trades += 1
            net += gross - 10.0
            if gross > 10.0 {
              wins += 1
            }
          }
        }
        let side = if (arm & 1) == 0 { "涨后" } else { "跌后" }
        let exit = if arm < 4 { "13:30" } else { "14:30" }
        message += "\{side}做多至\{exit}，\{trades}次中盈利\{wins}次，净和约\{net.to_int()}基点。"
      }
      pages.push(message)
    }
    inputs[id] = ToJson::to_json(pages)
  }
  Json::object(inputs)
}

///|
/// Follow-up on the same research window. Remove timing from the
/// interventions. The two low bits still describe the same strategies.
fn entry_board(days : Array[Session]) -> Json raise {
  guard board(days) is { "design": Object(design), "rows": Array(rows), .. } else {
    fail("Panel")
  }
  guard design.get("factors") is Some(Array([a, b, _, _])) else {
    fail("Factors")
  }
  design["factors"] = Json::array([a, b])
  design["label"] = Json(
    "恒生科技跨境ETF入场复核。固定10:30买、13:30卖，基线为首半小时上涨才做多。看方向或35基点滤波，非信号日空仓，往返10基点。复用研究日，不作独立验证。减少亏损日也可能只因少交易。",
  )
  let subset : Array[String] = []
  for row in rows {
    guard row is String(bits) else { fail("Invalid outcomes") }
    subset.push(bits[:16].to_owned())
  }
  { "design": Json::object(design), "rows": subset }
}

///|
pub async fn command(args : Array[String]) -> String {
  match args {
    ["station", "inbox", root] => station_inbox(root).stringify()
    ["station", "share", root] => station_share(root).stringify()
    ["station", "reconcile", root] => {
      let index = read_daily(configured("MOONFISH_RESEARCH_INDEX"))
      guard reconciliation_day(index, daily_clock().0) is Some(day) else {
        return "null"
      }
      observation_board(root, index, day).stringify()
    }
    ["station", "coverage", root] => station_coverage(root).stringify()
    ["station", "register-tools", root] =>
      library_migrate(root, open_history(root)).stringify()
    ["station", "verify-tool", root, version, day] =>
      verify_library_tool(root, version, day).stringify()
    ["station", "tools", root] => library_command(root, "list", "").stringify()
    ["station", "tools", root, query] =>
      library_command(root, "list", query).stringify()
    ["station", "tool", root, version] =>
      library_command(root, "show", version).stringify()
    ["station", "explore" | "live", root] => live_station(root).stringify()
    ["station", "follow", root] => follow_close(root).stringify()
    ["station", "recover-answers", root] => recover_station(root).stringify()
    ["station", "sessions", root] => session_status(root).stringify()
    ["station", "nominations", root] =>
      nomination_status(root, daily_clock().0).stringify()
    ["station", "strategies", root] => strategy_status(root).stringify()
    ["station", "limits", root] => limit_status(root).stringify()
    ["station", "design-opening", root] => opening_seed(root).stringify()
    ["station", "study-opening", root] => study_opening(root).stringify()
    ["station", "opening", root] => opening_status(root).stringify()
    ["station", "ask-overnight", dir] => night_questions(dir).stringify()
    ["station", "ask-impact", dir] => impact_questions(dir).stringify()
    ["station", "ask-economics", dir] => econ_questions(dir).stringify()
    ["station", "plan-economics", dir] => econ_methods(dir).stringify()
    ["station", "register-economics", dir] => econ_conditions(dir).stringify()
    ["station", "study-economics", root, target] =>
      replay_economics(root, target).stringify()
    ["station", "search-expectation", dir] =>
      expectation_search(dir).stringify()
    ["station", "draft-expectation", dir] => opening_drafts(dir).stringify()
    ["station", "inputs-expectation", root, target] =>
      opening_input_panel(root, target).stringify()
    ["station", "study-expectation", root, target] =>
      opening_study(root, target).stringify()
    ["station", "plan-impact", dir] => impact_methods(dir).stringify()
    ["station", "register-impact", dir] => impact_freeze(dir).stringify()
    ["station", "revise-impact", dir] => impact_revise(dir).stringify()
    ["station", "study-impact-revision", root, target] =>
      replay_impact(root, target, revision=true).stringify()
    ["station", "study-impact", root, target] =>
      replay_impact(root, target).stringify()
    ["station", "plan-overnight", dir] => night_methods(dir).stringify()
    ["station", "study-overnight", root, target] =>
      replay_nights(root, target).stringify()
    ["station", "design-limits", root, target] =>
      lane_designs(root, target, Json::null()).stringify()
    ["station", "revise-limits", root, target] =>
      revise_lanes(root, target).stringify()
    ["station", "study-limits", root, target] =>
      study_lanes(root, target).stringify()
    ["station", "replay-limits", root, target] =>
      replay_limits(root, target).stringify()
    ["station", "rehearse", root, day, who] =>
      rehearse_nomination(root, day, who).stringify()
    ["station", "replay-close", root, day, who] =>
      rehearse_nomination(root, day, who, archive=true).stringify()
    ["station", "factor-focus", root, day] =>
      field_priority(root, day).stringify()
    ["station", "route-preview", root] => preview_routes(root).stringify()
    ["station", "research-status", root] => open_status(root).stringify()
    ["station", "mayor", root] =>
      ToJson::to_json(
        observe_commons(visible_history(root, "", open_history(root))),
      ).stringify()
    ["station", "study", root, key] => study_run(root, key).stringify()
    ["station", "study-register", root, key] =>
      study_prepare(root, key).stringify()
    ["station", "study-design", root, key] => study_open(root, key).stringify()
    ["station", "opinions", root, key] =>
      station_opinions(root, key, false).stringify()
    ["station", "opinions", root, key, "publish"] =>
      station_opinions(root, key, true).stringify()
    ["station", "tick", root] => station_tick(root).stringify()
    ["station", "forum", root] => resident_forum(root).stringify()
    ["station", "seed", root, source] =>
      resident_seed(root + "/research", source).stringify()
    ["station", "research", root, feeds] => {
      guard read_daily(configured("MOONFISH_RESEARCH_INDEX"))
        is { "source": { "through": String(day), .. }, .. } &&
        day <= daily_clock().0 else {
        fail("Check MoonFish publication")
      }
      resident_research(root + "/research", feeds, day).stringify()
    }
    ["lab", tape, filings, extra, root] => lab_study(tape, filings, extra, root)
    ["lab-status", root] => lab_status(root)
    ["characters", tape, root] => character_study(tape, root)
    ["regimes", tape, root] => regime_study(tape, root)
    ["daily", .. options] => daily_command(options.to_owned())
    ["explore", dir, run] => explore(dir, run)
    ["scout", dir, run] => scout(dir, run)
    ["invent", dir, run, brief] => invent(dir, run, brief)
    ["audit", dir, run, brief] =>
      check_in_isolation(dir, run, brief=Some(brief))
    ["readback", dir, run] => check_in_isolation(dir, run)
    ["information", dir, run, root] => information(dir, run, root)
    ["earnings", feeds, quotes, run] => expectation_study(feeds, quotes, run)
    ["information-audit", dir, run, root] =>
      check_in_isolation(dir, run, calendar=Some(root))
    ["depth", dir, run, root, pulses] => depth_pilot(dir, run, root, pulses)
    ["policy", dir, lock, approved, first, second, out] =>
      policy_benchmark(dir, lock, approved, first, second, out)
    ["entry", dir, out] => {
      let (_, days) = archive(dir, "513130")
      let content = entry_board(discovery_days(days)).stringify()
      @fs.write_file(out, content, create_mode=CreateNew, permission=0o600)
      sha(content)
    }
    ["freeze", dir, archive_path, approved, out]
    | ["freeze", dir, archive_path, approved, out, _, _] => {
      let (primary, days) = archive(dir, "513130")
      let (peer, _) = archive(dir, "513100")
      let text = @fs.read_file(archive_path).text()
      guard sha(text) == approved else { fail("Unreviewed research") }
      let followup = if args.length() == 7 {
        let other = @fs.read_file(args[5]).text()
        guard sha(other) == args[6] else { fail("Changed follow-up") }
        Some((@json.parse(other, reject_duplicate_keys=true), args[6]))
      } else {
        None
      }
      guard nominate(
          days,
          @json.parse(text, reject_duplicate_keys=true),
          approved,
          followup,
        )
        is Object(selection) else {
        fail("Invalid selection")
      }
      selection["primary_input"] = Json(primary)
      selection["cross_input"] = Json(peer)
      let frozen = Json::object(selection).stringify()
      @fs.write_file(out, frozen, create_mode=CreateNew, permission=0o600)
      Json::object({ "sha256": Json(sha(frozen)) }).stringify()
    }
    ["evaluate", dir, file, hash] => {
      let text = @fs.read_file(file).text()
      guard sha(text) == hash &&
        @json.parse(text, reject_duplicate_keys=true)
        is {
          "schema": "moonfish.selection.v1",
          "arm": Number(number, ..),
          "qualified": qualified,
          "panel": String(panel),
          "primary_input": String(source),
          "cross_input": String(check),
          ..
        } &&
        number == number.to_int().to_double() &&
        number >= 0.0 &&
        number < 16.0 &&
        (qualified is True || qualified is False) else {
        fail("Invalid selection")
      }
      let (primary, days) = archive(dir, "513130")
      let (cross, peer) = archive(dir, "513100")
      guard primary == source &&
        cross == check &&
        sha(board(discovery_days(days)).stringify()) == panel else {
        fail("Frozen inputs changed")
      }
      let report = evaluation(days, peer, number.to_int(), qualified is True)
      let result : Json = {
        "selection": hash,
        "primary_input": primary,
        "cross_input": cross,
        "result": report,
      }
      result.stringify()
    }
    ["prepare", dir, out] => {
      let (hash, days) = archive(dir, "513130")
      let train = days.filter(d => d.date < "2025-12-01")
      guard train.length() >= 342 else {
        fail("Short MoonFish training period")
      }
      let n = train.length() - 288
      let inputs = observations(train[:n].to_owned())
      let panel = board(train[n:].to_owned()).stringify()
      @fs.mkdir(out, permission=0o700)
      @fs.write_file(
        out + "/observations.json",
        inputs.stringify(),
        create_mode=CreateNew,
        permission=0o600,
      )
      @fs.write_file(
        out + "/panel.json",
        panel,
        create_mode=CreateNew,
        permission=0o600,
      )
      let summary : Json = {
        "input": hash,
        "panel": sha(panel),
        "prelude_days": n,
        "discovery_days": 288,
        "from": train[n].date,
        "through": train.last().unwrap().date,
      }
      summary.stringify()
    }
    _ =>
      fail(
        "Use moonfish characters <committed tape> <study directory> | regimes <committed tape> <study directory> | daily replay, verify, collect or tick | earnings <filings> <quotes> <run directory> | prepare <archive> <new directory> | entry <archive> <new panel> | freeze <archive> <reviewed evidence> <digest> <new selection> [<entry evidence> <digest>] | evaluate <archive> <selection> <digest> | policy <archive> <selection> <digest> <evidence> <entry evidence> <new benchmark> | explore <archive> <run directory> | readback <archive> <run directory> | scout <archive> <run directory> | invent or audit <archive> <run directory> <brief> | information or information-audit <archive> <run directory> <feeds> | depth <archive> <run directory> <feeds> <snapshots>",
      )
  }
}
