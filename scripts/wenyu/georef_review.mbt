///|
fn control_failures(config : Json) -> Array[String] raise {
  let failures = []
  let grid = val(config, "grid")
  for asset in items(grid, "sourceAssets") {
    let path = str(val(asset, "path"))
    let expected = str(val(asset, "sha256"))
    let full = "../../" + path
    if !@fs.path_exists(full) {
      failures.push("missing source asset: " + path)
      continue
    }
    let actual = "sha256:" + sha(@fs.read_file_to_bytes(full))
    if actual != expected {
      failures.push(
        "source digest mismatch: " +
        path +
        " expected " +
        expected +
        " got " +
        actual,
      )
    }
  }
  let schema = "moontown.wenyu_georeference_controls.v1"
  if optional_text(config, "schema") != schema {
    failures.push("schema must be " + schema)
  }
  let seen = Set([])
  for item in items(config, "controls") {
    let id = str(val(item, "id"))
    if seen.contains(id) {
      failures.push("duplicate control id: " + id)
    }
    seen.insert(id)
    if !["candidate", "confirmed", "rejected"].contains(
        optional_text(item, "reviewStatus"),
      ) {
      failures.push("invalid review status: " + id)
    }
    if !["fit", "holdout"].contains(optional_text(item, "role")) {
      failures.push("invalid role: " + id)
    }
    let p = val(item, "grid")
    let x = decimal(val(p, "x"))
    let y = decimal(val(p, "y"))
    if x < 0.0 ||
      x > decimal(val(grid, "width")) ||
      y < 0.0 ||
      y > decimal(val(grid, "height")) {
      failures.push("grid point out of bounds: " + id)
    }
    let ll = val(item, "wgs84")
    let lon = decimal(val(ll, "lon"))
    let lat = decimal(val(ll, "lat"))
    if lon < 116.3 || lon > 116.6 || lat < 40.0 || lat > 40.3 {
      failures.push("WGS84 point outside Future Science City: " + id)
    }
  }
  failures
}

///|
fn geo_review(
  config : Json,
  model : GeoFit,
  fit_metrics : Json,
  fit : Array[GeoControl],
  holdout : Array[GeoControl],
) -> Json raise {
  let policy = val(config, "acceptancePolicy")
  let grid = val(config, "grid")
  let width = decimal(val(grid, "width"))
  let height = decimal(val(grid, "height"))
  let confirmed = (p : GeoControl) => {
    optional_text(p.item, "reviewStatus") == "confirmed"
  }
  let confirmed_fit = fit.filter(confirmed)
  let confirmed_holdout = holdout.filter(confirmed)
  let groups = Set([])
  let quadrants = Set([])
  let points = []
  let mut stations = 0
  for p in confirmed_fit + confirmed_holdout {
    if optional_text(p.item, "featureType") == "station" {
      stations += 1
    } else {
      groups.insert(str(val(p.item, "independentGroup")))
    }
    let quadrant = (if p.grid.0 >= width / 2.0 { 2 } else { 0 }) +
      (if p.grid.1 >= height / 2.0 { 1 } else { 0 })
    quadrants.insert(quadrant)
    points.push(p.grid)
  }
  let coverage = hull_area(points) / (width * height)
  let (_, holdout_metrics) = model.residuals(holdout)
  let loo = leave_one_out(model.kind, fit)
  let failures = control_failures(config)
  fn threshold(key : String) -> Int32 {
    num(val(policy, key))
  }
  fn within(data : Json, key : String, limit : String) -> Bool {
    val(data, key) is Number(v, ..) && v <= decimal(val(policy, limit))
  }
  let review : Map[String, Bool] = {
    "minimumConfirmedFitControls": confirmed_fit.length() >=
    threshold("minimumFitControls"),
    "minimumIndependentNonStationGroups": groups.length() >=
    threshold("minimumIndependentNonStationGroups"),
    "maximumStationControls": stations <= threshold("maximumStationControls"),
    "minimumSourceQuadrants": quadrants.length() >=
    threshold("minimumSourceQuadrants"),
    "minimumConfirmedHoldouts": confirmed_holdout.length() >=
    threshold("minimumHoldoutControls"),
    "sourceHullCoverage": coverage >=
    decimal(val(policy, "minimumSourceHullCoverage")),
    "sourceAssetDigests": failures.is_empty(),
  }
  let tiles = val(fit_metrics, "tiles")
  let diagnostics = model.diagnostics()
  let numerical : Map[String, Bool] = {
    "fitRmsTiles": within(tiles, "rms", "maximumRmsTiles"),
    "fitP95Tiles": within(tiles, "p95", "maximumP95Tiles"),
    "fitMaxTiles": within(tiles, "max", "maximumMaxTiles"),
    "holdoutP95Tiles": within(
      val(holdout_metrics, "tiles"),
      "p95",
      "maximumHoldoutTiles",
    ),
    "leaveOneOutP95Tiles": within(
      val(loo, "tiles"),
      "p95",
      "maximumLeaveOneOutTiles",
    ),
    "axisOrientationMatched": decimal(val(diagnostics, "determinant")) < 0.0,
    "boundedScaleRatio": within(diagnostics, "scaleRatio", "maximumScaleRatio"),
  }
  let reviewed = review.values().all(b => b) &&
    fit.all(confirmed) &&
    holdout.all(confirmed)
  let (status, reason) = if !reviewed {
    (
      "candidate", "Calibration remains authoring-only until independent controls and holdouts are confirmed.",
    )
  } else if numerical.values().all(b => b) {
    ("accepted", "All review and numerical gates pass.")
  } else {
    (
      "rejected", "Reviewed controls do not support the requested map accuracy without warping.",
    )
  }
  {
    "status": j(status),
    "runtimeEligible": j(status == "accepted"),
    "reason": j(reason),
    "reviewGates": j(review),
    "numericalGates": j(numerical),
    "sourceHullCoverage": j(rounded(coverage, 1000000000.0)),
    "assetFailures": j(failures),
    "fitMetrics": fit_metrics,
    "holdoutMetrics": holdout_metrics,
    "leaveOneOutMetrics": loo,
  }
}

///|
fn geo_digest(value : Json) -> String {
  "sha256:" + sha(@utf8.encode(canonical_json(value)))
}

///|
fn geo_report(config : Json) -> (Json, GeoFit) raise {
  let fit = []
  let holdout = []
  for p in items(config, "controls") {
    if optional_text(p, "reviewStatus") == "rejected" {
      continue
    }
    match optional_text(p, "role") {
      "fit" => fit.push(GeoControl::parse(p))
      "holdout" => holdout.push(GeoControl::parse(p))
      _ => ()
    }
  }
  guard fit.length() >= 3 else {
    fail("at least three non-rejected fit controls are required")
  }
  let sim = calibrate("similarity", fit)
  let affine = calibrate("affine", fit)
  let sp = sim.payload(fit)
  let ap = affine.payload(fit)
  let (model, selected) = if select_affine(
      sp,
      ap,
      val(config, "acceptancePolicy"),
      fit.length(),
    ) {
    (affine, ap)
  } else {
    (sim, sp)
  }
  let qa = geo_review(config, model, val(selected, "metrics"), fit, holdout)
  let report : Json = {
    "schema": "moontown.wenyu_georeference.v1",
    "datasetId": val(config, "datasetId"),
    "revision": val(config, "revision"),
    "controlSetSha256": j(geo_digest(config)),
    "grid": val(config, "grid"),
    "targetCrs": {
      "source": "EPSG:4326",
      "projected": "EPSG:32650",
      "axisOrder": ["easting", "northing"],
    },
    "selectedModel": selected,
    "candidateModels": [sp, ap],
    "controls": val(config, "controls"),
    "qa": qa,
    "runtimePolicy": {
      "failClosed": true,
      "requiredQaStatus": "accepted",
      "note": "This report is not loaded by the game while runtimeEligible is false.",
    },
    "provenance": val(config, "provenance"),
  }
  let digest = geo_digest(report)
  if report is Object(o) {
    o["payloadSha256"] = j(digest)
  }
  (report, model)
}
