///|
/// src/ui/town-web/pages/tour-errors.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.global("addEventListener"), [
    @bridge.value("error"),
    @bridge.value((v_e : @bridge.V) => {
      let v_el : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "getElementById",
        [@bridge.value("loaderr")],
      )
      @bridge.put(@bridge.get(v_el, "style"), "display", @bridge.value("block"))
      |> ignore
      @bridge.put(
        v_el,
        "textContent",
        @bridge.add(
          @bridge.add(
            @bridge.value("加载出错: "),
            @bridge.alternative(@bridge.get(v_e, "message"), () => {
              @bridge.get(v_e, "type")
            }),
          ),
          if @bridge.truth(@bridge.get(v_e, "lineno")) {
            @bridge.add(
              @bridge.add(
                @bridge.add(@bridge.value(" @"), @bridge.get(v_e, "lineno")),
                @bridge.value(":"),
              ),
              @bridge.get(v_e, "colno"),
            )
          } else {
            @bridge.value("")
          },
        ),
      )
      |> ignore
      match @bridge.attempt(() => None) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
