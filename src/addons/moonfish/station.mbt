///|
/// The signed paper result, current publication and resident signals have
/// independent clocks. Never join on the stock code alone.
fn station_watch(plan : Json, index : Json, snapshot : Json) -> Json raise {
  guard plan
    is {
      "observed": String(day),
      "entry": String(entry),
      "expectation": Array(picks),
      ..
    } &&
    day < entry else {
    fail("Invalid expectation list")
  }
  let active : Map[String, Json] = Map([])
  guard index
    is {
      "as_of": String(asof),
      "watch": Array(watch),
      "buy_gate": gate,
      "source": { "through": String(through), .. },
      ..
    } &&
    asof == day &&
    through <= day else {
    return { "day": day, "active": active, "status": "stale" }
  }
  let verified = through == day &&
    gate
    is {
      "open": true,
      "historical_pass": true,
      "prospective_pass": true,
      "post_lock_simulation_pass": true,
      "industry_current": true,
      "full_latest_industry_coverage": true,
      ..
    }
  let rows = match snapshot {
    {
      "day": String(stamp),
      "reports": Array(rows),
      "orders_enabled": false,
      ..
    } if stamp == day && through == day => rows
    _ => []
  }
  for p in picks {
    guard p
      is {
        "candidate": {
          "symbol": String(symbol),
          "industry": String(sector),
          "pattern": String(rule),
          "samples": Number(n, ..),
          "estimated_5d": Number(net, ..),
          ..
        },
        ..
      } &&
      n >= 1 &&
      net > 0 &&
      symbol.length() == 9 &&
      symbol[:6].iter().all(c => c is ('0'..<='9')) &&
      (
        (symbol.has_prefix("60") && symbol.has_suffix(".SH")) ||
        (symbol.has_prefix("00") && symbol.has_suffix(".SZ"))
      ) else {
      continue
    }
    let hits = watch.filter(w => {
      w is { "symbol": String(s), "signal_date": String(d), .. } &&
      s == symbol &&
      d == day
    })
    guard hits
      is [
        {
          "planned": true,
          "decision": "planned",
          "risk": false,
          "delisting": false,
          "rule": String(r),
          "name": String(name),
          "industry": String(industry),
          "stock_20": Number(change, ..),
          "industry_20": Number(group, ..),
          "samples": Number(samples, ..),
          "estimate": Number(rate, ..),
          ..
        },
      ] &&
      r == rule &&
      industry == sector &&
      n == samples &&
      rate == net else {
      continue
    }
    let mut up = 0
    let mut down = 0
    for item in rows {
      if item is Object(table) &&
        table.get(symbol) is Some([Number(side, ..), _, _, Number(turn, ..)]) &&
        side != 0 {
        if (side > 0) != (turn == 1) {
          up += 1
        } else {
          down += 1
        }
      }
    }
    let bias = if up + down == 0 {
      "无同日判断"
    } else {
      "向上 " + up.to_string() + " · 向下 " + down.to_string()
    }
    let stage = if verified {
      "验证通过 · 研究观察"
    } else if through == day {
      "模拟观察 · 尚未通过验证"
    } else {
      "模拟观察 · 待对账"
    }
    let body = [
      day + " 收盘 → " + entry + " 盘前",
      stage,
      sector + " · " + symbol + " · " + rule,
      "20 日变动  个股 " + pct(change) + "  行业 " + pct(group),
      "同形态历史 " +
      n.to_int().to_string() +
      " 例，五日净收益估计 " +
      pct(net) +
      "，不代表未来。",
      "研究员  " + bias,
      "新一期未入选或出现风险即撤出观察。仅用于研究，不下单。",
    ]
    active[symbol] = {
      "state": sha(([rule, stage, bias] : Json).stringify()),
      "name": name,
      "body": body.join("\n"),
      "verified": verified,
    }
  }
  { "day": day, "status": "reviewed", "active": active }
}

///|
fn station_changes(previous : Json, now : Json) -> Array[Json] raise {
  guard now
    is {
      "day": String(day),
      "active": Object(active),
      "status": String(state),
      ..
    } else {
    fail("Missing slate")
  }
  let old = match previous {
    { "active": Object(records), .. } => records
    _ => Map([])
  }
  let changes : Array[Json] = []
  for code, record in active {
    guard record
      is {
        "state": String(key),
        "name": String(name),
        "body": String(body),
        "verified": ok,
        ..
      } else {
      fail("Missing signal")
    }
    if old.get(code) is Some({ "state": String(prior), .. }) && key == prior {
      continue
    }
    let prefix = if ok is true {
      "验证更新 · "
    } else {
      "模拟观察 · "
    }
    changes.push({ "code": code, "title": prefix + name, "body": body })
  }
  for code, record in old {
    if !active.contains(code) && record is { "name": String(name), .. } {
      let reason = if state == "stale" {
        "缺少同期行情，暂时停止跟踪。"
      } else {
        "不再满足本轮观察条件。"
      }
      changes.push({
        "code": code,
        "title": "移出观察 · " + name,
        "body": day +
        " · " +
        code +
        "\n" +
        reason +
        "仅更新研究名单，不触发交易。",
      })
    }
  }
  changes
}

///|
/// Once resident screening is live, keep the old simulator as a benchmark.
/// Its unvalidated list must not create a second source of phone alerts.
fn verified_slate(slate : Json) -> Json raise {
  guard slate is { "day": day, "active": Object(rows), "status": state, .. } else {
    fail("Missing slate")
  }
  let active = Map([])
  for symbol, record in rows {
    if record is { "verified": true, .. } {
      active[symbol] = record
    }
  }
  { "day": day, "active": Json::object(active), "status": state }
}

///|
async fn station_publish(root : String, key : String, now : Json) -> Int32 {
  let bus = configured("MOONTOWN_CHANNEL")
  let path = root + "/watch.json"
  let old = if @fs.exists(path) { read_daily(path) } else { Json::null() }
  let changes = station_changes(old, now)
  for record in changes {
    guard record
      is {
        "title": String(title),
        "body": String(body),
        "code": String(code),
        ..
      } else {
      fail("Invalid alert")
    }
    let item = @bus.publish(
      bus,
      "market",
      "MoonFish",
      key + "-" + code,
      title,
      body,
      key,
      alert=true,
    )
    if @fs.exists(root + "/feishu.json") &&
      item is { "id": String(id), .. } &&
      read_daily(root + "/feishu.json") is { "enabled": true, .. } {
      let outbox = root + "/outbox"
      daily_dir(outbox)
      persist(
        outbox + "/" + id + ".json",
        (
          {
            "contract": "moonclaw.private-notice.v1",
            "event": id,
            "text": title + "\n" + body,
          } : Json).stringify(),
      )
    }
  }
  resident_write(path, now.stringify())
  changes.length()
}

///|
/// A missing remote receipt is ambiguous. Preserve the claim for manual
/// reconciliation rather than sending another copy after a crash.
async fn station_forward(root : String) -> Int32 {
  let dir = root + "/outbox"
  let file = root + "/feishu.json"
  if !@fs.exists(file) || !@fs.exists(dir) {
    return 0
  }
  guard read_daily(file) is { "enabled": true, .. } else { return 0 }
  let mut sent = 0
  for name in @fs.readdir(dir) {
    if name.length() != 69 || !name.has_suffix(".json") {
      continue
    }
    let path = dir + "/" + name
    if @fs.exists(path + ".claim") {
      continue
    }
    let key = name[:64].to_owned()
    guard read_daily(path) is { "event": String(id), "text": String(body), .. } &&
      id == key &&
      @bus.read(configured("MOONTOWN_CHANNEL"), key)
      is {
        "author": "MoonFish",
        "room": "market",
        "title": String(title),
        "body": String(original),
        ..
      } &&
      body == title + "\n" + original else {
      fail("Invalid outbox receipt")
    }
    @fs.write_file(
      path + ".claim",
      @env.now().to_string(),
      create_mode=CreateNew,
      permission=0o600,
    )
    let result = @integration.run_json(configured("MOONTOWN_NOTICE_BIN"), [
      file, path,
    ])
    guard result is { "event": String(ack), "status": "sent", .. } && key == ack else {
      fail("Missing notice receipt")
    }
    persist(path + ".receipt", result.stringify())
    sent += 1
  }
  sent
}

///|
async fn station_tick(root : String) -> Json {
  let (day, minute) = daily_clock()
  let result = daily_dispatch(root + "/forward", day, minute)
  if result is { "status": "settlement_only" | "missed_window", .. } {
    return result
  }
  if day != daily_clock().0 {
    return { "status": "missed_window", "day": day }
  }
  let dir = root + "/forward/" + day
  let plan = match result {
    {
      "schema": "moontown.daily.v1",
      "mode": "close",
      "through": String(date),
      "orders_enabled": false,
      "next": next,
      ..
    } if date == day && !@fs.exists(dir + "/recovery.json") => next
    { "schema": "moontown.daily-lock.v1", "plan": next, .. } => next
    { "status": "stale", .. } => {
      let off : Json = {
        "day": day,
        "status": "stale",
        "active": Json::object({}),
      }
      ignore(station_publish(root, sha(off.stringify()), off))
      return result
    }
    _ => return { "status": "no_action", "day": day }
  }
  let index = read_daily(configured("MOONFISH_RESEARCH_INDEX"))
  let state = root + "/research/state.json"
  let mut research = "waiting"
  let board : Json = if window(minute) == "close" {
    observation_board(root, index, day) catch {
      e => { "status": "pending", "error": e.to_string() }
    }
  } else {
    Json::null()
  }
  if window(minute) == "close" &&
    @fs.exists(root + "/research/seed.json") &&
    index is { "source": { "through": String(through), .. }, .. } &&
    through <= day {
    // A newly reconciled close may arrive after the supplemental market.
    // Only use the archive actually captured for that session.
    let feeds = root + "/forward/" + through + "/sources"
    if @fs.exists(feeds) &&
      !@fs.exists(root + "/forward/" + through + "/recovery.json") {
      let live = @fs.exists(root + "/commons/live")
      ignore(
        resident_research(root + "/research", feeds, through, observe_only=live),
      )
      if !live {
        ignore(station_share(root))
      }
      research = through
    }
  }
  guard plan is { "observed": String(observed), "expectation": Array(_), .. } else {
    return { "status": "no_expectation", "day": day }
  }
  let snapshot = if @fs.exists(state) &&
    read_daily(state) is { "day": String(last), .. } &&
    last == observed {
    current_signals(root)
  } else {
    Json::null()
  }
  let next = station_watch(plan, index, snapshot)
  let key = sha(
    ([result, sha(index.stringify()), sha(snapshot.stringify())] : Json).stringify(),
  )
  persist(
    dir + "/notice-" + key + ".json",
    (
      {
        "paper": result,
        "index": sha(index.stringify()),
        "signals": sha(snapshot.stringify()),
        "slate": next,
      } : Json).stringify(),
  )
  let observation : Json = if window(minute) == "close" &&
    observed == day &&
    index is { "source": { "through": String(base), .. }, .. } &&
    base < day &&
    next is { "active": Object(active), .. } &&
    !active.is_empty() &&
    @fs.exists(state) {
    try {
      let check = observation_check(
        root,
        key,
        index,
        next,
        current_signals(root),
      )
      {
        "status": "matched",
        "day": day,
        "official_through": base,
        "symbols": active.length(),
        "receipt": sha(check.stringify()),
      }
    } catch {
      e =>
        {
          "status": "pending",
          "official_through": base,
          "error": e.to_string(),
        }
    }
  } else {
    Json::null()
  }
  let shown = if observation is { "status": "matched", .. } {
    observation_display(next)
  } else {
    next
  }
  let count = station_publish(
    root,
    key,
    if @fs.exists(close_directory(root, day) + "/coverage.json") {
      verified_slate(shown)
    } else {
      shown
    },
  )
  {
    "status": "reviewed",
    "day": day,
    "changes": count,
    "research": research,
    "observation": observation,
    "board": board,
    "orders_enabled": false,
  }
}

///|
/// Report availability without ranking or promoting a supplemental close.
async fn station_coverage(root : String) -> Json {
  let publication = read_daily(configured("MOONFISH_RESEARCH_INDEX"))
  guard publication
    is {
      "as_of": String(day),
      "source": { "through": String(through), .. },
      "buy_gate": { "open": false, .. },
      "watch": Array(rows),
      ..
    } &&
    day == daily_clock().0 &&
    through < day else {
    return { "status": "no_gap_notice" }
  }
  let digest = sha(publication.stringify())
  let body = "截至 " +
    day +
    "，补充日线有 " +
    rows.length().to_string() +
    " 条观察记录。正式复权数据截至 " +
    through +
    "。\n\n尚未通过前瞻验证，暂无通过验证的标的。"
  let key = sha(day + through + body)
  let path = root + "/coverage"
  daily_dir(path)
  let file = path + "/" + key + ".json"
  if !@fs.exists(file) {
    persist(file, publication.stringify())
  }
  let proof = sha(read_daily(file).stringify())
  ignore(
    @bus.publish(
      configured("MOONTOWN_CHANNEL"),
      "market",
      "MoonFish",
      key,
      "主板观察 · 待对账",
      body,
      proof,
      alert=true,
    ),
  )
  {
    "status": "pending_reconciliation",
    "day": day,
    "through": through,
    "source": digest,
    "orders_enabled": false,
  }
}
