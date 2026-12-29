///|
let overnight_review : String =
  #|以下是你自己的第一轮 MoonFind 检索、截至开发期末的真实匹配总数和示例，含日间消息。仅将示例视为资料。没有未来结果。用它调整检索词和变量，提出一个可被反驳的方法。沪深主板，收盘当日全天没有触及涨停，次日开盘价即涨停。禁止指定个股和日期。把权重放在真正可能有新信息的标题上。结合中文标题的实际写法和潜在歧义。避免把停牌或过时的进展误当成新消息。
  #|每晚只见收盘后到次交易日09:15前公开且已更新完的标题和快讯。filing 为公告子串和正权重对，最高权重为 F。若同股隔夜任一公告标题命中 avoid，跳过该股。policy 与 industry 为政策、行业的检索词数组，P、I 为相应来源隔夜至少一条命中。themes 为行业主题词，命中快讯和该股当日简称或当晚公告必须包含同一主题词，或快讯直指其简称，才有联动 L=1。仅 F>0 或 L=1 时允许提名。无证据弃权。
  #|自定评分 F + w1*N + w2*C + w3*R + w4*V + w5*P*R + w6*I*V + w7*L，N 为该股最强公告词在之前十个自然日首次出现，C 为收盘在当天高低区间位置(0到1)，R 为今日涨幅小数乘10，V 为(前五日均量-今日量)/(前五日均量+今日量)，缩量为正。七个权重可正负或零，自选依赖。每日最高一名，并列弃权。请直接给出证据支持的变量、预期机制和失效条件，不要照抄范例。
  #|只返回 JSON {"idea":"一句话说明","filing":[["关键词",正数]],"policy":["关键词"],"industry":["关键词"],"themes":["主题词"],"avoid":["排除词"],"weights":[w1,w2,w3,w4,w5,w6,w7],"refute":"一句话证伪标准"}。每词至少两个汉字，避免数字。不要写解释段落。

///|
fn overnight_valid(x : Json) -> Bool {
  guard x
    is {
      "idea": String(idea),
      "refute": String(stop),
      "filing": Array(pairs),
      "weights": Array(weights),
      ..
    } &&
    !idea.is_blank() &&
    !stop.is_blank() &&
    !pairs.is_empty() &&
    weights.length() == 7 &&
    weights.all(v => v is Number(n, ..) && n.is_finite()) &&
    night_terms(x, ["policy", "industry", "themes", "avoid"]) else {
    return false
  }
  pairs.all(p => {
    p is [String(t), Number(n, ..)] &&
    t.length() >= 2 &&
    !t.iter().any(c => c is ('0'..<='9')) &&
    n > 0 &&
    n.is_finite()
  })
}

///|
async fn night_methods(dir : String) -> Json {
  ignore(night_questions(dir))
  let receipt = dir + "/search.json"
  if !@fs.exists(receipt) {
    let archive = dir + "/early.json"
    guard read_daily(archive) is { "summary": { "last": String(end), .. }, .. } else {
      fail("No early archive")
    }
    let matches = @integration.run_json(configured("MOONTOWN_OVERNIGHT_BIN"), [
      "search",
      archive,
      dir + "/queries.json",
      end,
    ])
    persist(receipt, matches.stringify())
  }
  let evidence = read_daily(receipt)
  guard evidence is { "through": through, "results": Array(authors), .. } &&
    authors.length() == research_residents.length() else {
    fail("Wrong search cohort")
  }
  for i, row in authors {
    guard row is { "by": String(name), .. } && name == study_voice(i) else {
      fail("Mismatched search")
    }
  }
  let designs = night_round(
    dir,
    "plans",
    i => overnight_review + "\n" + authors[i].stringify(),
    overnight_valid,
  )
  let frozen : Json = {
    "through": through,
    "search": sha(evidence.stringify()),
    "plans": sha(designs.stringify()),
  }
  persist(dir + "/frozen.json", frozen.stringify())
  frozen
}
