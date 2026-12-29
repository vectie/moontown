///|
fn opening_packet(person : Json, offset : Int32) -> Json raise {
  guard person
    is { "by": who, "probes": keys, "query": q, "daily": Array(days), .. } &&
    days.length() == 30 &&
    offset is (0 | 15) else {
    fail("Expected two non-overlapping blocks")
  }
  {
    "by": who,
    "probes": keys,
    "query": q,
    "daily": days[offset:offset + 15].to_owned(),
  }
}

///|
fn opening_job(packet : Json, spec : Json) -> Json raise {
  guard packet is { "by": who, "daily": Array(days), .. } &&
    days.last() is Some({ "target": end, .. }) else {
    fail("No end date")
  }
  {
    "contract": "moonfish.opening-code.v1",
    "tape": { "day": end },
    "by": who,
    "diagnostic": spec,
    "inputs": packet,
  }
}

///|
/// Compilation feedback goes only to the author. Never feed back an evaluation
/// outcome while repairing a syntax error, or silently swap in a default tool.
async fn opening_register(
  root : String,
  dir : String,
  packet : Json,
  initial : Json,
  parent : String,
) -> (Json, Json) {
  guard packet is { "by": String(who), "query": query, "probes": probes, .. } else {
    fail("Missing author")
  }
  let mut request = initial
  let attempts = Set([])
  for ;; {
    guard valid_event_code(request) &&
      request
      is {
        "idea": String(idea),
        "moonbit": String(src),
        "probes": keys,
        "reason": why,
        "refute": invalidates,
        ..
      } &&
      probes == keys &&
      !attempts.contains(src) else {
      fail("Invalid or repeated draft for " + who)
    }
    attempts.insert(src)
    let spec : Json = {
      "operation": "diagnostic",
      "split": "top",
      "entry": "opening",
      "schema": "event7x6.v1",
      "query": query,
      "probes": keys,
      "idea": idea,
      "reason": why,
      "refute": invalidates,
      "moonbit": src,
    }
    let version = sha(spec.stringify())
    let folder = dir + "/" + who + "/" + version
    daily_dir(folder)
    let id = "open-" + who + "-" + version
    guard desk_draft(folder, "code", id, idea, spec, "")
      is { "digest": String(key), .. } else {
      fail("No MoonDesk receipt")
    }
    let job = opening_job(packet, spec)
    let run = if incompatible_event_shape(src) {
      // A 7-column guard can compile and silently abstain on every input.
      (
        {
          "rejected": "每行恰有六列。你要求至少七列，会把全部合法输入过滤掉。去掉长度检查，不调用 .exp() 等未导入的方法。",
        } : Json)
    } else {
      opening_review(folder, "forecast", job)
    }
    if run is { "rejected": String(detail), .. } {
      let fix = "只修复编译或运行错误，保留经济含义和六个核对词。每行六列，尽量用基本四则运算，返回简洁函数。上一次代码 " +
        request.stringify() +
        "\nMoonFish 反馈 " +
        detail
      request = opening_author(folder + "/fix", who, fix, request)
      continue
    }
    guard run
      is {
        "contract": "moonfish.opening-forecast.v1",
        "day": end,
        "version": String(v),
        "inputs": String(h),
        ..
      } &&
      v == version &&
      h == sha(packet.stringify()) else {
      fail("Wrong executable")
    }
    let output = sha(run.stringify())
    persist(
      folder + "/input-proof.json",
      (
        {
          "tool": key,
          "job": sha(job.stringify()),
          "raw_sha256": h,
          "result": output,
        } : Json).stringify(),
    )
    let event : Json = {
      "day": end,
      "public": {
        "id": id,
        "by": who,
        "topic": idea,
        "parent": parent,
        "status": "tool",
        "measurement": { "digest": key, "result": output },
      },
    }
    persist(folder + "/event.json", event.stringify())
    let registration = library_command(root, "register", folder)
    guard registration is { "registered": true, "version": String(stored), .. } &&
      stored == version &&
      load_tool(root, version) == spec else {
      fail("Registry read-back mismatch")
    }
    persist(folder + "/registered.json", registration.stringify())
    return (
      (
        { "by": who, "version": version, "parent": parent, "request": request } :
        Json),
      run,
    )
  }
}

///|
async fn opening_block(
  root : String,
  dir : String,
  people : Array[Json],
  authors : Array[Json],
  revision~ : Bool,
) -> Array[Json] {
  let folder = if revision { "/updated" } else { "/original" }
  guard people.length() == authors.length() else { fail("Partial drafts") }
  let versions = []
  let ledger = []
  for i, person in people {
    guard authors[i] is { "by": String(who), "request": draft, .. } &&
      who == study_voice(i) else {
      fail("Different author")
    }
    let parent = if revision && authors[i] is { "parent": String(v), .. } {
      v
    } else {
      ""
    }
    guard revision == !parent.is_empty() else { fail("Missing lineage") }
    let packet = opening_packet(person, if revision { 15 } else { 0 })
    let (tool, forecast) = opening_register(
      root,
      dir + folder,
      packet,
      draft,
      parent,
    )
    versions.push(tool)
    ledger.push(forecast)
  }
  persist(dir + folder + ".json", Json::array(versions).stringify())
  ledger
}

///|
async fn opening_unchanged(
  root : String,
  dir : String,
  people : Array[Json],
  original : Array[Json],
) -> Array[Json] {
  let ledger = []
  for i, person in people {
    guard original[i] is { "by": String(who), "version": String(v), .. } &&
      who == study_voice(i) else {
      fail("Original method missing")
    }
    let job = opening_job(opening_packet(person, 15), load_tool(root, v))
    let run = opening_review(dir, "unchanged-" + who, job)
    guard run
      is {
        "contract": "moonfish.opening-forecast.v1",
        "version": String(version),
        ..
      } &&
      version == v else {
      fail("Changed original")
    }
    ledger.push(run)
  }
  ledger
}

///|
/// Flag a literal seven-column requirement for review by the author. It
/// must not be mistaken for evidence against the economic hypothesis.
fn incompatible_event_shape(src : String) -> Bool {
  let code = src.replace_all(old=" ", new="").replace_all(old="\t", new="")
  for row in 0..<7 {
    let prefix = "b[" + row.to_string() + "].length()"
    if code.contains(prefix + "<7") || code.contains(prefix + "<=6") {
      return true
    }
  }
  false
}
