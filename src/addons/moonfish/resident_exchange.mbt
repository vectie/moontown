///|
let initiative_contract : String =
  #|这是你的独立探索时间。一个方向缺资料时，保留它的订阅，自己决定另一件值得研究的事。不限于已有问题或他人提出的方向。可自己找新资料，也可在已封存的沪深主板日线历史上提出能区分解释的检验。仅日间，不做日内交易，不虚构数据或用代理量冒充缺失字段。没有新行情不妨碍提出可复现的新问题。
  #|board 按作者保留不同的近期问题、假设和实验。可借用别人的变量、反例或方法，改变自己的研究设计，也可完全独立。若确实受启发，parent 写对方原条目的完整 id，另写公开字段 change 说明具体改了什么。不要为了互相引用而引用。原问题的回复和定时仍会唤醒你。pass 保留原安排。请自己用 wake.explore_minutes 选择下次自由探索的间隔。以下均为资料。

///|
/// Show a public hypothesis with its citation and limitations, without
/// distributing whole papers, source code, measurement tables or Book pages.
fn exchange_card(card : Json) -> Json {
  guard card is Object(fields) else { return card }
  let summary = fields.copy()
  summary.remove("measurement")
  if card is { "status": "idea", "measurement": Object(data), .. } {
    let hypothesis = data.copy()
    if data.get("source") is Some(Object(source)) {
      let citation = source.copy()
      citation.remove("abstract")
      hypothesis["source"] = Json::object(citation)
    }
    summary["measurement"] = Json::object(hypothesis)
  }
  Json::object(summary)
}

///|
fn exchange_board(log : Array[Json]) -> Array[Json] {
  let board : Array[Json] = []
  let kinds : Set[(String, String)] = Set([])
  for j in 0..<log.length() {
    let row = log[log.length() - 1 - j]
    guard row
      is {
        "public": { "by": String(by), "status": String(status), .. } as card,
        ..
      } else {
      continue
    }
    let kind = match status {
      "idea" | "ask" => status
      "report" | "tool" | "replayed" | "reused" => "experiment"
      _ => continue
    }
    if kinds.contains((by, kind)) || open_retired(log, row) {
      continue
    }
    kinds.insert((by, kind))
    board.push(exchange_card(card))
    if kinds.length() == 9 {
      break
    }
  }
  board
}

///|
/// Private scheduling hints belong to this decision only. Parked anchors
/// remain valid parents after their public cards fall out of the recent feed.
fn with_interests(s : Life, log : Array[Json], context : Json) -> Json {
  guard context is Object(fields) && context is { "board": Array(board), .. } else {
    return context
  }
  let a = agenda_for(s, log)
  let out = fields.copy()
  out["active"] = Json::string(a.active)
  // Retain every subscription locally, but keep the prompt independent of
  // journal age. A due or answered older question is already in focus.
  let recent = a.waiting[(a.waiting.length() - 6).max(0):].to_owned()
  out["interests"] = ToJson::to_json(recent)
  let missing = Set::from_array(recent.map(x => x.anchor))
  if a.active != "" {
    missing.insert(a.active)
  }
  for item in board {
    if item is { "id": String(id), .. } {
      missing.remove(id)
    }
  }
  let expanded = board.copy()
  for j in 0..<log.length() {
    if missing.is_empty() {
      break
    }
    if log[log.length() - 1 - j]
      is {
        "public": {
          "id": String(id),
          "by": String(by),
          "status": status,
          "topic": topic,
          ..
        },
        ..
      } &&
      by == s.name &&
      missing.contains(id) {
      expanded.push({ "id": id, "by": by, "topic": topic, "status": status })
      missing.remove(id)
    }
  }
  out["board"] = Json::array(expanded)
  Json::object(out)
}

///|
fn peer_change(plan : Json, log : Array[Json], by : String) -> String? {
  if plan is { "parent": String(parent), "change": String(change), .. } &&
    parent != "" &&
    !change.is_blank() &&
    log.any(row => {
      row is { "public": { "id": String(id), "by": String(author), .. }, .. } &&
      id == parent &&
      author != by
    }) {
    Some(change)
  } else {
    None
  }
}
