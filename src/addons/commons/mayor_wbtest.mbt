///|
test "a minority is protected, repeats can sleep once and revive" {
  let a : Bulletin = {
    resident: "one",
    action: "post",
    topic: "rare",
    peer: "",
    text: "test this",
    evidence: "v1",
  }
  let members = ["one", "two"]
  assert_false(held(observe([a], members, []), "one", "v1"))
  let m = observe([a, a, a], members, [])
  assert_true(held(m, "one", "v1"))
  assert_false(held(m, "one", "v2"))
  assert_false(held(observe([a, a, a], members, ["one"]), "one", "v1"))
  assert_false(
    held(
      observe([a, a, a, { ..a, action: "sleep", }], members, []),
      "one",
      "v1",
    ),
  )
  let invite = { ..a, action: "invite", peer: "two", }
  let join = { ..a, action: "join", resident: "two", peer: "one", }
  assert_true(observe([join], members, []) is { "joins": 0, .. })
  assert_true(observe([invite, join], members, []) is { "joins": 1, .. })
  assert_true(
    observe([invite, { ..join, action: "decline", }, join], members, [])
    is { "joins": 0, .. },
  )
  let left = observe([invite, join, { ..a, action: "leave", }], members, [])
  assert_true(left is { "groups": Object(groups), .. } && groups.is_empty())
  assert_false(valid({ ..a, action: "invite", peer: "one", }, members))
}
