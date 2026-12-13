///|
/// Common scene primitives for the campus, workshops and inspection views.
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.object([
    ("batch_key", @bridge.value(@equipment_shapes.batch_key)),
    ("dispatch_add", @bridge.value(@equipment_shapes.dispatch_add)),
    ("dispatch_angle_to", @bridge.value(@equipment_shapes.dispatch_angle_to)),
    ("dispatch_attach", @bridge.value(@equipment_shapes.dispatch_attach)),
    ("dispatch_equals", @bridge.value(@equipment_shapes.dispatch_equals)),
    (
      "dispatch_get_objects_by_property",
      @bridge.value(@equipment_shapes.dispatch_get_objects_by_property),
    ),
    (
      "dispatch_get_point_at",
      @bridge.value(@equipment_shapes.dispatch_get_point_at),
    ),
    ("dispatch_get_style", @bridge.value(@equipment_shapes.dispatch_get_style)),
    (
      "dispatch_get_tangent_at",
      @bridge.value(@equipment_shapes.dispatch_get_tangent_at),
    ),
    (
      "dispatch_get_world_quaternion",
      @bridge.value(@equipment_shapes.dispatch_get_world_quaternion),
    ),
    ("dispatch_length", @bridge.value(@equipment_shapes.dispatch_length)),
    ("dispatch_normalize", @bridge.value(@equipment_shapes.dispatch_normalize)),
    ("dispatch_set_z", @bridge.value(@equipment_shapes.dispatch_set_z)),
    ("dispatch_slerp", @bridge.value(@equipment_shapes.dispatch_slerp)),
    ("extrude", @bridge.value(@equipment_shapes.extrude)),
    ("lathe", @bridge.value(@equipment_shapes.lathe)),
    ("octahedron", @bridge.value(@equipment_shapes.octahedron)),
    ("plane", @bridge.value(@equipment_shapes.plane)),
    ("sphere", @bridge.value(@equipment_shapes.sphere)),
    ("tube", @bridge.value(@equipment_shapes.tube)),
  ])
}
