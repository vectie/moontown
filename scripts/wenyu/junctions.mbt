///|
struct Junction {
  p : Int32
  arms : Int32
  depth : Int32
  pixels : Int32
}

///|
fn around(s : Mask, p : Int32, f : (Int32) -> Unit) -> Unit {
  let x = p % s.w
  let y = p / s.w
  for d in adjacent {
    if s.inside(x + d.0, y + d.1) {
      f(p + d.1 * s.w + d.0)
    }
  }
}

///|
fn arms_outside(s : Mask, cluster : Array[Int32]) -> Int32 {
  let mut x0 = s.w
  let mut y0 = s.h
  let mut x1 = 0
  let mut y1 = 0
  for p in cluster {
    x0 = x0.min(p % s.w)
    x1 = x1.max(p % s.w)
    y0 = y0.min(p / s.w)
    y1 = y1.max(p / s.w)
  }
  x0 = (x0 - 28).max(0)
  y0 = (y0 - 28).max(0)
  let window = Mask::make((x1 + 29).min(s.w) - x0, (y1 + 29).min(s.h) - y0)
  let region = Mask::make(window.w, window.h)
  for i in 0..<window.bits.length() {
    window.bits[i] = s.get(x0 + i % window.w, y0 + i / window.w)
  }
  for p in cluster {
    let i = (p / s.w - y0) * window.w + p % s.w - x0
    window.bits[i] = 0
    region.bits[i] = 1
  }
  let mut total = 0
  for part in window.components() {
    if part.any(i => {
        adjacent.any(d => region.at(i % window.w + d.0, i / window.w + d.1))
      }) {
      total += 1
    }
  }
  total
}

///|
fn terminal_count(
  s : Mask,
  groups : Array[Array[Int32]],
  points : Array[Junction],
) -> Int32 raise {
  let remaining = s.copy()
  let owner = FixedArray::make(s.bits.length(), -1)
  for i, point in points {
    owner[point.p] = i
  }
  for group in groups {
    let seeds = group.filter(p => owner[p] >= 0)
    guard seeds.length() <= 1 else { fail("Overlapping verified regions") }
    if seeds.length() == 1 {
      for p in group {
        owner[p] = owner[seeds[0]]
        remaining.bits[p] = 0
      }
    }
  }
  let mut count = 0
  for component in remaining.components() {
    let touches : Map[Int32, Bool] = Map([])
    for p in component {
      around(s, p, q => if owner[q] >= 0 { touches[owner[q]] = true })
    }
    if touches.length() == 1 {
      count += 1
    }
  }
  count
}

///|
fn distance2(x : Double, y : Double) -> Double {
  x * x + y * y
}

///|
fn find_junctions(
  candidates : Mask,
  surface : Mask,
  s : Mask,
) -> (Array[Junction], Map[String, Json], Int32) raise {
  let depth = surface.depth()
  let raw = Mask::make(s.w, s.h)
  for i, pixel in s.bits {
    if pixel == 1 && !s.border(i) && depth.bits[i] >= 1 && s.crossings(i) >= 3 {
      raw.bits[i] = 1
    }
  }
  let groups = raw.dilate(7).components()
  let raw_points : Array[Junction] = []
  for group in groups {
    let pixels = group.filter(i => raw.bits[i] == 1)
    if pixels.is_empty() {
      continue
    }
    let arms = arms_outside(s, group)
    if arms < 3 {
      continue
    }
    let cx = pixels.fold(init=0, (acc, p) => acc + p % s.w).to_double() /
      pixels.length().to_double()
    let cy = pixels.fold(init=0, (acc, p) => acc + p / s.w).to_double() /
      pixels.length().to_double()
    pixels.sort_by_key(p => {
      (
        -s.crossings(p),
        -depth.bits[p],
        distance2((p % s.w).to_double() - cx, (p / s.w).to_double() - cy),
        p,
      )
    })
    let p = pixels[0]
    raw_points.push({ p, arms, depth: depth.bits[p], pixels: pixels.length(), })
  }
  raw_points.sort_by_key(point => (-point.arms, -point.depth, point.p))
  let distinct : Array[Junction] = []
  for point in raw_points {
    if distinct.any(other => {
        let dx = (point.p % s.w - other.p % s.w) * Width
        let dy = (point.p / s.w - other.p / s.w) * Height
        distance2(
          dx.to_double() / s.w.to_double(),
          dy.to_double() / s.h.to_double(),
        ) <
        5.0625
      }) {
      continue
    }
    distinct.push(point)
  }
  let kept = distinct.filter(item => item.depth < 12)
  kept.sort_by_key(item => item.p)
  let counts : Map[Int32, Int32] = Map([])
  for point in kept {
    counts[point.arms] = counts.get_or_default(point.arms, 0) + 1
  }
  let by_arms : Map[String, Int32] = Map([])
  let kinds = counts.keys().to_array()
  kinds.sort()
  for kind in kinds {
    by_arms[kind.to_string()] = counts[kind]
  }
  let t = counts.get_or_default(3, 0)
  let crossings = counts.get_or_default(4, 0)
  let metrics : Map[String, Json] = {
    "neutralCandidatePixels": @json.to_json(candidates.count()),
    "largestBorderConnectedSurfacePixels": @json.to_json(surface.count()),
    "sourceSkeletonPixels": @json.to_json(s.count()),
    "rawJunctionPixels": @json.to_json(raw.count()),
    "expandedCandidateComponents": @json.to_json(groups.length()),
    "branchVerifiedClusters": @json.to_json(raw_points.length()),
    "deduplicatedBeforeRoofFilter": @json.to_json(distinct.length()),
    "roofBlobsDiscarded": @json.to_json(distinct.length() - kept.length()),
    "points": @json.to_json(kept.length()),
    "tJunctions": @json.to_json(t),
    "crossIntersections": @json.to_json(crossings),
    "complexIntersections": @json.to_json(kept.length() - t - crossings),
    "externalArmCounts": @json.to_json(by_arms),
  }
  guard kept.length() == 145 &&
    t == 84 &&
    crossings == 55 &&
    distinct.length() == 147 else {
    fail(
      "Intersection acceptance changed: " + @json.to_json(metrics).stringify(),
    )
  }
  (kept, metrics, terminal_count(s, groups, kept))
}

///|
fn project_millis(s : Mask, p : Int32) -> (Int32, Int32) {
  fn axis(x : Int32, w : Int32, n : Int32) -> Int32 {
    ((2 * x + 1) * n * 1000 + w) / (w * 2)
  }
  (axis(p % s.w, s.w, Width), axis(p / s.w, s.h, Height))
}

///|
fn label_id(prefix : String, i : Int32) -> String {
  prefix + "-" + i.to_string().pad_start(3, '0')
}

///|
let confidence_labels : Array[String] = ["high", "medium", "review"]

///|
fn evidence(
  s : Mask,
  point : Int32,
  roads : Array[(Int32, Int32, String)],
) -> (Int32, Json) raise {
  let mut best = 1.0e100
  let mut nearest = (0, 0, "")
  let dx = (2 * (point % s.w) + 1) * Width
  let dy = (2 * (point / s.w) + 1) * Height
  for cell in roads {
    let x = dx - (cell.0 * 2 + 1) * s.w
    let y = dy - (cell.1 * 2 + 1) * s.h
    let squared = distance2(
      x.to_double() * s.h.to_double(),
      y.to_double() * s.w.to_double(),
    )
    if squared < best {
      best = squared
      nearest = cell
    }
  }
  guard nearest.2 != "" else { fail("Missing semantic road evidence") }
  let distance = best.sqrt() / (2 * s.w * s.h).to_double()
  let level = if distance <= 0.75 { 0 } else if distance <= 2.0 { 1 } else { 2 }
  let data : Json = {
    "nearestDistanceMillis": (distance * 1000 + 0.5).to_int(),
    "confidence": confidence_labels[level],
    "nearestCell": { "x": nearest.0, "y": nearest.1, "code": nearest.2 },
  }
  (level, data)
}
