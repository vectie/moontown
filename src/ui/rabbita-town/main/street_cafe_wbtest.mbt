///|
test "the street sheet points to a public place without private information" {
  let sheet = disclosure_test_html(render_street_cafe())
  assert_true(sheet.contains("coffee-contest.html?source=street-cafe"))
  assert_true(sheet.contains("wall=mine#gallery"))
  assert_false(sheet.contains("account_id"))
  assert_false(sheet.contains("获奖"))
}
