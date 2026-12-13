///|
/// src/ui/rabbita-town/scripts/everyday-street-journey-probes.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_probe0 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.equal(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "documentElement"),
            "dataset",
          ),
          "landmarkModels",
        ),
        @bridge.value("ready"),
      ),
    )
  })
  let v_probe1 : @bridge.V = @bridge.value((v_compact : @bridge.V) => {
    let v_observer : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(v_compact) {
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        @bridge.global("navigator"),
        @bridge.value("deviceMemory"),
        @bridge.object([
          ("value", @bridge.value(4)),
          ("configurable", @bridge.value(true)),
        ]),
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.global("window"),
      "probe",
      @bridge.object([
        ("street", @bridge.value(0)),
        ("campus", @bridge.value(0)),
        ("cutaway", @bridge.value(0)),
      ]),
    )
    |> ignore
    let v_p : @bridge.V = @bridge.get(@bridge.global("window"), "probe")
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.global("window"), @bridge.global("parent")),
        ),
      ) {
      @bridge.call(@bridge.global("document"), "addEventListener", [
        @bridge.value("load"),
        @bridge.value((v_e : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(!@bridge.truth(@bridge.get(v_p, "street"))),
                () => {
                  @bridge.method_if(@bridge.get(v_e, "target"), "matches", [
                    @bridge.value(".street-art-preview img"),
                  ])
                },
              ),
            ) {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [
              @bridge.value(() => {
                @bridge.put(
                  v_p,
                  "street",
                  @bridge.call(@bridge.global("Math"), "round", [
                    @bridge.call(@bridge.global("performance"), "now", []),
                  ]),
                )
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.global("document"), "addEventListener", [
        @bridge.value("click"),
        @bridge.value((v_e : @bridge.V) => {
          if @bridge.truth(
              @bridge.call(@bridge.get(v_e, "target"), "closest", [
                @bridge.value("#nh-view-equipment"),
              ]),
            ) {
            @bridge.put(
              v_p,
              "click",
              @bridge.add(
                @bridge.get(@bridge.global("performance"), "timeOrigin"),
                @bridge.call(@bridge.global("performance"), "now", []),
              ),
            )
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.value(true),
      ])
      |> ignore
      return @bridge.missing
    }
    v_observer.val = @bridge.construct(@bridge.global("MutationObserver"), [
      @bridge.value((v_records : @bridge.V) => {
        for item_747 in @bridge.entries(v_records) {
          let group_757 : @bridge.V = item_747
          let v_target : @bridge.V = @bridge.get(group_757, "target")
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_target, "id"),
                  @bridge.value("equipment-stage"),
                ),
              ),
            ) {
            continue
          }
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_target, "dataset"), "view"),
                  @bridge.value("overview"),
                ),
              ),
            ) {
            ({
              let prior = @bridge.get(v_p, "campus")
              @bridge.put(
                v_p,
                "campus",
                @bridge.add(@bridge.get(v_p, "campus"), @bridge.value(1)),
              )
              |> ignore
              prior
            })
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(!@bridge.truth(@bridge.get(v_p, "cutaway"))),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_target, "dataset"), "view"),
                      @bridge.value("cutaway"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.put(
              v_p,
              "cutaway",
              @bridge.call(@bridge.global("Math"), "round", [
                @bridge.call(@bridge.global("performance"), "now", []),
              ]),
            )
            |> ignore
            @bridge.put(
              v_p,
              "firstFrame",
              @bridge.call(@bridge.global("Math"), "round", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.get(@bridge.global("performance"), "timeOrigin"),
                      @bridge.call(@bridge.global("performance"), "now", []),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(@bridge.global("parent"), "probe"),
                      "click",
                    ),
                  ),
                ),
              ]),
            )
            |> ignore
            @bridge.call(v_observer.val, "disconnect", []) |> ignore
          }
        }
        @bridge.missing
      }),
    ])
    @bridge.call(v_observer.val, "observe", [
      @bridge.global("document"),
      @bridge.object([
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        ("attributeFilter", @bridge.list([@bridge.value("data-view")])),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  let v_probe2 : @bridge.V = @bridge.value(() => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.get(@bridge.get(@bridge.global("window"), "probe"), "street"),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.global("document"), "documentElement"),
                  "dataset",
                ),
                "landmarkModels",
              ),
              @bridge.value("ready"),
            ),
          )
        },
      ),
      () => {
        @bridge.call(
          @bridge.get(@bridge.global("window"), "__townLandmarkPainter"),
          "districtReady",
          [],
        )
      },
    )
  })
  let v_probe3 : @bridge.V = @bridge.value(() => {
    @bridge.promise(() => {
      let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_canvas : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value("#energy-valley-canvas")],
      )
      let v_cam : @bridge.V = @bridge.get(
        @bridge.global("window"),
        "__moontownGoldenValleyCamera",
      )
      v_z.val = @bridge.get(v_cam, "z")
      let v_counts : @bridge.V = @bridge.value(() => {
        @bridge.alternative(
          @bridge.get(
            @bridge.global("window"),
            "__moontownGoldenValleyRenderBenchmark",
          ),
          () => @bridge.object([]),
        )
      })
      let v_gaps : @bridge.V = @bridge.list([])
      let v_paints : @bridge.V = @bridge.alternative(
        @bridge.get(@bridge.checked_invoke(v_counts, []), "invokedFullPaints"),
        () => @bridge.value(0),
      )
      let v_duration : @bridge.V = @bridge.alternative(
        @bridge.get(
          @bridge.checked_invoke(v_counts, []),
          "invokedFullPaintTotalMs",
        ),
        () => @bridge.value(0),
      )
      let v_tick : @bridge.V = @bridge.value(() => {
        @bridge.construct(@bridge.global("Promise"), [
          @bridge.value((v_resolve : @bridge.V) => {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [v_resolve])
          }),
        ])
      })
      let v_life : @bridge.V = @bridge.get(
        @bridge.global("window"),
        "__moontownGoldenValleyCanvasLifecycle",
      )
      let mut v_composites : @bridge.V = @bridge.value(0)
      let mut v_min_zoom : @bridge.V = v_z.val
      let v_begin : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_tick, []),
      )
      let mut v_last : @bridge.V = v_begin
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_1962 = true
        while true {
          if first_1962 {
            first_1962 = false
          } else {
            ({
              let prior = v_i
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_i, @bridge.value(36), "<")),
            ) {
            break
          }
          @bridge.checked_call(v_canvas, "dispatchEvent", [
            @bridge.checked_construct(@bridge.global("WheelEvent"), [
              @bridge.value("wheel"),
              @bridge.object([
                (
                  "deltaY",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(v_i, @bridge.value(18), "<"),
                      ),
                    ) {
                    @bridge.value(54)
                  } else {
                    @bridge.value(-@bridge.number(@bridge.value(54)))
                  },
                ),
                (
                  "clientX",
                  @bridge.value(
                    @bridge.number(@bridge.global("innerWidth")) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
                (
                  "clientY",
                  @bridge.value(
                    @bridge.number(@bridge.global("innerHeight")) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
                ("cancelable", @bridge.value(true)),
                ("bubbles", @bridge.value(true)),
              ]),
            ]),
          ])
          |> ignore
          let v_now : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_tick, []),
          )
          ({
            v_min_zoom = @bridge.checked_call(@bridge.global("Math"), "min", [
              v_min_zoom,
              @bridge.get(v_cam, "z"),
            ])
            v_min_zoom
          })
          |> ignore
          if @bridge.truth(@bridge.get(v_life, "zoomPresented")) {
            ({
              let prior = v_composites
              ({
                v_composites = @bridge.add(v_composites, @bridge.value(1))
                v_composites
              })
              |> ignore
              prior
            })
            |> ignore
          }
          @bridge.checked_call(v_gaps, "push", [
            @bridge.value(@bridge.number(v_now) - @bridge.number(v_last)),
          ])
          |> ignore
          ({
            v_last = v_now
            v_last
          })
          |> ignore
        }
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    v_min_zoom,
                    @bridge.value(
                      @bridge.number(v_z.val) / @bridge.number(@bridge.value(2)),
                    ),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.checked_call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(@bridge.get(v_cam, "z")) -
                          @bridge.number(v_z.val),
                        ),
                      ]),
                      @bridge.value(0.001),
                      "<",
                    ),
                  )
                },
              ),
            ),
          ),
        ) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.value("Wheel round trip failed"),
          ]),
        )
      }
      return @bridge.object([
        ("composites", v_composites),
        (
          "baseline",
          @bridge.value(
            !@bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("window"), "__townPublicBaseline"),
                ),
              ),
            ),
          ),
        ),
        (
          "street",
          @bridge.get(@bridge.get(@bridge.global("window"), "probe"), "street"),
        ),
        (
          "fcp",
          @bridge.checked_call(@bridge.global("Math"), "round", [
            @bridge.alternative(
              @bridge.get(
                @bridge.get(
                  @bridge.checked_call(
                    @bridge.global("performance"),
                    "getEntriesByName",
                    [@bridge.value("first-contentful-paint")],
                  ),
                  @bridge.text(@bridge.value(0)),
                ),
                "startTime",
              ),
              () => @bridge.value(0),
            ),
          ]),
        ),
        (
          "compact",
          @bridge.value(
            !@bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.global("window"), "__townDisplay"),
                    "compact",
                  ),
                ),
              ),
            ),
          ),
        ),
        (
          "fps",
          @bridge.value(
            @bridge.number(
              @bridge.checked_call(
                @bridge.value(
                  @bridge.number(@bridge.value(36000)) /
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_last) - @bridge.number(v_begin),
                    ),
                  ),
                ),
                "toFixed",
                [@bridge.value(1)],
              ),
            ),
          ),
        ),
        (
          "maxGap",
          @bridge.checked_call(@bridge.global("Math"), "round", [
            @bridge.checked_call(
              @bridge.global("Math"),
              "max",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_gaps]),
              ]),
            ),
          ]),
        ),
        (
          "paintMs",
          @bridge.value(
            @bridge.number(
              @bridge.checked_call(
                @bridge.value(
                  @bridge.number(
                    @bridge.get(
                      @bridge.checked_invoke(v_counts, []),
                      "invokedFullPaintTotalMs",
                    ),
                  ) -
                  @bridge.number(v_duration),
                ),
                "toFixed",
                [@bridge.value(1)],
              ),
            ),
          ),
        ),
        (
          "paints",
          @bridge.value(
            @bridge.number(
              @bridge.get(
                @bridge.checked_invoke(v_counts, []),
                "invokedFullPaints",
              ),
            ) -
            @bridge.number(v_paints),
          ),
        ),
        (
          "zoom",
          @bridge.checked_call(
            @bridge.list([v_z.val, @bridge.get(v_cam, "z")]),
            "map",
            [
              @bridge.value((v_v : @bridge.V) => {
                @bridge.value(
                  @bridge.number(
                    @bridge.call(v_v, "toFixed", [@bridge.value(3)]),
                  ),
                )
              }),
            ],
          ),
        ),
      ])
    })
  })
  let v_probe4 : @bridge.V = @bridge.value(() => {
    let v_owner : @bridge.V = @bridge.get(
      @bridge.global("window"),
      "__moontownGoldenValleyCanvasLifecycle",
    )
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.value(!@bridge.truth(@bridge.get(v_owner, "wheelMotion"))),
        () => {
          @bridge.value(!@bridge.truth(@bridge.get(v_owner, "zoomPresented")))
        },
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("performance"), "now", []),
            @bridge.get(
              @bridge.get(
                @bridge.global("window"),
                "__moontownGoldenValleyCamera",
              ),
              "zoomUntil",
            ),
            ">",
          ),
        )
      },
    )
  })
  let v_probe5 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.get(@bridge.global("window"), "__townLandmarkPainter"),
      "trafficStats",
      [],
    )
  })
  let v_probe6 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.call(@bridge.global("document"), "getElementById", [
        @bridge.value("energy-valley-canvas"),
      ]),
      "dispatchEvent",
      [
        @bridge.construct(@bridge.global("PointerEvent"), [
          @bridge.value("pointermove"),
        ]),
      ],
    )
  })
  let v_probe7 : @bridge.V = @bridge.value(() => {
    let object_3282 = @bridge.object([])
    @bridge.call(@bridge.global("Object"), "assign", [
      object_3282,
      @bridge.get(@bridge.global("window"), "probe"),
    ])
    |> ignore
    @bridge.put(
      object_3282,
      "rooms",
      @bridge.get(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("#equipment-rooms button"),
        ]),
        "length",
      ),
    )
    |> ignore
    object_3282
  })
  let v_probe8 : @bridge.V = @bridge.value(() => {
    @bridge.alternative(
      @bridge.get(
        @bridge.get(
          @bridge.global("window"),
          "__moontownGoldenValleyRenderBenchmark",
        ),
        "invokedFullPaints",
      ),
      () => @bridge.value(0),
    )
  })
  let v_probe9 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      !@bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.global("window"), "__townPublicBaseline"),
          ),
        ),
      ),
    )
  })
  let v_probe10 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value(".street-gallery-image"),
          ]),
          "naturalWidth",
        ),
        @bridge.value(0),
        ">",
      ),
    )
  })
  let v_probe11 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(
          @bridge.get(@bridge.global("window"), "__moontownGoldenValleyCamera"),
          "z",
        ),
        @bridge.value(6.4),
        "<=",
      ),
    )
  })
  let v_probe12 : @bridge.V = @bridge.value((v_el : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(v_el, "scrollWidth"),
        @bridge.get(v_el, "clientWidth"),
        "<=",
      ),
    )
  })
  let v_probe13 : @bridge.V = @bridge.value(() => {
    @bridge.call(
      @bridge.get(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value(".town-link"),
        ]),
        "href",
      ),
      "includes",
      [@bridge.value("venue=")],
    )
  })
  let v_probe14 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("window"), "scrollTo", [
      @bridge.value(0),
      @bridge.value(0),
    ])
  })
  let v_probe15 : @bridge.V = @bridge.value((v_art : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(@bridge.call(v_art, "getBoundingClientRect", []), "bottom"),
        @bridge.get(
          @bridge.call(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(".bottom-banner"),
            ]),
            "getBoundingClientRect",
            [],
          ),
          "top",
        ),
        "<=",
      ),
    )
  })
  let v_probe16 : @bridge.V = @bridge.value((v_labels : @bridge.V) => {
    @bridge.call(v_labels, "every", [
      @bridge.value((v_label : @bridge.V) => {
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.invoke(@bridge.global("parseFloat"), [
                @bridge.get(
                  @bridge.invoke(@bridge.global("getComputedStyle"), [v_label]),
                  "fontSize",
                ),
              ]),
              @bridge.value(12),
              ">=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_label, "scrollWidth"),
                @bridge.get(v_label, "clientWidth"),
                "<=",
              ),
            )
          },
        )
      }),
    ])
  })
  let v_probe17 : @bridge.V = @bridge.value(() => {
    @bridge.call(@bridge.global("performance"), "now", [])
  })
  let v_probe18 : @bridge.V = @bridge.value((v_el : @bridge.V) => {
    @bridge.value(
      @bridge.compare(
        @bridge.get(@bridge.call(v_el, "getBoundingClientRect", []), "bottom"),
        @bridge.global("innerHeight"),
        "<=",
      ),
    )
  })
  let v_probe19 : @bridge.V = @bridge.value(() => {
    @bridge.value(
      @bridge.compare(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(
            @bridge.method_if(
              @bridge.get(
                @bridge.call(@bridge.global("document"), "querySelector", [
                  @bridge.value(".nh-equipment iframe"),
                ]),
                "contentDocument",
              ),
              "querySelector",
              [@bridge.value("#equipment-phase")],
            ),
            "value",
          ),
        ]),
        @bridge.value(0),
        ">",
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
    ("probe11", v_probe11),
    ("probe12", v_probe12),
    ("probe13", v_probe13),
    ("probe14", v_probe14),
    ("probe15", v_probe15),
    ("probe16", v_probe16),
    ("probe17", v_probe17),
    ("probe18", v_probe18),
    ("probe19", v_probe19),
  ])
}
