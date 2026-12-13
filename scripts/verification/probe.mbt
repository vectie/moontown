///|
fn[T : @json.ToJson] j(x : T) -> Json {
  @json.to_json(x)
}

///|
fn field(x : Json, k : String) -> Json {
  guard x is Object(m) else { abort("Expected object " + k) }
  m[k]
}

///|
fn array(x : Json) -> Array[Json] {
  guard x is Array(a) else { abort("Expected array") }
  a
}

///|
fn seq(x : Json, k : String) -> Array[Json] {
  array(field(x, k))
}

///|
fn text(x : Json) -> String {
  guard x is String(s) else { abort("Expected text") }
  s
}

///|
fn set(x : Json, k : String, v : Json) -> Unit {
  guard x is Object(m) else { abort("Expected object") }
  m[k] = v
}

///|
fn encoded(x : Json) -> String {
  x.stringify(escape_slash=false)
}

///|
fn pretty(x : Json) -> Bytes {
  @utf8.encode(x.stringify(indent=2, escape_slash=false) + "\n")
}

///|
fn read(p : String) -> Bytes raise {
  @fs.read_file_to_bytes(p)
}

///|
fn decode(b : Bytes) -> String raise {
  @utf8.decode(b[:])
}

///|
fn parse(b : Bytes) -> Json raise {
  @json.parse(decode(b), reject_duplicate_keys=true)
}

///|
fn digest(raw : Bytes) -> String {
  @hex.encode(Bytes::from_array(@crypto.sha256(raw)[:])[:])
}

///|
fn sha(path : String) -> String raise {
  digest(read(path))
}

///|
fn fingerprint(path : String) -> Json raise {
  let data = read(path)
  { "digest": j("sha256:" + digest(data)), "size_bytes": j(data.length()) }
}

///|
fn hashes(dir : String, names~ : Bool = false) -> Map[String, String] raise {
  let result = Map([])
  for name in @fs.read_dir(dir) {
    let path = dir + "/" + name
    if @fs.is_file(path) {
      result[if names { name } else { path }] = sha(path)
    }
  }
  result
}

///|
fn mkdir(path : String) -> Unit raise {
  if path == "" || @fs.path_exists(path) {
    return
  }
  if path.rev_find("/") is Some(i) {
    mkdir(path[:i].to_owned())
  }
  @fs.create_dir(path)
}

///|
struct Probe {
  task : String
  binary : String
  root : String
  source : String
  extra : String
  results : Array[Json]
  inputs : Map[String, String]
}

///|
fn Probe::save(self : Probe, name : String, b : Bytes) -> String raise {
  let path = self.root + "/" + name
  @fs.write_bytes_to_file(path, b)
  self.inputs[name] = digest(b)
  path
}

///|
fn Probe::json(self : Probe, name : String, data : Json) -> String raise {
  self.save(name, pretty(data))
}

///|
fn Probe::report(
  self : Probe,
  value : Json,
  name~ : String = "RESULTS.json",
) -> Unit raise {
  for file, hash in self.inputs {
    assert_eq(sha(self.root + "/" + file), hash, msg=file)
  }
  @fs.write_bytes_to_file(self.root + "/" + name, pretty(value))
  println(
    self.task +
    " passed " +
    self.results.length().to_string() +
    " checks. Evidence in " +
    self.root,
  )
}

///|
async fn Probe::fifo(self : Probe, name : String) -> String {
  let path = self.root + "/" + name
  guard @process.run("mkfifo", [path]) == 0 else { fail("Cannot create FIFO") }
  path
}

///|
async fn Probe::link(self : Probe, name : String, target : String) -> String {
  let path = self.root + "/" + name
  @afs.symlink(target~, path)
  path
}

///|
async fn Probe::run(
  self : Probe,
  label : String,
  args : Array[String],
  ok~ : Bool = true,
  table~ : Bool = false,
) -> Bytes {
  let bin = if table { self.extra } else { self.binary }
  let timeout = match self.task {
    "goal-effort" | "goal-table" | "table-zones" => 30000
    "goal-stagger" => 20000
    _ => 10000
  }
  let (code, output, error) = @async.with_timeout(timeout, () => {
    @process.collect_output(bin, args)
  })
  let out = output.binary()
  let err = error.binary()
  let prefix = self.root + "/" + label
  @fs.write_bytes_to_file(prefix + ".stdout", out)
  @fs.write_bytes_to_file(prefix + ".stderr", err)
  guard code == (if ok { 0 } else { 1 }) else {
    fail(label + " exit " + code.to_string() + " " + error.text())
  }
  if !ok {
    guard out.length() == 0 && err.length() > 0 else {
      fail(label + " expected an isolated diagnostic")
    }
  }
  if ok && self.task == "goal-effort" && err.length() != 0 {
    fail(label + " unexpected stderr")
  }
  if ok &&
    ["goal-merge", "goal-outlook"].contains(self.task) &&
    out.length() == 0 {
    fail(label + " expected stdout")
  }
  let row : Json = match self.task {
    "goal-merge" | "goal-outlook" =>
      { "case": j(label), "exit_code": j(code), "passed": true }
    "goal-stagger" =>
      { "name": j(label), "exit": j(code), "stdout_bytes": j(out.length()) }
    "goal-effort" =>
      {
        "case": j(label),
        "exit": j(code),
        "passed": true,
        "stdout_sha256": j(digest(out)),
      }
    "goal-table" =>
      { "case": j(label), "exit": j(code), "stdout_sha256": j(digest(out)) }
    _ => { "case": j(label), "exit": j(code), "passed": true }
  }
  self.results.push(row)
  out
}
