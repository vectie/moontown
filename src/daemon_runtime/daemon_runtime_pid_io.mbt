///|
fn daemon_parse_positive_int(text : String) -> Int32 {
  let mut seen = false
  let mut value = 0
  for char in text.trim() {
    if char >= '0' && char <= '9' {
      value = value * 10 + (char.to_int() - '0'.to_int())
      seen = true
    } else {
      return 0
    }
  }
  if seen && value > 0 {
    value
  } else {
    0
  }
}

///|
/// The probe is a direct child. Its grandparent may be a shell, service
/// manager or another operator process that stays alive after the worker exits.
pub async fn daemon_current_process_pid(_snapshot_path : String) -> Int32 {
  let output = @shell.Cmd("sh", ["-c", "printf '%s' \"$PPID\""]).output() catch {
    _ => return 0
  }
  if output.exit_code() == 0 {
    daemon_parse_positive_int(output.stdout())
  } else {
    0
  }
}

///|
async fn write_daemon_pid_file(path : String, pid : Int32) -> Unit {
  @support.write_text_file(path, "\{pid}\n") catch {
    _ => ()
  }
}

///|
async fn remove_file_if_exists(path : String) -> Unit {
  if @fs.exists(path) {
    @fs.remove(path) catch {
      _ => ()
    }
  }
}

///|
async fn daemon_pid_alive(pid : Int32) -> Bool {
  if pid <= 0 {
    return false
  }
  let ps_code = @process.run("sh", [
    "-c",
    "ps -p \"$1\" >/dev/null 2>&1",
    "moontown-pid-probe",
    "\{pid}",
  ]) catch {
    _ => -1
  }
  ps_code == 0
}

///|
fn daemon_pid_effectively_alive(
  probed_alive : Bool,
  pid : Int32,
  heartbeat_fresh : Bool,
  runtime_active : Bool,
) -> Bool {
  ignore(pid)
  ignore(heartbeat_fresh)
  ignore(runtime_active)
  probed_alive
}
