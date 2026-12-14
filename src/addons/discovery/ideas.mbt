///|
/// The operator authorizes one source for either a peer or the local circle.
/// Only the named raw page is shared. Other Book content stays private.
#derive(ToJson, FromJson)
priv struct Keeper {
  book_id : String
  workspace_root : String
  source : String
  share_with : String
}

///|
#derive(ToJson, FromJson)
priv struct Observation {
  book_id : String
  path : String
  sha256 : String
  text : String
}

///|
#derive(ToJson)
priv struct Inquiry {
  receiver : String
  observations : Array[Observation]
}

///|
#derive(Eq, ToJson, FromJson)
priv struct Work {
  key : String
  receiver : String
  mode : String
  stage : String
  attempts : Int32
  pid : Int32
  receipt : String
  parent : String?
  response : String?
}

///|
#derive(ToJson, FromJson)
priv struct Journal {
  keepers : Array[Keeper]
  circle : Map[String, Int64]?
  learners : Map[String, Learner]?
  study : Study?
  mut gateway : Gateway?
  limit : Int32
  paused : Bool
  last : Array[String]
  work : Array[Work]
}

///|
fn digest(text : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(text)))
}

///|
fn Inquiry::key(self : Inquiry, keepers : Array[Keeper]) -> String {
  "idea-" + digest(ToJson::to_json(("discovery-v1", keepers, self)).stringify())
}

///|
/// Let each changed author read its own evidence independently. A peer can
/// open another branch from the same change, without seeing that author's answer.
fn branches(
  previous : Array[String],
  current : Array[Observation],
) -> Array[Inquiry] {
  let result : Array[Inquiry] = []
  for i, item in current {
    if previous[i] != item.sha256 && !item.text.trim().is_empty() {
      result.push({ receiver: item.book_id, observations: [item], })
    }
  }
  for i, item in current {
    let peer = current[1 - i]
    if previous[i] != item.sha256 &&
      !item.text.trim().is_empty() &&
      !peer.text.trim().is_empty() &&
      item.text.trim() != peer.text.trim() {
      result.push({ receiver: peer.book_id, observations: [peer, item], })
    }
  }
  result
}

///|
async fn observe(
  keepers : Array[Keeper],
  catalog : String,
) -> Array[Observation] {
  guard keepers.length() == 2 &&
    keepers[0].book_id != keepers[1].book_id &&
    keepers[0].workspace_root != keepers[1].workspace_root else {
    fail("Discovery needs two distinct Books")
  }
  guard @moonbook.load_catalog_file(catalog) is Some(entries) else {
    fail("Missing Book catalog")
  }
  let result = []
  for i, k in keepers {
    guard k.share_with == keepers[1 - i].book_id else {
      fail("Missing partner grant")
    }
    result.push(read_page(k, entries, 16384))
  }
  result
}

///|
async fn read_page(
  k : Keeper,
  entries : Array[@moonbook.BookCatalogEntry],
  maximum : Int32,
) -> Observation {
  guard @moonbook.find_catalog_entry(entries, k.book_id) is Some(entry) &&
    entry.workspace_root == k.workspace_root &&
    @fs.realpath(entry.workspace_root) == entry.workspace_root &&
    @fs.exists(entry.workspace_root + "/wiki/index.md") else {
    fail("Check Book binding and sharing grant for " + k.book_id)
  }
  guard @material_watch_plan.relative_path(k.source) &&
    k.source.has_prefix("raw/") else {
    fail("Only explicit raw/ files may supply discovery evidence")
  }
  let path = k.workspace_root + "/" + k.source
  guard @fs.realpath(path) == path &&
    @fs.kind(path) == Regular &&
    @fs.file_size(path) <= maximum.to_int64() else {
    fail("Use a regular, non-linked UTF-8 source of at most \{maximum} bytes")
  }
  let bytes = @fs.read_file(path).binary()
  let text = @utf8.decode(bytes)
  guard @utf8.encode(text) == bytes && bytes.length() <= maximum else {
    fail("Expected a small UTF-8 source")
  }
  Observation::{
    book_id: k.book_id,
    path: k.source,
    sha256: digest(text),
    text,
  }
}
