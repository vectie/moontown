///|
/// scripts/check-viewer-navigation-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.get(
      @bridge.get(@bridge.global("document"), "documentElement"),
      "scrollWidth",
    )
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.get(@bridge.global("history"), "length")
  })
  @bridge.object([("probe0", v_probe0), ("probe1", v_probe1)])
}
