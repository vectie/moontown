///|
let overnight_task : String =
  #|你是独立的沪深普通主板研究员。研究今日全天从未触及涨停，下一交易日第一笔成交就涨停的罕见现象。今晚可用的是收盘后至下一交易日北京时间09:15前已公开的信息，包括周末。只做历史盲测，不推断可成交或收益。不知道未来行情、样本身份或其他人的结论。自主提出一个能检验的信息差，不能按已知股票或日期搜索。
  #|通过 MoonFind 同时检索东方财富个股公告标题、新浪财经宏观和央行快讯、行业快讯。三种渠道分别提供简短且有辨识力的中文关键词数组，每组词用“或”，逐字子串匹配，不用语句、标点或正则。请自己选研究机制，想想什么信息尚未反映在收盘价里，什么相似措辞应排除。只返回 JSON {"question":"你的问题","filing":["公告检索词"],"policy":["政策词"],"industry":["行业词"],"avoid":["容易混淆的词"]}。

///|
fn night_terms(item : Json, keys : Array[String]) -> Bool {
  guard item is Object(fields) else { return false }
  keys.all(key => {
    fields.get(key) is Some(Array(terms)) &&
    (key == "avoid" || !terms.is_empty()) &&
    terms.all(term => {
      term is String(s) &&
      !s.is_blank() &&
      !s.iter().any(c => c is ('0'..<='9'))
    })
  })
}

///|
async fn night_propose(
  dir : String,
  who : String,
  prompt : String,
  valid : (Json) -> Bool,
) -> Json {
  let mut task = "研究员 " + who + "。\n" + prompt
  let issues = Set([])
  for ;; {
    let id = "choice-night-" + who + "-" + sha(task)
    let reply = study_cached_reply(dir, id, task).1 catch {
        e => {
          guard @fs.exists(dir + "/" + id + "/answer.json") &&
            (
              e.to_string().contains("Unexpected end") ||
              e.to_string().contains("Invalid character")
            ) else {
            raise e
          }
          {
            "error": "JSON 截断，请仅保留每组最重要的几个短词，切勿重复或枚举。",
          }
        }
      }
    if valid(reply) {
      return reply
    }
    let invalid = reply.stringify()
    guard !issues.contains(invalid) else { fail("Repeated invalid plan") }
    issues.insert(invalid)
    task = "研究员 " +
      who +
      "。\n" +
      prompt +
      "\n请修复上次结果。严格匹配字段和类型，各组检索词非空且无数字。只返回 JSON。\n" +
      invalid
  }
}

///|
async fn night_round(
  dir : String,
  stage : String,
  prompt : (Int32) -> String,
  valid : (Json) -> Bool,
) -> Json {
  daily_dir(dir)
  let target = dir + "/" + stage + ".json"
  if @fs.exists(target) {
    return read_daily(target)
  }
  let roles = @json.parse(
    @env.get_env_var("MOONTOWN_TASK_MODELS").unwrap_or("{}"),
  )
  guard local_only(roles) else { fail("Local MoonGate required") }
  let replies = Array::make(research_residents.length(), Json::null())
  @async.with_task_group(group => {
    let jobs = Array::makei(replies.length(), i => {
      group.spawn(() => {
        let who = study_voice(i)
        try {
          let folder = dir + "/" + stage + "/" + who
          daily_dir(folder)
          persist(folder + "/roles.json", roles.stringify())
          let data = night_propose(folder, who, prompt(i), valid)
          replies[i] = { "by": who, "request": data }
          ""
        } catch {
          e => who + " " + e.to_string()
        }
      })
    })
    let errors = []
    for j in jobs {
      let issue = j.wait()
      if !issue.is_empty() {
        errors.push(issue)
      }
    }
    guard errors.is_empty() else { fail(errors.join("\n")) }
  })
  let out = Json::array(replies)
  persist(target, out.stringify())
  out
}

///|
async fn night_questions(dir : String) -> Json {
  night_round(dir, "queries", _ => overnight_task, x => {
    x is { "question": String(q), .. } &&
    !q.is_blank() &&
    night_terms(x, ["filing", "policy", "industry", "avoid"])
  })
}
