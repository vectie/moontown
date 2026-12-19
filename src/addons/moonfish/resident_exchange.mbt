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
  if card
    is {
      "status": "replayed",
      "measurement": {
        "early": early,
        "late": late,
        "h": h,
        "units": units,
        ..
      },
      ..
    } {
    summary["history"] = {
      "early": early,
      "late": late,
      "h": h,
      "units": units,
    }
  }
  if card is { "status": "idea", "measurement": Object(data), .. } {
    let hypothesis = data.copy()
    if data.get("source") is Some(Object(source)) {
      let citation = source.copy()
      citation.remove("abstract")
      hypothesis["source"] = Json::object(citation)
    }
    summary["measurement"] = Json::object(hypothesis)
  }
  if card is { "measurement": { "audit": audit, "result": key, .. }, .. } {
    summary["observed"] = { "audit": audit, "result": key }
    if card
      is {
        "status": "report"
        | "tool"
        | "reused",
        "measurement": { "version": String(v), .. },
        ..
      } {
      summary["measurement"] = { "version": v }
    }
  }
  if card
    is {
      "status": "leads",
      "measurement": { "leads_only": Array(leads), .. },
      ..
    } {
    let titles : Array[Json] = []
    for lead in leads {
      if lead is { "title": title, "url": url, .. } {
        titles.push({ "title": title, "url": url })
      }
    }
    summary["sources"] = Json::array(titles)
  }
  Json::object(summary)
}

///|
fn exchange_board(log : Array[Json]) -> Array[Json] {
  let board : Array[Json] = []
  let authors : Set[String] = Set([])
  for j in 0..<log.length() {
    let row = log[log.length() - 1 - j]
    guard row
      is {
        "public": { "by": String(by), "status": String(status), .. } as card,
        ..
      } else {
      continue
    }
    if !research_residents.contains(by) || authors.contains(by) {
      continue
    }
    let relevant = status
      is ("idea" | "ask" | "report" | "tool" | "replayed" | "reused" | "leads") ||
      (status == "drop" && card is { "refute": String(_), .. })
    if !relevant || open_retired(log, row) {
      continue
    }
    authors.insert(by)
    board.push(exchange_card(card))
    if authors.length() == research_residents.length() {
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

///|
/// Each reader sees one recent public contribution per other author.
/// Rotate presentation order without ranking authors or assigning subjects.
fn peer_board(s : Life, log : Array[Json]) -> Array[Json] {
  let peers = exchange_board(log).filter(card => {
    !(card is { "by": String(by), .. } && by == s.name)
  })
  if peers.is_empty() {
    return peers
  }
  let offset = (s.serial + research_residents.search(s.name).unwrap_or(0)) %
    peers.length()
  [..peers[offset:].to_owned(), ..peers[:offset].to_owned()]
}

///|
let scout_contract : String =
  #|这是独立的取证机会。board 是其他研究者最近公开的工作，observed 为历史回算，drop 也可能暴露出重要反例。任选一个能改变你判断的证据缺口，从中找出与自己思路不同的解释，或完全独立提出新问题。通过 MoonFind 主动查找能检验它的方法、公开资料或论文，避免用同一份历史数据反复改参数。有价值才检索，也可 pass。
  #|如果同伴的研究确实改变了你的问题或检验方法，parent 引用原条目的完整 id，另写 change 描述具体变化，以及什么证据能区分新旧解释。不要求互引。只将通用公开词传给搜索引擎。wake.source_minutes 可单独选择下次找外部证据的间隔，默认 240 分钟，0 暂停这个机会。想读命中材料请订阅 result。

///|
fn scout_context(
  s : Life,
  log : Array[Json],
  notice : Json,
  today : String,
) -> Json {
  let recent = reading_context(s, log, notice, today)
  guard recent is Object(fields) else { return recent }
  fields["board"] = Json::array(peer_board(s, log))
  recent
}
