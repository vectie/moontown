///|
test "candidate controls fail closed with verified independent digests" {
  let config = load(Tilemap + "/georeference/wenyu-town-control-points-v1.json")
  let (report, model) = geo_report(config)
  let qa = val(report, "qa")
  let gates = val(qa, "reviewGates")
  assert_eq(val(report, "schema"), j("moontown.wenyu_georeference.v1"))
  assert_eq(val(qa, "status"), j("candidate"))
  assert_eq(val(qa, "runtimeEligible"), j(false))
  assert_eq(val(gates, "sourceAssetDigests"), j(true))
  assert_eq(val(gates, "minimumConfirmedFitControls"), j(false))
  assert_eq(val(gates, "minimumIndependentNonStationGroups"), j(false))
  assert_eq(items(report, "candidateModels").map(m => str(val(m, "kind"))), [
    "similarity", "affine",
  ])
  assert_eq(model.kind, "similarity")
  assert_eq(val(val(val(qa, "fitMetrics"), "tiles"), "rms"), j(0.476397))
  assert_true(
    decimal(val(val(val(qa, "holdoutMetrics"), "tiles"), "p95")) > 20.0,
  )
  assert_eq(
    val(val(val(report, "provenance"), "calibrationScope"), "kind"),
    j("local-transport-registration"),
  )
  let controls = items(report, "controls")
  let fit = controls.filter(c => {
    optional_text(c, "role") == "fit" &&
    optional_text(c, "reviewStatus") == "confirmed"
  })
  assert_eq(fit.map(c => optional_text(c, "id")), [
    "gcp-qinbei-river-crossing", "gcp-future-science-city-road-bridge", "gcp-future-science-city-east-road-bridge",
    "gcp-jingcheng-wenyu-crossing",
  ])
  let refs = fit.filter(c => maybe(c, "baiduReference") != Json::null())
  assert_eq(refs.length(), 2)
  for c in refs {
    assert_eq(val(val(c, "baiduReference"), "coordinateSystem"), j("BD09MC"))
  }
  assert_eq(
    controls
    .filter(c => {
      optional_text(c, "role") == "holdout" &&
      optional_text(c, "reviewStatus") != "rejected"
    })
    .length(),
    2,
  )
  let selected = val(report, "selectedModel")
  fn apply(transform : Json, p : Point) -> Point {
    let matrix = items(transform, "matrix")
    let t = items(transform, "translation")
    fn component(i : Int32) -> Double {
      let row = arr(matrix[i])
      decimal(row[0]) * p.0 + decimal(row[1]) * p.1 + decimal(t[i])
    }
    (component(0), component(1))
  }
  for p in [(0.0, 0.0), (128.0, 72.0), (256.0, 144.0)] {
    let back = apply(
      val(selected, "inverse"),
      apply(val(selected, "forward"), p),
    )
    assert_true(squared_distance(p, back) < 1.0e-10)
  }
  let preview = geo_preview(report, model)
  assert_eq((preview.w, preview.h), (1400, 680))
  if items(val(config, "grid"), "sourceAssets")[0] is Object(o) {
    o["sha256"] = "sha256:bad"
  }
  let (bad, _) = geo_report(config)
  assert_eq(
    val(val(val(bad, "qa"), "reviewGates"), "sourceAssetDigests"),
    j(false),
  )
  assert_eq(val(val(bad, "qa"), "runtimeEligible"), j(false))
}

///|
test "singular fitting and out-of-bounds data never establish eligibility" {
  let config = load(Tilemap + "/georeference/wenyu-town-control-points-v1.json")
  let point = items(config, "controls")[0]
  let p = GeoControl::parse(point)
  assert_true(
    try {
      ignore(calibrate("affine", [p, p, p]))
      false
    } catch {
      _ => true
    },
  )
  if val(point, "grid") is Object(o) {
    o["x"] = -1
  }
  assert_eq(control_failures(config), [
    "grid point out of bounds: gcp-qinbei-river-crossing",
  ])
}
