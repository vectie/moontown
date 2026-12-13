///|
fn geo_summary(values : Array[Double]) -> Json {
  let n = values.length()
  if n == 0 {
    return { "count": 0, "rms": null, "median": null, "p95": null, "max": null }
  }
  let sorted = values.copy()
  sorted.sort()
  let mut squares = 0.0
  for v in values {
    squares += v * v
  }
  fn percentile(p : Double) -> Json {
    let f = p * (n - 1).to_double()
    let i = f.to_int()
    let hi = sorted[(i + 1).min(n - 1)]
    j(rounded(sorted[i] + (hi - sorted[i]) * (f - i.to_double()), 1000000.0))
  }
  {
    "count": j(n),
    "rms": j(rounded((squares / n.to_double()).sqrt(), 1000000.0)),
    "median": percentile(0.5),
    "p95": percentile(0.95),
    "max": percentile(1.0),
  }
}

///|
fn geo_metrics(meters : Array[Double], tiles : Array[Double]) -> Json {
  { "meters": geo_summary(meters), "tiles": geo_summary(tiles) }
}

///|
fn GeoFit::residuals(self : GeoFit, points : Array[GeoControl]) -> (Json, Json) {
  let scale = self.scale()
  let meters = []
  let tiles = []
  let rows : Array[Json] = []
  for p in points {
    let d = squared_distance(self.at(p.grid), p.target).sqrt()
    meters.push(d)
    tiles.push(d / scale)
    rows.push({
      "controlId": val(p.item, "id"),
      "meters": j(rounded(d, 1000000.0)),
      "tiles": j(rounded(d / scale, 1000000.0)),
    })
  }
  (j(rows), geo_metrics(meters, tiles))
}

///|
fn GeoFit::payload(self : GeoFit, points : Array[GeoControl]) -> Json {
  let (residuals, metrics) = self.residuals(points)
  {
    "kind": j(self.kind),
    "forward": self.transform("[E,N] = matrix * [gridX,gridY] + translation"),
    "inverse": self
    .inverse()
    .transform("[gridX,gridY] = matrix * [E,N] + translation"),
    "diagnostics": self.diagnostics(),
    "residuals": residuals,
    "metrics": metrics,
  }
}

///|
fn leave_one_out(kind : String, points : Array[GeoControl]) -> Json raise {
  let meters = []
  let tiles = []
  if points.length() >= 4 {
    for i, p in points {
      let retained = points.copy()
      ignore(retained.remove(i))
      let model = calibrate(kind, retained)
      let d = squared_distance(model.at(p.grid), p.target).sqrt()
      meters.push(d)
      tiles.push(d / model.scale())
    }
  }
  geo_metrics(meters, tiles)
}

///|
fn select_affine(
  similarity : Json,
  affine : Json,
  policy : Json,
  n : Int32,
) -> Bool {
  if n < num(val(policy, "minimumAffineFitControls")) {
    return false
  }
  fn rms(o : Json) -> Double {
    decimal(val(val(val(o, "metrics"), "tiles"), "rms"))
  }
  let base = rms(similarity)
  let improvement = if base == 0.0 { 0.0 } else { 1.0 - rms(affine) / base }
  let d = val(affine, "diagnostics")
  decimal(val(d, "scaleRatio")) <= decimal(val(policy, "maximumScaleRatio")) &&
  decimal(val(d, "axisNonOrthogonalityCosine")) <=
  decimal(val(policy, "maximumAxisNonOrthogonalityCosine")) &&
  decimal(val(d, "determinant")) < 0.0 &&
  improvement >= decimal(val(policy, "minimumAffineRmsImprovement"))
}

///|
fn hull_area(points : Array[Point]) -> Double {
  if points.length() < 3 {
    return 0.0
  }
  points.sort_by((a, b) => {
    if a.0 == b.0 {
      a.1.compare(b.1)
    } else {
      a.0.compare(b.0)
    }
  })
  fn cross(o : Point, a : Point, b : Point) -> Double {
    (a.0 - o.0) * (b.1 - o.1) - (a.1 - o.1) * (b.0 - o.0)
  }
  fn chain() -> Array[Point] {
    let out = []
    for p in points {
      while out.length() >= 2 &&
            cross(out[out.length() - 2], out[out.length() - 1], p) <= 0.0 {
        ignore(out.pop())
      }
      out.push(p)
    }
    ignore(out.pop())
    out
  }
  let hull = chain()
  points.rev_in_place()
  hull.append(chain())
  let mut area = 0.0
  for i, p in hull {
    let q = hull[(i + 1) % hull.length()]
    area += p.0 * q.1 - q.0 * p.1
  }
  area.abs() / 2.0
}
