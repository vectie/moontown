///|
fn grid_key(x : Int32, y : Int32) -> Int32 {
  y * Width + x
}

///|
fn road_neighbors(s : Mask, key : Int32) -> Array[Int32] {
  let x = key % Width
  let y = key / Width
  let ns = []
  for d in [(1, 0), (-1, 0), (0, 1), (0, -1)] {
    if s.at(x + d.0, y + d.1) {
      ns.push(key + d.1 * Width + d.0)
    }
  }
  ns
}

///|
fn elbow(start : Int32, end : Int32, horizontal : Bool) -> Array[Int32] {
  let mut x = start % Width
  let mut y = start / Width
  let path = [start]
  for direction in [horizontal, !horizontal] {
    if direction {
      while x != end % Width {
        x += if x < end % Width { 1 } else { -1 }
        path.push(grid_key(x, y))
      }
    } else {
      while y != end / Width {
        y += if y < end / Width { 1 } else { -1 }
        path.push(grid_key(x, y))
      }
    }
  }
  path
}

///|
fn score_route(
  path : Array[Int32],
  reference : Array[Int32],
  roads : Mask,
) -> Int32 {
  let mut sum = 0
  let mut maximum = 0
  for i, p in path {
    if roads.bits[p] != 0 && !reference.contains(p) {
      return 10000
    }
    if i > 1 &&
      i < path.length() - 2 &&
      road_neighbors(roads, p).any(q => !reference.contains(q)) {
      return 10000
    }
    let d = reference.fold(init=100, (best, q) => {
      best.min((q % Width - p % Width).abs() + (q / Width - p / Width).abs())
    })
    maximum = maximum.max(d)
    sum += d
  }
  maximum * 100 + sum
}

///|
/// Replace a degree-two chain only if the lower-cost elbow stays within three
/// cells and creates no crossings or side contacts. Closed rings without an
/// anchor retain every source cell.
fn simplify_roads(roads : Mask) -> Mask {
  let out = roads.copy()
  let anchors = []
  let is_anchor = Mask::make(Width, Height)
  for i, value in roads.bits {
    if value > 0 && road_neighbors(roads, i).length() != 2 {
      anchors.push(i)
      is_anchor.bits[i] = 1
    }
  }
  anchors.sort_by_key(p => (p % Width, p / Width))
  let visited = Set([])
  let chains = []
  for a in anchors {
    for b in road_neighbors(roads, a) {
      if visited.contains(pair(a, b)) {
        continue
      }
      visited.insert(pair(a, b))
      let path = [a, b]
      let mut current = b
      let mut previous = a
      while is_anchor.bits[current] == 0 {
        let options = road_neighbors(roads, current)
        let next = if options[0] == previous { options[1] } else { options[0] }
        out.bits[current] = 0
        visited.insert(pair(current, next))
        path.push(next)
        previous = current
        current = next
      }
      chains.push(path)
    }
  }
  for path in chains {
    if path.length() <= 3 {
      for p in path {
        out.bits[p] = 1
      }
      continue
    }
    for start = 0; start < path.length() - 1; start = start + 10 {
      let stop = (start + 10).min(path.length() - 1)
      let raw = path[start:stop + 1].to_owned()
      let first = elbow(path[start], path[stop], true)
      let second = elbow(path[start], path[stop], false)
      let a = score_route(first, raw, roads)
      let b = score_route(second, raw, roads)
      let selected = if a.min(b) >= 400 {
        raw
      } else if a <= b {
        first
      } else {
        second
      }
      for p in selected {
        out.bits[p] = 1
      }
    }
  }
  out
}

///|
fn grid_mask(rows : Array[String], codes : String) -> Mask {
  let mask = Mask::make(Width, Height)
  for y, row in rows {
    for x in 0..<Width {
      if codes.contains_code_unit(row[x]) {
        mask.bits[grid_key(x, y)] = 1
      }
    }
  }
  mask
}

///|
fn sizes(groups : Array[Array[Int32]]) -> Array[Int32] {
  let values = groups.map(part => part.length())
  values.sort_by((a, b) => b.compare(a))
  values
}

///|
fn filename(path : String) -> String {
  if path.rev_find("/") is Some(i) {
    path[i + 1:].to_owned()
  } else {
    path
  }
}

///|
fn build_roads(opts : Map[String, String]) -> Json raise {
  let image = opts.get_or_default(
    "--source",
    Tilemap + "/wenyu_topdown_semantic.png",
  )
  let semantic = opts.get_or_default(
    "--semantic",
    Tilemap + "/wenyu_reference_labels.json",
  )
  let source = labels(semantic)
  let candidates = road_candidates(read_png(image))
  let surface = candidates.largest_border()
  let skeleton = thin(surface)
  let depth = surface.depth()
  let projected = Mask::make(Width, Height)
  let arterial = Mask::make(Width, Height)
  for p, v in skeleton.bits {
    if v == 0 {
      continue
    }
    let index = grid_key(
      p % skeleton.w * Width / skeleton.w,
      p / skeleton.w * Height / skeleton.h,
    )
    projected.bits[index] = 1
    if depth.bits[p] >= 3 {
      arterial.bits[index] = 1
    }
  }
  let center = thin(projected)
  let nearby = arterial.dilate(1)
  for i, bit in center.bits {
    if bit == 0 {
      nearby.bits[i] = 0
    }
  }
  center.join_diagonals(major=nearby)
  let roads = simplify_roads(center)
  let major = nearby.dilate(2)
  let known = grid_mask(source, "M").dilate(1)
  let bridges = near_bridge(source)
  let groups = sizes(roads.components(dirs=cardinal))
  guard groups.length() == 1 else { fail("Road graph is not four-connected") }
  let blocks = sizes(roads.enclosed())
  let raw = grid_mask(source, "MRb")
  let raw_groups = sizes(raw.components(dirs=cardinal))
  let mut straight = 0
  let mut turns = 0
  let counts = [0, 0, 0]
  let rows = Array::makei(Height, y => {
    let line = StringBuilder()
    for x in 0..<Width {
      let p = grid_key(x, y)
      if roads.bits[p] == 0 {
        line.write_char('.')
        continue
      }
      let ns = road_neighbors(roads, p)
      if ns.length() == 2 {
        if ns[0] + ns[1] == 2 * p {
          straight += 1
        } else {
          turns += 1
        }
      }
      let kind = if bridges.bits[p] != 0 {
        2
      } else if major.bits[p] != 0 || known.bits[p] != 0 {
        0
      } else {
        1
      }
      counts[kind] = counts[kind] + 1
      line.write_char(['M', 'R', 'b'][kind])
    }
    line.to_string()
  })
  let (presentation, metro, provenance, metrics) = build_schematic(
    rows,
    opts.get_or_default("--schematic", "../wenyu-native-schematic-v1.json"),
  )
  {
    "schema": "moontown.wenyu_road_graph.v1",
    "source": {
      "path": "asset://tilemap/" + filename(image),
      "semanticLabels": "asset://tilemap/" + filename(semantic),
      "semanticSchema": val(load(semantic), "schema"),
      "method": "neutral road-surface segmentation, largest border-connected component, Zhang-Suen centerline, 256x144 projection, four-neighbor elbow repair, and topology-safe rectilinear corridor simplification",
    },
    "tileGrid": { "width": Width, "height": Height },
    "legend": {
      ".": { "kind": "not-road" },
      "M": { "kind": "road-major" },
      "R": { "kind": "road" },
      "b": { "kind": "bridge" },
    },
    "presentationLegend": {
      ".": { "kind": "not-curated", "neverVisible": true },
      "P": { "kind": "road-primary", "minZoomMillis": 0 },
      "S": { "kind": "road-secondary", "minZoomMillis": 340 },
      "A": { "kind": "road-access", "minZoomMillis": 580 },
    },
    "extraction": {
      "neutralRgbSpreadMax": 18,
      "roadValueMin": 175,
      "roadValueMax": 240,
      "majorHalfWidthMinSourcePixels": 3,
      "rectilinearCorridorStrideTiles": 10,
      "rectilinearMaxDeviationTiles": 3,
      "bridgeEvidenceRadiusTiles": 2,
      "majorEvidenceRadiusTiles": 1,
    },
    "metrics": {
      "sourceCandidatePixels": candidates.count(),
      "sourceConnectedRoadPixels": surface.count(),
      "sourceCenterlinePixels": skeleton.count(),
      "roadTiles": roads.count(),
      "road-major": counts[0],
      "road": counts[1],
      "bridge": counts[2],
      "connectedComponents4": groups.length(),
      "largestComponent4": groups[0],
      "enclosedLandBlocks": blocks.length(),
      "largestEnclosedLandBlocks": j(
        blocks[:blocks.length().min(12)].to_owned(),
      ),
      "degreeTwoStraightTiles": straight,
      "degreeTwoTurnTiles": turns,
      "degreeTwoTurnPermille": turns * 1000 / (straight + turns).max(1),
      "rawSemanticRoadTiles": raw.count(),
      "rawSemanticConnectedComponents4": raw_groups.length(),
      "rawSemanticLargestComponent4": raw_groups[0],
    },
    "presentationProvenance": provenance,
    "presentationMetrics": metrics,
    "openMapReview": {
      "provider": "OpenStreetMap",
      "role": "topology and real-world hierarchy review only; not embedded because the Wenyu raster has no georeferencing transform",
      "energyValleyCenter": { "lat": 40.112, "lon": 116.4515 },
      "url": "https://www.openstreetmap.org/#map=15/40.1120/116.4515",
    },
    "rows": j(rows),
    "presentationRows": j(presentation),
    "line17": metro,
  }
}
