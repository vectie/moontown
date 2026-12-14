///|
async fn fixture() -> (String, @town_application.RequestApplication) {
  let root = @fs.tmpdir(prefix="moontown-headless-")
  (
    root + "/town.json",
    @town_application.request_application(root, root + "/operator-policy.json"),
  )
}

///|
async test "empty profile is explicit and never seeds sample work on error" {
  let (path, app) = fixture()
  let addons = @town_host.Addons::empty()
  for
    args in [
      ["daemon", "tick"],
      ["status"],
      ["statuz"],
      ["addons", "refresh", "visual"],
    ] {
    try execute(args, addons, app, path) catch {
      _ => ()
    } noraise {
      _ => fail("unexpected command success")
    }
    assert_false(@fs.exists(path))
    assert_false(@fs.exists(app.catalog_path))
  }
  assert_eq(execute(["addons", "list"], addons, app, path), "[]")
  ignore(execute(["init"], addons, app, path))
  assert_eq(@support.read_text_or_empty(app.catalog_path), "[]")
  let goals = app.state_root + "/standing-goals.json"
  assert_eq(@support.read_text_or_empty(goals), "[]")
  @support.write_text_file(goals, "{bad")
  let saved = @support.read_text_or_empty(path)
  for args in [["init"], ["daemon", "tick"], ["status"]] {
    try execute(args, addons, app, path) catch {
      _ => ()
    } noraise {
      _ => fail("unsafe fallback")
    }
    assert_eq(@support.read_text_or_empty(goals), "{bad")
    assert_eq(@support.read_text_or_empty(path), saved)
  }
}

///|
async test "registered Book survives restart, no-change watch commits once, detached views do no work" {
  let (path, app) = fixture()
  let root = app.state_root
  let empty = @town_host.Addons::empty()
  ignore(execute(["init"], empty, app, path))
  let book : Json = {
    "book_id": "workshop",
    "title": "Workshop",
    "purpose": "Verify the date",
    "workspace_root": root + "/workshop",
  }
  let watch : Json = {
    "watch_mode": "local-material",
    "title": "Workshop date",
    "goal_id": "watch-date",
    "target_book_id": "workshop",
    "prompt": "Check the date",
    "material_sources": ["date.txt"],
    "material_acceptance": "Cite the change",
    "material_next_action": "Host checks the date",
    "cadence_ticks": "1",
  }
  @support.write_text_file(root + "/workshop/book.json", "{}")
  @support.write_text_file(root + "/workshop/date.txt", "Tuesday\n")
  @support.write_text_file(root + "/register.json", book.stringify())
  @support.write_text_file(root + "/watch.json", watch.stringify())
  ignore(
    execute(["book", "register", root + "/register.json"], empty, app, path),
  )
  ignore(execute(["watch", "add", root + "/watch.json"], empty, app, path))
  let before = execute(["status"], empty, app, path)
  assert_true(before.contains("\"books\":1"))
  assert_true(before.contains("\"latest\":null"))
  ignore(execute(["daemon", "tick"], empty, app, path))
  let first = execute(["status"], empty, app, path)
  assert_true(first.contains("baseline saved"))
  for
    name in [
      "live-autonomy.json", "live-digest.md", "town-journal.jsonl", "visual-projection.json",
    ] {
    assert_false(@fs.exists(root + "/" + name))
  }
  let renders = Ref(0)
  let seen = Ref("")
  let attached = @town_host.Addons::new([
    View("test", file => {
      renders.val += 1
      seen.val = @support.read_text_or_empty(file)
    }),
  ])
  let restart = @town_application.request_application(
    root,
    app.operator_policy_path,
  )
  ignore(execute(["daemon", "tick"], attached, restart, path))
  assert_eq(renders.val, 1)
  assert_eq(seen.val, @support.read_text_or_empty(path))
  assert_true(seen.val.contains("event-daemon-2"))
  let after = execute(["status"], empty, restart, path)
  assert_true(after.contains("\"latest\":{\"goal_id\":\"watch-date\""))
  assert_true(after.contains("Material watch unchanged"))
  guard @storage.load_snapshot_file(path) is Some(saved) else {
    fail("missing town")
  }
  assert_eq(saved.town.books.length(), 1)
  assert_true(saved.town.workers.all(worker => worker.book_id == "workshop"))
  assert_true(saved.town.tasks.is_empty() && saved.town.executions.is_empty())
  assert_false(
    saved.town.events.any(event => event.kind.has_prefix("planbook")),
  )
  let receipts = @storage.load_watcher_run_records(
    "watch-date",
    dir=@storage.watcher_ledger_dir_for_snapshot(path),
  )
  assert_eq(receipts.length(), 2)
  assert_eq(receipts[1].tick, 2)
  ignore(execute(["addons", "refresh", "test"], attached, restart, path))
  assert_eq(renders.val, 2)
  assert_eq(execute(["status"], empty, restart, path), after)
  ignore(execute(["daemon", "tick"], empty, restart, path))
  assert_eq(renders.val, 2)
}

///|
async test "a failed work hook cannot publish a view and a failed view cannot replay work" {
  let (path, app) = fixture()
  let calls = Ref(0)
  let views = Ref(0)
  let addons = @town_host.Addons::new([
    Tick("work", ctx => {
      calls.val += 1
      if calls.val == 1 {
        fail("work unavailable")
      }
      [
        @core.TownEvent::new(
          id="checked-\{ctx.sequence}",
          kind="checked",
          detail="done",
        ),
      ]
    }),
    View("offline", _ => fail("offline")),
    View("other", _ => views.val += 1),
  ])
  ignore(execute(["init"], addons, app, path))
  try execute(["daemon", "tick"], addons, app, path) catch {
    _ => ()
  } noraise {
    _ => fail("expected work failure")
  }
  assert_eq(views.val, 0)
  ignore(execute(["daemon", "tick"], addons, app, path))
  assert_eq(calls.val, 2)
  assert_eq(views.val, 1)
  assert_true(@support.read_text_or_empty(path).contains("checked-"))
  try addons.refresh("offline", path) catch {
    _ => ()
  } noraise {
    _ => fail("explicit refresh must surface failures")
  }
  assert_eq(calls.val, 2)
}

///|
async test "installing a due handler does not activate other services or erase settings on detach" {
  let (path, app) = fixture()
  let empty = @town_host.Addons::empty()
  ignore(execute(["init"], empty, app, path))
  let calls = Ref(0)
  let kind = @scheduler.civic_service_job_kind()
  let addons = @town_host.Addons::new([
    Job(kind, (ctx, job) => {
      calls.val += 1
      Some(
        @core.TownEvent::new(
          id="service-\{ctx.sequence}",
          kind=job.kind,
          detail=job.id,
        ),
      )
    }),
  ])
  let daemon = @daemon_runtime.daemon_tick_paths(path).daemon_path
  ignore(execute(["daemon", "tick"], addons, app, path))
  assert_eq(calls.val, 0)
  assert_eq(@daemon_runtime.load_daemon_state(daemon).jobs.length(), 4)
  ignore(execute(["daemon", "tick"], addons, app, path))
  assert_eq(calls.val, 1)
  assert_true(@support.read_text_or_empty(path).contains("service-2"))
  for _ in 0..<2 {
    ignore(execute(["daemon", "tick"], empty, app, path))
  }
  assert_eq(calls.val, 1)
  assert_eq(@daemon_runtime.load_daemon_state(daemon).jobs.length(), 4)
  assert_false(@support.read_text_or_empty(path).contains("service-4"))
}
