///|
/// MoonRend uses object identity for geometry and material resources.
/// Keep separate mesh families separate even when neither object has a
/// public numeric identifier. Dropping a scene releases its table entries.
let resources : @bridge.V = @bridge.construct(@bridge.global("WeakMap"), [])

///|
let next_resource : Ref[Int32] = Ref(0)

///|
fn identity(resource : @bridge.V) -> String {
  let previous = @bridge.call(resources, "get", [resource])
  if @bridge.present(previous) {
    return @bridge.text(previous)
  }
  let id = next_resource.val.to_string()
  next_resource.val += 1
  @bridge.call(resources, "set", [resource, @bridge.value(id)]) |> ignore
  id
}

///|
pub fn batch_key(mesh : @bridge.V) -> @bridge.V {
  @bridge.value(
    identity(@bridge.get(mesh, "geometry")) +
    ":" +
    identity(@bridge.get(mesh, "material")),
  )
}
