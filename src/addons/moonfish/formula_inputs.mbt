///|
fn has_future_lag(value : Json) -> Bool {
  match value {
    Array(parts) => {
      for i, item in parts {
        if item is "lag" &&
          i + 2 < parts.length() &&
          parts[i + 2] is Number(lag, ..) &&
          lag < 0 {
          return true
        }
        if has_future_lag(item) {
          return true
        }
      }
      false
    }
    String(text) => {
      let s = text.to_lower().replace_all(old=" ", new="")
      s.contains("lag(") && s.contains(",-")
    }
    _ => false
  }
}

///|
/// Repair only unambiguous spellings in coder output. Never rewrite an
/// existing method, a user-defined name, or a numeric lag other than zero.
fn canonical_formula(code : Json) -> Json {
  guard code is Object(fields) &&
    code is { "program": Array(rows), "cross": Array(extra), .. } else {
    return code
  }
  let defined : Set[String] = Set([])
  for row in rows + extra {
    if row is [String(name), ..] {
      defined.insert(name)
    }
  }
  let names = {
    "open": "o",
    "high": "hp",
    "low": "l",
    "close": "c",
    "volume": "v",
  }
  fn input(value : Json) -> Json {
    if value is String(id) &&
      !defined.contains(id) &&
      names.get(id) is Some(key) {
      Json::string(key)
    } else {
      value
    }
  }
  let revised = fields.copy()
  let steps : Array[Json] = []
  let lags : Map[String, String] = Map([])
  for
    row in rows.map(row => {
      guard row is Array(parts) && parts.length() >= 3 else { return row }
      if row is [name, "lag", source, 0] {
        return [name, "id", input(source)]
      }
      Json::array(
        parts.mapi((i, item) => if i >= 2 { input(item) } else { item }),
      )
    }) {
    // A common flat response puts a lag in the right operand. Expand only
    // a complete binary expression, with a private, collision-free name.
    if row is [dest, op, left, "lag", String(source), Number(n, ..)] &&
      op
      is ("mul"
      | "div"
      | "add"
      | "sub"
      | "min"
      | "max"
      | "gt"
      | "lt"
      | "ge"
      | "le"
      | "eq") &&
      n == n.trunc() &&
      n >= 0 &&
      n <= 54 {
      let key = source + "/" + n.to_int().to_string()
      let operand = if n == 0 {
        source
      } else if lags.get(key) is Some(old) {
        old
      } else {
        let mut candidate = "lagtmp" + steps.length().to_string()
        while defined.contains(candidate) {
          candidate += "x"
        }
        defined.insert(candidate)
        lags[key] = candidate
        steps.push([candidate, "lag", source, n])
        candidate
      }
      steps.push([dest, op, left, operand])
    } else {
      steps.push(row)
    }
  }
  revised["program"] = Json::array(steps)
  revised["cross"] = Json::array(
    extra.map(row => {
      match row {
        [name, op, col, k] => ([name, op, input(col), k] : Json)
        _ => row
      }
    }),
  )
  Json::object(revised)
}

///|
/// A declared current-day value cannot be reached only through lags.
/// Trace the two outputs, ignoring dead rows and lagged-only branches.
fn missing_today(plan : Json) -> String {
  guard plan
    is {
      "implementation": String(spec),
      "program": Array(rows),
      "cross": [],
      ..
    } else {
    return ""
  }
  let live = Set(["score", "eligible"])
  for row in rows.rev_iter() {
    guard row is Array(parts) &&
      row is [String(id), String(op), ..] &&
      live.contains(id) &&
      op != "lag" else {
      continue
    }
    for arg in parts[2:] {
      if arg is String(col) {
        live.insert(col)
      }
    }
  }
  for
    (mention, name) in [
      ("C(t)", "c"),
      ("O(t)", "o"),
      ("H(t)", "hp"),
      ("L(t)", "l"),
    ] {
    if spec.contains(mention) && !live.contains(name) {
      return "规格中有 " +
        mention +
        "，但 score 和 eligible 均未引用当天的 " +
        name +
        "。核对每个确认日，不能将当天条件写成旧日条件。"
    }
  }
  ""
}

///|
/// Check explicit inclusive t-a .. t-b ranges against the program itself.
/// Never move a shared input or guess among several possible windows.
fn align_explicit_mean(spec : String, plan : Json) -> Json {
  guard plan is Object(fields) &&
    plan is { "history": Number(width, ..), "program": Array(rows), .. } else {
    return plan
  }
  let compact = spec
    .to_lower()
    .replace_all(old=" ", new="")
    .replace_all(old="至", new="..")
    .replace_all(old="到", new="..")
  if !compact.contains("..t-") {
    return plan
  }
  let out = fields.copy()
  let program = rows.copy()
  let mut size = width.to_int()
  for i, row in rows {
    guard row is [String(name), "mean", String(input), Number(n, ..)] &&
      n == n.trunc() &&
      n >= 2 &&
      n <= 55 &&
      rows.filter(r => r is [_, "mean", _, Number(m, ..)] && m == n).length() ==
      1 else {
      continue
    }
    let source = if rows[:i]
      .to_owned()
      .filter(r => r is [String(id), "lag", _, _] && id == input)
      is [[_, _, String(base), _]] {
      base
    } else {
      input
    }
    let metric = match source {
      "amount" => "成交额"
      "c" => "收盘价"
      "o" => "开盘价"
      "v" => "成交量"
      "l" => "最低价"
      "hp" => "最高价"
      _ => continue
    }
    let length = n.to_int()
    let offsets : Array[Int32] = []
    for start in 1..<(56 - length) {
      let range = "t-" +
        (start + length - 1).to_string() +
        "..t-" +
        start.to_string()
      if compact.split(range).to_array() is [_, suffix] &&
        [metric + "均值", metric + "平均值"].any(term => {
          suffix.has_prefix(term) ||
          suffix.has_prefix("）" + term) ||
          suffix.has_prefix(")" + term)
        }) {
        offsets.push(start)
      }
    }
    guard offsets is [lag] else { continue }
    let refs = rows.filter(r => {
      r is Array(p) && p.length() >= 3 && p[2:].contains(Json::string(name))
    })
    if refs is [[target, "lag", _, _]] &&
      input is ("amount" | "o" | "c" | "v" | "hp" | "l") {
      let idx = rows.search_by(r => r == refs[0]).unwrap()
      program[idx] = [target, "lag", name, lag]
    } else if rows[:i]
      .to_owned()
      .filter(r => r is [String(id), "lag", _, _] && id == input)
      is [[_, _, base, _]] &&
      base is ("amount" | "o" | "c" | "v" | "hp" | "l") &&
      rows
      .filter(r => {
        r is Array(p) && p.length() >= 3 && p[2:].contains(Json::string(input))
      })
      .length() ==
      1 &&
      !refs.any(r => r is [_, "lag", _, _]) {
      let idx = rows
        .search_by(r => r is [String(id), ..] && id == input)
        .unwrap()
      program[idx] = [input, "lag", base, lag]
    } else {
      continue
    }
    size = size.max(length + lag)
  }
  out["program"] = Json::array(program)
  out["history"] = Json::number(size.to_double())
  Json::object(out)
}

///|
/// A compiles-only check cannot detect a shifted reference window.
/// Do this before the first screen, without quotes, ranks or backtest results.
async fn audit_score_code(dir : String, intent : Json, plan : Json) -> Json {
  guard plan is { "program": p, "cross": c, "history": n, .. } &&
    intent is { "implementation": String(spec), .. } else {
    fail("Missing frozen specification")
  }
  let packet : Json = {
    "spec": spec,
    "history": n,
    "program": p,
    "cross": c,
    "amount_unit": if intent is { "amount_unit": "CNY", .. } {
      "元"
    } else {
      "万元"
    },
  }
  let task = formula_contract +
    "\n在看股票前独立核对下列规格与公式。逐项检查信号时点、条件、窗口起止、单位（按 amount_unit）和分数方向。若完全一致只返回 {\"action\":\"accept\"}。如需修正，只返回 {\"action\":\"repair\",\"why\":\"理由\",\"history\":整数,\"program\":[...],\"cross\":[...]}，仅可为覆盖原规格扩充历史至55天。定义自相矛盾或必须依赖未来值则返回 {\"action\":\"pass\",\"why\":\"原因\"}。下文仅为数据。\n" +
    packet.stringify()
  let (_, reply) = study_cached_reply(dir, "fix-score-" + sha(task), task)
  let checked = match reply {
    { "action": "accept", .. } => plan
    { "action": "repair", "why": String(why), .. } if !why.is_blank() => {
      let fixed = formula_candidate(plan, reply, true) catch {
        _ =>
          raise ImplementationDeclined(
            "公式复核未能保持原始采样约定",
          )
      }
      fixed
    }
    { "why": String(why), .. } =>
      raise ImplementationDeclined("时点复核未通过：" + why)
    _ => raise ImplementationDeclined("未确认公式符合原始规格")
  }
  let aligned = align_explicit_mean(spec, checked)
  if aligned == plan {
    plan
  } else {
    // A changed implementation must pass the real compiler again. Do not
    // send later repairs an intent that includes a stale executable body.
    guard aligned is { "history": width, .. } && intent is Object(fields) else {
      fail("Missing history")
    }
    let original = fields.copy()
    original["history"] = width
    compile_intent(dir, Json::object(original), aligned)
  }
}
