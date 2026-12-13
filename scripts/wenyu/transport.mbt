///|
fn maybe(o : Json, key : String) -> Json {
  if o is Object(fields) {
    fields.get_or_default(key, Json::null())
  } else {
    Json::null()
  }
}

///|
fn optional_text(o : Json, key : String) -> String {
  if maybe(o, key) is String(s) {
    s
  } else {
    ""
  }
}

///|
fn items(o : Json, key : String) -> Array[Json] {
  if maybe(o, key) is Array(a) {
    a
  } else {
    []
  }
}

///|
fn canonical_json(value : Json) -> String {
  match value {
    Object(map) => {
      let keys = map.keys().to_array()
      keys.sort_by((a, b) => a.lexical_compare(b))
      "{" +
      keys
      .map(key => {
        j(key).stringify(escape_slash=false) + ":" + canonical_json(map[key])
      })
      .join(",") +
      "}"
    }
    Array(values) => "[" + values.map(canonical_json).join(",") + "]"
    _ => value.stringify(escape_slash=false)
  }
}

///|
type Point = (Double, Double)

///|
const West = 116.390

///|
const East = 116.520

///|
const North = 40.145

///|
const South = 40.090

///|
const FitReal = 0.8817364910

///|
const FitImag = -0.1526026344

///|
const FitX = -7.698386279

///|
const FitY = 38.405074113

///|
fn osm_project(point : Json) -> Point {
  let x = (decimal(val(point, "lon")) - West) / (East - West) * 255
  let y = (North - decimal(val(point, "lat"))) / (North - South) * 143
  (FitReal * x - FitImag * y + FitX, FitImag * x + FitReal * y + FitY)
}

///|
fn squared_distance(a : Point, b : Point) -> Double {
  distance2(a.0 - b.0, a.1 - b.1)
}

///|
fn close_to(a : Point, b : Point) -> Bool {
  (a.0 - b.0).abs() < 0.0000001 && (a.1 - b.1).abs() < 0.0000001
}

///|
/// Liang-Barsky clipping retains intersection vertices at the map boundary.
fn clip_way(a : Point, b : Point) -> (Point, Point)? {
  let dx = b.0 - a.0
  let dy = b.1 - a.1
  let mut lower = 0.0
  let mut upper = 1.0
  for t in [(-dx, a.0), (dx, 255.0 - a.0), (-dy, a.1), (dy, 143.0 - a.1)] {
    if t.0 == 0 {
      if t.1 < 0 {
        return None
      }
      continue
    }
    let ratio = t.1 / t.0
    if t.0 < 0 {
      lower = lower.max(ratio)
    } else {
      upper = upper.min(ratio)
    }
    if lower > upper {
      return None
    }
  }
  Some(
    ((a.0 + lower * dx, a.1 + lower * dy), (a.0 + upper * dx, a.1 + upper * dy)),
  )
}

///|
fn clip_runs(geometry : Array[Json]) -> Array[Array[Point]] {
  let points = geometry.map(osm_project)
  let runs = []
  let mut path = []
  for i in 1..<points.length() {
    guard clip_way(points[i - 1], points[i]) is Some((a, b)) else {
      if path.length() >= 2 {
        runs.push(path)
      }
      path = []
      continue
    }
    if path.last() is Some(previous) && close_to(previous, a) {
      if !close_to(previous, b) {
        path.push(b)
      }
    } else {
      if path.length() >= 2 {
        runs.push(path)
      }
      path = [a, b]
    }
  }
  if path.length() >= 2 {
    runs.push(path)
  }
  runs
}

///|
fn simplify_way(points : Array[Point], tolerance : Double) -> Array[Point] {
  if points.length() <= 2 {
    return points
  }
  let a = points[0]
  let b = points.last().unwrap()
  let dx = b.0 - a.0
  let dy = b.1 - a.1
  let length = distance2(dx, dy).sqrt()
  let mut distance = 0.0
  let mut split = 0
  for i in 1..<(points.length() - 1) {
    let p = points[i]
    let d = if close_to(a, b) {
      squared_distance(a, p).sqrt()
    } else {
      (dy * p.0 - dx * p.1 + b.0 * a.1 - b.1 * a.0).abs() / length
    }
    if d > distance {
      distance = d
      split = i
    }
  }
  if distance <= tolerance {
    return [a, b]
  }
  let before = simplify_way(points[:split + 1].to_owned(), tolerance)
  ignore(before.pop())
  before.append(simplify_way(points[split:].to_owned(), tolerance))
  before
}

///|
fn quantize(p : Point, scale : Double) -> (Int32, Int32) {
  (rounded(p.0 * scale, 1).to_int(), rounded(p.1 * scale, 1).to_int())
}

///|
fn merge_runs(pending : Array[Array[Point]]) -> Unit {
  while true {
    let table : Map[(Int32, Int32), (Int32, Bool)] = Map([])
    for i, path in pending {
      for head in [true, false] {
        let key = quantize(
          if head {
            path[0]
          } else {
            path.last().unwrap()
          },
          1000000,
        )
        if !table.contains(key) {
          table[key] = (i, head)
        }
      }
    }
    let mut joined = false
    for i, path in pending {
      let (other, forward) = table[quantize(path.last().unwrap(), 1000000)]
      if other == i {
        continue
      }
      let addition = if forward { pending[other] } else { pending[other].rev() }
      path.append(addition[1:].to_owned())
      pending[other.min(i)] = path
      ignore(pending.remove(other.max(i)))
      joined = true
      break
    }
    if !joined {
      break
    }
  }
}

///|
fn encode_way(path : Array[Point]) -> Array[(Int32, Int32)] {
  let result = []
  for p in path {
    let (x, y) = quantize(p, 1000)
    let next = (x.max(0).min(255999), y.max(0).min(143999))
    if result.last() != Some(next) {
      result.push(next)
    }
  }
  result
}

///|
fn transport_roads(input : Json) -> (Array[Json], Array[Json]) {
  let groups : Map[(Int32, Int32, Bool, String), Array[Array[Point]]] = Map([])
  for way in items(input, "elements") {
    let tags = maybe(way, "tags")
    let highway = optional_text(tags, "highway")
    let name = optional_text(tags, "name").trim().to_owned()
    if ["yes", "building_passage"].contains(optional_text(tags, "tunnel")) {
      continue
    }
    let level = match highway {
      "motorway"
      | "motorway_link"
      | "trunk"
      | "trunk_link"
      | "primary"
      | "primary_link" => 0
      "secondary" | "secondary_link" | "tertiary" | "tertiary_link" => 1
      "residential" if name != "" => 2
      _ => continue
    }
    let bridge = !["", "no"].contains(optional_text(tags, "bridge"))
    let detail = if highway.has_suffix("_link") { 1 } else { 0 }
    let label = if name == "" {
      "link-" + val(way, "id").stringify()
    } else {
      name
    }
    let key = (level, detail, bridge, label)
    for path in clip_runs(items(way, "geometry")) {
      if !groups.contains(key) {
        groups[key] = []
      }
      groups[key].push(path)
    }
  }
  let order = groups.keys().to_array()
  order.sort_by((a, b) => {
    let cost = (a.0, a.1, a.2).compare((b.0, b.1, b.2))
    if cost != 0 {
      cost
    } else {
      a.3.lexical_compare(b.3)
    }
  })
  let roads : Array[Json] = []
  let spans : Array[Json] = []
  for key in order {
    let (level, detail, bridge, label) = key
    let runs = groups[key]
    merge_runs(runs)
    for run in runs {
      let points = encode_way(simplify_way(run, 0.16))
      if points.length() < 2 {
        continue
      }
      let target = if bridge { spans } else { roads }
      let mut x0 = 256000
      let mut y0 = 144000
      let mut x1 = 0
      let mut y1 = 0
      for p in points {
        x0 = x0.min(p.0)
        x1 = x1.max(p.0)
        y0 = y0.min(p.1)
        y1 = y1.max(p.1)
      }
      target.push({
        "id": roof_id(if bridge { "bridge" } else { "road" }, target.length()),
        "class": ["arterial", "collector", "local"][level],
        "detail": if detail == 0 {
          "mainline"
        } else {
          "ramp"
        },
        "name": if label.has_prefix("link-") {
          ""
        } else {
          label
        },
        "bounds": [x0, y0, x1, y1],
        "points": j(points),
      })
    }
  }
  (roads, spans)
}

///|
fn transport_metro(rail : Json, stations : Json) -> Json raise {
  let mut geometry = []
  for way in items(rail, "elements") {
    let tags = maybe(way, "tags")
    if optional_text(tags, "name") == "北京地铁17号线北段" &&
      optional_text(tags, "railway") == "subway" {
      let points = items(way, "geometry")
      if points.length() > geometry.length() {
        geometry = points
      }
    }
  }
  let mut best = []
  for path in clip_runs(geometry) {
    if path.length() > best.length() {
      best = path
    }
  }
  guard best.length() >= 2 else {
    fail("Missing in-bounds northern Line 17 alignment")
  }
  let path = simplify_way(best, 0.12)
  if path[0].1 > path.last().unwrap().1 {
    path.rev_in_place()
  }
  let specs = [
    ("未来科学城北", "英才北一街", (125000, 52000)),
    ("未来科学城", "英才南一街", (126500, 88000)),
  ]
  let points = []
  let elements = items(stations, "elements")
  for item in specs {
    let mut selected = None
    for node in elements {
      let tags = maybe(node, "tags")
      if optional_text(tags, "name") == item.0 &&
        (
          selected is None ||
          optional_text(tags, "public_transport") == "station"
        ) {
        selected = Some(node)
      }
    }
    guard selected is Some(node) else { fail("Missing station " + item.0) }
    let point = osm_project(node)
    guard quantize(point, 1000) == item.2 else {
      fail("Calibration drift for " + item.0)
    }
    points.push(point)
  }
  let exits : Array[Array[Json]] = [[], []]
  for node in elements {
    let tags = maybe(node, "tags")
    let label = optional_text(tags, "ref")
    if optional_text(tags, "railway") != "subway_entrance" || label == "" {
      continue
    }
    let p = osm_project(node)
    let i = if squared_distance(p, points[0]) <= squared_distance(p, points[1]) {
      0
    } else {
      1
    }
    let (x, y) = quantize(p, 1000)
    exits[i].push({
      "label": label,
      "sourceNodeId": val(node, "id"),
      "xMillis": x,
      "yMillis": y,
      "destination": specs[i].1,
    })
  }
  let records : Array[Json] = []
  for i, item in specs {
    guard !exits[i].is_empty() else {
      fail("Missing subway entrances for " + item.0)
    }
    exits[i].sort_by((a, b) => {
      str(val(a, "label")).lexical_compare(str(val(b, "label")))
    })
    records.push({
      "name": item.0 + "站",
      "xMillis": item.2.0,
      "yMillis": item.2.1,
      "exits": j(exits[i]),
    })
  }
  {
    "lineId": "beijing-metro-line-17",
    "path": j(encode_way(path)),
    "stations": j(records),
  }
}
