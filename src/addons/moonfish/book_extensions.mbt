///|
/// Both modes share the research Book. Only the public question and the
/// requested definition leave the resident. Private notes stay local.
let open_authoring : String =
  #|你还可以在同一本研究 Book 中自己扩展知识或工具。可以接续 board 中任何问题，引用其 parent，不要求配额。试验、提问、退出仍然可选。先检查已有工具与线索；无进展可以 pass。公开问题和观察可以提出，不要公开个人笔记。
  #|action=wiki：自行起草知识缺口、检索方法并通过 MoonDesk Wiki 请求 MoonFind 检索。沿用 topic,why,need,refute,parent，另写 query，限80字以内的公开搜索词，仅中英文、数字、空格、连字符。只搜公开概念或论文，禁止账户、私人内容、文件名、密钥。可用英文论文题词。返回标题仅供追踪，未经核验绝不能当作数据。检索不到请换思路。
  #|action=code：设计可复用的 MoonBit 研究工具，通过 MoonDesk Code 提交给 MoonFish。沿用 topic,why,need,refute,parent,history,h，另写 split 取 top（分数前20%）或 positive（分数大于0）。写 implementation 算法规格和 examples，不写 program,cross,schedule,pair。可实现自定义算法、循环、排序、状态转换、辅助函数。可针对原有工具无法解决的问题写新方法。
  #|返回逐日两组的数量、分数均值、次开或到期日线缺失数。日线缺失不能推断停牌。自己或其他人可用 action=test，parent 指向状态 tool 的 id，另写 reuse=true 和 schedule 复用已有的 MoonBit 或公式工具，允许增配 pair。不要把工具、检索命中或同一结果当作新发现。

///|
let moonbit_contract : String =
  #|moonbit 是完整源码字符串，无代码围栏。入口 pub fn score(b : Array[Array[Double]]) -> Double? { ... }，b 是单股连续 history 日从旧到新，每行按 [开,高,低,收,量,额] 顺序，列编号0到5，最后一行是信号日。返回 Some(数值) 或 None 排除该股票。纯 MoonBit，无导入、字符串、IO、外部调用、属性和 unsafe。可用 let mut x = 0.0 和 for i in 1..<b.length() { ... }。整数转 Double 用 i.to_double()。examples 是自行事先算好的两项期望值数组，排除写 null。两例均为 history 行，第 i 行（从0开始）为 [p,p,p,p,100.0,p*100.0]，第一例 p 恒等于10.0，第二例 p=10.0+i。两例先通过才会跑行情。

///|
let report_contract : String =
  #|若单股逐日打分无法解决问题，可改写跨股票或跨日的纯历史分析。action=code, split=report，沿用 topic,why,need,refute,parent，另给 moonbit,metrics,examples，不填 history,h,program,cross。入口 pub fn report(x : Array[Array[Array[Double]]]) -> Array[Double]。x[匿名股票序号][交易日序号][列号]，全窗每只股票固定85个日期位置，从0到84由旧到新，缺日为 []，非空时列顺序同 score。重建旧工具时要沿用完整 history 窗口过滤，原诊断的信号日 t 从55到83-h（含）。metrics 为1到128个唯一短名称，数值分项返回，不要把多个计数编码成一个数，结果数组按对应顺序返回有限数值。examples 是两个期望结果数组，各用一只股票85天，分别为上述恒价和递增样例。此工具返回汇总，只能做历史核对，不能当预测因子或用 test 复用。无须重复追问已有字段可以计算的问题。

///|
fn public_query(q : String) -> Bool {
  q.length() is (2..<=80) &&
  q == q.trim().to_owned() &&
  q
  .iter()
  .all(c => {
    match c {
      'a'..<='z' | 'A'..<='Z' | '0'..<='9' | '一'..<='鿿' | ' ' | '-' => true
      _ => false
    }
  })
}

///|
async fn desk_draft(
  dir : String,
  mode : String,
  origin : String,
  topic : String,
  settings : Json,
  markdown : String,
) -> Json {
  let wiki = configured("MOONTOWN_RESEARCH_WIKI")
  guard wiki.has_suffix("/wiki") else { fail("Select a research Book") }
  let book = wiki[:wiki.length() - 5].to_owned()
  guard read_daily(book + "/book.json") is { "id": String(name), .. } else {
    fail("Missing Book")
  }
  let product = if mode == "wiki" { "moonfind" } else { "moonfish" }
  let proposal : Json = {
    "contract": "moondesk.book-extension.v1",
    "mode": mode,
    "product": product,
    "book": name,
    "origin": origin,
    "title": topic,
    "draft": settings,
    "markdown": markdown,
  }
  if mode == "code" && proposal is Object(fields) {
    fields["delivery"] = "registry"
  }
  let input = dir + "/desk-" + sha(proposal.stringify()) + ".json"
  persist(input, proposal.stringify())
  let bin = configured("MOONTOWN_MOONDESK_BIN")
  guard bin.has_prefix("/") else { fail("Missing MoonDesk executable") }
  let receipt = @integration.run_json(bin, ["book", "propose", book, input])
  guard receipt
    is {
      "contract": "moondesk.book-extension-receipt.v1",
      "book": String(b),
      "origin": String(o),
      "mode": String(m),
      "product": String(p),
      "draft": definition,
      "status": "draft",
      "digest": String(hash),
      "adopted": false,
      ..
    } &&
    hash == sha(proposal.stringify()) &&
    definition == settings &&
    b == name &&
    o == origin &&
    m == mode &&
    p == product else {
    fail("Unbound Book proposal")
  }
  if mode == "code" &&
    !(receipt
    is { "delivery": "registry", "path": "inbox/moonfish-tools.json", .. }) {
    fail("Expected a MoonFish registry handoff")
  }
  persist(input + ".receipt", receipt.stringify())
  receipt
}

///|
fn wiki_leads(snapshot : Json, query : String) -> Array[Json] raise {
  guard snapshot
    is {
      "schema": "moonfind.watch.v1",
      "query": String(q),
      "records": Array(rows),
      ..
    } &&
    q == query else {
    fail("Wrong watch snapshot")
  }
  let leads : Array[Json] = []
  for item in rows {
    if item
      is {
        "title": String(title),
        "published": String(stamp),
        "url": String(url),
        "source": String(source),
        ..
      } &&
      url.has_prefix("https://") &&
      !title.trim().is_empty() {
      let lead : Json = {
        "title": title,
        "published": stamp,
        "source": source,
        "url": url,
      }
      // MoonFind stores arXiv abstracts in the screened snapshot. Other
      // providers may expose only a title or a bibliographic entry.
      if source == "arxiv" &&
        url.has_prefix("https://arxiv.org/abs/") &&
        item
        is {
          "access": "free-paper",
          "summary": String(summary),
          "revision": revision,
          ..
        } &&
        !summary.is_blank() &&
        lead is Object(fields) {
        fields["abstract"] = Json::string(summary)
        fields["revision"] = revision
      }
      leads.push(lead)
    }
    if leads.length() >= 5 {
      break
    }
  }
  leads
}

///|
async fn wiki_trial(
  root : String,
  dir : String,
  day : String,
  id : String,
  plan : Json,
) -> (String, Json) {
  guard plan
    is {
      "query": String(query),
      "topic": String(topic),
      "need": String(need),
      "refute": String(stop),
      ..
    } &&
    public_query(query) else {
    fail("Expected public search terms")
  }
  let spec : Json = { "operation": "book-watch", "query": query }
  let text = [day, need, stop, "检索词 · " + query].join("\n\n")
  let request = desk_draft(dir, "wiki", id, topic, spec, text)
  guard request
    is { "draft": { "query": String(q), .. }, "path": request_path, .. } else {
    fail("Invalid watch")
  }
  let data = desk_watch(root, day, q) catch {
    e => {
      guard e.to_string().contains("No provider answered") else { raise e }
      return (
        "unavailable",
        {
          "mode": "wiki",
          "draft": request_path,
          "query": q,
          "selection": "book-terms.v1",
          "searched": day,
          "leads_only": [],
        },
      )
    }
  }
  let leads = wiki_leads(data, q)
  guard data
    is {
      "failed": failed,
      "checked": checked,
      "selection": "book-terms.v1",
      "omitted": omitted,
      ..
    } else {
    fail("Missing source metadata")
  }
  let draft : Json = {
    "operation": "watch-results",
    "query": q,
    "checked": checked,
    "sha256": sha(data.stringify()),
    "leads": leads,
    "failed": failed,
  }
  let lines = [text, "待核验线索"]
  for lead in leads {
    if lead
      is { "title": String(t), "url": String(u), "published": String(d), .. } {
      lines.push(
        "    " +
        d +
        " " +
        t.replace_all(old="\n", new=" ") +
        "\n    " +
        u.replace_all(old="\n", new=" "),
      )
    }
  }
  if leads.is_empty() {
    lines.push("未找到匹配线索")
  }
  lines.push(
    "已排除不匹配或重复的条目 " + omitted.stringify() + " 条。",
  )
  let note = desk_draft(dir, "wiki", id, topic, draft, lines.join("\n\n"))
  guard note is { "path": path, .. } else { fail("No Wiki source note") }
  (
    if leads.is_empty() {
      "empty"
    } else {
      "leads"
    },
    {
      "mode": "wiki",
      "draft": request_path,
      "searched": day,
      "checked": checked,
      "note": path,
      "query": q,
      "selection": "book-terms.v1",
      "omitted": omitted,
      "failed": failed,
      "leads_only": leads,
    },
  )
}

///|
async fn desk_watch(root : String, day : String, q : String) -> Json {
  let base = root + "/commons/sources"
  daily_dir(base)
  let raw = base + "/" + day + "-" + sha(q) + ".json"
  let cache = raw + ".selected"
  if !@fs.exists(cache) {
    let mode = if @fs.exists(raw) { "book-snapshot" } else { "book-watch" }
    let snapshot = @integration.run_json(configured("MOONTOWN_MOONFIND_BIN"), [
      mode,
      base + "/watch",
      q,
    ])
    guard snapshot is { "selection": "book-terms.v1", "checked": checked, .. } &&
      (
        !@fs.exists(raw) ||
        (read_daily(raw) is { "checked": old, .. } && checked == old)
      ) else {
      fail("Incompatible watch revision")
    }
    ignore(wiki_leads(snapshot, q))
    persist(cache, snapshot.stringify())
  }
  read_daily(cache)
}

///|
async fn code_trial(
  dir : String,
  id : String,
  plan : Json,
  tape : Json,
) -> Json {
  guard plan is { "topic": String(topic), "split": split, .. } else {
    fail("Missing diagnostic")
  }
  let spec : Json = match plan {
    {
      "split": "report",
      "moonbit": String(src),
      "examples": examples,
      "metrics": metrics,
      ..
    } =>
      {
        "operation": "diagnostic",
        "entry": "report",
        "moonbit": src,
        "examples": examples,
        "metrics": metrics,
        "split": split,
      }
    { "moonbit": String(src), "examples": examples, "history": w, "h": h, .. } =>
      {
        "operation": "diagnostic",
        "moonbit": src,
        "examples": examples,
        "h": h,
        "history": w,
        "split": split,
      }
    { "program": program, "cross": cross, "history": w, "h": h, .. } =>
      {
        "operation": "diagnostic",
        "program": program,
        "h": h,
        "history": w,
        "cross": cross,
        "split": split,
      }
    _ => fail("Missing Code source")
  }
  let request = desk_draft(dir, "code", id, topic, spec, "")
  guard request is { "draft": tool, "path": path, "digest": digest, .. } else {
    fail("No Code source")
  }
  let report = open_compute(dir, {
    "contract": "moonfish.factor.v1",
    "diagnostic": tool,
    "tape": tape,
  })
  if report is { "rejected": String(reason), .. } {
    return { "mode": "code", "draft": path, "rejected": reason }
  }
  guard report is { "audit": summary, "records": Array(rows), .. } &&
    !rows.is_empty() else {
    fail("No diagnostic")
  }
  persist(dir + "/diagnostic.json", report.stringify())
  let record = desk_draft(
    dir,
    "code",
    id,
    topic,
    { "operation": "diagnostic-result", "tool": digest, "output": report },
    "",
  )
  persist(dir + "/readback.json", record.stringify())
  let summary_record : Json = {
    "mode": "code",
    "version": sha(tool.stringify()),
    "draft": path,
    "digest": digest,
    "result": sha(report.stringify()),
    "audit": summary,
    "units": if split is "report" {
      "匿名历史汇总，不可作为信号。"
    } else {
      "两列分别为选中组和其余组，按股票日期计数。缺失为两个开盘端点至少一个无日线，非停牌证明。"
    },
  }
  if tool is { "moonbit": String(source), .. } &&
    summary_record is Object(fields) {
    fields["source"] = Json::string("sources/" + sha(source) + ".mbt")
    fields["language"] = "moonbit"
  }
  summary_record
}

///|
fn extension_signature(plan : Json) -> String raise {
  if plan is { "action": "wiki", "query": String(q), .. } && public_query(q) {
    return sha("watch:" + q.to_lower())
  }
  guard plan is { "action": "code", "split": String(split), .. } else {
    fail("Unsupported extension")
  }
  if split == "report" && plan is { "moonbit": String(src), .. } {
    return sha("report-v1:" + src)
  }
  sha("tool:" + split + ":" + open_signature(plan))
}

///|
fn research_budget(setting : String?) -> Int32 raise {
  guard setting is Some(raw) else { return 720 }
  let n = @string.parse_int(raw)
  guard n > 0 else { fail("MOONTOWN_RESEARCH_BUDGET must be positive") }
  n
}

///|
/// Revisit the author's own unmet needs after consecutive questions.
/// Never assign a product, subject or experiment to a resident.
fn open_backlog(log : Array[Json], by : String) -> Array[Json] {
  let own = log.filter(r => r is { "by": String(b), .. } && b == by)
  if own.length() < 2 ||
    !(own[own.length() - 1] is { "public": { "status": "ask", .. }, .. }) ||
    !(own[own.length() - 2]
    is { "public": { "status": "ask" | "tool", .. }, .. }) {
    return []
  }
  let needs : Array[Json] = []
  for item in own {
    if item
      is {
        "public": {
          "status": "ask",
          "id": String(id),
          "topic": topic,
          "need": need,
          ..
        },
        ..
      } &&
      !log.any(r => {
        r
        is {
          "public": {
            "parent": String(p),
            "status": "drop"
            | "leads"
            | "tool"
            | "replayed",
            ..
          },
          ..
        } &&
        p == id
      }) {
      needs.push({ "id": id, "topic": topic, "need": need })
    }
  }
  if needs.length() <= 6 {
    return needs
  }
  [needs[0], needs[1], ..needs[needs.length() - 4:].to_owned()]
}

///|
/// Carry the most recent watch per author into the next close. A stop
/// retires the slot until the author publishes a different watch.
fn desk_watches(log : Array[Json]) -> Array[Json] {
  let selected : Array[Json] = []
  for who in research_residents {
    if log
      .filter(r => {
        r
        is {
          "by": String(b),
          "public": { "status": "leads" | "empty", .. },
          ..
        } &&
        b == who
      })
      .last()
      is Some(watch) &&
      !open_retired(log, watch) {
      selected.push(watch)
    }
  }
  selected
}

///|
async fn desk_refresh(
  root : String,
  day : String,
  log : Array[Json],
  cached_only~ : Bool = false,
) -> Array[Json] {
  let updates : Array[Json] = []
  for item in desk_watches(log) {
    guard item
      is {
        "folder": String(f),
        "day": String(start),
        "public": {
          "id": String(id),
          "measurement": { "query": String(query), .. },
          ..
        },
        ..
      } &&
      wiki_date(item, start) < day &&
      public_query(query) else {
      continue
    }
    let dir = root + "/commons/" + f
    let file = dir + "/watch-" + day + ".json"
    if !@fs.exists(file) {
      if cached_only {
        continue
      }
      let entry : Json = try {
        let snapshot = desk_watch(root, day, query)
        guard snapshot
          is {
            "added": Array(added),
            "changed": Array(changed),
            "failed": failed,
            ..
          } else {
          fail("Missing revision")
        }
        let changes = [..added, ..changed]
        let hits = if snapshot is Object(fields) &&
          snapshot is { "records": Array(rows), .. } {
          let copy = fields.copy()
          copy["records"] = Json::array(
            rows.filter(r => r is { "key": key, .. } && changes.contains(key)),
          )
          wiki_leads(Json::object(copy), query)
        } else {
          []
        }
        let update : Json = {
          "parent": id,
          "query": query,
          "day": day,
          "leads_only": hits,
          "failed": failed,
          "digest": sha(snapshot.stringify()),
        }
        if !hits.is_empty() {
          let lines = [day + " · " + query]
          for lead in hits {
            lines.push("    " + lead.stringify())
          }
          ignore(
            desk_draft(
              dir,
              "wiki",
              id,
              "检索更新 · " + query,
              update,
              lines.join("\n\n"),
            ),
          )
        }
        update
      } catch {
        _ =>
          ({ "parent": id, "day": day, "status": "watch_unavailable" } : Json)
      }
      persist(file, entry.stringify())
    }
    updates.push(read_daily(file))
  }
  updates
}

///|
/// Preserve old author pages and events verbatim. Never feed unfiltered
/// provider pages back into a new prompt. Recheck only the dated snapshot.
async fn desk_reviewed(
  root : String,
  entry : Json,
  refresh~ : Bool = false,
) -> Json {
  guard entry
    is {
      "folder": String(folder),
      "day": String(day),
      "public": Object(card),
      ..
    } &&
    entry
    is {
      "public": { "id": String(id), "measurement": { "mode": "wiki", .. }, .. },
      ..
    } &&
    !(entry
    is {
      "public": { "measurement": { "selection": "book-terms.v1", .. }, .. },
      ..
    }) else {
    guard entry is { "public": msg, .. } else { fail("Missing event") }
    return msg
  }
  let dir = root + "/commons/" + folder
  let file = dir + "/selection.json"
  if !@fs.exists(file) && refresh {
    guard read_daily(dir + "/evidence.json") is { "plan": plan, .. } else {
      fail("Missing search")
    }
    let (state, report) = wiki_trial(root, dir, day, id, plan)
    let selected = card.copy()
    selected["status"] = Json::string(state)
    selected["measurement"] = report
    persist(file, Json::object(selected).stringify())
  }
  if @fs.exists(file) {
    return read_daily(file)
  }
  let hidden = card.copy()
  hidden["measurement"] = Json::null()
  hidden["status"] = Json::string("unfiltered")
  Json::object(hidden)
}

///|
/// Identical questions from different residents need only one MoonFind
/// request. Reuse the screened public snapshot, never a peer's Book paths.
/// The author who has already seen this query still gets duplicate suppression.
fn shared_reading(
  log : Array[Json],
  by : String,
  day : String,
  signature : String,
) -> Json? {
  let mut shared = None
  for entry in log {
    guard entry
      is {
        "fingerprint": String(fp),
        "public": {
          "id": id,
          "by": String(owner),
          "status": "leads",
          "measurement": {
            "selection": "book-terms.v1",
            "searched": String(date),
            "query": query,
            "leads_only": [_, ..] as leads,
            "checked": checked,
            ..
          },
          ..
        },
        ..
      } &&
      fp == signature &&
      date == day else {
      continue
    }
    if owner == by {
      return None
    }
    if shared is None {
      shared = Some(
        (
          {
            "mode": "wiki",
            "selection": "book-terms.v1",
            "searched": day,
            "query": query,
            "checked": checked,
            "leads_only": leads,
            "reused_from": id,
          } : Json),
      )
    }
  }
  shared
}
