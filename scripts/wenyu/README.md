# Wenyu offline authoring

Run the scripts from the MoonTown repository root. They use the native
MoonBit toolchain and pinned MoonBit packages. Input paths and output paths
are relative to the caller. To keep scratch output separate, supply explicit
destinations as below. Without them, some commands replace checked assets.

```sh
moon -C scripts/wenyu check --target native --deny-warn
moon -C scripts/wenyu test --target native --release
moon run scripts/derive-wenyu-road-graph.mbtx -- --output tmp/wenyu/roads.json
moon run scripts/derive-wenyu-intersections.mbtx -- --output tmp/wenyu/intersections.json --preview tmp/wenyu/edges.png
moon run scripts/derive-wenyu-building-anchors.mbtx -- --output-dir tmp/wenyu/roofs
moon run scripts/georeference-wenyu-town.mbtx -- --output tmp/wenyu/georef.json --qa-image tmp/wenyu/georef.png
moon run scripts/generate-energy-valley-transport.mbtx -- --source-dir /absolute/extracts --output tmp/wenyu/transport.json
```

Each command accepts `--help` after the separator. Set
`MOONTOWN_WENYU_TARGET` to an absolute directory for external compilation.
The native raster decoder accepts non-interlaced 8-bit RGB and RGBA PNG.
Preview sheets use a local bitmap font. Road, intersection and building
tests compare serialized bytes against the checked assets.

Transport requires the original offline Overpass exports named `roads.json`,
`rail.json` and `stations.json`. They are separate from the checked display
artifact. The tests verify its canonical digest and exercise clipping,
merging, simplification and coordinate bounds. The saved display data retains
its historical provenance until it is rebuilt from the extracts.

Calibration projects WGS84 coordinates to UTM 50N. The fit uses weighted
centered coordinates to solve both similarity and affine models. The report
retains independent review, holdout, leave-one-out and input digest gates.
Revision 4 refreshes the road checksum after the presentation and Line 17
fields were added. The published intersection scale remains stable. The
native fit differs by about 6.2 × 10⁻¹¹ meters per tile. The intersection
builder recognizes the exact pinned fit and control digest. The current
candidate is ineligible for runtime use. This tool does not activate it.
