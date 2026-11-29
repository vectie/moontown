///|
test "chart text escapes every markup occurrence" {
  assert_eq(
    svg_escape_text("&&<<>>\"\""),
    "&amp;&amp;&lt;&lt;&gt;&gt;&quot;&quot;",
  )
  let hostile = "<svg onload=\"bad\"><script>bad</script>"
  let svg = svg_bar_chart([1], [hostile], "#34d399", hostile, hostile)
  assert_false(svg.contains(hostile))
  assert_false(svg.contains("<script>"))
}
