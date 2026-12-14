///|
pub fn addon() -> @town_host.Addon {
  View("visual", path => {
    guard @storage.load_snapshot_file(path) is Some(snapshot) else {
      fail("No readable town snapshot at \{path}")
    }
    @visual_projection_runtime.persist_visual_projection(snapshot.town, path)
  })
}
