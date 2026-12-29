///|
priv struct Habitat {
  root : String
  log : Array[Json]
  writes : @async.Mutex
  inputs : @async.Mutex
  limit : Int32
  close_team : Array[String]
  roles : Json
  mut updates : Array[Json]
  mut day : String
}

///|
async fn save_life(root : String, state : Life) -> Unit {
  resident_write(
    root + "/commons/live/" + state.name + ".json",
    ToJson::to_json(state).stringify(),
  )
}

///|
async fn read_life(root : String, name : String) -> Life {
  let path = root + "/commons/live/" + name + ".json"
  if !@fs.exists(path) {
    return initial_life(name)
  }
  let s : Life = @json.from_json(read_daily(path))
  guard s.name == name else { fail("Wrong resident cursor") }
  restore_interests(s)
}

///|
/// Reserve one resident decision, including pass, by immutable job key.
/// Transport recovery and coding have bounded retries within that job.
async fn reserve_wake(h : Habitat, s : Life) -> Bool {
  h.writes.acquire()
  defer h.writes.release()
  // Working/retry cursors are written only after the original reservation.
  // Recover that same job even when midnight changed the daily ledger.
  let path = h.root + "/commons/live/" + s.name + ".json"
  let resumed = @fs.exists(path) &&
    read_daily(path)
    is {
      "folder": String(prior),
      "status": "working"
      | "retry"
      | "blocked",
      ..
    } &&
    prior == s.folder &&
    !prior.is_empty()
  guard reserve_research(h, s, resumed) else { return false }
  save_life(h.root, s)
  true
}

///|
/// A dated, absolute operator grant is idempotent across process restarts.
/// It cannot carry over to tomorrow or change the journal of reservations.
async fn decision_ceiling(root : String, day : String, base : Int32) -> Int32 {
  let file = root + "/decision-limit-" + day + ".json"
  if @fs.exists(file) {
    let limit : Int32 = @json.from_json(read_daily(file))
    if limit > base {
      return limit
    }
  }
  base
}

///|
/// The ledger is named for the local date on which its 17:00 window opened.
/// On upgrade keep an already-open midnight ledger until the next day's
/// 17:00. No copied charges, reset markers or changes to trading dates.
async fn decision_day(
  root : String,
  now~ : Int64 = @env.now().reinterpret_as_int64() / 1000L,
) -> String {
  let (today, minute) = shanghai_clock(now)
  if minute >= 17 * 60 ||
    @fs.exists(root + "/commons/live/budget-" + today + ".json") {
    today
  } else {
    shanghai_clock(now - 86400L).0
  }
}

///|
/// Called while holding writes. A daily nomination has its own immutable
/// key, never a second copy of the resident's ordinary research cursor.
async fn charge_decision(
  h : Habitat,
  key : String,
  now~ : Int64 = @env.now().reinterpret_as_int64() / 1000L,
) -> Bool {
  if local_only(h.roles) {
    return true
  }
  let day = decision_day(h.root, now~)
  let ledger = h.root + "/commons/live/budget-" + day + ".json"
  let used : Array[String] = if @fs.exists(ledger) {
    @json.from_json(read_daily(ledger))
  } else {
    []
  }
  if !used.contains(key) {
    let limit = research_limit(
      h.root,
      day,
      h.limit,
      local_research(h.roles) is Some(_),
    )
    if used.length() >= limit {
      return false
    }
    if used.length() + h.close_team.length() * 2 >= limit {
      let held = close_reservations(h.root, h.close_team, used, now)
      if !held.contains(key) && used.length() + held.length() >= limit {
        return false
      }
    }
    used.push(key)
    resident_write(ledger, ToJson::to_json(used).stringify())
  }
  true
}

///|
async fn publish_wake(h : Habitat, event : Json) -> Unit {
  h.writes.acquire()
  defer h.writes.release()
  if h.log.contains(event) {
    return
  }
  let next = h.log.copy()
  next.push(event)
  resident_write(h.root + "/commons/log.json", Json::array(next).stringify())
  h.log.push(event)
}

///|
async fn wake_context(
  h : Habitat,
  dir : String,
  s : Life,
  before : Array[Json],
) -> Json {
  let path = dir + "/context.json"
  if @fs.exists(path) {
    let stored = read_daily(path)
    let revocations = h.root + "/commons/withdrawals.json"
    if @fs.exists(revocations) && !@fs.exists(dir + "/" + s.name + ".json") {
      let ids : Array[String] = @json.from_json(read_daily(revocations))
      let frozen = stored.stringify()
      guard !ids.any(id => frozen.contains(Json::string(id).stringify())) else {
        fail("Previously visible material was withdrawn")
      }
    }
    return stored
  }
  let notice : Json = {
    "reason": s.reason,
    "intent": s.wake.intent,
    "prior_issue": s.issue,
  }
  let receipt = h.root + "/commons/live/close-" + s.day + ".json"
  if s.reason == "close" &&
    @fs.exists(receipt) &&
    read_daily(receipt)
    is {
      "research_only": true,
      "coverage": { "sessions": Array(rows), .. },
      ..
    } &&
    rows.last()
    is Some({ "day": String(as_of), "matched": Number(matched, ..), .. }) &&
    as_of == s.day &&
    notice is Object(fields) {
    fields["new_evidence"] = {
      "as_of": as_of,
      "matched_ohlcv": matched,
      "research_only": true,
      "forward_observed": false,
    }
  }
  let input = if s.reason == "scout" {
    scout_context(s, before, notice, daily_clock().0)
  } else if s.reason is ("browse" | "read") {
    reading_context(s, before, notice, daily_clock().0)
  } else if s.reason
    is ("explore"
    | "exchange"
    | "inquiry"
    | "followup"
    | "provenance"
    | "case_reply") {
    let shared : Json = {
      "today": daily_clock().0,
      "last_close": s.day,
      "wake": notice,
      "board": peer_board(s, before),
      "library": [],
    }
    with_interests(s, before, shared)
  } else {
    // Read only published watches. No shared lock over per-owner context.
    with_interests(s, before, open_inputs(h.root, s.day, before, notice))
  }
  let context = thread_context(h, s, before, input)
  if limit_focus(h) && context is Object(fields) {
    if opening_focus(h.root) {
      fields["research_target"] = "next_open_at_limit"
      fields["recent_openings"] = opening_feedback(h.root, s.day, s.name)
    } else {
      fields["research_target"] = "next_limit_up"
      fields["recent_limit_outcomes"] = Json::array(
        limit_feedback(h.root, s.day, s.name),
      )
    }
  }
  attach_field(h.root, s, before, context)
  attach_methods(h.root, s, before, context)
  persist(path, context.stringify())
  context
}

///|
async fn live_work(h : Habitat, i : Int32, s : Life) -> Life {
  let dir = h.root + "/commons/" + s.folder
  daily_dir(dir)
  if !@fs.exists(dir + "/roles.json") {
    persist(dir + "/roles.json", h.roles.stringify())
  }
  guard s.seen >= 0 && s.seen <= h.log.length() else {
    fail("Journal shortened")
  }
  let before = visible_history(h.root, s.name, h.log[:s.seen].to_owned())
  let public = wake_context(h, dir, s, before)
  let author = open_choose(h.root, dir, i, public, before)
  let choice = public_action(author)
  guard choice is { "action": String(action), "wake": schedule, .. } else {
    fail("Missing wake decision")
  }
  let wake : Wake = @json.from_json(schedule)
  let mut published = Json::null()
  if action != "pass" && !@fs.exists(dir + "/declined.json") {
    let tape = if action is ("use" | "test" | "code" | "match") {
      study_tape(h.root, s.day)
    } else {
      Json::null()
    }
    if action == "wiki" {
      // A peer may have finished this query while the model was deciding.
      // Serialize the cache check and publication only for live lookups.
      h.inputs.acquire()
      defer h.inputs.release()
      published = open_process(
        h.root,
        s.folder,
        s.day,
        i,
        choice,
        before,
        tape,
        watch_log=Some(visible_history(h.root, s.name, h.log)),
      )
      publish_wake(h, published)
    } else {
      published = open_process(h.root, s.folder, s.day, i, choice, before, tape)
      library_register(h.root, published, Map([]))
      publish_wake(h, published)
    }
  }
  finish_thread(h.root, i, s, public, author, published)
  let receipt = dir + "/lifecycle.json"
  if @fs.exists(receipt) {
    return restore_interests(@json.from_json(read_daily(receipt)))
  }
  let now = minute_now()
  let next = coalesce_idle(
    finish_interest(s, wake, choice, published, before, now),
    choice,
    now,
  )
  persist(receipt, ToJson::to_json(next).stringify())
  next
}

///|
async fn live_tick(h : Habitat, i : Int32, original : Life) -> Life {
  let state = resume_decline(h.root, original, log=h.log)
  let now = minute_now()
  // During a feed outage only reading may continue on the resident's last
  // verified date. Never create a market observation from the local clock.
  let day = if h.day == "" { state.day } else { h.day }
  guard day != "" else { return state }
  let pending = thread_wake(h, state)
  let visible = visible_history(h.root, state.name, h.log)
  let inbox = if pending is Some(_) || state.seen >= visible.length() {
    None
  } else {
    threads(h.root, state.name).inbox
  }
  let eligible = trigger_view(visible, state, inbox)
  let s = if pending is Some("case_reply" | "case_update") &&
    threads(h.root, state.name).inbox is Some({ queued: [item, ..], .. }) {
    focus_delivery(state, visible, item)
  } else if pending is Some(_) {
    state
  } else {
    ready_interest(state, eligible, day, now, h.updates)
  }
  let trigger = if pending is Some(_) {
    pending
  } else {
    match wake_reason(s, eligible, day, now) {
      Some("arrival") => Some("scout")
      Some(r) => Some(r)
      None if h.day == "" => browse_reason(s, now)
      None =>
        match external_reply(s, day, h.updates) {
          Some(r) => Some(r)
          None =>
            match seek_reason(s, h.day) {
              Some(r) => Some(r)
              None =>
                match browse_reason(s, now) {
                  Some(r) => Some(r)
                  None => initiative(s, eligible, now)
                }
            }
        }
    }
  }
  guard trigger is Some(reason) else { return state }
  if repeated_idle(state, reason, day, eligible, now) {
    return state
  }
  if h.day == "" &&
    !(reason is ("browse" | "read")) &&
    !(reason == "resume" && s.reason is ("browse" | "read")) {
    return state
  }
  if reason == "followup" &&
    s.day == day &&
    s.status == "sleeping" &&
    (s.due == 0 || s.due > now) {
    let state = threads(h.root, s.name)
    if state.heads.get(state.active) is Some({ next: "follow", anchor, .. }) &&
      anchor == agenda_for(s, visible).active &&
      quiet_chain(visible, s.name, anchor, day) is Some(key) {
      if key != s.held {
        let paused = {
          ..s,
          held: key,
          pause_until: Some(now + MAYOR_PAUSE_MINUTES),
        }
        save_life(h.root, paused)
        return paused
      }
      if s.pause_until is Some(until) && now < until {
        return s
      }
    }
  }
  if day == s.day && quiet_once(s, reason, visible) is Some(hash) {
    let delayed = {
      ..s,
      held: hash,
      due: now + MAYOR_PAUSE_MINUTES,
      reason: "mayor_pause",
    }
    save_life(h.root, delayed)
    return delayed
  }
  let current = if reason == "resume" {
    cutover_wake(h, s, day)
  } else {
    begin_wake(s, reason, day, h.log.length())
  }
  guard reserve_wake(h, current) else { return state }
  let next = live_work(h, i, current) catch {
    e => {
      let failures = current.failures + 1
      let msg = e.to_string()
      if failures < 3 {
        {
          ..current,
          failures,
          issue: msg,
          status: "retry",
          retry_at: Some(minute_now() + failures),
        }
      } else {
        let fallback : Wake = {
          on: ["close", "reply"],
          after_minutes: 0,
          intent: current.wake.intent,
        }
        // A failed transport or implementation retires this job, not
        // the resident. Keep its error and allow a fresh question later.
        let at = minute_now()
        let a = agenda_for(current, h.log)
        {
          ..current,
          failures,
          issue: msg,
          status: "blocked",
          wake: fallback,
          due: 0,
          agenda: Some({
            ..a,
            explore_at: at + EXPLORATION_GAP,
            listen_at: at + EXCHANGE_DELAY,
            shared_seen: current.seen,
          }),
        }
      }
    }
  }
  save_life(h.root, next)
  next
}

///|
/// A raw tape can already have been observed while the separate paper
/// ledger needed overnight recovery. Restoring it must never re-run the
/// close, refresh quotes, or open yesterday's notification window.
async fn restore_observed_close(
  root : String,
  today : String,
) -> (String, Array[Json])? {
  let live = root + "/commons/live"
  let files = @fs.readdir(live).filter(file => {
    file.has_prefix("close-") &&
    file.has_suffix(".json") &&
    file.length() == 21 &&
    file < "close-" + today + ".json"
  })
  files.sort()
  for file in files.rev_iter() {
    let day = file[6:16].to_owned()
    let path = root + "/studies/market/" + day + ".json"
    let info = read_daily(live + "/" + file)
    if info is { "day": String(d), "updates": Array(events), .. } &&
      (
        info is { "observed": true, .. } ||
        info is { "observed": false, "research_only": true, "updates": [], .. }
      ) &&
      day == d &&
      @fs.exists(path) &&
      @fs.exists(path + ".sha") {
      ignore(study_tape(root, day))
      return Some((day, events))
    }
  }
  None
}

///|
/// Publish a reconciled close once. A restart after midnight can still
/// study its frozen tape but cannot manufacture a new forward observation.
async fn refresh_close(h : Habitat, fresh : NominationDay?) -> Unit {
  let (today, minutes) = daily_clock()
  let mut latest = h.day
  let mut events = h.updates
  if h.day == "" &&
    fresh is None &&
    restore_observed_close(h.root, today) is Some((last, replies)) {
    latest = last
    events = replies
  }
  // The close cannot change until the next publication window. Avoid
  // parsing the entire research index while the resident loops are idle.
  if h.day == today {
    return
  }
  if fresh is None &&
    raw_close_source() is Some((last, source, db)) &&
    last > latest &&
    last < today {
    let receipt = h.root + "/commons/live/close-" + last + ".json"
    if !@fs.exists(receipt) {
      let packet = matched_close(source, db, last)
      archive_research_close(h.root, last, packet)
      latest = last
      events = []
    } else if read_daily(receipt)
      is { "day": String(at), "research_only": true, "observed": false, .. } &&
      at == last {
      // A previous attempt may already have sealed the tape before
      // settlement failed. Resume its journal without backdating a close.
      ignore(study_tape(h.root, last))
      latest = last
      events = []
    }
  }
  if latest != h.day && latest < today {
    let base = h.root + "/commons/live/"
    if read_daily(base + "close-" + latest + ".json")
      is { "research_only": true, "observed": false, .. } {
      events = recovered_settlements(h.root, latest, h.log.copy())
    }
    // Publish the date and the inbox together, only after review succeeds.
    h.day = latest
    h.updates = events
  }
  let day = if fresh is Some(close) && close.day == today {
    // Same sealed raw window for the residents and their nominations.
    // The adjusted desk and the old simulation journal remain independent.
    let base = h.root + "/studies/market"
    daily_dir(base)
    let file = base + "/" + today + ".json"
    if !@fs.exists(file) {
      persist(file, close.tape.stringify())
    }
    today
  } else {
    if h.day != "" && minutes < 1150 {
      return
    }
    guard read_daily(configured("MOONFISH_RESEARCH_INDEX"))
      is { "as_of": String(date), .. } &&
      date > h.day &&
      date <= today &&
      (date != today || minutes >= 1150) else {
      return
    }
    let base = h.root + "/forward/" + date
    guard @fs.exists(base + "/report.json") &&
      open_usable(read_daily(base + "/report.json"), date) &&
      !@fs.exists(base + "/recovery.json") else {
      return
    }
    let archive = h.root + "/studies/market/" + date + ".json"
    if date != today && !@fs.exists(archive + ".sha") {
      return
    }
    date
  }
  let receipt = h.root + "/commons/live/close-" + day + ".json"
  if !@fs.exists(receipt) {
    ignore(study_tape(h.root, day))
    let log = h.log.copy()
    let replies = if day == today && !log.is_empty() {
      let results = open_follow(h.root, day, log)
      h.inputs.acquire()
      defer h.inputs.release()
      incoming_updates(log, day, results, desk_refresh(h.root, day, log))
    } else {
      []
    }
    persist(
      receipt,
      ({ "day": day, "observed": today == day, "updates": replies } : Json).stringify(),
    )
  }
  h.updates = if read_daily(receipt) is { "updates": Array(events), .. } {
    events
  } else {
    []
  }
  h.day = day
}

///|
/// One independent worker per resident. Only shared data needs a lock.
fn start_residents(
  group : @async.TaskGroup[Unit],
  work : async (Int32) -> Unit,
) -> Unit {
  for i in 0..<research_residents.length() {
    group.spawn_bg(() => work(i))
  }
}

///|
async fn live_station(root : String) -> Json {
  let base = root + "/commons"
  daily_dir(base + "/live")
  let lock = @fs.open(
    base + "/turn.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
  )
  defer lock.close()
  guard lock.try_lock(Exclusive) else { return { "status": "busy" } }
  let roles = @json.parse(
    @env.get_env_var("MOONTOWN_TASK_MODELS").unwrap_or("{}"),
  )
  guard roles
    is {
      "coding": String(_),
      "thinking": String(_),
      "emergence": String(_),
      ..
    } else {
    fail("Missing MoonGate roles")
  }
  let pool = local_research(roles)
  if pool is Some(runtime) {
    @discovery.validate_local_route(
      configured("MOONTOWN_DISCOVERY_HOME"),
      runtime.model,
      runtime.endpoint,
    )
  }
  let h : Habitat = {
    root,
    updates: [],
    log: open_history(root),
    roles,
    writes: @async.Mutex(),
    inputs: @async.Mutex(),
    day: "",
    limit: research_budget(@env.get_env_var("MOONTOWN_RESEARCH_BUDGET")),
    close_team: research_residents,
  }
  // Install the latest verified research tape before starting any worker.
  refresh_close(h, None) catch {
    e => resident_write(base + "/live/close-error.txt", e.to_string())
  }
  let fresh : Ref[NominationDay?] = Ref(None)
  let focused = limit_focus(h)
  let mut registered = ""
  @async.with_task_group(group => {
    group.spawn_bg(() => watch_commons(root, h.log, h.limit, pool is Some(_)))
    // A long literature conversation must not occupy the owner's entire
    // market window. The nomination uses a separate, frozen one-off packet.
    start_residents(group, i => {
      let who = study_voice(i)
      let mut finished = ""
      let mut retry = 0
      while true {
        if !focused &&
          fresh.val is Some(close) &&
          close.day != finished &&
          close.day == daily_clock().0 &&
          minute_now() >= retry {
          try {
            let result = nomination_result(h, close, i)
            if result is { "status": "budget", .. } {
              // Leave the stage unfinished. An operator grant may arrive
              // before midnight. Never turn a denial into an abstention.
              fail("Waiting for a close decision slot")
            }
            publish_nomination(close, result)
            let issue = nomination_home(close.folder, who) + "/issue.txt"
            if @fs.exists(issue) {
              @fs.remove(issue)
            }
            finished = close.day
          } catch {
            e => {
              retry = minute_now() + 5
              let dir = nomination_home(close.folder, who) catch {
                _ => close.folder + "/" + who
              }
              daily_dir(dir)
              resident_write(dir + "/issue.txt", e.to_string())
            }
          }
        }
        @async.sleep(5000)
      }
    })
    if focused {
      group.spawn_bg(() => limit_station(h))
    }
    start_residents(group, i => {
      let mut s = resume_interrupted(root, read_life(root, study_voice(i)))
      while true {
        s = live_tick(h, i, s)
        @async.sleep(5000)
      }
    })
    while true {
      try {
        let (day, minute) = daily_clock()
        if fresh.val is Some(old) && old.day != day {
          fresh.val = None
        }
        if minute >= 1020 && fresh.val is None {
          fresh.val = prepare_nominations(root, day)
        }
        if !focused && fresh.val is Some(close) {
          empty_close(close)
          let issue = base + "/live/nomination-error.txt"
          if @fs.exists(issue) {
            @fs.remove(issue)
          }
        }
      } catch {
        e => resident_write(base + "/live/nomination-error.txt", e.to_string())
      }
      try {
        refresh_close(h, fresh.val)
        let issue = base + "/live/close-error.txt"
        if @fs.exists(issue) {
          @fs.remove(issue)
        }
      } catch {
        e => resident_write(base + "/live/close-error.txt", e.to_string())
      }
      if h.day != "" && @fs.exists(close_directory(root, h.day) + "/market.sha") {
        let key = h.day +
          (if @fs.exists(close_directory(root, h.day) + "/summary.json") {
            "/final"
          } else {
            "/close"
          })
        if registered != key {
          let issue = base + "/live/strategy-error.txt"
          try {
            let registry = refresh_strategies(root, h.day, h.log.copy())
            if !focused && fresh.val is Some(close) && close.day == h.day {
              screen_strategies(h, close, registry)
            }
            registered = key
            if @fs.exists(issue) {
              @fs.remove(issue)
            }
          } catch {
            e => resident_write(issue, e.to_string())
          }
        }
      }
      @async.sleep(30000)
    }
  })
  { "status": "stopped" }
}

///|
/// An answer to an author's standing request counts as a reply even while
/// every peer is asleep. Ignore unsuccessful watches and old marks.
fn incoming_updates(
  log : Array[Json],
  day : String,
  tracked : Json,
  watch : Array[Json],
) -> Array[Json] {
  let arrivals : Array[Json] = []
  let observations = if tracked is Array(rows) { rows } else { [] }
  for row in log {
    guard row
      is { "by": String(author), "public": { "id": String(id), .. }, .. } else {
      continue
    }
    if observations.search_by(r => {
        r
        is {
          "id": String(parent),
          "at": String(date),
          "new_outcomes": Number(n, ..),
          ..
        } &&
        id == parent &&
        date == day &&
        n > 0
      })
      is Some(index) {
      let update : Json = { "by": author, "parent": id, "kind": "settlement" }
      if observations[index]
        is { "changes": Array(changes), "status": status, .. } &&
        update is Object(fields) {
        let actual = changes.filter(m => !(m is { "missing": true, .. }))
        let data : Json = {
          "at": day,
          "experiment": id,
          "status": status,
          "marks": actual,
          "missing": changes.length() - actual.length(),
          "scored": false,
          "orders_enabled": false,
        }
        fields["feedback"] = data
        if row
          is {
            "folder": String(path),
            "public": { "status": "replayed", .. },
            ..
          } &&
          path.has_prefix("nomination-") {
          fields["from_close"] = true
        }
      }
      arrivals.push(update)
    }
    if watch.any(r => {
        r
        is {
          "parent": String(parent),
          "day": String(date),
          "leads_only": Array(hits),
          ..
        } &&
        id == parent &&
        date == day &&
        !hits.is_empty()
      }) {
      arrivals.push({ "by": author, "parent": id, "kind": "wiki" })
    }
  }
  arrivals
}

///|
fn external_reply(s : Life, day : String, replies : Array[Json]) -> String? {
  if s.day >= day ||
    !(s.status is ("sleeping" | "blocked")) ||
    !(s.wake.on.contains("reply") || s.wake.on.contains("result")) {
    return None
  }
  for row in replies {
    if row is { "by": String(name), "kind": String(kind), .. } && name == s.name {
      return Some(kind)
    }
  }
  None
}

///|
/// Missing the market window permits retrospective research only. Never
/// open a nomination, notify, backdate a mark or advance the paper ledger.
async fn archive_research_close(
  root : String,
  day : String,
  packet : Json,
) -> Unit {
  guard packet
    is {
      "coverage": { "day": String(d), "sessions": Array(rows), .. } as coverage,
      "tape": { "day": String(end), "days": Array(days), "adjusted": false, .. } as tape,
      ..
    } &&
    d == day &&
    end == day &&
    days.length() == 85 &&
    rows.last() is Some({ "day": String(last), .. }) &&
    last == day &&
    rows.all(r => {
      r
      is {
        "complete": true,
        "traded": Number(n, ..),
        "matched": Number(m, ..),
        "missing": 0,
        "conflicts": [],
        ..
      } &&
      n >= 2800 &&
      m == n
    }) else {
    fail("Unreconciled research close")
  }
  let base = root + "/studies/market"
  daily_dir(base)
  persist(base + "/" + day + ".json", tape.stringify())
  ignore(study_tape(root, day))
  let record : Json = {
    "day": day,
    "observed": false,
    "research_only": true,
    "updates": [],
    "coverage": coverage,
  }
  persist(root + "/commons/live/close-" + day + ".json", record.stringify())
}

///|
/// A missed close cannot produce a new forecast. Existing frozen cohorts
/// can still mature against its verified tape. Keep this receipt separate
/// from the live-close ledger. Inbox ids bind each outcome to its owner.
async fn recovered_settlements(
  root : String,
  day : String,
  log : Array[Json],
) -> Array[Json] {
  let file = root + "/commons/live/settled-" + day + ".json"
  if !@fs.exists(file) {
    let progress = open_follow(root, day, log, settlement_only=true)
    let changes = incoming_updates(log, day, progress, [])
    if progress is Array(rows) &&
      rows.any(r => r is { "status": "blocked", .. }) {
      fail("Pending frozen outcomes require review")
    }
    persist(
      file,
      (
        {
          "day": day,
          "updates": changes,
          "orders_enabled": false,
          "scored": false,
        } : Json).stringify(),
    )
  }
  guard read_daily(file)
    is {
      "day": String(at),
      "updates": Array(replies),
      "orders_enabled": false,
      "scored": false,
      ..
    } &&
    day == at else {
    fail("Changed settlement receipt")
  }
  replies
}
