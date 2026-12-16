///|
test "independent implementations inherit transport timeouts, ordinary observations retain their budget" {
  fn timed(config : Json) -> Bool {
    guard config
      is {
        "jobs": {
          "profiles": {
            "town_discovery": {
              "steps": [{ "metadata": Object(step), .. }],
              ..
            },
            ..
          },
          ..
        },
        ..
      } else {
      abort("missing step")
    }
    step.contains("timeout_ms")
  }
  assert_false(timed(profile(false, "test", independent=true)))
  assert_true(timed(profile(false, "test")))
}
