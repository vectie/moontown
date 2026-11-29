///|
/// The single map view is enabled by the checked-in, fully validated graph.
/// If that asset is invalid, the renderer fails closed to the canonical map.
fn energy_valley_intersection_road_preview_active() -> Bool {
  if reference_osm_block_graph_ready() {
    reference_osm_cartoon_road_graph_prepare()
  } else {
    reference_intersection_preview_graph_ready()
  }
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_value")
#derive(Debug, Eq)
priv struct IntersectionRoadPreviewBuilding {
  /// One explicit authoring-only spring cutout. It is never constructed from a
  /// Place, TownCanvasBuilding, parcel, or any other semantic snapshot projection.
  id : String
  style : String
  asset_path : String
  x : Int32
  y : Int32
  width : Int32
  depth : Int32
  apron : Int32
  depth_key : Int32
}

///|
/// Cache the presentation-only procedural layer by blueprint identity. Lot
/// discovery is deliberately not animation-frame work; changing the world
/// blueprint invalidates the cache and reruns the same deterministic search.
let intersection_road_preview_procedural_cache : Map[
  String,
  Array[IntersectionRoadPreviewBuilding],
] = Map([])

///|
let intersection_road_preview_fixed_cache : Map[
  String,
  Array[IntersectionRoadPreviewBuilding],
] = Map([])

///|
let intersection_road_preview_depth_cache : Map[
  String,
  Map[Int32, Array[IntersectionRoadPreviewBuilding]],
] = Map([])

///|
let intersection_road_preview_land_cache : Map[String, Map[String, String]] = Map([],
)

///|
let intersection_road_preview_stale_ground_cache : Map[
  String,
  Map[String, Bool],
] = Map([])

///|
let intersection_road_preview_installation_cache : Map[
  String,
  Map[Int32, Array[@energy_valley_contract.Installation]],
] = Map([])

///|
let intersection_road_preview_water_cache : Map[
  String,
  Array[(Int32, Int32, String)],
] = Map([])

///| Keep a derived-frame cache strictly bounded to its active key. Camera

///| movement and semantic edits create high-cardinality keys, so retaining old

///|
/// entries turns ordinary dragging into unbounded reachable heap.
fn[K : Hash + Eq, V] intersection_road_preview_retain_cache_key(
  cache : Map[K, V],
  cache_key : K,
) -> Unit {
  match cache.get(cache_key) {
    Some(current) if cache.length() != 1 => {
      cache.clear()
      cache[cache_key] = current
    }
    Some(_) => ()
    None => cache.clear()
  }
}

///|
fn intersection_road_preview_retain_semantic_cache_key(
  cache_key : String,
) -> Unit {
  intersection_road_preview_retain_cache_key(
    intersection_road_preview_procedural_cache, cache_key,
  )
  intersection_road_preview_retain_cache_key(
    intersection_road_preview_depth_cache, cache_key,
  )
  intersection_road_preview_retain_cache_key(
    intersection_road_preview_land_cache, cache_key,
  )
  intersection_road_preview_retain_cache_key(
    intersection_road_preview_stale_ground_cache, cache_key,
  )
  intersection_road_preview_retain_cache_key(
    intersection_road_preview_installation_cache, cache_key,
  )
}

///|
fn intersection_road_preview_graph_identity() -> String {
  if wenyu_rigid_scene_active() {
    return "wenyu-bank-scene-v2:\{wenyu_scene_prefix.length()}"
  }
  if reference_osm_block_graph_ready() &&
    reference_osm_cartoon_road_graph_prepare() {
    "osm-cartoon-road:design-corridor-fit-v1:\{town_design_registration_revision()}:\{reference_osm_cartoon_road_node_count()}:\{reference_osm_cartoon_road_edge_count()}"
  } else if reference_intersection_preview_graph_ready() {
    "wenyu-source-graph:145:216"
  } else {
    "graph-unavailable"
  }
}

///|
fn intersection_road_preview_cache_key(
  snapshot : @energy_valley_contract.TownSnapshot,
) -> String {
  let bearing = if wenyu_rigid_scene_active() && town_bearing_render_enabled() {
    ":bearing-streetfront-v3-populated"
  } else {
    ""
  }
  "\{snapshot.world.blueprint_digest}:\{snapshot.world.places.length()}:\{snapshot.world.installations.length()}:\{intersection_road_preview_graph_identity()}\{bearing}"
}

///|
/// Resolve only fixed ambient-pack paths; curated preview art cannot borrow a
/// civic module identity or introduce an arbitrary URL.
fn intersection_road_preview_building_asset_path(
  style : String,
  variant : Int32,
) -> String? {
  golden_spring_ambient_asset_path_for_variant(style, variant)
}

///|
fn intersection_road_preview_vector_style_supported(style : String) -> Bool {
  match style {
    "home" | "custom-home" | "market" | "garden" | "lab" | "plaza" | "radar" =>
      true
    _ => false
  }
}

///|
fn intersection_road_preview_building_geometry_valid(
  building : IntersectionRoadPreviewBuilding,
) -> Bool {
  let asset_style = !building.asset_path.is_empty() &&
    golden_spring_ambient_style_supported(building.style)
  let vector_style = building.asset_path.is_empty() &&
    intersection_road_preview_vector_style_supported(building.style)
  building.x >= 0 &&
  building.y >= 0 &&
  // Streetfront homes keep the setback INSIDE a three-tile plot, instead of
  // shrinking architecture to pay for an additional external lawn apron.
  (building.width == 3 || building.width == 4 || building.width == 5) &&
  building.depth == building.width &&
  (
    building.apron == 1 ||
    (
      building.apron == 0 &&
      building.width == 3 &&
      building.id.has_prefix("procedural-grid-density-") &&
      (building.style == "row" || building.style == "lowrise")
    )
  ) &&
  building.x - building.apron >= 0 &&
  building.y - building.apron >= 0 &&
  building.x + building.width + building.apron <= 256 &&
  building.y + building.depth + building.apron <= 144 &&
  (asset_style || vector_style) &&
  building.depth_key ==
  building.x + building.y + building.width + building.depth
}

///|
fn intersection_road_preview_building_center(
  building : IntersectionRoadPreviewBuilding,
) -> (Double, Double) {
  (
    building.x.to_double() + building.width.to_double() / 2.0,
    building.y.to_double() + building.depth.to_double() / 2.0,
  )
}

///|
fn intersection_road_preview_sort_equal_depth(
  buildings : Array[IntersectionRoadPreviewBuilding],
) -> Unit {
  buildings.sort_by((left, right) => left.id.compare(right.id))
}

///|
/// Curated single-view placement. These thirty fixed lots are generated from
/// the reviewed graph cells, each with a one-tile apron. All use the same
/// five-tile footprint and the same isometric-facing asset family. The style
/// mix is intentional: the pack's row/tower/civic skins are admitted only at
/// these reviewed, fixed orientations rather than being rotated procedurally.
fn intersection_road_preview_fixed_building(
  id : String,
  style : String,
  variant : Int32,
  x : Int32,
  y : Int32,
) -> IntersectionRoadPreviewBuilding {
  {
    id,
    style,
    asset_path: intersection_road_preview_building_asset_path(style, variant).unwrap_or(
      "",
    ),
    x,
    y,
    width: 5,
    depth: 5,
    apron: 1,
    depth_key: x + y + 10,
  }
}

///|
fn intersection_road_preview_curated_buildings() -> Array[
  IntersectionRoadPreviewBuilding,
] {
  let cache_key = intersection_road_preview_graph_identity()
  intersection_road_preview_retain_cache_key(
    intersection_road_preview_fixed_cache, cache_key,
  )
  match intersection_road_preview_fixed_cache.get(cache_key) {
    Some(cached) => return cached
    None => ()
  }
  let raw = [
    intersection_road_preview_fixed_building(
      "building-01", "lowrise", 2, 201, 5,
    ),
    intersection_road_preview_fixed_building(
      "building-02", "courtyard", 3, 10, 119,
    ),
    intersection_road_preview_fixed_building(
      "building-03", "block", 4, 130, 130,
    ),
    intersection_road_preview_fixed_building("building-04", "campus", 3, 93, 22),
    intersection_road_preview_fixed_building(
      "building-05", "industrial", 3, 213, 98,
    ),
    intersection_road_preview_fixed_building("building-06", "tower", 2, 11, 50),
    intersection_road_preview_fixed_building(
      "building-07", "courtyard", 3, 121, 74,
    ),
    intersection_road_preview_fixed_building(
      "building-08", "campus", 3, 67, 119,
    ),
    intersection_road_preview_fixed_building("building-09", "block", 4, 164, 43),
    intersection_road_preview_fixed_building(
      "building-10", "industrial", 3, 70, 68,
    ),
    intersection_road_preview_fixed_building(
      "building-11", "lowrise", 2, 45, 19,
    ),
    intersection_road_preview_fixed_building("building-12", "row", 3, 249, 70),
    intersection_road_preview_fixed_building(
      "building-13", "campus", 3, 127, 37,
    ),
    intersection_road_preview_fixed_building("building-14", "block", 4, 38, 84),
    intersection_road_preview_fixed_building(
      "building-15", "industrial", 3, 188, 86,
    ),
    intersection_road_preview_fixed_building(
      "building-16", "lowrise", 2, 102, 133,
    ),
    intersection_road_preview_fixed_building(
      "building-17", "courtyard", 3, 6, 77,
    ),
    intersection_road_preview_fixed_building("building-18", "campus", 3, 57, 41),
    intersection_road_preview_fixed_building("building-19", "block", 4, 93, 63),
    intersection_road_preview_fixed_building("building-20", "civic", 3, 37, 61),
    intersection_road_preview_fixed_building(
      "building-21", "lowrise", 2, 91, 43,
    ),
    intersection_road_preview_fixed_building(
      "building-22", "courtyard", 3, 136, 54,
    ),
    intersection_road_preview_fixed_building(
      "building-23", "campus", 3, 218, 16,
    ),
    intersection_road_preview_fixed_building("building-24", "block", 4, 111, 13),
    intersection_road_preview_fixed_building(
      "building-25", "industrial", 3, 9, 97,
    ),
    intersection_road_preview_fixed_building("building-26", "tower", 6, 82, 133),
    intersection_road_preview_fixed_building(
      "building-27", "courtyard", 3, 127, 114,
    ),
    intersection_road_preview_fixed_building("building-28", "campus", 3, 24, 70),
    intersection_road_preview_fixed_building("building-29", "block", 4, 201, 91),
    intersection_road_preview_fixed_building("building-30", "row", 4, 45, 73),
  ]
  let placed = intersection_road_preview_relocate_fixed_buildings(raw)
  intersection_road_preview_fixed_cache[cache_key] = placed
  placed
}

///|
fn intersection_road_preview_procedural_style_allowed(style : String) -> Bool {
  match style {
    "campus"
    | "courtyard"
    | "lowrise"
    | "block"
    | "industrial"
    | "civic"
    | "row"
    | "tower" => true
    _ => false
  }
}

///|
fn intersection_road_preview_reference_cell_buildable(
  x : Int32,
  y : Int32,
) -> Bool {
  match reference_tile_kind_at(x, y) {
    Some("river" | "lake" | "water" | "wetland" | "forest" | "bridge") => false
    Some(_) => true
    // Some authored locations are outside the sparse reference labels. They
    // are still valid dry ground unless an explicit water/road/forest kind
    // vetoes them.
    None => true
  }
}

///|
/// The one-tile apron is reserved land: neither the footprint nor the apron
/// may contain a displayed graph cell. The immediately adjacent outer ring
/// must touch the graph so the lot fronts a road without collapsing into it.
fn intersection_road_preview_apron_valid(
  building : IntersectionRoadPreviewBuilding,
) -> Bool {
  if !intersection_road_preview_building_geometry_valid(building) {
    return false
  }
  if wenyu_rigid_scene_active() {
    return wenyu_scene_lot_valid(building)
  }
  let graph_ready = energy_valley_intersection_road_preview_active()
  let osm_ready = graph_ready && reference_osm_block_graph_ready()
  let mut frontage = false
  for y in (building.y - building.apron)..<=(building.y + building.depth) {
    for x in (building.x - building.apron)..<=(building.x + building.width) {
      if x < 0 || y < 0 || x >= 256 || y >= 144 {
        return false
      }
      if !intersection_road_preview_reference_cell_buildable(x, y) ||
        (!osm_ready && reference_intersection_preview_graph_cell_at(x, y)) {
        return false
      }
    }
  }
  if osm_ready {
    return reference_osm_cartoon_road_lot_valid(
      building.x,
      building.y,
      building.width,
      building.depth,
      building.apron,
    )
  }
  if graph_ready {
    let minimum_x = building.x - building.apron - 1
    let maximum_x = building.x + building.width + building.apron
    let minimum_y = building.y - building.apron - 1
    let maximum_y = building.y + building.depth + building.apron
    for y in minimum_y..<=maximum_y {
      for x in minimum_x..<=maximum_x {
        let on_outer_ring = x == minimum_x ||
          x == maximum_x ||
          y == minimum_y ||
          y == maximum_y
        if on_outer_ring && reference_intersection_preview_graph_cell_at(x, y) {
          frontage = true
        }
      }
    }
  }
  frontage || !graph_ready
}

///|
/// Procedural and curated buildings share the exact same lot contract. This
/// keeps the displayed road, the scaled footprint, and the complete one-tile
/// apron as a single source of truth.
fn intersection_road_preview_procedural_lot_valid(
  building : IntersectionRoadPreviewBuilding,
) -> Bool {
  intersection_road_preview_apron_valid(building)
}

///|
fn intersection_road_preview_buildings_overlap(
  left : IntersectionRoadPreviewBuilding,
  right : IntersectionRoadPreviewBuilding,
) -> Bool {
  // Compact infill shares landscaped strips, not building footprints. Keep
  // at least one full tile between masses: new walls cannot enter even an
  // existing building's apron. Planting margins may coincide; each building
  // still passes the unchanged road/terrain clearance with its full apron.
  if left.id.has_prefix("procedural-grid-density-") ||
    right.id.has_prefix("procedural-grid-density-") {
    return !(left.x + left.width + 1 <= right.x ||
      right.x + right.width + 1 <= left.x ||
      left.y + left.depth + 1 <= right.y ||
      right.y + right.depth + 1 <= left.y)
  }
  !(left.x + left.width + left.apron <= right.x - right.apron ||
  right.x + right.width + right.apron <= left.x - left.apron ||
  left.y + left.depth + left.apron <= right.y - right.apron ||
  right.y + right.depth + right.apron <= left.y - left.apron)
}

///|
/// Keep every curated building, but move it to the nearest legal lot when a
/// source anchor falls across the reviewed graph. Search order is deterministic
/// and preserves the authored style/orientation while giving the full
/// footprint and apron clear ground.
fn intersection_road_preview_relocate_fixed_buildings(
  raw : Array[IntersectionRoadPreviewBuilding],
) -> Array[IntersectionRoadPreviewBuilding] {
  let result : Array[IntersectionRoadPreviewBuilding] = []
  for building in raw {
    let mut placed : IntersectionRoadPreviewBuilding? = None
    for radius in 0..<=24 {
      for dy in -radius..<=radius {
        let remaining = radius - dy.abs()
        let horizontal_offsets : Array[Int32] = if remaining == 0 {
          [0]
        } else {
          [-remaining, remaining]
        }
        for dx in horizontal_offsets {
          if placed is None {
            let candidate = {
              ..building,
              x: building.x + dx,
              y: building.y + dy,
              depth_key: building.x +
              dx +
              building.y +
              dy +
              building.width +
              building.depth,
            }
            let mut conflict = false
            for existing in result {
              if intersection_road_preview_buildings_overlap(
                  candidate, existing,
                ) {
                conflict = true
              }
            }
            if intersection_road_preview_building_geometry_valid(candidate) &&
              intersection_road_preview_apron_valid(candidate) &&
              !conflict {
              placed = Some(candidate)
            }
          }
        }
      }
    }
    match placed {
      Some(candidate) => result.push(candidate)
      None => ()
    }
  }
  result
}

///|
/// Place additional procedural lots near their old source anchors without
/// allowing them to overlap fixed lots or one another. This keeps the old
/// generated density while making the reviewed graph/apron contract the sole
/// placement authority.
fn intersection_road_preview_relocate_procedural_buildings(
  raw : Array[IntersectionRoadPreviewBuilding],
  occupied : Array[IntersectionRoadPreviewBuilding],
) -> Array[IntersectionRoadPreviewBuilding] {
  let result : Array[IntersectionRoadPreviewBuilding] = []
  for building in raw {
    let mut placed : IntersectionRoadPreviewBuilding? = None
    // A bounded local search preserves the source district while still
    // escaping stale road/building coordinates from the old snapshot.
    for radius in 0..<=12 {
      for dy in -radius..<=radius {
        let remaining = radius - dy.abs()
        let horizontal_offsets : Array[Int32] = if remaining == 0 {
          [0]
        } else {
          [-remaining, remaining]
        }
        for dx in horizontal_offsets {
          if placed is None {
            let candidate = {
              ..building,
              x: building.x + dx,
              y: building.y + dy,
              depth_key: building.x +
              dx +
              building.y +
              dy +
              building.width +
              building.depth,
            }
            let mut conflict = false
            for existing in occupied {
              if intersection_road_preview_buildings_overlap(
                  candidate, existing,
                ) {
                conflict = true
              }
            }
            for existing in result {
              if intersection_road_preview_buildings_overlap(
                  candidate, existing,
                ) {
                conflict = true
              }
            }
            if intersection_road_preview_building_geometry_valid(candidate) &&
              intersection_road_preview_procedural_lot_valid(candidate) &&
              !conflict {
              placed = Some(candidate)
            }
          }
        }
      }
    }
    match placed {
      Some(candidate) => result.push(candidate)
      None => ()
    }
  }
  result
}

///|
/// Restore a dense, deterministic procedural layer between the fixed lots.
/// The semantic profile supplies style and stable variant seed; every accepted
/// candidate is relocated through the same footprint + one-tile-apron contract.
fn intersection_road_preview_procedural_buildings(
  snapshot : @energy_valley_contract.TownSnapshot,
  fixed : Array[IntersectionRoadPreviewBuilding],
) -> Array[IntersectionRoadPreviewBuilding] {
  let cache_key = intersection_road_preview_cache_key(snapshot)
  intersection_road_preview_retain_semantic_cache_key(cache_key)
  match intersection_road_preview_procedural_cache.get(cache_key) {
    Some(cached) => cached
    None => {
      let raw : Array[IntersectionRoadPreviewBuilding] = []
      let sources = town_snapshot_canvas_buildings(snapshot)
      sources.sort_by((left, right) => {
        if left.y == right.y {
          left.x.compare(right.x)
        } else {
          left.y.compare(right.y)
        }
      })
      for source in sources {
        if raw.length() >= 64 ||
          source.authored_id is Some(_) ||
          !intersection_road_preview_procedural_style_allowed(source.style) {
          continue
        }
        let variant = golden_spring_ambient_building_variant(
          source.style,
          source.place_id,
          source.interior_seed,
        )
        let span = town_scene_building_span(source.style)
        match
          intersection_road_preview_building_asset_path(source.style, variant) {
          None => continue
          Some(asset_path) =>
            raw.push({
              id: "procedural-source-\{source.place_id.to_string()}",
              style: source.style,
              asset_path,
              x: source.x,
              y: source.y,
              width: span,
              depth: span,
              apron: 1,
              depth_key: source.x + source.y + span * 2,
            })
        }
      }
      // Reject/relocate legacy candidates BEFORE counting the density budget.
      // Otherwise 64 impossible sites can starve the entire infill pass.
      let accepted = intersection_road_preview_relocate_procedural_buildings(
        raw, fixed,
      )
      // The old snapshot can be sparse after a migration. Fill the remaining
      // density from a deterministic, phase-shifted native grid, admitting a
      // slot only when its reserved apron fronts the reviewed graph. This is still
      // a MoonBit presentation calculation; no Python/runtime asset is used.
      if wenyu_rigid_scene_active() ||
        energy_valley_intersection_road_preview_active() {
        for phase_y in 0..<4 {
          for phase_x in 0..<4 {
            for row in 0..<18 {
              for col in 0..<32 {
                if accepted.length() < 96 {
                  let (x, y) = town_scene_infill_site(
                    row * 32 + col,
                    phase_x,
                    phase_y,
                  )
                  if x + 6 < 256 && y + 6 < 144 {
                    // Neighborhood identity is independent of admission order.
                    let style = town_scene_neighborhood_style(x, y)
                    let span = town_scene_building_span(style)
                    let source_id = "grid-\{x}-\{y}"
                    let stable_source_id = @energy_valley_contract.stable_id(
                      "preview-grid", source_id,
                    ).unwrap()
                    let variant = golden_spring_ambient_building_variant(
                      style,
                      stable_source_id,
                      x * 31 + y * 17,
                    )
                    match
                      intersection_road_preview_building_asset_path(
                        style, variant,
                      ) {
                      None => ()
                      Some(asset_path) => {
                        let candidate : IntersectionRoadPreviewBuilding = {
                          id: "procedural-grid-\{x}-\{y}",
                          style,
                          asset_path,
                          x,
                          y,
                          width: span,
                          depth: span,
                          apron: 1,
                          depth_key: x + y + span * 2,
                        }
                        let mut overlaps_raw = false
                        for existing in accepted {
                          if intersection_road_preview_buildings_overlap(
                              candidate, existing,
                            ) {
                            overlaps_raw = true
                          }
                        }
                        for existing in fixed {
                          if intersection_road_preview_buildings_overlap(
                              candidate, existing,
                            ) {
                            overlaps_raw = true
                          }
                        }
                        if intersection_road_preview_building_geometry_valid(
                            candidate,
                          ) &&
                          intersection_road_preview_procedural_lot_valid(
                            candidate,
                          ) &&
                          !overlaps_raw {
                          accepted.push(candidate)
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      intersection_road_preview_procedural_cache[cache_key] = accepted
      accepted
    }
  }
}

///|
fn intersection_road_preview_buildings_by_depth(
  snapshot : @energy_valley_contract.TownSnapshot,
) -> Map[Int32, Array[IntersectionRoadPreviewBuilding]] {
  let cache_key = intersection_road_preview_cache_key(snapshot)
  intersection_road_preview_retain_semantic_cache_key(cache_key)
  match intersection_road_preview_depth_cache.get(cache_key) {
    Some(cached) => return cached
    None => ()
  }
  let result : Map[Int32, Array[IntersectionRoadPreviewBuilding]] = Map([])
  let fixed = intersection_road_preview_curated_buildings()
  for building in fixed {
    if intersection_road_preview_building_geometry_valid(building) {
      match result.get(building.depth_key) {
        Some(items) => items.push(building)
        None => result[building.depth_key] = [building]
      }
    }
  }
  for
    building in intersection_road_preview_procedural_buildings(snapshot, fixed) {
    if intersection_road_preview_building_geometry_valid(building) {
      match result.get(building.depth_key) {
        Some(items) => items.push(building)
        None => result[building.depth_key] = [building]
      }
    }
  }
  if wenyu_rigid_scene_active() && town_bearing_render_enabled() {
    town_bearing_complete_mix(result)
    town_bearing_fill_density(result, town_bearing_density_target)
  }
  for _, buildings in result {
    intersection_road_preview_sort_equal_depth(buildings)
  }
  let (invalid_lots, overlapping_pairs) = intersection_road_preview_building_contract_errors(
    result,
  )
  intersection_road_preview_record_building_contract(
    invalid_lots, overlapping_pairs,
  )
  intersection_road_preview_depth_cache[cache_key] = result
  result
}

///|
fn intersection_road_preview_user_buildings(
  snapshot : @energy_valley_contract.TownSnapshot,
) -> Array[TownCanvasBuilding] {
  let result : Array[TownCanvasBuilding] = []
  for building in town_snapshot_canvas_buildings(snapshot) {
    match snapshot.world.find_place(building.place_id) {
      Some(place) if place.provenance.kind is @energy_valley_contract.UserDelta =>
        result.push(building)
      _ => ()
    }
  }
  result
}

///|
fn intersection_road_preview_building_counts(
  buildings : Map[Int32, Array[IntersectionRoadPreviewBuilding]],
) -> (Int32, Int32) {
  let all_vector = wenyu_rigid_scene_active() && town_bearing_render_enabled()
  let mut image_count = 0
  let mut vector_count = 0
  for _, items in buildings {
    for building in items {
      if building.asset_path.is_empty() || all_vector {
        vector_count += 1
      } else {
        image_count += 1
      }
    }
  }
  (image_count, vector_count)
}

///|
fn intersection_road_preview_building_contract_errors(
  buildings : Map[Int32, Array[IntersectionRoadPreviewBuilding]],
) -> (Int32, Int32) {
  let flattened : Array[IntersectionRoadPreviewBuilding] = []
  for _, items in buildings {
    for building in items {
      flattened.push(building)
    }
  }
  let mut invalid_lots = 0
  let mut overlapping_pairs = 0
  for index, building in flattened {
    if !intersection_road_preview_apron_valid(building) {
      invalid_lots += 1
    }
    for other_index in (index + 1)..<flattened.length() {
      if intersection_road_preview_buildings_overlap(
          building,
          flattened[other_index],
        ) {
        overlapping_pairs += 1
      }
    }
  }
  (invalid_lots, overlapping_pairs)
}

///|
extern "js" fn intersection_road_preview_record_building_counts(
  image_count : Int32,
  vector_count : Int32,
) -> Unit =
  #| (imageCount, vectorCount) => {
  #|   globalThis.__moontownIntersectionRoadPreviewBuildingCounts = {
  #|     image: imageCount,
  #|     vector: vectorCount,
  #|     total: imageCount + vectorCount,
  #|   };
  #|   const root = globalThis.document?.documentElement;
  #|   if (root) {
  #|     root.dataset.previewImageBuildings = String(imageCount);
  #|     root.dataset.previewVectorBuildings = String(vectorCount);
  #|     root.dataset.previewTotalBuildings = String(imageCount + vectorCount);
  #|   }
  #| }

///|
extern "js" fn intersection_road_preview_record_building_contract(
  invalid_lots : Int32,
  overlapping_pairs : Int32,
) -> Unit =
  #| (invalidLots, overlappingPairs) => {
  #|   const root = globalThis.document?.documentElement;
  #|   if (!root) return;
  #|   root.dataset.previewInvalidBuildingLots = String(invalidLots);
  #|   root.dataset.previewOverlappingBuildingPairs = String(overlappingPairs);
  #| }

///|
/// A contact shadow is clipped to the exact projected footprint. Even if a
/// browser rasterizes the ellipse generously, no shadow pixel can cross the
/// curated footprint into the preview road graph.
extern "js" fn golden_draw_intersection_road_preview_building_shadow(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  zoom : Double,
) -> Unit =
  #| (context, sx, sy, width, depth, zoom) => {
  #|   const halfX = 16 * zoom;
  #|   const halfY = 8 * zoom;
  #|   const footprint = [
  #|     [sx + (depth - width) * halfX,
  #|      sy - (width + depth) * halfY],
  #|     [sx + (width + depth) * halfX,
  #|      sy + (width - depth) * halfY],
  #|     [sx + (width - depth) * halfX,
  #|      sy + (width + depth) * halfY],
  #|     [sx - (width + depth) * halfX,
  #|      sy + (depth - width) * halfY],
  #|   ];
  #|   context.save();
  #|   context.beginPath();
  #|   context.moveTo(footprint[0][0], footprint[0][1]);
  #|   for (let index = 1; index < footprint.length; index += 1) {
  #|     context.lineTo(footprint[index][0], footprint[index][1]);
  #|   }
  #|   context.closePath();
  #|   context.clip();
  #|   context.fillStyle = "rgba(39,61,70,0.16)";
  #|   context.beginPath();
  #|   context.ellipse(
  #|     sx + 2 * zoom,
  #|     sy + 2 * zoom,
  #|     (width + depth) * 9.5 * zoom,
  #|     (width + depth) * 3.5 * zoom,
  #|     0,
  #|     0,
  #|     Math.PI * 2,
  #|   );
  #|   context.fill();
  #|   context.restore();
  #| }

///|
/// Avoid a transient standalone shadow while an image is still loading. The
/// normal spring draw call below remains the sole cache allocator and repaint
/// scheduler; this probe only observes an already-ready record.
extern "js" fn intersection_road_preview_building_asset_ready(
  asset_path : String,
) -> Bool =
  #| assetPath => {
  #|   const record = globalThis.__moontownSpringCivicBuildingAssets
  #|     ?.get(assetPath);
  #|   return record?.state === "ready" &&
  #|     Boolean(record?.image?.naturalWidth) &&
  #|     Boolean(record?.image?.naturalHeight);
  #| }

///|
/// Landscape each scaled footprint-plus-apron envelope. The inner stone
/// plinth and outer planted border share the building's ground anchor.
/// This is ground art painted below the graph and sprites,
/// so it cannot hide a road or change the building silhouette.
extern "js" fn golden_draw_intersection_road_preview_building_lot(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  land_type : String,
  span : Double,
) -> Unit =
  #| (context, sx, sy, zoom, landType, span) => {
  #|   // A square world lot projects to an isometric diamond: x spans
  #|   // (w+d)*16px and y spans (w+d)*8px at zoom 1. For a square of side
  #|   // `size`, that is size*32px by size*16px. Keeping the two half-axes
  #|   // distinct is what makes the lot read as a ground-plane rectangle
  #|   // instead of a pinched diamond.
  #|   const diamond = size => {
  #|     const halfX = size * 32 * zoom;
  #|     const halfY = size * 16 * zoom;
  #|     return [
  #|       [sx, sy - halfY],
  #|       [sx + halfX, sy],
  #|       [sx, sy + halfY],
  #|       [sx - halfX, sy],
  #|     ];
  #|   };
  #|   const paint = (points, fill, stroke, width) => {
  #|     context.beginPath();
  #|     context.moveTo(points[0][0], points[0][1]);
  #|     for (let index = 1; index < points.length; index += 1) {
  #|       context.lineTo(points[index][0], points[index][1]);
  #|     }
  #|     context.closePath();
  #|     context.fillStyle = fill;
  #|     context.fill();
  #|     context.strokeStyle = stroke;
  #|     context.lineWidth = width;
  #|     context.stroke();
  #|   };
  #|   context.save();
  #|   context.lineJoin = "round";
  #|   // A planted perimeter and warm stone plinth, never a debug bounding box.
  #|   context.setLineDash([]);
  #|   const plaza = landType === "plaza";
  #|   paint(
  #|     diamond(span + 2),
  #|     "#b6c99b",
  #|     "rgba(106,130,89,0.25)",
  #|     0.8 * zoom,
  #|   );
  #|   context.setLineDash([]);
  #|   paint(
  #|     diamond(span + 0.7),
  #|     plaza ? "#e9e1ce" : "#dcded2",
  #|     "rgba(255,253,240,0.72)",
  #|     1.2 * zoom,
  #|   );
  #|   context.restore();
  #| }

///|
/// Draw one validated placement. The authored image is preferred; while it is
/// loading, the same lot receives the established procedural MoonTown fallback
/// at the identical coordinates.
fn intersection_road_preview_draw_procedural_fallback(
  context : @dom.CanvasRenderingContext2D,
  building : IntersectionRoadPreviewBuilding,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  // Reuse the established MoonTown procedural geometry only when the matching
  // image cutout is unavailable. The synthetic record is presentation-only:
  // it has no module, authored id, hit target, or snapshot/place identity.
  let place_id = @energy_valley_contract.stable_id(
    "preview-procedural-building",
    building.id,
  ).unwrap()
  let floors = match building.style {
    "tower" => 8
    "civic" | "courtyard" | "campus" | "row" => 3
    _ => 2
  }
  let procedural : TownCanvasBuilding = {
    place_id,
    name: "",
    style: building.style,
    x: building.x,
    y: building.y,
    width: building.width,
    depth: building.depth,
    entrance_x: None,
    entrance_y: None,
    floors,
    interior_seed: building.x * 31 + building.y * 17,
    module_key: None,
    authored_id: None,
  }
  golden_draw_building(
    context, procedural, false, "", viewport_width, viewport_height, 12.0,
  )
}

///|
fn golden_draw_intersection_road_preview_building(
  context : @dom.CanvasRenderingContext2D,
  building : IntersectionRoadPreviewBuilding,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  let (center_x, center_y) = intersection_road_preview_building_center(building)
  let sx = golden_screen_x(center_x, center_y, viewport_width)
  let sy = golden_screen_y(center_x, center_y, viewport_height)
  let zoom = golden_valley_camera_zoom()
  if golden_spring_building_asset_visible(
      sx,
      sy,
      building.width.to_double(),
      building.depth.to_double(),
      zoom,
      viewport_width,
      viewport_height,
    ) {
    if wenyu_rigid_scene_active() && town_bearing_render_enabled() {
      town_bearing_draw_building(
        context, building, viewport_width, viewport_height,
      )
      return
    }
    if !building.asset_path.is_empty() &&
      intersection_road_preview_building_asset_ready(building.asset_path) {
      golden_draw_intersection_road_preview_building_shadow(
        context,
        sx,
        sy,
        building.width.to_double(),
        building.depth.to_double(),
        zoom,
      )
    }
    let image_drawn = if building.asset_path.is_empty() {
      false
    } else {
      golden_draw_spring_civic_building_asset(
        context,
        building.asset_path,
        sx,
        sy,
        building.width.to_double(),
        building.depth.to_double(),
        zoom,
        false,
      )
    }
    if !image_drawn {
      intersection_road_preview_draw_procedural_fallback(
        context, building, viewport_width, viewport_height,
      )
    }
  }
}

///|
/// Preserve standalone scenery while removing fixtures that would reveal the
/// hidden legacy roads or Line 17. This is presentation-only; installation
/// identity and interaction remain outside the accepted Canvas frame.
fn intersection_road_preview_installation_visible(
  installation : @energy_valley_contract.Installation,
) -> Bool {
  // User-authored parks and fixtures are semantic deltas, not legacy road
  // furniture. They must remain visible on the reviewed road presentation.
  if installation.provenance.kind is @energy_valley_contract.UserDelta {
    return true
  }
  match installation.kind {
    @energy_valley_contract.MetroAlignment
    | @energy_valley_contract.TransitEntrance
    | @energy_valley_contract.Signage => false
    @energy_valley_contract.Tree | @energy_valley_contract.Light =>
      town_snapshot_installation_tag(installation, "road-mask:") is None
    @energy_valley_contract.Boardwalk | @energy_valley_contract.Bench => true
    @energy_valley_contract.Custom("planter") => true
    @energy_valley_contract.Custom(_) => false
  }
}

///|
fn intersection_road_preview_installations_by_depth(
  snapshot : @energy_valley_contract.TownSnapshot,
) -> Map[Int32, Array[@energy_valley_contract.Installation]] {
  let cache_key = intersection_road_preview_cache_key(snapshot)
  intersection_road_preview_retain_semantic_cache_key(cache_key)
  match intersection_road_preview_installation_cache.get(cache_key) {
    Some(cached) => return cached
    None => ()
  }
  let result : Map[Int32, Array[@energy_valley_contract.Installation]] = Map([])
  for depth, items in town_snapshot_installations_by_depth(snapshot) {
    for installation in items {
      let position = town_snapshot_installation_position(installation)
      let reserved_lot = match
        (position, intersection_road_preview_land_cache.get(cache_key)) {
        (Some(point), Some(cells)) =>
          cells.contains(
            town_canvas_road_key(point.x.to_int(), point.y.to_int()),
          )
        _ => false
      }
      let landscape_visible = match position {
        Some(point) if installation.kind is @energy_valley_contract.Tree &&
          !(installation.provenance.kind is @energy_valley_contract.UserDelta) =>
          town_scene_background_tree_visible(point.x.to_int(), point.y.to_int()) &&
          !reserved_lot &&
          (if wenyu_rigid_scene_active() {
            wenyu_scene_region_clear(
              wenyu_scene_road_prefix,
              point.x.to_int(),
              point.y.to_int(),
              1,
              1,
            )
          } else {
            !reference_osm_cartoon_road_corridor_cell_at(
              point.x.to_int(),
              point.y.to_int(),
            )
          })
        _ => true
      }
      if landscape_visible &&
        intersection_road_preview_installation_visible(installation) {
        match result.get(depth) {
          Some(visible) => visible.push(installation)
          None => result[depth] = [installation]
        }
      }
    }
  }
  intersection_road_preview_installation_cache[cache_key] = result
  result
}

///|
/// Draw the selected road structure in the established MoonTown cartoon style.
/// The OSM payload supplies immutable topology. Every reviewed path is kept;
/// world-space widths and restrained detail provide the visual hierarchy.
extern "js" fn golden_draw_intersection_road_preview_graph(
  context : @dom.CanvasRenderingContext2D,
  camera_x : Double,
  camera_y : Double,
  zoom : Double,
  viewport_width : Int32,
  viewport_height : Int32,
  primary_width : Double,
  secondary_width : Double,
  local_width : Double,
  authoring : Bool,
) -> Unit =
  #| (context, cameraX, cameraY, zoom, viewportWidth, viewportHeight, primaryWidth, secondaryWidth, localWidth, authoring) => {
  #|   const osmReady =
  #|     globalThis.__moontownEnergyValleyOsmBlockGraphValidated === true;
  #|   const snapshot = osmReady
  #|     ? globalThis.__moontownEnergyValleyCartoonRoadGraph
  #|     : globalThis.__wenyuReferenceIntersections;
  #|   const edgesSource = osmReady
  #|     ? snapshot?.edges
  #|     : snapshot?.previewGraph?.edges;
  #|   const expectedEdges = osmReady ? snapshot?.metrics?.edges : 216;
  #|   if (!Array.isArray(edgesSource) || !expectedEdges ||
  #|     edgesSource.length !== expectedEdges ||
  #|     (!osmReady &&
  #|       globalThis.__wenyuReferenceIntersectionPreviewGraphValidated !== true)
  #|   ) return;
  #|   const toScreen = point => {
  #|     const x = point[0] / 1000;
  #|     const y = point[1] / 1000;
  #|     return [
  #|       ((x - y) * 32 - cameraX) * zoom + viewportWidth / 2,
  #|       ((x + y) * 16 - cameraY) * zoom + viewportHeight / 2,
  #|     ];
  #|   };
  #|   const visible = path => {
  #|     let minimumX = Infinity;
  #|     let minimumY = Infinity;
  #|     let maximumX = -Infinity;
  #|     let maximumY = -Infinity;
  #|     for (const point of path) {
  #|       const screen = toScreen(point);
  #|       minimumX = Math.min(minimumX, screen[0]);
  #|       minimumY = Math.min(minimumY, screen[1]);
  #|       maximumX = Math.max(maximumX, screen[0]);
  #|       maximumY = Math.max(maximumY, screen[1]);
  #|     }
  #|     const margin = 48;
  #|     return maximumX >= -margin && minimumX <= viewportWidth + margin &&
  #|       maximumY >= -margin && minimumY <= viewportHeight + margin;
  #|   };
  #|   const trace = (path, smooth = false) => {
  #|     if (!Array.isArray(path) || path.length < 2) return false;
  #|     const ground = point => [point[0] / 1000, point[1] / 1000];
  #|     const first = ground(path[0]);
  #|     context.beginPath();
  #|     context.moveTo(first[0], first[1]);
  #|     if (smooth && path.length > 2) {
  #|       for (let index = 1; index < path.length - 1; index += 1) {
  #|         const point = ground(path[index]);
  #|         const next = ground(path[index + 1]);
  #|         context.quadraticCurveTo(
  #|           point[0], point[1],
  #|           (point[0] + next[0]) / 2,
  #|           (point[1] + next[1]) / 2,
  #|         );
  #|       }
  #|       const last = ground(path[path.length - 1]);
  #|       context.lineTo(last[0], last[1]);
  #|     } else {
  #|       for (let index = 1; index < path.length; index += 1) {
  #|         const point = ground(path[index]);
  #|         context.lineTo(point[0], point[1]);
  #|       }
  #|     }
  #|     return true;
  #|   };
  #|   const edges = edgesSource.filter(edge =>
  #|     Array.isArray(edge?.pathMillis) && visible(edge.pathMillis) &&
  #|       (!osmReady || edge.rank === "primary" ||
  #|         edge.rank === "secondary" || edge.rank === "local")
  #|   );
  #|   context.save();
  #|   // Project the complete road surface, not just its centerline. A circular
  #|   // world-space stroke becomes an ellipse under the same 2:1 ground camera
  #|   // as lots and buildings; no zoom-dependent minimum pixel width.
  #|   context.transform(32 * zoom, 16 * zoom, -32 * zoom, 16 * zoom,
  #|     viewportWidth / 2 - cameraX * zoom, viewportHeight / 2 - cameraY * zoom);
  #|   // Bound road surfaces at the finite terrain edge, without moving paths.
  #|   context.beginPath();
  #|   context.rect(0, 0, 256, 144);
  #|   context.clip();
  #|   const widths = { primary: primaryWidth, secondary: secondaryWidth, local: localWidth };
  #|   context.lineCap = "round";
  #|   context.lineJoin = "round";
  #|   context.setLineDash([]);
  #|   if (osmReady) {
  #|     // Soft ground contact, warm curb, and slate asphalt echo the original
  #|     // isometric road tiles without bringing back their stair-step shape.
  #|     context.save();
  #|     context.strokeStyle = "rgba(79,104,77,0.18)";
  #|     for (const rank of ["local", "secondary", "primary"]) {
  #|       context.lineWidth = widths[rank] + 0.10;
  #|       for (const edge of edges) {
  #|         if (edge.rank === rank && trace(edge.pathMillis)) context.stroke();
  #|       }
  #|     }
  #|     context.restore();
  #|     context.strokeStyle = "#f4eee2";
  #|     for (const rank of ["local", "secondary", "primary"]) {
  #|       context.lineWidth = widths[rank];
  #|       for (const edge of edges) {
  #|         if (edge.rank === rank && trace(edge.pathMillis)) context.stroke();
  #|       }
  #|     }
  #|     for (const rank of ["local", "secondary", "primary"]) {
  #|       context.strokeStyle = rank === "primary" ? "#738084" :
  #|         rank === "secondary" ? "#88908c" : "#a5aaa0";
  #|       context.lineWidth = widths[rank] * 0.66;
  #|       for (const edge of edges) {
  #|         if (edge.rank === rank && trace(edge.pathMillis)) context.stroke();
  #|       }
  #|     }
  #|     if (zoom >= 0.62) {
  #|       context.setLineDash([0.40, 0.48]);
  #|       context.strokeStyle = "rgba(247,241,222,0.88)";
  #|       context.lineWidth = 0.035;
  #|       for (const edge of edges) {
  #|         if (edge.rank === "primary" && trace(edge.pathMillis)) {
  #|           context.stroke();
  #|         }
  #|       }
  #|       context.setLineDash([]);
  #|     }
  #|   } else {
  #|     context.strokeStyle = "rgba(247,244,235,0.97)";
  #|     context.lineWidth = secondaryWidth;
  #|     for (const edge of edges) if (trace(edge.pathMillis, false)) {
  #|       context.stroke();
  #|     }
  #|     context.strokeStyle = "#405866";
  #|     context.lineWidth = secondaryWidth * 0.66;
  #|     for (const edge of edges) if (trace(edge.pathMillis, false)) {
  #|       context.stroke();
  #|     }
  #|   }
  #|   for (const edge of edges) {
  #|     const bridgePaths = osmReady
  #|       ? edge.bridgePaths || []
  #|       : (edge.bridgeSpans || []).map(span =>
  #|           edge.pathMillis.slice(span.fromIndex, span.toIndex + 1));
  #|     for (const path of bridgePaths) {
  #|       context.setLineDash([]);
  #|       context.strokeStyle = "rgba(250,248,239,0.99)";
  #|       context.lineWidth = widths[edge.rank] || secondaryWidth;
  #|       if (trace(path)) context.stroke();
  #|       context.strokeStyle = "#a98c66";
  #|       context.lineWidth = (widths[edge.rank] || secondaryWidth) * 0.82;
  #|       if (trace(path)) context.stroke();
  #|       context.strokeStyle = "#5f707a";
  #|       context.lineWidth = (widths[edge.rank] || secondaryWidth) * 0.66;
  #|       if (trace(path)) context.stroke();
  #|     }
  #|   }
  #|   if (authoring && snapshot.designRegistration) {
  #|     context.setLineDash([0.3, 0.18]);
  #|     context.strokeStyle = '#d67b24';
  #|     context.lineWidth = 0.10;
  #|     for (const edge of edges) if (trace(edge.sourcePathMillis)) context.stroke();
  #|     context.setLineDash([]);
  #|     context.strokeStyle = '#bb245b';
  #|     context.lineWidth = 0.32;
  #|     for (const edge of edges) for (const path of edge.designConflicts || []) {
  #|       if (trace(path)) context.stroke();
  #|     }
  #|   }
  #|   context.restore();
  #| }

///|
/// Return a smooth, deterministic position on one of the validated graph
/// edges. Preview agents must use this source-skeleton path rather than the
/// semantic snapshot's legacy route positions; otherwise they visibly slide
/// across grass or stop at stale road cells. The coordinate is sampled by
/// distance along the polyline, so diagonal/curved source steps do not create
/// the old tile-to-tile teleporting.
extern "js" fn reference_intersection_preview_graph_walker_coordinate(
  walker_index : Int32,
  elapsed_seconds : Double,
  axis : Int32,
  reduced_motion : Bool,
) -> Double =
  #| (walkerIndex, elapsedSeconds, axis, reducedMotion) => {
  #|   const osmReady =
  #|     globalThis.__moontownEnergyValleyOsmBlockGraphValidated === true;
  #|   const graph = osmReady
  #|     ? globalThis.__moontownEnergyValleyCartoonRoadGraph
  #|     : globalThis.__wenyuReferenceIntersections;
  #|   const edges = osmReady ? graph?.edges : graph?.previewGraph?.edges;
  #|   const expected = osmReady ? graph?.metrics?.edges : 216;
  #|   const valid = Array.isArray(edges) && expected > 0 &&
  #|     edges.length === expected &&
  #|     (osmReady ||
  #|       globalThis.__wenyuReferenceIntersectionPreviewGraphValidated === true);
  #|   if (!valid) return 0;
  #|   let cache = globalThis.__moontownIntersectionWalkerEdges;
  #|   if (cache?.source !== graph || !Array.isArray(cache?.edges)) {
  #|     const ranked = edges.map(edge => {
  #|       const raw = Array.isArray(edge?.pathMillis) ? edge.pathMillis : [];
  #|       const points = raw.map(point => [point[0] / 1000, point[1] / 1000]);
  #|       const lengths = [0];
  #|       let total = 0;
  #|       for (let index = 1; index < points.length; index += 1) {
  #|         total += Math.hypot(
  #|           points[index][0] - points[index - 1][0],
  #|           points[index][1] - points[index - 1][1],
  #|         );
  #|         lengths.push(total);
  #|       }
  #|       return { points, lengths, total };
  #|     }).filter(item => item.total > 12)
  #|       .sort((left, right) => right.total - left.total);
  #|     cache = { source: graph, edges: ranked.slice(0, 24) };
  #|     globalThis.__moontownIntersectionWalkerEdges = cache;
  #|   }
  #|   if (!cache.edges.length) return 0;
  #|   const edge = cache.edges[Math.abs(walkerIndex) % cache.edges.length];
  #|   const { points, lengths, total } = edge;
  #|   if (!Array.isArray(points) || points.length < 2) return 0;
  #|   if (!(total > 0)) return points[0][axis === 0 ? 0 : 1];
  #|   const phase = ((Math.abs(walkerIndex) * 0.137) % 1 + 1) % 1;
  #|   const progress = reducedMotion
  #|     ? phase
  #|     : ((elapsedSeconds * 0.075 + phase) % 1 + 1) % 1;
  #|   const distance = progress * total;
  #|   let segment = 1;
  #|   while (segment < lengths.length && lengths[segment] < distance) {
  #|     segment += 1;
  #|   }
  #|   const previous = points[Math.max(0, segment - 1)];
  #|   const next = points[Math.min(points.length - 1, segment)];
  #|   const startDistance = lengths[Math.max(0, segment - 1)];
  #|   const span = Math.max(0.000001, lengths[Math.min(lengths.length - 1, segment)] - startDistance);
  #|   const local = Math.max(0, Math.min(1, (distance - startDistance) / span));
  #|   const x = previous[0] + (next[0] - previous[0]) * local;
  #|   const y = previous[1] + (next[1] - previous[1]) * local;
  #|   return axis === 0 ? x : y;
  #| }

///|
fn intersection_road_preview_graph_walkers(
  elapsed_seconds : Double,
  reduced_motion : Bool,
) -> Array[GoldenValleyCanvasAgent] {
  let roles = [
    "worker", "researcher", "resident", "keeper", "worker", "resident",
  ]
  let colors = [
    "#7dd3fc", "#a5b4fc", "#f9a8d4", "#fcd34d", "#67e8f9", "#86efac",
  ]
  let result : Array[GoldenValleyCanvasAgent] = []
  for index in 0..<roles.length() {
    let x = reference_intersection_preview_graph_walker_coordinate(
      index, elapsed_seconds, 0, reduced_motion,
    )
    let y = reference_intersection_preview_graph_walker_coordinate(
      index, elapsed_seconds, 1, reduced_motion,
    )
    if x < 0.0 || x >= 256.0 || y < 0.0 || y >= 144.0 {
      continue
    }
    result.push({
      x,
      y,
      sprite_path: golden_valley_agent_sprite_path(roles[index], index),
      facing_left: false,
      bob: if reduced_motion {
        0.0
      } else {
        elapsed_seconds * 9.0 + index.to_double()
      },
      work_color: colors[index],
      activity_glyph: "",
      activity_label: "",
      preview: false,
      selected: false,
    })
  }
  result
}

///|
/// The single map frame: canonical terrain, atmosphere, standalone scenery,
/// actor pixels, thirty fixed lots, and the dense procedural layer remain. Legacy
/// buildings/transport and every semantic hit area stay omitted; clearing
/// pointer authority also makes retained pixels non-interactive.

///|
fn intersection_road_view_stale_ground_cells(
  snapshot : @energy_valley_contract.TownSnapshot,
) -> Map[String, Bool] {
  let cache_key = intersection_road_preview_cache_key(snapshot)
  intersection_road_preview_retain_semantic_cache_key(cache_key)
  match intersection_road_preview_stale_ground_cache.get(cache_key) {
    Some(cached) => return cached
    None => ()
  }
  let result : Map[String, Bool] = Map([])
  for building in town_snapshot_canvas_buildings(snapshot) {
    // The generated world paints a one-tile campus/urban apron around each
    // old footprint. Include that apron so removing the old sprite does not
    // leave its pale pad behind.
    for y in (building.y - 1)..<=(building.y + building.depth) {
      for x in (building.x - 1)..<=(building.x + building.width) {
        if x >= 0 && y >= 0 && x < 256 && y < 144 {
          result[town_canvas_road_key(x, y)] = true
        }
      }
    }
  }
  intersection_road_preview_stale_ground_cache[cache_key] = result
  result
}

///|
/// Recover the original reference surface below a removed generated lot.
/// Campus/urban labels are deliberately returned as grass here: those labels
/// describe the old generated pad, not a surviving plaza in this one view.
fn intersection_road_view_stale_ground_terrain(x : Int32, y : Int32) -> String {
  if !reference_tile_snapshot_ready() {
    return "grass"
  }
  match reference_tile_kind_at(x, y) {
    Some("river" | "lake" | "water") => "water"
    Some("wetland") => "wetland"
    Some("forest") => "forest"
    Some("grass-flower-pink" | "grass-flower-yellow") => "meadow"
    Some("farm" | "field") => "field"
    Some("grass-light") => "grass"
    Some("urban" | "urban-dense" | "campus" | "plaza") => "grass"
    _ => "grass"
  }
}

///|
extern "js" fn intersection_road_view_benchmark_now() -> Double =
  #| () => globalThis.performance?.now?.() ?? Date.now()

///|
extern "js" fn intersection_road_view_static_cache_key(
  base_key : String,
  viewport_width : Int32,
  viewport_height : Int32,
  hour : Double,
) -> String =
  #| (baseKey, width, height, hour) => {
  #|   const camera = globalThis.__moontownGoldenValleyCamera ?? {
  #|     x: 1792, y: 3200, z: 0.42,
  #|   };
  #|   const canvas = globalThis.document?.getElementById("energy-valley-canvas");
  #|   const progress = (hour - 6) / 13;
  #|   const daylight = progress <= 0 || progress >= 1
  #|     ? 0
  #|     : Math.sin(progress * Math.PI);
  #|   const light = daylight > 0.5 ? "day" : daylight > 0.15 ? "dusk" : "night";
  #|   return [
  #|     baseKey, width, height, canvas?.width ?? 0, canvas?.height ?? 0,
  #|     Number(camera.x).toFixed(4), Number(camera.y).toFixed(4),
  #|     Number(camera.z).toFixed(6), light,
  #|   ].join(":");
  #| }

///|
extern "js" fn intersection_road_view_draw_static_cache(
  context : @dom.CanvasRenderingContext2D,
  cache_key : String,
) -> Bool =
  #| (context, cacheKey) => {
  #|   const cache = globalThis.__moontownIntersectionStaticCanvas;
  #|   if (!cache?.ready || cache.key !== cacheKey || !cache.canvas) return false;
  #|   context.save();
  #|   context.setTransform(1, 0, 0, 1, 0, 0);
  #|   context.drawImage(cache.canvas, 0, 0);
  #|   context.restore();
  #|   return true;
  #| }

///|
extern "js" fn intersection_road_view_static_cache_supported() -> Bool =
  #| () => typeof globalThis.document?.createElement === "function"

///|
extern "js" fn intersection_road_view_prepare_static_cache(
  context : @dom.CanvasRenderingContext2D,
  cache_key : String,
) -> @dom.CanvasRenderingContext2D =
  #| (context, cacheKey) => {
  #|   if (typeof globalThis.document?.createElement !== "function") {
  #|     return context;
  #|   }
  #|   const previous = globalThis.__moontownIntersectionStaticCanvas;
  #|   const canvas = previous?.canvas ??
  #|     globalThis.document.createElement("canvas");
  #|   if (canvas.width !== context.canvas.width) {
  #|     canvas.width = context.canvas.width;
  #|   }
  #|   if (canvas.height !== context.canvas.height) {
  #|     canvas.height = context.canvas.height;
  #|   }
  #|   const staticContext = canvas.getContext("2d");
  #|   staticContext.setTransform(1, 0, 0, 1, 0, 0);
  #|   staticContext.clearRect(0, 0, canvas.width, canvas.height);
  #|   staticContext.setTransform(context.getTransform());
  #|   globalThis.__moontownIntersectionStaticCanvas = {
  #|     key: cacheKey, canvas, context: staticContext, ready: false,
  #|   };
  #|   return staticContext;
  #| }

///|
extern "js" fn intersection_road_view_commit_static_cache(
  context : @dom.CanvasRenderingContext2D,
  cache_key : String,
) -> Unit =
  #| (context, cacheKey) => {
  #|   const cache = globalThis.__moontownIntersectionStaticCanvas;
  #|   if (!cache || cache.key !== cacheKey) return;
  #|   cache.ready = true;
  #|   context.save();
  #|   context.setTransform(1, 0, 0, 1, 0, 0);
  #|   context.drawImage(cache.canvas, 0, 0);
  #|   context.restore();
  #| }

///|
fn intersection_road_view_tile_on_screen(
  x : Int32,
  y : Int32,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Bool {
  let sx = golden_screen_x(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_width,
  )
  let sy = golden_screen_y(
    x.to_double() + 0.5,
    y.to_double() + 0.5,
    viewport_height,
  )
  sx >= -80.0 &&
  sx <= viewport_width.to_double() + 80.0 &&
  sy >= -80.0 &&
  sy <= viewport_height.to_double() + 80.0
}

///|
/// Keep a bounded rolling frame profile on the document root. This has no
/// rendering authority; it makes the live map's actual frame cost observable
/// without a second Canvas or a development-only build.
extern "js" fn intersection_road_view_record_benchmark(
  prepare_ms : Double,
  terrain_ms : Double,
  graph_ms : Double,
  objects_ms : Double,
  finish_ms : Double,
  total_ms : Double,
) -> Unit =
  #| (prepare, terrain, graph, objects, finish, total) => {
  #|   let state = globalThis.__moontownIntersectionFrameBenchmark;
  #|   if (!state) {
  #|     state = { samples: [] };
  #|     globalThis.__moontownIntersectionFrameBenchmark = state;
  #|   }
  #|   state.samples.push({ prepare, terrain, graph, objects, finish, total });
  #|   if (state.samples.length > 90) state.samples.shift();
  #|   if (state.samples.length % 10 !== 0) return;
  #|   const root = globalThis.document?.documentElement;
  #|   if (!root) return;
  #|   const mean = key => state.samples.reduce(
  #|     (sum, sample) => sum + sample[key], 0,
  #|   ) / state.samples.length;
  #|   const p95 = key => state.samples.map(sample => sample[key])
  #|     .sort((left, right) => left - right)[
  #|       Math.min(state.samples.length - 1, Math.floor(state.samples.length * 0.95))
  #|     ];
  #|   root.dataset.intersectionFrameMeanMs = mean("total").toFixed(2);
  #|   root.dataset.intersectionFrameP95Ms = p95("total").toFixed(2);
  #|   root.dataset.intersectionPrepareMeanMs = mean("prepare").toFixed(2);
  #|   root.dataset.intersectionTerrainMeanMs = mean("terrain").toFixed(2);
  #|   root.dataset.intersectionGraphMeanMs = mean("graph").toFixed(2);
  #|   root.dataset.intersectionObjectsMeanMs = mean("objects").toFixed(2);
  #|   root.dataset.intersectionFinishMeanMs = mean("finish").toFixed(2);
  #| }

///|
/// Each accepted preview building owns its footprint and one-tile apron in
/// the same terrain pass that paints the old map. This is deliberately a
/// presentation-only projection: it changes the land skin under the new
/// image asset without mutating the semantic TownSnapshot or parcel graph.
fn intersection_road_preview_building_land_type(style : String) -> String {
  match style {
    "campus" | "courtyard" | "civic" => "plaza"
    "industrial" | "lowrise" | "block" | "row" | "tower" => "urban"
    _ => "grass"
  }
}

///|
/// Return the land-type overrides for every new footprint and its apron. Graph
/// cells are left to the road painter so a frontage road always remains
/// visible; all other cells receive the building's explicit urban/plaza skin.
fn intersection_road_preview_building_land_cells(
  buildings : Map[Int32, Array[IntersectionRoadPreviewBuilding]],
  cache_key : String,
) -> Map[String, String] {
  intersection_road_preview_retain_semantic_cache_key(cache_key)
  match intersection_road_preview_land_cache.get(cache_key) {
    Some(cached) => return cached
    None => ()
  }
  let result : Map[String, String] = Map([])
  for _, items in buildings {
    for building in items {
      let land_type = intersection_road_preview_building_land_type(
        building.style,
      )
      for
        y in (building.y - building.apron)..<(building.y +
        building.depth +
        building.apron) {
        for
          x in (building.x - building.apron)..<(building.x +
          building.width +
          building.apron) {
          if x >= 0 &&
            y >= 0 &&
            x < 256 &&
            y < 144 &&
            (
              wenyu_rigid_scene_active() ||
              !reference_intersection_preview_graph_cell_at(x, y)
            ) {
            result[town_canvas_road_key(x, y)] = land_type
          }
        }
      }
    }
  }
  intersection_road_preview_land_cache[cache_key] = result
  result
}

///|
fn draw_intersection_road_preview_frame(
  context : @dom.CanvasRenderingContext2D,
  snapshot : @energy_valley_contract.TownSnapshot,
  view : TownCanvasViewState,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Bool {
  let benchmark_start = intersection_road_view_benchmark_now()
  if wenyu_gentle_ground_trial_requested() || wenyu_scene_default_requested() {
    draw_wenyu_gentle_ground_trial(
      context, snapshot, view, viewport_width, viewport_height,
    )
    return true
  }
  if reference_osm_block_graph_ready() &&
    !reference_osm_cartoon_road_graph_prepare() {
    return false
  }
  // Pointer authority is released before any authoring-only pixels are drawn;
  // even a later rendering failure cannot leave a stale semantic frame active.
  golden_valley_clear_canvas_frame()
  context.clear_rect(
    0.0,
    0.0,
    viewport_width.to_double(),
    viewport_height.to_double(),
  )
  let roads = town_snapshot_canvas_roads(snapshot)
  let road_lookup = town_snapshot_canvas_road_lookup(roads)
  let authoritative_transport = authoritative_energy_valley_transport_ready()
  let presentation_ready = !authoritative_transport &&
    reference_road_presentation_snapshot_ready()
  let canvas_cols = town_snapshot_canvas_cols(snapshot)
  let canvas_rows = town_snapshot_canvas_rows(snapshot)
  let stale_ground_cells = intersection_road_view_stale_ground_cells(snapshot)
  let preview_buildings = intersection_road_preview_buildings_by_depth(snapshot)
  let preview_cache_key = intersection_road_preview_cache_key(snapshot)
  let (image_building_count, vector_building_count) = intersection_road_preview_building_counts(
    preview_buildings,
  )
  intersection_road_preview_record_building_counts(
    image_building_count, vector_building_count,
  )
  let building_land_cells = intersection_road_preview_building_land_cells(
    preview_buildings, preview_cache_key,
  )
  let visible_chunks = golden_canvas_visible_tile_chunks(
    canvas_cols,
    canvas_rows,
    viewport_width,
    viewport_height,
    golden_valley_camera_x(),
    golden_valley_camera_y(),
    golden_valley_camera_zoom(),
  )
  let benchmark_prepared = intersection_road_view_benchmark_now()
  let static_cache_key = intersection_road_view_static_cache_key(
    preview_cache_key,
    viewport_width,
    viewport_height,
    view.hour,
  )
  let static_cache_supported = intersection_road_view_static_cache_supported()
  if static_cache_supported {
    intersection_road_preview_retain_cache_key(
      intersection_road_preview_water_cache, static_cache_key,
    )
  } else {
    intersection_road_preview_water_cache.clear()
  }
  if !intersection_road_view_draw_static_cache(context, static_cache_key) {
    let static_context = intersection_road_view_prepare_static_cache(
      context, static_cache_key,
    )
    golden_draw_background(
      static_context,
      viewport_width,
      viewport_height,
      view.hour,
    )
    let animated_water : Array[(Int32, Int32, String)] = []
    for chunk in visible_chunks {
      for y in chunk.min_y..<chunk.max_y {
        for x in chunk.min_x..<chunk.max_x {
          // Reuse the old map's complete tile painter. Only its separate bridge
          // glyph is disabled; this keeps every terrain value and pattern exact.
          let road = road_lookup.get(town_canvas_road_key(x, y))
          let key = town_canvas_road_key(x, y)
          // A reviewed lot owns its full reserved envelope. Check it before the
          // hidden legacy road lookup so one stale semantic road cell cannot
          // punch a differently colored tile through an otherwise uniform lot.
          let terrain_override = match building_land_cells.get(key) {
            Some(land_type) => Some(land_type)
            None if road is Some(_) =>
              // Old semantic roads remain in the snapshot for compatibility, but
              // their paving must not leak into this single presentation. The
              // reviewed graph owns every visible road pixel.
              Some(intersection_road_view_stale_ground_terrain(x, y))
            None if stale_ground_cells.contains(key) =>
              Some(intersection_road_view_stale_ground_terrain(x, y))
            _ => None
          }
          let road_visible = golden_canonical_old_map_road_visible(
            road, authoritative_transport, presentation_ready,
          )
          let terrain = terrain_override.unwrap_or(
            golden_canonical_old_map_terrain(
              snapshot, road_lookup, road, road_visible, authoritative_transport,
              x, y,
            ),
          )
          if (terrain == "water" || terrain == "bridge") &&
            intersection_road_view_tile_on_screen(
              x, y, viewport_width, viewport_height,
            ) {
            animated_water.push((x, y, terrain))
          }
          golden_draw_tile(
            static_context, snapshot, road_lookup, authoritative_transport, presentation_ready,
            false, terrain_override, x, y, viewport_width, viewport_height,
          )
        }
      }
    }
    for _, buildings in preview_buildings {
      for building in buildings {
        let (center_x, center_y) = intersection_road_preview_building_center(
          building,
        )
        if !golden_spring_building_asset_visible(
            golden_screen_x(center_x, center_y, viewport_width),
            golden_screen_y(center_x, center_y, viewport_height),
            building.width.to_double(),
            building.depth.to_double(),
            golden_valley_camera_zoom(),
            viewport_width,
            viewport_height,
          ) {
          continue
        }
        golden_draw_intersection_road_preview_building_lot(
          static_context,
          golden_screen_x(center_x, center_y, viewport_width),
          golden_screen_y(center_x, center_y, viewport_height),
          golden_valley_camera_zoom(),
          intersection_road_preview_building_land_type(building.style),
          building.width.to_double(),
        )
        town_scene_draw_lot_access(
          static_context,
          center_x,
          center_y,
          golden_valley_camera_x(),
          golden_valley_camera_y(),
          golden_valley_camera_zoom(),
          viewport_width,
          viewport_height,
        )
      }
    }
    if static_cache_supported {
      intersection_road_preview_water_cache[static_cache_key] = animated_water
      intersection_road_view_commit_static_cache(context, static_cache_key)
    }
  }
  // Water retains its original animation. Its complete diamond overwrites the
  // cached water tile before roads and bridges are painted, so caching cannot
  // freeze or lower the quality of the shoreline animation.
  match
    (if static_cache_supported {
      intersection_road_preview_water_cache.get(static_cache_key)
    } else {
      None
    }) {
    Some(animated_water) =>
      for item in animated_water {
        let (x, y, terrain) = item
        golden_draw_tile(
          context,
          snapshot,
          road_lookup,
          authoritative_transport,
          presentation_ready,
          false,
          Some(terrain),
          x,
          y,
          viewport_width,
          viewport_height,
        )
      }
    None => ()
  }
  let benchmark_terrain = intersection_road_view_benchmark_now()
  golden_draw_intersection_road_preview_graph(
    context,
    golden_valley_camera_x(),
    golden_valley_camera_y(),
    golden_valley_camera_zoom(),
    viewport_width,
    viewport_height,
    town_scene_road_width("primary"),
    town_scene_road_width("secondary"),
    town_scene_road_width("local"),
    view.authoring_overlay,
  )
  // The reviewed graph owns the immutable base road presentation. Local road
  // edits remain semantic cells and are drawn above it with their normal masks.
  for chunk in visible_chunks {
    for y in chunk.min_y..<chunk.max_y {
      for x in chunk.min_x..<chunk.max_x {
        match road_lookup.get(town_canvas_road_key(x, y)) {
          Some(road) if road.custom =>
            golden_draw_road_overlay_tile(
              context,
              road_lookup,
              Some(road),
              presentation_ready,
              x,
              y,
              viewport_width,
              viewport_height,
            )
          _ => ()
        }
      }
    }
  }
  let benchmark_graph = intersection_road_view_benchmark_now()
  let installations = intersection_road_preview_installations_by_depth(snapshot)
  // Do not reuse semantic agents here: their route positions belong to the
  // hidden legacy road graph. These six image-only walkers are sampled from
  // validated intersection polylines and therefore stay on the visible road.
  let agents = intersection_road_preview_graph_walkers(
    golden_animation_seconds(),
    golden_prefers_reduced_motion(),
  )
  let user_buildings = intersection_road_preview_user_buildings(snapshot)
  golden_begin_spring_civic_building_asset_frame()
  for depth in 0..<(canvas_cols + canvas_rows + 32) {
    match installations.get(depth) {
      Some(items) =>
        golden_draw_town_snapshot_installations(
          context,
          items,
          authoritative_transport,
          viewport_width,
          viewport_height,
          view.hour,
        )
      None => ()
    }
    // Actors are pixels only in this authoring view: the semantic frame stays
    // cleared, so neither residents nor the player acquire hit areas.
    golden_draw_agents_at_depth(
      context, agents, depth, viewport_width, viewport_height,
    )
    match preview_buildings.get(depth) {
      Some(buildings) =>
        for building in buildings {
          golden_draw_intersection_road_preview_building(
            context, building, viewport_width, viewport_height,
          )
        }
      None => ()
    }
    for building in user_buildings {
      if building.x + building.y + building.width + building.depth == depth {
        let selected = view.selected_place_id == Some(building.place_id)
        golden_draw_building(
          context,
          building,
          selected,
          "",
          viewport_width,
          viewport_height,
          view.hour,
        )
        golden_draw_ecosystem_place_layer(
          context, snapshot, building, selected, viewport_width, viewport_height,
        )
      }
    }
  }
  golden_end_spring_civic_building_asset_frame()
  let benchmark_objects = intersection_road_view_benchmark_now()
  golden_draw_weather(
    context,
    view.weather,
    view.tick,
    viewport_width,
    viewport_height,
  )
  golden_draw_day_night(context, viewport_width, viewport_height, view.hour)
  golden_ctx_global_alpha(context, 1.0)
  if view.authoring_overlay {
    golden_draw_energy_valley_coordinate_grid(
      context,
      golden_valley_camera_x(),
      golden_valley_camera_y(),
      golden_valley_camera_zoom(),
      viewport_width,
      viewport_height,
      energy_valley_coordinate_grid_spacing(golden_valley_camera_zoom()),
    )
    intersection_reference_draw_points(context, viewport_width, viewport_height)
  }
  let benchmark_finish = intersection_road_view_benchmark_now()
  intersection_road_view_record_benchmark(
    benchmark_prepared - benchmark_start,
    benchmark_terrain - benchmark_prepared,
    benchmark_graph - benchmark_terrain,
    benchmark_objects - benchmark_graph,
    benchmark_finish - benchmark_objects,
    benchmark_finish - benchmark_start,
  )
  // Accept the exact semantic frame behind the reviewed presentation only
  // after every layer succeeds. Runtime walkers stay presentation-only, while
  // inspection and every construction tool resolve against this snapshot.
  golden_valley_accept_canvas_frame_with_runtime_eligibility(snapshot, false)
  true
}
