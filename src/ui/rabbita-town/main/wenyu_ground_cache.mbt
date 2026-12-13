///|
/// One bounded, camera-relative ground canvas. The public water surface is
/// static underneath a separate ripple pass. Actors and depth-sorted architecture
/// are never baked into this cache. World identity invalidates user edits.
fn wenyu_ground_cache_restore(
  context : @dom.CanvasRenderingContext2D,
  world : @energy_valley_contract.CompiledTownWorld,
  key : String,
  width : Int32,
  height : Int32,
  x : Double,
  y : Double,
  zoom : Double,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_context : @bridge.V,
      v_world : @bridge.V,
      v_key : @bridge.V,
      v_width : @bridge.V,
      v_height : @bridge.V,
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_zoom : @bridge.V,
    ) => {
      let mut v_key = v_key
      let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_root : @bridge.V = @bridge.get(
        @bridge.global("document"),
        "documentElement",
      )
      let v_m : @bridge.V = @bridge.call(v_context, "getTransform", [])
      let v_ratio : @bridge.V = @bridge.alternative(
        @bridge.call(@bridge.global("Math"), "abs", [@bridge.get(v_m, "a")]),
        () => @bridge.value(1),
      )
      let v_enabled : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.alternative(
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.55), "<")),
            () => {
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownGoldenValleyCamera",
                ),
                "livingRoom",
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.add(v_width, @bridge.value(384)),
                          ) *
                          @bridge.number(
                            @bridge.add(v_height, @bridge.value(384)),
                          ),
                        ),
                      ) *
                      @bridge.number(v_ratio),
                    ),
                  ) *
                  @bridge.number(v_ratio),
                ),
                @bridge.value(16000000),
                "<=",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("URLSearchParams"), [
                  @bridge.get(@bridge.global("location"), "search"),
                ]),
                "has",
                [@bridge.value("road-trial")],
              ),
            ),
          )
        },
      )
      let v_pad : @bridge.V = if @bridge.truth(v_enabled) {
        @bridge.value(192)
      } else {
        @bridge.value(0)
      }
      ({
        v_key = @bridge.add(
          v_key,
          @bridge.add(
            @bridge.value(":"),
            @bridge.call(
              @bridge.list([
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.value(
                          @bridge.number(v_zoom) *
                          @bridge.number(
                            if @bridge.truth(
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.global("globalThis"),
                                    "__townDisplay",
                                  ),
                                  "compact",
                                ),
                              ) {
                              @bridge.call(@bridge.global("Math"), "min", [
                                @bridge.value(1),
                                v_ratio,
                              ])
                            } else {
                              @bridge.value(1)
                            },
                          ),
                        ),
                        @bridge.value(0.42),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_zoom, @bridge.value(1.65), "<="),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.get(
                                @bridge.global("globalThis"),
                                "__moontownGoldenValleyCanvasLifecycle",
                              ),
                              "zoomPreview",
                            ),
                          ),
                        ),
                      ),
                    )
                  },
                ),
                v_width,
                v_height,
                v_ratio,
                @bridge.get(@bridge.get(v_root, "dataset"), "regionGround"),
                @bridge.get(@bridge.get(v_root, "dataset"), "landmarkModels"),
                @bridge.get(
                  @bridge.get(v_root, "dataset"),
                  "wenyuGentleGroundTrial",
                ),
                @bridge.get(@bridge.global("location"), "search"),
              ]),
              "join",
              [@bridge.value(":")],
            ),
          ),
        )
        v_key
      })
      |> ignore
      let v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuGroundCache",
      )
      let v_dx : @bridge.V = if @bridge.truth(v_cache) {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_cache, "x")) - @bridge.number(v_x),
            ),
          ) *
          @bridge.number(v_zoom),
        )
      } else {
        @bridge.value(0)
      }
      let v_dy : @bridge.V = if @bridge.truth(v_cache) {
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_cache, "y")) - @bridge.number(v_y),
            ),
          ) *
          @bridge.number(v_zoom),
        )
      } else {
        @bridge.value(0)
      }
      let v_k : @bridge.V = if @bridge.truth(v_cache) {
        @bridge.value(
          @bridge.number(v_zoom) / @bridge.number(@bridge.get(v_cache, "zoom")),
        )
      } else {
        @bridge.value(1)
      }
      let v_cw : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            v_width,
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_pad),
            ),
          ),
        ) *
        @bridge.number(v_k),
      )
      let v_ch : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            v_height,
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_pad),
            ),
          ),
        ) *
        @bridge.number(v_k),
      )
      let v_ox : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_width) - @bridge.number(v_cw)),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        v_dx,
      )
      let v_oy : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_height) - @bridge.number(v_ch)),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        v_dy,
      )
      let v_recent : @bridge.V = @bridge.value(
        @bridge.compare(
          @bridge.alternative(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownGoldenValleyCamera",
              ),
              "zoomUntil",
            ),
            () => @bridge.value(0),
          ),
          @bridge.alternative(
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "performance"),
              "now",
              [],
            ),
            () => @bridge.value(0),
          ),
          ">",
        ),
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(v_enabled, () => {
                          @bridge.get(v_cache, "valid")
                        }),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_cache, "world"),
                              v_world,
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_cache, "key"), v_key),
                        )
                      },
                    ),
                    () => {
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "abs", [
                              @bridge.value(
                                @bridge.number(v_k) -
                                @bridge.number(@bridge.value(1)),
                              ),
                            ]),
                            @bridge.value(1.0e-9),
                            "<",
                          ),
                        ),
                        () => {
                          @bridge.and_then(
                            @bridge.and_then(v_recent, () => {
                              @bridge.value(
                                @bridge.compare(v_k, @bridge.value(0.75), ">"),
                              )
                            }),
                            () => {
                              @bridge.value(
                                @bridge.compare(v_k, @bridge.value(1.55), "<"),
                              )
                            },
                          )
                        },
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_ox,
                        @bridge.value(-@bridge.number(@bridge.value(24))),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_oy,
                      @bridge.value(-@bridge.number(@bridge.value(24))),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.add(v_ox, v_cw),
                    @bridge.add(v_width, @bridge.value(24)),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.add(v_oy, v_ch),
                  @bridge.add(v_height, @bridge.value(24)),
                  ">",
                ),
              )
            },
          ),
        ) {
        @bridge.call(v_context, "drawImage", [
          @bridge.get(v_cache, "canvas"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.get(@bridge.get(v_cache, "canvas"), "width"),
          @bridge.get(@bridge.get(v_cache, "canvas"), "height"),
          v_ox,
          v_oy,
          v_cw,
          v_ch,
        ])
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuGroundCacheActive",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "groundCache",
          @bridge.value("hit"),
        )
        |> ignore
        return @bridge.value(true)
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_enabled))) {
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuGroundCacheActive",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "groundCache",
          @bridge.value("animated-closeup"),
        )
        |> ignore
        return @bridge.value(false)
      }
      v_canvas.val = @bridge.alternative(@bridge.get(v_cache, "canvas"), () => {
        @bridge.call(@bridge.global("document"), "createElement", [
          @bridge.value("canvas"),
        ])
      })
      let v_pw : @bridge.V = @bridge.call(@bridge.global("Math"), "ceil", [
        @bridge.value(
          @bridge.number(
            @bridge.add(
              v_width,
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_pad),
              ),
            ),
          ) *
          @bridge.number(v_ratio),
        ),
      ])
      let v_ph : @bridge.V = @bridge.call(@bridge.global("Math"), "ceil", [
        @bridge.value(
          @bridge.number(
            @bridge.add(
              v_height,
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_pad),
              ),
            ),
          ) *
          @bridge.number(v_ratio),
        ),
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_canvas.val, "width"), v_pw),
          ),
        ) {
        @bridge.put(v_canvas.val, "width", v_pw) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_canvas.val, "height"), v_ph),
          ),
        ) {
        @bridge.put(v_canvas.val, "height", v_ph) |> ignore
      }
      let v_ctx : @bridge.V = @bridge.call(v_canvas.val, "getContext", [
        @bridge.value("2d"),
      ])
      @bridge.call(v_ctx, "setTransform", [
        v_ratio,
        @bridge.value(0),
        @bridge.value(0),
        v_ratio,
        @bridge.value(0),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(v_ctx, "clearRect", [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.add(
          v_width,
          @bridge.value(
            @bridge.number(@bridge.value(2)) * @bridge.number(v_pad),
          ),
        ),
        @bridge.add(
          v_height,
          @bridge.value(
            @bridge.number(@bridge.value(2)) * @bridge.number(v_pad),
          ),
        ),
      ])
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuGroundCache",
        @bridge.object([
          ("canvas", v_canvas.val),
          ("ctx", v_ctx),
          ("key", v_key),
          ("world", v_world),
          ("x", v_x),
          ("y", v_y),
          ("zoom", v_zoom),
          ("pad", v_pad),
          ("width", v_width),
          ("height", v_height),
          ("valid", @bridge.value(false)),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuGroundCacheActive",
        @bridge.value(true),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_root, "dataset"),
        "groundCache",
        @bridge.value("rebuild"),
      )
      |> ignore
      return @bridge.value(false)
    }),
    [
      @bridge.value(context),
      @bridge.value(world),
      @bridge.value(key),
      @bridge.value(width),
      @bridge.value(height),
      @bridge.value(x),
      @bridge.value(y),
      @bridge.value(zoom),
    ],
  ).cast()
}

///|
fn wenyu_ground_cache_context(
  fallback : @dom.CanvasRenderingContext2D,
) -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value((v_fallback : @bridge.V) => {
      if @bridge.truth(
          @bridge.get(@bridge.global("globalThis"), "__wenyuGroundCacheActive"),
        ) {
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "__wenyuGroundCache"),
          "ctx",
        )
      } else {
        v_fallback
      }
    }),
    [@bridge.value(fallback)],
  ).cast()
}

///|
fn wenyu_ground_cache_padding() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.get(@bridge.global("globalThis"), "__wenyuGroundCacheActive"),
        ) {
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "__wenyuGroundCache"),
          "pad",
        )
      } else {
        @bridge.value(0)
      }
    }),
    [],
  ).cast()
}

///|
fn wenyu_ground_cache_present(context : @dom.CanvasRenderingContext2D) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_context : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuGroundCacheActive",
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_c : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__wenyuGroundCache",
        )
        @bridge.put(v_c, "valid", @bridge.value(true)) |> ignore
        @bridge.call(v_context, "drawImage", [
          @bridge.get(v_c, "canvas"),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.get(@bridge.get(v_c, "canvas"), "width"),
          @bridge.get(@bridge.get(v_c, "canvas"), "height"),
          @bridge.value(-@bridge.number(@bridge.get(v_c, "pad"))),
          @bridge.value(-@bridge.number(@bridge.get(v_c, "pad"))),
          @bridge.add(
            @bridge.get(v_c, "width"),
            @bridge.value(
              @bridge.number(@bridge.value(2)) *
              @bridge.number(@bridge.get(v_c, "pad")),
            ),
          ),
          @bridge.add(
            @bridge.get(v_c, "height"),
            @bridge.value(
              @bridge.number(@bridge.value(2)) *
              @bridge.number(@bridge.get(v_c, "pad")),
            ),
          ),
        ])
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(context)],
    ),
  )
}
