///|
async test "attach visual and live independently and rebuild without advancing saved work" {
  let root = @fs.tmpdir(prefix="moontown-views-")
  let snapshot_path = root + "/town.json"
  let book_catalog_path = root + "/moonbooks.json"
  let visual_path = root + "/visual-projection.json"
  let live_path = root + "/live-autonomy.json"
  let worker = @core.empty_state(@core.TownConfig::new(id="test", name="Town"))
  @storage.save_snapshot_file(snapshot_path, @storage.snapshot_of(worker))
  @storage.save_standing_goals_file(root + "/standing-goals.json", [])
  @moonbook.save_catalog_file(book_catalog_path, [])
  let profile = addons()
  assert_eq(profile.ids().length(), 10)
  let live = profile.select(["live"])
  ignore(
    @town_runtime.daemon_tick_saved_town(
      snapshot_path~,
      book_catalog_path~,
      addons=live,
    ),
  )
  assert_true(@fs.exists(live_path))
  assert_false(@fs.exists(visual_path))
  let saved = @fs.read_file(snapshot_path).text()
  let daemon = @fs.read_file(root + "/daemon.json").text()
  let journal = @fs.read_file(root + "/town-journal.jsonl").text()
  assert_false(saved.contains("event-planbook-"))
  profile.refresh("visual", snapshot_path)
  assert_true(@fs.exists(visual_path))
  let projection = @fs.read_file(visual_path).text()
  assert_true(projection.contains("\"agents\""))
  assert_eq(@fs.read_file(snapshot_path).text(), saved)
  assert_eq(@fs.read_file(root + "/daemon.json").text(), daemon)
  assert_eq(@fs.read_file(root + "/town-journal.jsonl").text(), journal)
  let visual = profile.select(["visual"])
  ignore(
    @town_runtime.daemon_tick_saved_town(
      snapshot_path~,
      book_catalog_path~,
      addons=visual,
    ),
  )
  assert_true(@fs.read_file(visual_path).text() != projection)
  assert_eq(@fs.read_file(root + "/town-journal.jsonl").text(), journal)
}
