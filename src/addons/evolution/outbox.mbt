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
  let path = base + "/outbox"
  let receipts = base + "/accepted"
  dir(receipts)
  let failed : Array[Json] = []
  let mut count = 0
  let withdrawn = root + "/commons/withdrawals.json"
  let revoked : Array[String] = if @fs.exists(withdrawn) {
    @json.from_json(read(withdrawn))
  } else {
    []
  }
  if @fs.exists(path) {
    let files = @fs.readdir(path)
    files.sort()
    for f in files {
      if !f.has_suffix(".json") || @fs.exists(receipts + "/" + f) {
        continue
      }
      try {
        let act : Act = @json.from_json(read(path + "/" + f))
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
  let states = circle_state(items, people, cap)
  let recent = items[(items.length() - 18).max(0):].to_owned()
  let board : Json = {
    "grant": digest(read(pool).stringify()),
    "public": { "groups": states, "latest": recent },
  }
  let file = base + "/board.json"
  if revoked.any(key => items.any(a => a.evidence == key)) {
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
