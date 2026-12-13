///|
struct Mask {
  w : Int32
  h : Int32
  bits : FixedArray[Int32]
}

///|
let cardinal : Array[(Int32, Int32)] = [(-1, 0), (1, 0), (0, -1), (0, 1)]

///|
let adjacent : Array[(Int32, Int32)] = [
  (-1, -1),
  (0, -1),
  (1, -1),
  (-1, 0),
  (1, 0),
  (-1, 1),
  (0, 1),
  (1, 1),
]

///|
let ring : Array[(Int32, Int32)] = [
  (0, -1),
  (1, -1),
  (1, 0),
  (1, 1),
  (0, 1),
  (-1, 1),
  (-1, 0),
  (-1, -1),
]

///|
fn Mask::make(w : Int32, h : Int32) -> Mask {
  { w, h, bits: FixedArray::make(w * h, 0), }
}

///|
fn Mask::copy(self : Mask) -> Mask {
  { ..self, bits: self.bits.copy(), }
}

///|
fn Mask::inside(self : Mask, x : Int32, y : Int32) -> Bool {
  x >= 0 && x < self.w && y >= 0 && y < self.h
}

///|
fn Mask::get(self : Mask, x : Int32, y : Int32) -> Int32 {
  if self.inside(x, y) {
    self.bits[y * self.w + x]
  } else {
    0
  }
}

///|
fn Mask::at(self : Mask, x : Int32, y : Int32) -> Bool {
  self.get(x, y) != 0
}

///|
fn Mask::count(self : Mask) -> Int32 {
  let mut result = 0
  for bit in self.bits {
    if bit != 0 {
      result += 1
    }
  }
  result
}

///|
fn Mask::components(
  self : Mask,
  dirs~ : Array[(Int32, Int32)] = adjacent,
) -> Array[Array[Int32]] {
  let seen = FixedArray::make(self.bits.length(), false)
  let groups = []
  for start in 0..<self.bits.length() {
    if seen[start] || self.bits[start] == 0 {
      continue
    }
    let queue = [start]
    seen[start] = true
    for i = 0; i < queue.length(); i = i + 1 {
      let key = queue[i]
      let x = key % self.w
      let y = key / self.w
      for d in dirs {
        let nx = x + d.0
        let ny = y + d.1
        if self.at(nx, ny) {
          let next = ny * self.w + nx
          if !seen[next] {
            seen[next] = true
            queue.push(next)
          }
        }
      }
    }
    groups.push(queue)
  }
  groups
}

///|
fn Mask::border(self : Mask, p : Int32) -> Bool {
  p % self.w == 0 ||
  p % self.w == self.w - 1 ||
  p / self.w == 0 ||
  p / self.w == self.h - 1
}

///|
fn Mask::largest_border(self : Mask) -> Mask raise {
  let mut largest = []
  for group in self.components() {
    if group.length() > largest.length() && group.any(p => self.border(p)) {
      largest = group
    }
  }
  guard !largest.is_empty() else {
    fail("Missing border-connected road surface")
  }
  let result = Mask::make(self.w, self.h)
  for key in largest {
    result.bits[key] = 1
  }
  result
}

///|
fn road_candidates(image : Image) -> Mask {
  let mask = Mask::make(image.w, image.h)
  for i in 0..<(image.w * image.h) {
    let r = image.rgb[i * 3].to_int()
    let g = image.rgb[i * 3 + 1].to_int()
    let b = image.rgb[i * 3 + 2].to_int()
    let sum = r + g + b
    if sum >= 525 && sum <= 720 && r.max(g).max(b) - r.min(g).min(b) <= 18 {
      mask.bits[i] = 1
    }
  }
  mask
}

///|
fn Mask::crossings(self : Mask, p : Int32) -> Int32 {
  let x = p % self.w
  let y = p / self.w
  let mut n = 0
  let mut previous = self.get(x - 1, y - 1)
  for d in ring {
    let value = self.get(x + d.0, y + d.1)
    if previous == 0 && value == 1 {
      n += 1
    }
    previous = value
  }
  n
}

///|
fn thin(surface : Mask) -> Mask raise {
  let s = surface.copy()
  let candidates = []
  for i, bit in s.bits {
    if bit == 1 {
      candidates.push(i)
    }
  }
  for _ in 0..<s.w.max(s.h) {
    let mut changed = false
    for phase in 0..<2 {
      let removals = []
      for p in candidates {
        if s.bits[p] == 0 {
          continue
        }
        let x = p % s.w
        let y = p / s.w
        let n = s.get(x, y - 1)
        let e = s.get(x + 1, y)
        let south = s.get(x, y + 1)
        let w = s.get(x - 1, y)
        if phase == 0 {
          if n * e * south != 0 || e * south * w != 0 {
            continue
          }
        } else if n * e * w != 0 || n * south * w != 0 {
          continue
        }
        let count = n +
          e +
          south +
          w +
          s.get(x - 1, y - 1) +
          s.get(x + 1, y - 1) +
          s.get(x + 1, y + 1) +
          s.get(x - 1, y + 1)
        if count >= 2 && count <= 6 && s.crossings(p) == 1 {
          removals.push(p)
        }
      }
      for p in removals {
        s.bits[p] = 0
        changed = true
      }
    }
    if !changed {
      return s
    }
  }
  fail("Road thinning failed to converge")
}

///|
fn Mask::erode(self : Mask) -> Mask {
  let result = Mask::make(self.w, self.h)
  for p, bit in self.bits {
    if bit == 0 || self.border(p) {
      continue
    }
    let x = p % self.w
    let y = p / self.w
    if adjacent.all(d => self.at(x + d.0, y + d.1)) {
      result.bits[p] = 1
    }
  }
  result
}

///|
fn Mask::dilate(self : Mask, radius : Int32) -> Mask {
  let result = Mask::make(self.w, self.h)
  for p, bit in self.bits {
    if bit == 0 {
      continue
    }
    let x = p % self.w
    let y = p / self.w
    for row in (y - radius).max(0)..<(y + radius + 1).min(self.h) {
      for col in (x - radius).max(0)..<(x + radius + 1).min(self.w) {
        result.bits[row * self.w + col] = 1
      }
    }
  }
  result
}

///|
fn Mask::depth(self : Mask) -> Mask {
  let result = Mask::make(self.w, self.h)
  let mut current = self
  for level in 1..<=12 {
    current = current.erode()
    let mut changed = false
    for i, bit in current.bits {
      if bit != 0 {
        result.bits[i] = level
        changed = true
      }
    }
    if !changed {
      break
    }
  }
  result
}
