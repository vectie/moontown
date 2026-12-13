///|
/// A short ground-level path joins each accepted roadside lot to its nearest
/// reviewed street. It is decoration, never a fabricated navigation edge.
/// Draw before the street pass so the path terminates cleanly at the sidewalk.
fn town_scene_draw_lot_access(
  context : @dom.CanvasRenderingContext2D,
  x : Double,
  y : Double,
  camera_x : Double,
  camera_y : Double,
  zoom : Double,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_x : @bridge.V,
        v_y : @bridge.V,
        v_camera_x : @bridge.V,
        v_camera_y : @bridge.V,
        v_zoom : @bridge.V,
        v_width : @bridge.V,
        v_height : @bridge.V,
      ) => {
        let v_graph : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyCartoonRoadGraph",
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_graph, "edges"),
                ]),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let mut v_nearest : @bridge.V = @bridge.null_value
        let mut v_distance : @bridge.V = @bridge.value(49)
        for item_216 in @bridge.entries(@bridge.get(v_graph, "edges")) {
          let v_edge : @bridge.V = item_216
          let mut v_i : @bridge.V = @bridge.value(1)
          let mut first_254 = true
          while true {
            if first_254 {
              first_254 = false
            } else {
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_i,
                    @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let v_a : @bridge.V = @bridge.call(
              @bridge.get(
                @bridge.get(v_edge, "pathMillis"),
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
              "map",
              [
                @bridge.value((v_v : @bridge.V) => {
                  @bridge.value(
                    @bridge.number(v_v) / @bridge.number(@bridge.value(1000)),
                  )
                }),
              ],
            )
            let v_b : @bridge.V = @bridge.call(
              @bridge.get(@bridge.get(v_edge, "pathMillis"), @bridge.text(v_i)),
              "map",
              [
                @bridge.value((v_v : @bridge.V) => {
                  @bridge.value(
                    @bridge.number(v_v) / @bridge.number(@bridge.value(1000)),
                  )
                }),
              ],
            )
            let v_dx : @bridge.V = @bridge.value(
              @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(0)))) -
              @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(0)))),
            )
            let v_dy : @bridge.V = @bridge.value(
              @bridge.number(@bridge.get(v_b, @bridge.text(@bridge.value(1)))) -
              @bridge.number(@bridge.get(v_a, @bridge.text(@bridge.value(1)))),
            )
            let v_length2 : @bridge.V = @bridge.add(
              @bridge.value(@bridge.number(v_dx) * @bridge.number(v_dx)),
              @bridge.value(@bridge.number(v_dy) * @bridge.number(v_dy)),
            )
            let v_t : @bridge.V = if @bridge.truth(v_length2) {
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.value(1),
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_x) -
                              @bridge.number(
                                @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                              ),
                            ),
                          ) *
                          @bridge.number(v_dx),
                        ),
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_y) -
                              @bridge.number(
                                @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                              ),
                            ),
                          ) *
                          @bridge.number(v_dy),
                        ),
                      ),
                    ) /
                    @bridge.number(v_length2),
                  ),
                ]),
              ])
            } else {
              @bridge.value(0)
            }
            let v_p : @bridge.V = @bridge.list([
              @bridge.add(
                @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                @bridge.value(@bridge.number(v_t) * @bridge.number(v_dx)),
              ),
              @bridge.add(
                @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                @bridge.value(@bridge.number(v_t) * @bridge.number(v_dy)),
              ),
            ])
            let v_d : @bridge.V = @bridge.add(
              @bridge.call(@bridge.global("Math"), "pow", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                  ) -
                  @bridge.number(v_x),
                ),
                @bridge.value(2),
              ]),
              @bridge.call(@bridge.global("Math"), "pow", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                  ) -
                  @bridge.number(v_y),
                ),
                @bridge.value(2),
              ]),
            )
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_d, v_distance, "<")),
              ) {
              ({
                v_distance = v_d
                v_distance
              })
              |> ignore
              ({
                v_nearest = v_p
                v_nearest
              })
              |> ignore
            }
          }
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_nearest))) {
          return @bridge.missing
        }
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.call(v_context, "transform", [
          @bridge.value(
            @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(32)))) *
            @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(@bridge.number(v_camera_x) * @bridge.number(v_zoom)),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_height) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(@bridge.number(v_camera_y) * @bridge.number(v_zoom)),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "rect", [
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(256),
          @bridge.value(144),
        ])
        |> ignore
        @bridge.call(v_context, "clip", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("butt")) |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [v_x, v_y]) |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.get(v_nearest, @bridge.text(@bridge.value(0))),
          @bridge.get(v_nearest, @bridge.text(@bridge.value(1))),
        ])
        |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(123,136,106,0.35)"),
        )
        |> ignore
        @bridge.put(v_context, "lineWidth", @bridge.value(0.65)) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#e9e1ce"))
        |> ignore
        @bridge.put(v_context, "lineWidth", @bridge.value(0.52)) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(x),
        @bridge.value(y),
        @bridge.value(camera_x),
        @bridge.value(camera_y),
        @bridge.value(zoom),
        @bridge.value(viewport_width),
        @bridge.value(viewport_height),
      ],
    ),
  )
}
