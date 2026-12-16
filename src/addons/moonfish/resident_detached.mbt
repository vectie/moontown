///|
/// Count complete first replies even if no Town head was committed.
/// A .start checkpoint or a user message alone is never an exchange.
async fn detached_replies(
  root : String,
  who : String,
  state : Threads,
) -> Array[Json] {
  let home = thread_home(root, who)
  let folder = home + "/turns"
  let rows : Array[Json] = []
  if !@fs.exists(folder) {
    return rows
  }
  for file in @fs.readdir(folder) {
    if !file.has_suffix(".json") {
      continue
    }
    let reply = read_daily(folder + "/" + file)
    guard reply
      is {
        "conversation": String(conv),
        "action_id": String(job),
        "request": String(hash),
        "text": String(text),
        "turns": 1,
        "inherited": Number(inherited, ..),
        "events": Number(count, ..),
        ..
      } &&
      !state.heads.contains(conv) &&
      conv.length() == 36 &&
      conv.iter().all(c => c is ('a'..<='f' | '0'..<='9' | '-')) &&
      file == hash + ".json" &&
      !text.is_blank() &&
      job.has_prefix("wake-" + who + "-") &&
      !job.contains("/") else {
      continue
    }
    let work = root + "/commons/" + job
    let request = work + "/session-request.json"
    let native = home +
      "/.moonsuite/products/moonclaw/conversations/" +
      conv +
      ".json"
    guard @fs.exists(request) &&
      @fs.exists(native) &&
      sha(@fs.read_file(request).text()) == hash &&
      read_daily(native) is { "id": String(id), "events": Array(events), .. } &&
      id == conv &&
      events.length() == count.to_int() &&
      local_exchanges(events, inherited.to_int()) == 1 else {
      continue
    }
    rows.push(reply)
  }
  rows
}

///|
/// A version fell off a recent catalog while the immutable published report
/// was still visible. Store the original question only. Never replay an
/// amendment or invent a public inspection, result or historical cursor.
async fn park_inspection(
  root : String,
  i : Int32,
  s : Life,
  reply : Json,
) -> Bool {
  guard reply
    is {
      "action_id": String(job),
      "mode": "open",
      "text": String(text),
      "request": String(hash),
      ..
    } &&
    job.split("-").to_array() is ["wake", who, ordinal, y, m, d] &&
    who == s.name &&
    @string.parse_int(ordinal) < s.serial else {
    return false
  }
  let day = y.to_owned() + "-" + m.to_owned() + "-" + d.to_owned()
  let dir = root + "/commons/" + job
  let request = read_daily(dir + "/session-request.json")
  guard !@fs.exists(dir + "/intent.json") &&
    !@fs.exists(dir + "/lifecycle.json") &&
    !@fs.exists(dir + "/" + s.name + ".json") &&
    !@fs.exists(dir + "/" + s.name + "/event.json") &&
    @fs.exists(dir + "/session-reply.json") &&
    read_daily(dir + "/session-reply.json") == reply &&
    request
    is { "action_id": String(id), "prompt": String(prompt), "mode": "open", .. } &&
    id == job &&
    sha(request.stringify()) == hash &&
    @fs.read_file(dir + "/decision.txt").text() == prompt else {
    return false
  }
  let context = read_daily(dir + "/context.json")
  let answer = @json.parse(json_envelope(text), reject_duplicate_keys=true) catch {
    _ => Json::null()
  }
  guard context
    is { "thread": { "mode": "open", .. }, "library": Array(items), .. } &&
    prompt.contains(context.stringify()) &&
    answer
    is {
      "action": "inspect",
      "version": String(version),
      "thread": { "judgment": String(note), "question": String(q), .. },
      ..
    } &&
    !q.is_blank() &&
    !note.is_blank() &&
    valid_intent(answer, context) &&
    published_version(context, version) &&
    !items.any(v => v is { "version": String(recent), .. } && recent == version) else {
    return false
  }
  let path = root + "/commons/withdrawals.json"
  if @fs.exists(path) {
    let revoked : Array[String] = @json.from_json(read_daily(path))
    if revoked.any(key => prompt.contains(Json::string(key).stringify())) {
      return false
    }
  }
  // Revalidate the exact definition in the authorized MoonFish Book.
  ignore(load_tool(root, version))
  ignore(
    unexecuted(
      dir, answer, "原版目录未包含此公开版本，未执行当时的查看请求",
    ),
  )
  finish_thread(
    root,
    i,
    { ..s, folder: job, day, },
    context,
    answer,
    Json::null(),
    archive_only=true,
  )
  true
}
