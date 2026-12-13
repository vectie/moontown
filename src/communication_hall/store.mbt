///|
pub fn root_path() -> String {
  @storage.moontown_product_state_dir() + "/communication-halls"
}

///|
fn session_path(root : String, building : String, id : String) -> String raise {
  guard valid_id(building) && valid_id(id) else {
    fail("Invalid communication hall identity")
  }
  root + "/" + building + "/" + id + ".json"
}

///|
async fn read_session(
  path : String,
  building : String,
  id : String,
) -> HallSession {
  guard @fs.kind(path, follow_symlink=false) is Regular else {
    fail("The communication session is not a regular file")
  }
  let session : HallSession = @json.from_json(
    @json.parse(@fs.read_file(path).text()),
  )
  guard session.schema == hall_schema &&
    session.building_id == building &&
    session.id == id else {
    fail("The communication session does not match its file")
  }
  session
}

///|
pub async fn load(
  building : String,
  id : String,
  root~ : String = root_path(),
) -> HallSession? {
  let path = session_path(root, building, id)
  if !@fs.exists(path) {
    return None
  }
  guard @fs.kind(root + "/" + building, follow_symlink=false) is Directory else {
    fail("Invalid communication hall directory")
  }
  Some(read_session(path, building, id))
}

///|
pub async fn list(
  building : String,
  root~ : String = root_path(),
) -> Array[Json] {
  guard valid_id(building) else { fail("Invalid communication building") }
  let folder = root + "/" + building
  if !@fs.exists(folder) {
    return []
  }
  guard @fs.kind(folder, follow_symlink=false) is Directory else {
    fail("Invalid communication hall directory")
  }
  let directory = @fs.opendir(folder)
  defer directory.close()
  let names = directory.read_all()
  names.sort_by((a, b) => b.compare(a))
  let result : Array[Json] = []
  for name in names {
    guard name.has_suffix(".json") else { continue }
    let id = name[:name.length() - 5].to_owned()
    guard valid_id(id) else { continue }
    result.push(summary(read_session(folder + "/" + name, building, id)))
  }
  result
}

///|
/// Hold the workspace lock across prefix verification and the atomic replace.
pub async fn publish(
  session : HallSession,
  root~ : String = root_path(),
) -> Int32 {
  validate(session)
  let path = session_path(root, session.building_id, session.id)
  @support.ensure_parent_directory(path)
  guard @fs.kind(root + "/" + session.building_id, follow_symlink=false)
    is Directory else {
    fail("Invalid communication hall directory")
  }
  let lock = open_session_lock(path)
  defer lock.close()
  defer lock.unlock()
  if @fs.exists(path) {
    let old = read_session(path, session.building_id, session.id)
    validate_extension(old, session)
    if old == session {
      return session.events.length()
    }
  }
  write_session(path, session)
}

///|
async fn open_session_lock(path : String) -> @fs.File {
  let lock = @fs.open(
    path + ".lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
    permission=0o600,
  )
  errdefer lock.close()
  lock.lock(Exclusive)
  lock
}

///|
async fn write_session(path : String, session : HallSession) -> Int32 {
  let pending = path + ".next"
  @fs.write_file(
    pending,
    ToJson::to_json(session).stringify() + "\n",
    create_mode=CreateOrTruncate,
    permission=0o600,
    sync=Full,
  )
  @fs.rename(pending, path, replace=true)
  session.events.length()
}

///|
/// An exact retry remains safe even after other producers add newer messages.
pub async fn append(
  building : String,
  id : String,
  after : Int32,
  events : Array[HallEvent],
  root~ : String = root_path(),
) -> Int32 {
  let path = session_path(root, building, id)
  guard @fs.kind(root + "/" + building, follow_symlink=false) is Directory else {
    fail("Invalid communication hall directory")
  }
  let lock = open_session_lock(path)
  defer lock.close()
  defer lock.unlock()
  let old = read_session(path, building, id)
  let count = old.events.length()
  guard after >= 0 && after <= count else {
    fail("Invalid communication cursor")
  }
  if events.length() <= count - after &&
    events == old.events[after:after + events.length()].iter().to_array() {
    return count
  }
  guard after == count && old.state == "live" else {
    fail("The communication cursor changed or the session was archived")
  }
  let next = { ..old, events: old.events + events, }
  validate(next)
  write_session(path, next)
}
