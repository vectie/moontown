///|
fn geo_preview(report : Json, model : GeoFit) -> Image raise {
  let source = read_png("../../" + str(val(val(report, "grid"), "previewPath")))
  let canvas = Image::blank(1400, 680)
  for y in 0..<680 {
    for x in 0..<1400 {
      let color = if x < 1024 && y >= 104 {
        source.sample(
          (2 * x + 1) * source.w / 2048,
          (2 * y - 207) * source.h / 1152,
        )
      } else {
        (18, 28, 31)
      }
      canvas.paint(x, y, color)
    }
  }
  let qa = val(report, "qa")
  let status = str(val(qa, "status"))
  let fit = val(val(qa, "fitMetrics"), "tiles")
  let holdout = val(val(qa, "holdoutMetrics"), "tiles")
  canvas.caption(20, 12, "Wenyu town georeference - authoring QA", scale=2)
  canvas.caption(
    20,
    37,
    "Status=" +
    status +
    "  runtimeEligible=" +
    val(qa, "runtimeEligible").stringify() +
    "  model=" +
    model.kind,
    color=if status == "accepted" { (105, 226, 166) } else { (255, 196, 92) },
  )
  canvas.caption(
    20,
    60,
    "Fit RMS=" +
    val(fit, "rms").stringify() +
    " tiles  p95=" +
    val(fit, "p95").stringify() +
    "  holdout p95=" +
    val(holdout, "p95").stringify(),
  )
  canvas.caption(
    20, 82, "Orange=fit, cyan=holdout. Line ends at coordinate implied by the fitted inverse.",
  )
  let mut y = 126
  for i, p in items(report, "controls") {
    let status = optional_text(p, "reviewStatus")
    if status == "rejected" {
      continue
    }
    let control = GeoControl::parse(p)
    let implied = model.inverse().at(control.target)
    let role = optional_text(p, "role")
    let color = if role == "fit" { (255, 166, 69) } else { (74, 221, 235) }
    let x0 = (control.grid.0 * 4.0).to_int()
    let y0 = (control.grid.1 * 4.0).to_int() + 104
    let dx = implied.0 * 4.0 - x0.to_double()
    let dy = implied.1 * 4.0 + 104.0 - y0.to_double()
    let steps = dx.abs().max(dy.abs()).min(4096.0).to_int() + 1
    for j in 0..<=steps {
      let t = j.to_double() / steps.to_double()
      canvas.circle(x0 + (dx * t).to_int(), y0 + (dy * t).to_int(), 1, color)
    }
    canvas.circle(x0, y0, 7, color)
    canvas.circle(x0, y0, 5, (15, 28, 32))
    let marker = (i + 1).to_string()
    canvas.caption(x0 - 2, y0 - 3, marker, color~)
    let error = if role == "fit" {
      "  " +
      rounded(
        squared_distance(model.at(control.grid), control.target).sqrt() /
        model.scale(),
        100.0,
      ).to_string() +
      " tiles"
    } else {
      ""
    }
    canvas.caption(1044, y, marker + ". " + str(val(p, "id")) + error, color~)
    canvas.caption(1060, y + 15, role + " / " + status)
    y += 48
  }
  canvas
}

///|
fn generate_georef(opts : Map[String, String]) -> Unit raise {
  let prefix = Tilemap + "/georeference/wenyu-town-"
  let config = load(
    opts.get_or_default("--controls", prefix + "control-points-v1.json"),
  )
  let path = opts.get_or_default("--output", prefix + "georef-v1.json")
  let image = opts.get_or_default(
    "--qa-image", "../../tmp/georeference/wenyu-town-georef-v1-qa.png",
  )
  let (report, model) = geo_report(config)
  write(path, report)
  geo_preview(report, model).save_png(image)
  let qa = val(report, "qa")
  let result : Json = {
    "status": val(qa, "status"),
    "runtimeEligible": val(qa, "runtimeEligible"),
    "selectedModel": j(model.kind),
    "fitRmsTiles": val(val(val(qa, "fitMetrics"), "tiles"), "rms"),
    "holdoutP95Tiles": val(val(val(qa, "holdoutMetrics"), "tiles"), "p95"),
    "output": j(path),
    "qaImage": j(image),
  }
  println(result.stringify(escape_slash=false))
}
