///|
fn mask_stats(s : Samples, rows : Array[String]) -> Map[String, Json] {
  let mut cells = 0
  let mut overlaps = 0
  let mut wrong = 0
  let mut water = 0
  let represented = Set([])
  for y, row in rows {
    for x in 0..<Width {
      if row[x:x + 1] == "." {
        continue
      }
      let p = grid_key(x, y)
      cells += 1
      overlaps += s.roads.bits[p]
      if !"uUc".contains(s.code(p)) {
        wrong += 1
      }
      if "rlw".contains(s.code(p)) {
        water += 1
      }
      if s.block[p] >= 0 {
        represented.insert(s.block[p])
      }
    }
  }
  {
    "cells": j(cells),
    "compiledRoadOverlaps": j(overlaps),
    "nonBuildableSemanticCells": j(wrong),
    "waterWetlandCells": j(water),
    "enclosedBlocksRepresented": j(represented.length()),
  }
}

///|
fn component_checks(
  rows : Array[String],
  components : Array[Json],
) -> (Array[Int32], Array[Json]) {
  let discovered = []
  for style in styles {
    for group in grid_mask(rows, style.1).components(dirs=cardinal) {
      discovered.push((group, style.0))
    }
  }
  discovered.sort_by_key(item => item.0[0])
  let errors : Array[Json] = []
  if discovered.length() != components.length() {
    errors.push({
      "kind": "count",
      "discovered": discovered.length(),
      "declared": components.length(),
    })
  }
  for i in 0..<components.length().min(discovered.length()) {
    let (group, kind) = discovered[i]
    let component = components[i]
    let mut x0 = Width
    let mut y0 = Height
    let mut x1 = 0
    let mut y1 = 0
    for p in group {
      x0 = x0.min(p % Width)
      x1 = x1.max(p % Width)
      y0 = y0.min(p / Width)
      y1 = y1.max(p / Width)
    }
    let expected : Map[String, Json] = {
      "id": j(roof_id("anchor-component", i)),
      "anchorId": j(roof_id("roof-anchor", i)),
      "evidenceRole": j("singleton-anchor"),
      "singletonAnchor": j(true),
      "bbox": { "minX": x0, "minY": y0, "maxX": x1, "maxY": y1 },
      "areaCells": j(group.length()),
    }
    let actual : Map[String, Json] = Map([])
    for key, _ in expected {
      actual[key] = val(component, key)
    }
    let current = val(val(component, "presentationStyle"), "kind")
    if current != j(kind) {
      errors.push({
        "kind": "presentation-code",
        "index": i,
        "expected": kind,
        "actual": current,
      })
    }
    if expected != actual {
      errors.push({
        "kind": "metadata",
        "index": i,
        "expected": j(expected),
        "actual": j(actual),
      })
    }
  }
  (sizes(discovered.map(item => item.0)), errors)
}

///|
fn span(values : Array[Int32]) -> Json {
  values.sort()
  { "min": values.get(0).unwrap_or(0), "max": values.last().unwrap_or(0) }
}

///|
fn roof_report(
  s : Samples,
  cfg : RoofConfig,
  roofs : Array[Roof],
  payload : Json,
  current : Json,
  source : String,
  prior : String,
) -> Json raise {
  let rows = arr(val(payload, "labelRows")).map(str)
  let anchors = arr(val(payload, "anchors"))
  let candidate = mask_stats(s, rows)
  candidate["anchors"] = j(anchors.length())
  let old = mask_stats(s, arr(val(current, "labelRows")).map(str))
  let (areas, errors) = component_checks(rows, arr(val(payload, "components")))
  let conflict = []
  let legal = []
  let small = []
  let larger = [0, 0, 0, 0, 0, 0, 0, 0]
  let mut unaligned = 0
  let mut exact = true
  let mut clean = true
  let mut supported = true
  let mut excluded = false
  let evidence = []
  let ratios = []
  for i, r in roofs {
    let x = r.cell % Width
    let y = r.cell / Width
    if x % 2 != 0 || y % 2 != 0 {
      unaligned += 1
    }
    if r.origin == 410 && x == 128 && y == 126 {
      excluded = true
    }
    if s.legal[r.block].any(p => p % Width < Width - 3 && p / Width < Height - 3) {
      legal.push(r.block)
    }
    if roofs.any(other => {
        other.cell != r.cell &&
        (other.cell % Width - x).abs().max((other.cell / Width - y).abs()) <= 2
      }) {
      conflict.push(roof_id("roof-anchor", i))
    }
    if r.area < 90 && (r.style == 6 || r.style == 3) {
      small.push(roof_id("anchor-component", i))
    }
    if r.area >= 220 {
      larger[r.style] = larger[r.style] + 1
    }
    let (x0, y0, x1, y1) = s.bounds(r.cell)
    if val(anchors[i], "sourcePixelBounds") !=
      ({ "x0": x0, "y0": y0, "x1Exclusive": x1, "y1Exclusive": y1 } : Json) {
      exact = false
    }
    let info = val(anchors[i], "evidence")
    let count = num(val(info, "erodedRoofCorePixels"))
    evidence.push(count)
    ratios.push(decimal(val(info, "overlapRatio")))
    if num(val(info, "totalErodedRoofCorePixelsInCell")) < count ||
      count < cfg.evidence_min {
      supported = false
    }
    if num(val(info, "sourceRoadSurfacePixels")) != 0 {
      clean = false
    }
  }
  ratios.sort()
  legal.sort()
  let ranges : Map[String, Json] = Map([])
  for i, style in styles {
    ranges[style.0] = span(roofs.filter(r => r.style == i).map(r => r.area))
  }
  let excluded_row : Json = {
    "sourceComponent": 410,
    "grid": { "x": 128, "y": 126 },
    "reason": "disconnected-local-path",
  }
  let exclusions = val(payload, "evidenceExclusions")
  let safe = roofs.length() - conflict.length()
  let largest = areas.get(0).unwrap_or(0)
  let gates : Map[String, Bool] = {
    "anchorSchemaV1": str(val(payload, "schema")) ==
    "moontown.wenyu_reference_building_anchors.v1",
    "roofProvenanceEvidenceMode": str(val(payload, "evidenceMode")) ==
    "roof-provenance-anchor",
    "disconnectedLocalPath410Excluded": !excluded &&
    exclusions == j([excluded_row]),
    "sourceGridBoundsExact": exact,
    "minimumEvidencePixelsMet": evidence.all(x => x >= cfg.evidence_min),
    "minimumEvidenceOverlapMet": ratios.all(x => x >= cfg.ratio_min),
    "zeroSourceRoadSurfacePixels": clean,
    "allCellsOnSemantic_u_U_c": num(candidate["nonBuildableSemanticCells"]) == 0,
    "zeroWaterWetland": num(candidate["waterWetlandCells"]) == 0,
    "zeroCompiledRoadOverlap": num(candidate["compiledRoadOverlaps"]) == 0,
    "materiallyLowerThanCurrent476": num(candidate["compiledRoadOverlaps"]) <=
    47,
    "compatibilityComponentsAreSingletonAnchors": errors.is_empty() &&
    areas.length() == anchors.length() &&
    areas.all(size => size == 1),
    "largestSameCodeComponentAtMost100": largest <= 100,
    "halfGridRoundtripExact": unaligned == 0,
    "presentationAvoidsTinyCivicOrTowerSpecks": small.is_empty(),
    "atLeast31ClearanceSafePreCivic": safe >= 31,
    "roughly30To45LegalAnchors": legal.length() >= 30 && legal.length() <= 45,
  }
  let pass = gates.values().all(v => v)
  let source_sha = sha(@fs.read_file_to_bytes(source))
  let path = if prior.rev_find("/") is Some(i) {
    prior[:i + 1].to_owned()
  } else {
    ""
  }
  let old_sha = sha(
    @fs.read_file_to_bytes(path + "wenyu_reference_buildings_source.png"),
  )
  {
    "verdict": if pass {
      "GO-for-roof-provenance-anchors"
    } else {
      "NO-GO"
    },
    "candidate": j(candidate),
    "current": j(old),
    "comparison": {
      "compiledRoadOverlapReduction": num(old["compiledRoadOverlaps"]) -
      num(candidate["compiledRoadOverlaps"]),
      "maskComparison": "not applicable: candidate cells are anchors; current cells claim footprints",
      "sourceHashesDiffer": source_sha != old_sha,
      "candidateSourceSha256": source_sha,
      "currentDeclaredSourceSha256": old_sha,
      "candidateSource": source,
      "currentDeclaredSource": val(val(current, "source"), "path"),
    },
    "topology": {
      "sourceRoadCandidatePixels": s.candidates.count(),
      "sourceConnectedRoadSurfacePixels": s.surface.count(),
      "sourceBrightResidualPixels": s.bright.count(),
      "sourceMidResidualPixels": s.mid.count(),
      "sourceErodedCorePixels": s.core.count(),
      "sourceRoofComponents": s.pieces.length(),
      "selectedSourceBlockCores": roofs.length(),
      "surgicalEvidenceExclusions": exclusions,
      "selectedSourcePiecePixelRange": span(roofs.map(r => r.area)),
      "compiledRoadBlocks": s.blocks.length(),
      "compatibilityVisualizationComponents": areas.length(),
      "candidateLargestSameCodeComponent": largest,
      "candidateComponentAreas": j(areas[:areas.length().min(12)].to_owned()),
      "compatibilityComponentMetadataMismatches": errors.length(),
      "compatibilityComponentMismatchDetails": j(
        errors[:errors.length().min(12)].to_owned(),
      ),
    },
    "quantizationEvidence": {
      "sourceBoundsFormula": "x0=floor(x*W/256), x1=floor((x+1)*W/256), y0=floor(y*H/144), y1=floor((y+1)*H/144)",
      "minimumComponentCorePixels": cfg.evidence_min,
      "minimumOverlapRatio": cfg.ratio_min,
      "observedComponentCorePixelRange": span(evidence),
      "observedOverlapRatioRange": {
        "min": ratios.get(0).unwrap_or(0.0),
        "max": ratios.last().unwrap_or(0.0),
      },
      "sourceBoundsExact": exact,
      "allCellsContainErodedRoofCore": supported,
      "allCellsRejectSourceRoadSurface": clean,
    },
    "halfGridStability": {
      "grid": "128x72",
      "roundtripCellMismatches": unaligned,
      "typedMaskExact": unaligned == 0,
      "jaccard": if unaligned == 0 {
        1.0
      } else {
        0.0
      },
      "method": "sample aligned half-grid anchors and map each back to its exact even-coordinate native cell",
    },
    "blockFirstPlacement": {
      "sourceBlocksRepresented": candidate["enclosedBlocksRepresented"],
      "conservativeLegal3x3FrontageBlocks": legal.length(),
      "legalBlockIdsZeroBased": j(legal),
      "clearanceMetric": "anchor cells with Chebyshev distance greater than two before civic placement",
      "clearanceConflictedAnchorIds": j(conflict),
      "clearanceSafePreCivicAnchors": safe,
      "note": "upper-bound gate before civic footprints and two-tile inter-building clearance",
    },
    "presentationStyles": {
      "cells": val(payload, "presentationCoverageCells"),
      "components": val(payload, "presentationCoverageComponents"),
      "status": "preview-only; not evidence and not an all-eight roof classification",
      "forcedStyleAssignments": [],
      "sourcePixelRanges": j(ranges),
      "tinyCivicOrTowerComponents": j(small),
      "largeSourceCoreThresholdPixels": 220,
      "largeSourceCoreComponents": larger.fold(init=0, (n, i) => n + i),
      "largeSourceCoreStyles": {
        "block": larger[2],
        "campus": larger[5],
        "courtyard": larger[4],
        "industrial": larger[7],
      },
    },
    "hardGates": j(gates),
    "limitations": [
      "Presentation styles are optional preview glyphs inferred from geometry and terrain; they are not evidence and do not claim an all-eight roof classification.",
      "The road hard mask is the current compiled centerline; source road-surface subtraction additionally suppresses visible pavement before tile projection.",
      "Each centroid anchor is provenance evidence for one source roof component, not a claim that the entire runtime building footprint is roof-covered.",
    ],
  }
}
