///|
/// scripts/export-fab-moonmold-probes.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      let group_45 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./fab-moonmold.js"), []),
      )
      let v_fab_reference_files : @bridge.V = @bridge.get(
        group_45, "fabReferenceFiles",
      )
      return @bridge.checked_call(
        @bridge.checked_invoke(v_fab_reference_files, []),
        "map",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_138 : @bridge.V = arg_0
            let v_glb : @bridge.V = @bridge.get(group_138, "glb")
            let v_metadata : @bridge.V = @bridge.omit(group_138, ["glb"])
            let object_159 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_159, v_metadata,
            ])
            |> ignore
            @bridge.put(
              object_159,
              "geometry",
              @bridge.call(@bridge.global("Array"), "from", [v_glb]),
            )
            |> ignore
            object_159
          }),
        ],
      )
    })
  })
  @bridge.object([("probe0", v_probe0)])
}
