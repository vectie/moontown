///|
async fn study_tape(root : String, day : String) -> Json {
  let folder = root + "/studies/market"
  daily_dir(folder)
  let path = folder + "/" + day + ".json"
  if !@fs.exists(path) {
    let source = @integration.run_json(configured("MOONPROJ_WORKER_MOONFISH"), [
      "observation-tape",
      configured("MOONFISH_RESEARCH_INDEX"),
      configured("MOONFISH_QUANTDB"),
      day,
      "85",
    ])
    persist(path, source.stringify())
  }
  let text = @fs.read_file(path).text()
  persist(path + ".sha", sha(text))
  let tape = @json.parse(text, reject_duplicate_keys=true)
  guard tape
    is { "day": String(end), "days": Array(days), "adjusted": false, .. } &&
    days.length() == 85 &&
    day == end else {
    fail("Invalid as-of case tape")
  }
  tape
}

///|
async fn study_execute(
  dir : String,
  stage : String,
  tape : Json,
  subjects : Array[String],
  plans : Array[Json],
  rules : Array[Json],
) -> Array[Json] {
  let input : Json = {
    "contract": "moonfish.case-study.v1",
    "stage": stage,
    "subjects": subjects,
    "designs": plans,
    "thresholds": rules,
    "tape": tape,
  }
  let raw = input.stringify()
  let file = dir + "/" + stage + ".job"
  let replay = dir + "/" + stage + ".check"
  persist(file, raw)
  let checked = supervised_result(file)
  guard checked
    is {
      "contract": "moonfish.case-result.v1",
      "stage": String(tag),
      "reports": Array(reports),
      "scored": false,
      "orders_enabled": false,
      ..
    } &&
    tag == stage &&
    reports.length() == plans.length() else {
    fail("Invalid study result")
  }
  persist(replay, raw)
  guard supervised_result(replay) == checked else {
    fail("Study not reproducible")
  }
  persist(dir + "/" + stage + ".json", checked.stringify())
  @fs.remove(file)
  @fs.remove(replay)
  reports
}

///|
fn study_summary(report : Json) -> Json raise {
  guard report is Object(items) else { fail("Expected symbol table") }
  let out = Map([])
  for s, v in items {
    guard v is Object(fields) else { fail("No comparison") }
    let row = fields.copy()
    row.remove("trials")
    if v is { "trials": Array(trials), .. } && !trials.is_empty() {
      let mut low = 1.0e10
      let mut high = -1.0e10
      for trial in trials {
        guard trial
          is {
            "signal": d,
            "delta": Number(difference, ..),
            "pairs": Array(pairs),
            ..
          } &&
          pairs.length() > 0 else {
          fail("Missing matched pair")
        }
        let item : Json = {
          "day": d,
          "group_delta": difference,
          "example_pair": pairs[0],
        }
        if difference < low {
          row["worst"] = item
          low = difference
        }
        if difference > high {
          row["best"] = item
          high = difference
        }
      }
    }
    out[s] = Json::object(row)
  }
  Json::object(out)
}

///|
let study_legend : String =
  #|同日按near筛选，股票按离目标的距离从近到远一对一不放回匹配，配对的每一项差距也不得超过容差，先选再读后续开盘价。每段32个交易日，终点不跨段。收益为次开至h日后开盘价格变动百分数。逐日等权，高组减低组，差值单位百分点；positive方向见higher，false预期负差。stats.agree为符合预期方向天数，drop_best为去掉对假设最有利一天后的均差，nonoverlap为间隔h日再抽样。各日可能相关。min_group为同日最低配对数，min_days为最少日期，edge为预测方向上的门槛，strict为等于也放弃。insufficient只能说样本不足，survives只代表暂未被否掉。历史回溯，选股和阈值参考了今天，不是前瞻验证。不得推导盈利、因果或建议买卖。

///|
async fn study_trials(
  root : String,
  dir : String,
  day : String,
  names : Array[String],
  designs : Array[Json],
  rules : Array[Json],
) -> Array[Json] {
  let tape = study_tape(root, day)
  let early = study_execute(dir, "probe", tape, names, designs, rules)
  let summaries = early.map(study_summary)
  let prompts = Array::makei(3, i => {
    let peers : Array[Json] = []
    for j, plan in designs {
      if j != i {
        peers.push({ "hypotheses": plan, "probe": summaries[j] })
      }
    }
    let packet : Json = {
      "your_test": designs[i],
      "precommitted": rules[i],
      "your_probe": summaries[i],
      "peer_summaries": peers,
    }
    "前段结果出来了。逐股指出自己的盲点或与同伴结论的分歧。另设计一个可区分竞争解释的对照实验，写明你实际改变的地方和原因。原实验会一同在后段复验。新实验沿用原min_group、min_days、edge、strict，不得放宽。不可仅把原实验改名。" +
    study_legend +
    study_methods +
    packet.stringify()
  })
  let challengers = study_round(dir, "alternative", prompts, names)
  let late = study_execute(
    dir,
    "challenge",
    tape,
    names,
    [..designs, ..challengers],
    rules,
  )
  late.map(study_summary)
}

///|
async fn study_run(root : String, key : String) -> Json {
  ignore(study_prepare(root, key))
  let day = daily_clock().0
  let dir = root + "/studies/" + key + "/" + day
  guard read_daily(dir + "/seed.json") is { "symbols": subjects, .. } &&
    read_daily(dir + "/design.json") is Array(designs) &&
    read_daily(dir + "/thresholds.json") is Array(rules) else {
    fail("Missing designs")
  }
  let names : Array[String] = @json.from_json(subjects)
  let late = study_trials(root, dir, day, names, designs, rules)
  study_conclude(
    root,
    key,
    dir,
    day,
    names,
    designs,
    rules,
    late,
    Array::make(3, Json::null()),
  )
}
