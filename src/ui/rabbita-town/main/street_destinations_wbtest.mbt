///|
test "courtyard uses one reachable row when signs collide or leave the viewport" {
  let desktop : FixedArray[Double] = [
    675, 378, 675, 420, 661, 399, 679, 436, 622, 337,
  ]
  let mobile : FixedArray[Double] = [
    375, 440, 375, 482, 362, 461, 379, 498, 322, 399,
  ]
  assert_true(street_needs_dock(desktop, 1280, 720))
  assert_true(street_needs_dock(mobile, 390, 844))
  let spaced : FixedArray[Double] = [
    80, 200, 180, 200, 280, 200, 380, 200, 480, 200,
  ]
  assert_false(street_needs_dock(spaced, 1280, 720))
  assert_true(street_needs_dock(spaced, 390, 844))
  spaced[2] = 156
  assert_true(street_needs_dock(spaced, 1280, 720))
  spaced[3] = 252
  assert_false(street_needs_dock(spaced, 1280, 720))
  spaced[5] = 58
  assert_true(street_needs_dock(spaced, 1280, 720))
}
