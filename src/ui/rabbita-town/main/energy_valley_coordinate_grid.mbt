///|
/// Keep the review grid readable at every camera scale without changing the
/// underlying 256×144 world coordinate system.
fn energy_valley_coordinate_grid_spacing(zoom : Double) -> Int32 {
  if zoom < 0.26 {
    32
  } else if zoom < 0.75 {
    16
  } else {
    8
  }
}

///|
/// Draw a quiet isometric coordinate grid over the current map. The grid is a
/// review aid only: roads, buildings, hit testing, and world state remain the
/// same. Major intersections carry sparse `x,y` labels.
fn golden_draw_energy_valley_coordinate_grid(
  context : @dom.CanvasRenderingContext2D,
  camera_x : Double,
  camera_y : Double,
  zoom : Double,
  viewport_width : Int32,
  viewport_height : Int32,
  spacing : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_camera_x : @bridge.V,
        v_camera_y : @bridge.V,
        v_zoom : @bridge.V,
        v_width : @bridge.V,
        v_height : @bridge.V,
        v_spacing : @bridge.V,
      ) => {
        let v_screen : @bridge.V = @bridge.value((
          v_x : @bridge.V,
          v_y : @bridge.V,
        ) => {
          @bridge.list([
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_x) - @bridge.number(v_y),
                          ),
                        ) *
                        @bridge.number(@bridge.value(32)),
                      ),
                    ) -
                    @bridge.number(v_camera_x),
                  ),
                ) *
                @bridge.number(v_zoom),
              ),
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.add(v_x, v_y)) *
                        @bridge.number(@bridge.value(16)),
                      ),
                    ) -
                    @bridge.number(v_camera_y),
                  ),
                ) *
                @bridge.number(v_zoom),
              ),
              @bridge.value(
                @bridge.number(v_height) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ])
        })
        let v_trace : @bridge.V = @bridge.value((
          v_start : @bridge.V,
          v_end : @bridge.V,
        ) => {
          let v_a : @bridge.V = @bridge.invoke(v_screen, [
            @bridge.get(v_start, @bridge.text(@bridge.value(0))),
            @bridge.get(v_start, @bridge.text(@bridge.value(1))),
          ])
          let v_b : @bridge.V = @bridge.invoke(v_screen, [
            @bridge.get(v_end, @bridge.text(@bridge.value(0))),
            @bridge.get(v_end, @bridge.text(@bridge.value(1))),
          ])
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(v_a, @bridge.text(@bridge.value(0))),
            @bridge.get(v_a, @bridge.text(@bridge.value(1))),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.get(v_b, @bridge.text(@bridge.value(0))),
            @bridge.get(v_b, @bridge.text(@bridge.value(1))),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.missing
        })
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineWidth", @bridge.value(1)) |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        {
          let mut v_x : @bridge.V = @bridge.value(0)
          let mut first_498 = true
          while true {
            if first_498 {
              first_498 = false
            } else {
              ({
                v_x = @bridge.add(v_x, v_spacing)
                v_x
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_x, @bridge.value(256), "<=")),
              ) {
              break
            }
            @bridge.put(
              v_context,
              "strokeStyle",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.number(v_x) % @bridge.number(@bridge.value(32)),
                      ),
                      @bridge.value(0),
                    ),
                  ),
                ) {
                @bridge.value("rgba(35,58,51,0.14)")
              } else {
                @bridge.value("rgba(35,58,51,0.065)")
              },
            )
            |> ignore
            @bridge.invoke(v_trace, [
              @bridge.list([v_x, @bridge.value(0)]),
              @bridge.list([v_x, @bridge.value(144)]),
            ])
            |> ignore
          }
        }
        {
          let mut v_y : @bridge.V = @bridge.value(0)
          let mut first_670 = true
          while true {
            if first_670 {
              first_670 = false
            } else {
              ({
                v_y = @bridge.add(v_y, v_spacing)
                v_y
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_y, @bridge.value(144), "<=")),
              ) {
              break
            }
            @bridge.put(
              v_context,
              "strokeStyle",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.number(v_y) % @bridge.number(@bridge.value(32)),
                      ),
                      @bridge.value(0),
                    ),
                  ),
                ) {
                @bridge.value("rgba(35,58,51,0.14)")
              } else {
                @bridge.value("rgba(35,58,51,0.065)")
              },
            )
            |> ignore
            @bridge.invoke(v_trace, [
              @bridge.list([@bridge.value(0), v_y]),
              @bridge.list([@bridge.value(256), v_y]),
            ])
            |> ignore
          }
        }
        @bridge.put(
          v_context,
          "font",
          @bridge.value("700 9px ui-monospace, SFMono-Regular, monospace"),
        )
        |> ignore
        @bridge.put(v_context, "textAlign", @bridge.value("center")) |> ignore
        @bridge.put(v_context, "textBaseline", @bridge.value("middle"))
        |> ignore
        {
          let mut v_x : @bridge.V = @bridge.value(0)
          let mut first_977 = true
          while true {
            if first_977 {
              first_977 = false
            } else {
              ({
                v_x = @bridge.add(v_x, @bridge.value(64))
                v_x
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_x, @bridge.value(256), "<=")),
              ) {
              break
            }
            let mut v_y : @bridge.V = @bridge.value(0)
            let mut first_1018 = true
            while true {
              if first_1018 {
                first_1018 = false
              } else {
                ({
                  v_y = @bridge.add(v_y, @bridge.value(64))
                  v_y
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_y, @bridge.value(144), "<=")),
                ) {
                break
              }
              let v_point : @bridge.V = @bridge.invoke(v_screen, [v_x, v_y])
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                            @bridge.value(28),
                            "<",
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(
                                v_point,
                                @bridge.text(@bridge.value(0)),
                              ),
                              @bridge.value(
                                @bridge.number(v_width) -
                                @bridge.number(@bridge.value(28)),
                              ),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                            @bridge.value(18),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                          @bridge.value(
                            @bridge.number(v_height) -
                            @bridge.number(@bridge.value(18)),
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                continue
              }
              let v_label : @bridge.V = @bridge.value(
                "" + @bridge.text(v_x) + "," + @bridge.text(v_y) + "",
              )
              let v_label_width : @bridge.V = @bridge.add(
                @bridge.get(
                  @bridge.call(v_context, "measureText", [v_label]),
                  "width",
                ),
                @bridge.value(8),
              )
              @bridge.put(
                v_context,
                "fillStyle",
                @bridge.value("rgba(246,243,232,0.78)"),
              )
              |> ignore
              @bridge.call(v_context, "fillRect", [
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                  ) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_label_width) /
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                  ) -
                  @bridge.number(@bridge.value(7)),
                ),
                v_label_width,
                @bridge.value(14),
              ])
              |> ignore
              @bridge.put(
                v_context,
                "fillStyle",
                @bridge.value("rgba(34,52,47,0.78)"),
              )
              |> ignore
              @bridge.call(v_context, "fillText", [
                v_label,
                @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                @bridge.add(
                  @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                  @bridge.value(0.5),
                ),
              ])
              |> ignore
            }
          }
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(camera_x),
        @bridge.value(camera_y),
        @bridge.value(zoom),
        @bridge.value(viewport_width),
        @bridge.value(viewport_height),
        @bridge.value(spacing),
      ],
    ),
  )
}
