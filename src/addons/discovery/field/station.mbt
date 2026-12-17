///|
fn hash(s : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(s)))
}

///|
/// Drive a finite research clock. Completed ticks are re-executed against
/// their own frozen inputs with offline callbacks. Only the next tick can
/// see the previous public answers. A target is absolute across restarts.
/// ```moonbit nocheck
/// let entries = @field.station(path, 2, 0, false, open_round)
/// ```
pub async fn station(
  root : String,
  target : Int32,
  delay_ms : Int32,
  verify : Bool,
  open_round : async (Int32, Bool) -> Habitat,
) -> Array[Entry] {
  guard root.has_prefix("/") &&
    target is (1..<=32) &&
    delay_ms is (0..<=86400000) else {
    fail("Invalid station budget or path")
  }
  if verify {
    guard @fs.exists(root + "/round-\{target}.json") else {
      fail("Incomplete station")
    }
  }
  @fs.mkdir(root, recursive=true, permission=0o700, allow_exist=true)
  let lock = @fs.open(
    root + "/station.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
    permission=0o600,
  )
  defer lock.close()
  guard lock.try_lock(Exclusive) else { fail("Station already active") }
  let history = []
  let mut previous = ""
  let mut fresh = false
  for n in 1..<=target {
    let path = root + "/round-\{n}.json"
    let frozen = @fs.exists(path)
    if !frozen {
      guard !verify && !@fs.exists(root + "/round-\{n+1}.json") else {
        fail("Missing frozen round")
      }
      if fresh && delay_ms > 0 {
        @async.sleep(delay_ms)
      }
      guard !@fs.exists(root + "/PAUSE") else {
        fail("Station paused before round \{n}")
      }
      fresh = true
    }
    let h = open_round(n, frozen)
    let (entries, mayor) = advance(h, history, n)
    let output : Json = {
      "contract": "moontown.field-round.v1",
      "round": n,
      "previous": previous,
      "version": h.version,
      "catalog_sha256": hash(h.catalog.stringify()),
      "residents": h.members.map(m => m.0),
      "entries": entries,
      "mayor": mayor,
    }
    let raw = output.stringify(indent=2)
    if frozen {
      guard @fs.read_file(path).text() == raw else {
        fail("Station replay mismatch in round \{n}")
      }
    } else {
      @fs.write_file(path + ".part", raw, permission=0o600)
      @fs.rename(path + ".part", path, replace=false)
    }
    previous = hash(raw)
    history.append(entries)
  }
  history
}
