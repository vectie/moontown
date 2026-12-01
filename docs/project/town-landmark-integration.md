# Preserved 3D studies → calibrated town map

2026-09-29. Work stays on `main`; this change does not commit or push.

## What is preserved

The original four exterior models, G3 interior, and five-scale data-center
models remain in `src/ui/landmark-studio/src/models`. No geometry, reference
image, original viewer, or material definition was replaced for map integration.
The map adapter consumes the same compiled MoonBit model data and generic
Three.js scene adapter. All three standalone viewers remain independently usable.

`scripts/build-rabbita-ui.sh` compiles the MoonBit models and packages the studio
from `src/ui/landmark-studio/web`, including the pinned Three.js modules and
license. The reviewed navigation graph lives beside the studio assets and the
static assembler packs it for browsers. During road authoring,
`scripts/package-town-landmarks.mbtx` regenerates that source graph.

## Placement evidence and limits

| Asset | Geographic evidence | Registration |
| --- | --- | --- |
| 未来科学城路桥 | Saved OSM way 328596924, south node 3354163950, north node 3354163962 | Road-derived axis; WGS84 center 116.46230, 40.12282 |
| 未来科学城东路桥 | Saved OSM way 395533857, south node 3983803697, north node 3983803696 | Road-derived axis; WGS84 center 116.46967, 40.12128 |
| 未来中心 | Official project description and 英才南一街 address; Amap E-building listing | Legacy display anchor 116.4701, 40.1147. Use the [siting verification](#future-center-siting-verification) for group membership. |
| 未来视界 | Official project/contact address 滨河大道3号院, Future Science City Group listing | A21 plan and north-up image origin 116.47495692, 40.12507434. Operational tower identities follow the numbered park diagram. |

Sources:

- [Future Center official project](https://www.kechuangfuwu.com/vue/parkService/project?id=31)
- [Future Vision official project](https://www.kechuangfuwu.com/vue/parkService/project?id=36)
- [Official Future Vision C-seat contact address](https://www.kechuangfuwu.com/vue/intoPark/contactUs)
- [Center E-building Amap listing](https://ditu.amap.com/place/B0JRSUEJZ9)
- [Group / Vision address Amap listing](https://www.amap.com/place/B0H37ZC4JI)
- Checked-in `docs/project/wenyu-lower-perspective.json`, retaining OSM way/node
  identity and the geometry used by the accepted unshifted road overlay.

The Amap coordinates are GCJ-02, not WGS84. Do not paste those values into OSM
registration. The campus anchors above are approximate inferred WGS84 centers,
not a claim of exact coordinate conversion or surveyed parcel boundaries. A
surveyed footprint/entrance remains a refinement gate. Bridge studies also retain
their original interpretive geometry and cropped 352 m decks; their source total
bridge lengths and main-span references are not interchangeable.

The G3 and data-center interiors are **design portals hosted at Future Center**.
This association is a product-design decision, not evidence that these exact
rooms, racks or machines exist beneath that real building.

## Projection and visual ownership

`main/town_landmarks.mbt` owns stable IDs, origins, local metre axes, footprint
reservations and navigation state. It calls the existing geographic registration
(`town_bearing_geo_to_ground`) without changing the terrain or calibrated roads.
Buildings use geographic east/south; bridges rotate those axes onto their source
road alignment. Vertical height stays vertical.

`web/town-map.js` is a browser rendering/UI boundary. It applies the MoonBit basis
to the original 3D geometry, renders transparent orthographic tiles once, then
releases its WebGL context. The normal Canvas2D town compositor draws those tiles
with the same camera/zoom as the ground. It does not rotate a pre-rendered picture.
Bridge deck height is normalized to the registered road plane; piers extend below
that plane. A separate near-side rail/rib render handles crossing-agent occlusion.
The study's rectangular terrain, roads, river and banks are not imported.

Only generated lots and generated public-realm pieces overlapping the new
footprints are suppressed, at draw time and only after all model tiles load.
UserDelta buildings/installations remain. No persisted town entity is deleted.
On renderer failure, the old map is retained and an error notice is shown.

## Walking and authority

The packaged graph has 788 vertices and 847 edges in the landmark district.
Positions come from the exact source `pathGrid` plus the accepted gentle
projection. Junctions use **shared OSM node IDs**, never screen proximity.
Motorways, proposed roads, tunnels, private/no-access and explicitly no-foot ways
are excluded. Bridges are retained as explicit graph edges. Included ordinary
roads are a navigation visualization, not certification of pedestrian safety or
legal access. OSM attribution/ODbL provenance remains in the generated JSON.

The new pure MoonBit `landmark_routes` package provides bounded endpoint snapping
and shortest paths. Unconnected routes fail closed instead of drawing a straight
line over water. A selected bridge can be traversed between its actual OSM way
endpoints. The local navigation agent moves at constant arc-length speed, supports
pause/resume/stop, and reports arrival. It is explicitly labeled as a simulation;
it does not claim that Codex/DeepSeek/GLM/Kimi performed a task.

Building journeys currently stop at a nearby road node (maximum four map units),
then expose an explicit design-space portal. An unverified door spur is not
silently declared walkable. The existing live `CompiledTownWorld` agent graph is
not replaced: consuming these landmark IDs/routes in authoritative work journeys
and verifying surveyed door connections are still required for live-agent use.

## Verification

- Original studio: 17 tests passed without changing original geometry.
- Routing/bearing regression suite: 9 tests passed, including shared-node
  shortest paths, disconnected crossings and existing geographic-bearing tests.
- Registration: four bounded anchors, non-degenerate bearings and bridge axis
  agreement with its source endpoints.
- Browser checks: model loading, Future Center focus, inter-campus route start,
  arch bridge start/arrival, wave bridge traversal with pause/resume controls,
  G3 interior rendering and return, data-center portal to board-level geometry
  with its planning report visible. The walking preview reuses the town's
  existing researcher sprite renderer and is labeled “导航预览”.
- Static assembly verifies all generated assets/hashes and release size.

Build from repository root:

```sh
./scripts/build-rabbita-ui.sh
```

Exterior architectural reviews open in a modal with an explicit return-to-town
button. Indoor and compute product journeys now use the town-owned space route
described below; they no longer open independent iframe applications.

## Unified space integration — 2026-10-23

One town route now owns navigation, entity inspection and work/request context.
`main/spatial_scene.mbt` passes a small JSON presentation contract into a lazy
Three.js viewport. The renderer emits inspection events; it cannot submit tasks,
assign machines or manufacture runtime facts. Existing town inspectors/actions
remain authoritative. Exterior geometry, G3 and all five compute scales survive;
independent reviewers remain available under Advanced.

- Policy hall and other semantic buildings use `town_interior_study`, a MoonBit
  room layout reusing the original authored furniture. Each furniture group uses
  the actual interaction-slot ID; list selection and mesh picking update the same
  inspector. Resident sprites use accepted slot presences, not invented activity.
- `?layer=indoor&building=future-center-g3` embeds the complete reference plan in
  the same shell, with 14 selectable zones. It is a distinct design space, not a
  renamed policy hall, and has no invented resident/task bindings.
- Compute defaults to the hall. Design racks drill into servers and boards;
  breadcrumbs retain rack/slot identity. Runtime machines are listed as logical
  endpoints until physical placement is verified. Remote services remain external
  MoonGate routes. A design rack click never assigns a real machine.
- Reports carry current work/request and selection context. Observed endpoint
  facts and unavailable measurements remain separate from Advanced planning
  arithmetic. Report JSON includes this distinction.
- Orthographic default framing, shared outline icons and paper/sage controls
  follow the UI/UX skill's progressive-disclosure and state-preservation guidance.
  Orbit, top view, cutaway and Advanced flows inspect the same model. No flow
  animation starts automatically; reduced-motion settings disable playback.
- Renderer state is kept per space in memory (up to 16 spaces), including camera
  and compute depth. Returning through the lift restores it without a page reload.
  This is session navigation state, not persistence across a full browser reload.
  Native entity selection and work context stay in the MoonBit model.
- Outdoor only loads a small route observer. Three.js/model data load on first
  entry. Removed spaces release WebGL resources, textures, observers and frames;
  idle scenes render on demand. A render failure retains the runtime list and
  native work panel, with a retry action.

Validation: `moon run scripts/check-town-spaces.mbtx` runs 19 model tests and 37
targeted town regression tests plus viewer DOM-contract checks. Browser review
covered mesh-to-inspector furniture selection, A4 → U5 → board → CPU reporting,
return to policy hall and re-entry at the same compute depth, and G3 room picking.
Live endpoint availability and physical rack mapping were not claimed: the local
preview had no usable machine observation. The generated static artifact remains
under the existing release budget (70.4 MiB in this pass).

Before building, only the ignored native debug build directories in the root
module and Rabbita UI module were removed, reclaiming approximately 2.4 GiB.
Source models, references, runtime state, `output/` and release artifacts were not
deleted. These debug caches can be regenerated with MoonBit.

## Map refinement — campus setbacks and bridge readability

The initial map review showed three presentation problems: approximate campus
centers put the western wings close to the street; the original 352 m study decks
looked undersized in the town; fine lattice and mullions aliased when a large
cached render was reduced directly to town zoom.

The source studies remain unchanged. The map-only calibration is now:

| Asset | Local change | Constraint |
| --- | --- | --- |
| Future Center | 40 nominal metres north, 20 west of the inferred campus anchor | Keep geographic bearing; move door and clearance together |
| Future Vision | Superseded | Town and region now use the same A21 image origin and east/south geometry. |
| East bridge | Center 116.46990605, 40.1217185; bearing from the straight portion of way 395533857 | Center inferred between opposing carriageways; exclude curved southern approach from bearing |
| Arch bridge | Center 116.46234725, 40.12283585; bearing between the two inner way nodes | Main-span fit rather than approach-to-approach bearing |
| Both bridges | Length ×1.14, width ×1.28, vertical silhouette ×1.18 | Presentation scale only, deck still on the registered road plane |

The local-metre offsets use the existing calibrated geographic basis; they are
not raw screen-pixel nudges or changes to the global map registration. The
nominal 263 × 151 m inner courtyard from each original study is retained to ground
the buildings. The much larger studio terrain, road rectangles and banks remain
excluded. Footprint reservations include the courtyards and bridge shoulders.

Bridge toes have short tapered, feathered shoulders (model X 168–204) to soften
the transition from the deck to the existing road. These are visual transitions,
not new graph edges. The original road SVG, terrain, graph nodes and 847 graph
edges are unchanged. Near-side bridge occlusion uses the same published enlarged
footprint as the map reservation rather than a separate hard-coded hit box.

Tiles now bake at up to 4× (2048 px cap), with progressive 2:1 downsample levels.
Canvas compositing chooses a level for the current zoom and backing-store scale,
explicitly enables high-quality smoothing, then restores the canvas state so
pixel-art characters keep their own rendering treatment. This addresses thin
detail shimmer without blurring the entire town or running continuous WebGL.

Regression coverage: 11 registration/bearing/routing tests, including coupled
door/setback movement, courtyard reservation, main-span axis and enlargement;
the unchanged original studio retains its 17 passing tests. Calibration is still
reference-led design fitting, not surveyed placement or an as-built bridge model.

Final browser checks: both campus setbacks/courtyard edges inspected at focus
zoom; full-town reduction inspected; Center → Vision reached arrival; wave bridge
reached arrival; arch bridge paused at 84% on the deck, resumed and reached
arrival. Original wave study still opens in the map portal. Browser error log was
empty; model/navigation readiness were `ready`, and `wenyuRiversideShiftsApplied`
remained `false`. Release assembly verified 303 files / 71.2 MiB. No commit or push.

## Future Center siting verification

The 2019 project description places buildings 1–2 in the west group,
3–6 in the middle group and building 7 in the east group. The eastern twin
towers share building number 7. The operator's aerial shows the sequence of
three office pairs followed by the twin towers. [2019 group and floor descriptions](https://www.sohu.com/a/358608273_100004382) · [Operator's aerial](https://www.kechuangfuwu.com/ueditor/fileupload/file/20240725/1721893738640071636.png)

| Visible group | Street envelope read from imagery and OSM | Previous selection |
| --- | --- | --- |
| West, buildings 1–2 | 英康路 to 鲁疃路 | Old B |
| Middle, buildings 3–6 | 鲁疃路 to 英创东路, with 英创路 between the two pairs | Old C covered only the western pair |
| East, building 7 | 英创东路 to the bend in 鲁疃东路 | Omitted |

Old A, between 未来科学城东路 and 英康路, shows open ground. The visible
campus lies south of 鲁疃东路 and north of 英才南一街. The comparison uses
Esri World Imagery (Vantor, local acquisition metadata dated 2026-01-26),
WGS84 street centerlines and the three label positions from the bank-v2
experiment. A point-in-polygon check located all three old labels and seven
building markers. [Georeferenced satellite image](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=116.4638%2C40.1121%2C116.4761%2C40.1176&bboxSR=4326&imageSR=4326&size=1845%2C825&format=jpg&f=image) · [North-up street diagram](wenyu-future-center-groups.svg)

The financial disclosures identify Future Center as the A08 group and list
seven planning parcels (CP07-0600-0008, -0011, -0016, -0017, -0018, -0020,
-0021). The 2021 report gives the older street names for the certificate
boundaries on pp. 6–7. No surveyed redline coordinates or parcel-to-building
schedule were established in this check. The street envelopes above support
group placement, not individual title boundaries. [2021 report, pp. 6–7](https://website-oss.ccxi.com.cn/public/upload/files/20210630/1625030429.pdf#page=6) · [2026 disclosure, table 12](https://www.chinamoney.com.cn/dqs/cm-s-notice-query/fileDownLoad.do?contentId=3351085&mode=save&priority=0)

### Placing the campus in the town

Edit [the site registration](wenyu-future-center-site.json) before generating art.
Each street enclosure lists ordered OSM way segments with their start and end
nodes. A building references a model component, an observed center in the
registered image, two facade directions, its footprint including the canopy,
and a public street node for arrival. Middle-west and middle-east share one
group name. The component numbers select geometry. In the west and middle
groups the UI identifies buildings by street side because the available
evidence establishes numbering at group level. The forecourt on the eastern
plaza is a town design choice.

Run `moon run scripts/compile-future-center-site.mbtx` at the repository root.
The compiler maps each volume to its own street enclosure, checks its whole
footprint against the other buildings and intersecting surface streets, and
tests the forecourt's walking link. It tries full size first, then the largest
uniform scale that fits at the same anchor and bearing. Below 70% it reports
which anchor needs review. No road node is moved. The generator prints the fit
of each building and writes the small MoonBit registration used by the town.
Run this step when reconstructing roads or updating the campus registration.
The UI build verifies the tracked registration and compiled walking graph.

Run `./scripts/build-rabbita-ui.sh` to assemble and verify the town. Packaging
checks that all eight arrivals are in the same connected component of the
shipped walking graph. Release verification compares the seven calibrated
building bases with the baked images and checks the studio model version. If a
projection is stale, serve the freshly assembled local dist directory, open
`?landmarks=center&bake-tiles=1`, use the download link and run
`moon run scripts/import-town-projections.mbtx -- /path/to/town-projections.json`,
then rebuild. Moving a center without changing the model or its projection
basis does not require drawing a new image.

Open `?landmarks=center` for the campus or `?landmarks=center-7` for the twin
tower. Under 高级, 街坊与楼栋占地 overlays the four street enclosures and the
excluded western field, outlines all seven footprints, and fades their roofs so
street crossings remain visible. Link directly with `?landmarks=center&site-review=1`. Selecting a visible facade or selecting a building in the inspector
focuses that building and sets the walk destination to its registered street
arrival. The 3D button opens the complete campus study.
