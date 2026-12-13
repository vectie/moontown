///|
/// WGS84 transverse Mercator expansion for UTM zone 50 north (EPSG:32650).
fn utm50(lon : Double, lat : Double) -> Point {
  let radius = 6378137.0
  let f = 1.0 / 298.257223563
  let e = f * (2.0 - f)
  let e4 = e * e
  let e6 = e4 * e
  let sec = e / (1.0 - e)
  let degree = @math.PI / 180.0
  let phi = lat * degree
  let s = @math.sin(phi)
  let cos = @math.cos(phi)
  let tan = @math.tan(phi)
  let n = radius / (1.0 - e * s * s).sqrt()
  let t = tan * tan
  let c = sec * cos * cos
  let a = cos * (lon * degree - 117.0 * degree)
  let aa = a * a
  let meridian = radius *
    (
      (1.0 - e / 4.0 - 3.0 * e4 / 64.0 - 5.0 * e6 / 256.0) * phi -
      (3.0 * e / 8.0 + 3.0 * e4 / 32.0 + 45.0 * e6 / 1024.0) *
      @math.sin(2.0 * phi) +
      (15.0 * e4 / 256.0 + 45.0 * e6 / 1024.0) * @math.sin(4.0 * phi) -
      35.0 * e6 / 3072.0 * @math.sin(6.0 * phi)
    )
  let east = 0.9996 *
    n *
    (
      a +
      (1.0 - t + c) * aa * a / 6.0 +
      (5.0 - 18.0 * t + t * t + 72.0 * c - 58.0 * sec) * aa * aa * a / 120.0
    ) +
    500000.0
  let north = 0.9996 *
    (
      meridian +
      n *
      tan *
      (
        aa / 2.0 +
        (5.0 - t + 9.0 * c + 4.0 * c * c) * aa * aa / 24.0 +
        (61.0 - 58.0 * t + t * t + 600.0 * c - 330.0 * sec) *
        aa *
        aa *
        aa /
        720.0
      )
    )
  (east, north)
}

///|
struct GeoControl {
  item : Json
  grid : Point
  target : Point
  weight : Double
}

///|
fn GeoControl::parse(item : Json) -> GeoControl raise {
  let p = val(item, "grid")
  let ll = val(item, "wgs84")
  let weight = match maybe(item, "weight") {
    Null => 1.0
    n => decimal(n)
  }
  guard weight > 0.0 else { fail("Nonpositive calibration weight") }
  {
    item,
    weight,
    grid: (decimal(val(p, "x")), decimal(val(p, "y"))),
    target: utm50(decimal(val(ll, "lon")), decimal(val(ll, "lat"))),
  }
}

///|
struct GeoFit {
  kind : String
  a : Double
  b : Double
  c : Double
  d : Double
  tx : Double
  ty : Double
}

///|
/// Center coordinates first. Solve the weighted 2x2 covariance system per
/// projected axis, or impose the y-down similarity constraint [a b; b -a].
fn calibrate(kind : String, controls : Array[GeoControl]) -> GeoFit raise {
  let mut x0 = 0.0
  let mut y0 = 0.0
  let mut e0 = 0.0
  let mut n0 = 0.0
  let mut mass = 0.0
  for p in controls {
    mass += p.weight
    x0 += p.weight * p.grid.0
    y0 += p.weight * p.grid.1
    e0 += p.weight * p.target.0
    n0 += p.weight * p.target.1
  }
  guard mass > 0.0 else { fail("Missing calibration controls") }
  x0 /= mass
  y0 /= mass
  e0 /= mass
  n0 /= mass
  let mut xx = 0.0
  let mut xy = 0.0
  let mut yy = 0.0
  let mut xe = 0.0
  let mut ye = 0.0
  let mut xn = 0.0
  let mut yn = 0.0
  for p in controls {
    let x = p.grid.0 - x0
    let y = p.grid.1 - y0
    let e = p.target.0 - e0
    let n = p.target.1 - n0
    xx += p.weight * x * x
    xy += p.weight * x * y
    yy += p.weight * y * y
    xe += p.weight * x * e
    ye += p.weight * y * e
    xn += p.weight * x * n
    yn += p.weight * y * n
  }
  let (a, b, c, d) = if kind == "similarity" {
    guard xx + yy > 0.0 else { fail("Coincident calibration controls") }
    let r = (xe - yn) / (xx + yy)
    let i = (ye + xn) / (xx + yy)
    (r, i, i, -r)
  } else {
    let det = xx * yy - xy * xy
    guard det > 0.0 else { fail("Collinear calibration controls") }
    (
      (xe * yy - ye * xy) / det,
      (ye * xx - xe * xy) / det,
      (xn * yy - yn * xy) / det,
      (yn * xx - xn * xy) / det,
    )
  }
  guard (a * d - b * c).abs() > 1.0e-14 else { fail("Singular georeference") }
  { kind, a, b, c, d, tx: e0 - a * x0 - b * y0, ty: n0 - c * x0 - d * y0, }
}

///|
fn GeoFit::at(self : GeoFit, p : Point) -> Point {
  (self.a * p.0 + self.b * p.1 + self.tx, self.c * p.0 + self.d * p.1 + self.ty)
}

///|
fn GeoFit::det(self : GeoFit) -> Double {
  self.a * self.d - self.b * self.c
}

///|
fn GeoFit::inverse(self : GeoFit) -> GeoFit {
  let det = self.det()
  let a = self.d / det
  let b = -self.b / det
  let c = -self.c / det
  let d = self.a / det
  {
    kind: self.kind,
    a,
    b,
    c,
    d,
    tx: -(a * self.tx + b * self.ty),
    ty: -(c * self.tx + d * self.ty),
  }
}

///|
fn GeoFit::scales(self : GeoFit) -> Point {
  let p = distance2(self.a + self.d, self.b - self.c).sqrt()
  let m = distance2(self.a - self.d, self.b + self.c).sqrt()
  ((p + m) / 2.0, (p - m).abs() / 2.0)
}

///|
fn GeoFit::scale(self : GeoFit) -> Double {
  let (hi, lo) = self.scales()
  (hi + lo) / 2.0
}

///|
fn GeoFit::transform(self : GeoFit, formula : String) -> Json {
  fn vector(a : Double, b : Double) -> Json {
    j([rounded(a, 1.0e15), rounded(b, 1.0e15)])
  }
  {
    "formula": j(formula),
    "matrix": [vector(self.a, self.b), vector(self.c, self.d)],
    "translation": vector(self.tx, self.ty),
  }
}

///|
fn GeoFit::diagnostics(self : GeoFit) -> Json {
  let (hi, lo) = self.scales()
  let rotation = @math.atan2(self.c + self.b, self.a - self.d) *
    180.0 /
    @math.PI
  let cosine = (self.a * self.b + self.c * self.d).abs() /
    (distance2(self.a, self.c) * distance2(self.b, self.d)).sqrt()
  {
    "determinant": j(rounded(self.det(), 1.0e9)),
    "singularValuesMetersPerTile": j([rounded(hi, 1.0e15), rounded(lo, 1.0e15)]),
    "scaleRatio": j(rounded(hi / lo, 1.0e9)),
    "rotationDegrees": j(rounded(rotation, 1.0e9)),
    "axisNonOrthogonalityCosine": j(rounded(cosine, 1.0e9)),
    "expectedDeterminantSign": "negative because grid y points south/down",
  }
}
