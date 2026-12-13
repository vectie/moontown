///|
fn install_viewport_drag_pan() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownInstallViewportDragPan",
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(
          @bridge.global("globalThis"),
          "__moontownInstallViewportDragPan",
          [],
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}
