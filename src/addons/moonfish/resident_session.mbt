///|
/// Resident-private routing. A head points to a durable MoonClaw turn. Only
/// the compact public observation can be read by a different resident.
#derive(ToJson, FromJson)
priv struct ResearchHead {
  conversation : String
  request : String
  origin : String
  turns : Int32
  inherited : Int32
  anchor : String
  next : String
  question : String
  judgment : String
  question_id : String?
  receipt : String?
  watch : Array[String]?
}

///|
#derive(ToJson, FromJson)
priv struct Threads {
  active : String
  last : String
  review_day : String
  inbox : Inbox?
  inputs_seen : String?
  heads : Map[String, ResearchHead]
  anchors : Map[String, String]
}

///|
fn no_threads() -> Threads {
  {
    active: "",
    last: "",
    review_day: "",
    inbox: None,
    inputs_seen: None,
    heads: Map([]),
    anchors: Map([]),
  }
}

///|
fn thread_home(root : String, who : String) -> String {
  root + "/commons/sessions/" + who
}

///|
async fn session_binary(root : String) -> String? {
  if @env.get_env_var("MOONTOWN_MOONCLAW_SESSION_BIN") is Some(bin) &&
    !bin.is_blank() {
    return Some(bin)
  }
  let bin = root + "/bin/session"
  if @fs.exists(bin) {
    Some(bin)
  } else {
    None
  }
}

///|
async fn threads(root : String, who : String) -> Threads {
  let path = thread_home(root, who) + "/index.json"
  if @fs.exists(path) {
    @json.from_json(read_daily(path))
  } else {
    no_threads()
  }
}

///|
fn pending_inquiry(state : Threads) -> Bool {
  state.heads.get(state.active)
  is Some({ next: "follow" | "fork" | "new" | "return", question, .. }) &&
  !question.is_blank()
}

///|
fn thread_route(
  state : Threads,
  anchor : String,
  immediate : Bool,
) -> (String, ResearchHead?) {
  let id = if immediate {
    state.active
  } else {
    state.anchors.get(anchor).unwrap_or(state.active)
  }
  guard state.heads.get(id) is Some(head) && head.next != "close" else {
    return ("open", None)
  }
  if immediate {
    match head.next {
      "fork" => return ("fork", Some(head))
      "new" => return ("open", None)
      "return" =>
        if state.heads.get(head.origin) is Some(parent) &&
          parent.next != "close" {
          return ("resume", Some(parent))
        }
      _ => ()
    }
  }
  ("resume", Some(head))
}

///|
/// A new personal review is evidence even if every candidate failed.
/// Only a successfully consumed receipt advances this cursor.
async fn unread_review(
  root : String,
  who : String,
  day : String,
  state : Threads,
) -> Json {
  if day == "" || day == state.review_day {
    return Json::null()
  }
  let dir = nomination_home(close_directory(root, day), who)
  if !@fs.exists(dir + "/memory.json") {
    return Json::null()
  }
  let result = read_daily(dir + "/result.json")
  guard result is { "day": String(d), "by": String(author), .. } &&
    d == day &&
    author == who &&
    read_daily(dir + "/memory.json") is { "reviewed_result": String(key), .. } &&
    sha(result.stringify()) == key else {
    fail("Changed resident review")
  }
  result
}

///|
async fn thread_wake(h : Habitat, s : Life) -> String? {
  guard s.status == "sleeping" &&
    h.day != "" &&
    session_binary(h.root) is Some(_) else {
    return None
  }
  let state = threads(h.root, s.name)
  let inbox = collect_inbox(h, s, state)
  if inbox.queued is [{ notice: Some({ "status": "settlement", .. }), .. }, ..] {
    return Some("case_update")
  }
  if !(unread_review(h.root, s.name, h.day, state) is Null) {
    return Some("inquiry")
  }
  if inbox.queued is [first, ..] {
    return if first.notice is Some(_) {
      Some("case_update")
    } else {
      Some("case_reply")
    }
  }
  if pending_inquiry(state) {
    return Some("followup")
  }
  // New evidence can include a previously unavailable replay proof. An
  // unchanged proof cannot wake the same question twice.
  if state.heads.get(state.active) is Some({ next: "wait", question, .. }) &&
    !question.is_blank() {
    let tip = input_tip(h.log, s.name, h.day)
    if tip != "" && Some(tip) != state.inputs_seen {
      return Some("provenance")
    }
  }
  None
}

///|
let thread_contract : String =
  #|这是你自己的连续研究会话，每次自主决定下一步。无需凑轮数或选题。最新请求中的规则、可见条目和工具优先。shared.thread 中 result 是上次行动回执，review 是你当日新收到的提名复核，previous 是先前判断。inputs 由两次调度回执反查，raw_sha256 相同表示原始行情、日期和股票池同源，不能推出公式、筛选后样本或结果相同。对比预期和证据，寻找反例或更好的解释。未验证的设想、论文标题、他人的判断都不能当成实测结论。拒绝一份预测不等于已经找到原因。不得改写冻结的预测。
  #|在原 JSON 另加私有 thread 对象 {"judgment":"你目前具体的判断或不确定之处","next":"follow|fork|new|return|wait|close","question":"下一步要回答的具体问题"}。follow 收到本次结果后立即在原会话追问，fork 从这里继承上下文另开一个不同问题，new 另起独立问题，return 回到本分支的父问题。以上四种均须自己提出问题。同一问题有需要独立检验的竞争解释时可以分叉，子问题的结论可通过 return 送回父问题。若需等待新资料选 wait 并设置 wake，结束选 close。没有新问题或新证据就等待，避免重复换词。当你确实因本次新证据修正前次判断时，在 thread 内另加 revision 对象 {"evidence":"result.id、带 observed 的 delivery.id 或 review.experiment 的原值","why":"具体哪条证据推翻了此前判断的哪部分"}。遵守当前 action 和 wake 格式，研究内容只在个人会话保留。行动对外发布的字段不得含私人笔记或会话标识。
  #|若 delivery.status 为 settlement，此次只用 delivery.forward.experiment 对应的 result 和 marks 判断该实验，其他实验的样本数和差值不得混用。missing 不是实测结果。
  #|record 是此问题上次在自己 Book 中的记录，delivery 是指向本问题的迟到证据。可据实维持、修正、重开或终止。可在 thread 中填 rival（竞争解释）、stop（停止原因），或用 merge_with 引用 parked 中确实需要合并的本人问题 id 并用 merge_reason 说明理由。

///|
fn thread_result(log : Array[Json], who : String, anchor : String) -> Json {
  if anchor == "" {
    return Json::null()
  }
  for i in 0..<log.length() {
    if log[log.length() - 1 - i]
      is { "public": { "by": String(name), "id": String(id), .. } as card, .. } &&
      name == who &&
      anchor == id {
      return card
    }
  }
  Json::null()
}

///|
async fn thread_context(
  h : Habitat,
  s : Life,
  log : Array[Json],
  shared : Json,
) -> Json {
  if session_binary(h.root) is None {
    return shared
  }
  guard shared is Object(fields) else { fail("Missing wake context") }
  let state = threads(h.root, s.name)
  let active = agenda_for(s, log).active
  let (requested, selected) = if s.reason == "case_update" &&
    !state.anchors.contains(active) {
    ("open", None)
  } else {
    thread_route(state, active, s.reason == "followup")
  }
  let reopening = if s.reason is ("case_reply" | "case_update") &&
    state.anchors.get(active) is Some(id) {
    state.heads.get(id)
  } else {
    None
  }
  let candidate = if reopening is Some(_) { reopening } else { selected }
  // A long conversation can publish multiple experiments. If its head
  // has moved on, read the original experiment's private Book receipt.
  // Opening a linked continuation leaves the newer conversation intact.
  let refocus = s.reason == "case_update" &&
    state.inbox
    is Some(
      {
        queued: [
          { anchor: target, notice: Some({ "status": "settlement", .. }), .. },
          ..,
        ],
        ..
      },
    ) &&
    target == active &&
    !(candidate is Some({ anchor: key, .. }) && key == active)
  let base = if refocus {
    experiment_head(h.root, s.name, active, log)
  } else {
    candidate
  }
  let mode = if refocus ||
    (base is Some(old) && !compatible_history(h.root, s, old)) {
    "open"
  } else {
    requested
  }
  let previous_case = if base is Some(old) {
    book_question(h.root, s.name, old)
  } else {
    Json::null()
  }
  let delivery = if s.reason is ("case_reply" | "case_update") &&
    state.inbox is Some({ queued: [first, ..], .. }) &&
    first.anchor == active {
    if first.notice is Some(note) {
      note
    } else {
      guard first.offset >= 0 &&
        first.offset < log.length() &&
        log[first.offset] is { "public": { "id": String(id), .. } as card, .. } &&
        id == first.event else {
        fail("Public reply withdrawn")
      }
      exchange_card(card)
    }
  } else {
    Json::null()
  }
  let head = state.heads.get(state.active)
  let question = if s.reason == "followup" && head is Some(last) {
    last.question
  } else if base is Some(last) {
    last.question
  } else {
    ""
  }
  let anchor = if delivery is { "status": "settlement", .. } {
    active
  } else if base is Some(current) {
    current.anchor
  } else {
    active
  }
  let branch : Json = if s.reason == "followup" &&
    head is Some(child) &&
    child.next == "return" {
    {
      "judgment": child.judgment,
      "result": thread_result(log, s.name, child.anchor),
    }
  } else {
    Json::null()
  }
  let problem = h.root + "/commons/" + state.last + "/declined.json"
  let declined = !refocus &&
    state.last != "" &&
    base is Some(last) &&
    last.conversation == state.active &&
    @fs.exists(problem)
  let prior = if base is Some(old) { old.request } else { "" }
  let cases : Array[Json] = []
  for _, other in state.heads {
    if other.request != prior &&
      other.next == "wait" &&
      other.question_id is Some(key) &&
      cases.length() < 6 {
      cases.push({ "id": key, "question": other.question })
    }
  }
  fields["thread"] = {
    "record": previous_case,
    "parent_request": prior,
    "delivery": delivery,
    "parked": Json::array(cases),
    "execution": if declined {
      read_daily(problem)
    } else {
      Json::null()
    },
    "mode": mode,
    "branch": branch,
    "inputs": thread_inputs(h.root, log, s.name, s.day),
    "input_tip": input_tip(log, s.name, s.day),
    "question": question,
    "previous": if base is Some(current) {
      Json::string(current.judgment)
    } else {
      Json::null()
    },
    "can_return": base is Some({ origin, .. }) && origin != "",
    "result": if declined {
      Json::null()
    } else {
      thread_result(log, s.name, anchor)
    },
    "review": unread_review(h.root, s.name, s.day, state),
  }
  let board = circle_context(h.root, s.name) catch { _ => Json::null() }
  if board is Object(_) && fields.get("thread") is Some(Object(frame)) {
    frame["circles"] = board
  }
  if s.reason == "case_reply" &&
    delivery is { "id": String(event), .. } &&
    fields.get("board") is Some(Array(board)) &&
    !board.any(v => v is { "id": String(id), .. } && id == event) {
    let next = board.copy()
    next.push(delivery)
    fields["board"] = Json::array(next)
  }
  if !fields.contains("active") {
    fields["active"] = Json::string(active)
  }
  Json::object(fields)
}

///|
async fn session_choice(
  root : String,
  dir : String,
  who : String,
  task : String,
  public : Json,
  pages~ : Map[String, Json] = Map([]),
) -> Json {
  let home = thread_home(root, who)
  daily_dir(home)
  let path = dir + "/session-request.json"
  let roles = read_daily(dir + "/roles.json")
  guard roles is { "emergence": String(model), .. } else {
    fail("Missing session model")
  }
  let local_gateway = local_listener(roles, model)
  if !@fs.exists(path) {
    let state = threads(root, who)
    let anchor = if public is { "active": String(a), .. } { a } else { "" }
    let (mode, base) = thread_route(
      state,
      anchor,
      public is { "wake": { "reason": "followup", .. }, .. },
    )
    guard public is { "thread": { "mode": String(operation), .. }, .. } &&
      (mode == operation || operation == "open") else {
      fail("Changed research thread")
    }
    let packet : Json = {
      "action_id": dir.split("/").last().unwrap().to_owned(),
      "mode": operation,
      "previous": if operation != "open" && base is Some(head) {
        head.request
      } else {
        ""
      },
      "model": "moongate/" + model,
      "prompt": task,
    }
    if !pages.is_empty() && packet is Object(fields) {
      fields["evidence"] = Json::object(pages)
    }
    persist(path, packet.stringify())
  }
  guard read_daily(path) is { "model": String(pinned), .. } &&
    pinned == "moongate/" + model else {
    fail("Changed session model")
  }
  guard session_binary(root) is Some(bin) else {
    fail("Missing MoonClaw session worker")
  }
  let trace_dir = if @env.get_env_var("MOONTOWN_TRACE") == Some("1") {
    let folder = dir + "/session-trace"
    daily_dir(folder)
    Some(@fs.realpath(folder))
  } else {
    None
  }
  let reply = @discovery.session_reply(
    configured("MOONTOWN_DISCOVERY_HOME"),
    bin,
    home,
    path,
    trace_dir?,
    local_gateway?,
  )
  persist(dir + "/session-reply.json", reply.stringify())
  guard reply is { "text": String(text), .. } else {
    fail("Missing session reply")
  }
  @json.parse(json_envelope(text), reject_duplicate_keys=true) catch {
    _ => Json::null()
  }
}

///|
/// Only wake a blocked author when MoonClaw has already completed the
/// original packet. The normal reader still verifies the model and prompt.
async fn completed_study(job : String) -> Bool {
  let index = job + "/store/.moonsuite/products/moonclaw/jobs/index/runs.json"
  @fs.exists(index) &&
  @fs.exists(job + "/packet.json") &&
  !@fs.exists(job + "/answer.json") &&
  read_daily(job + "/packet.json") is { "packet_id": String(id), .. } &&
  !id.is_blank() &&
  read_daily(index)
  is { "runs": [{ "id": String(run), "status": "Succeeded", .. }], .. } &&
  run == "run-oneoff-" + id &&
  @fs.exists(
    job + "/workspace/.moonsuite/products/moonclaw/jobs/" + run + "/report.md",
  )
}

///|
/// Resume a transient relay failure at the frozen request after a restart.
/// A saved response, decision or publication takes precedence over a retry.
async fn resume_interrupted(root : String, s : Life) -> Life {
  guard s.status == "blocked" && !s.folder.is_empty() else { return s }
  let issue = s.issue.trim()
  let interrupted = issue.contains("session-request.json") &&
    (
      issue.has_suffix("openai.HttpError.HttpError") ||
      (
        issue.contains("MoonGate research HTTP ") &&
        issue.has_suffix("(transient_http)")
      )
    )
  let readback = s.issue.trim().has_suffix("MoonBook readback failed")
  guard interrupted || readback else { return s }
  let dir = root + "/commons/" + s.folder
  let request = dir + "/session-request.json"
  guard @fs.exists(request) &&
    @fs.exists(dir + "/context.json") &&
    @fs.exists(dir + "/decision.txt") &&
    !@fs.exists(dir + "/lifecycle.json") &&
    read_daily(request)
    is { "action_id": String(id), "prompt": String(prompt), .. } &&
    id == s.folder &&
    prompt == @fs.read_file(dir + "/decision.txt").text() else {
    return s
  }
  let reply = dir + "/session-reply.json"
  let author = dir + "/" + s.name + ".json"
  if interrupted {
    guard !@fs.exists(reply) &&
      !@fs.exists(author) &&
      !@fs.exists(dir + "/intent.json") else {
      return s
    }
  } else {
    guard @fs.exists(reply) &&
      @fs.exists(author) &&
      read_daily(reply) is { "request": String(key), .. } &&
      key == sha(@fs.read_file(request).text()) &&
      @fs.exists(dir + "/" + s.name + "/evidence.json") else {
      return s
    }
  }
  { ..s, status: "working", failures: 0, issue: "", retry_at: None, }
}

///|
/// Older workers retired a valid decision if its coding response was
/// unusable. Only replay the frozen pair before the execution boundary.
async fn resume_decline(
  root : String,
  state : Life,
  log~ : Array[Json] = [],
) -> Life {
  guard state.status == "blocked" && state.folder != "" else { return state }
  let dir = root + "/commons/" + state.folder
  guard @fs.exists(dir + "/session-reply.json") &&
    !@fs.exists(dir + "/" + state.name + ".json") &&
    !@fs.exists(dir + "/thread.json") &&
    !@fs.exists(dir + "/declined.json") else {
    return state
  }
  if !@fs.exists(dir + "/intent.json") &&
    (
      state.issue.contains("Invalid open proposal") ||
      state.issue.contains("No bounded model response")
    ) &&
    @fs.exists(dir + "/context.json") &&
    read_daily(dir + "/session-reply.json") is { "text": String(text), .. } {
    let inputs = read_daily(dir + "/context.json")
    let decision = @json.parse(json_envelope(text), reject_duplicate_keys=true) catch {
      _ => Json::null()
    }
    // A saved draft may contain its author's executable sketch alongside
    // a complete specification. Resume only the original, unstarted job.
    let proposal = author_specification(decision)
    if decision is { "action": "wiki", "wake": wake, .. } &&
      !(decision is { "query": _, .. }) &&
      valid_intent(
        { "action": "pass", "why": "missing query", "wake": wake },
        inputs,
      ) &&
      state.issue.contains("Invalid open proposal") &&
      @fs.exists(dir + "/session-request.json") {
      return { ..state, status: "working", failures: 0, issue: "", }
    }
    if proposal != decision &&
      valid_intent(proposal, inputs) &&
      state.issue.contains("Invalid open proposal") {
      return { ..state, status: "working", failures: 0, issue: "", }
    }
    // Older shelves hid the program along with a rejected conclusion.
    // Only resume an unstarted, now-resolvable citation at the original
    // log boundary. The actual session receipt is verified in open_choose.
    if decision is { "method_id": String(id), .. } &&
      inputs is { "library": Array(shelf), .. } &&
      !shelf.any(m => m is { "id": String(k), .. } && k == id) &&
      state.seen > 0 &&
      state.seen <= log.length() {
      let before = visible_history(
        root,
        state.name,
        log[:state.seen].to_owned(),
      )
      let (resolved, allowed) = resolve_method(root, decision, inputs, before)
      if valid_intent(resolved, allowed) {
        return { ..state, status: "working", failures: 0, issue: "", }
      }
    }
    if decision is { "action": "inspect", .. } &&
      returned_version(decision, inputs) &&
      valid_intent(decision, inputs) {
      // session_choice validates the original MoonClaw receipt. Only the
      // unstarted, read-only inspection resumes under the existing job key.
      return { ..state, status: "working", failures: 0, issue: "", }
    }
  }
  for item in @fs.readdir(dir) {
    let job = dir + "/" + item
    if state.issue.contains("No bounded model response") &&
      (
        item.has_prefix("amend-") ||
        item.has_prefix("implement-") ||
        item.has_prefix("fix-score-")
      ) &&
      completed_study(job) {
      return { ..state, status: "working", failures: 0, issue: "", }
    }
    if item.has_prefix("implement-") &&
      !item.has_suffix("-retry") &&
      @fs.exists(dir + "/intent.json") &&
      terminal_code_failure(job) {
      return { ..state, status: "working", failures: 0, issue: "", }
    }
    if item.has_prefix("implement-") &&
      @fs.exists(job + "/answer.json") &&
      @fs.exists(job + "/response.sha") &&
      sha(read_daily(job + "/answer.json").stringify()) ==
      @fs.read_file(job + "/response.sha").text() {
      return { ..state, status: "working", failures: 0, issue: "", }
    }
  }
  state
}

///|
/// Reconcile offline under the same lock as the station. No inference, budget
/// reservation, public post, measurement or forecast is permitted here.
async fn recover_station(root : String) -> Json {
  let lock = @fs.open(
    root + "/commons/turn.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
  )
  defer lock.close()
  guard lock.try_lock(Exclusive) else { fail("Station still active") }
  defer lock.unlock()
  let done = []
  let parked = []
  let rows = open_history(root)
  for i, who in research_residents {
    let s = read_life(root, who)
    for reply in detached_replies(root, who, threads(root, who)) {
      if park_inspection(root, i, s, reply) {
        parked.push(who)
      }
    }
    if s.status != "blocked" || s.folder == "" {
      continue
    }
    let work = root + "/commons/" + s.folder
    if !@fs.exists(work + "/session-reply.json") ||
      !@fs.exists(work + "/intent.json") ||
      @fs.exists(work + "/" + who + ".json") {
      continue
    }
    let intent = read_daily(work + "/intent.json")
    guard implementation_prompt(work, intent, rows) is Some(prompt) &&
      terminal_code_failure(work + "/implement-" + sha(prompt)) else {
      continue
    }
    let home = thread_home(root, who)
    let reply = read_daily(work + "/session-reply.json")
    let key = sha(@fs.read_file(work + "/session-request.json").text())
    let context = read_daily(work + "/context.json")
    guard reply
      is {
        "request": String(id),
        "action_id": String(folder),
        "text": String(text),
        ..
      } &&
      id == key &&
      folder == s.folder &&
      read_daily(home + "/turns/" + key + ".json") == reply &&
      @json.parse(json_envelope(text)) == intent &&
      valid_intent(intent, context) &&
      intent is { "wake": wake, .. } &&
      s.seen <= rows.length() else {
      fail("Unsettled decision")
    }
    let record = work + "/lifecycle.json"
    if !@fs.exists(record) {
      let before = visible_history(root, who, rows[:s.seen].to_owned())
      ignore(
        unexecuted(
          work, intent, "两次编码请求均已结束且未返回实现，保留原方案",
        ),
      )
      finish_thread(root, i, s, context, intent, Json::null())
      let next = finish_interest(
        s,
        @json.from_json(wake),
        public_action(intent),
        Json::null(),
        before,
        minute_now(),
      )
      persist(record, ToJson::to_json(next).stringify())
    }
    let updated : Life = @json.from_json(read_daily(record))
    guard updated.name == who &&
      updated.folder == s.folder &&
      updated.serial == s.serial else {
      fail("Wrong saved life")
    }
    save_life(root, updated)
    done.push(who)
  }
  { "recovered": done, "parked": parked, "status": "not_run" }
}

///|
/// The public event locates a wake. Its frozen private note identifies
/// the exact turn to read through book_question, never a peer's receipt.
async fn experiment_head(
  root : String,
  who : String,
  anchor : String,
  log : Array[Json],
) -> ResearchHead? {
  for row in log.rev_iter() {
    guard row
      is {
        "by": String(author),
        "folder": String(folder),
        "public": { "id": String(id), "status": "replayed", .. },
        ..
      } &&
      author == who &&
      id == anchor &&
      folder.has_prefix("wake-" + who + "-") &&
      folder.has_suffix("/" + who) else {
      continue
    }
    let wake = folder[:folder.length() - who.length() - 1].to_owned()
    guard !wake.contains("/") else { continue }
    let file = root + "/commons/" + wake + "/thread.json"
    guard @fs.exists(file) else { return None }
    let note = read_daily(file)
    guard note
      is {
        "resident": String(owner),
        "folder": String(origin),
        "published": { "id": String(event), .. },
        "head": frozen,
        ..
      } &&
      owner == who &&
      origin == wake &&
      event == anchor else {
      fail("Changed experiment owner")
    }
    let head : ResearchHead = @json.from_json(frozen)
    guard head.anchor == anchor && !head.judgment.is_blank() else {
      return None
    }
    return Some({ ..head, receipt: Some(sha(note.stringify())), })
  }
  None
}
