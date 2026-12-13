///|
struct RoofConfig {
  neutral : Int32
  bright : Int32
  weight : Double
  dilation : Int32
  erosion : Int32
  component_min : Int32
  piece_min : Int32
  evidence_min : Int32
  ratio_min : Double
  max_distance : Int32
}

///|
fn decimal(j : Json) -> Double {
  guard j is Number(n, ..) else { abort("Expected number") }
  n
}

///|
fn roof_parameters(opts : Map[String, String]) -> RoofConfig raise {
  fn parameter(name : String, fallback : Double) -> Double raise {
    guard opts.get("--" + name) is Some(text) else { return fallback }
    guard @json.parse(text) is Number(n, ..) && n.is_finite() else {
      fail("Expected finite " + name)
    }
    n
  }
  fn integer(name : String, fallback : Int32) -> Int32 raise {
    let n = parameter(name, fallback.to_double())
    guard n >= 0 && n <= 100000000 && n.to_int().to_double() == n else {
      fail("Expected nonnegative integer " + name)
    }
    n.to_int()
  }
  // Kept for compatibility with earlier tile workflows. Scores have never
  // been a filter for the single-source provenance algorithm.
  ignore(parameter("tile-score-min", 0.48))
  {
    neutral: integer("neutral-spread", 30),
    bright: integer("bright-min", 135),
    weight: parameter("mid-weight", 0.45),
    dilation: integer("road-dilation", 2),
    erosion: integer("source-erosion", 1),
    component_min: integer("source-component-min-pixels", 20),
    piece_min: integer("source-piece-min-pixels", 12),
    evidence_min: integer("min-anchor-evidence-pixels", 6),
    ratio_min: parameter("min-anchor-evidence-ratio", 0.12),
    max_distance: integer("max-legal-distance", 14),
  }
}

///|
struct Samples {
  source : Image
  candidates : Mask
  surface : Mask
  bright : Mask
  mid : Mask
  core : Mask
  roads : Mask
  terrain : Array[String]
  block : FixedArray[Int32]
  blocks : Array[Array[Int32]]
  legal : Array[Array[Int32]]
  pieces : Array[Array[Int32]]
}

///|
fn Samples::code(self : Samples, key : Int32) -> String {
  let x = key % Width
  self.terrain[key / Width][x:x + 1].to_owned()
}

///|
fn Samples::bounds(self : Samples, key : Int32) -> (Int32, Int32, Int32, Int32) {
  let x = key % Width
  let y = key / Width
  (
    x * self.source.w / Width,
    y * self.source.h / Height,
    (x + 1) * self.source.w / Width,
    (y + 1) * self.source.h / Height,
  )
}

///|
fn Samples::pixels(self : Samples, key : Int32, mask : Mask) -> Int32 {
  let (x0, y0, x1, y1) = self.bounds(key)
  let mut n = 0
  for y in y0..<y1 {
    for x in x0..<x1 {
      n += mask.get(x, y)
    }
  }
  n
}

///|
fn Image::cell(self : Image, p : Int32) -> Int32 {
  // Invert the half-open tile bounds exactly, including remainder pixels.
  let gx = ((p % self.w + 1) * Width - 1) / self.w
  let gy = ((p / self.w + 1) * Height - 1) / self.h
  grid_key(gx, gy)
}

///|
fn sample_roofs(
  opts : Map[String, String],
  config : RoofConfig,
  image_path : String,
) -> Samples raise {
  let source = read_png(image_path)
  let candidates = road_candidates(source)
  let surface = candidates.largest_border()
  let terrain = labels(
    opts.get_or_default("--semantic", Tilemap + "/wenyu_reference_labels.json"),
  )
  let roads = grid_mask(
    labels(
      opts.get_or_default("--roads", Tilemap + "/wenyu_reference_roads.json"),
    ),
    "MRb",
  )
  let excluded = surface.dilate(config.dilation)
  let bright = Mask::make(source.w, source.h)
  let mid = Mask::make(source.w, source.h)
  for p, bit in excluded.bits {
    if bit != 0 {
      continue
    }
    let r = source.rgb[p * 3].to_int()
    let g = source.rgb[p * 3 + 1].to_int()
    let b = source.rgb[p * 3 + 2].to_int()
    let spread = r.max(g).max(b) - r.min(g).min(b)
    let v = r + g + b
    if spread <= config.neutral && v >= config.bright * 3 && v <= 750 {
      bright.bits[p] = 1
    }
    if spread <= 20 && v >= 300 && v < config.bright * 3 {
      mid.bits[p] = 1
    }
  }
  let near = bright.dilate(2)
  let mut core = bright.copy()
  for p, bit in mid.bits {
    if bit == 1 && near.bits[p] == 1 {
      core.bits[p] = 1
    }
  }
  for _ in 0..<config.erosion {
    core = core.erode()
    if core.count() == 0 {
      break
    }
  }
  let pieces = core
    .components(dirs=[(1, 0), (-1, 0), (0, 1), (0, -1)])
    .filter(group => group.length() >= config.component_min)
  let blocks = roads.enclosed()
  let block = FixedArray::make(Width * Height, -1)
  let legal = Array::makei(blocks.length(), _ => [])
  for i, cells in blocks {
    for p in cells {
      block[p] = i
    }
  }
  let buildable = grid_mask(terrain, "uUc")
  for y in 1..<(Height - 3) {
    for x in 1..<(Width - 3) {
      let id = block[grid_key(x, y)]
      if id < 0 {
        continue
      }
      let mut frontage = false
      let mut suitable = 0
      let mut same = true
      for dy in -1..<=3 {
        for dx in -1..<=3 {
          let key = grid_key(x + dx, y + dy)
          if dx < 0 || dx == 3 || dy < 0 || dy == 3 {
            if roads.bits[key] == 1 {
              frontage = true
            }
          } else {
            if block[key] != id {
              same = false
            }
            suitable += buildable.bits[key]
          }
        }
      }
      if same && suitable >= 5 && frontage {
        legal[id].push(grid_key(x + 1, y + 1))
      }
    }
  }
  {
    source,
    candidates,
    surface,
    bright,
    mid,
    core,
    roads,
    terrain,
    block,
    blocks,
    legal,
    pieces,
  }
}

///|
struct Roof {
  origin : Int32
  block : Int32
  cell : Int32
  area : Int32
  bounds : (Int32, Int32, Int32, Int32)
  amount : Int32
  total : Int32
  distance : Int32
  style : Int32
}

///|
fn Roof::score(self : Roof) -> (Int32, Int32, Int32, Int32) {
  (self.amount, self.area, -self.distance, -self.origin)
}

///|
let styles : Array[(String, String, (Int32, Int32, Int32))] = [
  ("lowrise", "l", (252, 211, 77)),
  ("row", "r", (251, 146, 60)),
  ("block", "b", (239, 68, 68)),
  ("tower", "t", (168, 85, 247)),
  ("courtyard", "q", (236, 72, 153)),
  ("campus", "c", (59, 130, 246)),
  ("civic", "v", (20, 184, 166)),
  ("industrial", "i", (100, 116, 139)),
]

///|
fn roof_style(
  w : Int32,
  h : Int32,
  area : Int32,
  campus : Int32,
  dense : Int32,
  value : Double,
) -> Int32 {
  let aspect = w.max(h).to_double() / w.min(h).to_double()
  let fill = area.to_double() / (w * h).to_double()
  if campus * 100 >= area * 62 {
    if area >= 700 && aspect >= 1.55 {
      return 7
    }
    if area >= 260 {
      return 5
    }
    if area >= 100 && aspect <= 2 {
      return 6
    }
    return 5
  }
  if fill >= 0.22 && fill <= 0.62 && area >= 220 && aspect <= 2.3 {
    return 4
  }
  if aspect >= 2.5 && area >= 90 {
    return 1
  }
  if area >= 90 &&
    area <= 420 &&
    aspect <= 1.55 &&
    fill >= 0.62 &&
    value >= 165 &&
    dense * 100 >= area * 35 {
    return 3
  }
  if area < 180 {
    0
  } else {
    2
  }
}

///|
fn select_roofs(s : Samples, cfg : RoofConfig) -> Array[Roof] {
  let best : Map[Int32, Roof] = Map([])
  let src = s.source
  for origin, group in s.pieces {
    let mut intensity = 0.0
    let parts : Map[Int32, Array[Int32]] = Map([])
    for p in group {
      let cell = src.cell(p)
      let id = s.block[cell]
      intensity += (src.rgb[p * 3].to_int() +
        src.rgb[p * 3 + 1].to_int() +
        src.rgb[p * 3 + 2].to_int()).to_double() /
        3
      if id < 0 || s.legal[id].is_empty() || !"uUc".contains(s.code(cell)) {
        continue
      }
      if !parts.contains(id) {
        parts[id] = []
      }
      parts[id].push(p)
    }
    let mean = intensity / group.length().to_double()
    for id, part in parts {
      let area = part.length()
      if area < cfg.piece_min {
        continue
      }
      let mut left = src.w
      let mut top = src.h
      let mut right = 0
      let mut bottom = 0
      let mut sum_x = 0
      let mut sum_y = 0
      let mut campus = 0
      let mut dense = 0
      let counts : Map[Int32, Int32] = Map([])
      for p in part {
        left = left.min(p % src.w)
        top = top.min(p / src.w)
        right = right.max(p % src.w)
        bottom = bottom.max(p / src.w)
        let cell = src.cell(p)
        sum_x += cell % Width
        sum_y += cell / Width
        counts[cell] = counts.get_or_default(cell, 0) + 1
        if s.code(cell) == "c" {
          campus += 1
        }
        if s.code(cell) == "U" {
          dense += 1
        }
      }
      let cx = sum_x.to_double() / area.to_double()
      let cy = sum_y.to_double() / area.to_double()
      let mut winner : (Int32, Int32, Int32, Int32)? = None
      let mut cell_size = 0
      for cell, amount in counts {
        let x = cell % Width
        let y = cell / Width
        if x % 2 != 0 || y % 2 != 0 || amount < cfg.evidence_min {
          continue
        }
        let dx = (x.to_double() + 0.5 - cx).abs()
        let dy = (y.to_double() + 0.5 - cy).abs()
        if dx > 6 || dy > 6 || s.pixels(cell, s.surface) != 0 {
          continue
        }
        let (x0, y0, x1, y1) = s.bounds(cell)
        let n = (x1 - x0) * (y1 - y0)
        if amount.to_double() / n.to_double() < cfg.ratio_min {
          continue
        }
        let dist = s.legal[id].fold(init=1000000, (best, q) => {
          best.min((x + 1 - q % Width).abs() + (y + 1 - q / Width).abs())
        })
        if dist > cfg.max_distance {
          continue
        }
        let score = (
          amount * 100 - dist * 20 - ((dx + dy) * 2).to_int(),
          amount,
          -dist,
          -cell,
        )
        if winner is Some(previous) && previous >= score {
          continue
        }
        winner = Some(score)
        cell_size = n
      }
      guard winner is Some((_, amount, distance, position)) else { continue }
      let style = roof_style(
        right - left + 1,
        bottom - top + 1,
        area,
        campus,
        dense,
        mean,
      )
      let roof : Roof = {
        origin,
        block: id,
        cell: -position,
        area,
        bounds: (left, top, right, bottom),
        amount,
        total: cell_size,
        distance: -distance,
        style,
      }
      if !best.contains(id) || best[id].score() < roof.score() {
        best[id] = roof
      }
    }
  }
  let result = best.values().to_array()
  result.sort_by_key(r => r.cell)
  result
}
