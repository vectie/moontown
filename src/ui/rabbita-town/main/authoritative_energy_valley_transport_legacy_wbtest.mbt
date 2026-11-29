// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
extern "js" fn authoritative_energy_valley_transport_digest() -> String =
  #| () => globalThis.__moontownEnergyValleyTransport?.payloadSha256 || ""
