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
fn intersection_road_preview_record_building_counts(
  image_count : Int32,
  vector_count : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_image_count : @bridge.V, v_vector_count : @bridge.V) => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownIntersectionRoadPreviewBuildingCounts",
          @bridge.object([
            ("image", v_image_count),
            ("vector", v_vector_count),
            ("total", @bridge.add(v_image_count, v_vector_count)),
          ]),
        )
        |> ignore
        let v_root : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "documentElement",
        )
        if @bridge.truth(v_root) {
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "previewImageBuildings",
            @bridge.invoke(@bridge.global("String"), [v_image_count]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "previewVectorBuildings",
            @bridge.invoke(@bridge.global("String"), [v_vector_count]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "previewTotalBuildings",
            @bridge.invoke(@bridge.global("String"), [
              @bridge.add(v_image_count, v_vector_count),
            ]),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(image_count), @bridge.value(vector_count)],
    ),
  )
}

///|
fn intersection_road_preview_record_building_contract(
  invalid_lots : Int32,
  overlapping_pairs : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_invalid_lots : @bridge.V,
        v_overlapping_pairs : @bridge.V,
      ) => {
        let v_root : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "documentElement",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_root))) {
          return @bridge.missing
        }
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "previewInvalidBuildingLots",
          @bridge.invoke(@bridge.global("String"), [v_invalid_lots]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "previewOverlappingBuildingPairs",
          @bridge.invoke(@bridge.global("String"), [v_overlapping_pairs]),
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(invalid_lots), @bridge.value(overlapping_pairs)],
    ),
  )
}

///|
/// A contact shadow is clipped to the exact projected footprint. Even if a
/// browser rasterizes the ellipse generously, no shadow pixel can cross the
/// curated footprint into the preview road graph.
fn golden_draw_intersection_road_preview_building_shadow(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  zoom : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_width : @bridge.V,
        v_depth : @bridge.V,
        v_zoom : @bridge.V,
      ) => {
        let v_half_x : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
        )
        let v_half_y : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
        )
        let v_footprint : @bridge.V = @bridge.list([
          @bridge.list([
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_depth) - @bridge.number(v_width),
                  ),
                ) *
                @bridge.number(v_half_x),
              ),
            ),
            @bridge.value(
              @bridge.number(v_sy) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_width, v_depth)) *
                  @bridge.number(v_half_y),
                ),
              ),
            ),
          ]),
          @bridge.list([
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(v_half_x),
              ),
            ),
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) - @bridge.number(v_depth),
                  ),
                ) *
                @bridge.number(v_half_y),
              ),
            ),
          ]),
          @bridge.list([
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) - @bridge.number(v_depth),
                  ),
                ) *
                @bridge.number(v_half_x),
              ),
            ),
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(v_half_y),
              ),
            ),
          ]),
          @bridge.list([
            @bridge.value(
              @bridge.number(v_sx) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_width, v_depth)) *
                  @bridge.number(v_half_x),
                ),
              ),
            ),
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_depth) - @bridge.number(v_width),
                  ),
                ) *
                @bridge.number(v_half_y),
              ),
            ),
          ]),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [
          @bridge.get(
            @bridge.get(v_footprint, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.get(
            @bridge.get(v_footprint, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(1)),
          ),
        ])
        |> ignore
        {
          let mut v_index : @bridge.V = @bridge.value(1)
          let mut first_502 = true
          while true {
            if first_502 {
              first_502 = false
            } else {
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_index,
                    @bridge.get(v_footprint, "length"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            @bridge.call(v_context, "lineTo", [
              @bridge.get(
                @bridge.get(v_footprint, @bridge.text(v_index)),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.get(
                @bridge.get(v_footprint, @bridge.text(v_index)),
                @bridge.text(@bridge.value(1)),
              ),
            ])
            |> ignore
          }
        }
        @bridge.call(v_context, "closePath", []) |> ignore
        @bridge.call(v_context, "clip", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(39,61,70,0.16)"),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_zoom),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(@bridge.value(9.5)),
              ),
            ) *
            @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(@bridge.value(3.5)),
              ),
            ) *
            @bridge.number(v_zoom),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(width),
        @bridge.value(depth),
        @bridge.value(zoom),
      ],
    ),
  )
}

///|
/// Avoid a transient standalone shadow while an image is still loading. The
/// normal spring draw call below remains the sole cache allocator and repaint
/// scheduler; this probe only observes an already-ready record.
fn intersection_road_preview_building_asset_ready(asset_path : String) -> Bool {
  @bridge.invoke(
    @bridge.value((v_asset_path : @bridge.V) => {
      let v_record : @bridge.V = @bridge.method_if(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssets",
        ),
        "get",
        [v_asset_path],
      )
      return @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_record, "state"),
              @bridge.value("ready"),
            ),
          ),
          () => {
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.get(@bridge.get(v_record, "image"), "naturalWidth"),
            ])
          },
        ),
        () => {
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.get(@bridge.get(v_record, "image"), "naturalHeight"),
          ])
        },
      )
    }),
    [@bridge.value(asset_path)],
  ).cast()
}

///|
/// Landscape each scaled footprint-plus-apron envelope. The inner stone
/// plinth and outer planted border share the building's ground anchor.
/// This is ground art painted below the graph and sprites,
/// so it cannot hide a road or change the building silhouette.
fn golden_draw_intersection_road_preview_building_lot(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  land_type : String,
  span : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_land_type : @bridge.V,
        v_span : @bridge.V,
      ) => {
        let v_diamond : @bridge.V = @bridge.value((v_size : @bridge.V) => {
          let v_half_x : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_size) * @bridge.number(@bridge.value(32)),
              ),
            ) *
            @bridge.number(v_zoom),
          )
          let v_half_y : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_size) * @bridge.number(@bridge.value(16)),
              ),
            ) *
            @bridge.number(v_zoom),
          )
          return @bridge.list([
            @bridge.list([
              v_sx,
              @bridge.value(@bridge.number(v_sy) - @bridge.number(v_half_y)),
            ]),
            @bridge.list([@bridge.add(v_sx, v_half_x), v_sy]),
            @bridge.list([v_sx, @bridge.add(v_sy, v_half_y)]),
            @bridge.list([
              @bridge.value(@bridge.number(v_sx) - @bridge.number(v_half_x)),
              v_sy,
            ]),
          ])
        })
        let v_paint : @bridge.V = @bridge.value((
          v_points : @bridge.V,
          v_fill : @bridge.V,
          v_stroke : @bridge.V,
          v_width : @bridge.V,
        ) => {
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(1)),
            ),
          ])
          |> ignore
          {
            let mut v_index : @bridge.V = @bridge.value(1)
            let mut first_705 = true
            while true {
              if first_705 {
                first_705 = false
              } else {
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_index,
                      @bridge.get(v_points, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              @bridge.call(v_context, "lineTo", [
                @bridge.get(
                  @bridge.get(v_points, @bridge.text(v_index)),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.get(
                  @bridge.get(v_points, @bridge.text(v_index)),
                  @bridge.text(@bridge.value(1)),
                ),
              ])
              |> ignore
            }
          }
          @bridge.call(v_context, "closePath", []) |> ignore
          @bridge.put(v_context, "fillStyle", v_fill) |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.put(v_context, "strokeStyle", v_stroke) |> ignore
          @bridge.put(v_context, "lineWidth", v_width) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.missing
        })
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        let v_plaza : @bridge.V = @bridge.value(
          @bridge.equal(v_land_type, @bridge.value("plaza")),
        )
        @bridge.invoke(v_paint, [
          @bridge.invoke(v_diamond, [@bridge.add(v_span, @bridge.value(2))]),
          @bridge.value("#b6c99b"),
          @bridge.value("rgba(106,130,89,0.25)"),
          @bridge.value(
            @bridge.number(@bridge.value(0.8)) * @bridge.number(v_zoom),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        @bridge.invoke(v_paint, [
          @bridge.invoke(v_diamond, [@bridge.add(v_span, @bridge.value(0.7))]),
          if @bridge.truth(v_plaza) {
            @bridge.value("#e9e1ce")
          } else {
            @bridge.value("#dcded2")
          },
          @bridge.value("rgba(255,253,240,0.72)"),
          @bridge.value(
            @bridge.number(@bridge.value(1.2)) * @bridge.number(v_zoom),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(land_type),
        @bridge.value(span),
      ],
    ),
  )
}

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
fn golden_draw_intersection_road_preview_graph(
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
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_camera_x : @bridge.V,
        v_camera_y : @bridge.V,
        v_zoom : @bridge.V,
        v_viewport_width : @bridge.V,
        v_viewport_height : @bridge.V,
        v_primary_width : @bridge.V,
        v_secondary_width : @bridge.V,
        v_local_width : @bridge.V,
        v_authoring : @bridge.V,
      ) => {
        let v_edges : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_osm_ready : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyOsmBlockGraphValidated",
            ),
            @bridge.value(true),
          ),
        )
        let v_snapshot : @bridge.V = if @bridge.truth(v_osm_ready) {
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyCartoonRoadGraph",
          )
        } else {
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersections",
          )
        }
        let v_edges_source : @bridge.V = if @bridge.truth(v_osm_ready) {
          @bridge.get(v_snapshot, "edges")
        } else {
          @bridge.get(@bridge.get(v_snapshot, "previewGraph"), "edges")
        }
        let v_expected_edges : @bridge.V = if @bridge.truth(v_osm_ready) {
          @bridge.get(@bridge.get(v_snapshot, "metrics"), "edges")
        } else {
          @bridge.value(216)
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        v_edges_source,
                      ]),
                    ),
                  ),
                  () => @bridge.value(!@bridge.truth(v_expected_edges)),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_edges_source, "length"),
                      v_expected_edges,
                    ),
                  )
                },
              ),
              () => {
                @bridge.and_then(@bridge.value(!@bridge.truth(v_osm_ready)), () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__wenyuReferenceIntersectionPreviewGraphValidated",
                      ),
                      @bridge.value(true),
                    ),
                  )
                })
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_to_screen : @bridge.V = @bridge.value((v_point : @bridge.V) => {
          let v_x : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_point, @bridge.text(@bridge.value(0)))) /
            @bridge.number(@bridge.value(1000)),
          )
          let v_y : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_point, @bridge.text(@bridge.value(1)))) /
            @bridge.number(@bridge.value(1000)),
          )
          return @bridge.list([
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_x) - @bridge.number(v_y),
                          ),
                        ) *
                        @bridge.number(@bridge.value(32)),
                      ),
                    ) -
                    @bridge.number(v_camera_x),
                  ),
                ) *
                @bridge.number(v_zoom),
              ),
              @bridge.value(
                @bridge.number(v_viewport_width) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.add(v_x, v_y)) *
                        @bridge.number(@bridge.value(16)),
                      ),
                    ) -
                    @bridge.number(v_camera_y),
                  ),
                ) *
                @bridge.number(v_zoom),
              ),
              @bridge.value(
                @bridge.number(v_viewport_height) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
          ])
        })
        let v_visible : @bridge.V = @bridge.value((v_path : @bridge.V) => {
          let mut v_minimum_x : @bridge.V = @bridge.global("Infinity")
          let mut v_minimum_y : @bridge.V = @bridge.global("Infinity")
          let mut v_maximum_x : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.global("Infinity")),
          )
          let mut v_maximum_y : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.global("Infinity")),
          )
          for item_1093 in @bridge.entries(v_path) {
            let v_point : @bridge.V = item_1093
            let v_screen : @bridge.V = @bridge.invoke(v_to_screen, [v_point])
            ({
              v_minimum_x = @bridge.call(@bridge.global("Math"), "min", [
                v_minimum_x,
                @bridge.get(v_screen, @bridge.text(@bridge.value(0))),
              ])
              v_minimum_x
            })
            |> ignore
            ({
              v_minimum_y = @bridge.call(@bridge.global("Math"), "min", [
                v_minimum_y,
                @bridge.get(v_screen, @bridge.text(@bridge.value(1))),
              ])
              v_minimum_y
            })
            |> ignore
            ({
              v_maximum_x = @bridge.call(@bridge.global("Math"), "max", [
                v_maximum_x,
                @bridge.get(v_screen, @bridge.text(@bridge.value(0))),
              ])
              v_maximum_x
            })
            |> ignore
            ({
              v_maximum_y = @bridge.call(@bridge.global("Math"), "max", [
                v_maximum_y,
                @bridge.get(v_screen, @bridge.text(@bridge.value(1))),
              ])
              v_maximum_y
            })
            |> ignore
          }
          let v_margin : @bridge.V = @bridge.value(48)
          return @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    v_maximum_x,
                    @bridge.value(-@bridge.number(v_margin)),
                    ">=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_minimum_x,
                      @bridge.add(v_viewport_width, v_margin),
                      "<=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_maximum_y,
                    @bridge.value(-@bridge.number(v_margin)),
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_minimum_y,
                  @bridge.add(v_viewport_height, v_margin),
                  "<=",
                ),
              )
            },
          )
        })
        let v_trace : @bridge.V = @bridge.value((
          v_path : @bridge.V,
          arg_1 : @bridge.V,
        ) => {
          let v_smooth : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.value(false)
          })
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [v_path]),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_path, "length"),
                      @bridge.value(2),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          let v_ground : @bridge.V = @bridge.value((v_point : @bridge.V) => {
            @bridge.list([
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                ) /
                @bridge.number(@bridge.value(1000)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                ) /
                @bridge.number(@bridge.value(1000)),
              ),
            ])
          })
          let v_first : @bridge.V = @bridge.invoke(v_ground, [
            @bridge.get(v_path, @bridge.text(@bridge.value(0))),
          ])
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(v_first, @bridge.text(@bridge.value(0))),
            @bridge.get(v_first, @bridge.text(@bridge.value(1))),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.and_then(v_smooth, () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_path, "length"),
                    @bridge.value(2),
                    ">",
                  ),
                )
              }),
            ) {
            {
              let mut v_index : @bridge.V = @bridge.value(1)
              let mut first_1837 = true
              while true {
                if first_1837 {
                  first_1837 = false
                } else {
                  ({
                    v_index = @bridge.add(v_index, @bridge.value(1))
                    v_index
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        v_index,
                        @bridge.value(
                          @bridge.number(@bridge.get(v_path, "length")) -
                          @bridge.number(@bridge.value(1)),
                        ),
                        "<",
                      ),
                    ),
                  ) {
                  break
                }
                let v_point : @bridge.V = @bridge.invoke(v_ground, [
                  @bridge.get(v_path, @bridge.text(v_index)),
                ])
                let v_next : @bridge.V = @bridge.invoke(v_ground, [
                  @bridge.get(
                    v_path,
                    @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                  ),
                ])
                @bridge.call(v_context, "quadraticCurveTo", [
                  @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                  @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                        @bridge.get(v_next, @bridge.text(@bridge.value(0))),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                        @bridge.get(v_next, @bridge.text(@bridge.value(1))),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ])
                |> ignore
              }
            }
            let v_last : @bridge.V = @bridge.invoke(v_ground, [
              @bridge.get(
                v_path,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_path, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
            ])
            @bridge.call(v_context, "lineTo", [
              @bridge.get(v_last, @bridge.text(@bridge.value(0))),
              @bridge.get(v_last, @bridge.text(@bridge.value(1))),
            ])
            |> ignore
          } else {
            let mut v_index : @bridge.V = @bridge.value(1)
            let mut first_2249 = true
            while true {
              if first_2249 {
                first_2249 = false
              } else {
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_index, @bridge.get(v_path, "length"), "<"),
                  ),
                ) {
                break
              }
              let v_point : @bridge.V = @bridge.invoke(v_ground, [
                @bridge.get(v_path, @bridge.text(v_index)),
              ])
              @bridge.call(v_context, "lineTo", [
                @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                @bridge.get(v_point, @bridge.text(@bridge.value(1))),
              ])
              |> ignore
            }
          }
          return @bridge.value(true)
        })
        v_edges.val = @bridge.call(v_edges_source, "filter", [
          @bridge.value((v_edge : @bridge.V) => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_edge, "pathMillis"),
                ]),
                () => {
                  @bridge.invoke(v_visible, [@bridge.get(v_edge, "pathMillis")])
                },
              ),
              () => {
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_osm_ready)),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_edge, "rank"),
                            @bridge.value("primary"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_edge, "rank"),
                          @bridge.value("secondary"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_edge, "rank"),
                        @bridge.value("local"),
                      ),
                    )
                  },
                )
              },
            )
          }),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.call(v_context, "transform", [
          @bridge.value(
            @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(32)))) *
            @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_viewport_width) /
                @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(@bridge.number(v_camera_x) * @bridge.number(v_zoom)),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_viewport_height) /
                @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(@bridge.number(v_camera_y) * @bridge.number(v_zoom)),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "rect", [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(256),
          @bridge.value(144),
        ])
        |> ignore
        @bridge.call(v_context, "clip", []) |> ignore
        let v_widths : @bridge.V = @bridge.object([
          ("primary", v_primary_width),
          ("secondary", v_secondary_width),
          ("local", v_local_width),
        ])
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        if @bridge.truth(v_osm_ready) {
          @bridge.call(v_context, "save", []) |> ignore
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(79,104,77,0.18)"),
          )
          |> ignore
          for
            item_3594 in @bridge.entries(
              @bridge.list([
                @bridge.value("local"),
                @bridge.value("secondary"),
                @bridge.value("primary"),
              ]),
            ) {
            let v_rank : @bridge.V = item_3594
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.add(
                @bridge.get(v_widths, @bridge.text(v_rank)),
                @bridge.value(0.1),
              ),
            )
            |> ignore
            for item_3703 in @bridge.entries(v_edges.val) {
              let v_edge : @bridge.V = item_3703
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_edge, "rank"), v_rank),
                    ),
                    () => {
                      @bridge.invoke(v_trace, [
                        @bridge.get(v_edge, "pathMillis"),
                      ])
                    },
                  ),
                ) {
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
          }
          @bridge.call(v_context, "restore", []) |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#f4eee2"))
          |> ignore
          for
            item_3885 in @bridge.entries(
              @bridge.list([
                @bridge.value("local"),
                @bridge.value("secondary"),
                @bridge.value("primary"),
              ]),
            ) {
            let v_rank : @bridge.V = item_3885
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.get(v_widths, @bridge.text(v_rank)),
            )
            |> ignore
            for item_3987 in @bridge.entries(v_edges.val) {
              let v_edge : @bridge.V = item_3987
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_edge, "rank"), v_rank),
                    ),
                    () => {
                      @bridge.invoke(v_trace, [
                        @bridge.get(v_edge, "pathMillis"),
                      ])
                    },
                  ),
                ) {
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
          }
          for
            item_4109 in @bridge.entries(
              @bridge.list([
                @bridge.value("local"),
                @bridge.value("secondary"),
                @bridge.value("primary"),
              ]),
            ) {
            let v_rank : @bridge.V = item_4109
            @bridge.put(
              v_context,
              "strokeStyle",
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_rank, @bridge.value("primary"))),
                ) {
                @bridge.value("#738084")
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_rank, @bridge.value("secondary")),
                  ),
                ) {
                @bridge.value("#88908c")
              } else {
                @bridge.value("#a5aaa0")
              },
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.value(
                @bridge.number(@bridge.get(v_widths, @bridge.text(v_rank))) *
                @bridge.number(@bridge.value(0.66)),
              ),
            )
            |> ignore
            for item_4333 in @bridge.entries(v_edges.val) {
              let v_edge : @bridge.V = item_4333
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_edge, "rank"), v_rank),
                    ),
                    () => {
                      @bridge.invoke(v_trace, [
                        @bridge.get(v_edge, "pathMillis"),
                      ])
                    },
                  ),
                ) {
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
          }
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.62), ">=")),
            ) {
            @bridge.call(v_context, "setLineDash", [
              @bridge.list([@bridge.value(0.4), @bridge.value(0.48)]),
            ])
            |> ignore
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(247,241,222,0.88)"),
            )
            |> ignore
            @bridge.put(v_context, "lineWidth", @bridge.value(0.035)) |> ignore
            for item_4609 in @bridge.entries(v_edges.val) {
              let v_edge : @bridge.V = item_4609
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_edge, "rank"),
                        @bridge.value("primary"),
                      ),
                    ),
                    () => {
                      @bridge.invoke(v_trace, [
                        @bridge.get(v_edge, "pathMillis"),
                      ])
                    },
                  ),
                ) {
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
            @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
          }
        } else {
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(247,244,235,0.97)"),
          )
          |> ignore
          @bridge.put(v_context, "lineWidth", v_secondary_width) |> ignore
          for item_4892 in @bridge.entries(v_edges.val) {
            let v_edge : @bridge.V = item_4892
            if @bridge.truth(
                @bridge.invoke(v_trace, [
                  @bridge.get(v_edge, "pathMillis"),
                  @bridge.value(false),
                ]),
              ) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
          @bridge.put(v_context, "strokeStyle", @bridge.value("#405866"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(
              @bridge.number(v_secondary_width) *
              @bridge.number(@bridge.value(0.66)),
            ),
          )
          |> ignore
          for item_5073 in @bridge.entries(v_edges.val) {
            let v_edge : @bridge.V = item_5073
            if @bridge.truth(
                @bridge.invoke(v_trace, [
                  @bridge.get(v_edge, "pathMillis"),
                  @bridge.value(false),
                ]),
              ) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
        }
        for item_5172 in @bridge.entries(v_edges.val) {
          let v_edge : @bridge.V = item_5172
          let v_bridge_paths : Ref[@bridge.V] = Ref(@bridge.missing)
          v_bridge_paths.val = if @bridge.truth(v_osm_ready) {
            @bridge.alternative(@bridge.get(v_edge, "bridgePaths"), () => {
              @bridge.list([])
            })
          } else {
            @bridge.call(
              @bridge.alternative(@bridge.get(v_edge, "bridgeSpans"), () => {
                @bridge.list([])
              }),
              "map",
              [
                @bridge.value((v_span : @bridge.V) => {
                  @bridge.call(@bridge.get(v_edge, "pathMillis"), "slice", [
                    @bridge.get(v_span, "fromIndex"),
                    @bridge.add(
                      @bridge.get(v_span, "toIndex"),
                      @bridge.value(1),
                    ),
                  ])
                }),
              ],
            )
          }
          for item_5381 in @bridge.entries(v_bridge_paths.val) {
            let v_path : @bridge.V = item_5381
            @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(250,248,239,0.99)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.alternative(
                @bridge.get(v_widths, @bridge.text(@bridge.get(v_edge, "rank"))),
                () => v_secondary_width,
              ),
            )
            |> ignore
            if @bridge.truth(@bridge.invoke(v_trace, [v_path])) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
            @bridge.put(v_context, "strokeStyle", @bridge.value("#a98c66"))
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.value(
                @bridge.number(
                  @bridge.alternative(
                    @bridge.get(
                      v_widths,
                      @bridge.text(@bridge.get(v_edge, "rank")),
                    ),
                    () => v_secondary_width,
                  ),
                ) *
                @bridge.number(@bridge.value(0.82)),
              ),
            )
            |> ignore
            if @bridge.truth(@bridge.invoke(v_trace, [v_path])) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
            @bridge.put(v_context, "strokeStyle", @bridge.value("#5f707a"))
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.value(
                @bridge.number(
                  @bridge.alternative(
                    @bridge.get(
                      v_widths,
                      @bridge.text(@bridge.get(v_edge, "rank")),
                    ),
                    () => v_secondary_width,
                  ),
                ) *
                @bridge.number(@bridge.value(0.66)),
              ),
            )
            |> ignore
            if @bridge.truth(@bridge.invoke(v_trace, [v_path])) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
        }
        if @bridge.truth(
            @bridge.and_then(v_authoring, () => {
              @bridge.get(v_snapshot, "designRegistration")
            }),
          ) {
          @bridge.call(v_context, "setLineDash", [
            @bridge.list([@bridge.value(0.3), @bridge.value(0.18)]),
          ])
          |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#d67b24"))
          |> ignore
          @bridge.put(v_context, "lineWidth", @bridge.value(0.1)) |> ignore
          for item_6077 in @bridge.entries(v_edges.val) {
            let v_edge : @bridge.V = item_6077
            if @bridge.truth(
                @bridge.invoke(v_trace, [
                  @bridge.get(v_edge, "sourcePathMillis"),
                ]),
              ) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
          @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#bb245b"))
          |> ignore
          @bridge.put(v_context, "lineWidth", @bridge.value(0.32)) |> ignore
          for item_6255 in @bridge.entries(v_edges.val) {
            let v_edge : @bridge.V = item_6255
            for
              item_6281 in @bridge.entries(
                @bridge.alternative(@bridge.get(v_edge, "designConflicts"), () => {
                  @bridge.list([])
                }),
              ) {
              let v_path : @bridge.V = item_6281
              if @bridge.truth(@bridge.invoke(v_trace, [v_path])) {
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
          }
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(camera_x),
        @bridge.value(camera_y),
        @bridge.value(zoom),
        @bridge.value(viewport_width),
        @bridge.value(viewport_height),
        @bridge.value(primary_width),
        @bridge.value(secondary_width),
        @bridge.value(local_width),
        @bridge.value(authoring),
      ],
    ),
  )
}

///|
/// Return a smooth, deterministic position on one of the validated graph
/// edges. Preview agents must use this source-skeleton path rather than the
/// semantic snapshot's legacy route positions; otherwise they visibly slide
/// across grass or stop at stale road cells. The coordinate is sampled by
/// distance along the polyline, so diagonal/curved source steps do not create
/// the old tile-to-tile teleporting.
fn reference_intersection_preview_graph_walker_coordinate(
  walker_index : Int32,
  elapsed_seconds : Double,
  axis : Int32,
  reduced_motion : Bool,
) -> Double {
  @bridge.invoke(
    @bridge.value((
      v_walker_index : @bridge.V,
      v_elapsed_seconds : @bridge.V,
      v_axis : @bridge.V,
      v_reduced_motion : @bridge.V,
    ) => {
      let v_edges : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_edge : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_points : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_lengths : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_total : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_osm_ready : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyOsmBlockGraphValidated",
          ),
          @bridge.value(true),
        ),
      )
      let v_graph : @bridge.V = if @bridge.truth(v_osm_ready) {
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyCartoonRoadGraph",
        )
      } else {
        @bridge.get(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersections",
        )
      }
      v_edges.val = if @bridge.truth(v_osm_ready) {
        @bridge.get(v_graph, "edges")
      } else {
        @bridge.get(@bridge.get(v_graph, "previewGraph"), "edges")
      }
      let v_expected : @bridge.V = if @bridge.truth(v_osm_ready) {
        @bridge.get(@bridge.get(v_graph, "metrics"), "edges")
      } else {
        @bridge.value(216)
      }
      let v_valid : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.call(@bridge.global("Array"), "isArray", [v_edges.val]),
            () => {
              @bridge.value(@bridge.compare(v_expected, @bridge.value(0), ">"))
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_edges.val, "length"), v_expected),
            )
          },
        ),
        () => {
          @bridge.alternative(v_osm_ready, () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceIntersectionPreviewGraphValidated",
                ),
                @bridge.value(true),
              ),
            )
          })
        },
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_valid))) {
        return @bridge.value(0)
      }
      let mut v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownIntersectionWalkerEdges",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_cache, "source"), v_graph),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_cache, "edges"),
                  ]),
                ),
              )
            },
          ),
        ) {
        let v_ranked : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.call(v_edges.val, "map", [
              @bridge.value((v_edge : @bridge.V) => {
                let v_raw : @bridge.V = if @bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_edge, "pathMillis"),
                    ]),
                  ) {
                  @bridge.get(v_edge, "pathMillis")
                } else {
                  @bridge.list([])
                }
                let v_points : @bridge.V = @bridge.call(v_raw, "map", [
                  @bridge.value((v_point : @bridge.V) => {
                    @bridge.list([
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                        ) /
                        @bridge.number(@bridge.value(1000)),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                        ) /
                        @bridge.number(@bridge.value(1000)),
                      ),
                    ])
                  }),
                ])
                let v_lengths : @bridge.V = @bridge.list([@bridge.value(0)])
                let mut v_total : @bridge.V = @bridge.value(0)
                {
                  let mut v_index : @bridge.V = @bridge.value(1)
                  let mut first_978 = true
                  while true {
                    if first_978 {
                      first_978 = false
                    } else {
                      ({
                        v_index = @bridge.add(v_index, @bridge.value(1))
                        v_index
                      })
                      |> ignore
                    }
                    if !@bridge.truth(
                        @bridge.value(
                          @bridge.compare(
                            v_index,
                            @bridge.get(v_points, "length"),
                            "<",
                          ),
                        ),
                      ) {
                      break
                    }
                    ({
                      v_total = @bridge.add(
                        v_total,
                        @bridge.call(@bridge.global("Math"), "hypot", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(v_points, @bridge.text(v_index)),
                                @bridge.text(@bridge.value(0)),
                              ),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(
                                  v_points,
                                  @bridge.text(
                                    @bridge.value(
                                      @bridge.number(v_index) -
                                      @bridge.number(@bridge.value(1)),
                                    ),
                                  ),
                                ),
                                @bridge.text(@bridge.value(0)),
                              ),
                            ),
                          ),
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(v_points, @bridge.text(v_index)),
                                @bridge.text(@bridge.value(1)),
                              ),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(
                                  v_points,
                                  @bridge.text(
                                    @bridge.value(
                                      @bridge.number(v_index) -
                                      @bridge.number(@bridge.value(1)),
                                    ),
                                  ),
                                ),
                                @bridge.text(@bridge.value(1)),
                              ),
                            ),
                          ),
                        ]),
                      )
                      v_total
                    })
                    |> ignore
                    @bridge.call(v_lengths, "push", [v_total]) |> ignore
                  }
                }
                return @bridge.object([
                  ("points", v_points),
                  ("lengths", v_lengths),
                  ("total", v_total),
                ])
              }),
            ]),
            "filter",
            [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_item, "total"),
                    @bridge.value(12),
                    ">",
                  ),
                )
              }),
            ],
          ),
          "sort",
          [
            @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
              @bridge.value(
                @bridge.number(@bridge.get(v_right, "total")) -
                @bridge.number(@bridge.get(v_left, "total")),
              )
            }),
          ],
        )
        ({
          v_cache = @bridge.object([
            ("source", v_graph),
            (
              "edges",
              @bridge.call(v_ranked, "slice", [
                @bridge.value(0),
                @bridge.value(24),
              ]),
            ),
          ])
          v_cache
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownIntersectionWalkerEdges",
          v_cache,
        )
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.get(@bridge.get(v_cache, "edges"), "length")),
          ),
        ) {
        return @bridge.value(0)
      }
      v_edge.val = @bridge.get(
        @bridge.get(v_cache, "edges"),
        @bridge.text(
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "abs", [v_walker_index]),
            ) %
            @bridge.number(@bridge.get(@bridge.get(v_cache, "edges"), "length")),
          ),
        ),
      )
      let group_1588 : @bridge.V = v_edge.val
      v_points.val = @bridge.get(group_1588, "points")
      v_lengths.val = @bridge.get(group_1588, "lengths")
      v_total.val = @bridge.get(group_1588, "total")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [v_points.val]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_points.val, "length"),
                  @bridge.value(2),
                  "<",
                ),
              )
            },
          ),
        ) {
        return @bridge.value(0)
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.value(@bridge.compare(v_total.val, @bridge.value(0), ">")),
            ),
          ),
        ) {
        return @bridge.get(
          @bridge.get(v_points.val, @bridge.text(@bridge.value(0))),
          @bridge.text(
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_axis, @bridge.value(0))),
              ) {
              @bridge.value(0)
            } else {
              @bridge.value(1)
            },
          ),
        )
      }
      let v_phase : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "abs", [v_walker_index]),
                  ) *
                  @bridge.number(@bridge.value(0.137)),
                ),
              ) %
              @bridge.number(@bridge.value(1)),
            ),
            @bridge.value(1),
          ),
        ) %
        @bridge.number(@bridge.value(1)),
      )
      let v_progress : @bridge.V = if @bridge.truth(v_reduced_motion) {
        v_phase
      } else {
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_elapsed_seconds) *
                      @bridge.number(@bridge.value(0.075)),
                    ),
                    v_phase,
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              ),
              @bridge.value(1),
            ),
          ) %
          @bridge.number(@bridge.value(1)),
        )
      }
      let v_distance : @bridge.V = @bridge.value(
        @bridge.number(v_progress) * @bridge.number(v_total.val),
      )
      let mut v_segment : @bridge.V = @bridge.value(1)
      while @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    v_segment,
                    @bridge.get(v_lengths.val, "length"),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_lengths.val, @bridge.text(v_segment)),
                      v_distance,
                      "<",
                    ),
                  )
                },
              ),
            ) {
        ({
          v_segment = @bridge.add(v_segment, @bridge.value(1))
          v_segment
        })
        |> ignore
      }
      let v_previous : @bridge.V = @bridge.get(
        v_points.val,
        @bridge.text(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_segment) - @bridge.number(@bridge.value(1)),
            ),
          ]),
        ),
      )
      let v_next : @bridge.V = @bridge.get(
        v_points.val,
        @bridge.text(
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(
              @bridge.number(@bridge.get(v_points.val, "length")) -
              @bridge.number(@bridge.value(1)),
            ),
            v_segment,
          ]),
        ),
      )
      let v_start_distance : @bridge.V = @bridge.get(
        v_lengths.val,
        @bridge.text(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(v_segment) - @bridge.number(@bridge.value(1)),
            ),
          ]),
        ),
      )
      let v_span : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0.000001),
        @bridge.value(
          @bridge.number(
            @bridge.get(
              v_lengths.val,
              @bridge.text(
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_lengths.val, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  v_segment,
                ]),
              ),
            ),
          ) -
          @bridge.number(v_start_distance),
        ),
      ])
      let v_local : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(1),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_distance) - @bridge.number(v_start_distance),
              ),
            ) /
            @bridge.number(v_span),
          ),
        ]),
      ])
      let v_x : @bridge.V = @bridge.add(
        @bridge.get(v_previous, @bridge.text(@bridge.value(0))),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.get(v_next, @bridge.text(@bridge.value(0))),
              ) -
              @bridge.number(
                @bridge.get(v_previous, @bridge.text(@bridge.value(0))),
              ),
            ),
          ) *
          @bridge.number(v_local),
        ),
      )
      let v_y : @bridge.V = @bridge.add(
        @bridge.get(v_previous, @bridge.text(@bridge.value(1))),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.get(v_next, @bridge.text(@bridge.value(1))),
              ) -
              @bridge.number(
                @bridge.get(v_previous, @bridge.text(@bridge.value(1))),
              ),
            ),
          ) *
          @bridge.number(v_local),
        ),
      )
      return if @bridge.truth(
          @bridge.value(@bridge.equal(v_axis, @bridge.value(0))),
        ) {
        v_x
      } else {
        v_y
      }
    }),
    [
      @bridge.value(walker_index),
      @bridge.value(elapsed_seconds),
      @bridge.value(axis),
      @bridge.value(reduced_motion),
    ],
  ).cast()
}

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
fn intersection_road_view_benchmark_now() -> Double {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "performance"),
          "now",
          [],
        ),
        () => @bridge.call(@bridge.global("Date"), "now", []),
      )
    }),
    [],
  ).cast()
}

///|
fn intersection_road_view_static_cache_key(
  base_key : String,
  viewport_width : Int32,
  viewport_height : Int32,
  hour : Double,
) -> String {
  @bridge.invoke(
    @bridge.value((
      v_base_key : @bridge.V,
      v_width : @bridge.V,
      v_height : @bridge.V,
      v_hour : @bridge.V,
    ) => {
      let v_camera : @bridge.V = @bridge.or_else(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        ),
        () => {
          @bridge.object([
            ("x", @bridge.value(1792)),
            ("y", @bridge.value(3200)),
            ("z", @bridge.value(0.42)),
          ])
        },
      )
      let v_canvas : @bridge.V = @bridge.method_if(
        @bridge.get(@bridge.global("globalThis"), "document"),
        "getElementById",
        [@bridge.value("energy-valley-canvas")],
      )
      let v_progress : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_hour) - @bridge.number(@bridge.value(6)),
          ),
        ) /
        @bridge.number(@bridge.value(13)),
      )
      let v_daylight : @bridge.V = if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.compare(v_progress, @bridge.value(0), "<=")),
            () => {
              @bridge.value(@bridge.compare(v_progress, @bridge.value(1), ">="))
            },
          ),
        ) {
        @bridge.value(0)
      } else {
        @bridge.call(@bridge.global("Math"), "sin", [
          @bridge.value(
            @bridge.number(v_progress) *
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
          ),
        ])
      }
      let v_light : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.compare(v_daylight, @bridge.value(0.5), ">")),
        ) {
        @bridge.value("day")
      } else if @bridge.truth(
          @bridge.value(@bridge.compare(v_daylight, @bridge.value(0.15), ">")),
        ) {
        @bridge.value("dusk")
      } else {
        @bridge.value("night")
      }
      return @bridge.call(
        @bridge.list([
          v_base_key,
          v_width,
          v_height,
          @bridge.or_else(@bridge.get(v_canvas, "width"), () => @bridge.value(0)),
          @bridge.or_else(@bridge.get(v_canvas, "height"), () => {
            @bridge.value(0)
          }),
          @bridge.call(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_camera, "x"),
            ]),
            "toFixed",
            [@bridge.value(4)],
          ),
          @bridge.call(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_camera, "y"),
            ]),
            "toFixed",
            [@bridge.value(4)],
          ),
          @bridge.call(
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_camera, "z"),
            ]),
            "toFixed",
            [@bridge.value(6)],
          ),
          v_light,
        ]),
        "join",
        [@bridge.value(":")],
      )
    }),
    [
      @bridge.value(base_key),
      @bridge.value(viewport_width),
      @bridge.value(viewport_height),
      @bridge.value(hour),
    ],
  ).cast()
}

///|
fn intersection_road_view_draw_static_cache(
  context : @dom.CanvasRenderingContext2D,
  cache_key : String,
) -> Bool {
  @bridge.invoke(
    @bridge.value((v_context : @bridge.V, v_cache_key : @bridge.V) => {
      let v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownIntersectionStaticCanvas",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(@bridge.get(v_cache, "ready"))),
              () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_cache, "key"), v_cache_key),
                )
              },
            ),
            () => @bridge.value(!@bridge.truth(@bridge.get(v_cache, "canvas"))),
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.call(v_context, "save", []) |> ignore
      @bridge.call(v_context, "setTransform", [
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_context, "drawImage", [
        @bridge.get(v_cache, "canvas"),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_context, "restore", []) |> ignore
      return @bridge.value(true)
    }),
    [@bridge.value(context), @bridge.value(cache_key)],
  ).cast()
}

///|
fn intersection_road_view_static_cache_supported() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.value(
            @bridge.kind(
              @bridge.get(
                @bridge.get(@bridge.global("globalThis"), "document"),
                "createElement",
              ),
            ),
          ),
          @bridge.value("function"),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn intersection_road_view_prepare_static_cache(
  context : @dom.CanvasRenderingContext2D,
  cache_key : String,
) -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value((v_context : @bridge.V, v_cache_key : @bridge.V) => {
      let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(
                @bridge.kind(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "document"),
                    "createElement",
                  ),
                ),
              ),
              @bridge.value("function"),
            ),
          ),
        ) {
        return v_context
      }
      let v_previous : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownIntersectionStaticCanvas",
      )
      v_canvas.val = @bridge.or_else(@bridge.get(v_previous, "canvas"), () => {
        @bridge.call(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "createElement",
          [@bridge.value("canvas")],
        )
      })
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_canvas.val, "width"),
              @bridge.get(@bridge.get(v_context, "canvas"), "width"),
            ),
          ),
        ) {
        @bridge.put(
          v_canvas.val,
          "width",
          @bridge.get(@bridge.get(v_context, "canvas"), "width"),
        )
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_canvas.val, "height"),
              @bridge.get(@bridge.get(v_context, "canvas"), "height"),
            ),
          ),
        ) {
        @bridge.put(
          v_canvas.val,
          "height",
          @bridge.get(@bridge.get(v_context, "canvas"), "height"),
        )
        |> ignore
      }
      let v_static_context : @bridge.V = @bridge.call(
        v_canvas.val,
        "getContext",
        [@bridge.value("2d")],
      )
      @bridge.call(v_static_context, "setTransform", [
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(1),
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_static_context, "clearRect", [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.get(v_canvas.val, "width"),
        @bridge.get(v_canvas.val, "height"),
      ])
      |> ignore
      @bridge.call(v_static_context, "setTransform", [
        @bridge.call(v_context, "getTransform", []),
      ])
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownIntersectionStaticCanvas",
        @bridge.object([
          ("key", v_cache_key),
          ("canvas", v_canvas.val),
          ("context", v_static_context),
          ("ready", @bridge.value(false)),
        ]),
      )
      |> ignore
      return v_static_context
    }),
    [@bridge.value(context), @bridge.value(cache_key)],
  ).cast()
}

///|
fn intersection_road_view_commit_static_cache(
  context : @dom.CanvasRenderingContext2D,
  cache_key : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V, v_cache_key : @bridge.V) => {
        let v_cache : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownIntersectionStaticCanvas",
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_cache)), () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_cache, "key"), v_cache_key),
              )
            }),
          ) {
          return @bridge.missing
        }
        @bridge.put(v_cache, "ready", @bridge.value(true)) |> ignore
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.call(v_context, "setTransform", [
          @bridge.value(1),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(v_context, "drawImage", [
          @bridge.get(v_cache, "canvas"),
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(cache_key)],
    ),
  )
}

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
fn intersection_road_view_record_benchmark(
  prepare_ms : Double,
  terrain_ms : Double,
  graph_ms : Double,
  objects_ms : Double,
  finish_ms : Double,
  total_ms : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_prepare : @bridge.V,
        v_terrain : @bridge.V,
        v_graph : @bridge.V,
        v_objects : @bridge.V,
        v_finish : @bridge.V,
        v_total : @bridge.V,
      ) => {
        let mut v_state : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownIntersectionFrameBenchmark",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_state))) {
          ({
            v_state = @bridge.object([("samples", @bridge.list([]))])
            v_state
          })
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownIntersectionFrameBenchmark",
            v_state,
          )
          |> ignore
        }
        @bridge.call(@bridge.get(v_state, "samples"), "push", [
          @bridge.object([
            ("prepare", v_prepare),
            ("terrain", v_terrain),
            ("graph", v_graph),
            ("objects", v_objects),
            ("finish", v_finish),
            ("total", v_total),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_state, "samples"), "length"),
                @bridge.value(90),
                ">",
              ),
            ),
          ) {
          @bridge.call(@bridge.get(v_state, "samples"), "shift", []) |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(v_state, "samples"), "length"),
                  ) %
                  @bridge.number(@bridge.value(10)),
                ),
                @bridge.value(0),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_root : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "documentElement",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_root))) {
          return @bridge.missing
        }
        let v_mean : @bridge.V = @bridge.value((v_key : @bridge.V) => {
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.get(v_state, "samples"), "reduce", [
                @bridge.value((v_sum : @bridge.V, v_sample : @bridge.V) => {
                  @bridge.add(v_sum, @bridge.get(v_sample, @bridge.text(v_key)))
                }),
                @bridge.value(0),
              ]),
            ) /
            @bridge.number(
              @bridge.get(@bridge.get(v_state, "samples"), "length"),
            ),
          )
        })
        let v_p95 : @bridge.V = @bridge.value((v_key : @bridge.V) => {
          @bridge.get(
            @bridge.call(
              @bridge.call(@bridge.get(v_state, "samples"), "map", [
                @bridge.value((v_sample : @bridge.V) => {
                  @bridge.get(v_sample, @bridge.text(v_key))
                }),
              ]),
              "sort",
              [
                @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
                  @bridge.value(
                    @bridge.number(v_left) - @bridge.number(v_right),
                  )
                }),
              ],
            ),
            @bridge.text(
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(@bridge.get(v_state, "samples"), "length"),
                  ) -
                  @bridge.number(@bridge.value(1)),
                ),
                @bridge.call(@bridge.global("Math"), "floor", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(@bridge.get(v_state, "samples"), "length"),
                    ) *
                    @bridge.number(@bridge.value(0.95)),
                  ),
                ]),
              ]),
            ),
          )
        })
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "intersectionFrameMeanMs",
          @bridge.call(
            @bridge.invoke(v_mean, [@bridge.value("total")]),
            "toFixed",
            [@bridge.value(2)],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "intersectionFrameP95Ms",
          @bridge.call(
            @bridge.invoke(v_p95, [@bridge.value("total")]),
            "toFixed",
            [@bridge.value(2)],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "intersectionPrepareMeanMs",
          @bridge.call(
            @bridge.invoke(v_mean, [@bridge.value("prepare")]),
            "toFixed",
            [@bridge.value(2)],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "intersectionTerrainMeanMs",
          @bridge.call(
            @bridge.invoke(v_mean, [@bridge.value("terrain")]),
            "toFixed",
            [@bridge.value(2)],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "intersectionGraphMeanMs",
          @bridge.call(
            @bridge.invoke(v_mean, [@bridge.value("graph")]),
            "toFixed",
            [@bridge.value(2)],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "intersectionObjectsMeanMs",
          @bridge.call(
            @bridge.invoke(v_mean, [@bridge.value("objects")]),
            "toFixed",
            [@bridge.value(2)],
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "intersectionFinishMeanMs",
          @bridge.call(
            @bridge.invoke(v_mean, [@bridge.value("finish")]),
            "toFixed",
            [@bridge.value(2)],
          ),
        )
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(prepare_ms),
        @bridge.value(terrain_ms),
        @bridge.value(graph_ms),
        @bridge.value(objects_ms),
        @bridge.value(finish_ms),
        @bridge.value(total_ms),
      ],
    ),
  )
}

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
