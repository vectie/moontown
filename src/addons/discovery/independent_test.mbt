///|
async test "missing suite configuration never falls back to a local model" {
  let reply = Some(
    @discovery.independent_question(
      "/dev/null", "/dev/null", "study", "/dev/null",
    ),
  ) catch {
    _ => None
  }
  assert_true(reply is None)
}
