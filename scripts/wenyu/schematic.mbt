///|
fn required(o : Json, key : String) -> Json raise {
  guard o is Object(fields) && fields.get(key) is Some(value) else {
    fail("Missing " + key)
  }
  value
}

///|
fn nonempty(item : Json, key : String) -> String raise {
  guard required(item, key) is String(s) && s != "" else {
    fail("Empty " + key)
  }
  s
}

///|
fn coordinate(v : Json, lower : Int32, upper : Int32) -> Int32 raise {
  guard v is Number(n, ..) &&
    n >= lower.to_double() &&
    n < upper.to_double() &&
    n.to_int().to_double() == n &&
    v.stringify() == n.to_int().to_string() else {
    fail("Expected in-range integer coordinate")
  }
  n.to_int()
}

///|
fn path_points(item : Json, scale : Int32) -> Array[(Int32, Int32)] raise {
  guard item is Array(vertices) && vertices.length() >= 2 else {
    fail("At least two vertices required")
  }
  let points = []
  for v in vertices {
    guard v is Array([x, y]) else { fail("Expected coordinate pair") }
    let p = (coordinate(x, 0, Width * scale), coordinate(y, 0, Height * scale))
    guard points.last() != Some(p) else { fail("Duplicate neighbor") }
    points.push(p)
  }
  points
}

///|
fn station_xyz(place : Json, display : Mask) -> (Int32, Int32) raise {
  let x = coordinate(required(place, "xMillis"), 0, Width * 1000)
  let y = coordinate(required(place, "yMillis"), 0, Height * 1000)
  guard display.at(x / 1000, y / 1000) else {
    fail("Station or exit left the curated road graph")
  }
  (x, y)
}

///|
fn line17(line : Json, display : Mask) -> (Json, Int32, Int32) raise {
  let path = path_points(required(line, "path"), 1000)
  let lod = required(line, "lod")
  for
    key, value in (
      {
        "pathMinZoomMillis": 0,
        "stationMinZoomMillis": 160,
        "exitMinZoomMillis": 720,
      } : Map[String, Int32]) {
    guard coordinate(required(lod, key), 0, 721) == value else {
      fail("Unsupported metro visibility threshold")
    }
  }
  guard required(line, "stations") is Array(items) && items.length() == 2 else {
    fail("Expected two Energy Valley stations")
  }
  let stations = []
  let names = Set([])
  let mut count = 0
  for station in items {
    let name = nonempty(station, "name")
    guard ["未来科学城北站", "未来科学城站"].contains(name) &&
      !names.contains(name) else {
      fail("Invalid station name")
    }
    names.insert(name)
    let (x, y) = station_xyz(station, display)
    guard path.contains((x, y)) else { fail("Station left the Line 17 path") }
    guard required(station, "exits") is Array(places) && !places.is_empty() else {
      fail("Station needs exits")
    }
    let labels = Set([])
    let positions = Set([])
    let exits : Array[Json] = []
    for place in places {
      let label = nonempty(place, "label")
      let destination = nonempty(place, "destination")
      let (u, v) = station_xyz(place, display)
      guard !labels.contains(label) && !positions.contains((u, v)) else {
        fail("Duplicate station exit")
      }
      labels.insert(label)
      positions.insert((u, v))
      let threshold = coordinate(required(place, "minZoomMillis"), 720, 721)
      exits.push({
        "label": label,
        "destination": destination,
        "xMillis": u,
        "yMillis": v,
        "minZoomMillis": threshold,
      })
      count += 1
    }
    let entry : Map[String, Json] = {
      "name": j(name),
      "xMillis": j(x),
      "yMillis": j(y),
      "exits": j(exits),
    }
    for k in ["labelOffsetXMillis", "labelOffsetYMillis"] {
      if station is Object(fields) && fields.get(k) is Some(v) {
        entry[k] = j(coordinate(v, -128000, 128001))
      }
    }
    stations.push(j(entry))
  }
  (
    {
      "path": j(path),
      "stations": j(stations),
      "lod": {
        "pathMinZoomMillis": 0,
        "stationMinZoomMillis": 160,
        "exitMinZoomMillis": 720,
      },
    },
    path.length(),
    count,
  )
}

///|
fn build_schematic(
  rows : Array[String],
  file : String,
) -> (Array[String], Json, Json, Json) raise {
  let metadata = load(file)
  let schema = "moontown.wenyu_native_schematic_authoring.v2"
  let digest = "sha256:" + sha(@utf8.encode(rows.join("\n") + "\n"))
  guard required(metadata, "schema") == j(schema) &&
    required(metadata, "expectedSemanticRowsSha256") == j(digest) else {
    fail("Native schematic schema or generated road digest changed: " + digest)
  }
  guard required(metadata, "corridors") is Array(corridors) &&
    !corridors.is_empty() else {
    fail("Missing native corridors")
  }
  let ids = Set([])
  let names = Set([])
  let classes = [0, 0, 0, 0]
  let priority = Mask::make(Width, Height)
  let roads = grid_mask(rows, "MRb")
  for route in corridors {
    let id = nonempty(route, "id")
    guard required(route, "name") is String(name) &&
      !ids.contains(id) &&
      !names.contains(name) else {
      fail("Invalid corridor identity")
    }
    ids.insert(id)
    if name != "" {
      names.insert(name)
    }
    let rank = match nonempty(route, "rank") {
      "P" => 3
      "S" => 2
      "A" => 1
      _ => fail("Unrecognized corridor rank")
    }
    classes[rank] = classes[rank] + 1
    let points = path_points(required(route, "vertices"), 1)
    let visited = Set([])
    for i in 1..<points.length() {
      let (ax, ay) = points[i - 1]
      let (bx, by) = points[i]
      guard ax == bx || ay == by else { fail("Diagonal presentation corridor") }
      for k, p in elbow(grid_key(ax, ay), grid_key(bx, by), true) {
        if i > 1 && k == 0 {
          continue
        }
        guard !visited.contains(p) && roads.bits[p] == 1 else {
          fail("Corridor repeats or leaves a road")
        }
        visited.insert(p)
        priority.bits[p] = rank.max(priority.bits[p])
      }
    }
  }
  let counts = [0, 0, 0, 0]
  let bridge = [0, 0, 0, 0]
  let mut left = Width
  let mut top = Height
  let mut right = 0
  let mut bottom = 0
  let mut edges = 0
  let display = Array::makei(Height, y => {
    let line = StringBuilder()
    for x in 0..<Width {
      let rank = priority.get(x, y)
      line.write_char(['.', 'A', 'S', 'P'][rank])
      counts[rank] = counts[rank] + 1
      if rows[y][x:x + 1] == "b" {
        bridge[rank] = bridge[rank] + 1
      }
      if rank > 0 {
        left = left.min(x)
        right = right.max(x)
        top = top.min(y)
        bottom = bottom.max(y)
        if priority.at(x + 1, y) {
          edges += 1
        }
        if priority.at(x, y + 1) {
          edges += 1
        }
      }
    }
    line.to_string()
  })
  let (metro, points, exits) = line17(required(metadata, "line17"), priority)
  let a = counts[3]
  let b = counts[2]
  let c = counts[1]
  let expected : Json = {
    "primaryTiles": a,
    "secondaryTiles": b,
    "accessTiles": c,
  }
  guard required(metadata, "expectedPresentationCounts") == expected else {
    fail("Presentation counts changed")
  }
  let groups = sizes(priority.components(dirs=cardinal))
  let blocks = sizes(priority.enclosed())
  let n = a + b + c
  let metrics : Json = {
    "primaryTiles": a,
    "secondaryTiles": b,
    "accessTiles": c,
    "presentationRoadTiles": n,
    "hiddenSemanticRoadTiles": roads.count() - n,
    "connectedComponents4": groups.length(),
    "largestComponent4": groups[0],
    "primaryCorridors": classes[3],
    "secondaryCorridors": classes[2],
    "accessCorridors": classes[1],
    "namedCorridors": names.length(),
    "displayBounds": [left, top, right, bottom],
    "displayCycleRank": edges - n + groups.length(),
    "enclosedDisplayBlocks": blocks.length(),
    "largestEnclosedDisplayBlocks": j(
      blocks[:blocks.length().min(4)].to_owned(),
    ),
    "bridgeTilesByRank": {
      "primary": bridge[3],
      "secondary": bridge[2],
      "access": bridge[1],
    },
    "line17PathPoints": points,
    "line17Stations": 2,
    "line17Exits": exits,
    "lod": {
      "overview": {
        "maxZoomMillis": 339,
        "visibleCodes": ["P"],
        "visibleRoadTiles": a,
        "semanticFallback": false,
      },
      "district": {
        "minZoomMillis": 340,
        "maxZoomMillis": 579,
        "visibleCodes": ["P", "S"],
        "visibleRoadTiles": a + b,
        "semanticFallback": false,
      },
      "access": {
        "minZoomMillis": 580,
        "maxZoomMillis": 719,
        "visibleCodes": ["P", "S", "A"],
        "visibleRoadTiles": n,
        "semanticFallback": false,
      },
      "close": {
        "minZoomMillis": 720,
        "visibleCodes": ["P", "S", "A"],
        "visibleRoadTiles": n,
        "showStationExits": true,
        "semanticFallback": false,
      },
    },
  }
  let provenance : Map[String, Json] = if metadata
    is { "provenance": Object(fields), .. } {
    fields
  } else {
    Map([])
  }
  provenance["authoringSchema"] = j(schema)
  provenance["authoringInput"] = j("repo://scripts/" + filename(file))
  provenance["semanticRowsSha256"] = j(digest)
  provenance["semanticRowsUnchanged"] = j(true)
  provenance["runtimeScope"] = j("native presentation only")
  provenance["osmRuntimeActivated"] = j(false)
  provenance["semanticCloseReveal"] = j(false)
  (display, metro, j(provenance), metrics)
}
