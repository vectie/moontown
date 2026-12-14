///|
fn usage() -> String {
  "Usage: headless init | book register <file.json> | watch add <file.json> | status | daemon tick | daemon run [--once] | addons list"
}

///|
pub async fn run(
  args : Array[String],
  addons~ : @town_host.Addons = @town_host.Addons::empty(),
) -> String {
  let app = @town_application.default_request_application(
    @env.get_env_var("MOONTOWN_OPERATOR_POLICY_PATH").unwrap_or(
      "assets/templates/operator-request-policy.json",
    ),
  )
  execute(args, addons, app, @storage.default_snapshot_path())
}

///|
async fn execute(
  args : Array[String],
  addons : @town_host.Addons,
  app : @town_application.RequestApplication,
  snapshot_path : String,
) -> String {
  let book_catalog_path = app.catalog_path
  let paths = @daemon_runtime.daemon_tick_paths(snapshot_path)
  match args {
    [] | ["--help"] | ["-h"] => usage()
    ["addons", .. rest] => addons.command(rest.to_owned(), snapshot_path)
    ["init"] => {
      for
        path in [
          snapshot_path,
          book_catalog_path,
          paths.goal_path,
          paths.daemon_path,
          app.state_root + "/operator-requests/requests.jsonl",
        ] {
        if @fs.exists(path) {
          fail("Existing workspace file: " + path)
        }
      }
      let state = @core.empty_state(
        @core.TownConfig::new(id="moonrise", name="MoonTown / Moonrise"),
      )
      @moonbook.save_catalog_file(book_catalog_path, [])
      @storage.save_standing_goals_file(paths.goal_path, [])
      @daemon_runtime.save_daemon_state(
        paths.daemon_path,
        @scheduler.DaemonState::new(jobs=@scheduler.core_daemon_jobs()),
      )
      @storage.save_snapshot_file(snapshot_path, @storage.snapshot_of(state))
      snapshot_path
    }
    ["status"] | ["daemon", "status"] => {
      guard @storage.load_snapshot_file(snapshot_path) is Some(saved) else {
        fail("No readable snapshot at " + snapshot_path)
      }
      let daemon = @daemon_runtime.load_daemon_state(paths.daemon_path)
      guard @moonbook.load_catalog_file(book_catalog_path) is Some(catalog) else {
        fail("No readable Book catalog at " + book_catalog_path)
      }
      guard @storage.load_standing_goals_file(paths.goal_path) is Some(goals) else {
        fail("No readable standing goals at " + paths.goal_path)
      }
      let watches : Array[Json] = []
      let ledger = @storage.watcher_ledger_dir_for_snapshot(snapshot_path)
      for goal in goals {
        let records = @storage.load_watcher_run_records(goal.id, dir=ledger)
        let latest = match records.last() {
          Some(record) => ToJson::to_json(record)
          None => Json::null()
        }
        watches.push({
          "id": goal.id,
          "enabled": goal.enabled,
          "next_due_tick": goal.next_due_tick,
          "latest": latest,
        })
      }
      let result : Json = {
        "tick": daemon.tick_sequence,
        "books": catalog.length(),
        "watches": watches,
        "tasks": saved.town.tasks.length(),
        "executions": saved.town.executions.length(),
        "events": saved.event_count,
        "addons": addons.ids(),
      }
      result.stringify()
    }
    ["book", "register", file] | ["watch", "add", file] => {
      require_workspace(snapshot_path, book_catalog_path, paths.goal_path)
      let body = @fs.read_file(file).text()
      if args[0] == "book" {
        app.register_existing_book(body, allow_native_wiki=true).stringify()
      } else {
        app.submit_standing_watch(body).stringify()
      }
    }
    ["daemon", "tick"] | ["daemon", "run"] | ["daemon", "run", "--once"] => {
      let runtime = @daemon_runtime.inspect_daemon_runtime(snapshot_path~)
      if @daemon_runtime_policy.daemon_runtime_start_already_active(runtime) ||
        (
          runtime.worker_alive &&
          !runtime.stale &&
          @daemon_runtime_policy.daemon_runtime_status_active(runtime.status)
        ) {
        fail("A worker is already running for " + snapshot_path)
      }
      if args[1] == "tick" {
        return @town_runtime.daemon_tick_saved_town(
          snapshot_path~,
          book_catalog_path~,
          addons~,
        )
      }
      require_workspace(snapshot_path, book_catalog_path, paths.goal_path)
      @town_runtime.daemon_run_saved_town(
        snapshot_path~,
        book_catalog_path~,
        addons~,
        max_ticks=if args.length() == 3 { 1 } else { 0 },
      )
    }
    _ => fail(usage())
  }
}

///|
async fn require_workspace(
  snapshot : String,
  catalog : String,
  goals : String,
) -> Unit {
  guard @storage.load_snapshot_file(snapshot) is Some(_) &&
    @moonbook.load_catalog_file(catalog) is Some(_) &&
    @storage.load_standing_goals_file(goals) is Some(_) else {
    fail("Missing or invalid workspace at " + snapshot)
  }
}
