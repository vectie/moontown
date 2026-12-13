///|
/// Presentation categories attached to Wenyu footprint or roof-anchor evidence.
priv enum WenyuReferenceBuildingKind {
  WenyuLowrise
  WenyuRow
  WenyuBlock
  WenyuTower
  WenyuCourtyard
  WenyuCampus
  WenyuCivic
  WenyuIndustrial
}

///|
/// Typed structure categories consumed by the new procedural renderer.
priv enum EnergyValleyStructureKind {
  StructureLowrise
  StructureRow
  StructureBlock
  StructureTower
  StructureCourtyard
  StructureCampus
  StructureCivic
  StructureIndustrial
}

///|
fn reference_building_snapshot_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.and_then(
        @bridge.and_then(
          @bridge.call(
            @bridge.list([
              @bridge.value("moontown.wenyu_reference_buildings.v4"),
              @bridge.value("moontown.wenyu_reference_building_anchors.v1"),
            ]),
            "includes",
            [
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceBuildings",
                ),
                "schema",
              ),
            ],
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__wenyuReferenceBuildings",
                    ),
                    "tileGrid",
                  ),
                  "width",
                ),
                @bridge.value(256),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__wenyuReferenceBuildings",
                  ),
                  "tileGrid",
                ),
                "height",
              ),
              @bridge.value(144),
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
fn reference_building_code_at(grid_x : Int32, grid_y : Int32) -> String {
  @bridge.invoke(
    @bridge.value((v_grid_x : @bridge.V, v_grid_y : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceBuildings",
              ),
              "labelRows",
            ),
            @bridge.text(v_grid_y),
          ),
          @bridge.text(v_grid_x),
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(grid_x), @bridge.value(grid_y)],
  ).cast()
}

///|
fn wenyu_reference_building_kind_from_code(
  code : String,
) -> WenyuReferenceBuildingKind? {
  match code {
    "l" => Some(WenyuLowrise)
    "r" => Some(WenyuRow)
    "b" => Some(WenyuBlock)
    "t" => Some(WenyuTower)
    "q" => Some(WenyuCourtyard)
    "c" => Some(WenyuCampus)
    "v" => Some(WenyuCivic)
    "i" => Some(WenyuIndustrial)
    _ => None
  }
}

///|
fn WenyuReferenceBuildingKind::new_system_kind(
  self : WenyuReferenceBuildingKind,
) -> EnergyValleyStructureKind {
  match self {
    WenyuLowrise => StructureLowrise
    WenyuRow => StructureRow
    WenyuBlock => StructureBlock
    WenyuTower => StructureTower
    WenyuCourtyard => StructureCourtyard
    WenyuCampus => StructureCampus
    WenyuCivic => StructureCivic
    WenyuIndustrial => StructureIndustrial
  }
}

///|
fn EnergyValleyStructureKind::runtime_name(
  self : EnergyValleyStructureKind,
) -> String {
  match self {
    StructureLowrise => "lowrise"
    StructureRow => "row"
    StructureBlock => "block"
    StructureTower => "tower"
    StructureCourtyard => "courtyard"
    StructureCampus => "campus"
    StructureCivic => "civic"
    StructureIndustrial => "industrial"
  }
}

///|
fn EnergyValleyStructureKind::floor_profile(
  self : EnergyValleyStructureKind,
) -> (Int32, Int32) {
  match self {
    StructureLowrise => (1, 2)
    StructureRow => (2, 2)
    StructureBlock => (2, 3)
    StructureTower => (5, 5)
    StructureCourtyard => (2, 2)
    StructureCampus => (1, 2)
    StructureCivic => (2, 2)
    StructureIndustrial => (1, 2)
  }
}

///|
/// Treat the Wenyu building raster as archetype evidence for one gameplay
/// parcel. The source components were authored as per-cell materials, so a
/// weighted vote is more stable than promoting every source cell to a runtime
/// building.
fn wenyu_reference_structure_for_parcel(
  seed : Int32,
  grid_x : Int32,
  grid_y : Int32,
  width : Int32,
  depth : Int32,
  terrain_kind : String,
) -> (String, Int32)? {
  if terrain_kind != "urban-dense" &&
    terrain_kind != "urban" &&
    terrain_kind != "campus" {
    return None
  }
  let counts = [0, 0, 0, 0, 0, 0, 0, 0]
  for y in grid_y..<(grid_y + depth) {
    for x in grid_x..<(grid_x + width) {
      let index = match reference_building_code_at(x, y) {
        "l" => 0
        "r" => 1
        "b" => 2
        "t" => 3
        "q" => 4
        "c" => 5
        "v" => 6
        "i" => 7
        _ => -1
      }
      if index >= 0 {
        counts[index] = counts[index] + 1
      }
    }
  }
  let mut best_index = -1
  let mut best_count = 0
  for index in 0..<counts.length() {
    if counts[index] > best_count {
      best_index = index
      best_count = counts[index]
    }
  }
  if best_index < 0 {
    return None
  }
  let source_code = ["l", "r", "b", "t", "q", "c", "v", "i"][best_index]
  let source_kind = match wenyu_reference_building_kind_from_code(source_code) {
    Some(value) => value
    None => return None
  }
  let normalized_seed = normalized_energy_valley_seed(seed)
  if normalized_seed != default_energy_valley_seed &&
    energy_valley_variation(
      normalized_seed,
      grid_x,
      grid_y,
      521 + best_index,
      100,
    ) >=
    86 {
    return None
  }
  let target = source_kind.new_system_kind()
  let (base_floors, floor_variants) = target.floor_profile()
  Some(
    (
      target.runtime_name(),
      base_floors +
      energy_valley_variation(
        normalized_seed,
        grid_x,
        grid_y,
        541 + best_index,
        floor_variants,
      ),
    ),
  )
}
