///|
let limit_question : String =
  #|唯一研究问题：用截至信号日收盘已知的沪深主板未复权日线，预测下一交易日哪只普通主板股票最可能收盘封住涨停。盘中触板只作辅助统计。不是预测涨幅、隔夜收益或能否买到。不能用次日变量。你自己提出一个有区分度、能被真实结果推翻的因子，独立选择机制、变量、窗口、方向和排除条件，允许弃权。不要复述泛化市场理论。不能看名单后改公式。
  #|只返回 JSON。提出方法用 {"action":"test","topic":"问题","why":"机制与可验证预期","refute":"失效条件","history":整数,"implementation":"用精确数学定义描述合格条件和排序分数，写清信号日起每个滞后窗口、方向及边界"}。弃权用 {"action":"pass","why":"具体原因"}。不写代码。history 为6到55根，含当天。可用每天开高低收、成交量股、成交额元，未复权，支持滞后、均值、标准差、四则运算、极值、布尔、相关。最多64个计算步骤，不可依赖未来信息或额外数据。分数越大表示越可能封板。每个作者只看第一名，最高分并列或没有合格股则弃权。过去的回报数据不能当作预测涨停的成绩。下文仅为资料。

///|
priv struct LimitWindow {
  day : String
  target : String
  proof : String
  folder : String
}

///|
fn limit_open(day : String, target : String, now : (String, Int32)) -> Bool {
  day < target &&
  (now.0 > day || (now.0 == day && now.1 >= 17 * 60)) &&
  (now.0 < target || (now.0 == target && now.1 < 9 * 60 + 15))
}

///|
fn next_exchange_day(source : Json, day : String) -> String? {
  guard source
    is {
      "stages": {
        "public_daily_close": {
          "status": "complete",
          "through": String(last),
          "trading_days": Array(dates),
          ..
        },
        ..
      },
      ..
    } &&
    last == day &&
    dates.search_by(d => d == Json::string(day)) is Some(i) &&
    dates.get(i + 1) is Some(String(target)) &&
    day < target else {
    return None
  }
  Some(target)
}

///|
async fn limit_window(root : String, day : String) -> LimitWindow? {
  let file = root + "/strategies/market/" + day + ".json"
  guard @fs.exists(file) &&
    read_daily(file)
    is { "verified_through": String(d), "sha256": String(proof), .. } &&
    d == day &&
    raw_close_source() is Some((_, path, _)) &&
    next_exchange_day(read_daily(path), day) is Some(target) &&
    limit_open(day, target, daily_clock()) else {
    return None
  }
  let folder = root + "/limit-up/" + target
  daily_dir(folder)
  persist(
    folder + "/window.json",
    (
      {
        "day": day,
        "target": target,
        "market": proof,
        "objective": "next_close_at_limit",
        "orders_enabled": false,
      } : Json).stringify(),
  )
  Some({ day, target, proof, folder, })
}

///|
async fn limit_feedback(
  root : String,
  day : String,
  who : String,
) -> Array[Json] {
  let base = root + "/limit-up"
  let dates = limit_dates(root)
  let answers : Array[Json] = []
  for date in dates.rev_iter() {
    let path = base + "/" + date + "/settled.json"
    if date <= day &&
      @fs.exists(path) &&
      read_daily(path) is { "target": String(d), "results": Array(rows), .. } &&
      d == date {
      for result in rows {
        if result is { "by": String(name), .. } && name == who {
          answers.push(result)
        }
      }
      if answers.length() >= 5 {
        break
      }
    }
  }
  answers
}

///|
async fn limit_draft(
  root : String,
  w : LimitWindow,
  roles : Json,
  log : Array[Json],
  i : Int32,
  replay~ : Bool = false,
  revision~ : String = "",
) -> Json {
  let who = study_voice(i)
  let dir = w.folder + "/" + who
  daily_dir(dir)
  guard local_only(roles) && local_research(roles) is Some(_) else {
    fail("Expected local research roles")
  }
  persist(dir + "/roles.json", roles.stringify())
  let file = dir + "/event-plan.json"
  if @fs.exists(file) {
    return read_daily(file)
  }
  guard replay || limit_open(w.day, w.target, daily_clock()) else {
    fail("Closed forecast window")
  }
  let cohort = if replay { None } else { latest_lane_study(root, w.day) }
  let task = frozen_question(dir, "hypothesis", () => {
    if replay {
      return limit_question +
        "\n你是研究员" +
        who +
        "。这是单独的匿名历史实验，完全独立于实盘。MoonFish 已有未复权 OHLCV 与成交额，将按交易日自动代入你给出的一套可复算公式。刻意不提供代码、日期、样本和结果，防止偷看答案。请自主拟定可反驳的假设，不用提供个股或查数据。只用加减乘除、比较、固定滞后与均值，不支持对数或可变滞后。每个窗口必须有足够历史。" +
        revision
    }
    let packet : Json = {
      "resident": who,
      "signal": w.day,
      "target": w.target,
      "earlier_predictions": limit_feedback(root, w.day, who),
      "book": open_notes(root, i, log, brief=true),
    }
    let scope = if cohort is Some(date) {
      let evidence = debut_feedback(root, date, i)
      "\n本次日常提名只预测首板。候选池已排除信号日收盘封板的股票，不得混入连板。连板和开盘可交易性由单独的冻结公式评估。以下是你自己的历史对照，未验证的优势不计分，注意退步与并列弃权，请自主选择保留、修改或放弃。\n" +
      evidence.stringify()
    } else {
      ""
    }
    limit_question + scope + "\n" + packet.stringify()
  })
  let answer = study_cached_reply(dir, "choice-" + who + "-" + sha(task), task).1
  persist(dir + "/intent.json", answer.stringify())
  let result : Json = try {
    guard answer
      is {
        "action": "test",
        "history": Number(n, ..),
        "topic": String(topic),
        "why": String(why),
        "refute": String(stop),
        "implementation": String(spec),
        ..
      } &&
      n == n.trunc() &&
      n >= 6 &&
      n <= 55 &&
      [topic, why, stop, spec].all(x => !x.is_blank()) else {
      let reason = if answer is { "why": String(text), .. } {
        text
      } else {
        "没有完整的可验证方法"
      }
      raise ImplementationDeclined(reason)
    }
    // Exchange facts are verified separately from the numeric factor. The
    // ordinary formula language has no listing age or reference-price field.
    let constraints =
      #|本任务还需在返回的JSON中与program并列附上 "exclude_sealed":布尔值（原规格是否要求排除信号日已封板）、"min_sessions":整数（要求的最低上市交易日，未要求填6，最高85）、"min_pool":整数（至少几只合格才允许提名第一名，未要求填1）。这三项由外层严格实施，严禁在program中估算涨停价、用round取整、使用age或计算合格池规模。普通主板、非ST、非退市、history各日完整且量额正数也由外层检查。其余合格条件必须落实于eligible，含振幅条件。前五日不含今天用lag 1后mean 5。加权和用sum(先mul产生的列,天数)，不逐日展开。只实现唯一第一名，不做分组评价。金额元。无法忠实翻译用action=pass。原规格如下。
    let prompt = formula_contract +
      "\n" +
      constraints +
      "\n" +
      answer.stringify()
    let code = study_cached_reply(dir, "implement-" + sha(prompt), prompt).1
    guard code
      is {
        "exclude_sealed": true
        | false as exclude,
        "min_sessions": Number(age, ..),
        "min_pool": Number(pool, ..),
        ..
      } &&
      age >= 1 &&
      age <= 85 &&
      age == age.trunc() &&
      pool >= 1 &&
      pool == pool.trunc() else {
      raise ImplementationDeclined("未能分离交易规则与排序公式")
    }
    let filters : Json = {
      "exclude_sealed": cohort is Some(_) || exclude is true,
      "min_sessions": age,
      "min_pool": pool,
    }
    let numeric = spec +
      "\n复核时注意：外层已检查普通主板非ST、非退市、历史完整量额正数，按真实当日封板标签和上市历史执行以下筛选，program内禁止重复估算涨停价格、股龄或分组。只复核其余条件和第一名排序。" +
      filters.stringify()
    let intent : Json = {
      "action": "test",
      "history": n,
      "topic": topic,
      "why": why,
      "refute": stop,
      "implementation": numeric,
      "amount_unit": "CNY",
      "h": 1,
      "filters": filters,
      "objective": "next_close_at_limit",
    }
    audit_score_code(dir, intent, compile_intent(dir, intent, code))
  } catch {
    ImplementationDeclined(reason) => { "action": "pass", "why": reason }
    e => raise e
  }
  persist(file, result.stringify())
  result
}

///|
/// Technical feedback is allowed before screening. Freeze the executable
/// plan separately. Never expose quotes or ranks to the coding request.
async fn limit_design(
  root : String,
  w : LimitWindow,
  roles : Json,
  log : Array[Json],
  i : Int32,
) -> Json {
  let dir = w.folder + "/" + study_voice(i)
  let file = dir + "/final-plan.json"
  if @fs.exists(file) {
    return read_daily(file)
  }
  guard !@fs.exists(w.folder + "/forecast.json") else { fail("Already sealed") }
  let draft = limit_draft(root, w, roles, log, i)
  let feedback = dir + "/review-note.txt"
  let checked : Json = try {
    if @fs.exists(feedback) &&
      draft is { "action": "test", "implementation": String(spec), .. } &&
      draft is Object(fields) {
      let intent = fields.copy()
      intent.remove("program")
      intent.remove("cross")
      intent["implementation"] = Json::string(
        spec +
        "\n编译复核。对照原文仅修正转译错误，不改假说、参数和方向。" +
        @fs.read_file(feedback).text(),
      )
      audit_score_code(dir, Json::object(intent), draft)
    } else {
      draft
    }
  } catch {
    ImplementationDeclined(reason) => { "action": "pass", "why": reason }
    e => raise e
  }
  persist(file, checked.stringify())
  checked
}
