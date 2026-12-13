///|
fn transport_payload(roads : Json, bridges : Json, metro : Json) -> Json {
  let grid : Json = {
    "width": Width,
    "height": Height,
    "bboxWgs84": { "west": West, "south": South, "east": East, "north": North },
    "sourceCrs": "EPSG:4326",
    "coordinateScale": 1000,
    "presentationTransform": {
      "type": "similarity",
      "sourceProjection": "wide-bbox-linear",
      "coefficient": { "real": FitReal, "imaginary": FitImag },
      "translation": { "x": FitX, "y": FitY },
      "scale": 0.8948445695,
      "rotationDegrees": -9.818947,
      "anchors": [
        {
          "name": "未来科学城北站",
          "sourceMillis": [143529, 40259],
          "targetMillis": [125000, 52000],
        },
        {
          "name": "未来科学城站",
          "sourceMillis": [138320, 80186],
          "targetMillis": [126500, 88000],
        },
      ],
    },
  }
  let data : Json = {
    "grid": grid,
    "displayRoads": roads,
    "bridges": bridges,
    "metro": metro,
  }
  let digest = sha(@utf8.encode(canonical_json(data)))
  {
    "schema": "moontown.energy-valley.transport.v1",
    "datasetId": "energy-valley-osm-transport-2026-08-09-fit-v2",
    "revision": 2,
    "payloadSha256": "sha256:" + digest,
    "provenance": {
      "source": "OpenStreetMap",
      "sourceUrl": "https://www.openstreetmap.org/#map=14/40.1175/116.4550",
      "license": "ODbL-1.0",
      "attribution": "© OpenStreetMap contributors",
      "officialTransitReference": "Beijing MTR Line 17",
      "officialTransitUrl": "https://www.mtr.bj.cn/service/line/line-17.html",
      "generatedBy": "scripts/generate-energy-valley-transport.mbtx",
      "scope": "Display roads, bridge spans, and Line 17 only; town world unchanged",
    },
    "grid": grid,
    "displayRoads": roads,
    "bridges": bridges,
    "metro": metro,
  }
}

///|
fn generate_transport(opts : Map[String, String]) -> Unit raise {
  guard opts.get("--source-dir") is Some(dir) else {
    fail("Expected --source-dir containing roads, rail and stations JSON")
  }
  let target = opts.get_or_default(
    "--output",
    Tilemap + "/energy-valley-transport-v1.json",
  )
  let (roads, bridges) = transport_roads(load(dir + "/roads.json"))
  let metro = transport_metro(
    load(dir + "/rail.json"),
    load(dir + "/stations.json"),
  )
  let data = transport_payload(j(roads), j(bridges), metro)
  write(target, data)
  println(
    "Wrote " +
    target +
    " (" +
    roads.length().to_string() +
    " roads, " +
    bridges.length().to_string() +
    " bridges, " +
    arr(val(metro, "path")).length().to_string() +
    " metro points, " +
    str(val(data, "payloadSha256")) +
    ")",
  )
}
