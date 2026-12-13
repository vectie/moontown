///|
fn near_bridge(rows : Array[String]) -> Mask {
  let bridges = Mask::make(Width, Height)
  for y, row in rows {
    for x in 0..<Width {
      if row[x:x + 1] == "b" {
        bridges.bits[y * Width + x] = 1
      }
    }
  }
  bridges.dilate(2)
}

///|
fn bridge_spans(codes : Array[String]) -> Array[(Int32, Int32)] raise {
  let sections : Array[(Int32, Int32)] = []
  for i, code in codes {
    if !"brlw".contains(code) {
      continue
    }
    if sections.last() is Some((a, b)) && i == b + 1 {
      sections[sections.length() - 1] = (a, i)
    } else {
      sections.push((i, i))
    }
  }
  let expanded : Array[(Int32, Int32)] = []
  for section in sections {
    let (left, right) = if section.0 == section.1 {
      ((section.0 - 1).max(0), (section.1 + 1).min(codes.length() - 1))
    } else {
      section
    }
    guard left < right else { fail("Undrawable bridge span") }
    if expanded.last() is Some((a, b)) && left <= b {
      expanded[expanded.length() - 1] = (a, b.max(right))
    } else {
      expanded.push((left, right))
    }
  }
  for span in expanded {
    guard codes[span.0:span.1 + 1].contains("b") else {
      fail("Bridge lacks semantic evidence")
    }
  }
  expanded
}

///|
fn intersection_graph(
  s : Mask,
  rows : Array[String],
  points : Array[Junction],
  ranks : Array[Int32],
  terminals : Int32,
) -> Json raise {
  let (nodes, paths, missing, count) = compress_routes(s, points, ranks)
  let near = near_bridge(rows)
  let grid = Mask::make(Width, Height)
  let mut bridges = 0
  let mut evidence = 0
  let mut vertices = 0
  let mut segments = 0
  let edges : Array[Json] = []
  for i, line in paths {
    let path : Array[(Int32, Int32)] = []
    let codes = []
    for p in line.path {
      let (x, y) = project_millis(s, p)
      if path.last() is Some((px, py)) {
        let delta = (x - px).abs().max((y - py).abs())
        guard delta > 0 && delta <= 154 else { fail("Non-source preview step") }
      }
      path.push((x, y))
      let gx = p % s.w * Width / s.w
      let gy = p / s.w * Height / s.h
      grid.bits[gy * Width + gx] = 1
      let code = rows[gy][gx:gx + 1].to_owned()
      if "rlw".contains(code) && !near.at(gx, gy) {
        fail("Unreviewed water conflict")
      }
      if code == "b" {
        evidence += 1
      }
      codes.push(code)
    }
    let spans = bridge_spans(codes)
    bridges += spans.length()
    vertices += spans.fold(init=0, (sum, span) => sum + span.1 - span.0 + 1)
    segments += path.length() - 1
    edges.push({
      "id": label_id("edge", i),
      "from": line.a,
      "to": line.b,
      "pathMillis": j(path),
      "sourceLengthPixels": path.length() - 1,
      "confidence": confidence_labels[line.rank],
      "bridgeSpans": j(
        spans.map(span => ({ "fromIndex": span.0, "toIndex": span.1 } : Json)),
      ),
    })
  }
  grid.join_diagonals()
  let n = points.length() + nodes.length()
  let metrics : Json = {
    "nodes": points.length(),
    "routingNodes": nodes.length(),
    "totalGraphNodes": n,
    "edges": edges.length(),
    "components": count,
    "cycleRank": edges.length() - n + count,
    "terminalsOmitted": terminals,
    "unrepresentedVerifiedArms": missing,
    "bridges": bridges,
    "bridgeEvidenceVertices": evidence,
    "bridgeSpanVertices": vertices,
    "waterConflicts": 0,
    "sourceSegments": segments,
    "enclosedBlocks": grid.enclosed().length(),
  }
  let expected : Json = {
    "nodes": 145,
    "routingNodes": 38,
    "totalGraphNodes": 183,
    "edges": 216,
    "components": 1,
    "cycleRank": 34,
    "terminalsOmitted": 160,
    "unrepresentedVerifiedArms": 193,
    "bridges": 5,
    "bridgeEvidenceVertices": 66,
    "bridgeSpanVertices": 68,
    "waterConflicts": 0,
    "sourceSegments": 14141,
    "enclosedBlocks": 34,
  }
  guard metrics == expected else {
    fail("Preview acceptance changed: " + metrics.stringify())
  }
  {
    "method": "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression",
    "metrics": metrics,
    "routingNodes": j(nodes),
    "edges": j(edges),
  }
}

///|
fn Image::paint(
  self : Image,
  x : Int32,
  y : Int32,
  color : (Int32, Int32, Int32),
) -> Unit {
  if x < 0 || y < 0 || x >= self.w || y >= self.h {
    return
  }
  let p = (y * self.w + x) * 3
  self.rgb[p] = color.0.to_byte()
  self.rgb[p + 1] = color.1.to_byte()
  self.rgb[p + 2] = color.2.to_byte()
}

///|
fn Image::circle(
  self : Image,
  x : Int32,
  y : Int32,
  r : Int32,
  color : (Int32, Int32, Int32),
) -> Unit {
  for dx in -r..<=r {
    for dy in -r..<=r {
      if dx * dx + dy * dy <= r * r + r {
        self.paint(x + dx, y + dy, color)
      }
    }
  }
}

///|
fn intersections(opts : Map[String, String]) -> Json raise {
  let source = opts.get_or_default(
    "--source",
    Tilemap + "/wenyu_topdown_semantic.png",
  )
  let semantic = opts.get_or_default(
    "--semantic",
    Tilemap + "/wenyu_reference_labels.json",
  )
  let georef = opts.get_or_default(
    "--georef",
    Tilemap + "/georeference/wenyu-town-georef-v1.json",
  )
  let digest = sha(@fs.read_file_to_bytes(source))
  let label_digest = sha(@fs.read_file_to_bytes(semantic))
  guard digest ==
    "10d09f3fb45da0e6dbcfb89dee19051df23d8be4b6b5e28aafbd51817c64d93b" else {
    fail("Wenyu source digest changed")
  }
  guard label_digest ==
    "9b93cc1b9c55aa26ec5e2e21b177aea4cba97940e2a78fea06d36d04d84f6d89" else {
    fail("Semantic label digest changed")
  }
  let report = load(georef)
  let model = val(report, "selectedModel")
  let diagnostics = val(model, "diagnostics")
  let rotation = val(diagnostics, "rotationDegrees")
  let fitted = arr(val(diagnostics, "singularValuesMetersPerTile"))[0]
  // The centered native fit differs from the published scale by 6.2e-11 m.
  // Pin both results exactly. The interchange schema keeps the published value.
  let meters = j(37.86186326908114)
  let native_fit = fitted == j(37.86186326914268) &&
    optional_text(report, "controlSetSha256") ==
    "sha256:e120c1e1ac53fd7a7f2c5872b40646ac429b2d82acc99df70b2a8487171ebcde"
  let rms = val(val(val(model, "metrics"), "tiles"), "rms")
  guard rotation == j(22.924436871) &&
    (fitted == meters || native_fit) &&
    optional_text(model, "kind") == "similarity" &&
    rms == j(0.476397) else {
    fail("Authoring calibration changed")
  }
  let rows = labels(semantic)
  let roads = []
  for y, row in rows {
    for x in 0..<Width {
      let code = row[x:x + 1].to_owned()
      if "MRb".contains(code) {
        roads.push((x, y, code))
      }
    }
  }
  let image = read_png(source)
  let candidates = road_candidates(image)
  let surface = candidates.largest_border()
  let s = thin(surface)
  let (junctions, metrics, terminals) = find_junctions(candidates, surface, s)
  let points : Array[Json] = []
  let ranks = []
  let levels : Map[String, Int32] = { "high": 0, "medium": 0, "review": 0 }
  for i, point in junctions {
    let (rank, details) = evidence(s, point.p, roads)
    let label = confidence_labels[rank]
    levels[label] = levels[label] + 1
    ranks.push(rank)
    let (x, y) = project_millis(s, point.p)
    let px = point.p % s.w
    let py = point.p / s.w
    let kind = match point.arms {
      3 => "t"
      4 => "cross"
      _ => "complex"
    }
    points.push({
      "id": label_id("junction", i),
      "xMillis": x,
      "yMillis": y,
      "sourcePixel": { "x": px, "y": py },
      "kind": kind,
      "externalArms": point.arms,
      "sourceHalfWidthPixels": point.depth,
      "junctionCorePixels": point.pixels,
      "semanticEvidence": details,
    })
    if opts.contains("--preview") {
      image.circle(px, py, 7, (30, 30, 30))
      image.circle(px, py, 5, (255, 255, 255))
      image.circle(
        px,
        py,
        3,
        if point.arms == 3 {
          (255, 185, 41)
        } else {
          (255, 58, 119)
        },
      )
    }
  }
  metrics["semanticConfidence"] = j(levels)
  let graph = intersection_graph(s, rows, junctions, ranks, terminals)
  if opts.get("--preview") is Some(path) {
    image.save_png(path)
  }
  {
    "schema": "moontown.wenyu_reference_intersections.v2",
    "runtimeEligible": false,
    "tileGrid": {
      "width": Width,
      "height": Height,
      "coordinateUnit": "millitile",
    },
    "source": {
      "image": {
        "path": "asset://tilemap/wenyu_topdown_semantic.png",
        "sha256": "sha256:" + digest,
        "width": image.w,
        "height": image.h,
      },
      "semanticLabels": {
        "path": "asset://tilemap/wenyu_reference_labels.json",
        "sha256": "sha256:" + label_digest,
        "schema": val(load(semantic), "schema"),
        "role": "independent confidence only; never a point filter",
        "roadCodes": ["M", "R", "b"],
      },
    },
    "detector": {
      "method": "neutral border-connected source surface, Zhang-Suen skeleton, crossing-number branch pixels, external-arm tracing, native distance deduplication, and wide neutral roof rejection",
      "neutralRgbSpreadMax": 18,
      "roadValueMin": 175,
      "roadValueMax": 240,
      "crossingNumberMinimum": 3,
      "junctionDilationPixels": 7,
      "externalArmMarginPixels": 28,
      "externalArmMinimum": 3,
      "dedupDistanceMillis": 2250,
      "roofBlobHalfWidthMinimumPixels": 12,
      "semanticConfidenceThresholdsMillis": {
        "highMaximum": 750,
        "mediumMaximum": 2000,
      },
    },
    "authoringCalibration": {
      "source": "asset://tilemap/georeference/wenyu-town-georef-v1.json",
      "model": "similarity",
      "rotationDegrees": rotation,
      "metersPerTile": meters,
      "fitRmsTiles": rms,
      "runtimeEligible": false,
      "appliedToPoints": false,
      "scope": "authoring calibration only; no point transform or transport activation",
    },
    "metrics": j(metrics),
    "points": j(points),
    "previewGraph": graph,
  }
}
