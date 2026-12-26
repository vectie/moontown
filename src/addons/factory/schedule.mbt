///|
#derive(FromJson, ToJson)
priv struct Schedule {
  paused : Bool
  remaining : Int32
  active : String?
  last : String
}

///|
async fn load(root : String) -> Schedule {
  let state : Schedule = @json.from_json(
    @json.parse(
      @fs.read_file(root + "/schedule.json").text(),
      reject_duplicate_keys=true,
    ),
  )
  guard state.remaining >= 0 && state.remaining <= 128 else {
    fail("Invalid factory budget")
  }
  if state.active is Some(name) {
    guard name.has_suffix(".json") &&
      !name.contains("/") &&
      !name.contains("\\") else {
      fail("Invalid pending filename")
    }
  }
  state
}

///|
async fn save(root : String, state : Schedule) -> Json {
  let body = ToJson::to_json(state)
  write_atomic(root + "/schedule.json", body.stringify())
  body
}

///|
/// Reserve one attempt before touching the file so interruptions resume
/// the same work. A failed validation has a finite cost and visible recovery.
async fn tick(root : String) -> String? {
  guard @fs.exists(root + "/schedule.json") else { return None }
  let lock = lock_dir(root)
  defer lock.close()
  defer lock.unlock()
  let state = load(root)
  guard !state.paused else { return None }
  let inbox = root + "/inbox/"
  let current = if state.active is Some(_) {
    state
  } else {
    guard state.remaining > 0 else { return None }
    guard @fs.readdir(inbox, sort=true)
      .iter()
      .find_first(s => s.has_suffix(".json"))
      is Some(name) else {
      return None
    }
    let entry = { ..state, active: Some(name), remaining: state.remaining - 1, }
    ignore(save(root, entry))
    entry
  }
  let name = current.active.unwrap()
  let input = inbox + name
  let detail = if !@fs.exists(input) {
    "Missing pending input " +
    name +
    ". Check the archive and submit again if needed."
  } else {
    let receipt = prepare(input, root) catch {
      e => {
        let reason = "Review failed for \{name}: \{e}. Correct and resubmit."
        let mut suffix = ""
        let mut attempt = 0
        while @fs.exists(input + suffix + ".rejected") {
          attempt += 1
          suffix = "." + attempt.to_string()
        }
        write_atomic(input + suffix + ".error", reason)
        @fs.rename(input, input + suffix + ".rejected", replace=false)
        ignore(save(root, { ..current, active: None, last: reason, }))
        return Some(reason)
      }
    }
    publish(receipt, root)
    let run = receipt.review.run
    let result = "\{run.factory_id}/\{run.run_id}: \{receipt.review.findings.length()} exceptions. Feedback: " +
      receipt.feedback
    guard @fs.read_file(input).text() == receipt.raw else {
      let warning = result +
        ". Inbox file changed during replay. Left the newer copy for the next tick."
      ignore(save(root, { ..current, active: None, last: warning, }))
      return Some(warning)
    }
    @fs.remove(input)
    result
  }
  ignore(save(root, { ..current, active: None, last: detail, }))
  Some(detail)
}

///|
/// An optional town tick consumes one run when a budget has been configured.
pub fn addon() -> @town_host.Addon {
  Tick("factory", ctx => {
    let root = @storage.artifact_for_snapshot(ctx.snapshot_path, "factory")
    let result = tick(root) catch { e => Some("Factory tick failed: \{e}") }
    match result {
      Some(detail) =>
        [
          @core.TownEvent::new(
            id="factory-\{ctx.sequence}",
            kind="factory",
            detail~,
          ),
        ]
      None => []
    }
  })
}

///|
/// Direct review, or bounded inbox processing via the optional tick addon.
/// ```mbt check
/// async test {
///   assert_eq(@factory.command(["tick", "/no-configured-factory"]), "null")
/// }
/// ```
pub async fn command(args : Array[String]) -> String {
  if args is ["root"] {
    return @storage.artifact_for_snapshot(
      @storage.default_snapshot_path(),
      "factory",
    )
  }
  guard args.length() >= 2 else {
    fail(
      "Expected RUN.json ROOT or watch ROOT BUDGET | tick/pause/resume/status ROOT",
    )
  }
  let root = args[1]
  if args is ["tick", _] {
    return tick(root)
      .map(s => ToJson::to_json(s))
      .unwrap_or(Json::null())
      .stringify()
  }
  let lock = lock_dir(root)
  defer lock.close()
  defer lock.unlock()
  let result = match args {
    ["watch", _, count] => {
      let remaining = @string.parse_int(count)
      guard remaining >= 1 && remaining <= 128 else {
        fail("Choose 1 to 128 attempts")
      }
      @fs.mkdir(root + "/inbox", permission=0o700, allow_exist=true)
      let last = if @fs.exists(root + "/schedule.json") {
        let state = load(root)
        guard state.active is None else {
          fail("Finish pending work with tick first")
        }
        state.last
      } else {
        ""
      }
      save(root, { paused: false, remaining, active: None, last, })
    }
    ["pause", _] => save(root, { ..load(root), paused: true, })
    ["resume", _] => save(root, { ..load(root), paused: false, })
    ["status", _] => ToJson::to_json(load(root))
    [path, _] => {
      let item = prepare(path, root)
      publish(item, root)
      item.body
    }
    _ =>
      fail(
        "Expected RUN.json ROOT or watch ROOT BUDGET | tick/pause/resume/status ROOT",
      )
  }
  result.stringify()
}
