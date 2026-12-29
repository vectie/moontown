///|
/// Only the objectives and the data boundary are shared. There is no
/// candidate list, calendar, forward score or other resident's work here.
let lane_question : String =
  #|你是研究员，独立研究沪深普通主板未复权日线。重点突破首板。请自己提出可以被证伪的改进，决定机制、数据、方向和窗口。你只设计排序，真实数据由 MoonFish 盲测，不要查询行情。三项各有独立分数，每天每项选最高的一只，并列弃权。外层按真实交易参考价分池，不要自行估计涨停价。
  #|debut 首板为主任务，今日收盘未封板，预测下一交易日收盘涨停。repeatup 连板仅在今日已封板股中预测明天收盘继续封板。entry 可交易性代理，在今日未封板股中预测明天开盘低于涨停价且收盘涨停的联合事件。不能用明日价格来筛选股票。三者可复用中间变量，但各自设计不同的连续分数，避免并列。与同池当日涨幅第一、五日涨幅第一、成交额第一及池均值比较，只有可复现的新增优势才有价值。不要输出股票或收益。
  #|只返回一个合法JSON对象 {"topic":"简述首板因子","why":"三项各自的机制及改动","refute":"证伪条件","history":整数,"debut":"公式字符串","repeatup":"公式字符串","entry":"公式字符串"}。

///|
let lane_grammar : String =
  #|不要返回program或代码。每个公式只允许嵌套函数，如 div(sub(c,l),sub(hp,l)) 。不用中缀运算、变量赋值或自定义别名，三个公式都必须自包含并使用不同的计算。所有原始列为 o开 hp高 l低 c收 v量 amount成交额。支持一元 abs(x) neg(x) sqrt(x)，二元 add(x,y) sub(x,y) mul(x,y) div(x,y) max(x,y) min(x,y)，窗口 lag(x,n) mean(x,n) sd(x,n) highest(x,n) lowest(x,n) sum(x,n) 其中 n 是正整数，x可嵌套函数。div除零为0。前5日均值用mean(lag(c,1),5)。history为包含今天的总根数6到35，嵌套滞后需累加。每式尽量简洁，只看今天及更早。

///|
let opening_lanes : ReadOnlyArray[String] = [
  "firstopen", "repeatopen", "bothlimit",
]

///|
let opening_question : String =
  #|你是独立研究员。只用沪深普通主板截至今天收盘的未复权日线，预测下一交易日第一笔成交价恰等于涨停价。盘中才涨停是失败。请自己选择机制、变量与窗口。不能用明天的竞价或任何次日信息。外层用真实交易参考价分池，无需估算涨停价。研究开盘事件，不推断可成交性或收益。
  #|firstopen 从今天收盘没封板的股票里找明天开盘涨停。repeatopen 从今天收盘涨停的股票里找明天开盘涨停。这两项即使明天炸板也算开盘命中。bothlimit 在全部合格股中找明天开盘和收盘都涨停的，盘中可打开。每项独立取最高的一只，并列弃权。与同池今天涨幅、五日涨幅、成交额各自第一名及池均值对照。只提交可证伪的排序分数，不返回个股，不查询外部信息。
  #|只返回一个合法JSON对象 {"topic":"开盘假设","why":"三项各自的机制及改动","refute":"证伪条件","history":整数,"firstopen":"公式字符串","repeatopen":"公式字符串","bothlimit":"公式字符串"}。

///|
let limit_lanes : ReadOnlyArray[String] = ["debut", "repeatup", "entry"]

///|
/// Keep only ancestors of the requested score. Independent output graphs
/// allow the standard compiler and fingerprint to be reused without dead rows.
fn lane_plan(answer : Json, lane : String) -> Json raise {
  guard answer
    is {
      "topic": String(topic),
      "why": String(why),
      "refute": String(stop),
      "history": Number(n, ..),
      "program": Array(rows),
      ..
    } &&
    n == n.trunc() &&
    n >= 6 &&
    n <= 35 &&
    !topic.is_blank() &&
    !why.is_blank() &&
    !stop.is_blank() &&
    !rows.any(has_future_lag) &&
    rows.length() <= 62 else {
    fail(
      "需要完整的三项历史公式，窗口6至35根，不允许负滞后",
    )
  }
  let active = Set([lane])
  let defined : Set[String] = Set([])
  let program : Array[Json] = []
  for row in rows.rev_iter() {
    guard row is Array([String(key), String(_), _, ..] as parts) &&
      !defined.contains(key) &&
      !(key is ("score" | "eligible")) else {
      fail("计算行不完整或重名 " + row.stringify())
    }
    defined.insert(key)
    if active.contains(key) {
      program.push(row)
      for arg in parts[2:] {
        if arg is String(name) {
          active.insert(name)
        }
      }
    }
  }
  guard defined.contains(lane) else { fail("缺少分数 " + lane) }
  let program = program.rev_iter().collect()
  program.push(["score", "id", lane])
  program.push(["eligible", "id", 1])
  let plan : Json = {
    "action": "test",
    "topic": topic,
    "why": why,
    "refute": stop,
    "history": n,
    "amount_unit": "CNY",
    "h": 1,
    "filters": {
      "min_sessions": 6,
      "min_pool": 1,
      "exclude_sealed": lane is ("debut" | "entry" | "firstopen"),
    },
    "objective": if opening_lanes.contains(lane) {
      "next_open_at_limit"
    } else {
      "next_close_at_limit"
    },
    "program": program,
    "cross": [],
  }
  canonical_formula(plan)
}

///|
async fn lane_author(
  dir : String,
  who : String,
  roles : Json,
  context : Json,
  improve : Bool,
  opening : Bool,
  seed : String,
) -> Json {
  daily_dir(dir)
  persist(dir + "/roles.json", roles.stringify())
  let f = dir + "/design.json"
  if @fs.exists(f) {
    return read_daily(f)
  }
  let task = frozen_question(dir, "proposal", () => {
    let request = if opening && improve {
      "以下仅有你自己的初稿及评测期之前20日的开发统计。pct 和 pool_pct 已是百分数，例如 0.05 表示 0.05%，delta_pp 为百分点。根据对照结果自主保留、放弃或修正机制，尤其注意并列和只在日内涨停的问题。"
    } else if opening {
      "从开盘事件出发独立设计，不要把收盘封板当作开盘命中。"
    } else if improve {
      "以下是你初稿和严格早于评测期的20日开发样本统计，请据此决定哪些假设应放弃、修正或保留。特别改进首板，避免只调阈值。保持三路独立。"
    } else {
      "以下是你原来的研究主题，仅作为启发。重新思考，尤其是首板。"
    }
    (if opening { opening_question } else { lane_question }) +
    lane_grammar +
    "\n研究员" +
    who +
    "。" +
    request +
    "\n" +
    context.stringify()
  })
  let mut prompt = task
  let errors : Set[String] = Set([])
  while true {
    let reply = study_cached_reply(
        dir,
        "choice-" + who + "-" + sha(prompt),
        prompt,
      ).1
    let output : Map[String, Json] = Map([])
    let (answer, problem) = try {
      let lanes = if opening { opening_lanes } else { limit_lanes }
      let answer = lane_expressions(reply, lanes~)
      let terms : Map[String, String] = Map([])
      for lane in lanes {
        let plan = lane_plan(answer, lane)
        let error = formula_diagnostic(dir, plan)
        guard error == "" else { fail(lane + " " + error) }
        let key = open_signature(plan)
        if terms.get(key) is Some(previous) {
          fail(
            lane +
            " 与 " +
            previous +
            " 计算相同。调换乘法或加法两端仍是同一公式。请自主选择不同的依据，改写 " +
            lane +
            " 的数学定义，保持另外两项原样。",
          )
        }
        terms[key] = lane
        output[lane] = plan
      }
      (answer, "")
    } catch {
      e => (Json::null(), e.to_string())
    }
    if problem.is_empty() {
      let result : Json = { "by": who, "answer": answer, "lanes": output }
      persist(f, result.stringify())
      return result
    }
    if errors.contains(problem) {
      // Do not select a replacement with knowledge of the validation set.
      // A rejected revision retains its author's intact compiled draft.
      guard opening &&
        improve &&
        read_daily(seed) is Object(original) &&
        original.get("by") == Some(Json::string(who)) else {
        fail(problem)
      }
      let retained = original.copy()
      retained["revision_rejected"] = Json::string(problem)
      let result = Json::object(retained)
      persist(f, result.stringify())
      return result
    }
    errors.insert(problem)
    prompt = task +
      "\n还未计算评测，请修复以下技术错误并返回完整JSON。\n" +
      problem +
      "\n" +
      reply.stringify()
  }
  fail("No valid design")
}

///|
async fn lane_designs(
  root : String,
  target : String,
  feedback : Json,
  opening_base~ : Json = Json::null(),
) -> Json {
  let improve = feedback is { "results": Array(_), .. }
  let opening = opening_base is { "objective": "next_open_at_limit", .. }
  guard opening || limit_dates(root).contains(target) else {
    fail("Missing forecast")
  }
  let base = root + "/limit-up/" + target
  let study = base + (if opening { "/opening/" } else { "/lanes/" })
  let dir = study + (if improve { "revision" } else { "seed" })
  daily_dir(dir)
  let f = dir + "/methods.json"
  if @fs.exists(f) {
    return read_daily(f)
  }
  let roles = @json.parse(
    @env.get_env_var("MOONTOWN_TASK_MODELS").unwrap_or("{}"),
  )
  guard local_only(roles) else { fail("Local MoonGate required") }
  let frozen = if opening {
    opening_base
  } else {
    replay_plans(root, target, false)
  }
  guard frozen
    is { "designs": Array(prior), "day": day, "forecast_sha": proof, .. } else {
    fail("Unknown baseline")
  }
  // For subsequent cohorts the daily forecast at the end of the holdout
  // has seen some of its prices. Carry only the previous frozen expressions.
  let predecessor = latest_lane_study(root, target)
  let replies = Array::make(research_residents.length(), Json::null())
  @async.with_task_group(group => {
    let jobs = Array::makei(replies.length(), i => {
      group.spawn(() => {
        let who = study_voice(i)
        try {
          let context : Json = if feedback is { "results": Array(rows), .. } {
            let previous = read_daily(study + "seed/" + who + "/design.json")
            guard previous is { "answer": a, .. } &&
              rows[i] is { "by": String(name), "lanes": stats, .. } &&
              name == who else {
              fail("Mismatched feedback")
            }
            guard a is Object(fields) else {
              fail("Missing initial expressions")
            }
            fields.remove("program")
            { "draft": a, "development": stats }
          } else if opening {
            Json::null()
          } else if predecessor is Some(previous) && previous < target {
            let record = read_daily(
              root +
              "/limit-up/" +
              previous +
              "/lanes/revision/" +
              who +
              "/design.json",
            )
            guard record is { "by": String(name), "answer": Object(old), .. } &&
              name == who else {
              fail("Unknown predecessor")
            }
            old.remove("program")
            Json::object(old)
          } else if prior[i]
            is {
              "plan": { "topic": String(topic), "why": String(why), .. },
              ..
            } {
            { "topic": topic, "why": why }
          } else {
            Json::null()
          }
          replies[i] = lane_author(
            dir + "/" + who,
            who,
            roles,
            context,
            improve,
            opening,
            study + "seed/" + who + "/design.json",
          )
          ""
        } catch {
          e => who + " " + e.to_string()
        }
      })
    })
    let issues = []
    for j in jobs {
      let issue = j.wait()
      if !issue.is_empty() {
        issues.push(issue)
      }
    }
    guard issues.is_empty() else { fail(issues.join("\n")) }
  })
  let data : Json = { "designs": replies, "day": day, "forecast_sha": proof }
  if opening && data is Object(fields) {
    fields["objective"] = "next_open_at_limit"
  }
  persist(f, data.stringify())
  data
}
