///|
/// This table is the ABI of the compiled equipment_rendering_js module.
fn adapter(tag : String) -> String? {
  match tag {
    "10batch__key" => Some("batch_key")
    "13dispatch__add" => Some("dispatch_add")
    "19dispatch__angle__to" => Some("dispatch_angle_to")
    "16dispatch__attach" => Some("dispatch_attach")
    "16dispatch__equals" => Some("dispatch_equals")
    "36dispatch__get__objects__by__property" =>
      Some("dispatch_get_objects_by_property")
    "24dispatch__get__point__at" => Some("dispatch_get_point_at")
    "20dispatch__get__style" => Some("dispatch_get_style")
    "26dispatch__get__tangent__at" => Some("dispatch_get_tangent_at")
    "32dispatch__get__world__quaternion" =>
      Some("dispatch_get_world_quaternion")
    "16dispatch__length" => Some("dispatch_length")
    "19dispatch__normalize" => Some("dispatch_normalize")
    "16dispatch__set__z" => Some("dispatch_set_z")
    "15dispatch__slerp" => Some("dispatch_slerp")
    "7extrude" => Some("extrude")
    "5lathe" => Some("lathe")
    "10octahedron" => Some("octahedron")
    "5plane" => Some("plane")
    "6sphere" => Some("sphere")
    "4tube" => Some("tube")
    _ => None
  }
}
