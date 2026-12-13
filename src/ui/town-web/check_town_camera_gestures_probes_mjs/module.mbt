///|
/// scripts/check-town-camera-gestures-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.and_then(
      @bridge.method_if(
        @bridge.get(@bridge.global("window"), "__townLandmarkPainter"),
        "districtReady",
        [],
      ),
      () => {
        @bridge.get(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value("#energy-valley-canvas"),
            ]),
            "dataset",
          ),
          "townTool",
        )
      },
    )
  })
  let v_probe1 : @bridge.V = @bridge.value(() => {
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
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCamera",
    )
    return @bridge.list([
      @bridge.get(v_c, "x"),
      @bridge.get(v_c, "y"),
      @bridge.get(v_c, "z"),
    ])
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    let v_canvas : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("#energy-valley-canvas")],
    )
    let v_v : @bridge.V = @bridge.call(
      @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
      "forCanvas",
      [v_canvas],
    )
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_v, "h"),
                @bridge.get(v_canvas, "clientHeight"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_v, "shear"), @bridge.value(0)),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_v, "offset"), @bridge.value(0)),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(
                @bridge.number(
                  @bridge.call(v_v, "screenY", [
                    @bridge.value(32),
                    @bridge.value(16),
                  ]),
                ) -
                @bridge.number(
                  @bridge.call(v_v, "screenY", [
                    @bridge.value(0),
                    @bridge.value(0),
                  ]),
                ),
              ),
              @bridge.value(16),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.call(v_v, "localY", [@bridge.value(32), @bridge.value(16)]),
            @bridge.value(16),
          ),
        )
      },
    )
  })
  let v_probe4 : @bridge.V = @bridge.value((v_z : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.call(@bridge.global("Math"), "abs", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("window"),
                      "__moontownGoldenValleyCamera",
                    ),
                    "z",
                  ),
                ) /
                @bridge.number(v_z),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(4)) /
                @bridge.number(@bridge.value(3)),
              ),
            ),
          ),
        ]),
        @bridge.value(0.005),
        "<",
      ),
    )
  })
  let v_probe5 : @bridge.V = @bridge.value((v_z : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("window"), "__moontownGoldenValleyCamera"),
          "z",
        ),
        @bridge.value(@bridge.number(v_z) * @bridge.number(@bridge.value(0.7))),
        "<",
      ),
    )
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    @bridge.method_if(
      @bridge.get(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value(".town-landmark-inspector h2"),
        ]),
        "textContent",
      ),
      "includes",
      [@bridge.value("机器人")],
    )
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.call(
          @bridge.get(
            @bridge.construct(@bridge.global("URL"), [
              @bridge.get(@bridge.global("location"), "href"),
            ]),
            "searchParams",
          ),
          "get",
          [@bridge.value("district")],
        ),
        @bridge.value("vision"),
      ),
    )
  })
  let v_probe8 : @bridge.V = @bridge.value((v_z : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("window"), "__moontownGoldenValleyCamera"),
          "z",
        ),
        v_z,
        "<",
      ),
    )
  })
  let v_probe9 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.get(
          @bridge.call(
            @bridge.get(
              @bridge.call(@bridge.global("document"), "getElementById", [
                @bridge.value("energy-valley-canvas"),
              ]),
              "ownerDocument",
            ),
            "querySelector",
            [@bridge.value(".town-project-picker")],
          ),
          "hidden",
        ),
      ),
    )
  })
  let v_probe10 : @bridge.V = @bridge.value((v_state : @bridge.V) => {
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCamera",
    )
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_c, "x"),
            @bridge.get(v_state, @bridge.text(@bridge.value(0))),
          ),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_c, "y"),
              @bridge.get(v_state, @bridge.text(@bridge.value(1))),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_c, "z"),
            @bridge.get(v_state, @bridge.text(@bridge.value(2))),
          ),
        )
      },
    )
  })
  let v_probe11 : @bridge.V = @bridge.value((v_c : @bridge.V) => {
    @bridge.value(
      @bridge.equal(
        v_c,
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("energy-valley-canvas"),
        ]),
      ),
    )
  })
  let v_probe12 : @bridge.V = @bridge.value((v_z : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("window"), "__moontownGoldenValleyCamera"),
          "z",
        ),
        v_z,
        ">",
      ),
    )
  })
  let v_probe13 : @bridge.V = @bridge.value((v_u : @bridge.V) => {
    @bridge.value(
      @bridge.equal(
        @bridge.call(
          @bridge.get(
            @bridge.construct(@bridge.global("URL"), [
              @bridge.global("location"),
            ]),
            "searchParams",
          ),
          "get",
          [@bridge.value("landmarks")],
        ),
        v_u,
      ),
    )
  })
  let v_probe14 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.method_if(
          @bridge.call(@bridge.global("document"), "getElementById", [
            @bridge.value("street-overview"),
          ]),
          "getAttribute",
          [@bridge.value("aria-pressed")],
        ),
        @bridge.value("true"),
      ),
    )
  })
  let v_probe15 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.get(
          @bridge.get(@bridge.global("window"), "__moontownGoldenValleyCamera"),
          "streetTransition",
        ),
      ),
    )
  })
  let v_probe16 : @bridge.V = @bridge.value((v_u : @bridge.V) => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("select[aria-label=\"未来中心楼栋\"]"),
          ]),
          "value",
        ),
        v_u,
      ),
    )
  })
  let v_probe17 : @bridge.V = @bridge.value((v_v : @bridge.V) => {
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCamera",
    )
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_c, "x"),
            @bridge.get(v_v, @bridge.text(@bridge.value(0))),
          ),
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_c, "y"),
              @bridge.get(v_v, @bridge.text(@bridge.value(1))),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_c, "z"),
            @bridge.get(v_v, @bridge.text(@bridge.value(2))),
          ),
        )
      },
    )
  })
  let v_probe18 : @bridge.V = @bridge.value((v_z : @bridge.V) => {
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCamera",
    )
    return @bridge.and_then(
      @bridge.value(@bridge.compare(@bridge.get(v_c, "z"), v_z, "<")),
      () => @bridge.value(!@bridge.truth(@bridge.get(v_c, "streetTransition"))),
    )
  })
  let v_probe19 : @bridge.V = @bridge.value(() => {
    @bridge.put(
      @bridge.global("window"),
      "spatialHistoryDocument",
      @bridge.value(true),
    )
  })
  let v_probe20 : @bridge.V = @bridge.value(() => {
    @bridge.get(@bridge.global("window"), "spatialHistoryDocument")
  })
  let v_probe21 : @bridge.V = @bridge.value(() => {
    @bridge.method_if(
      @bridge.get(@bridge.global("window"), "__townLandmarkPainter"),
      "districtReady",
      [],
    )
  })
  let v_probe22 : @bridge.V = @bridge.value(() => {
    let v_b : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "querySelector",
      [@bridge.value("#street-cafe")],
    )
    let v_r : @bridge.V = @bridge.call(v_b, "getBoundingClientRect", [])
    return @bridge.and_then(
      @bridge.and_then(@bridge.get(v_r, "width"), () => {
        @bridge.call(v_b, "contains", [
          @bridge.call(@bridge.global("document"), "elementFromPoint", [
            @bridge.add(
              @bridge.get(v_r, "x"),
              @bridge.value(
                @bridge.number(@bridge.get(v_r, "width")) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.add(
              @bridge.get(v_r, "y"),
              @bridge.value(
                @bridge.number(@bridge.get(v_r, "height")) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
          ]),
        ])
      }),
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
  let v_probe23 : @bridge.V = @bridge.value(() => {
    @bridge.alternative(
      @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "documentElement"),
              "dataset",
            ),
            "streetVisit",
          ),
          @bridge.value("cafe"),
        ),
      ),
      () => {
        @bridge.method_if(
          @bridge.method_if(
            @bridge.get(
              @bridge.get(
                @bridge.get(@bridge.global("document"), "documentElement"),
                "dataset",
              ),
              "streetMemories",
            ),
            "split",
            [@bridge.value(",")],
          ),
          "includes",
          [@bridge.value("cafe")],
        )
      },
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
    ("probe11", v_probe11),
    ("probe12", v_probe12),
    ("probe13", v_probe13),
    ("probe14", v_probe14),
    ("probe15", v_probe15),
    ("probe16", v_probe16),
    ("probe17", v_probe17),
    ("probe18", v_probe18),
    ("probe19", v_probe19),
    ("probe20", v_probe20),
    ("probe21", v_probe21),
    ("probe22", v_probe22),
    ("probe23", v_probe23),
  ])
}
