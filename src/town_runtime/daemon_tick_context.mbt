///|
priv struct DaemonTickContext {
  catalog : Array[@moonbook.BookCatalogEntry]
  paths : @daemon_runtime.DaemonTickPaths
  standing_goals : Array[@core.StandingGoal]
  state : @core.TownState
  daemon : @scheduler.DaemonState
  mayor : @roles.Mayor
  next_tick_sequence : Int32
}

///|
async fn prepare_daemon_tick_context(
  snapshot_path : String,
  book_catalog_path : String,
  allow_bootstrap~ : Bool = false,
) -> DaemonTickContext {
  let paths = @daemon_runtime.daemon_tick_paths(snapshot_path)
  // Only the legacy product opts into creating sample Books and dispatching
  // their initial tasks. A missing registry must never commission new work.
  let (catalog, loaded_standing_goals, saved) = if allow_bootstrap {
    (
      @moonbook.load_or_create_catalog(path=book_catalog_path),
      @storage.load_or_create_standing_goals(path=paths.goal_path),
      load_or_create_saved_state(path=snapshot_path, book_catalog_path~),
    )
  } else {
    guard @storage.load_snapshot_file(snapshot_path) is Some(snapshot) else {
      fail(
        "Missing or invalid town at \{snapshot_path}. Initialize an empty workspace with init.",
      )
    }
    guard @moonbook.load_catalog_file(book_catalog_path) is Some(catalog) else {
      fail("Missing or invalid Book catalog at \{book_catalog_path}")
    }
    (catalog, existing_standing_goals(paths.goal_path), snapshot.town)
  }
  let standing_goals = @storage.merge_accepted_operator_request_goals(
    loaded_standing_goals,
    path=@storage.artifact_for_snapshot(
      snapshot_path, "operator-requests/requests.jsonl",
    ),
  )
  if standing_goals.length() != loaded_standing_goals.length() {
    @storage.save_standing_goals_file(paths.goal_path, standing_goals)
  }
  let watcher_records_for_floor = load_watcher_records_for_goals(
    snapshot_path, standing_goals,
  )
  let state = saved.with_current_system_settings()
  if !allow_bootstrap {
    register_town_books(state, @moonbook.catalog_to_book_refs(catalog))
    register_town_workers(state, require_book=true)
  }
  let loaded_daemon = @daemon_runtime.load_daemon_state(paths.daemon_path)
  let tick_floor = @daemon_runtime.daemon_tick_floor(
    snapshot_path,
    paths.log_path,
    loaded_daemon,
    standing_goals,
    watcher_records_for_floor,
    state,
  )
  let daemon = @daemon_runtime.daemon_rebased_to_tick_floor(
    loaded_daemon, tick_floor,
  )
  if daemon.tick_sequence > loaded_daemon.tick_sequence {
    @daemon_runtime.save_daemon_state(paths.daemon_path, daemon)
  }
  {
    catalog,
    paths,
    standing_goals,
    state,
    daemon,
    mayor: default_mayor(),
    next_tick_sequence: daemon.tick_sequence + 1,
  }
}
