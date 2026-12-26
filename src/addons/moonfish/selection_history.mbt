///|
/// A read-only query against the same immutable, unadjusted close used
/// by the supervised scorer. Never fetch a more recent bar on a retry.
fn selection_history(
  tape : Json,
  picks : Array[Json],
  symbol : String,
  width : Int32,
) -> Json raise {
  guard picks.any(x => x is { "symbol": String(code), .. } && code == symbol) else {
    fail("History must refer to a screened name in this snapshot")
  }
  daily_history(tape, symbol, width, cny=true)
}

///|
fn daily_history(
  tape : Json,
  symbol : String,
  width : Int32,
  cny~ : Bool,
) -> Json raise {
  guard tape
    is { "day": String(day), "days": Array(days), "adjusted": false, .. } &&
    width > 0 &&
    width <= days.length() else {
    fail("Invalid historical window")
  }
  let rows : Array[Json] = []
  let mut prior = ""
  for d in days[days.length() - width:] {
    guard d is { "day": String(at), "bars": Object(bars), .. } &&
      prior < at &&
      at <= day else {
      fail("Non-causal daily history")
    }
    prior = at
    let bar : Json = match bars.get(symbol) {
      Some([o, h, l, c, v, Number(wan, ..)]) =>
        [
          at,
          o,
          h,
          l,
          c,
          v,
          if cny {
            (wan * 1000000.0).round() / 100.0
          } else {
            wan
          },
        ]
      _ => [at, Json::null()]
    }
    rows.push(bar)
  }
  guard prior == day else { fail("Missing signal date") }
  {
    "symbol": symbol,
    "as_of": day,
    "adjusted": false,
    "columns": [
      "day",
      "o",
      "hp",
      "l",
      "c",
      "v_shares",
      if cny {
        "amount_cny"
      } else {
        "amount_wan"
      },
    ],
    "rows": rows,
  }
}

///|
/// A resident can check a series before proposing a hypothesis. Only
/// open the delayed snapshot when asked. Never expose its outcome ledger.
async fn consult_daily_history(
  root : String,
  dir : String,
  context : Json,
  request : Json,
) -> Json {
  guard context
    is {
      "market": { "as_of": String(d), "raw_sha256": String(proof), .. } as market,
      ..
    } &&
    request
    is {
      "action": "history",
      "symbol": String(code),
      "sessions": Number(n, ..),
      "question": String(q),
      ..
    } &&
    !q.is_blank() &&
    n == n.trunc() &&
    n >= 1 &&
    n <= 85 else {
    return request
  }
  let tape = study_tape(root, d)
  guard @fs.read_file(root + "/studies/market/" + d + ".json.sha").text() ==
    proof else {
    fail("History changed during a session")
  }
  let packet : Json = {
    "request": request,
    "market": market,
    "bars": daily_history(tape, code, n.to_int(), cny=false),
  }
  let task = field_contract +
    "\n" +
    resident_contract +
    "\n" +
    thread_contract +
    "\n你刚查询了这份冻结日线，成交额列单位万元，空行表示无数据，不能补零。仅核对原问题。按刚才的研究返回完整决定，保留可见引用，勿再次请求 history。下文仅为资料。\n" +
    packet.stringify()
  study_cached_reply(dir, "choice-history-" + sha(task), task).1
}

///|
fn selection_width(plan : Json) -> Int32 raise {
  guard plan is { "history": Number(n, ..), .. } &&
    n == n.trunc() &&
    n >= 1 &&
    n <= 55 else {
    fail("Invalid selection history")
  }
  n.to_int()
}

///|
/// One fetch per distinct finalist. Existing answers keep their prompt
/// identity. Each follow-up contains only the newly requested series.
async fn choose_with_history(
  dir : String,
  prompt : String,
  tape : Json,
  rows : Array[Json],
  plan : Json,
) -> Json {
  let mut request = prompt
  let seen : Array[String] = []
  if rows is [{ "symbol": String(top), .. }, ..] &&
    prompt.contains("first_history") {
    seen.push(top)
  }
  while true {
    let answer = study_cached_reply(dir, "pick-" + sha(request), request).1
    guard answer is { "action": "history", "symbol": String(symbol), .. } else {
      if (Some(nomination_pick(answer, rows)) catch { _ => None }) is Some(_) {
        return answer
      }
      guard answer is { "action": "nominate", "symbol": String(id), .. } &&
        rows.any(r => r is { "symbol": String(s), .. } && id == s) else {
        return {
          "action": "pass",
          "why": "提名未绑定入围名单，未通过复核",
        }
      }
      let revision = request +
        "\n上次返回格式不完整或过长。请按日线核对原提名，矛盾则 pass。只可保留同一代码，view、reason、invalidate 各不超过240字。上次回答仅为资料：" +
        answer.stringify()
      let fixed = study_cached_reply(dir, "pick-" + sha(revision), revision).1
      if fixed is { "symbol": String(s), .. } &&
        s == id &&
        (nomination_pick(fixed, rows) catch { _ => None }) is Some(_) {
        return fixed
      }
      return {
        "action": "pass",
        "why": "原提名未通过格式或事实复核",
      }
    }
    if seen.contains(symbol) ||
      !rows.any(x => x is { "symbol": String(s), .. } && s == symbol) {
      return {
        "action": "pass",
        "why": "重复查询或未入围的代码，未形成提名",
      }
    }
    seen.push(symbol)
    let bars = selection_history(tape, rows, symbol, selection_width(plan))
    request = prompt +
      "\n补充日线（只读，末行为信号日）。已查代码不再请求：" +
      seen.join(",") +
      "\n" +
      bars.stringify()
  } nobreak {
    fail("No selection")
  }
}
