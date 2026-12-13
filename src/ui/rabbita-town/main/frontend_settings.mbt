///| Read a setting from the public system-settings snapshot loaded before the

///| Rabbita application starts. Tests and static builds retain the explicit

///|
/// fallback when no runtime snapshot exists.
fn frontend_setting_int(key : String, fallback : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_key : @bridge.V, v_fallback : @bridge.V) => {
      match
        @bridge.attempt(() => {
          let v_parsed : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [
              @bridge.alternative(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownSystemSettingsJson",
                ),
                () => @bridge.value("{}"),
              ),
            ],
          )
          let v_value : @bridge.V = @bridge.get(
            @bridge.get(v_parsed, "settings"),
            @bridge.text(v_key),
          )
          return Some(
            if @bridge.truth(
                @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                  v_value,
                ]),
              ) {
              v_value
            } else {
              v_fallback
            },
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return v_fallback
      }
      @bridge.missing
    }),
    [@bridge.value(key), @bridge.value(fallback)],
  ).cast()
}
