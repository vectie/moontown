///|
/// scripts/check-town-scene-frames-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("Object"), "defineProperty", [
      @bridge.global("navigator"),
      @bridge.value("deviceMemory"),
      @bridge.object([("get", @bridge.value(() => @bridge.value(4)))]),
    ])
  })
  let v_probe1 : @bridge.V = @bridge.value((v_el : @bridge.V) => {
    @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V) => {
        let v_writes : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_maximum : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_last : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_changes : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_frames : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_observer : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_tick : Ref[@bridge.V] = Ref(@bridge.missing)
        v_tick.val = @bridge.value(() => {
          ({
            v_maximum.val = @bridge.call(@bridge.global("Math"), "max", [
              v_maximum.val,
              v_writes.val,
            ])
            v_maximum.val
          })
          |> ignore
          ({
            v_writes.val = @bridge.value(0)
            v_writes.val
          })
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  v_last.val,
                  @bridge.get(@bridge.get(v_el, "dataset"), "camera"),
                ),
              ),
            ) {
            ({
              let prior = v_changes.val
              ({
                v_changes.val = @bridge.add(v_changes.val, @bridge.value(1))
                v_changes.val
              })
              |> ignore
              prior
            })
            |> ignore
          }
          ({
            v_last.val = @bridge.get(@bridge.get(v_el, "dataset"), "camera")
            v_last.val
          })
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  {
                    v_frames.val = @bridge.add(v_frames.val, @bridge.value(1))
                    v_frames.val
                  },
                  @bridge.value(32),
                  "<",
                ),
              ),
            ) {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_tick.val])
            |> ignore
            return @bridge.missing
          }
          @bridge.call(v_observer.val, "disconnect", []) |> ignore
          @bridge.invoke(v_resolve, [
            @bridge.object([
              ("maximum", v_maximum.val),
              ("changes", v_changes.val),
            ]),
          ])
          |> ignore
          @bridge.missing
        })
        v_writes.val = @bridge.value(0)
        v_maximum.val = @bridge.value(0)
        v_last.val = @bridge.get(@bridge.get(v_el, "dataset"), "camera")
        v_changes.val = @bridge.value(0)
        v_frames.val = @bridge.value(0)
        v_observer.val = @bridge.construct(@bridge.global("MutationObserver"), [
          @bridge.value((v_records : @bridge.V) => {
            ({
              v_writes.val = @bridge.add(
                v_writes.val,
                @bridge.get(v_records, "length"),
              )
              v_writes.val
            })
            |> ignore
            @bridge.missing
          }),
        ])
        @bridge.call(v_observer.val, "observe", [
          v_el,
          @bridge.object([
            ("attributes", @bridge.value(true)),
            ("attributeFilter", @bridge.list([@bridge.value("data-camera")])),
          ]),
        ])
        |> ignore
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_tick.val])
        |> ignore
        @bridge.missing
      }),
    ])
  })
  @bridge.object([("probe0", v_probe0), ("probe1", v_probe1)])
}
