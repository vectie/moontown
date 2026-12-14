///|
test "bindings are per host, unique and selected in registration order" {
  let entries : Array[Addon] = [
    View("map", _ => ()),
    Startup("gate", () => "healthy"),
  ]
  let host = Addons::new(entries)
  entries.clear()
  assert_true(Addons::empty().ids().is_empty())
  assert_true(host.select(["gate", "map"]).ids() == ["map", "gate"])
  assert_true(host.select(["map"]).ids() == ["map"])
  for names in [["gate", "gate"], ["missing"]] {
    try host.select(names) catch {
      _ => ()
    } noraise {
      _ => fail("invalid selection")
    }
  }
  try Addons::new([View("map", _ => ()), Tick("map", _ => [])]) catch {
    _ => ()
  } noraise {
    _ => fail("duplicate registration accepted")
  }
}

///|
async test "views cannot dispatch work and activation is explicit" {
  let calls = Ref(0)
  let host = Addons::new([
    Startup("connect", () => {
      calls.val += 1
      "ready"
    }),
    View("preview", _ => ()),
  ])
  host.refresh("preview", "town.json")
  assert_eq(calls.val, 0)
  try host.refresh("connect", "town.json") catch {
    _ => ()
  } noraise {
    _ => fail("view selected a startup hook")
  }
  assert_eq(calls.val, 0)
  assert_true(host.startup() == ["ready"])
  assert_eq(calls.val, 1)
}
