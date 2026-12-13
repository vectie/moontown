///|
// Rabbita's async_test launches detached work. Serialize every harness that
// mutates global fetch/refresh so aggregate runs cannot borrow another test's
// stub or restore its globals early. Each harness keeps its original assertions
// and finally cleanup; this queue also releases after a rejected harness.
fn serial_watch_bridge_fixture(
  run : () -> @js.Promise[@js.Value],
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_run : @bridge.V) => {
      let v_key : @bridge.V = @bridge.value("__moontownWatchBridgeFixtureQueue")
      let v_previous : @bridge.V = @bridge.alternative(
        @bridge.get(@bridge.global("globalThis"), @bridge.text(v_key)),
        () => @bridge.call(@bridge.global("Promise"), "resolve", []),
      )
      let v_result : @bridge.V = @bridge.call(v_previous, "then", [v_run, v_run])
      let v_tail : @bridge.V = @bridge.call(v_result, "then", [
        @bridge.value(() => @bridge.missing),
        @bridge.value(() => @bridge.missing),
      ])
      @bridge.put(@bridge.global("globalThis"), @bridge.text(v_key), v_tail)
      |> ignore
      return @bridge.call(v_result, "finally", [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.global("globalThis"), @bridge.text(v_key)),
                  v_tail,
                ),
              ),
            ) {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_key))
            |> ignore
          }
          @bridge.missing
        }),
      ])
    }),
    [@bridge.value(run)],
  ).cast()
}
