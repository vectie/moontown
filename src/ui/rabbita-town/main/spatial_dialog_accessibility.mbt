///|
/// Spatial pages must not depend on the outdoor canvas's keyboard lifecycle.
fn schedule_spatial_dialog_accessibility() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_doc : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "document",
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_doc)), () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(
                    @bridge.kind(@bridge.global("requestAnimationFrame")),
                  ),
                  @bridge.value("function"),
                ),
              )
            }),
          ) {
          return @bridge.missing
        }
        let v_state : @bridge.V = @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpatialDialog",
          @bridge.alternative(
            @bridge.get(@bridge.global("globalThis"), "__moontownSpatialDialog"),
            () => {
              @bridge.object([
                ("dialog", @bridge.null_value),
                ("opener", @bridge.null_value),
                ("installed", @bridge.value(false)),
                ("raf", @bridge.value(0)),
              ])
            },
          ),
        )
        let v_selector : @bridge.V = @bridge.value(
          ".building-interior-layer [role=\"dialog\"][aria-modal=\"true\"],.secret-compute-room [role=\"dialog\"][aria-modal=\"true\"]",
        )
        let v_controls : @bridge.V = @bridge.value((v_dialog : @bridge.V) => {
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_dialog, "querySelectorAll", [
                    @bridge.value(
                      "button:not([disabled]),a[href],input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex=\"0\"]",
                    ),
                  ]),
                ]),
              ]),
            ),
            "filter",
            [
              @bridge.value((v_el : @bridge.V) => {
                @bridge.get(@bridge.call(v_el, "getClientRects", []), "length")
              }),
            ],
          )
        })
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_state, "installed"))),
          ) {
          @bridge.put(v_state, "installed", @bridge.value(true)) |> ignore
          @bridge.call(v_doc, "addEventListener", [
            @bridge.value("keydown"),
            @bridge.value((v_event : @bridge.V) => {
              let v_dialog : @bridge.V = @bridge.call(v_doc, "querySelector", [
                v_selector,
              ])
              if @bridge.truth(@bridge.value(!@bridge.truth(v_dialog))) {
                return @bridge.missing
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("Escape"),
                    ),
                  ),
                ) {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                @bridge.call(v_event, "stopImmediatePropagation", []) |> ignore
                @bridge.method_if(
                  @bridge.call(v_dialog, "querySelector", [
                    @bridge.value("[aria-label=\"关闭真实工作请求\"]"),
                  ]),
                  "click",
                  [],
                )
                |> ignore
              } else if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("Tab"),
                    ),
                  ),
                ) {
                let v_items : @bridge.V = @bridge.invoke(v_controls, [v_dialog])
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_items, "length")),
                    ),
                  ) {
                  return @bridge.missing
                }
                let v_first : @bridge.V = @bridge.get(
                  v_items,
                  @bridge.text(@bridge.value(0)),
                )
                let v_last : @bridge.V = @bridge.get(
                  v_items,
                  @bridge.text(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_items, "length")) -
                      @bridge.number(@bridge.value(1)),
                    ),
                  ),
                )
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_dialog, "contains", [
                              @bridge.get(v_doc, "activeElement"),
                            ]),
                          ),
                        ),
                        () => {
                          @bridge.and_then(@bridge.get(v_event, "shiftKey"), () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_doc, "activeElement"),
                                v_first,
                              ),
                            )
                          })
                        },
                      ),
                      () => {
                        @bridge.and_then(
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_event, "shiftKey")),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_doc, "activeElement"),
                                v_last,
                              ),
                            )
                          },
                        )
                      },
                    ),
                  ) {
                  @bridge.call(v_event, "preventDefault", []) |> ignore
                  @bridge.call(
                    if @bridge.truth(@bridge.get(v_event, "shiftKey")) {
                      v_last
                    } else {
                      v_first
                    },
                    "focus",
                    [],
                  )
                  |> ignore
                }
                @bridge.call(v_event, "stopImmediatePropagation", []) |> ignore
              }
              @bridge.missing
            }),
            @bridge.value(true),
          ])
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_state, "raf")) {
          return @bridge.missing
        }
        @bridge.put(
          v_state,
          "raf",
          @bridge.invoke(@bridge.global("requestAnimationFrame"), [
            @bridge.value(() => {
              @bridge.put(v_state, "raf", @bridge.value(0)) |> ignore
              let v_dialog : @bridge.V = @bridge.call(v_doc, "querySelector", [
                v_selector,
              ])
              if @bridge.truth(
                  @bridge.and_then(v_dialog, () => {
                    @bridge.value(
                      !@bridge.equal(v_dialog, @bridge.get(v_state, "dialog")),
                    )
                  }),
                ) {
                @bridge.put(
                  v_state,
                  "opener",
                  @bridge.get(v_doc, "activeElement"),
                )
                |> ignore
                @bridge.put(v_state, "dialog", v_dialog) |> ignore
                @bridge.method_if(
                  @bridge.get(
                    @bridge.invoke(v_controls, [v_dialog]),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "focus",
                  [],
                )
                |> ignore
              } else if @bridge.truth(
                  @bridge.and_then(@bridge.value(!@bridge.truth(v_dialog)), () => {
                    @bridge.get(v_state, "dialog")
                  }),
                ) {
                @bridge.put(v_state, "dialog", @bridge.null_value) |> ignore
                if @bridge.truth(
                    @bridge.get(@bridge.get(v_state, "opener"), "isConnected"),
                  ) {
                  @bridge.call(@bridge.get(v_state, "opener"), "focus", [])
                  |> ignore
                }
                @bridge.put(v_state, "opener", @bridge.null_value) |> ignore
              }
              @bridge.missing
            }),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}
