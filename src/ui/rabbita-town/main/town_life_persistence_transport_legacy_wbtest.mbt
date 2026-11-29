// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn town_life_transport_delete_keys_after_durable_append(
  new_shard : TownLifeTransportEntry,
  captured : ArrayView[TownLifeTransportEntry],
  current : ArrayView[TownLifeTransportEntry],
) -> Array[String] {
  town_life_transport_exact_delete_keys(
    new_shard.key,
    town_life_transport_verified_shard_present(new_shard, current),
    captured,
    current,
  )
}

///|
fn town_life_transport_reclaimable_lease_keys(
  now_ms : Double,
  own_writer_id : String,
  active_writer_ids : ArrayView[String],
  leases : ArrayView[TownLifeTransportLease],
) -> Array[String] {
  let abandoned_after_ms = 7.0 * 24.0 * 60.0 * 60.0 * 1000.0
  let keys : Array[String] = []
  for lease in leases {
    if lease.writer_id != own_writer_id &&
      !active_writer_ids.contains(lease.writer_id) &&
      (lease.released || now_ms - lease.updated_at_ms >= abandoned_after_ms) &&
      !keys.contains(lease.key) {
      keys.push(lease.key)
    }
  }
  keys.sort_by((left, right) => left.compare(right))
  keys
}

///|
/// Pure mirror of the destructive half of browser compaction. No captured key
/// is removable before the new cumulative shard is verified, and a changed or
/// unobserved immutable shard never appears in the result.
fn town_life_transport_exact_delete_keys(
  new_shard_key : String,
  new_shard_verified : Bool,
  captured : ArrayView[TownLifeTransportEntry],
  current : ArrayView[TownLifeTransportEntry],
) -> Array[String] {
  if !new_shard_verified {
    return []
  }
  let keys : Array[String] = []
  for candidate in captured {
    if candidate.key == new_shard_key ||
      !candidate.key.has_prefix(town_life_v3_shard_prefix) {
      continue
    }
    if current.any(entry => {
        entry.key == candidate.key && entry.raw == candidate.raw
      }) &&
      !keys.contains(candidate.key) {
      keys.push(candidate.key)
    }
  }
  keys.sort_by((left, right) => left.compare(right))
  keys
}

///|
/// Pure mirror of the transport's phase boundary: asynchronous compaction is
/// eligible only after the exact immutable shard is already present. Keeping
/// this check separate makes the navigation/cancel safety invariant testable.
fn town_life_transport_verified_shard_present(
  shard : TownLifeTransportEntry,
  current : ArrayView[TownLifeTransportEntry],
) -> Bool {
  current.any(entry => entry.key == shard.key && entry.raw == shard.raw)
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_value")
#derive(Debug, Eq)
priv struct TownLifeTransportLease {
  /// Testable projection of the mutable coordination lease. Leases contain no
  /// domain state and may be removed only after their writer has no live shard.
  key : String
  writer_id : String
  released : Bool
  updated_at_ms : Double
}

///|
let town_life_v3_checkpoint_prefix = "moontown-town-life-v3-checkpoint:"
