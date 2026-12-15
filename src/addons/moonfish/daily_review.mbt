///|
fn pct(value : Double) -> String {
  let bp = (value * 10000.0).round().to_int()
  let sign = if bp < 0 { "-" } else { "" }
  let points = bp.abs()
  let tail = (points % 100).to_string()
  let pad = if tail.length() == 1 { "0" } else { "" }
  sign + (points / 100).to_string() + "." + pad + tail + "%"
}

///|
// The incoming rank is distinct from the simulated account's capacity.
// Keep the original screen estimates separate from the validation gate.
fn screen_review(job : Json, result : Json) -> String raise {
  guard job is { "rows": Array(rows), .. } &&
    rows.last()
    is Some({ "pool": Array(pool), "qualified": Number(count, ..), .. }) &&
    result
    is {
      "accounts": Array(books),
      "next": { "observed": String(day), "expectation": Array(picks), .. },
      ..
    } else {
    fail("Missing screen evidence")
  }
  let lines = [
    "# " + day + " 沪深主板模拟筛选",
    "",
    "正式资格为零，缺少独立前瞻验证。五日数值仅复述旧筛选器的同形态历史估计，不能作为预测。每个周期独立去重，开盘缺口和可用资金仍会影响模拟成交。",
    "",
    "| 代码 | 行业 | 同形态样本 | 原五日净收益估计 | 预期差组 | 已持有的周期 |",
    "|---|---|---:|---:|---|---|",
  ]
  for c in pool {
    guard c
      is {
        "symbol": String(id),
        "industry": String(industry),
        "samples": samples,
        "estimated_5d": Number(net, ..),
        ..
      } else {
      fail("Missing screen fields")
    }
    let held = []
    for b in books {
      if b is { "arm": "expectation", "lots": Array(lots), "horizon": n, .. } &&
        lots.any(l => l is { "symbol": String(s), .. } && s == id) {
        held.push(n.stringify())
      }
    }
    let stage = if picks.any(p => {
        p is { "candidate": { "symbol": String(s), .. }, .. } && s == id
      }) {
      "观察"
    } else {
      "未选"
    }
    let periods = if held.is_empty() {
      "无"
    } else {
      held.join("、") + " 日"
    }
    lines.push(
      "| " +
      id +
      " | " +
      industry +
      " | " +
      samples.stringify() +
      " | " +
      pct(net) +
      " | " +
      stage +
      " | " +
      periods +
      " |",
    )
  }
  if count.to_int() > pool.length() {
    lines.push(
      "\n另有 " +
      (count.to_int() - pool.length()).to_string() +
      " 只未进入前十二，保留在 MoonFish 当日原始筛选档案。",
    )
  }
  lines.join("\n") + "\n"
}

///|
fn daily_candidates(lines : Array[String], report : Json) -> Unit raise {
  guard report
    is {
      "next": { "observed": String(day), "expectation": Array(picks), .. },
      "provisional_sessions": Number(n, ..),
      ..
    } else {
    fail("Missing daily shortlist")
  }
  if n > 0 {
    lines.push("\n含待对账的通达信完整日线。")
  }
  if picks.is_empty() {
    lines.push("\n" + day + " 无新增观察。")
    return
  }
  lines.append([
    "",
    "## " + day + " 收盘研究候选",
    "",
    "个股与行业 20、60 日趋势向上，个股 20 日强于行业，收盘高于 20 日均线。仅列历史同形态样本，不发布五日收益预测。",
    "",
    "| 代码 | 行业 | 形态 | 样本 | 预告兑现 |",
    "|---|---|---|---:|---|",
  ])
  for p in picks {
    guard p
      is {
        "candidate": {
          "symbol": String(symbol),
          "industry": String(industry),
          "pattern": String(kind),
          "samples": samples,
          ..
        },
        "surprise": Number(s, ..),
        "announcement": String(date),
        ..
      } else {
      fail("Missing reason")
    }
    let shape = match kind {
      "trend" => "趋势"
      "surge" => "急升"
      _ => "回撤企稳"
    }
    let event = if date.is_empty() {
      "无近期匹配"
    } else {
      date +
      (if s > 0 {
        " 高于上限"
      } else if s < 0 {
        " 低于下限"
      } else {
        " 区间内"
      })
    }
    lines.push(
      "| " +
      symbol +
      " | " +
      industry +
      " | " +
      shape +
      " | " +
      samples.stringify() +
      " | " +
      event +
      " |",
    )
  }
}

///|
/// Advance only accounts which already exist. Never generate yesterday's
/// morning decision after its deadline. A missed exit is valued on the
/// original session even if the workstation woke up several days later.
async fn recover_daily(root : String, through : String) -> Unit {
  let folders = @fs.readdir(root).filter(d => d.length() == 10 && d <= through)
  folders.sort()
  let mut last = ""
  for d in folders {
    if @fs.exists(root + "/" + d + "/paper.job") {
      last = d
    }
  }
  if last.is_empty() {
    return
  }
  let dir = root + "/" + last
  if !@fs.exists(dir + "/memory.json") {
    ignore(run_daily(root, dir + "/sources", last, last, true))
  }
  while last < through {
    guard trade_date(last) is { "next": String(next), .. } &&
      last < next &&
      next <= through else {
      fail("Unknown next session after " + last)
    }
    let folder = root + "/" + next
    daily_dir(folder)
    persist(
      folder + "/recovery.json",
      ({ "day": next, "rank": false } : Json).stringify(),
    )
    guard run_daily(root, folder + "/sources", next, next, true)
      is { "through": String(end), .. } &&
      end == next else {
      fail("Awaiting outstanding daily marks " + next)
    }
    last = next
  }
}
