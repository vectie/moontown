///|
fn rounded(v : Double, scale : Double) -> Double {
  let scaled = v * scale
  if scaled.abs() >= 4503599627370496.0 {
    return v
  }
  let floor = @math.floor(scaled)
  let rounded = if scaled - floor == 0.5 &&
    @math.floor(floor / 2.0) * 2.0 == floor {
    floor
  } else {
    @math.floor(scaled + 0.5)
  }
  rounded / scale
}

///|
fn fraction(v : Double) -> Json {
  let value = rounded(v, 10000)
  if value == value.to_int().to_double() {
    Json::number(value, repr=value.to_int().to_string() + ".0")
  } else {
    j(value)
  }
}

///|
fn roof_id(prefix : String, index : Int32) -> String {
  prefix + "-" + index.to_string().pad_start(4, '0')
}

///|
fn roof_output(
  s : Samples,
  cfg : RoofConfig,
  roofs : Array[Roof],
  excluded : Array[Json],
) -> Json {
  let anchors : Array[Json] = []
  let components : Array[Json] = []
  let codes = FixedArray::make(Width * Height, ".")
  let coverage : Map[String, Int32] = Map([])
  let legend : Map[String, Json] = { ".": { "kind": "none" } }
  let assets : Map[String, String] = Map([])
  for style in styles {
    let (kind, code, _) = style
    coverage[kind] = 0
    legend[code] = {
      "presentationKind": kind,
      "evidenceMeaning": "singleton roof-provenance anchor",
    }
    assets[kind] = "buildings/wenyu_shape/cell_" + kind + ".png"
  }
  for i, roof in roofs {
    let (kind, code, _) = styles[roof.style]
    let cell = roof.cell
    codes[cell] = code
    coverage[kind] = coverage[kind] + 1
    let x = cell % Width
    let y = cell / Width
    let (x0, y0, x1, y1) = s.bounds(cell)
    let (left, top, right, bottom) = roof.bounds
    let source_box : Json = {
      "minX": left,
      "minY": top,
      "maxX": right,
      "maxY": bottom,
    }
    let terrain = s.code(cell)
    let id = roof_id("roof-anchor", i)
    let style : Json = {
      "kind": kind,
      "code": code,
      "asset": assets[kind],
      "basis": "presentation-only heuristic; not a surveyed roof or building class",
    }
    anchors.push({
      "id": id,
      "evidenceMode": "roof-provenance-anchor",
      "grid": { "x": x, "y": y },
      "sourcePixelBounds": {
        "x0": x0,
        "y0": y0,
        "x1Exclusive": x1,
        "y1Exclusive": y1,
      },
      "evidence": {
        "erodedRoofCorePixels": roof.amount,
        "totalErodedRoofCorePixelsInCell": s.pixels(cell, s.core),
        "sourceCellPixels": roof.total,
        "overlapRatio": fraction(
          roof.amount.to_double() / roof.total.to_double(),
        ),
        "minimumPixels": cfg.evidence_min,
        "minimumOverlapRatio": cfg.ratio_min,
        "sourceRoadSurfacePixels": s.pixels(cell, s.surface),
        "sourceComponent": roof.origin,
        "sourceComponentPixelsInBlock": roof.area,
        "sourceComponentBbox": source_box,
      },
      "hardMask": {
        "semanticCode": terrain,
        "semanticBuildable": "uUc".contains(terrain),
        "compiledRoad": s.roads.bits[cell] != 0,
        "waterOrWetland": "rlw".contains(terrain),
        "blockIdZeroBased": roof.block,
        "legalRuntimeAnchorDistance": roof.distance,
      },
      "presentationStyle": style,
    })
    let bright = s.pixels(cell, s.bright).to_double() / roof.total.to_double()
    let mid = s.pixels(cell, s.mid).to_double() / roof.total.to_double()
    let histogram : Map[String, Int32] = Map([])
    histogram[terrain] = 1
    components.push({
      "id": roof_id("anchor-component", i),
      "anchorId": id,
      "evidenceRole": "singleton-anchor",
      "singletonAnchor": true,
      "orientation": "ew",
      "bbox": { "minX": x, "minY": y, "maxX": x, "maxY": y },
      "areaCells": 1,
      "terrain": j(histogram),
      "avgBrightNeutral": fraction(bright),
      "avgMidNeutral": fraction(mid),
      "avgScore": fraction(bright + cfg.weight * mid),
      "provenance": {
        "mode": "eroded-source-component-centroid-core",
        "sourceComponent": roof.origin,
        "sourcePixels": roof.area,
        "sourceBbox": source_box,
        "coreEvidencePixels": roof.amount,
        "blockIdZeroBased": roof.block,
        "legalAnchorDistance": roof.distance,
      },
      "presentationStyle": style,
    })
  }
  let rows = Array::makei(Height, y => {
    Array::makei(Width, x => codes[grid_key(x, y)]).join("")
  })
  {
    "schema": "moontown.wenyu_reference_building_anchors.v1",
    "evidenceMode": "roof-provenance-anchor",
    "evidenceExclusions": j(excluded),
    "source": {
      "path": "asset://tilemap/wenyu_topdown_semantic.png",
      "width": s.source.w,
      "height": s.source.h,
      "semanticLabels": "asset://tilemap/wenyu_reference_labels.json",
      "roadGraph": "asset://tilemap/wenyu_reference_roads.json",
      "method": "single-frame neutral-roof provenance; subtract the exact largest border-connected source road surface, erode and four-neighbor separate roof cores at source resolution before projection, then select one half-grid-aligned centroid anchor per legal enclosed block and hard-mask to semantic u/U/c and compiled non-road cells",
      "presentationStyleMethod": "optional source-geometry/terrain heuristic for preview glyphs only; not evidence or a roof/building class",
    },
    "tileGrid": { "width": Width, "height": Height },
    "labelRowsRole": "compatibility visualization only; non-dot cells are singleton provenance anchors, not building footprints",
    "legend": j(legend),
    "extraction": {
      "neutralRgbSpreadMax": cfg.neutral,
      "brightValueMin": cfg.bright,
      "sourceCoreErosionPixels": cfg.erosion,
      "sourceComponentMinPixels": cfg.component_min,
      "sourceBlockPieceMinPixels": cfg.piece_min,
      "coreGridFootprint": "1x1 anchor at a 128x72 half-grid sample coordinate",
      "maxCoreToLegalAnchorDistanceTiles": cfg.max_distance,
      "minimumAnchorEvidencePixels": cfg.evidence_min,
      "minimumAnchorOverlapRatio": cfg.ratio_min,
      "rejectAnySourceRoadSurfacePixel": true,
      "sourceRoadSurfaceDilationPixels": cfg.dilation,
      "hardSemanticCodes": ["u", "U", "c"],
      "hardCompiledRoadCarve": true,
    },
    "presentationCoverageCells": j(coverage),
    "presentationCoverageComponents": j(coverage),
    "presentationAssets": j(assets),
    "labelRows": j(rows),
    "anchors": j(anchors),
    "componentsRole": "each record is exactly one singleton anchor for compatibility inspection; never a building footprint",
    "components": j(components),
  }
}

///|
fn roof_candidate(
  opts : Map[String, String],
) -> (Samples, Array[Roof], Json, Json, Json) raise {
  let source = opts.get_or_default(
    "--source",
    Tilemap + "/wenyu_topdown_semantic.png",
  )
  let cfg = roof_parameters(opts)
  let s = sample_roofs(opts, cfg, source)
  let selected = select_roofs(s, cfg)
  let excluded : Array[Json] = []
  let roofs = selected.filter(r => {
    if r.origin == 410 && r.cell == grid_key(128, 126) {
      excluded.push({
        "sourceComponent": 410,
        "grid": { "x": 128, "y": 126 },
        "reason": "disconnected-local-path",
      })
      false
    } else {
      true
    }
  })
  let payload = roof_output(s, cfg, roofs, excluded)
  let prior = opts.get_or_default(
    "--current",
    Tilemap + "/wenyu_reference_buildings.json",
  )
  let current = load(prior)
  let report = roof_report(s, cfg, roofs, payload, current, source, prior)
  (s, roofs, payload, current, report)
}

///|
fn derive_roofs(opts : Map[String, String]) -> Unit raise {
  let dir = opts.get_or_default(
    "--output-dir", "/tmp/wenyu-single-frame-building-anchors-v1",
  )
  let (s, roofs, payload, current, report) = roof_candidate(opts)
  write(dir + "/wenyu_reference_buildings.single-frame-candidate.json", payload)
  write(dir + "/report.json", report)
  roof_images(s, roofs, payload, current, report, dir)
  println(report.stringify(indent=2))
  for
    path in [
      "wenyu_reference_buildings.single-frame-candidate.json", "preview.png", "anchor-crops.png",
      "comparison.png", "report.json",
    ] {
    println(dir + "/" + path)
  }
}
