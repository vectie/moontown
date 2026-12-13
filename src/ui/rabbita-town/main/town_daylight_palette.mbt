///|
/// Presentation palette only. Terrain classes and calibrated coordinates are
/// still the authority; greens share one base so cells do not read as a mosaic.
fn town_daylight_color(role : String) -> String {
  match role {
    "water" => "#319fc8"
    "shallow" => "#67cfce"
    "deep" => "#226f9e"
    "path" => "#eeddb8"
    "leaf" => "#286147"
    "paper" => "#fff3d9"
    "pink" => "#f2a7ae"
    "yellow" => "#f8d86a"
    _ => "#abd85e"
  }
}

///|
fn town_paint_daylight_ground(
  c : @dom.CanvasRenderingContext2D,
  terrain : String,
  sx : Double,
  sy : Double,
  zoom : Double,
  x : Int32,
  y : Int32,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_c : @bridge.V,
      v_terrain : @bridge.V,
      v_sx : @bridge.V,
      v_sy : @bridge.V,
      v_z : @bridge.V,
      v_x : @bridge.V,
      v_y : @bridge.V,
    ) => {
      let v_camera : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyCamera",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_camera, "livingRoom"))),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("grass"),
                      @bridge.value("meadow"),
                      @bridge.value("field"),
                      @bridge.value("forest"),
                      @bridge.value("wetland"),
                    ]),
                    "includes",
                    [v_terrain],
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_light : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sin", [
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_x) * @bridge.number(@bridge.value(0.061)),
                ),
                @bridge.value(
                  @bridge.number(v_y) * @bridge.number(@bridge.value(0.029)),
                ),
              ),
            ]),
          ) *
          @bridge.number(@bridge.value(3.5)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "sin", [
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_y) * @bridge.number(@bridge.value(0.047)),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_x) * @bridge.number(@bridge.value(0.019)),
                  ),
                ),
              ),
            ]),
          ) *
          @bridge.number(@bridge.value(2.5)),
        ),
      )
      let v_wet : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.equal(v_terrain, @bridge.value("wetland"))),
        ) {
        @bridge.value(5)
      } else {
        @bridge.value(0)
      }
      @bridge.put(
        v_c,
        "fillStyle",
        @bridge.value(
          "rgb(" +
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(@bridge.add(@bridge.value(171), v_light)) -
                @bridge.number(v_wet),
              ),
            ]),
          ) +
          "," +
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.value(
                @bridge.number(@bridge.add(@bridge.value(216), v_light)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_wet) * @bridge.number(@bridge.value(0.4)),
                  ),
                ),
              ),
            ]),
          ) +
          "," +
          @bridge.text(
            @bridge.call(@bridge.global("Math"), "round", [
              @bridge.add(@bridge.add(@bridge.value(94), v_light), v_wet),
            ]),
          ) +
          ")",
        ),
      )
      |> ignore
      @bridge.call(v_c, "fill", []) |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(@bridge.compare(v_z, @bridge.value(0.8), ">")),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_x) *
                          @bridge.number(@bridge.value(13)),
                        ),
                        @bridge.value(
                          @bridge.number(v_y) *
                          @bridge.number(@bridge.value(17)),
                        ),
                      ),
                    ) %
                    @bridge.number(@bridge.value(19)),
                  ),
                  @bridge.value(0),
                ),
              )
            },
          ),
        ) {
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "clip", []) |> ignore
        @bridge.put(v_c, "strokeStyle", @bridge.value("rgba(243,240,186,.34)"))
        |> ignore
        @bridge.put(
          v_c,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.6),
            @bridge.value(
              @bridge.number(v_z) * @bridge.number(@bridge.value(0.65)),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "moveTo", [
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(3)) * @bridge.number(v_z),
              ),
            ),
          ),
          v_sy,
        ])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(4)) * @bridge.number(v_z),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "moveTo", [
          @bridge.add(v_sx, v_z),
          @bridge.add(v_sy, v_z),
        ])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
            ),
          ),
          @bridge.value(@bridge.number(v_sy) - @bridge.number(v_z)),
        ])
        |> ignore
        @bridge.call(v_c, "stroke", []) |> ignore
        @bridge.call(v_c, "restore", []) |> ignore
      }
      return @bridge.value(true)
    }),
    [
      @bridge.value(c),
      @bridge.value(terrain),
      @bridge.value(sx),
      @bridge.value(sy),
      @bridge.value(zoom),
      @bridge.value(x),
      @bridge.value(y),
    ],
  ).cast()
}
