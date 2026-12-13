///|
/// Preserve the viewer's plain JS records at the publication boundary.
fn publish(data : Json) -> @js.Value {
  @js.Value::from_json(data) catch {
    error => abort(error.to_string())
  }
}

///|
fn main {
  let host = @js.globalThis
  host.set_with_string("wenyuLandmarkStudies", publish(@models.studies()))
  host.set_with_string("moonTownCenterBlock", (n : Int32) => {
    publish(@models.future_center_map_parts(n))
  })
  host.set_with_string("wenyuInteriorStudy", publish(@models.interior_study()))
  host.set_with_string("moonTownInteriorStudy", (input : @js.Value) => {
    let data = input.to_json_string() catch {
      error => abort(error.to_string())
    }
    publish(@models.town_interior_study(data))
  })
  host.set_with_string("moonDataCenter", publish(@models.data_center_study()))
  host.set_with_string("moonDataCenterReport", (load : Int32) => {
    publish(@models.data_center_report(load))
  })
  host.set_with_string("moonDataCenterObservation", (data : String) => {
    publish(@models.data_center_observation(data))
  })
}
