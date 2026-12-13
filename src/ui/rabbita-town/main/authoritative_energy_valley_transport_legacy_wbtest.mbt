// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn authoritative_energy_valley_transport_digest() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyTransport",
          ),
          "payloadSha256",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}
