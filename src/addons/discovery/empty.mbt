///|
/// Explicit, budgeted recovery for a terminal read-only job which returned
/// no answer. Never infer this from timeouts, PASS, invalid JSON or an
/// uncertain write. Keep the failed store and start with an empty workspace.
async fn retry_empty(root : String, key : String) -> Unit {
  let lock = lock_dir(root)
  defer lock.close()
  defer lock.unlock()
  let state = load(root)
  guard state.work.length() < state.limit && state.gateway is Some(gate) else {
    fail("No spare run")
  }
  for i, w in state.work {
    guard w.key == key &&
      w.stage == "failed" &&
      (private_mode(w.mode) || is_circle_mode(w.mode)) &&
      ["Invalid contribution size", "See worker.stderr and worker.stdout"].contains(
        w.receipt,
      ) else {
      continue
    }
    let dir = root + "/" + key
    let archived = "empty-" + state.work.length().to_string() + "-" + key
    let backup = root + "/" + archived
    // A crash between the rename and journal write can resume this same
    // operation. Dispatch still rechecks the grant and pinned model.
    let source = if @fs.exists(backup) { backup } else { dir }
    let job = job_dir(source + "/workspace", key)
    let interrupted = reader_closed(source, job, gate, key)
    guard (
        interrupted ||
        (
          model_matches(job, gate) &&
          @fs.read_file(job + "/report.md").text().is_empty() &&
          @json.parse(@fs.read_file(job + "/result.json").text())
          is { "content": "", "usage": Null, .. }
        )
      ) &&
      !@fs.exists(source + "/question.json") else {
      fail("No verified empty response")
    }
    if source == dir {
      @fs.rename(dir, backup)
    }
    @fs.mkdir(
      dir + "/workspace/input",
      recursive=true,
      allow_exist=true,
      permission=0o700,
    )
    @fs.mkdir(
      dir + "/workspace/skills/oneoff",
      recursive=true,
      allow_exist=true,
      permission=0o700,
    )
    for
      file in [
        "/packet.json", "/experience.json", "/comparison.txt", "/required-route",
        "/workspace/skills/oneoff/SKILL.md", "/workspace/input/fresh.txt", "/workspace/input/observations.json",
      ] {
      if @fs.exists(backup + file) {
        write(dir + file, @fs.read_file(backup + file).text())
      }
    }
    state.work[i] = {
      ..w,
      key: archived,
      mode: "empty",
      stage: "empty",
      receipt: key,
    }
    state.work.push({ ..w, stage: "queued", attempts: 0, pid: 0, receipt: "", })
    save(root, state)
    return
  }
  fail("Only an empty read-only result may be retried")
}

///|
async fn reader_closed(
  dir : String,
  job : String,
  gate : Gateway,
  key : String,
) -> Bool {
  let run = "run-oneoff-" + key
  let base = dir + "/store/.moonsuite/products/moonclaw/jobs/runs/" + run
  if @fs.exists(job + "/result.json") || @fs.exists(job + "/report.md") {
    return false
  }
  guard gateway_endpoint(job) == Some(gate.url) &&
    @json.parse(@fs.read_file(base + "/request.json").text())
    is {
      "workflow": {
        "steps": [{ "config": { "model": String(model), .. }, .. }],
        ..
      },
      ..
    } &&
    model == gate.model &&
    @json.parse(@fs.read_file(base + "/meta.json").text())
    is { "status": "Failed", "id": String(id), .. } &&
    id == run &&
    @fs.readdir(base + "/steps") is [file] &&
    @json.parse(@fs.read_file(base + "/steps/" + file).text())
    is { "error": "Analysis agent failed: ReaderClosed", .. } else {
    return false
  }
  !@fs.read_file(dir + "/worker.stdout").text().contains("AssistantMessage")
}
