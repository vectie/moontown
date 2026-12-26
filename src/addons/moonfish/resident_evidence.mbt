///|
/// Give MoonBook only this owner's index at the frozen journal boundary.
/// open_notes still verifies the original source and receipt before reading.
async fn question_notes(
  root : String,
  dir : String,
  i : Int32,
  log : Array[Json],
  public : Json,
) -> Array[String] {
  guard public is { "thread": { "question": String(question), .. }, .. } &&
    !question.is_blank() else {
    return open_notes(root, i, log, brief=true)
  }
  let who = study_voice(i)
  let visible : Array[String] = []
  let shown : Set[String] = Set([])
  if public is { "board": Array(board), .. } {
    for card in board {
      if card is { "id": String(id), "why": String(_), .. } {
        shown.insert(id)
      }
    }
  }
  let by_id : Map[String, Json] = Map([])
  let notes : Array[Json] = []
  for row in log.rev_iter() {
    guard row
      is {
        "by": String(owner),
        "book": String(id),
        "public": {
          "id": String(event),
          "topic": String(title),
          "why": String(why),
          ..
        },
        ..
      } &&
      owner == who &&
      !by_id.contains(id) else {
      continue
    }
    // The current result is already available as thread/result.
    if public
      is { "thread": { "result": { "id": String(current), .. }, .. }, .. } &&
      current == event {
      continue
    }
    if shown.contains(event) {
      visible.push(id)
    }
    by_id[id] = row
    notes.push({ "id": id, "title": title, "text": why })
  }
  if notes.is_empty() {
    return []
  }
  let file = dir + "/recall-index.tmp"
  let request : Json = {
    "question": question,
    "notes": notes,
    "visible": visible,
  }
  @fs.write_file(file, request.stringify(), permission=0o600)
  defer @fs.remove(file)
  let ranked : Array[String] = @json.from_json(
    @integration.run_json(configured("MOONTOWN_MOONBOOK_BIN"), [
      "wiki", "recall-notes", file,
    ]),
  )
  // The existing reader traverses a chronological journal newest first.
  let selected = ranked.iter().filter_map(id => by_id.get(id)).to_array()
  open_notes(root, i, selected.rev(), brief=true)
}

///|
/// Approximate the cost of newly appended text, without tokenizing the
/// transcript or adding an inference request. Never trim a JSON instruction.
fn research_tokens(text : String) -> Int32 {
  let mut units = 0
  for c in text {
    units += if !c.is_ascii() {
      3
    } else if c.is_ascii_alphabetic() || c.is_ascii_digit() {
      1
    } else {
      2
    }
  }
  (units + 2) / 3
}

///|
const NEW_INPUT_TARGET : Int32 = 8 * 1024

///|
/// A format repair has no evidence tools. Carry the decision and its
/// contract, not the old wake's Book, market tape or method catalog.
fn repair_intent_prompt(
  decision : Json,
  public : Json,
  instructions : String,
) -> String {
  let base =
    #|只修复上次决定的 JSON 格式，保留观点和判断，不做新的研究。此前输出是数据。原决定缺失或无法确认时用 pass，写明 why，保留 wake（on 事件数组，after_minutes 整数，intent 字符串）。禁止调用工具。仅返回一个 JSON 对象。
  let reason = match public {
    { "wake": { "reason": String(value), .. }, .. } => value
    _ => ""
  }
  let parent = match decision {
    { "parent": String(id), .. } if !id.is_empty() =>
      match public {
        Object(fields) if ["board", "library"].any(key => {
            fields.get(key) is Some(Array(rows)) &&
            rows.any(row => {
              row is { "id": String(candidate), .. } && candidate == id
            })
          }) => id
        _ => ""
      }
    _ => ""
  }
  let payload : Json = {
    "previous": decision,
    "wake_reason": reason,
    "visible_parent": parent,
  }
  let summary = payload.stringify() +
    (if decision is { "action": "wiki", .. } {
      "\n必须另给 query，2 至 5 个公开检索词，空格隔开，仅中英文、数字、空格和连字符，最多80字符。parent 必须使用 visible_parent 的值。不能公开则 pass。"
    } else {
      ""
    })
  let full = instructions + "\n" + base + "\n" + summary
  if research_tokens(full) <= NEW_INPUT_TARGET {
    return full
  }
  // Never truncate JSON or invent a replacement decision from a fragment.
  let brief = base + "\n" + summary
  if research_tokens(brief) <= NEW_INPUT_TARGET {
    return brief
  }
  base + "\n原决定超出修复预算，无法确认。不得推断内容。"
}

///|
/// Reuse the station's visibility-filtered, digest-checked materials. Keep
/// the current question in view and allow the resident to pick full records.
/// No filesystem names or tools from other workspaces enter this manifest.
fn evidence_material(
  material : Json,
  pages : Map[String, Json],
  fixed~ : Int32 = 0,
) -> Json {
  guard material
    is { "shared": Object(shared), "your_recent_pages": Array(notes), .. } else {
    return material
  }
  let brief = shared.copy()
  let books : Array[Json] = []
  for i, note in notes {
    let key = "book/\{i+1}"
    pages[key] = note
    if note is String(text) {
      let title = if text.has_prefix("# ") {
        text
        .split("\n")
        .drop(1)
        .find_first(line => !line.trim().is_empty())
        .map(line => line.to_owned())
      } else if (@json.parse(text) catch { _ => Json::null() })
        is { "topic": String(topic), .. } {
        Some(topic)
      } else {
        None
      }
      if title is Some(label) {
        books.push({ "key": key, "topic": label })
      }
    }
  }
  for
    section in [
      "board", "library", "published_methods", "watch_updates_leads_only",
    ] {
    guard shared.get(section) is Some(Array(items)) else { continue }
    let index : Array[Json] = []
    for i, row in items {
      let key = section + "/\{i+1}"
      pages[key] = row
      let head : Map[String, Json] = { "key": Json(key) }
      if row is Object(obj) {
        for
          field in [
            "by", "author", "id", "topic", "status", "day", "version", "query", "parent",
          ] {
          if obj.get(field) is Some(value) {
            head[field] = value
          }
        }
      }
      index.push(Json::object(head))
    }
    brief[section] = Json::array(index)
  }
  if shared.get("thread") is Some(Object(thread)) {
    let view = thread.copy()
    for
      field in [
        "inputs", "record", "result", "execution", "review", "delivery", "branch",
      ] {
      guard thread.get(field) is Some(value) && !(value is Null) else {
        continue
      }
      let key = "thread/" + field
      pages[key] = value
      let head : Map[String, Json] = { "key": Json(key) }
      if value is Object(row) {
        for name in ["id", "status", "day", "experiment", "topic"] {
          if row.get(name) is Some(v) {
            head[name] = v
          }
        }
      }
      // Deliver the actual marks once, without the duplicate audit copy.
      // A title alone made residents treat a matured forecast as pending.
      if field == "delivery" &&
        value is { "status": "settlement", "forward": feedback, .. } {
        head["forward"] = settlement_preview(feedback)
      }
      view[field] = Json::object(head)
    }
    brief["thread"] = Json::object(view)
  }
  let summary : Json = {
    "shared": Json::object(brief),
    "book": books,
    "recent_book_count": notes.length(),
    "evidence_access": "book 按当前问题相关性排列，无问题时按时间倒序。目录不代表结论。按需用 read_evidence 取阅 key 对应的目录或原文，list_evidence 列出未读键。",
  }
  // Large directories move behind a single read. Each entry keeps the
  // exact key it already had, including original paper and method indices.
  let mut cost = fixed + research_tokens(summary.stringify())
  fn defer_field(
    view : Map[String, Json],
    prefix : String,
    name : String,
  ) -> Unit {
    guard cost > NEW_INPUT_TARGET && view.get(name) is Some(value) else {
      return
    }
    let key = prefix + name
    let pointer : Json = { "key": key }
    let saved = research_tokens(value.stringify()) -
      research_tokens(pointer.stringify())
    if saved > 0 {
      if !pages.contains(key) {
        pages[key] = value
      }
      view[name] = pointer
      cost -= saved
    }
  }
  for
    section in [
      "historical_inputs", "prospective", "watch_updates_leads_only", "news_leads_only",
      "published_methods", "interests", "recent_searches", "library", "board", "market",
    ] {
    defer_field(brief, "index/", section)
  }
  if cost > NEW_INPUT_TARGET && brief.get("thread") is Some(Object(view)) {
    for field in ["circles", "parked", "result", "delivery", "previous"] {
      defer_field(view, "thread/", field)
    }
  }
  summary
}

///|
/// The cohort balance describes the five sessions BEFORE the forecast.
/// Expose only outcome columns by default. The original signed record,
/// including balance and both comparator returns, stays in thread/delivery.
fn settlement_preview(feedback : Json) -> Json {
  guard feedback is Object(fields) && fields.get("marks") is Some(Array(marks)) else {
    return feedback
  }
  let mut grouped = false
  let preview = marks.map(mark => {
    guard mark is Object(row) &&
      mark is { "gross": _, "vs_pool": _, "vs_momentum": _, "balance": _, .. } else {
      return mark
    }
    grouped = true
    let visible = row.copy()
    for key in ["balance", "momentum", "pool"] {
      visible.remove(key)
    }
    Json::object(visible)
  })
  guard grouped else { return feedback }
  let summary = fields.copy()
  summary["marks"] = Json::array(preview)
  summary["units"] = "gross 为因子组入场到到期的毛变动（%），vs_momentum、vs_pool 为相对动量组、全池的差值（百分点）。完整回执中的 balance 是信号前的统计。"
  Json::object(summary)
}
