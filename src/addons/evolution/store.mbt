///|
fn digest(text : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(text)))
}

///|
fn now() -> Int64 {
  @env.now().reinterpret_as_int64()
}

///|
async fn dir(path : String) -> Unit {
  @fs.mkdir(path, recursive=true, allow_exist=true, permission=0o700)
}

///|
async fn read(path : String) -> Json {
  @json.parse(@fs.read_file(path).text(), reject_duplicate_keys=true)
}

///|
/// Link identity to exact original bytes. A replay never replaces an earlier result.
async fn seal(path : String, data : Json) -> Unit {
  if @fs.exists(path) {
    guard read(path) == data else { fail("Conflicting record " + path) }
    return
  }
  let tmp = path + "." + now().to_string() + ".tmp"
  @fs.write_file(tmp, data.stringify(), permission=0o600, create_mode=CreateNew)
  defer @async.protect_from_cancel(() => if @fs.exists(tmp) { @fs.remove(tmp) })
  @fs.rename(tmp, path, replace=false)
}

///|
pub async fn command(args : Array[String]) -> Json {
  match args {
    ["gate", root, day, file] => station_meter(root, day, read(file))
    ["drain", root] => drain(root)
    ["circle", root, who, path] => circle_turn(root, who, read(path))
    ["handoff", root, name] => handoff(root, name)
    ["bench", root, domain, watch] => benchmark(root, domain, watch)
    ["domains", root, path] => compare_domain(root, read(path))
    ["pilot", root, seed, manifest] => policy_pilot(root, seed, manifest)
    ["review", root, usage] =>
      study_review(root, if usage == "-" { Json::null() } else { read(usage) })
    ["seal", root, seed] =>
      freeze(root, @fs.read_file(seed).text().trim().to_owned())
    ["select", book, scope, person, task, source] =>
      select_task(book, scope, person, task, read(source))
    ["observe", book, scope, task, source] =>
      observe_task(book, scope, task, read(source))
    ["catalog", book, artifact] => catalog(book, read(artifact))
    ["execute", book, scope, who, task, work] =>
      execute_method(book, scope, who, task, read(work))
    ["plan", book, input] => publish_plan(book, read(input))
    ["evaluate", book, scope] => evaluate_version(book, scope)
    ["sweep", book] => sweep(book)
    ["watch", book] => {
      while true {
        ignore(sweep(book))
        ignore(drain(book))
        @async.sleep(60000)
      }
      Json::null()
    }
    ["settle", book, scope, review] => settle(book, scope, read(review))
    ["individual", root, name] => individual(root, name)
    ["questions", root, pack] => blind_questions(root, pack)
    ["judge", root, pack] => judge_questions(root, pack)
    ["assess", root, pack, path] => assess_questions(root, pack, read(path))
    ["offer", root, pack, id] => offer_question(root, pack, id)
    ["compare", root, pack] => compare_arms(root, pack)
    ["ablate", root, pack, arm, actor] =>
      ablation(root, pack, arm, @json.from_json(@json.parse(actor)))
    ["uptake", root, v, usage] =>
      uptake(
        root,
        v,
        if usage != "-" && read(usage) is { "requestLogs": Array(rows), .. } {
          rows
        } else {
          []
        },
      )
    ["withdraw", root, v, owner, reason] => withdraw(root, v, owner, reason)
    ["nominate", root, v, book] => nominate(root, v, book)
    ["propose", root, log, author] => propose(root, log, author)
    ["transfer", root, version, who, pack] => transfer(root, version, who, pack)
    ["continuity", root] => continuity(root)
    _ => fail("evolution seal ROOT SEED_FILE | continuity ROOT")
  }
}
