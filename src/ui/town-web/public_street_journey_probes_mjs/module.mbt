///|
/// src/ui/rabbita-town/scripts/public-street-journey-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value((v_topic : @bridge.V) => {
    @bridge.method_if(
      @bridge.get(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value("#street-shop-topic"),
        ]),
        "textContent",
      ),
      "includes",
      [v_topic],
    )
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value(".entry img"),
          ]),
          "naturalWidth",
        ),
        @bridge.value(0),
        ">",
      ),
    )
  })
  @bridge.object([("probe0", v_probe0), ("probe1", v_probe1)])
}
