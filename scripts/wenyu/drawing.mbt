///|
/// Pixel labels keep offline review sheets independent of host font discovery.
let font : Map[Char, Array[Int32]] = {
  '0': [14, 17, 19, 21, 25, 17, 14],
  '1': [4, 12, 4, 4, 4, 4, 14],
  '2': [14, 17, 1, 2, 4, 8, 31],
  '3': [31, 2, 4, 2, 1, 17, 14],
  '4': [2, 6, 10, 18, 31, 2, 2],
  '5': [31, 16, 30, 1, 1, 17, 14],
  '6': [14, 16, 16, 30, 17, 17, 14],
  '7': [31, 1, 2, 4, 8, 8, 8],
  '8': [14, 17, 17, 14, 17, 17, 14],
  '9': [14, 17, 17, 15, 1, 1, 14],
  'A': [14, 17, 17, 31, 17, 17, 17],
  'B': [30, 17, 17, 30, 17, 17, 30],
  'C': [14, 17, 16, 16, 16, 17, 14],
  'D': [30, 17, 17, 17, 17, 17, 30],
  'E': [31, 16, 16, 30, 16, 16, 31],
  'F': [31, 16, 16, 30, 16, 16, 16],
  'G': [14, 17, 16, 23, 17, 17, 14],
  'H': [17, 17, 17, 31, 17, 17, 17],
  'I': [14, 4, 4, 4, 4, 4, 14],
  'J': [7, 2, 2, 2, 2, 18, 12],
  'K': [17, 18, 20, 24, 20, 18, 17],
  'L': [16, 16, 16, 16, 16, 16, 31],
  'M': [17, 27, 21, 21, 17, 17, 17],
  'N': [17, 25, 21, 21, 19, 17, 17],
  'O': [14, 17, 17, 17, 17, 17, 14],
  'P': [30, 17, 17, 30, 16, 16, 16],
  'Q': [14, 17, 17, 17, 21, 18, 13],
  'R': [30, 17, 17, 30, 20, 18, 17],
  'S': [15, 16, 16, 14, 1, 1, 30],
  'T': [31, 4, 4, 4, 4, 4, 4],
  'U': [17, 17, 17, 17, 17, 17, 14],
  'V': [17, 17, 17, 17, 17, 10, 4],
  'W': [17, 17, 17, 21, 21, 21, 10],
  'X': [17, 17, 10, 4, 10, 17, 17],
  'Y': [17, 17, 10, 4, 4, 4, 4],
  'Z': [31, 1, 2, 4, 8, 16, 31],
  '-': [0, 0, 0, 31, 0, 0, 0],
  '.': [0, 0, 0, 0, 0, 0, 4],
  ',': [0, 0, 0, 0, 0, 4, 8],
  '/': [1, 1, 2, 4, 8, 16, 16],
  '(': [2, 4, 8, 8, 8, 4, 2],
  ')': [8, 4, 2, 2, 2, 4, 8],
  '=': [0, 0, 31, 0, 31, 0, 0],
  '|': [4, 4, 4, 4, 4, 4, 4],
  ':': [0, 4, 0, 0, 4, 0, 0],
}

///|
fn Image::blank(w : Int32, h : Int32) -> Image {
  let rgb : FixedArray[Byte] = FixedArray::makei(w * h * 3, i => {
    match i % 3 {
      0 => 9
      1 => 18
      _ => 32
    }
  })
  { w, h, rgb, }
}

///|
fn Image::caption(
  self : Image,
  x : Int32,
  y : Int32,
  title : String,
  scale~ : Int32 = 1,
  color~ : (Int32, Int32, Int32) = (244, 247, 255),
) -> Unit {
  for i, ch in title.to_upper().to_array() {
    if font.get(ch) is Some(symbol) {
      for dy in 0..<(7 * scale) {
        for dx in 0..<(5 * scale) {
          if (symbol[dy / scale] & (1 << (4 - dx / scale))) != 0 {
            self.paint(x + i * 6 * scale + dx, y + dy, color)
          }
        }
      }
    }
  }
}

///|
fn Image::sample(self : Image, x : Int32, y : Int32) -> (Int32, Int32, Int32) {
  let offset = (y * self.w + x) * 3
  (
    self.rgb[offset].to_int(),
    self.rgb[offset + 1].to_int(),
    self.rgb[offset + 2].to_int(),
  )
}

///|
fn Image::blend(
  self : Image,
  x : Int32,
  y : Int32,
  color : (Int32, Int32, Int32),
  opacity : Int32,
) -> Unit {
  if x < 0 || y < 0 || x >= self.w || y >= self.h {
    return
  }
  let (r, g, b) = self.sample(x, y)
  let mix = (old : Int32, pixel : Int32) => {
    (old * (255 - opacity) + pixel * opacity + 127) / 255
  }
  self.paint(x, y, (mix(r, color.0), mix(g, color.1), mix(b, color.2)))
}

///|
fn lanczos_weights(
  input : Int32,
  output : Int32,
) -> Array[Array[(Int32, Double)]] {
  let scale = input.to_double() / output.to_double()
  let radius = 3.0 * scale.max(1.0)
  Array::makei(output, index => {
    let center = (index.to_double() + 0.5) * scale - 0.5
    let items = []
    let mut sum = 0.0
    for
      x in (center - radius).to_int().max(0)..<((center + radius).to_int() + 1).min(
        input,
      ) {
      let a = (x.to_double() - center) * 3.141592653589793 / scale.max(1.0)
      let weight = if a.abs() < 0.0000001 {
        1.0
      } else if a.abs() >= 9.42477796076938 {
        0.0
      } else {
        3.0 * @math.sin(a) * @math.sin(a / 3.0) / (a * a)
      }
      items.push((x, weight))
      sum += weight
    }
    items.map(t => (t.0, t.1 / sum))
  })
}

///|
fn Image::resize(self : Image, w : Int32, h : Int32) -> Image {
  let wx = lanczos_weights(self.w, w)
  let wy = lanczos_weights(self.h, h)
  let tmp = FixedArray::make(self.h * w * 3, 0.0)
  for y in 0..<self.h {
    for x in 0..<w {
      for tap in wx[x] {
        let input = (y * self.w + tap.0) * 3
        let out = (y * w + x) * 3
        for c in 0..<3 {
          tmp[out + c] = tmp[out + c] +
            self.rgb[input + c].to_int().to_double() * tap.1
        }
      }
    }
  }
  let result = Image::blank(w, h)
  for y in 0..<h {
    for x in 0..<w {
      for c in 0..<3 {
        let mut value = 0.0
        for tap in wy[y] {
          value += tmp[(tap.0 * w + x) * 3 + c] * tap.1
        }
        result.rgb[(y * w + x) * 3 + c] = (value + 0.5)
          .to_int()
          .max(0)
          .min(255)
          .to_byte()
      }
    }
  }
  result
}

///|
fn roof_preview(s : Samples, rows : Array[String], title : String) -> Image {
  let source = s.source
  let view : Image = { ..source, rgb: source.rgb.copy(), }
  let sparse = rows.fold(init=0, (n, row) => {
      n + row.to_array().filter(c => c != '.').length()
    }) <=
    100
  for y, row in rows {
    for x in 0..<Width {
      let code = row[x:x + 1].to_owned()
      let road = s.roads.at(x, y)
      if !road && code == "." {
        continue
      }
      let (x0, y0, x1, y1) = s.bounds(grid_key(x, y))
      let color = if road {
        (255, 255, 255)
      } else {
        styles.filter(item => item.1 == code)[0].2
      }
      let alpha = if road { 72 } else { 224 }
      for v in y0..<y1 {
        for u in x0..<x1 {
          view.blend(u, v, color, alpha)
        }
      }
      if sparse && !road {
        for dy in -5..<=5 {
          for dx in -5..<=5 {
            let d = dx * dx + dy * dy
            if d >= 13 && d <= 30 {
              view.blend((x0 + x1) / 2 + dx, (y0 + y1) / 2 + dy, color, 224)
            }
          }
        }
      }
    }
  }
  let preview = view.resize(1280, 720)
  for y in 0..<48 {
    for x in 0..<1280 {
      preview.blend(x, y, (9, 18, 32), 235)
    }
  }
  preview.caption(16, 16, title, scale=if title.length() > 103 { 1 } else { 2 })
  preview
}

///|
fn roof_images(
  s : Samples,
  roofs : Array[Roof],
  payload : Json,
  current : Json,
  report : Json,
  dir : String,
) -> Unit raise {
  let old = val(report, "current")
  let candidate = val(report, "candidate")
  let n = num(val(old, "cells"))
  let conflicts = num(val(old, "compiledRoadOverlaps"))
  let legal = num(
    val(
      val(report, "blockFirstPlacement"),
      "conservativeLegal3x3FrontageBlocks",
    ),
  )
  let before = roof_preview(
    s,
    arr(val(current, "labelRows")).map(str),
    "Current differently-composed source | \{n} cells | \{conflicts} road conflicts",
  )
  let after = roof_preview(
    s,
    arr(val(payload, "labelRows")).map(str),
    "Roof anchors (enlarged) | \{roofs.length()} cells | \{num(val(candidate,"compiledRoadOverlaps"))} road conflicts | \{legal} legal blocks",
  )
  before.save_png(dir + "/current-mask-on-native-frame.png")
  after.save_png(dir + "/preview.png")
  let side = Image::blank(1600, 450)
  for i, image in [before, after] {
    let small = image.resize(800, 450)
    for y in 0..<450 {
      for x in 0..<800 {
        side.paint(i * 800 + x, y, small.sample(x, y))
      }
    }
  }
  side.save_png(dir + "/comparison.png")
  let sheet = Image::blank(1200, ((roofs.length() + 5) / 6).max(1) * 140)
  for i, r in roofs {
    let (x0, y0, x1, y1) = s.bounds(r.cell)
    let left = ((x0 + x1) / 2 - 24).max(0)
    let top = ((y0 + y1) / 2 - 18).max(0)
    let w = ((x0 + x1) / 2 + 24).min(s.source.w) - left
    let h = ((y0 + y1) / 2 + 18).min(s.source.h) - top
    let px = i % 6 * 200 + 4
    let py = i / 6 * 140 + 4
    for y in 0..<108 {
      for x in 0..<192 {
        let u = left + (x * 2 + 1) * w / 384
        let v = top + (y * 2 + 1) * h / 216
        let mark = u >= x0 &&
          u < x1 &&
          v >= y0 &&
          v < y1 &&
          (u < x0 + 2 || u >= x1 - 2 || v < y0 + 2 || v >= y1 - 2)
        sheet.paint(
          px + x,
          py + y,
          if mark {
            (255, 44, 94)
          } else {
            s.source.sample(u, v)
          },
        )
      }
    }
    sheet.caption(
      px,
      py + 112,
      roof_id("roof-anchor", i) + " (\{r.cell%Width},\{r.cell/Width})",
    )
    sheet.caption(
      px,
      py + 123,
      "roof=\{r.amount}/\{r.total} road=\{s.pixels(r.cell,s.surface)}",
    )
  }
  sheet.save_png(dir + "/anchor-crops.png")
}
