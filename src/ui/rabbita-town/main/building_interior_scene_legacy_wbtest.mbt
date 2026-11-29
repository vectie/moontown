// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn indoor_scene_kind_asset_index(
  kind : @energy_valley_contract.InteractionKind,
) -> Int32 {
  match kind {
    @energy_valley_contract.Workstation | @energy_valley_contract.Custom(_) => 0
    @energy_valley_contract.MeetingPoint => 1
    @energy_valley_contract.ExchangeDesk => 2
    @energy_valley_contract.ServicePoint => 3
    @energy_valley_contract.Exhibit => 4
    @energy_valley_contract.Bench => 5
    @energy_valley_contract.Stage => 6
    @energy_valley_contract.TransitGate => 7
  }
}

///|
/// Cell contact points differ because the atlas keeps generous equal padding.
/// These ratios align each real prop's lowest connected pixel with its floor
/// anchor instead of pretending every cell has the same baseline.
fn indoor_scene_kind_asset_baseline(
  kind : @energy_valley_contract.InteractionKind,
) -> Double {
  match kind {
    @energy_valley_contract.Workstation | @energy_valley_contract.Custom(_) =>
      0.91
    @energy_valley_contract.MeetingPoint => 0.90
    @energy_valley_contract.ExchangeDesk => 0.92
    @energy_valley_contract.ServicePoint => 0.87
    @energy_valley_contract.Exhibit => 0.74
    @energy_valley_contract.Bench => 0.72
    @energy_valley_contract.Stage => 0.77
    @energy_valley_contract.TransitGate => 0.76
  }
}
