///|
async test "direct archive is immutable and repairs feedback after interruption" {
  let root = @fs.tmpdir(prefix="factory-")
  defer @fs.rmdir(root, recursive=true)
  let path = root + "/run.json"
  @fs.write_file(path, @floor.example())
  let first = @factory.command([path, root])
  let name = @fs.readdir(root + "/runs")[0]
  let out = root + "/outbox/" + name
  assert_eq(@fs.read_file(out).text(), first)
  @fs.remove(out)
  assert_eq(@factory.command([path, root]), first)
  assert_eq(@fs.read_file(out).text(), first)
  @fs.write_file(path, @floor.example() + " ", create_mode=CreateOrTruncate)
  assert_true(
    (Some(@factory.command([path, root])) catch { _ => None }) is None,
  )
  assert_eq(@fs.read_file(root + "/runs/" + name).text(), @floor.example())
  assert_eq(@fs.read_file(out).text(), first)
}

///|
async test "inbox processes one file per tick, quarantines failures and obeys budget" {
  let root = @fs.tmpdir(prefix="factory-")
  defer @fs.rmdir(root, recursive=true)
  assert_eq(@factory.command(["tick", root]), "null")
  assert_true(@fs.readdir(root).is_empty())
  ignore(@factory.command(["watch", root, "2"]))
  let inbox = root + "/inbox/"
  @fs.write_file(inbox + "a.json", "{}")
  @fs.write_file(inbox + "b.json", @floor.example())
  @fs.write_file(inbox + "c.json", @floor.example())
  ignore(@factory.command(["pause", root]))
  assert_eq(@factory.command(["tick", root]), "null")
  ignore(@factory.command(["resume", root]))
  assert_true(@factory.command(["tick", root]).contains("Correct and resubmit"))
  assert_true(@fs.exists(inbox + "a.json.rejected"))
  assert_true(@factory.command(["tick", root]).contains("trial-01"))
  assert_eq(@factory.command(["tick", root]), "null")
  assert_true(@fs.exists(inbox + "c.json"))
  assert_true(
    @json.parse(@factory.command(["status", root]))
    is { "remaining": 0, "paused": false, .. },
  )
}

///|
async test "an already reserved replay finishes on restart even with zero remaining" {
  let root = @fs.tmpdir(prefix="factory-")
  defer @fs.rmdir(root, recursive=true)
  ignore(@factory.command(["watch", root, "1"]))
  @fs.write_file(root + "/inbox/reserved.json", @floor.example())
  @fs.write_file(
    root + "/schedule.json",
    "{\"paused\":false,\"active\":\"reserved.json\",\"remaining\":0,\"last\":\"\"}",
    create_mode=CreateOrTruncate,
  )
  assert_true(@factory.command(["tick", root]).contains("trial-01"))
  assert_eq(@factory.command(["tick", root]), "null")
  assert_eq(@fs.readdir(root + "/runs").length(), 1)
}
