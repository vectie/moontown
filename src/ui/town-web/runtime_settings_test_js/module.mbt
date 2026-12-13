///|
/// src/ui/rabbita-town/runtime_settings.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "runtime refresh interval reads the loaded system settings snapshot",
    ),
    @bridge.value(() => {
      let v_previous : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSystemSettingsJson",
      )
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSystemSettingsJson",
        @bridge.call(@bridge.global("JSON"), "stringify", [
          @bridge.object([
            (
              "settings",
              @bridge.object([
                ("frontend_snapshot_refresh_interval_ms", @bridge.value(12000)),
              ]),
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "runtimeRefreshIntervalMs"), []),
        @bridge.value(12000),
      ])
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSystemSettingsJson",
        @bridge.call(@bridge.global("JSON"), "stringify", [
          @bridge.object([
            (
              "settings",
              @bridge.object([
                ("frontend_snapshot_refresh_interval_ms", @bridge.value(999)),
              ]),
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "runtimeRefreshIntervalMs"), []),
        @bridge.value(5000),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(@bridge.loose_equal(v_previous, @bridge.null_value)),
        ) {
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownSystemSettingsJson",
        )
        |> ignore
      } else {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSystemSettingsJson",
          v_previous,
        )
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
