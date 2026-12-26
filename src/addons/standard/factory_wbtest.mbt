///|
async test "the optional factory tick uses only the selected snapshot's queue" {
  let root = @fs.tmpdir(prefix="town-factory-")
  defer @fs.rmdir(root, recursive=true)
  let snapshot_path = root + "/town.json"
  let book_catalog_path = root + "/books.json"
  let worker = @core.empty_state(@core.TownConfig::new(id="test", name="Town"))
  @storage.save_snapshot_file(snapshot_path, @storage.snapshot_of(worker))
  @storage.save_standing_goals_file(root + "/standing-goals.json", [])
  @moonbook.save_catalog_file(book_catalog_path, [])
  let enabled = addons(optional=true).select(["factory"])
  assert_false(addons().ids().contains("factory"))
  let queue = @storage.artifact_for_snapshot(snapshot_path, "factory")
  ignore(@factory.command(["watch", queue, "1"]))
  @fs.write_file(queue + "/inbox/01.json", @floor.example())
  ignore(
    @town_runtime.daemon_tick_saved_town(
      snapshot_path~,
      book_catalog_path~,
      addons=enabled,
    ),
  )
  assert_eq(@fs.readdir(queue + "/outbox").length(), 1)
  assert_true(@fs.read_file(snapshot_path).text().contains("trial-01"))
}
