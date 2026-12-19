///|
async test "unassigned residents can opt out and never see concurrent drafts" {
  let old = ["prior"]
  let receipts = []
  @field.explore(
    ["one", "two", "three"],
    old,
    completed=2,
    target=10,
    paused=() => false,
    speak=(wave, who, visible) => {
      assert_eq(
        visible,
        if wave == 3 {
          ["prior"]
        } else {
          ["prior", "one", "three"]
        },
      )
      visible.push(who)
      if who == "two" || wave == 4 {
        None
      } else {
        Some(who)
      }
    },
    publish=(wave, notes) => receipts.push((wave, notes)),
  )
  assert_eq(receipts, [(3, ["one", "three"]), (4, [])])
  assert_eq(old, ["prior"])
}

///|
async test "one resident can run and pause before the next wave" {
  let log = []
  @field.explore(
    ["one"],
    ["prior"],
    completed=0,
    target=3,
    paused=() => !log.is_empty(),
    speak=(_, name, _) => Some(name),
    publish=(w, _) => log.push(w),
  )
  assert_eq(log, [1])
  @field.explore(
    ["one"],
    ["prior"],
    completed=32,
    target=33,
    paused=() => false,
    speak=(_, name, _) => Some(name),
    publish=(w, _) => log.push(w),
  )
  assert_eq(log, [1, 33])
}
