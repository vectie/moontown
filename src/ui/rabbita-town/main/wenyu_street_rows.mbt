///|
/// A snapshot replacement supplies new immutable arrays. District loading can
/// change reservation masks once for an existing array.
// Arrays cross this boundary only as opaque identity keys or callback results;
// JavaScript never reads their representation. Preserve identity without copies.
fn wenyu_visible_values(
  items : @js.Value,
  ready : Bool,
  filter : () -> @js.Value,
) -> @js.Value {
  @bridge.invoke(
    @bridge.value((
      v_items : @bridge.V,
      v_ready : @bridge.V,
      v_filter : @bridge.V,
    ) => {
      let v_cache : @bridge.V = @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuVisibleInstallations",
        @bridge.or_else(
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuVisibleInstallations",
          ),
          () => @bridge.construct(@bridge.global("WeakMap"), []),
        ),
      )
      let mut v_row : @bridge.V = @bridge.call(v_cache, "get", [v_items])
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_row)), () => {
            @bridge.value(!@bridge.equal(@bridge.get(v_row, "ready"), v_ready))
          }),
        ) {
        ({
          v_row = @bridge.object([
            ("ready", v_ready),
            ("items", @bridge.invoke(v_filter, [])),
          ])
          v_row
        })
        |> ignore
        @bridge.call(v_cache, "set", [v_items, v_row]) |> ignore
      }
      return @bridge.get(v_row, "items")
    }),
    [@bridge.value(items), @bridge.value(ready), @bridge.value(filter)],
  ).cast()
}

///|
fn wenyu_visible_installations(
  items : Array[@energy_valley_contract.Installation],
  ready : Bool,
  filter : () -> Array[@energy_valley_contract.Installation],
) -> Array[@energy_valley_contract.Installation] {
  wenyu_visible_values(@js.Value::cast_from(items), ready, () => {
    @js.Value::cast_from(filter())
  }).cast()
}

///|
/// Cache the fixed installations at their original position in the painter's
/// depth order. Cars, walkers, architecture and water are separate passes.
fn wenyu_street_row(
  ctx : @dom.CanvasRenderingContext2D,
  world : @energy_valley_contract.CompiledTownWorld,
  depth : Int32,
  w : Int32,
  h : Int32,
  night : Bool,
  paint : (@dom.CanvasRenderingContext2D) -> Unit,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_ctx : @bridge.V,
        v_world : @bridge.V,
        v_depth : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_night : @bridge.V,
        v_paint : @bridge.V,
      ) => {
        let v_row : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_c : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        let v_owner : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_owner)), () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_c, "livingRoom")),
                    )
                  }),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__townDisplay",
                          ),
                          "compact",
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_c, "z")) *
                        @bridge.number(
                          @bridge.alternative(
                            @bridge.get(v_owner, "pixelRatio"),
                            () => @bridge.value(1),
                          ),
                        ),
                      ),
                      @bridge.value(0.5),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.alternative(@bridge.get(v_c, "zoomUntil"), () => {
                      @bridge.value(0)
                    }),
                    @bridge.call(@bridge.global("performance"), "now", []),
                    ">",
                  ),
                )
              },
            ),
          ) {
          if @bridge.truth(v_owner) {
            @bridge.put(v_owner, "streetRows", @bridge.null_value) |> ignore
          }
          @bridge.invoke(v_paint, [v_ctx]) |> ignore
          return @bridge.missing
        }
        let v_ds : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "dataset",
        )
        let v_ratio : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_owner, "canvas"), "width")) /
          @bridge.number(v_w),
        )
        let v_key : @bridge.V = @bridge.call(
          @bridge.list([
            v_w,
            v_h,
            @bridge.get(v_c, "x"),
            @bridge.get(v_c, "y"),
            @bridge.get(v_c, "z"),
            v_ratio,
            v_night,
            @bridge.get(v_ds, "landmarkModels"),
            @bridge.get(v_ds, "regionGround"),
            @bridge.get(v_ds, "wenyuGentleGroundTrial"),
          ]),
          "join",
          [@bridge.value("/")],
        )
        let mut v_cache : @bridge.V = @bridge.get(v_owner, "streetRows")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_cache, "world"), v_world),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(@bridge.get(v_cache, "key"), v_key),
                )
              },
            ),
          ) {
          if @bridge.truth(v_cache) {
            for
              item_626 in @bridge.entries(
                @bridge.call(@bridge.get(v_cache, "rows"), "values", []),
              ) {
              let v_row : @bridge.V = item_626
              if @bridge.truth(v_row) {
                @bridge.put(
                  @bridge.get(v_row, "tile"),
                  "width",
                  @bridge.value(0),
                )
                |> ignore
              }
            }
          }
          ({
            v_cache = @bridge.put(
              v_owner,
              "streetRows",
              @bridge.object([
                ("world", v_world),
                ("key", v_key),
                ("rows", @bridge.construct(@bridge.global("Map"), [])),
                ("pixels", @bridge.value(0)),
              ]),
            )
            v_cache
          })
          |> ignore
        }
        v_row.val = @bridge.call(@bridge.get(v_cache, "rows"), "get", [v_depth])
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_row.val, @bridge.missing)),
          ) {
          let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
          v_z.val = @bridge.get(v_c, "z")
          let v_mid : @bridge.V = @bridge.add(
            @bridge.value(
              @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(16)) *
                      @bridge.number(v_depth),
                    ),
                  ) -
                  @bridge.number(@bridge.get(v_c, "y")),
                ),
              ) *
              @bridge.number(v_z.val),
            ),
          )
          let v_left : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.call(@bridge.global("Math"), "floor", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(v_w) /
                              @bridge.number(@bridge.value(2)),
                            ),
                            @bridge.value(
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(@bridge.value(32)) *
                                      @bridge.number(
                                        @bridge.value(
                                          @bridge.number(
                                            @bridge.value(
                                              @bridge.number(@bridge.value(2)) *
                                              @bridge.number(
                                                @bridge.call(
                                                  @bridge.global("Math"),
                                                  "max",
                                                  [
                                                    @bridge.value(0),
                                                    @bridge.value(
                                                      @bridge.number(v_depth) -
                                                      @bridge.number(
                                                        @bridge.value(145),
                                                      ),
                                                    ),
                                                  ],
                                                ),
                                              ),
                                            ),
                                          ) -
                                          @bridge.number(v_depth),
                                        ),
                                      ),
                                    ),
                                  ) -
                                  @bridge.number(@bridge.get(v_c, "x")),
                                ),
                              ) *
                              @bridge.number(v_z.val),
                            ),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(96)) *
                            @bridge.number(v_z.val),
                          ),
                        ),
                      ),
                    ) -
                    @bridge.number(@bridge.value(8)),
                  ),
                ) *
                @bridge.number(v_ratio),
              ),
            ]),
          ])
          let v_right : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "min",
            [
              @bridge.get(@bridge.get(v_owner, "canvas"), "width"),
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.add(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(v_w) /
                            @bridge.number(@bridge.value(2)),
                          ),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.value(
                                    @bridge.number(@bridge.value(32)) *
                                    @bridge.number(
                                      @bridge.value(
                                        @bridge.number(
                                          @bridge.value(
                                            @bridge.number(@bridge.value(2)) *
                                            @bridge.number(
                                              @bridge.call(
                                                @bridge.global("Math"),
                                                "min",
                                                [
                                                  @bridge.value(257),
                                                  @bridge.add(
                                                    v_depth,
                                                    @bridge.value(1),
                                                  ),
                                                ],
                                              ),
                                            ),
                                          ),
                                        ) -
                                        @bridge.number(v_depth),
                                      ),
                                    ),
                                  ),
                                ) -
                                @bridge.number(@bridge.get(v_c, "x")),
                              ),
                            ) *
                            @bridge.number(v_z.val),
                          ),
                        ),
                        @bridge.value(
                          @bridge.number(@bridge.value(96)) *
                          @bridge.number(v_z.val),
                        ),
                      ),
                      @bridge.value(8),
                    ),
                  ) *
                  @bridge.number(v_ratio),
                ),
              ]),
            ],
          )
          let v_top : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.call(@bridge.global("Math"), "floor", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_mid) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(148)) *
                            @bridge.number(v_z.val),
                          ),
                        ),
                      ),
                    ) -
                    @bridge.number(@bridge.value(10)),
                  ),
                ) *
                @bridge.number(v_ratio),
              ),
            ]),
          ])
          let v_bottom : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "min",
            [
              @bridge.get(@bridge.get(v_owner, "canvas"), "height"),
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.add(
                        v_mid,
                        @bridge.value(
                          @bridge.number(@bridge.value(64)) *
                          @bridge.number(v_z.val),
                        ),
                      ),
                      @bridge.value(10),
                    ),
                  ) *
                  @bridge.number(v_ratio),
                ),
              ]),
            ],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(@bridge.compare(v_left, v_right, ">=")),
                () => @bridge.value(@bridge.compare(v_top, v_bottom, ">=")),
              ),
            ) {
            @bridge.call(@bridge.get(v_cache, "rows"), "set", [
              v_depth, @bridge.null_value,
            ])
            |> ignore
            return @bridge.missing
          }
          let v_pixels : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_right) - @bridge.number(v_left)),
            ) *
            @bridge.number(
              @bridge.value(@bridge.number(v_bottom) - @bridge.number(v_top)),
            ),
          )
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.add(@bridge.get(v_cache, "pixels"), v_pixels),
                  @bridge.value(8000000),
                  ">",
                ),
              ),
            ) {
            @bridge.invoke(v_paint, [v_ctx]) |> ignore
            return @bridge.missing
          }
          let v_tile : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("canvas")],
          )
          @bridge.put(
            v_tile,
            "width",
            @bridge.value(@bridge.number(v_right) - @bridge.number(v_left)),
          )
          |> ignore
          @bridge.put(
            v_tile,
            "height",
            @bridge.value(@bridge.number(v_bottom) - @bridge.number(v_top)),
          )
          |> ignore
          let v_g : @bridge.V = @bridge.call(v_tile, "getContext", [
            @bridge.value("2d"),
          ])
          @bridge.call(v_g, "setTransform", [
            v_ratio,
            @bridge.value(0),
            @bridge.value(0),
            v_ratio,
            @bridge.value(-@bridge.number(v_left)),
            @bridge.value(-@bridge.number(v_top)),
          ])
          |> ignore
          @bridge.invoke(v_paint, [v_g]) |> ignore
          ({
            v_row.val = @bridge.object([
              ("tile", v_tile),
              ("left", v_left),
              ("top", v_top),
            ])
            v_row.val
          })
          |> ignore
          @bridge.call(@bridge.get(v_cache, "rows"), "set", [v_depth, v_row.val])
          |> ignore
          @bridge.put(
            v_cache,
            "pixels",
            @bridge.add(@bridge.get(v_cache, "pixels"), v_pixels),
          )
          |> ignore
        }
        if @bridge.truth(v_row.val) {
          @bridge.call(v_ctx, "drawImage", [
            @bridge.get(v_row.val, "tile"),
            @bridge.value(
              @bridge.number(@bridge.get(v_row.val, "left")) /
              @bridge.number(v_ratio),
            ),
            @bridge.value(
              @bridge.number(@bridge.get(v_row.val, "top")) /
              @bridge.number(v_ratio),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.get(@bridge.get(v_row.val, "tile"), "width"),
              ) /
              @bridge.number(v_ratio),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.get(@bridge.get(v_row.val, "tile"), "height"),
              ) /
              @bridge.number(v_ratio),
            ),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(ctx),
        @bridge.value(world),
        @bridge.value(depth),
        @bridge.value(w),
        @bridge.value(h),
        @bridge.value(night),
        @bridge.value(paint),
      ],
    ),
  )
}

///|
fn wenyu_vehicle_frame(
  c : @dom.CanvasRenderingContext2D,
  world : @energy_valley_contract.CompiledTownWorld,
  w : Int32,
  h : Int32,
  hour : Double,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_ctx : @bridge.V,
      v_world : @bridge.V,
      v_w : @bridge.V,
      v_h : @bridge.V,
      v_hour : @bridge.V,
    ) => {
      @bridge.value(
        !@bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.method_if(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__townLandmarkPainter",
                  ),
                  "trafficLayers",
                ),
                "replay",
                [v_ctx, v_world, v_w, v_h, v_hour],
              ),
            ),
          ),
        ),
      )
    }),
    [
      @bridge.value(c),
      @bridge.value(world),
      @bridge.value(w),
      @bridge.value(h),
      @bridge.value(hour),
    ],
  ).cast()
}

///|
fn wenyu_vehicle_begin(
  c : @dom.CanvasRenderingContext2D,
  world : @energy_valley_contract.CompiledTownWorld,
  w : Int32,
  h : Int32,
  sec : Double,
  reduced : Bool,
  hour : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_ctx : @bridge.V,
        v_world : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_sec : @bridge.V,
        v_reduced : @bridge.V,
        v_hour : @bridge.V,
      ) => {
        @bridge.method_if(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "__townLandmarkPainter"),
            "trafficLayers",
          ),
          "begin",
          [v_ctx, v_world, v_w, v_h, v_sec, v_reduced, v_hour],
        )
      }),
      [
        @bridge.value(c),
        @bridge.value(world),
        @bridge.value(w),
        @bridge.value(h),
        @bridge.value(sec),
        @bridge.value(reduced),
        @bridge.value(hour),
      ],
    ),
  )
}

///|
fn wenyu_vehicle_depth(
  c : @dom.CanvasRenderingContext2D,
  depth : Int32,
) -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value((v_ctx : @bridge.V, v_depth : @bridge.V) => {
      @bridge.alternative(
        @bridge.method_if(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "__townLandmarkPainter"),
            "trafficLayers",
          ),
          "depth",
          [v_ctx, v_depth],
        ),
        () => v_ctx,
      )
    }),
    [@bridge.value(c), @bridge.value(depth)],
  ).cast()
}

///|
fn wenyu_vehicle_finish(c : @dom.CanvasRenderingContext2D) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_ctx : @bridge.V) => {
        @bridge.method_if(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "__townLandmarkPainter"),
            "trafficLayers",
          ),
          "finish",
          [v_ctx],
        )
      }),
      [@bridge.value(c)],
    ),
  )
}
