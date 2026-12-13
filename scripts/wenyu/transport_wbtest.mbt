///|
test "display payload canonical digest matches the independently checked OSM artifact" {
  let checked = load(Tilemap + "/energy-valley-transport-v1.json")
  let payload = transport_payload(
    val(checked, "displayRoads"),
    val(checked, "bridges"),
    val(checked, "metro"),
  )
  assert_eq(val(payload, "payloadSha256"), val(checked, "payloadSha256"))
  assert_eq(val(payload, "grid"), val(checked, "grid"))
}

///|
test "clipping, exact-endpoint merging, point reduction and in-bounds encoding" {
  assert_eq(clip_way((-1, 2), (257, 2)), Some(((0.0, 2.0), (255.0, 2.0))))
  assert_eq(clip_way((-1, 2), (-1, 4)), None)
  let runs : Array[Array[Point]] = [[(3, 3), (2, 2)], [(1, 1), (2, 2)]]
  merge_runs(runs)
  assert_eq(runs, [[(1.0, 1.0), (2.0, 2.0), (3.0, 3.0)]])
  assert_eq(simplify_way(runs[0], 0.16), [(1.0, 1.0), (3.0, 3.0)])
  assert_eq(encode_way([(-1, 2), (0, 2), (255.5, 145)]), [
    (0, 2000),
    (255500, 143999),
  ])
}
