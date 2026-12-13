///|
async fn Probe::table_zones(self : Probe) -> Unit {
  let dir = self.source + "/assets/samples/table-zones"
  let before = hashes(dir, names=true)
  let zones = dir + "/districts.geojson"
  for ext in ["csv", "tsv"] {
    let table = dir + "/venues." + ext
    let args = [table, zones, "2", "3", "1", "4"]
    let raw = self.run(ext + "-geojson", args + ["geojson"])
    let g = parse(raw)
    let meta = field(g, "moontown_zone_join")
    assert_eq(
      field(meta, "summary"),
      (
        {
          "places": 8,
          "zones": 2,
          "ignored_non_polygon_features": 1,
          "matched_places": 4,
          "unmatched_places": 4,
          "overlapping_places": 2,
          "memberships": 6,
        } : Json),
    )
    assert_eq(field(meta, "table_source"), fingerprint(table))
    assert_eq(field(meta, "zone_source"), fingerprint(zones))
    assert_eq(
      field(meta, "columns_1based"),
      ({ "latitude": 2, "longitude": 3, "name": 1, "category": 4 } : Json),
    )
    let features = seq(g, "features")
    let props = features.map(f => field(f, "properties"))
    let matches = props.map(p => seq(p, "zone_memberships"))
    assert_eq(matches.map(a => a.length()), [1, 1, 0, 2, 0, 0, 2, 0])
    assert_eq(matches[3].map(z => field(z, "source_feature")), [j(2), j(3)])
    assert_eq(seq(field(props[0], "source_table"), "cells")[4], j("001"))
    assert_eq(
      seq(field(props[3], "source_table"), "cells")[5],
      j("line one\nline two"),
    )
    assert_eq(field(props[7], "name"), j("=South Gate"))
    assert_eq(field(field(features[7], "geometry"), "coordinates"), j([-2, -1]))
    let rows = cells(self.run(ext + "-csv", args + ["csv"]))
    assert_eq(rows.length(), 11)
    assert_eq(rows[1:].to_owned().map(r => r[2]), [
      "1", "2", "3", "4", "4", "5", "6", "7", "7", "8",
    ])
    assert_eq(rows[1][6], "'=North")
    assert_eq(rows[5][7], "'@district")
    assert_eq(rows[10][8:12].to_owned(), [
      "'=South Gate", "'-1", "'-2", "'@venue",
    ])
    assert_eq(rows[0][12:].to_owned(), ["note", "note"])
    assert_eq(rows[1][12], "001")
    assert_eq(raw, self.run(ext + "-repeat", args + ["geojson"]))
  }
  let table = dir + "/venues.csv"
  let suffix = ["2", "3", "1", "4", "geojson"]
  for
    (label, args) in [
      ("missing-file", [self.root + "/missing.csv", zones] + suffix),
      ("invalid-mode", [table, zones, "2", "3", "1", "4", "json"]),
      ("reused-column", [table, zones, "2", "2", "1", "4", "csv"]),
      ("invalid-column", [table, zones, "0", "3", "1", "4", "csv"]),
      ("invalid-extension", [zones, zones] + suffix),
    ] {
    ignore(self.run(label, args, ok=false))
  }
  for
    (label, data) in [
      ("bad-utf8", b"\xff"),
      ("bad-table", b"name,lat,lon,kind\nA,NaN,0,B\n"),
      ("partial-row", b"name,lat,lon,kind\nA,0,0,B\nshort,0\n"),
    ] {
    ignore(
      self.run(
        label,
        [self.save(label + ".csv", data), zones] + suffix,
        ok=false,
      ),
    )
  }
  for
    (label, data) in [
      ("empty-zones", b"{\"type\":\"FeatureCollection\",\"features\":[]}"),
      ("bad-zones", b"{}"),
      ("bad-zone-utf8", b"\xff"),
      (
        "unsupported-zone", b"{\"type\":\"FeatureCollection\",\"features\":[{\"type\":\"Feature\",\"properties\":null,\"geometry\":{\"type\":\"MultiPolygon\",\"coordinates\":[]}}]}",
      ),
    ] {
    ignore(
      self.run(
        label,
        [table, self.save(label + ".geojson", data)] + suffix,
        ok=false,
      ),
    )
  }
  let g = parse(
    self.run(
      "header-only",
      [self.save("empty.csv", b"name,lat,lon,kind\n"), zones] + suffix,
    ),
  )
  assert_true(seq(g, "features").is_empty())
  assert_eq(
    field(field(field(g, "moontown_zone_join"), "summary"), "places"),
    j(0),
  )
  ignore(self.run("help", ["--help"]))
  assert_eq(before, hashes(dir, names=true))
  @fs.write_bytes_to_file(self.root + "/input-hashes.json", pretty(j(before)))
  self.report(j(self.results), name="results.json")
}
