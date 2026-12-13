// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
/// One lifecycle for the indoor and underground world canvases. Each canvas
/// keeps its own latest MoonBit closure and repaints only after data, assets,
/// or its measured size changes.
fn schedule_spatial_world_canvas(
  canvas_id : String,
  callback : () -> Unit,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_canvas_id : @bridge.V, v_callback : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(
                  @bridge.kind(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "requestAnimationFrame",
                    ),
                  ),
                ),
                @bridge.value("function"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_scenes : @bridge.V = @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpatialWorldScenes",
          @bridge.alternative(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownSpatialWorldScenes",
            ),
            () => @bridge.construct(@bridge.global("Map"), []),
          ),
        )
        let mut v_scene : @bridge.V = @bridge.call(v_scenes, "get", [
          v_canvas_id,
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_scene))) {
          ({
            v_scene = @bridge.object([
              ("raf", @bridge.value(0)),
              ("pending", @bridge.null_value),
              ("render", @bridge.null_value),
              ("observer", @bridge.null_value),
            ])
            v_scene
          })
          |> ignore
          @bridge.call(v_scenes, "set", [v_canvas_id, v_scene]) |> ignore
        }
        @bridge.put(v_scene, "pending", v_callback) |> ignore
        @bridge.put(v_scene, "render", v_callback) |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_scene, "raf"))),
          ) {
          @bridge.put(
            v_scene,
            "raf",
            @bridge.call(
              @bridge.global("globalThis"),
              "requestAnimationFrame",
              [
                @bridge.value(() => {
                  @bridge.put(v_scene, "raf", @bridge.value(0)) |> ignore
                  let v_paint : @bridge.V = @bridge.get(v_scene, "pending")
                  @bridge.put(v_scene, "pending", @bridge.null_value) |> ignore
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(@bridge.kind(v_paint)),
                          @bridge.value("function"),
                        ),
                      ),
                    ) {
                    @bridge.invoke(v_paint, []) |> ignore
                  }
                  let v_canvas : @bridge.V = @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "document"),
                    "getElementById",
                    [v_canvas_id],
                  )
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.and_then(v_canvas, () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_scene, "canvas"),
                              v_canvas,
                            ),
                          )
                        }),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.value(
                                @bridge.kind(@bridge.global("ResizeObserver")),
                              ),
                              @bridge.value("function"),
                            ),
                          )
                        },
                      ),
                    ) {
                    @bridge.method_if(
                      @bridge.get(v_scene, "observer"),
                      "disconnect",
                      [],
                    )
                    |> ignore
                    @bridge.put(v_scene, "canvas", v_canvas) |> ignore
                    @bridge.put(
                      v_scene,
                      "observer",
                      @bridge.construct(@bridge.global("ResizeObserver"), [
                        @bridge.value(() => {
                          if @bridge.truth(@bridge.get(v_scene, "raf")) {
                            return @bridge.missing
                          }
                          @bridge.put(
                            v_scene,
                            "raf",
                            @bridge.call(
                              @bridge.global("globalThis"),
                              "requestAnimationFrame",
                              [
                                @bridge.value(() => {
                                  @bridge.put(v_scene, "raf", @bridge.value(0))
                                  |> ignore
                                  @bridge.method_if(v_scene, "render", [])
                                  |> ignore
                                  @bridge.missing
                                }),
                              ],
                            ),
                          )
                          |> ignore
                          @bridge.missing
                        }),
                      ]),
                    )
                    |> ignore
                    @bridge.call(@bridge.get(v_scene, "observer"), "observe", [
                      v_canvas,
                    ])
                    |> ignore
                  }
                  @bridge.missing
                }),
              ],
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(canvas_id), @bridge.value(callback)],
    ),
  )
}

///|
fn spatial_world_canvas_draw_plate(
  context : @dom.CanvasRenderingContext2D,
  canvas_id : String,
  asset_path : String,
  width : Int32,
  height : Int32,
  fallback_color : String,
  xx : Double,
  yx : Double,
  yy : Double,
  tx : Double,
  ty : Double,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_context : @bridge.V,
      v_canvas_id : @bridge.V,
      v_asset_path : @bridge.V,
      v_width : @bridge.V,
      v_height : @bridge.V,
      v_fallback_color : @bridge.V,
      v_xx : @bridge.V,
      v_yx : @bridge.V,
      v_yy : @bridge.V,
      v_tx : @bridge.V,
      v_ty : @bridge.V,
    ) => {
      @bridge.put(v_context, "fillStyle", v_fallback_color) |> ignore
      @bridge.call(v_context, "fillRect", [
        @bridge.value(0),
        @bridge.value(0),
        v_width,
        v_height,
      ])
      |> ignore
      let v_cache : @bridge.V = @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpatialWorldPlates",
        @bridge.alternative(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownSpatialWorldPlates",
          ),
          () => @bridge.construct(@bridge.global("Map"), []),
        ),
      )
      let mut v_record : @bridge.V = @bridge.call(v_cache, "get", [v_asset_path])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_record))) {
        let v_image : @bridge.V = @bridge.construct(@bridge.global("Image"), [])
        ({
          v_record = @bridge.object([
            ("image", v_image),
            ("ready", @bridge.value(false)),
            ("failed", @bridge.value(false)),
          ])
          v_record
        })
        |> ignore
        @bridge.call(v_cache, "set", [v_asset_path, v_record]) |> ignore
        @bridge.put(v_image, "decoding", @bridge.value("async")) |> ignore
        @bridge.put(
          v_image,
          "onload",
          @bridge.value(() => {
            @bridge.put(v_record, "ready", @bridge.value(true)) |> ignore
            @bridge.method_if(
              @bridge.method_if(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownSpatialWorldScenes",
                ),
                "get",
                [v_canvas_id],
              ),
              "render",
              [],
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          v_image,
          "onerror",
          @bridge.value(() => {
            @bridge.put(v_record, "failed", @bridge.value(true)) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(v_image, "src", v_asset_path) |> ignore
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_record, "ready"))),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_record, "image"), "naturalWidth"),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.put(v_context, "imageSmoothingEnabled", @bridge.value(true))
      |> ignore
      @bridge.call(v_context, "save", []) |> ignore
      @bridge.call(v_context, "transform", [
        v_xx,
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_yx) * @bridge.number(v_height)),
          ) /
          @bridge.number(v_width),
        ),
        @bridge.value(0),
        v_yy,
        @bridge.value(@bridge.number(v_tx) * @bridge.number(v_width)),
        @bridge.value(@bridge.number(v_ty) * @bridge.number(v_height)),
      ])
      |> ignore
      @bridge.call(v_context, "drawImage", [
        @bridge.get(v_record, "image"),
        @bridge.value(0),
        @bridge.value(0),
        v_width,
        v_height,
      ])
      |> ignore
      @bridge.call(v_context, "restore", []) |> ignore
      return @bridge.value(true)
    }),
    [
      @bridge.value(context),
      @bridge.value(canvas_id),
      @bridge.value(asset_path),
      @bridge.value(width),
      @bridge.value(height),
      @bridge.value(fallback_color),
      @bridge.value(xx),
      @bridge.value(yx),
      @bridge.value(yy),
      @bridge.value(tx),
      @bridge.value(ty),
    ],
  ).cast()
}

///|
/// Draw one cell from an authored transparent prop atlas. The atlas supplies
/// finish and material detail; MoonBit still decides which semantic entity
/// exists, which cell represents it, and where that entity belongs.
fn spatial_world_canvas_draw_atlas_prop(
  context : @dom.CanvasRenderingContext2D,
  canvas_id : String,
  asset_path : String,
  columns : Int32,
  rows : Int32,
  asset_index : Int32,
  x : Double,
  y : Double,
  scale : Double,
  target_size : Double,
  baseline_ratio : Double,
  selected : Bool,
  state : String,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_context : @bridge.V,
      v_canvas_id : @bridge.V,
      v_asset_path : @bridge.V,
      v_columns : @bridge.V,
      v_rows : @bridge.V,
      v_asset_index : @bridge.V,
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_scale : @bridge.V,
      v_target_size : @bridge.V,
      v_baseline_ratio : @bridge.V,
      v_selected : @bridge.V,
      v_state : @bridge.V,
    ) => {
      let v_cache : @bridge.V = @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpatialWorldAtlases",
        @bridge.alternative(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownSpatialWorldAtlases",
          ),
          () => @bridge.construct(@bridge.global("Map"), []),
        ),
      )
      let mut v_record : @bridge.V = @bridge.call(v_cache, "get", [v_asset_path])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_record))) {
        let v_image : @bridge.V = @bridge.construct(@bridge.global("Image"), [])
        ({
          v_record = @bridge.object([
            ("image", v_image),
            ("ready", @bridge.value(false)),
            ("failed", @bridge.value(false)),
          ])
          v_record
        })
        |> ignore
        @bridge.call(v_cache, "set", [v_asset_path, v_record]) |> ignore
        @bridge.put(v_image, "decoding", @bridge.value("async")) |> ignore
        @bridge.put(
          v_image,
          "onload",
          @bridge.value(() => {
            @bridge.put(v_record, "ready", @bridge.value(true)) |> ignore
            @bridge.method_if(
              @bridge.method_if(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownSpatialWorldScenes",
                ),
                "get",
                [v_canvas_id],
              ),
              "render",
              [],
            )
            |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          v_image,
          "onerror",
          @bridge.value(() => {
            @bridge.put(v_record, "failed", @bridge.value(true)) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(v_image, "src", v_asset_path) |> ignore
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_record, "ready"))),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_record, "image"), "naturalWidth"),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_safe_columns : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "max",
        [@bridge.value(1), v_columns],
      )
      let v_safe_rows : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "max",
        [@bridge.value(1), v_rows],
      )
      let v_cell_width : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.get(@bridge.get(v_record, "image"), "naturalWidth"),
        ) /
        @bridge.number(v_safe_columns),
      )
      let v_cell_height : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.get(@bridge.get(v_record, "image"), "naturalHeight"),
        ) /
        @bridge.number(v_safe_rows),
      )
      let v_safe_index : @bridge.V = @bridge.call(
        @bridge.global("Math"),
        "max",
        [
          @bridge.value(0),
          @bridge.call(@bridge.global("Math"), "min", [
            v_asset_index,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_safe_columns) * @bridge.number(v_safe_rows),
                ),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ]),
        ],
      )
      let v_column : @bridge.V = @bridge.value(
        @bridge.number(v_safe_index) % @bridge.number(v_safe_columns),
      )
      let v_row : @bridge.V = @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.value(
          @bridge.number(v_safe_index) / @bridge.number(v_safe_columns),
        ),
      ])
      let v_size : @bridge.V = @bridge.value(
        @bridge.number(v_target_size) * @bridge.number(v_scale),
      )
      let v_draw_height : @bridge.V = v_size
      let v_draw_width : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_size) * @bridge.number(v_cell_width)),
        ) /
        @bridge.number(v_cell_height),
      )
      let v_baseline : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(0.5),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(0.98),
          v_baseline_ratio,
        ]),
      ])
      let v_normalized : @bridge.V = @bridge.call(
        @bridge.invoke(@bridge.global("String"), [v_state]),
        "toLowerCase",
        [],
      )
      let v_tone : @bridge.V = if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("offline|unavailable|unreachable|unhealthy|retired"),
              @bridge.value(""),
            ]),
            "test",
            [v_normalized],
          ),
        ) {
        @bridge.value("#b85f58")
      } else if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("not-observed|not-configured|vacant"),
              @bridge.value(""),
            ]),
            "test",
            [v_normalized],
          ),
        ) {
        @bridge.value("#b8895b")
      } else if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("ready|active|observed|reachable|occupied"),
              @bridge.value(""),
            ]),
            "test",
            [v_normalized],
          ),
        ) {
        @bridge.value("#6fa653")
      } else {
        @bridge.value("")
      }
      @bridge.call(v_context, "save", []) |> ignore
      if @bridge.truth(v_selected) {
        @bridge.put(v_context, "strokeStyle", @bridge.value("#f2d88a"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.value(
            @bridge.number(@bridge.value(3)) * @bridge.number(v_scale),
          ),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          v_x,
          @bridge.add(
            v_y,
            @bridge.value(
              @bridge.number(v_draw_height) *
              @bridge.number(@bridge.value(0.015)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_draw_width) * @bridge.number(@bridge.value(0.31)),
          ),
          @bridge.value(
            @bridge.number(v_draw_height) * @bridge.number(@bridge.value(0.095)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
      }
      @bridge.put(v_context, "imageSmoothingEnabled", @bridge.value(true))
      |> ignore
      @bridge.call(v_context, "drawImage", [
        @bridge.get(v_record, "image"),
        @bridge.value(@bridge.number(v_column) * @bridge.number(v_cell_width)),
        @bridge.value(@bridge.number(v_row) * @bridge.number(v_cell_height)),
        v_cell_width,
        v_cell_height,
        @bridge.value(
          @bridge.number(v_x) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_draw_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(v_y) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_draw_height) * @bridge.number(v_baseline),
            ),
          ),
        ),
        v_draw_width,
        v_draw_height,
      ])
      |> ignore
      if @bridge.truth(v_tone) {
        @bridge.put(v_context, "fillStyle", v_tone) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#fff8df"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.value(
            @bridge.number(@bridge.value(1.5)) * @bridge.number(v_scale),
          ),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(v_draw_width) * @bridge.number(@bridge.value(0.27)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_y) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_draw_height) *
                @bridge.number(@bridge.value(0.54)),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_draw_height) * @bridge.number(@bridge.value(0.026)),
          ),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
      }
      @bridge.call(v_context, "restore", []) |> ignore
      return @bridge.value(true)
    }),
    [
      @bridge.value(context),
      @bridge.value(canvas_id),
      @bridge.value(asset_path),
      @bridge.value(columns),
      @bridge.value(rows),
      @bridge.value(asset_index),
      @bridge.value(x),
      @bridge.value(y),
      @bridge.value(scale),
      @bridge.value(target_size),
      @bridge.value(baseline_ratio),
      @bridge.value(selected),
      @bridge.value(state),
    ],
  ).cast()
}

///|
fn spatial_world_canvas_draw_agent(
  context : @dom.CanvasRenderingContext2D,
  canvas_id : String,
  sprite_path : String,
  x : Double,
  y : Double,
  scale : Double,
  live : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_canvas_id : @bridge.V,
        v_sprite_path : @bridge.V,
        v_x : @bridge.V,
        v_y : @bridge.V,
        v_scale : @bridge.V,
        v_live : @bridge.V,
      ) => {
        let v_cache : @bridge.V = @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpatialWorldActors",
          @bridge.alternative(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownSpatialWorldActors",
            ),
            () => @bridge.construct(@bridge.global("Map"), []),
          ),
        )
        let mut v_record : @bridge.V = @bridge.call(v_cache, "get", [
          v_sprite_path,
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_record))) {
          let v_image : @bridge.V = @bridge.construct(@bridge.global("Image"), [])
          ({
            v_record = @bridge.object([
              ("image", v_image),
              ("ready", @bridge.value(false)),
              ("failed", @bridge.value(false)),
            ])
            v_record
          })
          |> ignore
          @bridge.call(v_cache, "set", [v_sprite_path, v_record]) |> ignore
          @bridge.put(v_image, "decoding", @bridge.value("async")) |> ignore
          @bridge.put(
            v_image,
            "onload",
            @bridge.value(() => {
              @bridge.put(v_record, "ready", @bridge.value(true)) |> ignore
              @bridge.method_if(
                @bridge.method_if(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownSpatialWorldScenes",
                  ),
                  "get",
                  [v_canvas_id],
                ),
                "render",
                [],
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            v_image,
            "onerror",
            @bridge.value(() => {
              @bridge.put(v_record, "failed", @bridge.value(true)) |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(v_image, "src", v_sprite_path) |> ignore
        }
        let v_s : @bridge.V = v_scale
        let v_h : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(68)) * @bridge.number(v_s),
        )
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("rgba(45,70,78,.25)"))
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          v_x,
          @bridge.add(
            v_y,
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_s),
            ),
          ),
          @bridge.value(@bridge.number(@bridge.value(16)) * @bridge.number(v_s)),
          @bridge.value(@bridge.number(@bridge.value(5)) * @bridge.number(v_s)),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        if @bridge.truth(v_live) {
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(229,184,64,.95)"),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_s),
            ),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "ellipse", [
            v_x,
            @bridge.add(
              v_y,
              @bridge.value(
                @bridge.number(@bridge.value(1)) * @bridge.number(v_s),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(22)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(8)) * @bridge.number(v_s),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_record, "ready"), () => {
              @bridge.get(@bridge.get(v_record, "image"), "naturalWidth")
            }),
          ) {
          let v_w : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) *
                @bridge.number(
                  @bridge.get(@bridge.get(v_record, "image"), "naturalWidth"),
                ),
              ),
            ) /
            @bridge.number(
              @bridge.get(@bridge.get(v_record, "image"), "naturalHeight"),
            ),
          )
          @bridge.put(v_context, "imageSmoothingEnabled", @bridge.value(true))
          |> ignore
          @bridge.call(v_context, "drawImage", [
            @bridge.get(v_record, "image"),
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
            @bridge.value(@bridge.number(v_y) - @bridge.number(v_h)),
            v_w,
            v_h,
          ])
          |> ignore
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(canvas_id),
        @bridge.value(sprite_path),
        @bridge.value(x),
        @bridge.value(y),
        @bridge.value(scale),
        @bridge.value(live),
      ],
    ),
  )
}

///|
fn spatial_world_canvas_draw_compute_entity(
  context : @dom.CanvasRenderingContext2D,
  kind : String,
  x : Double,
  y : Double,
  scale : Double,
  state : String,
  selected : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_kind : @bridge.V,
        v_x : @bridge.V,
        v_y : @bridge.V,
        v_scale : @bridge.V,
        v_state : @bridge.V,
        v_selected : @bridge.V,
      ) => {
        let v_s : @bridge.V = v_scale
        let v_normalized : @bridge.V = @bridge.call(
          @bridge.invoke(@bridge.global("String"), [v_state]),
          "toLowerCase",
          [],
        )
        let v_tone : @bridge.V = if @bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value(
                  "offline|unavailable|unreachable|unhealthy|retired",
                ),
                @bridge.value(""),
              ]),
              "test",
              [v_normalized],
            ),
          ) {
          @bridge.value("#b85f58")
        } else if @bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("not-observed|not-configured"),
                @bridge.value(""),
              ]),
              "test",
              [v_normalized],
            ),
          ) {
          @bridge.value("#b8895b")
        } else if @bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("ready|active|observed|reachable"),
                @bridge.value(""),
              ]),
              "test",
              [v_normalized],
            ),
          ) {
          @bridge.value("#6fa653")
        } else {
          @bridge.value("#b8895b")
        }
        let v_poly : @bridge.V = @bridge.value((
          v_points : @bridge.V,
          v_fill : @bridge.V,
          arg_2 : @bridge.V,
          arg_3 : @bridge.V,
        ) => {
          let v_stroke : @bridge.V = @bridge.defaulted(arg_2, () => {
            @bridge.value("#334b57")
          })
          let v_line : @bridge.V = @bridge.defaulted(arg_3, () => {
            @bridge.value(1.25)
          })
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(1)),
            ),
          ])
          |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(1)
            let mut first_503 = true
            while true {
              if first_503 {
                first_503 = false
              } else {
                ({
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_i, @bridge.get(v_points, "length"), "<"),
                  ),
                ) {
                break
              }
              @bridge.call(v_context, "lineTo", [
                @bridge.get(
                  @bridge.get(v_points, @bridge.text(v_i)),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.get(
                  @bridge.get(v_points, @bridge.text(v_i)),
                  @bridge.text(@bridge.value(1)),
                ),
              ])
              |> ignore
            }
          }
          @bridge.call(v_context, "closePath", []) |> ignore
          @bridge.put(v_context, "fillStyle", v_fill) |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.put(v_context, "strokeStyle", v_stroke) |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(@bridge.number(v_line) * @bridge.number(v_s)),
          )
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.missing
        })
        let v_prism : @bridge.V = @bridge.value((
          v_cx : @bridge.V,
          v_cy : @bridge.V,
          v_w : @bridge.V,
          v_d : @bridge.V,
          v_h : @bridge.V,
          v_roof : @bridge.V,
          v_left : @bridge.V,
          v_right : @bridge.V,
        ) => {
          let mut v_w = v_w
          let mut v_d = v_d
          let mut v_h = v_h
          ({
            v_w = @bridge.value(@bridge.number(v_w) * @bridge.number(v_s))
            v_w
          })
          |> ignore
          ({
            v_d = @bridge.value(@bridge.number(v_d) * @bridge.number(v_s))
            v_d
          })
          |> ignore
          ({
            v_h = @bridge.value(@bridge.number(v_h) * @bridge.number(v_s))
            v_h
          })
          |> ignore
          let v_n : @bridge.V = @bridge.list([
            v_cx,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_cy) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
              ) -
              @bridge.number(v_h),
            ),
          ])
          let v_e : @bridge.V = @bridge.list([
            @bridge.add(
              v_cx,
              @bridge.value(
                @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.value(@bridge.number(v_cy) - @bridge.number(v_h)),
          ])
          let v_so : @bridge.V = @bridge.list([
            v_cx,
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  v_cy,
                  @bridge.value(
                    @bridge.number(v_d) / @bridge.number(@bridge.value(2)),
                  ),
                ),
              ) -
              @bridge.number(v_h),
            ),
          ])
          let v_we : @bridge.V = @bridge.list([
            @bridge.value(
              @bridge.number(v_cx) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
            @bridge.value(@bridge.number(v_cy) - @bridge.number(v_h)),
          ])
          @bridge.invoke(v_poly, [
            @bridge.list([
              v_we,
              v_so,
              @bridge.list([
                @bridge.get(v_so, @bridge.text(@bridge.value(0))),
                @bridge.add(
                  @bridge.get(v_so, @bridge.text(@bridge.value(1))),
                  v_h,
                ),
              ]),
              @bridge.list([
                @bridge.get(v_we, @bridge.text(@bridge.value(0))),
                @bridge.add(
                  @bridge.get(v_we, @bridge.text(@bridge.value(1))),
                  v_h,
                ),
              ]),
            ]),
            v_left,
          ])
          |> ignore
          @bridge.invoke(v_poly, [
            @bridge.list([
              v_so,
              v_e,
              @bridge.list([
                @bridge.get(v_e, @bridge.text(@bridge.value(0))),
                @bridge.add(
                  @bridge.get(v_e, @bridge.text(@bridge.value(1))),
                  v_h,
                ),
              ]),
              @bridge.list([
                @bridge.get(v_so, @bridge.text(@bridge.value(0))),
                @bridge.add(
                  @bridge.get(v_so, @bridge.text(@bridge.value(1))),
                  v_h,
                ),
              ]),
            ]),
            v_right,
          ])
          |> ignore
          @bridge.invoke(v_poly, [@bridge.list([v_n, v_e, v_so, v_we]), v_roof])
          |> ignore
          @bridge.missing
        })
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("rgba(18,31,38,.32)"))
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(@bridge.value(7)) * @bridge.number(v_s),
            ),
          ),
          @bridge.add(
            v_y,
            @bridge.value(
              @bridge.number(@bridge.value(7)) * @bridge.number(v_s),
            ),
          ),
          @bridge.value(
            @bridge.number(
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_kind, @bridge.value("rack"))),
                ) {
                @bridge.value(38)
              } else {
                @bridge.value(48)
              },
            ) *
            @bridge.number(v_s),
          ),
          @bridge.value(@bridge.number(@bridge.value(13)) * @bridge.number(v_s)),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        if @bridge.truth(v_selected) {
          @bridge.put(v_context, "strokeStyle", @bridge.value("#f2d88a"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(
              @bridge.number(@bridge.value(3)) * @bridge.number(v_s),
            ),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "ellipse", [
            v_x,
            @bridge.add(
              v_y,
              @bridge.value(
                @bridge.number(@bridge.value(4)) * @bridge.number(v_s),
              ),
            ),
            @bridge.value(
              @bridge.number(
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_kind, @bridge.value("rack"))),
                  ) {
                  @bridge.value(43)
                } else {
                  @bridge.value(55)
                },
              ) *
              @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(17)) * @bridge.number(v_s),
            ),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("rack"))),
          ) {
          @bridge.invoke(v_prism, [
            v_x,
            v_y,
            @bridge.value(66),
            @bridge.value(34),
            @bridge.value(108),
            @bridge.value("#668f9b"),
            @bridge.value("#405866"),
            @bridge.value("#334b57"),
          ])
          |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#243b47"))
          |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#83bed0"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(
              @bridge.number(@bridge.value(1)) * @bridge.number(v_s),
            ),
          )
          |> ignore
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_1554 = true
          while true {
            if first_1554 {
              first_1554 = false
            } else {
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_i, @bridge.value(5), "<")),
              ) {
              break
            }
            let v_by : @bridge.V = @bridge.add(
              @bridge.value(
                @bridge.number(v_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(94)) * @bridge.number(v_s),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_i) * @bridge.number(@bridge.value(17)),
                  ),
                ) *
                @bridge.number(v_s),
              ),
            )
            @bridge.call(v_context, "fillRect", [
              @bridge.value(
                @bridge.number(v_x) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(26)) * @bridge.number(v_s),
                  ),
                ),
              ),
              v_by,
              @bridge.value(
                @bridge.number(@bridge.value(45)) * @bridge.number(v_s),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(10)) * @bridge.number(v_s),
              ),
            ])
            |> ignore
            @bridge.call(v_context, "strokeRect", [
              @bridge.value(
                @bridge.number(v_x) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(26)) * @bridge.number(v_s),
                  ),
                ),
              ),
              v_by,
              @bridge.value(
                @bridge.number(@bridge.value(45)) * @bridge.number(v_s),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(10)) * @bridge.number(v_s),
              ),
            ])
            |> ignore
            @bridge.put(
              v_context,
              "fillStyle",
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                ) {
                v_tone
              } else {
                @bridge.value("#62717d")
              },
            )
            |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "arc", [
              @bridge.value(
                @bridge.number(v_x) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(20)) * @bridge.number(v_s),
                  ),
                ),
              ),
              @bridge.add(
                v_by,
                @bridge.value(
                  @bridge.number(@bridge.value(5)) * @bridge.number(v_s),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(2.2)) * @bridge.number(v_s),
              ),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                @bridge.number(@bridge.value(2)),
              ),
            ])
            |> ignore
            @bridge.call(v_context, "fill", []) |> ignore
            @bridge.put(v_context, "fillStyle", @bridge.value("#243b47"))
            |> ignore
          }
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("terminal"))),
          ) {
          @bridge.invoke(v_prism, [
            v_x,
            v_y,
            @bridge.value(58),
            @bridge.value(24),
            @bridge.value(48),
            @bridge.value("#d4d3cc"),
            @bridge.value("#405866"),
            @bridge.value("#334b57"),
          ])
          |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#d9eef0"))
          |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#83bed0"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_s),
            ),
          )
          |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(21)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(40)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(34)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(22)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "strokeRect", [
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(21)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(40)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(34)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(22)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
          @bridge.put(v_context, "fillStyle", v_tone) |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(16)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(33)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(9)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(8)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(29)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fillRect", [
            v_x,
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(36)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(12)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("gateway"))),
          ) {
          @bridge.invoke(v_prism, [
            v_x,
            @bridge.add(
              v_y,
              @bridge.value(
                @bridge.number(@bridge.value(12)) * @bridge.number(v_s),
              ),
            ),
            @bridge.value(92),
            @bridge.value(58),
            @bridge.value(18),
            @bridge.value("#d4d3cc"),
            @bridge.value("#668f9b"),
            @bridge.value("#405866"),
          ])
          |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#f5f2e9"))
          |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#83bed0"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(
              @bridge.number(@bridge.value(9)) * @bridge.number(v_s),
            ),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_x,
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(38)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(39)) * @bridge.number(v_s),
            ),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.value("#e5b840"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.value(
              @bridge.number(@bridge.value(3)) * @bridge.number(v_s),
            ),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_x,
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(38)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(27)) * @bridge.number(v_s),
            ),
            @bridge.value(-@bridge.number(@bridge.value(0.7))),
            @bridge.value(2.2),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.put(v_context, "fillStyle", v_tone) |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_x,
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(38)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(7)) * @bridge.number(v_s),
            ),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
        } else {
          @bridge.invoke(v_prism, [
            v_x,
            v_y,
            @bridge.value(88),
            @bridge.value(40),
            @bridge.value(17),
            @bridge.value("#83bed0"),
            @bridge.value("#668f9b"),
            @bridge.value("#405866"),
          ])
          |> ignore
          @bridge.invoke(v_prism, [
            v_x,
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(35)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(40),
            @bridge.value(10),
            @bridge.value(38),
            @bridge.value("#d9eef0"),
            @bridge.value("#405866"),
            @bridge.value("#334b57"),
          ])
          |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#203944"))
          |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(15)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(61)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(27)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(17)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
          @bridge.put(v_context, "fillStyle", v_tone) |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(11)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(56)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(4)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(9)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.value(
              @bridge.number(v_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(4)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(52)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(4)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fillRect", [
            @bridge.add(
              v_x,
              @bridge.value(
                @bridge.number(@bridge.value(3)) * @bridge.number(v_s),
              ),
            ),
            @bridge.value(
              @bridge.number(v_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(58)) * @bridge.number(v_s),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(4)) * @bridge.number(v_s),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(11)) * @bridge.number(v_s),
            ),
          ])
          |> ignore
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(kind),
        @bridge.value(x),
        @bridge.value(y),
        @bridge.value(scale),
        @bridge.value(state),
        @bridge.value(selected),
      ],
    ),
  )
}

///|
fn spatial_scene_scale(width : Int32) -> Double {
  width.max(1).to_double() / 1400.0
}

///|
fn spatial_scene_hotspot_style(
  normalized_x : Double,
  normalized_y : Double,
  underground : Bool,
  width_percent : Double,
  height_percent : Double,
) -> Array[String] {
  let (left, top) = spatial_scene_anchor(
    100, 100, normalized_x, normalized_y, underground,
  )
  [
    "left: \{left}%",
    "top: \{top}%",
    "width: \{width_percent}%",
    "height: \{height_percent}%",
  ]
}

///|
fn spatial_scene_anchor(
  width : Int32,
  height : Int32,
  normalized_x : Double,
  normalized_y : Double,
  underground : Bool,
) -> (Double, Double) {
  let camera = spatial_scene_camera(underground)
  let north_x = 0.5
  let north_y = 0.30
  let east_x = north_x + (camera.east_x - camera.north_x) * 0.90
  let east_y = north_y + (east_x - north_x) * 2.0 / 3.0
  let west_x = north_x + (camera.west_x - camera.north_x) * 0.90
  let west_y = north_y + (north_x - west_x) * 2.0 / 3.0
  (
    (
      north_x +
      normalized_x * (east_x - north_x) +
      normalized_y * (west_x - north_x)
    ) *
    width.to_double(),
    (
      north_y +
      normalized_x * (east_y - north_y) +
      normalized_y * (west_y - north_y)
    ) *
    height.to_double(),
  )
}
