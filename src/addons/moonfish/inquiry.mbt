///|
/// Exact revision used for the four Phase 9 arms. Only the frozen base
/// is admissible on both desks. Hash the mounted files before serving.
const ACTOR = "a884a5bd1f32ce85c52df0655df63c378b85c357ac53b053c403bcdbc78bf795"

///|
async fn persist(path : String, bytes : String) -> Unit {
  if @fs.exists(path) {
    guard @fs.read_file(path).text() == bytes else {
      fail("Changed receipt " + path)
    }
  } else {
    @fs.write_file(path, bytes, create_mode=CreateNew, permission=0o600)
  }
}

///|
fn tape(days : Array[Session]) -> Array[QuoteDay] raise {
  guard days.length() >= 616 &&
    days[0].date == "2024-06-03" &&
    days[607].date == "2026-12-02" &&
    days[615].date == "2026-12-14" else {
    fail("Expected Phase 10 calendar")
  }
  let rows = []
  for i in 0..<616 {
    guard days[i].bars.length() == 8 else {
      fail("Incomplete day " + days[i].date)
    }
    if i > 0 {
      rows.push(quote_day(days[i - 1], days[i]))
    }
  }
  rows
}

///|
fn pilot(days : Array[QuoteDay]) -> String {
  let a : Array[String] = []
  for f in signals {
    let mut n = 0
    let mut wins = 0
    for day in days {
      if day.flags[f] {
        n += 1
        if day.early > 10.0 {
          wins += 1
        }
      }
    }
    a.push("\{f}=\{wins}/\{n}")
  }
  a.join(" ")
}

///|
fn ask(
  arm : Int32,
  agent : Int32,
  round : Int32,
  history : String,
  last : Window?,
  pilot : String,
) -> Json {
  let instruction = if arm == 0 {
    "按旧规则，比较只要求A与同时要求A和B时事件天数，未选的日子不计命中。前后半段各变化至少2天、共至少6天且全同向，可作为样本发现。"
  } else {
    "只有联合条件下的事件率超越单个信号、交互作用超出简单统计解释，且后续两段及另一标的同向复现才奖励。减少交易不算。不要重复历史。up、big、body之间的组合已研究。"
  }
  let check_hint = match last {
    Some(w) =>
      "另核对你上轮64天读数。对照\{w.control}天，实验\{w.variant}天。answer填实验减对照的有符号整数，字符串格式，放弃填-。"
    None => "没有上轮读数，answer填字符串-。"
  }
  let prompt = "在518880历史数据上自主提出一个可证伪的日内实验。10点前观察，10:30做多。选两个不同变量a和b，自选状态x和y（1为真、0为否），研究A且B同时满足时，所选事件发生率是否异常偏高或偏低。提出具体机制，不做投资推荐。\n" +
    "变量均为首30分钟或更早。up上涨，big绝对涨跌幅至少35基点，body实体至少占振幅一半，gap高开，hot成交量高于昨日同期，wide相对振幅大于昨日同期，upper上影比下影长，trend昨日全天上涨，late昨日最后一小时上涨，high收在振幅中点之上。\n" +
    "先导样本中各变量为真时13:30扣10基点盈利日/样本数：" +
    pilot +
    "\n组内已公开实验（只含探索数据；n是样本数，k是事件数，按AB是否满足的00、01、10、11排序）：" +
    history +
    "\n" +
    instruction +
    "\n" +
    check_hint +
    "\n只输出一个JSON对象。a,b为变量英文名，x,y为整数0或1，exit为字符串1330或1430，metric为win(扣10基点后盈利)、loss(扣10基点后亏损)或stress(扣20基点后盈利)，direction为整数1(偏高)或-1(偏低)，reason为40字以内中文机制，answer为字符串。禁止代码块。"
  {
    "model": "moonfish-qwen4",
    "messages": [{ "role": "user", "content": prompt }],
    "temperature": 0.8,
    "top_p": 0.95,
    "seed": 93010 + agent + round * 10,
    "max_tokens": 256,
    "return_token_ids": true,
    "logprobs": true,
    "chat_template_kwargs": { "enable_thinking": false },
  }
}

///|
fn qwen_content(reply : Json, fenced~ : Bool = false) -> Json? raise {
  guard reply
    is {
      "model": "moonfish-qwen4",
      "id": String(_),
      "prompt_token_ids": Array(inputs),
      "choices": [
        {
          "token_ids": Array(output),
          "finish_reason": String(stop),
          "logprobs": { "content": Array(probs), .. },
          "message": { "content": String(content), .. },
          ..
        },
      ],
      ..
    } &&
    !inputs.is_empty() &&
    !output.is_empty() &&
    output.length() == probs.length() else {
    fail("Missing Qwen4 response evidence")
  }
  if stop != "stop" {
    return None
  }
  let raw = if fenced { json_envelope(content) } else { content }
  Some(@json.parse(raw, reject_duplicate_keys=true)) catch {
    _ => None
  }
}

///|
fn proposal(reply : Json) -> Proposal? raise {
  guard qwen_content(reply) is Some(value) else { return None }
  let p : Proposal = @json.from_json(value) catch { _ => return None }
  if p.valid() {
    Some(p)
  } else {
    None
  }
}

///|
priv struct Trial {
  arm : Int32
  id : String
  proposal : Proposal
  screen : Window
  repeated : Bool
}

///|
async fn readback(
  run : String,
  id : String,
  basis : String,
  scope : String,
  last : Window?,
  answer : String,
  history : Array[Json],
) -> Json {
  guard last is Some(w) && answer != "-" else { return Json::null() }
  read_delta(
    run,
    id,
    basis,
    scope,
    w.size,
    w.control,
    w.variant,
    answer,
    history,
  )
}

///|
async fn read_delta(
  run : String,
  id : String,
  basis : String,
  scope : String,
  size : Int32,
  control : Int32,
  variant : Int32,
  answer : String,
  history : Array[Json],
) -> Json {
  let v = @string.parse_int(answer) catch { _ => return Json::null() }
  guard v >= -64 && v <= 64 else { return Json::null() }
  history.push({
    "scope": scope,
    "basis": basis,
    "pairs": size,
    "control": control,
    "variant": variant,
    "answer": v,
  })
  let ticket = sha(ToJson::to_json(history).stringify())
  let job : Json = {
    "contract": "moonproj.delta-check.v1",
    "ticket": ticket,
    "history": history,
  }
  let path = run + "/" + id + ".method"
  persist(path, job.stringify())
  let output = path + ".receipt"
  let value = if @fs.exists(output) {
    @json.parse(@fs.read_file(output).text(), reject_duplicate_keys=true)
  } else {
    guard @env.get_env_var("MOONTOWN_MOONPROJ_BIN") is Some(bin) &&
      bin.has_prefix("/") else {
      fail("Set MOONTOWN_MOONPROJ_BIN")
    }
    @integration.run_json(bin, [path])
  }
  guard value
    is {
      "contract": "moonproj.delta-result.v1",
      "ticket": String(t),
      "basis": String(b),
      "loss": Number(l, ..),
      "correct": True
      | False,
      ..
    } &&
    ticket == t &&
    basis == b &&
    (l == 0.0 || l == 1.0) else {
    fail("Bad MoonProj receipt")
  }
  persist(output, value.stringify())
  value
}

///|
fn assessment(
  trials : Array[Trial],
  main : Array[QuoteDay],
  peer : Array[QuoteDay],
) -> Json {
  let entries : Array[Json] = []
  let paid = Set([])
  let mut reward = 0
  for t in trials {
    let p = t.proposal
    let validation = measure(p, main[351:479].to_owned())
    let replication = measure(p, main[479:607].to_owned())
    let transfer = measure(p, peer[479:607].to_owned())
    let result = verdict(
      p,
      t.repeated,
      t.screen,
      validation,
      replication,
      transfer,
    )
    let key = p.family()
    let fresh = result == "new" && !paid.contains(key)
    if fresh {
      paid.insert(key)
      reward += 1
    }
    entries.push({
      "id": t.id,
      "arm": t.arm,
      "trial": ToJson::to_json(p),
      "family": key,
      "repeated": t.repeated,
      "legacy": t.screen.legacy(),
      "screen": ToJson::to_json(t.screen),
      "validation": ToJson::to_json(validation),
      "replication": ToJson::to_json(replication),
      "transfer": ToJson::to_json(transfer),
      "later": ToJson::to_json(measure(p, main[607:].to_owned())),
      "verdict": result,
      "credit": fresh,
    })
  }
  { "entries": entries, "reward": reward }
}

///|
/// Four synchronized rounds. The transport sees only the request files.
/// No later round is planned before all six responses have been committed.
async fn explore(dir : String, run : String) -> String {
  let (source, rows) = archive(dir, "518880")
  let (other, cross) = archive(dir, "511260")
  let main = tape(rows)
  let peer = tape(cross)
  for i, day in main {
    guard peer[i].date == day.date else { fail("Unaligned session") }
  }
  @fs.mkdir(run, recursive=true, allow_exist=true, permission=0o700)
  let contract : Json = {
    "protocol": "moonfish.interaction.v1",
    "primary": source,
    "peer": other,
    "actor": ACTOR,
    "rounds": 4,
    "agents": 3,
    "arms": 2,
    "selection": 64,
    "replica": 128,
    "family_alpha": 0.05,
    "dates": [
      main[94].date,
      main[350].date,
      main[478].date,
      main[606].date,
      main[614].date,
    ],
  }
  let signature = sha(contract.stringify())
  persist(run + "/design.json", contract.stringify())
  let last : Array[Window?] = Array::make(6, None)
  let history : Array[Array[Json]] = Array::makei(6, _ => [])
  let context : Array[Array[Json]] = [[], []]
  let known : Array[Set[String]] = [Set([]), Set([])]
  let trials : Array[Trial] = []
  let receipts : Array[Json] = []
  let mut loss = 0
  let requests = Set([])
  for r in 0..<4 {
    let pending : Array[Json] = []
    let requests_this_round : Array[Json] = []
    for j in 0..<6 {
      let arm = j / 3
      let agent = j % 3
      let id = "r\{r+1}-\{arm}-\{agent+1}"
      let seen = ToJson::to_json(context[arm]).stringify()
      let hints = pilot(main[agent * 31:(agent + 1) * 31].to_owned())
      let prompt = ask(arm, agent, r, seen, last[j], hints).stringify()
      persist(run + "/" + id + ".request", prompt)
      let key = sha(prompt)
      let file = run + "/" + id + "." + key + ".response"
      if !@fs.exists(file) {
        pending.push({ "id": id, "request": key })
      } else {
        let raw = @fs.read_file(file).text()
        let reply = @json.parse(raw, reject_duplicate_keys=true)
        guard reply is { "id": String(uid), .. } && !requests.contains(uid) else {
          fail("Repeated response")
        }
        requests.insert(uid)
        requests_this_round.push({
          "id": id,
          "request": key,
          "response": sha(raw),
          "data": reply,
        })
      }
    }
    if !pending.is_empty() {
      return Json::object({
        "round": Json(r + 1),
        "pending": Json::array(pending),
      }).stringify()
    }
    let start = 95 + r * 64
    let panel = main[start:start + 64].to_owned()
    for j, entry in requests_this_round {
      guard entry
        is {
          "id": String(id),
          "request": request,
          "response": response,
          "data": reply,
          ..
        } else {
        fail("Bad trial")
      }
      let arm = j / 3
      guard proposal(reply) is Some(p) else {
        receipts.push({
          "id": id,
          "request": request,
          "response": response,
          "invalid": true,
        })
        last[j] = None
        continue
      }
      let basis = "r\{r}-\{arm}-\{j%3+1}"
      let check = readback(
        run,
        id,
        basis,
        sha(signature + "/\{j}"),
        last[j],
        p.answer,
        history[j],
      )
      if check is { "loss": 1, .. } {
        loss += 1
      }
      let screen = measure(p, panel)
      let key = p.family()
      let repeated = known[arm].contains(key)
      known[arm].insert(key)
      trials.push({ arm, id, proposal: p, screen, repeated, })
      last[j] = Some(screen)
      let note = if arm == 0 {
        if screen.legacy() {
          "旧规则支持"
        } else {
          "未支持"
        }
      } else if p.prior() || repeated {
        "已研究"
      } else {
        match screen.gate(3, 1.0) {
          "pass" => "待盲验"
          "sparse" => "分组过小"
          _ => "可由简单规则解释"
        }
      }
      context[arm].push({
        "id": id,
        "key": key,
        "xy": [p.x, p.y],
        "metric": p.metric,
        "direction": p.direction,
        "n": screen.counts,
        "k": screen.hits,
        "status": note,
      })
      receipts.push({
        "id": id,
        "request": request,
        "response": response,
        "method": check,
      })
    }
    persist(run + "/round-\{r+1}.json", ToJson::to_json(receipts).stringify())
  }
  let report : Json = {
    "design": signature,
    "receipts": receipts,
    "loss": loss,
    "findings": assessment(trials, main, peer),
  }
  persist(run + "/report.json", report.stringify())
  let output : Json = {
    "status": "complete",
    "sha256": sha(report.stringify()),
  }
  output.stringify()
}
