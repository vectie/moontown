///|
async test "open studies support status and pause without a strict station" {
  let root = @fs.tmpdir(prefix="exploring")
  defer @fs.rmdir(root, recursive=true)
  @fs.write_file(root + "/explore.lock", "")
  assert_true(
    @json.parse(field_command(["pause", root]))
    is { "mode": "explore", "paused": true, "completed": 0, .. },
  )
  let board : Json = {
    "wave": 3,
    "notes": [
      { "resident": "Ada", "id": "n1", "parent": "" },
      { "resident": "Bo", "id": "n2", "parent": "n1" },
      { "resident": "Bo", "id": "n3", "parent": "n2" },
    ],
  }
  @fs.write_file(root + "/ventures.json", board.stringify())
  assert_true(
    @json.parse(field_command(["resume", root]))
    is {
      "paused": false,
      "peer_references": 1,
      "observations": 3,
      "completed": 3,
      ..
    },
  )
}
