///|
/// One invocation. The host retains ownership of the running TownState.
pub(all) struct TickContext {
  snapshot_path : String
  book_catalog_path : String
  sequence : Int32
  has_live_execution : Bool
}

///|
/// Trusted linked packages. Only scheduled jobs and tick hooks can return events.
/// Views receive a committed snapshot location and can be rebuilt independently.
pub(all) enum Addon {
  Startup(String, async () -> String)
  Job(String, async (TickContext, @scheduler.ScheduledJob) -> @core.TownEvent?)
  Tick(String, async (TickContext) -> Array[@core.TownEvent])
  Report(String, async (String, @scheduler.SchedulerTick) -> String)
  View(String, async (String) -> Unit)
}

///|
fn Addon::id(self : Addon) -> String {
  match self {
    Startup(id, _) | Job(id, _) | Tick(id, _) | Report(id, _) | View(id, _) =>
      id
  }
}

///|
pub struct Addons {
  priv entries : Array[Addon]
}

///|
pub fn Addons::empty() -> Addons {
  { entries: [], }
}

///|
/// Freeze one explicit composition. Reject ambiguous registrations before work.
pub fn Addons::new(entries : Array[Addon]) -> Addons raise {
  let ids : Set[String] = Set([])
  for entry in entries {
    let id = entry.id()
    guard !id.is_empty() && id.trim() == id else {
      fail("Invalid add-on id '\{id}'")
    }
    guard !ids.contains(id) else { fail("Duplicate add-on '\{id}'") }
    ids.insert(id)
  }
  { entries: entries.copy(), }
}

///|
pub fn Addons::ids(self : Addons) -> Array[String] {
  self.entries.map(entry => entry.id())
}

///|
/// Select linked capabilities. Registration order governs execution.
pub fn Addons::select(self : Addons, ids : Array[String]) -> Addons raise {
  let names = self.ids()
  let selected : Set[String] = Set([])
  for id in ids {
    guard names.contains(id) else { fail("Unknown add-on '\{id}'") }
    guard !selected.contains(id) else { fail("Duplicate add-on '\{id}'") }
    selected.insert(id)
  }
  { entries: self.entries.filter(entry => selected.contains(entry.id())), }
}

///|
pub async fn Addons::startup(self : Addons) -> Array[String] {
  let messages = []
  for entry in self.entries {
    if entry is Startup(_, handler) {
      messages.push(handler())
    }
  }
  messages
}

///|
pub fn Addons::job(
  self : Addons,
  kind : String,
) -> (async (TickContext, @scheduler.ScheduledJob) -> @core.TownEvent?)? {
  for entry in self.entries {
    if entry is Job(id, handler) && id == kind {
      return Some(handler)
    }
  }
  None
}

///|
pub async fn Addons::run_tick(
  self : Addons,
  context : TickContext,
) -> Array[@core.TownEvent] {
  let events = []
  for entry in self.entries {
    if entry is Tick(_, handler) {
      events.append(handler(context))
    }
  }
  events
}

///|
/// Explicit rebuild propagates errors and cannot invoke work handlers.
pub async fn Addons::refresh(
  self : Addons,
  id : String,
  snapshot_path : String,
) -> Unit {
  for entry in self.entries {
    if entry is View(name, handler) && name == id {
      return handler(snapshot_path)
    }
  }
  fail("No installed view '\{id}'")
}

///|
async fn report_error(id : String, error : Error) -> Unit {
  @stdio.stderr.write("MoonTown add-on '\{id}' failed after commit: \{error}\n") catch {
    _ => ()
  }
}

///|
/// Reports only observe completed daemon ticks. Manual refresh cannot run them.
pub async fn Addons::report(
  self : Addons,
  path : String,
  tick : @scheduler.SchedulerTick,
) -> String {
  let reports = []
  for entry in self.entries {
    if entry is Report(id, handler) {
      try handler(path, tick) catch {
        error => report_error(id, error)
      } noraise {
        summary => reports.push(summary)
      }
    }
  }
  if reports.is_empty() {
    tick.summary
  } else {
    reports.join("\n")
  }
}

///|
/// A view error after commit must never make the daemon retry completed work.
pub async fn Addons::publish(self : Addons, snapshot_path : String) -> Unit {
  for entry in self.entries {
    if entry is View(id, handler) {
      handler(snapshot_path) catch {
        error => report_error(id, error)
      }
    }
  }
}

///|
pub async fn Addons::command(
  self : Addons,
  args : Array[String],
  snapshot_path : String,
) -> String {
  match args {
    ["list"] => ToJson::to_json(self.ids()).stringify()
    ["refresh", id] => {
      self.refresh(id, snapshot_path)
      "Refreshed \{id}"
    }
    _ => "Usage: addons list | addons refresh <view>"
  }
}
