///|
/// Both modes share the research Book. Only the public question and the
/// requested definition leave the resident. Private notes stay local.
let open_authoring : String =
  #|你还可以在同一本研究 Book 中自己扩展知识或工具。可以接续 board 中任何问题，引用其 parent，不要求配额。试验、提问、退出仍然可选。先检查已有工具与线索；无进展可以 pass。公开问题和观察可以提出，不要公开个人笔记。
  #|action=wiki：自行起草知识缺口、检索方法并通过 MoonDesk Wiki 请求 MoonFind 检索。沿用 topic,why,need,refute,parent，另写 query，限80字以内的公开搜索词，仅中英文、数字、空格、连字符。只搜公开概念或论文，禁止账户、私人内容、文件名、密钥。可用英文论文题词。返回标题仅供追踪，未经核验绝不能当作数据。检索不到请换思路。
  #|action=code：自行设计可复用的金融诊断工具，通过 MoonDesk Code 提交给 MoonFish。沿用 topic,why,need,refute,parent 和 test 的 history,h,cross,program，另写 split 取 top（score前20%）或 positive（score大于0）。仅测量，不填 schedule、pair。返回逐日两组的数量、score均值、次开或到期日线缺失数。用它检查变量分布、覆盖或选择偏差；日线缺失不能直接推断停牌。其他人可用 action=test，parent 指向状态 tool 的 id，另写 reuse=true 和 schedule 复用整个公式，允许增配 pair。只有列明的日线可用。不可执行任意代码。不要把工具、检索命中或同一结果当作新发现。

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
      leads.push({
        "title": title,
        "published": stamp,
        "source": source,
        "url": url,
      })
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
  let data = desk_watch(root, day, q)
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
  guard plan
    is {
      "topic": String(topic),
      "history": w,
      "h": h,
      "program": program,
      "cross": cross,
      "split": split,
      ..
    } else {
    fail("Missing diagnostic")
  }
  let spec : Json = {
    "operation": "diagnostic",
    "program": program,
    "h": h,
    "history": w,
    "cross": cross,
    "split": split,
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
  guard report is { "audit": summary, "records": Array(rows), .. } &&
    !rows.is_empty() else {
    fail("No diagnostic")
  }
  persist(dir + "/diagnostic.json", report.stringify())
  {
    "mode": "code",
    "draft": path,
    "digest": digest,
    "result": sha(report.stringify()),
    "audit": summary,
    "units": "两列分别为选中组和其余组，按股票日期计数。缺失为两个开盘端点至少一个无日线，非停牌证明。",
  }
}

///|
fn extension_signature(plan : Json) -> String raise {
  if plan is { "action": "wiki", "query": String(q), .. } && public_query(q) {
    return sha("watch:" + q.to_lower())
  }
  guard plan is { "action": "code", "split": String(split), .. } else {
    fail("Unsupported extension")
  }
  sha("tool:" + split + ":" + open_signature(plan))
}

///|
fn research_budget(setting : String?) -> Int32 raise {
  guard setting is Some(raw) else { return 24 }
  let n = @string.parse_int(raw)
  guard n > 0 else { fail("MOONTOWN_RESEARCH_ROUNDS must be positive") }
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
  for i in 0..<3 {
    let who = study_voice(i)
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
      start < day &&
      public_query(query) else {
      continue
    }
    let dir = root + "/commons/" + f
    let file = dir + "/watch-" + day + ".json"
    if !@fs.exists(file) {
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
