///|
async fn withdrawn_ids(root : String) -> Array[String] {
  let file = root + "/commons/withdrawals.json"
  if @fs.exists(file) {
    @json.from_json(read(file))
  } else {
    []
  }
}

///|
/// A shared topic or later fork may quote the original contribution.
/// Hide that lineage without dropping the allocation from the budget.
fn hidden_groups(items : Array[Act], revoked : Array[String]) -> Set[String] {
  let hidden = Set([])
  for act in items {
    if revoked.contains(act.evidence) {
      hidden.insert(act.group)
    }
    if act.action == "split" && hidden.contains(act.group) {
      hidden.insert(act.target)
    }
  }
  hidden
}

///|
fn public_groups(
  items : Array[Act],
  people : Array[String],
  cap : Int32,
  revoked : Array[String],
) -> Json raise {
  let states = circle_state(items, people, cap)
  let hidden = hidden_groups(items, revoked)
  for id in hidden {
    states.remove(id)
  }
  let visible = items.filter(a => {
    !hidden.contains(a.group) &&
    !(a.action == "split" && hidden.contains(a.target))
  })
  let recent = visible[(visible.length() - 18).max(0):].to_owned()
  { "groups": states, "latest": recent }
}

///|
/// This queue contains public acts only. Process one local Book at a time;
/// an invalid decision stays inspectable and cannot block another group.
async fn drain(root : String) -> Json {
  let base = root + "/circles"
  let pool = base + "/pool.json"
  if !@fs.exists(pool) {
    return { "enabled": false }
  }
  let lock = @fs.open(
    base + "/turn.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
  )
  defer lock.close()
  guard lock.try_lock(Exclusive) else { return { "busy": true } }
  // A child may still hold a duplicate descriptor after the command has
  // returned. Release our advisory lock explicitly before closing the file.
  defer lock.unlock()
  let path = base + "/outbox"
  let receipts = base + "/accepted"
  dir(receipts)
  let failed : Array[Json] = []
  let mut count = 0
  let revoked = withdrawn_ids(root)
  let grant = digest(read(pool).stringify())
  if @fs.exists(path) {
    let files = @fs.readdir(path)
    files.sort()
    for f in files {
      if !f.has_suffix(".json") || @fs.exists(receipts + "/" + f) {
        continue
      }
      try {
        let message = read(path + "/" + f)
        guard field(message, "grant") == grant else {
          fail("Changed public group grant")
        }
        let act : Act = @json.from_json(message)
        guard act.id == act.by + "-" + digest(act.evidence) &&
          f == act.id + ".json" &&
          !revoked.contains(act.evidence) else {
          fail("Withdrawn or changed public evidence")
        }
        let status = contribution(root, act)
        seal(receipts + "/" + f, permitted(status, ["shared"]))
        count += 1
      } catch {
        e => failed.push({ "event": f, "reason": e.to_string() })
      }
    }
  }
  let (items, people, cap) = history(root)
  let current = withdrawn_ids(root)
  let public = public_groups(items, people, cap, current)
  guard public is { "groups": Object(states), .. } else {
    fail("Missing board")
  }
  let board : Json = {
    "grant": grant,
    "withdrawals": digest(ToJson::to_json(current).stringify()),
    "public": public,
  }
  let file = base + "/board.json"
  if states.is_empty() && !items.is_empty() {
    if @fs.exists(file) {
      @fs.remove(file)
    }
  } else if !@fs.exists(file) || read(file) != board {
    @fs.write_file(file + ".tmp", board.stringify(), permission=0o600)
    @fs.rename(file + ".tmp", file, replace=true)
  }
  {
    "enabled": true,
    "recorded": count,
    "pending": failed,
    "events": items.length(),
    "groups": states.length(),
  }
}
