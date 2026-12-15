///|
async fn confirm_regime(
  root : String,
  name : String,
  result : Json,
  controls~ : Bool = false,
) -> Json {
  let previous = read_daily(root + "/" + name + ".job")
  let expected = sha(result.stringify())
  let assignment : Json = {
    "contract": if controls {
      "moonfish.regime-controls.v1"
    } else {
      "moonfish.regimes-audit.v1"
    },
    "input": previous,
    "expected": expected,
  }
  let audit = root +
    "/" +
    name +
    (if controls { "-controls.job" } else { "-check.job" })
  persist(audit, assignment.stringify())
  let reply = supervised_result(audit)
  guard reply is { "replayed": String(hash), "reviewed": true, .. } &&
    hash == expected else {
    fail("No matching portfolio replication")
  }
  if controls {
    guard reply
      is {
        "contract": "moonfish.regime-controls-result.v1",
        "controls": Object(rows),
        "dissent": Object(gaps),
        ..
      } &&
      rows.length() == 2 * regime_keys.length() &&
      gaps.length() == 3 else {
      fail("Incomplete single-variable controls")
    }
    return reply
  }
  guard reply
    is { "contract": "moonfish.regimes-checked.v1", "diagnostics": data, .. } else {
    fail("Missing timing diagnostics")
  }
  data
}

///|
fn add_comparison(
  lines : Array[String],
  block : Json,
  audit : Json,
) -> Unit raise {
  guard block
    is {
      "first": String(start),
      "last": String(end),
      "books": Object(books),
      ..
    } &&
    audit
    is {
      "round3": {
        "timing": {
          "controls": n,
          "ahead_of_actual": better,
          "mean_nav": Number(average, ..),
          ..
        },
        ..
      },
      ..
    } else {
    fail("Unverified comparison")
  }
  lines.append([
    "",
    "## " + start + " 至 " + end,
    "",
    "| 五日持仓 | 净收益 | 最大回撤 | 入场笔数 | 暂停新增天数 | 空仓天数 | 平均仓位 |",
    "|---|---:|---:|---:|---:|---:|---:|",
  ])
  for
    (key, title) in [
      ("original", "原排序"),
      ("breadth", "涨家过半"),
      ("round1", "第一轮"),
      ("round2", "第二轮"),
      ("round3", "第三轮"),
      ("cash", "全现金"),
    ] {
    guard books.get(key)
      is Some(
        [
          _,
          _,
          {
            "nav": Number(nav, ..),
            "dd": Number(dd, ..),
            "entries": entries,
            "paused": paused,
            "flat": flat,
            "exposure": Number(e, ..),
            ..
          },
          _,
        ],
      ) else {
      fail("Missing policy")
    }
    lines.push(
      "| " +
      title +
      " | " +
      pct(nav - 1.0) +
      " | " +
      pct(dd) +
      " | " +
      entries.stringify() +
      " | " +
      paused.stringify() +
      " | " +
      flat.stringify() +
      " | " +
      pct(e) +
      " |",
    )
  }
  lines.push(
    "\n在候选日内循环错开第三轮的允许参与日期，" +
    n.stringify() +
    " 个等次数对照的平均净收益为 " +
    pct(average - 1.0) +
    "，其中 " +
    better.stringify() +
    " 个高于实际规则。",
  )
}

///|
async fn audit_regimes(
  root : String,
  report : Json,
  first : Json,
  second : Json,
) -> Unit {
  let a = confirm_regime(root, "validation", first)
  let b = confirm_regime(root, "replication", second)
  let key = sha(report.stringify())
  guard report
    is {
      "families": families,
      "reward": reward,
      "loss": loss,
      "checks": checks,
      ..
    } &&
    read_daily(root + "/route.json") is { "model": model, .. } else {
    fail("Missing study metadata")
  }
  let audit : Json = {
    "report": key,
    "model": model,
    "validation": a,
    "replication": b,
  }
  persist(root + "/audit.json", audit.stringify())
  let hash = sha(audit.stringify())
  let id = "regimes" + hash[:20].to_owned()
  let lines = [
    "# " + id,
    "",
    "沪深主板日间模拟 · 仅作研究，未获交易资格。",
    "",
    "三轮共九个假设，" +
    families.stringify() +
    " 个变量对。Reward " +
    reward.stringify() +
    "，Loss " +
    loss.stringify() +
    "，独立读数 " +
    checks.stringify() +
    " 次。",
  ]
  add_comparison(lines, first, a)
  add_comparison(lines, second, b)
  lines.append(["", "复核摘要 SHA-256 " + hash, ""])
  remember_paper(root + "/book", root, id, hash, lines.join("\n"))
  let comparisons : Json = {
    "scored": false,
    "audit": hash,
    "validation": confirm_regime(root, "validation", first, controls=true),
    "replication": confirm_regime(root, "replication", second, controls=true),
  }
  persist(root + "/controls.json", comparisons.stringify())
  remember_regime_lessons(root, report, audit, id)
}
