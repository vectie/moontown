///|
fn checked_output(
  name : String,
  payload : Json,
  pretty~ : Bool = true,
) -> Unit raise {
  let actual = if pretty {
    payload.stringify(indent=2, escape_slash=false) + "\n"
  } else {
    payload.stringify(escape_slash=false)
  }
  let expected = @fs.read_file_to_bytes(
    Tilemap + "/wenyu_reference_" + name + ".json",
  )
  assert_eq(sha(@utf8.encode(actual)), sha(expected))
  assert_true(@utf8.encode(actual) == expected)
}

///|
test "raster, safe corridor simplification and validated Line 17 replay" {
  let roads = build_roads(Map([]))
  checked_output("roads", roads)
  assert_eq(num(val(val(roads, "metrics"), "roadTiles")), 4168)
  assert_eq(
    val(val(roads, "presentationProvenance"), "osmRuntimeActivated"),
    j(false),
  )
}

///|
test "singleton roof provenance and current comparison" {
  let (_, roofs, payload, _, report) = roof_candidate(Map([]))
  checked_output("buildings", payload)
  assert_eq(roofs.length(), 33)
  assert_eq(val(report, "verdict"), j("GO-for-roof-provenance-anchors"))
  guard val(report, "hardGates") is Object(gates) else { fail("Missing gates") }
  assert_eq(gates.length(), 17)
  for name, passed in gates {
    assert_eq(passed, j(true), msg=name)
  }
}

///|
test "intersection points, calibration, unique physical edges and bridge spans" {
  let payload = intersections(Map([]))
  checked_output("intersections", payload, pretty=false)
  assert_eq(val(payload, "runtimeEligible"), j(false))
  let calibration = val(payload, "authoringCalibration")
  assert_eq(val(calibration, "runtimeEligible"), j(false))
  assert_eq(val(calibration, "appliedToPoints"), j(false))
  let points = arr(val(payload, "points"))
  let graph = val(payload, "previewGraph")
  let nodes = arr(val(graph, "routingNodes"))
  let edges = arr(val(graph, "edges"))
  assert_eq(points.length(), 145)
  assert_eq(nodes.length(), 38)
  assert_eq(edges.length(), 216)
  let coordinates : Map[String, (Int32, Int32)] = Map([])
  let degrees : Map[String, Int32] = Map([])
  for point in points {
    assert_true(num(val(point, "sourceHalfWidthPixels")) < 12)
    coordinates[str(val(point, "id"))] = (
      num(val(point, "xMillis")),
      num(val(point, "yMillis")),
    )
  }
  for i, node in nodes {
    let id = label_id("routing", i)
    assert_eq(str(val(node, "id")), id)
    assert_eq(val(node, "reason"), j("source-branch"))
    coordinates[id] = station_xyz_for_test(node)
  }
  let segments = Set([])
  let pairs = Set([])
  let mut spans = 0
  let mut bridge_vertices = 0
  let confidence : Map[String, Int32] = Map([])
  for i, edge in edges {
    assert_eq(val(edge, "id"), j(label_id("edge", i)))
    let a = str(val(edge, "from"))
    let b = str(val(edge, "to"))
    assert_true(a.lexical_compare(b) < 0 && !pairs.contains((a, b)))
    pairs.insert((a, b))
    for node in [a, b] {
      degrees[node] = degrees.get_or_default(node, 0) + 1
    }
    let path = path_points(val(edge, "pathMillis"), 1000)
    assert_eq(path[0], coordinates[a])
    assert_eq(path.last().unwrap(), coordinates[b])
    assert_eq(path.length() - 1, num(val(edge, "sourceLengthPixels")))
    let level = str(val(edge, "confidence"))
    confidence[level] = confidence.get_or_default(level, 0) + 1
    for index in 1..<path.length() {
      let u = path[index - 1]
      let v = path[index]
      let dx = (u.0 - v.0).abs()
      let dy = (u.1 - v.1).abs()
      assert_true(
        [0, 153, 154].contains(dx) && [0, 153, 154].contains(dy) && dx + dy > 0,
      )
      let key = if u < v { (u, v) } else { (v, u) }
      assert_false(segments.contains(key))
      segments.insert(key)
    }
    let mut last = -1
    for span in arr(val(edge, "bridgeSpans")) {
      let start = num(val(span, "fromIndex"))
      let end = num(val(span, "toIndex"))
      assert_true(last < start && start < end && end < path.length())
      last = end
      spans += 1
      bridge_vertices += end - start + 1
    }
  }
  assert_eq(segments.length(), 14141)
  assert_eq(spans, 5)
  assert_eq(bridge_vertices, 68)
  assert_eq(j(confidence), ({ "high": 11, "medium": 79, "review": 126 } : Json))
  assert_eq(degrees.length(), coordinates.length())
  let mut missing = 0
  for point in points {
    let degree = degrees[str(val(point, "id"))]
    let arms = num(val(point, "externalArms"))
    assert_true(degree <= arms)
    missing += arms - degree
  }
  assert_eq(missing, 193)
}

///|
fn station_xyz_for_test(node : Json) -> (Int32, Int32) raise {
  (
    coordinate(val(node, "xMillis"), 0, 256000),
    coordinate(val(node, "yMillis"), 0, 144000),
  )
}

///|
test "changed source and malformed path inputs are rejected" {
  let bad : Map[String, String] = {
    "--source": Tilemap + "/wenyu_reference_roads.json",
  }
  assert_true(
    try {
      ignore(intersections(bad))
      false
    } catch {
      _ => true
    },
  )
  assert_true(
    try {
      ignore(path_points([[0, 0], [0, 0]], 1000))
      false
    } catch {
      _ => true
    },
  )
  assert_true(
    try {
      ignore(path_points([[0, 0], [256, 12]], 1))
      false
    } catch {
      _ => true
    },
  )
  assert_true(
    try {
      ignore(bridge_spans([".", "r", "."]))
      false
    } catch {
      _ => true
    },
  )
}
