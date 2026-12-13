///|
/// scripts/check-town-wheel-presentation-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("Object"), "defineProperty", [
      @bridge.global("navigator"),
      @bridge.value("deviceMemory"),
      @bridge.object([("get", @bridge.value(() => @bridge.value(4)))]),
    ])
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.method_if(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(".town-landmark-inspector h2"),
            ]),
            "textContent",
          ),
          "includes",
          [@bridge.value("国贤")],
        ),
        () => {
          @bridge.get(
            @bridge.get(
              @bridge.global("window"),
              "__moontownGoldenValleyCanvasLifecycle",
            ),
            "wheelPlate",
          )
        },
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.get(
                @bridge.global("window"),
                "__moontownGoldenValleyCamera",
              ),
              "streetTransition",
            ),
          ),
        )
      },
    )
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
    let v_c : @bridge.V = @bridge.global("__moontownGoldenValleyCamera")
    return @bridge.list([
      @bridge.get(v_c, "x"),
      @bridge.get(v_c, "y"),
      @bridge.get(v_c, "z"),
    ])
  })
  let v_probe3 : @bridge.V = @bridge.value((v_point : @bridge.V) => {
    @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_resolve : @bridge.V) => {
        let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_l : @bridge.V = @bridge.global(
          "__moontownGoldenValleyCanvasLifecycle",
        )
        let v_c : @bridge.V = @bridge.global("__moontownGoldenValleyCamera")
        let v_el : @bridge.V = @bridge.get(v_l, "canvas")
        let v_r : @bridge.V = @bridge.call(v_el, "getBoundingClientRect", [])
        let v_dx : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_point, "x")) -
              @bridge.number(@bridge.get(v_r, "left")),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_r, "width")) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        let v_dy : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_point, "y")) -
              @bridge.number(@bridge.get(v_r, "top")),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_r, "height")) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        let v_anchor : @bridge.V = @bridge.list([
          @bridge.add(
            @bridge.get(v_c, "x"),
            @bridge.value(
              @bridge.number(v_dx) / @bridge.number(@bridge.get(v_c, "z")),
            ),
          ),
          @bridge.add(
            @bridge.get(v_c, "y"),
            @bridge.value(
              @bridge.number(v_dy) / @bridge.number(@bridge.get(v_c, "z")),
            ),
          ),
        ])
        let v_out : @bridge.V = @bridge.list([])
        @bridge.call(v_el, "dispatchEvent", [
          @bridge.construct(@bridge.global("WheelEvent"), [
            @bridge.value("wheel"),
            @bridge.object([
              ("deltaY", @bridge.value(140)),
              ("clientX", @bridge.get(v_point, "x")),
              ("clientY", @bridge.get(v_point, "y")),
              ("bubbles", @bridge.value(true)),
              ("cancelable", @bridge.value(true)),
            ]),
          ]),
        ])
        |> ignore
        v_frame.val = @bridge.value(() => {
          let v_s : @bridge.V = @bridge.get(v_l, "wheelMotion")
          if @bridge.truth(
              @bridge.and_then(v_s, () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_out, "length"),
                    @bridge.value(9),
                    "<",
                  ),
                )
              }),
            ) {
            let v_n : @bridge.V = @bridge.get(v_s, "last")
            let v_box : @bridge.V = @bridge.call(
              @bridge.get(v_s, "img"),
              "getBoundingClientRect",
              [],
            )
            @bridge.call(v_out, "push", [
              @bridge.object([
                (
                  "err",
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_n, "x"),
                          @bridge.value(
                            @bridge.number(v_dx) /
                            @bridge.number(@bridge.get(v_n, "z")),
                          ),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.get(v_anchor, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_n, "y"),
                          @bridge.value(
                            @bridge.number(v_dy) /
                            @bridge.number(@bridge.get(v_n, "z")),
                          ),
                        ),
                      ) -
                      @bridge.number(
                        @bridge.get(v_anchor, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ]),
                ),
                (
                  "left",
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_box, "left")) -
                      @bridge.number(
                        @bridge.add(
                          @bridge.add(
                            @bridge.get(v_r, "left"),
                            @bridge.value(
                              @bridge.number(@bridge.get(v_r, "width")) /
                              @bridge.number(@bridge.value(2)),
                            ),
                          ),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    @bridge.get(v_s, "near"),
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                ) -
                                @bridge.number(@bridge.get(v_n, "x")),
                              ),
                            ) *
                            @bridge.number(@bridge.get(v_n, "z")),
                          ),
                        ),
                      ),
                    ),
                  ]),
                ),
                (
                  "width",
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_box, "width")) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(v_s, "near"),
                              @bridge.text(@bridge.value(2)),
                            ),
                          ) *
                          @bridge.number(@bridge.get(v_n, "z")),
                        ),
                      ),
                    ),
                  ]),
                ),
                (
                  "visible",
                  if @bridge.truth(
                      @bridge.get(@bridge.get(v_s, "pane"), "checkVisibility"),
                    ) {
                    @bridge.call(@bridge.get(v_s, "pane"), "checkVisibility", [])
                  } else {
                    @bridge.get(@bridge.get(v_s, "pane"), "isConnected")
                  },
                ),
                ("z", @bridge.get(v_n, "z")),
                (
                  "hit",
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(
                        @bridge.global("document"),
                        "elementFromPoint",
                        [@bridge.get(v_point, "x"), @bridge.get(v_point, "y")],
                      ),
                      v_el,
                    ),
                  ),
                ),
              ]),
            ])
            |> ignore
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [
              v_frame.val,
            ])
            |> ignore
          } else {
            @bridge.invoke(v_resolve, [v_out]) |> ignore
          }
          @bridge.missing
        })
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [
              v_frame.val,
            ])
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.get(
          @bridge.global("__moontownGoldenValleyCanvasLifecycle"),
          "wheelMotion",
        ),
      ),
    )
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    @bridge.and_then(
      @bridge.get(
        @bridge.get(
          @bridge.global("window"),
          "__moontownGoldenValleyCanvasLifecycle",
        ),
        "wheelPlate",
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.global("document"), "documentElement"),
                "dataset",
              ),
              "frontierVersion",
            ),
            @bridge.value("exterior-city-v3"),
          ),
        )
      },
    )
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.get(
                @bridge.global("window"),
                "__moontownGoldenValleyCanvasLifecycle",
              ),
              "wheelMotion",
            ),
          ),
        ),
      ),
    )
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.call(@bridge.global("performance"), "getEntriesByType", [
        @bridge.value("resource"),
      ]),
      "some",
      [
        @bridge.value((v_r : @bridge.V) => {
          @bridge.call(@bridge.get(v_r, "name"), "includes", [
            @bridge.value("/frontier-wheel-overview.webp"),
          ])
        }),
      ],
    )
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.call(
          @bridge.call(@bridge.global("performance"), "getEntriesByType", [
            @bridge.value("resource"),
          ]),
          "some",
          [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.call(@bridge.get(v_r, "name"), "endsWith", [
                @bridge.value("/wheel-overview.webp"),
              ])
            }),
          ],
        ),
      ),
    )
  })
  let v_probe9 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "documentElement"),
            "dataset",
          ),
          "wenyuGentleGroundTrial",
        ),
        @bridge.value("ready"),
      ),
    )
  })
  let v_probe10 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.get(
          @bridge.global("__moontownGoldenValleyCanvasLifecycle"),
          "wheelMotion",
        ),
      ),
    )
  })
  @bridge.object([
    ("probe0", v_probe0),
    ("probe1", v_probe1),
    ("probe2", v_probe2),
    ("probe3", v_probe3),
    ("probe4", v_probe4),
    ("probe5", v_probe5),
    ("probe6", v_probe6),
    ("probe7", v_probe7),
    ("probe8", v_probe8),
    ("probe9", v_probe9),
    ("probe10", v_probe10),
  ])
}
