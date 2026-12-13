///|
test "offstage and crowded props do not displace their neighbours" {
  let points : FixedArray[Double] = [
    140, 210, 166, 227, 288, 180, 10, 188, 192, 500,
  ]
  assert_true(street_place_hit(points, 0, 390, 844))
  assert_false(street_place_hit(points, 1, 390, 844))
  assert_true(street_place_hit(points, 2, 390, 844))
  assert_false(street_place_hit(points, 3, 390, 844))
  assert_true(street_place_hit(points, 4, 390, 844))
  points[2] = 186
  assert_true(street_place_hit(points, 1, 390, 844))
  assert_false(street_place_hit(points, 4, 390, 510))
}
