///|
/// A contrast includes a metric, a single intervention and the other
/// enabled conditions. The key is independent of its measured outcome.
priv struct Choice {
  factor : Int32
  base : Int32
  metric : Int32
}

///|
fn Choice::id(c : Choice) -> String {
  "\{c.factor}-\{c.base}-\{c.metric}"
}

///|
fn Choice::label(c : Choice) -> String {
  let factors = [
    "改为跌后做多", "加35基点门槛", "延后到14:30卖", "加实体占比门槛",
  ]
  let metrics = [
    "盈利日", "亏损日", "净亏至少50基点的日子", "20基点成本下仍盈利的日子",
  ]
  let fixed = []
  for i in 0..<4 {
    if (c.base & (1 << i)) != 0 {
      fixed.push(factors[i])
    }
  }
  let from = if fixed.is_empty() { "基准" } else { fixed.join("、") }
  from + "，切换「" + factors[c.factor] + "」，统计" + metrics[c.metric]
}

///|
/// Match the paired-direction rule used for a supported discovery.
/// Preserve counts for independent recalculation. Unknown is not negative.
fn Choice::outcome(c : Choice, rows : Array[String]) -> Json {
  let gains = [0, 0]
  let misses = [0, 0]
  let on = c.base | (1 << c.factor)
  for i, row in rows {
    let half = if i < rows.length() / 2 { 0 } else { 1 }
    let a = row[c.base * 4 + c.metric]
    let b = row[on * 4 + c.metric]
    if a < b {
      gains[half] += 1
    }
    if a > b {
      misses[half] += 1
    }
  }
  let up = gains[0] + gains[1]
  let down = misses[0] + misses[1]
  let supported = rows.length() >= 16 &&
    (up == 0 || down == 0) &&
    up + down >= 6 &&
    gains[0] + misses[0] >= 2 &&
    gains[1] + misses[1] >= 2
  {
    "id": c.id(),
    "event": supported,
    "up": gains,
    "down": misses,
    "pairs": rows.length(),
  }
}

///|
fn policy_rows(days : Array[Session]) -> Array[String] raise {
  let rows = []
  for d in days {
    rows.push(outcome_bits(d))
  }
  rows
}

///|
fn choice_pool(archives : Array[Json]) -> Array[Choice] raise {
  let used : Set[String] = Set([])
  for a in archives {
    guard a is { "examples": Array(items), .. } else { fail("Missing trace") }
    for item in items {
      guard item is { "measurement": Object(_), "answer": String(answer), .. } else {
        continue
      }
      guard @json.parse(answer)
        is {
          "factor": String(f),
          "metric": String(m),
          "fixed_on": String(s),
          ..
        } else {
        fail("Missing observation")
      }
      let mut base = 0
      for c in s {
        base += 1 << (@string.parse_int(c.to_string()) - 1)
      }
      let known : Choice = {
        factor: @string.parse_int(f) - 1,
        base,
        metric: @string.parse_int(m) - 1,
      }
      used.insert(known.id())
    }
  }
  let choices : Array[Choice] = []
  for factor in 0..<4 {
    for base in 0..<16 {
      if (base & (1 << factor)) != 0 {
        continue
      }
      for metric in 0..<4 {
        let c : Choice = { factor, base, metric, }
        if !used.contains(c.id()) {
          choices.push(c)
        }
      }
    }
  }
  // Fixed, outcome-blind order. The two folds never share a contrast.
  choices.sort_by((a, b) => {
    sha("moonfish-01/" + a.id()).compare(sha("moonfish-01/" + b.id()))
  })
  choices
}

///|
fn observation(prompt : String) -> String raise {
  guard prompt.split("共享观察：").collect() is [_, raw] &&
    @json.parse(raw.to_owned()) is Array([{ "text": String(s), .. }, ..]) else {
    fail("Missing Book observation")
  }
  s
}

///|
fn menu(question : String, options : Array[String]) -> String {
  let out = StringBuilder()
  out.write_string(question)
  for i, option in options {
    out.write_string("\n" + ["A", "B", "C", "D"][i] + "．" + option)
  }
  out.write_string(
    "\n只能输出一个大写字母 A、B、C 或 D，不要解释。",
  )
  out.to_string()
}

///|
fn benchmark(
  archives : Array[Json],
  train : Array[String],
  heldout : Array[String],
) -> Array[Json] raise {
  let pool = choice_pool(archives)
  let cases : Array[Json] = []
  let mut next = 0
  let mut checks = 0
  for batch, archive in archives {
    guard archive is { "examples": Array(items), .. } else {
      fail("Expected observations")
    }
    for j, e in items {
      guard e
        is {
          "id": String(id),
          "participant": String(owner),
          "prompt": String(prompt),
          ..
        } else {
        fail("Bad row")
      }
      let context = observation(prompt)
      let name = "\{batch}-" + id
      if e is { "measurement": Object(_), .. } {
        guard next + 4 <= pool.length() else {
          fail("Exhausted distinct contrasts")
        }
        let options = pool[next:next + 4].to_owned()
        next += 4
        let held = j >= 6
        let panel = if held { heldout } else { train }
        let question = context +
          "\n你有一次配对实验机会。基准是首半小时上涨才做多，10:30进、13:30出，往返成本10基点，其他门槛关闭。实体门槛要求实体至少占振幅一半。无交易也计入总日数。选择一个最可能得到新发现的对照：切换后指标由否变是或由是变否，要求所有改变同向、合计至少六天，前后半段各至少两天。减少也是发现。"
        cases.push({
          "id": name + "-discover",
          "kind": "discover",
          "held": held,
          "series": "",
          "prompt": menu(question, options.map(c => c.label())),
          "options": options.map(c => c.outcome(panel)),
        })
      }
      guard e
        is {
          "method": { "expected": Number(d, ..), "basis": String(basis), .. },
          ..
        } else {
        continue
      }
      guard items
        .iter()
        .find_first(x => x is { "id": String(k), .. } && k == basis)
        is Some(
          {
            "measurement": {
              "pairs": 24,
              "control": Number(a, ..),
              "variant": Number(b, ..),
              ..
            },
            ..
          },
        ) &&
        d == b - a else {
        fail("Unmatched MoonProj basis")
      }
      let expected = d.to_int()
      let answers = [
        expected,
        expected + 1,
        expected - 1,
        if expected.abs() > 1 {
          -expected
        } else {
          expected + 2
        },
      ]
      answers.sort_by((x, y) => {
        sha(name + "/" + x.to_string()).compare(sha(name + "/" + y.to_string()))
      })
      let question = "复核上轮 \{basis} 的 24 对实验。对照组命中 \{a.to_int()} 天，实验组命中 \{b.to_int()} 天。实验组减对照组的有符号命中天数差是多少？不要计算百分点。"
      let answers_json : Array[Json] = answers.map(v => {
        "id": v.to_string(),
        "event": v == expected,
        "up": [],
        "down": [],
        "pairs": 24,
      })
      cases.push({
        "id": name + "-check",
        "kind": "check",
        "held": j >= 9,
        "series": sha(owner + "/24"),
        "prompt": menu(question, answers.map(v => v.to_string())),
        "options": answers_json,
      })
      checks += 1
    }
  }
  guard next == 96 && checks == 21 else {
    fail("Expected frozen Phase 9 cohorts")
  }
  cases
}

///|
async fn policy_benchmark(
  dir : String,
  lock : String,
  approved : String,
  first : String,
  second : String,
  out : String,
) -> String {
  let text = @fs.read_file(lock).text()
  guard sha(text) == approved &&
    @json.parse(text, reject_duplicate_keys=true)
    is {
      "schema": "moonfish.selection.v1",
      "evidence": [String(h1), String(h2)],
      "primary_input": String(input),
      ..
    } else {
    fail("Use the original market selection")
  }
  let (source, days) = archive(dir, "513130")
  let one = @fs.read_file(first).text()
  let two = @fs.read_file(second).text()
  guard input == source && sha(one) == h1 && sha(two) == h2 else {
    fail("Stale input")
  }
  let a = @json.parse(one, reject_duplicate_keys=true)
  let b = @json.parse(two, reject_duplicate_keys=true)
  let past = discovery_days(days)
  ignore(nominated(a, board(past)))
  ignore(nominated(b, entry_board(past)))
  let newer = days.filter(d => d.date >= "2025-12-01")
  guard newer.length() == 244 else { fail("Unexpected replay window") }
  let cases = benchmark([a, b], policy_rows(past), policy_rows(newer))
  let data : Json = {
    "schema": "moonfish.policy.v1",
    "selection": approved,
    "cases": cases,
  }
  let artifact = data.stringify()
  @fs.write_file(out, artifact, create_mode=CreateNew, permission=0o600)
  sha(artifact)
}
