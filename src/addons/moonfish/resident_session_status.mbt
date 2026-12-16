///|
/// Count committed pairs from native events, excluding a fork's past.
/// Streaming fragments, unfinished requests and other jobs do not count.
fn local_exchanges(events : Array[Json], inherited : Int32) -> Int32 {
  let mut waiting = false
  let mut count = 0
  for e in events {
    match e {
      { "desc": { "msg": "UserMessage", .. }, .. } => waiting = true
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
  let mut count = 0
  let mut forks = 0
  let mut turns = 0
  for name in research_residents {
    let state = threads(root, name)
    let chats : Array[Json] = []
    for id, head in state.heads {
      let file = thread_home(root, name) +
        "/.moonsuite/products/moonclaw/conversations/" +
        id +
        ".json"
      guard read_daily(file)
        is { "id": String(key), "events": Array(events), .. } &&
        key == id else {
        fail("Missing native session")
      }
      let actual = local_exchanges(events, head.inherited)
      guard actual >= head.turns else {
        fail("Native history shorter than committed journal")
      }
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
    rows.push({ "resident": name, "sessions": chats, "active": state.active })
  }
  {
    "residents": rows,
    "longest": longest,
    "count": count,
    "forks": forks,
    "turns": turns,
  }
}
