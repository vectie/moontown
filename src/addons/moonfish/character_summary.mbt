///|
fn stock_accuracy(correct : Int32, n : Int32) -> String {
  if n == 0 {
    "—"
  } else {
    pct(rate(correct, n))
  }
}

///|
/// Paired differences use the intersection of observable, non-abstaining
/// decisions. The continuation comparator always uses the same model's
/// current stock universe and direction.
fn stock_table(
  studies : Array[Array[Json]],
  pairs : Array[Array[Json]],
  start : Int32,
) -> Array[String] raise {
  let lines = [
    "", "| Agent | 同股同日 | 初版 | 迭代版 | 新版全部方向样本 | 全部延续 | 使用反转 | 改善天数 |",
    "|---|---:|---:|---:|---:|---:|---:|---:|",
  ]
  for i in 0..<3 {
    let mut n = 0
    let mut old = 0
    let mut now = 0
    let mut available = 0
    let mut kept = 0
    let mut correct = 0
    let mut days = 0
    let mut better = 0
    for g in start..<studies.length() {
      guard pairs[g][i] is { "blocks": Array(matched), .. } &&
        studies[g][i] is { "blocks": Array(blocks), .. } else {
        fail("Missing table")
      }
      for j, row in matched {
        guard row
          is {
            "current": { "n": m, "correct": a, .. },
            "original": { "correct": b, .. },
            ..
          } &&
          blocks[j] is { "evidence": Array(events), .. } else {
          fail("Unpaired decisions")
        }
        n += @json.from_json(m)
        old += @json.from_json(b)
        now += @json.from_json(a)
        for event in events {
          guard event
            is {
              "scores": {
                "n": Number(total, ..),
                "kept": Number(k, ..),
                "correct": Number(c, ..),
                ..
              },
              ..
            } else {
            fail("Incomplete dates")
          }
          if total > 0 {
            days += 1
          }
          if c > k {
            better += 1
          }
          available += total.to_int()
          kept += k.to_int()
          correct += c.to_int()
        }
      }
    }
    lines.push(
      "| " +
      ["A", "B", "C"][i] +
      " | " +
      n.to_string() +
      " | " +
      stock_accuracy(old, n) +
      " | " +
      stock_accuracy(now, n) +
      " | " +
      available.to_string() +
      " | " +
      stock_accuracy(kept, available) +
      " | " +
      stock_accuracy(correct, available) +
      " | " +
      better.to_string() +
      "/" +
      days.to_string() +
      " |",
    )
  }
  lines
}

///|
async fn remember_characters(
  root : String,
  report : Json,
  notes : Array[Json],
  plans : Array[Array[Json]],
  studies : Array[Array[Json]],
  pairs : Array[Array[Json]],
) -> Unit {
  let key = sha(report.stringify())
  let bundle : Json = {
    "research": key,
    "interpretations": notes,
    "scored": false,
  }
  let hash = sha(bundle.stringify())
  let id = "character" + hash[:20].to_owned()
  guard report
    is { "gate": { "reward": reward, .. }, "method": { "loss": loss, .. }, .. } else {
    fail("Missing research gate")
  }
  let lines = [
    "# " + id,
    "",
    "沪深主板 · 个股日线 · 仅研究。Reward " +
    reward.stringify() +
    "，Loss " +
    loss.stringify() +
    "。",
    "",
    (if report is { "design": { "protocol": "moontown.lab.v1", .. }, .. } {
      "每次由研究者自选 2 至 64 根连续日线。已放弃的初版只在对照组回放。"
    } else {
      "每次观察最多 24 根日线。"
    }) +
    "以次开至其后第三个交易日开盘的方向为准。左侧两列准确率仅比较两版都有方向的同股同日。右侧两列以迭代版全部有方向且能结算的样本，比较持续与反转。改善天数按使用反转后多命中的日期计算。",
    "",
    "## 最近四轮",
  ]
  lines.append(stock_table(studies, pairs, 5))
  lines.append(["", "## 全部二十四轮"])
  lines.append(stock_table(studies, pairs, 0))
  lines.append(["", "## Agent 的判断与后续实验"])
  for i, reply in notes {
    guard reply
      is {
        "finding": String(view),
        "turn": String(turn),
        "limit": String(limit),
        "next": String(next),
        ..
      } else {
      fail("Missing review")
    }
    lines.append([
      "",
      "### " + ["A", "B", "C"][i],
      "",
      view,
      "",
      turn,
      "",
      limit,
      "",
      next,
    ])
  }
  lines.append(["", "## 六次封存"])
  for g, actors in plans {
    guard studies[g][0]
      is {
        "blocks": [{ "evidence": [{ "day": String(first), .. }, ..], .. }, ..],
        ..
      } else {
      fail("Unknown revision")
    }
    lines.append(["", "### " + first])
    for i, plan in actors {
      guard plan is { "idea": String(idea), "change": String(change), .. } else {
        fail("Missing agent rationale")
      }
      lines.append(["", "**" + ["A", "B", "C"][i] + "** " + idea, "", change])
    }
  }
  lines.append(["", "研究摘要 SHA-256 " + key, ""])
  remember_paper(root + "/book", root, id, hash, lines.join("\n"))
}
