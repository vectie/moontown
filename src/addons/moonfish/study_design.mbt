///|
/// Ask the author to encode the stop they wrote before seeing outcomes.
/// Keep the original text and complete run alongside the numeric version.
async fn study_register(
  dir : String,
  designs : Array[Json],
  names : Array[String],
) -> Array[Json] {
  let rules = Array::make(3, Json::null())
  @async.with_task_group(group => {
    let tasks = Array::makei(3, i => {
      group.spawn(() => {
        let task = "你是研究员 " +
          study_voice(i) +
          "。只把你已经写定的每股放弃条件翻译成机器字段，严格保留原有数字，不改研究。每段32个交易日，逐日计数，组间差为高减低。输出以股票代码为键的JSON，每项为 {\"min_group\":每组每日最低只数整数,\"min_days\":最低合格日数整数,\"edge\":与预期同方向的最低差幅的正数绝对值，单位百分点,\"strict\":到达边界值时也放弃则true，否则false}。无其它文字。以下是此前的设计：" +
          designs[i].stringify()
        let (_, reply) = study_cached_reply(
          dir,
          "register-" + study_voice(i) + "-" + sha(task),
          task,
        )
        guard reply is Object(fields) &&
          fields.length() == names.length() &&
          names.all(s => {
            fields.get(s)
            is Some(
              {
                "min_group": Number(a, ..),
                "min_days": Number(b, ..),
                "edge": Number(c, ..),
                "strict": true
                | false,
                ..
              },
            ) &&
            a >= 1 &&
            b >= 1 &&
            a.trunc() == a &&
            b.trunc() == b &&
            c >= 0 &&
            c.is_finite()
          }) else {
          fail("Missing registered thresholds")
        }
        reply
      })
    })
    for i, t in tasks {
      rules[i] = t.wait()
    }
  })
  persist(dir + "/thresholds.json", Json::array(rules).stringify())
  rules
}

///|
async fn study_prepare(root : String, key : String) -> Json {
  let seed = study_open(root, key)
  guard seed is { "date": String(day), "design": Array(designs), .. } else {
    fail("No design")
  }
  let dir = root + "/studies/" + key + "/" + day
  guard read_daily(dir + "/seed.json") is { "symbols": subjects, .. } else {
    fail("No subjects")
  }
  let rules = study_register(dir, designs, @json.from_json(subjects))
  { "thresholds": rules }
}
