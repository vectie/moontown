// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn ecosystem_civic_place_profiles() -> Array[EcosystemPlaceProfile] {
  exact_energy_valley_module_templates().map(ecosystem_place_profile_for_module)
}

///|
fn ecosystem_record_attention(
  history : Array[EcosystemAttentionReceipt],
  signal : EcosystemAttentionSignal,
  now_tick : Int32,
  capacity : Int32,
) -> Array[EcosystemAttentionReceipt] {
  let next = history.copy()
  let mut found = false
  for index, receipt in next {
    if receipt.cooldown_key == signal.cooldown_key {
      next[index] = {
        cooldown_key: receipt.cooldown_key,
        last_shown_tick: now_tick,
        show_count: receipt.show_count + 1,
      }
      found = true
    }
  }
  if !found {
    next.push({
      cooldown_key: signal.cooldown_key,
      last_shown_tick: now_tick,
      show_count: 1,
    })
  }
  let safe_capacity = capacity.max(1)
  next.sort_by((left, right) => {
    if left.last_shown_tick != right.last_shown_tick {
      right.last_shown_tick - left.last_shown_tick
    } else {
      left.cooldown_key.compare(right.cooldown_key)
    }
  })
  if next.length() <= safe_capacity {
    next
  } else {
    next[:safe_capacity].to_owned()
  }
}

///|
fn ecosystem_attention_label(
  signal : EcosystemAttentionSignal,
  level : EcosystemDisclosureLevel,
) -> String {
  let disclosure = ecosystem_attention_disclosure(signal)
  match level {
    Glance => disclosure.glance
    Nearby => disclosure.nearby
    Inspect => disclosure.inspect
  }
}
