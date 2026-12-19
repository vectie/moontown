///|
test "prototype attempts do not advance exploration or public query counters" {
  let early : Json = { "wave": 9, "notes": [] }
  assert_true(exploration_status(early, false) is { "prototype_runs": 0, .. })
  let later : Json = {
    "wave": 9,
    "notes": [],
    "cycles": [1, 2],
    "prototypes": [1, 2, 3],
  }
  assert_true(
    exploration_status(later, true)
    is {
      "prototype_runs": 3,
      "experiments": 2,
      "completed": 9,
      "paused": true,
      ..
    },
  )
}
