// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn canonical_energy_valley_module_href(module_id : String) -> String {
  canonical_energy_valley_href() + "&module=\{module_id}"
}
