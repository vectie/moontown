///|
async fn lock_dir(root : String) -> @fs.File {
  @fs.mkdir(root, recursive=true, permission=0o700, allow_exist=true)
  let file = @fs.open(
    root + "/factory.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
    permission=0o600,
  )
  guard file.try_lock(Exclusive) else {
    file.close()
    fail("Another factory review is active")
  }
  file
}

///|
async fn write_atomic(path : String, content : String) -> Unit {
  let temp = path + ".tmp"
  @fs.write_file(
    temp,
    content,
    create_mode=CreateOrTruncate,
    permission=0o600,
    sync=Full,
  )
  @fs.rename(temp, path, replace=true)
}

///|
priv struct Receipt {
  archive : String
  feedback : String
  body : Json
  review : @floor.Review
  raw : String
}

///|
/// Use exact UTF-8 and a case-sensitive identity even on a case-insensitive
/// volume. One digest input is a pair of restricted ASCII ids, never a path.
async fn prepare(path : String, root : String) -> Receipt {
  guard @fs.kind(path, follow_symlink=false) is Regular &&
    @fs.file_size(path) <= @floor.MAX_BYTES.to_int64() else {
    fail("Choose a regular UTF-8 run file up to 8 MiB")
  }
  let raw = @utf8.decode(@fs.read_file(path).binary())
  let review = @floor.review(raw)
  let key = review.factory.id + "/" + review.run.run_id
  let name = @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(key))) +
    ".json"
  let archive = root + "/runs/" + name
  let feedback = root + "/outbox/" + name
  if @fs.exists(archive) && @fs.read_file(archive).text() != raw {
    fail("Run id already has different evidence; submit a new run id")
  }
  { archive, feedback, review, raw, body: review.feedback(), }
}

///|
/// The archived input is the commit point. Replaying it repairs any missing
/// projection after an interruption between the two renames.
async fn publish(item : Receipt, root : String) -> Unit {
  for dir in ["runs", "outbox"] {
    @fs.mkdir(root + "/" + dir, permission=0o700, allow_exist=true)
  }
  if !@fs.exists(item.archive) {
    write_atomic(item.archive, item.raw)
  }
  write_atomic(item.feedback, item.body.stringify())
}
