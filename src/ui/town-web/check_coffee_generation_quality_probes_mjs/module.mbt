///|
/// scripts/check-coffee-generation-quality-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.and_then(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("#generate"),
      ]),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("#generate"),
              ]),
              "disabled",
            ),
          ),
        )
      },
    )
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "scrollWidth",
        ),
        @bridge.global("innerWidth"),
        "<=",
      ),
    )
  })
  let v_probe2 : @bridge.V = @bridge.value((v_id : @bridge.V) => {
    @bridge.and_then(
      @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.get(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("#result-image"),
              ]),
              "dataset",
            ),
            "job",
          ),
          v_id,
        ),
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.get(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("#result-image"),
              ]),
              "naturalWidth",
            ),
            @bridge.value(0),
            ">",
          ),
        )
      },
    )
  })
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
  ])
}
