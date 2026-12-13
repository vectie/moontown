///|
let max_zip : Int32 = 12 * 1024 * 1024

///|
let max_storage : Int32 = 1024 * 1024 * 1024

///|
#derive(ToJson, FromJson)
struct Revision {
  id : String
  size : Int32
  files : Int32
}

///|
#derive(ToJson, FromJson)
struct Site {
  id : String
  owner : String
  name : String
  published : String
  revisions : Array[Revision]
}

///|
struct Preview {
  site : String
  revision : String
  expires : Int64
}

///|
struct State {
  portal_origin : String
  portal_host : String
  site_suffix : String
  publisher_scheme : String
  publisher_port : String
  identity_url : String
  dir : String
  ui_dir : String
  lock : @async.Mutex
  upload : @async.Mutex
  catalog : Map[String, Site]
  tickets : Map[String, Preview]
  preview_sessions : Map[String, Preview]
  mut used : Int32
}

///|
fn digest(bytes : Bytes) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(bytes))
}

///|
async fn token() -> String {
  let source = @fs.open("/dev/urandom", mode=ReadOnly)
  defer source.close()
  @crypto.bytes_to_hex_string(source.read_exactly(24))
}

///|
fn valid_hex(value : String, size : Int32) -> Bool {
  value.length() == size && value.all(c => c is ('0'..<='9' | 'a'..<='f'))
}

///|
fn State::url(self : State, prefix : String, id : String) -> String {
  self.publisher_scheme +
  "://" +
  prefix +
  id +
  "." +
  self.site_suffix +
  self.publisher_port +
  "/"
}

///|
fn State::owned(self : State, owner : String, id : String) -> Site? {
  self.catalog.get(id).filter(site => site.owner == owner)
}

///|
fn State::card(self : State, site : Site) -> Json {
  {
    "id": site.id,
    "name": site.name,
    "published": site.published,
    "url": if site.published.is_empty() {
      ""
    } else {
      self.url("s-", site.id)
    },
    "revisions": @json.ToJson::to_json(site.revisions),
  }
}

///|
async fn write_atomic(path : String, bytes : &@io.Data) -> Unit {
  @fs.write_file(path + ".tmp", bytes, permission=0o600, sync=Full)
  @fs.rename(path + ".tmp", path, replace=true)
}

///|
async fn State::commit(self : State, site : Site) -> Unit {
  // State changes become visible to readers only after the durable pointer moves.
  let entries = self.catalog.copy()
  entries[site.id] = site
  write_atomic(
    self.dir + "/sites.json",
    @json.ToJson::to_json(entries).stringify(),
  )
  self.catalog[site.id] = site
}

///|
fn State::revision_path(self : State, id : String, revision : String) -> String {
  self.dir + "/content/" + id + "-" + revision
}

///|
async fn State::upload_zip(
  self : State,
  owner : String,
  name : String,
  site_id : String,
  zip : Bytes,
) -> Site {
  let revision_id = digest(zip)
  let bundle = unpack(zip)
  self.lock.acquire()
  defer self.lock.release()
  let site = if site_id.is_empty() {
    let owned = self.catalog
      .values()
      .filter(site => site.owner == owner)
      .collect()
    if owned.iter().filter(site => site.name == name).next() is Some(existing) {
      guard existing.revisions.any(revision => revision.id == revision_id) else {
        raise Failure("site_name_exists")
      }
      return existing
    }
    guard owned.length() < 8 && self.catalog.length() < 500 else {
      raise Failure("site_limit")
    }
    { id: token(), owner, name, published: "", revisions: [], }
  } else {
    guard self.owned(owner, site_id) is Some(site) else {
      raise Failure("not_found")
    }
    site
  }
  if site.revisions.any(revision => revision.id == revision_id) {
    return site
  }
  guard site.revisions.length() < 10 else { raise Failure("version_limit") }
  guard self.used + bundle.data.length() <= max_storage else {
    raise Failure("storage_limit")
  }
  let index : Map[String, Json] = Map([])
  for asset in bundle.assets {
    index[asset.path] = @json.ToJson::to_json(
      (asset.start, asset.end, asset.mime),
    )
  }
  let entry = self.revision_path(site.id, revision_id)
  let updated = {
    ..site,
    revisions: [
      ..site.revisions,
      {
        id: revision_id,
        size: bundle.data.length(),
        files: bundle.assets.length(),
      },
    ],
  }
  @async.protect_from_cancel(() => {
    errdefer @async.protect_from_cancel(() => {
      for suffix in [".bin", ".json", ".bin.tmp", ".json.tmp"] {
        if @fs.exists(entry + suffix) {
          @fs.remove(entry + suffix) catch {
            _ => ()
          }
        }
      }
    })
    write_atomic(entry + ".bin", bundle.data)
    write_atomic(entry + ".json", Json::object(index).stringify())
    self.commit(updated)
    self.used += bundle.data.length()
  })
  updated
}

///|
async fn State::publish(
  self : State,
  owner : String,
  site_id : String,
  revision : String,
  expected : String,
) -> Site {
  self.lock.acquire()
  defer self.lock.release()
  guard self.owned(owner, site_id) is Some(site) &&
    site.revisions.any(item => item.id == revision) else {
    raise Failure("not_found")
  }
  if site.published == revision {
    return site
  }
  guard site.published == expected else { raise Failure("version_changed") }
  let updated = { ..site, published: revision, }
  @async.protect_from_cancel(() => self.commit(updated))
  updated
}
