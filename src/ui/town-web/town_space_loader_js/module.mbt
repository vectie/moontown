///|
/// src/ui/landmark-studio/web/town-space-loader.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stylesheet : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scan : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_observer : Ref[@bridge.V] = Ref(@bridge.missing)
  v_scan.val = @bridge.value(() => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(v_pending.val, () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  @bridge.global("document"),
                  "querySelector",
                  [@bridge.value(".town-space-host")],
                ),
              ),
            )
          }),
        ) {
        return @bridge.missing
      }
      ({
        v_pending.val = @bridge.value(true)
        v_pending.val
      })
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(
                @bridge.global("document"),
                "querySelector",
                [@bridge.value("link[data-town-space]")],
              ),
            ),
          ),
        ) {
        let v_link : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("link")],
        )
        @bridge.put(v_link, "rel", @bridge.value("stylesheet")) |> ignore
        @bridge.put(v_link, "href", v_stylesheet.val) |> ignore
        @bridge.put(
          @bridge.get(v_link, "dataset"),
          "townSpace",
          @bridge.value(""),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.global("document"), "head"),
          "append",
          [v_link],
        )
        |> ignore
      }
      match
        @bridge.attempt_async(() => {
          let v_module : @bridge.V = @bridge.resolve(
            @bridge.invoke(@bridge.get(bindings, "load:./town-space.js"), []),
          )
          @bridge.checked_call(v_observer.val, "disconnect", []) |> ignore
          @bridge.checked_call(v_module, "installTownSpaces", [
            @bridge.value((v_event : @bridge.V) => {
              @bridge.method_if(
                @bridge.global("globalThis"),
                "__moonTownSpaceDeliver",
                [v_event],
              )
            }),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          ({
            v_pending.val = @bridge.value(false)
            v_pending.val
          })
          |> ignore
          @bridge.checked_call(@bridge.global("console"), "error", [
            @bridge.value("Town space unavailable"),
            v_error,
          ])
          |> ignore
          for
            item_767 in @bridge.entries(
              @bridge.checked_call(
                @bridge.global("document"),
                "querySelectorAll",
                [@bridge.value(".town-space-host")],
              ),
            ) {
            let v_host : @bridge.V = item_767
            if @bridge.truth(@bridge.get(v_host, "childElementCount")) {
              continue
            }
            let v_message : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("p")],
            )
            @bridge.put(
              v_message,
              "textContent",
              @bridge.value(
                "3D 暂不可用，右侧工作面板仍可使用。",
              ),
            )
            |> ignore
            let v_retry : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("button")],
            )
            @bridge.put(v_retry, "textContent", @bridge.value("重试"))
            |> ignore
            @bridge.put(
              v_retry,
              "onclick",
              @bridge.value(() => {
                @bridge.call(v_host, "replaceChildren", []) |> ignore
                @bridge.invoke(v_scan.val, []) |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.checked_call(v_host, "append", [v_message, v_retry])
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_pending.val = @bridge.value(false)
  v_stylesheet.val = @bridge.get(
    @bridge.construct(@bridge.global("URL"), [
      @bridge.value("./town-space.css"),
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ]),
    "href",
  )
  v_observer.val = @bridge.construct(@bridge.global("MutationObserver"), [
    v_scan.val,
  ])
  @bridge.call(v_observer.val, "observe", [
    @bridge.alternative(
      @bridge.call(@bridge.global("document"), "getElementById", [
        @bridge.value("app"),
      ]),
      () => @bridge.get(@bridge.global("document"), "body"),
    ),
    @bridge.object([
      ("childList", @bridge.value(true)),
      ("subtree", @bridge.value(true)),
    ]),
  ])
  |> ignore
  @bridge.invoke(v_scan.val, []) |> ignore
  @bridge.object([])
}
