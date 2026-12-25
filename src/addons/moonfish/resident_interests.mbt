///|
/// Interest-specific waits share one resident's job counter and journal.
/// The anchor is an actual public event, never another Book's private text.
#derive(ToJson, FromJson)
priv struct Interest {
  anchor : String
  wake : Wake
  due : Int32
  read_at : Int32?
}

///|
#derive(ToJson, FromJson)
priv struct Agenda {
  active : String
  waiting : Array[Interest]
  explore_at : Int32
  shared_seen : Int32
  listen_at : Int32
  source_at : Int32?
}

///|
const EXCHANGE_DELAY : Int32 = 30

///|
const EXPLORATION_GAP : Int32 = 120

///|
/// Normalize persisted longer intervals once, relative to the last decision.
/// Restarts must not postpone an opportunity or move any topic's own timer.
fn restore_interests(s : Life) -> Life {
  guard s.agenda is Some(a) else { return s }
  let latest = a.listen_at - EXCHANGE_DELAY + EXPLORATION_GAP
  if a.explore_at > latest &&
    a.listen_at > 0 &&
    (!a.waiting.is_empty() || !s.wake.on.is_empty()) {
    { ..s, agenda: Some({ ..a, explore_at: latest, }), }
  } else {
    s
  }
}

///|
fn agenda_for(s : Life, log : Array[Json]) -> Agenda {
  if s.agenda is Some(agenda) {
    return agenda
  }
  let mut active = ""
  for i in 0..<s.seen.min(log.length()) {
    if log[i] is { "public": { "by": String(by), "id": String(id), .. }, .. } &&
      by == s.name {
      active = id
    }
  }
  {
    active,
    waiting: [],
    explore_at: 0,
    shared_seen: 0,
    listen_at: 0,
    source_at: None,
  }
}

///|
fn current_interest(s : Life, a : Agenda) -> Interest {
  { anchor: a.active, wake: s.wake, due: s.due, read_at: s.read_at, }
}

///|
fn swap_interest(s : Life, a : Agenda, next : Interest) -> Life {
  let waiting = a.waiting.filter(x => x.anchor != next.anchor)
  if a.active != "" &&
    a.active != next.anchor &&
    (!s.wake.on.is_empty() || s.due > 0 || s.read_at.unwrap_or(0) > 0) {
    waiting.push(current_interest(s, a))
  }
  {
    ..s,
    wake: next.wake,
    due: next.due,
    read_at: next.read_at,
    agenda: Some({ ..a, active: next.anchor, waiting, }),
  }
}

///|
/// Put a parked question back in focus when its answer or deadline arrives.
/// A pending job, including a retry, always finishes under its original focus.
fn ready_interest(
  s : Life,
  log : Array[Json],
  day : String,
  now : Int32,
  updates : Array[Json],
) -> Life {
  guard s.status is ("sleeping" | "blocked") &&
    s.agenda is Some(a) &&
    !a.waiting.is_empty() else {
    return s
  }
  // A screened article belongs to the resident who requested it. A reply
  // on another thread must not replace its one-off reading packet.
  let own = wake_reason(s, log, day, now)
  if own == Some("read") {
    return s
  }
  for row in log[s.seen.min(log.length()):] {
    if row
      is {
        "public": {
          "by": String(by),
          "parent": String(parent),
          "status": String(status),
          ..
        },
        ..
      } &&
      by != s.name &&
      !(row is { "public": { "measurement": { "reused_from": _, .. }, .. }, .. }) &&
      parent != "" &&
      !(status is ("empty" | "blocked" | "duplicate" | "unavailable")) {
      for item in a.waiting {
        if item.anchor == parent && item.wake.on.contains("reply") {
          return swap_interest(s, a, item)
        }
      }
    }
  }
  if day != s.day {
    for item in a.waiting {
      if item.wake.on.contains("reply") &&
        updates.any(x => x is { "parent": String(id), .. } && item.anchor == id) {
        return swap_interest(s, a, item)
      }
    }
    if !s.wake.on.contains("close") {
      for item in a.waiting {
        if item.wake.on.contains("close") {
          return swap_interest(s, a, item)
        }
      }
    }
  }
  if own is Some(_) || browse_reason(s, now) is Some(_) {
    return s
  }
  for item in a.waiting {
    let next = { ..s, wake: item.wake, due: item.due, read_at: item.read_at, }
    // Direct replies were matched by anchor above. Another topic's
    // own result must not revive a parked result subscription.
    if wake_reason(next, log, day, now)
      is Some("tool" | "question" | "evidence" | "timer") ||
      browse_reason(next, now) is Some(_) {
      return swap_interest(s, a, item)
    }
  }
  s
}

///|
/// Coalesce new ideas rather than convening the other residents for each
/// publication. Replies and results remain immediate subscriptions.
fn initiative(s : Life, log : Array[Json], now : Int32) -> String? {
  guard s.status is ("sleeping" | "blocked") && s.reason != "mayor_pause" else {
    return None
  }
  if s.status == "blocked" {
    // Once another resident has published fresh work, a transport outage
    // need not hold a subscription for the full exploration interval.
    // Never retry a failed model slot or discard an execution receipt.
    if s.issue.contains("session-request.json") &&
      (
        s.issue.contains("HttpRetryError") ||
        (
          s.issue.contains("MoonGate research HTTP ") &&
          [
            "transient_http", "rate_limited", "request_burst", "server_overloaded",
          ].any(kind => s.issue.contains("(" + kind + ")"))
        )
      ) &&
      s.agenda is Some(a) &&
      now >= a.listen_at &&
      log[s.seen.min(log.length()):].any(row => {
        row
        is {
          "public": {
            "by": String(peer),
            "status": "searched"
            | "idea"
            | "tool"
            | "report"
            | "replayed",
            ..
          },
          ..
        } &&
        peer != s.name
      }) {
      return Some("exchange")
    }
    return if s.agenda is Some(a) && now >= a.explore_at {
      Some("explore")
    } else {
      None
    }
  }
  if s.agenda is None {
    return if s.wake.on.contains("close") &&
      s.due == 0 &&
      s.read_at == Some(0) &&
      !s.wake.intent.is_blank() {
      Some("explore")
    } else {
      None
    }
  }
  guard s.agenda is Some(a) else { return None }
  // Existing residents whose own investigations keep consuming the same
  // tape get a first chance to look elsewhere. No external search on polls.
  if a.source_at is Some(t) {
    if t > 0 && now >= t {
      return Some("scout")
    }
  }
  if s.wake.on.is_empty() &&
    s.due == 0 &&
    s.read_at.unwrap_or(0) == 0 &&
    a.waiting.is_empty() {
    return None
  }
  if a.source_at is None && needs_sources(s, log) {
    return Some("scout")
  }
  if now >= a.listen_at &&
    log[a.shared_seen.min(log.length()):].any(e => {
      e
      is {
        "public": {
          "by": String(by),
          "status": "idea"
          | "tool"
          | "report"
          | "replayed",
          ..
        },
        ..
      } &&
      by != s.name
    }) {
    return Some("exchange")
  }
  if now >= a.explore_at {
    Some("explore")
  } else {
    None
  }
}

///|
fn finish_interest(
  s : Life,
  wake : Wake,
  choice : Json,
  entry : Json,
  log : Array[Json],
  now : Int32,
) -> Life {
  guard choice is { "wake": rule, "action": String(action), .. } else {
    return s
  }
  let a = agenda_for(s, log)
  let free = s.reason is ("explore" | "exchange" | "scout")
  // Only a free decision can postpone free exploration. Activity on an
  // existing project may bring it forward without starving other interests.
  let interval = if rule is { "explore_minutes": Number(n, ..), .. } &&
    n.trunc() == n &&
    n >= 1 &&
    n <= 43200 {
    n.to_int().min(EXPLORATION_GAP)
  } else {
    EXPLORATION_GAP
  }
  let source_at = if rule is { "source_minutes": Number(n, ..), .. } &&
    n.trunc() == n &&
    n >= 0 &&
    n <= 43200 {
    Some(if n == 0 { 0 } else { now + n.to_int() })
  } else if wake.on.is_empty() &&
    wake.after_minutes == 0 &&
    a.waiting.is_empty() &&
    !(free && a.active != "" && action == "pass") {
    Some(0)
  } else if s.reason == "scout" || (action == "wiki" && a.source_at != Some(0)) {
    Some(now + 240)
  } else {
    a.source_at
  }
  let updated = if free || s.agenda is None {
    {
      ..a,
      source_at,
      explore_at: now + interval,
      listen_at: now + EXCHANGE_DELAY,
      shared_seen: s.seen,
    }
  } else {
    let next = { ..a, source_at, explore_at: a.explore_at.min(now + interval), }
    if s.reason is ("evidence" | "tool" | "question") {
      { ..next, listen_at: now + EXCHANGE_DELAY, shared_seen: s.seen, }
    } else {
      next
    }
  }
  if free && action == "pass" && a.active != "" {
    return {
      ..s,
      status: "sleeping",
      failures: 0,
      issue: "",
      agenda: Some(updated),
    }
  }
  let id = if entry is { "public": { "id": String(id), .. }, .. } {
    id
  } else {
    a.active
  }
  let parent = if choice is { "parent": String(p), .. } { p } else { "" }
  let mut base = { ..s, agenda: Some(updated), }
  if parent != "" && parent != a.active {
    for item in a.waiting {
      if item.anchor == parent {
        base = swap_interest(s, updated, item)
        break
      }
    }
  }
  if free &&
    id != a.active &&
    (
      parent == "" ||
      (parent != a.active && !a.waiting.any(x => x.anchor == parent))
    ) {
    base = swap_interest(s, updated, {
      anchor: id,
      wake,
      due: 0,
      read_at: Some(0),
    })
  }
  let agenda = base.agenda.unwrap()
  let next = schedule_reading(sleeping(base, wake, now), choice, now)
  { ..next, agenda: Some({ ..agenda, active: id, }), }
}

///|
fn needs_sources(s : Life, log : Array[Json]) -> Bool {
  let mut measured = 0
  for j in 0..<log.length() {
    guard log[log.length() - 1 - j]
      is {
        "public": {
          "by": String(author),
          "day": String(day),
          "status": String(status),
          ..
        },
        ..
      } &&
      author == s.name else {
      continue
    }
    if day != s.day || status is ("leads" | "empty" | "unavailable") {
      return false
    }
    if status is ("tool" | "report" | "replayed" | "reused") {
      measured += 1
    }
    if measured >= 2 {
      return true
    }
  }
  false
}

///|
/// A pass on a shared catalog is one observation per resident, even if
/// many parked subjects' reading clocks expired while the station was down.
/// Keep every topic, explicit timer, direct reply and unread result intact.
fn coalesce_idle(next : Life, choice : Json, now : Int32) -> Life {
  guard choice is { "action": "pass", "wake": Object(rule), .. } &&
    next.reason
    is ("browse"
    | "explore"
    | "scout"
    | "exchange"
    | "seek"
    | "close"
    | "case_update") else {
    return next
  }
  let mut gap = EXPLORATION_GAP
  for key in ["read_minutes", "explore_minutes", "source_minutes"] {
    if rule.get(key) is Some(Number(n, ..)) &&
      n.trunc() == n &&
      n >= 1 &&
      n < gap.to_double() {
      gap = n.to_int()
    }
  }
  { ..next, idle_until: Some(now + gap), }
}

///|
fn repeated_idle(
  s : Life,
  reason : String,
  day : String,
  visible : Array[Json],
  now : Int32,
) -> Bool {
  s.status == "sleeping" &&
  s.day == day &&
  reason is ("browse" | "explore" | "scout" | "exchange" | "seek") &&
  s.idle_until is Some(until) &&
  now < until &&
  !visible[s.seen.min(visible.length()):].any(publication_has_content)
}
