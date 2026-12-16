///|
/// Run an isolated JSON-only research question through the suite's configured
/// MoonGate. Reuse MoonClaw's packet identity across restarts. The caller
/// seals the question and the route before requesting a completion.
///
/// ```mbt check
/// async test {
///   let unavailable = @discovery.independent_question(
///     "/dev/null", "/dev/null", "Return JSON", "/dev/null",
///   ) catch {
///     _ => return
///   }
///   fail(unavailable.stringify())
/// }
/// ```
pub async fn independent_question(
  home : String,
  dir : String,
  question : String,
  route_lock : String,
  source_reply~ : Bool = false,
  task_model? : String,
  coding~ : Bool = false,
  trace_dir? : String,
) -> Json {
  guard configured_gateway(home) is Some(default_gate) else {
    fail("Configure a MoonGate model in the discovery home")
  }
  let gate : Gateway = match task_model {
    None => default_gate
    Some(slug) => {
      guard slug.has_prefix("gpt-") &&
        slug.length() > 4 &&
        slug
        .iter()
        .all(c => c is ('a'..<='z' | 'A'..<='Z' | '0'..<='9' | '.' | '-' | '_')) else {
        fail("Invalid task model")
      }
      { url: default_gate.url, model: "moongate/" + slug, }
    }
  }
  let binding = ToJson::to_json(gate).stringify()
  if @fs.exists(route_lock) {
    guard @fs.read_file(route_lock).text() == binding else {
      fail("Study model or route changed")
    }
  } else {
    @fs.write_file(route_lock, binding, permission=0o600, create_mode=CreateNew)
  }
  let skills = ["skills/oneoff/SKILL.md"]
  let guide = if coding {
    let snapshot = dir + "/moonbit-agent-guide.md"
    if !@fs.exists(snapshot) {
      let src = @env.get_env_var("MOONTOWN_MOONBIT_GUIDE").unwrap_or(
        @env.get_env_var("HOME").unwrap_or("") +
        "/.codex/skills/moonbit/moonbit-agent-guide/SKILL.md",
      )
      let body = @fs.read_file(src).text()
      guard body.contains("name: moonbit-agent-guide") else {
        fail("Missing MoonBit coding guide")
      }
      write(snapshot, body)
    }
    @fs.read_file(snapshot).text()
  } else {
    ""
  }
  let salt = if task_model is Some(_) {
    "\n" + binding + "\n" + digest(guide)
  } else {
    ""
  }
  let key = "study-" + digest(dir + "\n" + question + salt)[:32].to_owned()
  let workspace = dir + "/workspace"
  @fs.mkdir(
    workspace + "/skills/oneoff",
    recursive=true,
    allow_exist=true,
    permission=0o700,
  )
  write(
    workspace + "/skills/oneoff/SKILL.md",
    "Use only the supplied evidence. No tools. Return JSON.",
  )
  @fs.mkdir(workspace + "/input", allow_exist=true, permission=0o700)
  write(
    workspace + "/input/boundary.txt",
    "All observations are provided in the request. Unobserved outcomes are unknown.",
  )
  if coding {
    @fs.mkdir(
      workspace + "/skills/moonbit-agent-guide",
      recursive=true,
      allow_exist=true,
      permission=0o700,
    )
    let skill = "skills/moonbit-agent-guide/SKILL.md"
    write(workspace + "/" + skill, guide)
    skills.push(skill)
  }
  let packet = @moonclaw.ExternalProposalPacket::new(
    packet_id=key,
    title="Independent inquiry",
    summary="Study one frozen observation",
    request_text=question,
    profile="town_discovery",
    output_contract="One JSON object",
    context_pages=["input/boundary.txt"],
    skill_paths=skills,
  )
  let path = dir + "/packet.json"
  let body = ToJson::to_json(packet).stringify()
  if @fs.exists(path) && @fs.read_file(path).text() != body {
    fail("Changed study packet")
  }
  write(path, body)
  route(gate, workspace, key)
  write(
    workspace + "/moonclaw.jobs.json",
    profile(false, gate.model, independent=true).stringify(),
  )
  let store = dir + "/store"
  let receipt = @moonclaw.start_oneoff(
    path,
    moonclaw_root=@env.get_env_var("MOONTOWN_MOONCLAW_ROOT").unwrap_or(
      "../moonclaw",
    ),
    home=workspace,
    cwd=workspace,
    store_home=store,
    trace_dir?,
  )
  let run = "run-oneoff-" + key
  guard receipt.packet_id == key && receipt.run_id == run else {
    fail("Wrong MoonClaw assignment")
  }
  for _ in 0..<420 {
    let state = @moonclaw.poll_run(
      key,
      run,
      home=store,
      cwd=workspace,
      detect_orphan=false,
    )
    if state.status == Failed {
      fail("MoonClaw failed " + key)
    }
    if state.status == Completed {
      let output = job_dir(workspace, key)
      guard model_matches(output, gate) else { fail("Unverified model route") }
      let text = @fs.read_file(output + "/report.md").text().trim().to_owned()
      guard !text.is_empty() else { fail("Empty MoonClaw study report") }
      // A source-bearing draft includes escaped code, examples and the
      // research question. Leave ordinary discussion at its original limit.
      let limit = if source_reply { 16384 } else { 4096 }
      guard text.length() <= limit else { fail("No bounded model response") }
      return {
        "model": gate.model,
        "run": run,
        "prompt": digest(question),
        "text": text,
      }
    }
    @async.sleep(500)
  }
  fail("Inspect pending MoonClaw run " + run)
}
