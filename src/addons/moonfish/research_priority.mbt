///|
/// Order research leads only. The worst of the two baselines in both
/// periods comes first. Break ties by sensitivity to the best day, then by
/// recent gross change. No score is interpreted as a probability.
priv struct ResearchPriority {
  edge : Double
  robustness : Double
  recent : Double
  item : Json
}

///|
fn research_priority(item : Json, measurement : Json) -> ResearchPriority? {
  guard measurement
    is {
      "early": {
        "n": Number(n, ..),
        "gross": Number(_, ..),
        "vs_pool": Number(p, ..),
        "vs_momentum": Number(m, ..),
        "drop_best": Number(b, ..),
        ..
      },
      "late": {
        "n": Number(k, ..),
        "gross": Number(g, ..),
        "vs_pool": Number(q, ..),
        "vs_momentum": Number(s, ..),
        "drop_best": Number(d, ..),
        ..
      },
      ..
    } &&
    n >= 2 &&
    k >= 2 else {
    return None
  }
  Some({ edge: p.min(m).min(q).min(s), robustness: b.min(d), recent: g, item, })
}

///|
fn best_lead(candidates : Array[ResearchPriority]) -> Json {
  guard candidates.get(0) is Some(initial) else { return Json::null() }
  let mut best = initial
  for c in candidates {
    if c.edge > best.edge ||
      (c.edge == best.edge && c.robustness > best.robustness) ||
      (
        c.edge == best.edge &&
        c.robustness == best.robustness &&
        c.recent > best.recent
      ) {
      best = c
    }
  }
  {
    "status": "watch_only",
    "compared": candidates.length(),
    "weakest_edge_pp": best.edge,
    "weakest_drop_best_pp": best.robustness,
    "recent_gross_pct": best.recent,
    "candidate": best.item,
    "orders_enabled": false,
    "scored": false,
  }
}

///|
/// Only read a dated, independently reproduced selection. An abstention,
/// missing review, expired date or unmatched pick cannot become a watch.
fn review_lead(
  row : Json,
  day : String,
  basis : String,
  by : String,
) -> ResearchPriority? {
  guard row
    is {
      "status": "rejected",
      "day": String(at),
      "by": String(author),
      "basis": String(proof),
      "definition": String(plan),
      "topic": String(topic),
      "decision": {
        "action": "nominate",
        "symbol": String(code),
        "reason": String(why),
        "invalidate": String(stop),
        ..
      },
      "review": {
        "reviewed": true,
        "day": String(date),
        "raw_through": String(raw),
        "plan_sha": String(hash),
        "h": Number(_, ..),
        "pick": { "symbol": String(symbol), "name": String(name), .. },
        "historical_pass": false,
        "prospective_pass": false,
        "orders_enabled": false,
        "scored": false,
        ..
      } as review,
      ..
    } &&
    day == at &&
    day == date &&
    day == raw &&
    by == author &&
    proof == basis &&
    hash == plan &&
    code == symbol &&
    ![name, topic, why, stop].any(s => s.is_blank()) else {
    return None
  }
  research_priority(row, review)
}

///|
/// An on-demand comparison of real experiments. No ticker is chosen from
/// the replay. No reading or ranking operation invokes a model.
async fn field_priority(root : String, day : String) -> Json {
  let log = visible_history(root, "", open_history(root))
  let candidates = []
  for row in log {
    guard row
      is {
        "folder": String(f),
        "day": String(at),
        "result": String(proof),
        "public": { "status": "replayed", "measurement": measurement, .. } as card,
        ..
      } &&
      at == day &&
      !open_retired(log, row) else {
      continue
    }
    let dir = root + "/commons/" + f
    if @fs.exists(dir + "/superseded.json") {
      continue
    }
    guard research_priority(card, measurement) is Some(candidate) else {
      continue
    }
    let result = read_daily(dir + "/experiment.json")
    guard sha(result.stringify()) == proof &&
      open_brief(result) == measurement &&
      result
      is {
        "reviewed": true,
        "day": String(d),
        "orders_enabled": false,
        "scored": false,
        ..
      } &&
      d == day else {
      fail("Unbound factor comparison")
    }
    candidates.push(candidate)
  }
  {
    "day": day,
    "scope": "historical_factors",
    "priority": best_lead(candidates),
    "orders_enabled": false,
    "scored": false,
  }
}

///|
fn watch_summary(lead : Json) -> (String, String)? {
  guard lead
    is {
      "status": "watch_only",
      "compared": total,
      "weakest_edge_pp": edge,
      "weakest_drop_best_pp": robustness,
      "candidate": {
        "day": String(day),
        "by": String(by),
        "decision": { "reason": String(why), "invalidate": String(stop), .. },
        "review": {
          "h": h,
          "pick": { "symbol": String(code), "name": String(name), .. },
          "early": { "n": n, "gross": a, .. },
          "late": { "n": k, "gross": b, .. },
          ..
        },
        ..
      },
      ..
    } else {
    return None
  }
  Some(
    (
      "研究观察 · " + name + "（未通过）",
      [
        day +
        " · " +
        code +
        " · " +
        by +
        " · " +
        h.stringify() +
        " 个交易日",
        why,
        "比较 " +
        total.stringify() +
        " 项，优先看两段相对合格池与动量的最小差（" +
        edge.stringify() +
        " 个百分点）。去最佳日后相对动量最小差 " +
        robustness.stringify() +
        " 个百分点。",
        "高分组历史毛变动 " +
        n.stringify() +
        " 日 " +
        a.stringify() +
        "% / " +
        k.stringify() +
        " 日 " +
        b.stringify() +
        "%，未计成本。",
        "失效条件 · " + stop,
        "仅供观察，未通过历史检验和前瞻验证。",
      ].join("\n"),
    ),
  )
}
