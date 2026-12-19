///|
async test "the next choice follows the observation and can stop before the budget runs out" {
  let issued = []
  let saved = []
  @field.experiment(
    5,
    [],
    paused=() => false,
    choose=previous => {
      if previous.is_empty() {
        Some("first")
      } else if previous == ["change"] {
        Some("alternative")
      } else {
        None
      }
    },
    run=plan => {
      issued.push(plan)
      plan == "alternative"
    },
    learn=(_, found) => if found { "enough" } else { "change" },
    publish=x => {
      saved.push(x)
      true
    },
  )
  assert_eq(issued, ["first", "alternative"])
  assert_eq(saved, ["change", "enough"])
}

///|
async test "pausing after a proposal does not spend on the experiment" {
  let mut paused = false
  @field.experiment(
    1,
    ["old"],
    paused=() => paused,
    choose=_ => {
      paused = true
      Some("a")
    },
    run=_ => fail("must not execute"),
    learn=(_, x : String) => x,
    publish=_ => true,
  )
}
