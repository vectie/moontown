///|
/// Bind a private resident workspace to the suite's gateway. The session
/// executable checkpoints its answer before returning to the caller.
///
/// ```mbt check
/// async test {
///   let _ = @discovery.session_reply(
///     "/dev/null", "/dev/null", "/dev/null", "/dev/null",
///   ) catch {
///     _ => return
///   }
///   fail("missing gateway")
/// }
/// ```
pub async fn session_reply(
  home : String,
  bin : String,
  workspace : String,
  request : String,
  trace_dir? : String,
  local_gateway? : String,
) -> Json {
  let text = @fs.read_file(request).text()
  let key = digest(text)
  guard @json.parse(text)
    is {
      "model": String(model),
      "action_id": id,
      "mode": mode,
      "previous": previous,
      ..
    } &&
    model.has_prefix("moongate/") else {
    fail("Missing session model")
  }
  let receipt = workspace + "/turns/" + key + ".json"
  if !@fs.exists(receipt) {
    guard configured_gateway(home) is Some(service) else {
      fail("Missing MoonGate")
    }
    let gate = if local_gateway is Some(_) {
      task_gateway(
        service,
        model.strip_prefix("moongate/").unwrap().to_owned(),
        local_gateway,
      )
    } else {
      { ..service, model, }
    }
    let binding = workspace +
      (if local_gateway is Some(_) {
        "/local-route.json"
      } else {
        "/route.json"
      })
    if @fs.exists(binding) {
      guard @json.parse(@fs.read_file(binding).text()) == ToJson::to_json(gate) else {
        fail("Session route changed")
      }
    } else {
      write(binding, ToJson::to_json(gate).stringify())
    }
    bind_gateway(gate, workspace)
    let extra_env : Map[String, String] = Map([])
    if local_gateway is Some(_) && model.has_prefix("moongate/deepseek-") {
      extra_env["MOONCLAW_RESEARCH_PREFIX_CACHE"] = "1"
    }
    if trace_dir is Some(dir) {
      extra_env["MOONCLAW_TRACE_DIR"] = dir
    }
    ignore(@integration.run_checked(bin, [workspace, request], extra_env~))
  }
  let output = @json.parse(@fs.read_file(receipt).text())
  guard output
    is {
      "request": String(hash),
      "model": String(m),
      "action_id": task,
      "previous": p,
      "mode": op,
      "conversation": String(_),
      "turns": Number(n, ..),
      "text": String(reply),
      ..
    } &&
    hash == key &&
    m == model &&
    id == task &&
    previous == p &&
    mode == op &&
    n >= 1 &&
    !reply.trim().is_empty() else {
    fail("Invalid MoonClaw session reply")
  }
  output
}
