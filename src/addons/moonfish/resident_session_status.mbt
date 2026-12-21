///|
/// Count committed pairs from native events, excluding a fork's past.
/// Streaming fragments, unfinished requests and other jobs do not count.
fn local_exchanges(events : Array[Json], inherited : Int32) -> Int32 {
  let mut waiting = false
  let mut count = 0
  for e in events {
    match e {
      { "desc": { "msg": "UserMessage", .. }, .. } => waiting = true
      { "desc": { "msg": "AssistantMessage", "tool_calls": [_, ..], .. }, .. } =>
        ()
      { "desc": { "msg": "AssistantMessage", .. }, .. } if waiting => {
        count += 1
        waiting = false
      }
      _ => ()
    }
  }
  (count - inherited).max(0)
}

///|
/// An on-demand census. Idle residents do not scan transcripts.
async fn session_status(root : String) -> Json {
  let rows : Array[Json] = []
  let mut longest = 0
  let mut exchanges = 0
  let mut longest_native = 0
  let mut context = 0
  let mut detached = 0
  let mut seen = 0
  let mut unavailable = 0
  let mut count = 0
  let mut forks = 0
  let mut turns = 0
  for name in research_residents {
    let state = threads(root, name)
    let chats : Array[Json] = []
    let pending = detached_replies(root, name, state)
    detached += pending.length()
    exchanges += pending.length()
    if !pending.is_empty() {
      longest_native = longest_native.max(1)
    }
    for reply in pending {
      if reply is { "inherited": Number(n, ..), .. } {
        context = context.max(1 + n.to_int())
      }
    }
    for id, head in state.heads {
      let file = thread_home(root, name) +
        "/.moonsuite/products/moonclaw/conversations/" +
        id +
        ".json"
      if !@fs.exists(file) && head.receipt is Some(_) {
        ignore(book_question(root, name, head))
        unavailable += 1
        turns += head.turns
        count += 1
        if head.origin != "" {
          forks += 1
        }
        longest = longest.max(head.turns)
        chats.push({
          "id": id,
          "turns": head.turns,
          "inherited": head.inherited,
          "parent": head.origin,
          "next": head.next,
          "model_replies": Json::null(),
          "archived": true,
        })
        continue
      }
      guard read_daily(file)
        is { "id": String(key), "events": Array(events), .. } &&
        key == id else {
        fail("Missing native session")
      }
      let actual = local_exchanges(events, head.inherited)
      guard actual >= head.turns else {
        fail("Native history shorter than committed journal")
      }
      seen += head.turns
      exchanges += actual
      longest_native = longest_native.max(actual)
      context = context.max(actual + head.inherited)
      longest = longest.max(head.turns)
      turns += head.turns
      count += 1
      if head.origin != "" {
        forks += 1
      }
      chats.push({
        "id": id,
        "turns": head.turns,
        "model_replies": actual,
        "inherited": head.inherited,
        "parent": head.origin,
        "next": head.next,
      })
    }
    rows.push({
      "resident": name,
      "sessions": chats,
      "active": state.active,
      "detached": pending.length(),
    })
  }
  {
    "residents": rows,
    "longest": longest,
    "native_exchanges": exchanges,
    "longest_native": longest_native,
    "native_sessions": count - unavailable + detached,
    "not_indexed": detached,
    "uncommitted_exchanges": exchanges - seen,
    "longest_with_parent": context,
    "archived": unavailable,
    "count": count,
    "forks": forks,
    "turns": turns,
  }
}
