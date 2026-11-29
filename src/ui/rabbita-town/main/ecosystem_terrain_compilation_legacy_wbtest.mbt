// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn ecosystem_contract_terrain_walkable_at(
  world : @energy_valley_contract.CompiledTownWorld,
  x : Int32,
  y : Int32,
) -> Bool? {
  ecosystem_contract_prepare_terrain_lookup(world)
  ecosystem_contract_terrain_walkable_lookup_cache[world.blueprint_digest].get(
    golden_valley_tile_key(x, y),
  )
}
