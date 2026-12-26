///|
/// The author chooses both the variable and whether the evidence warrants
/// testing. A diagnostic can motivate a score but never stand in for one.
let field_contract : String =
  #|当前目标是从自己的研究中找出能经受真实行情反驳的日间因子。先回到 shared.market.line 最初的问题，判断刚得到的理论、反例或负结果会改变哪个可观测量、它在什么条件下对应怎样的未来差异。可以放弃当前分支、提出竞争机制或另开方向，选题完全由你决定。纯证明和模拟不能证明市场预测力。
  #|若已有可检验推论，现在直接 action=test，parent 引用引出它的公开条目，why 说明推论，implementation 用截至信号日的资料精确定义纳入条件与方向分数，refute 预先写清样本外推翻条件。可从诊断独立推导公式，不能直接把 report 用作分数。无需先 ask、写程序或等下次收盘。没有可区分的预测时可停止、索取缺失证据或继续必要的理论研究。不因回放失败反复调同一份数据。
  #|自定义 test 只给研究规格，history 为 6 至 55，h 为 1 至 5，必须指定 schedule。未复权价格为元、量为股、原始成交额为万元。只用日线，可取滞后、均值、标准差、排序、相关性、极值和四则运算。不要输出源码、program、cross 或改写输入单位。
  #|可实现边界：公式至多 64 步，至多三个横截面列，仅能对原始列或其 n 日变化率作全体同日排名、均值或正值比例。不能先筛选个股或构造复合变量再求全市场统计。复杂的单股算法可用 code 开发并测试。缺少必要输入时说明缺口，不要用不同口径代替。
  #|系统将冻结你的定义，由 MoonProj 调度 MoonFish 在真实历史上分段复算，再按 schedule 收集发表后的新信号。shared.market.last 是自己上次回放，forward 为冻结后的实际进度。比较前后段、动量与合格池、去掉最佳日后的变化。负结果同样有用。缺测不计为零。只把新成熟的真实结果当成前瞻证据。

///|
/// Walk the visible parent chain once. A withdrawn or unknown link stops
/// traversal. Keep the original question reachable even on a long fork.
fn field_line(log : Array[Json], anchor : String) -> Json {
  let mut target = anchor
  let mut origin = Json::null()
  let mut depth = 0
  let mut tests = 0
  let mut diagnostics = 0
  for i = log.length() - 1; i >= 0 && target != ""; i = i - 1 {
    guard log[i]
      is {
        "public": {
          "id": String(id),
          "by": by,
          "topic": topic,
          "status": String(status),
          "parent": String(prior),
          ..
        },
        ..
      } &&
      id == target else {
      continue
    }
    origin = { "id": id, "by": by, "topic": topic, "status": status }
    depth += 1
    if status == "replayed" {
      tests += 1
    } else if status is ("report" | "reused" | "tool") {
      diagnostics += 1
    }
    target = prior
  }
  {
    "origin": origin,
    "links": depth,
    "diagnostics": diagnostics,
    "replays": tests,
    "incomplete": target != "",
  }
}

///|
/// One recent score per author keeps a long discussion from hiding actual
/// results. A withdrawal, superseded input or a retired claim is ineligible.
async fn recent_scores(
  root : String,
  log : Array[Json],
  through : String,
  owner~ : String = "",
) -> Array[Json] {
  let seen = Set([])
  let scores = []
  let admitted = if owner == "" { approved_scores(root, through) } else { [] }
  for i = log.length() - 1; i >= 0; i = i - 1 {
    let row = log[i]
    guard row
      is {
        "folder": String(folder),
        "day": String(day),
        "public": {
          "by": String(by),
          "id": String(id),
          "status": "replayed",
          "topic": topic,
          "refute": stop,
          "measurement": { "early": _, "late": _, .. } as history,
          ..
        },
        ..
      } &&
      (owner == "" || owner == by) &&
      (!seen.contains(by) || admitted.contains(id)) &&
      day <= through &&
      !open_retired(log, row) else {
      continue
    }
    let dir = root + "/commons/" + folder
    if @fs.exists(dir + "/superseded.json") {
      continue
    }
    if owner == "" &&
      (
        day == through ||
        history is { "pair": _, .. } ||
        !(read_daily(dir + "/evidence.json")
        is { "plan": { "program": Array(_), "schedule": Object(_), .. }, .. })
      ) {
      continue
    }
    let tracking = dir + "/tracking.json"
    let forward : Json = if @fs.exists(tracking) &&
      read_daily(tracking)
      is {
        "id": String(key),
        "at": String(at),
        "marks": Array(marks),
        "pending": Array(pending),
        "status": status,
        ..
      } &&
      key == id &&
      (at < through || (owner != "" && at == through)) {
      let actual = marks.filter(m => !(m is { "missing": true, .. }))
      {
        "as_of": at,
        "status": status,
        "pending": pending.length(),
        "mature": actual.length(),
        "missing": marks.length() - actual.length(),
        "latest": actual.last(),
      }
    } else {
      Json::null()
    }
    scores.push(
      (
        {
          "id": id,
          "by": by,
          "day": day,
          "status": "replayed",
          "topic": topic,
          "refute": stop,
          "history": history,
          "forward": forward,
          "paper_strategy": admitted.contains(id),
        } : Json),
    )
    seen.insert(by)
    if owner != "" ||
      (admitted.is_empty() && seen.length() == research_residents.length()) {
      break
    }
  }
  scores
}

///|
async fn attach_field(
  root : String,
  s : Life,
  log : Array[Json],
  context : Json,
) -> Unit {
  guard context is Object(fields) &&
    context
    is {
      "thread": Object(thread),
      "board": Array(board),
      "active": String(active),
      ..
    } &&
    !(s.reason is ("browse" | "read" | "scout")) else {
    return
  }
  let proof = root + "/studies/market/" + s.day + ".json.sha"
  guard @fs.exists(proof) else { return }
  let anchor = if thread.get("result") is Some({ "id": String(id), .. }) {
    id
  } else {
    active
  }
  let line = field_line(log, anchor)
  let last = recent_scores(root, log, s.day, owner=s.name)
    .get(0)
    .unwrap_or(Json::null())
  fields["market"] = {
    "as_of": s.day,
    "raw_sha256": @fs.read_file(proof).text(),
    "sessions": 85,
    "adjusted": false,
    "orders_enabled": false,
    "line": line,
    "last": last,
  }
  let expanded = board.copy()
  if line is { "origin": origin, .. } {
    for source in [origin, last, thread.get("result").unwrap_or(Json::null())] {
      if source
        is { "id": String(id), "by": by, "topic": topic, "status": status, .. } &&
        !expanded.any(r => r is { "id": String(k), .. } && k == id) {
        expanded.push({ "id": id, "by": by, "topic": topic, "status": status })
      }
    }
  }
  fields["board"] = Json::array(expanded)
}
