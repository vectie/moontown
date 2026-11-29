// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn wenyu_reference_structure_for_cell(
  seed : Int32,
  terrain_kind : String,
  cell : WenyuReferenceBuildingCell,
) -> (String, Int32)? {
  if terrain_kind != "urban-dense" &&
    terrain_kind != "urban" &&
    terrain_kind != "campus" {
    return None
  }
  let normalized_seed = normalized_energy_valley_seed(seed)
  if normalized_seed != default_energy_valley_seed &&
    energy_valley_variation(
      normalized_seed,
      cell.anchor_x,
      cell.anchor_y,
      463 + energy_valley_mod(cell.component_index, 17),
      100,
    ) >=
    86 {
    return None
  }
  let target = cell.source_kind.new_system_kind()
  let (base_floors, floor_variants) = target.floor_profile()
  let floors = base_floors +
    energy_valley_variation(
      normalized_seed,
      cell.anchor_x,
      cell.anchor_y,
      467 + energy_valley_mod(cell.component_index, 19),
      floor_variants,
    )
  Some((target.runtime_name(), floors))
}

///|
priv struct WenyuReferenceBuildingCell {
  source_kind : WenyuReferenceBuildingKind
  component_index : Int32
  anchor_x : Int32
  anchor_y : Int32
}
