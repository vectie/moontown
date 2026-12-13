///|
/// src/ui/landmark-studio/web/region-geometry.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_project : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_geo : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_register : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bounds : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bake_axes : Ref[@bridge.V] = Ref(@bridge.missing)
  v_register.val = @bridge.value((v_block : @bridge.V, v_anchors : @bridge.V) => {
    let v_e : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_s : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_438 : @bridge.V = @bridge.get(v_block, "base")
    let v_lon : @bridge.V = @bridge.get(group_438, "0")
    let v_lat : @bridge.V = @bridge.get(group_438, "1")
    let v_sx : @bridge.V = @bridge.get(group_438, "2")
    let v_sy : @bridge.V = @bridge.get(group_438, "3")
    if @bridge.truth(v_lon) {
      let group_493 : @bridge.V = @bridge.invoke(v_geo.val, [
        @bridge.list([v_lon, v_lat]),
      ])
      let v_e : @bridge.V = @bridge.get(group_493, "0")
      let v_s : @bridge.V = @bridge.get(group_493, "1")
      return @bridge.value((arg_0 : @bridge.V) => {
        let group_530 : @bridge.V = arg_0
        let v_x : @bridge.V = @bridge.get(group_530, "0")
        let v_y : @bridge.V = @bridge.get(group_530, "1")
        @bridge.list([
          @bridge.add(
            v_e,
            @bridge.value(@bridge.number(v_x) * @bridge.number(v_sx)),
          ),
          @bridge.add(
            v_s,
            @bridge.value(@bridge.number(v_y) * @bridge.number(v_sy)),
          ),
        ])
      })
    }
    let v_frame : @bridge.V = @bridge.get(
      @bridge.get(v_anchors, "registration"),
      @bridge.text(@bridge.get(v_block, "key")),
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_frame))) {
      return @bridge.throw_error(
        @bridge.invoke(@bridge.global("Error"), [
          @bridge.add(
            @bridge.value("Missing project registration: "),
            @bridge.get(v_block, "key"),
          ),
        ]),
      )
    }
    let group_698 : @bridge.V = @bridge.get(v_frame, "matrix")
    let v_a : @bridge.V = @bridge.get(group_698, "0")
    let v_b : @bridge.V = @bridge.get(group_698, "1")
    v_e.val = @bridge.get(group_698, "2")
    v_s.val = @bridge.get(group_698, "3")
    return @bridge.value((arg_0 : @bridge.V) => {
      let group_736 : @bridge.V = arg_0
      let v_x : @bridge.V = @bridge.get(group_736, "0")
      let v_y : @bridge.V = @bridge.get(group_736, "1")
      @bridge.list([
        @bridge.value(
          @bridge.number(
            @bridge.add(
              v_e.val,
              @bridge.value(@bridge.number(v_a) * @bridge.number(v_x)),
            ),
          ) -
          @bridge.number(
            @bridge.value(@bridge.number(v_b) * @bridge.number(v_y)),
          ),
        ),
        @bridge.add(
          @bridge.add(
            v_s.val,
            @bridge.value(@bridge.number(v_b) * @bridge.number(v_x)),
          ),
          @bridge.value(@bridge.number(v_a) * @bridge.number(v_y)),
        ),
      ])
    })
  })
  v_bounds.val = @bridge.value((v_points : @bridge.V) => {
    let mut v_left : @bridge.V = @bridge.global("Infinity")
    let mut v_top : @bridge.V = @bridge.global("Infinity")
    let mut v_right : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.global("Infinity")),
    )
    let mut v_bottom : @bridge.V = @bridge.value(
      -@bridge.number(@bridge.global("Infinity")),
    )
    for item_912 in @bridge.entries(v_points) {
      let group_923 : @bridge.V = item_912
      let v_x : @bridge.V = @bridge.get(group_923, "0")
      let v_y : @bridge.V = @bridge.get(group_923, "1")
      ({
        v_left = @bridge.call(@bridge.global("Math"), "min", [v_left, v_x])
        v_left
      })
      |> ignore
      ({
        v_right = @bridge.call(@bridge.global("Math"), "max", [v_right, v_x])
        v_right
      })
      |> ignore
      ({
        v_top = @bridge.call(@bridge.global("Math"), "min", [v_top, v_y])
        v_top
      })
      |> ignore
      ({
        v_bottom = @bridge.call(@bridge.global("Math"), "max", [v_bottom, v_y])
        v_bottom
      })
      |> ignore
    }
    return @bridge.object([
      ("left", v_left),
      ("top", v_top),
      ("right", v_right),
      ("bottom", v_bottom),
      (
        "x",
        @bridge.value(
          @bridge.number(@bridge.add(v_left, v_right)) /
          @bridge.number(@bridge.value(2)),
        ),
      ),
      (
        "y",
        @bridge.value(
          @bridge.number(@bridge.add(v_top, v_bottom)) /
          @bridge.number(@bridge.value(2)),
        ),
      ),
    ])
  })
  v_bake_axes.val = @bridge.value((v_east : @bridge.V, v_south : @bridge.V) => {
    let v_tile_axis : Ref[@bridge.V] = Ref(@bridge.missing)
    v_tile_axis.val = @bridge.value((v_axis : @bridge.V) => {
      let group_1306 : @bridge.V = @bridge.invoke(v_project.val, [v_axis])
      let v_u : @bridge.V = @bridge.get(group_1306, "0")
      let v_v : @bridge.V = @bridge.get(group_1306, "1")
      return @bridge.list([
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(v_v) / @bridge.number(@bridge.value(16)),
              ),
              @bridge.value(
                @bridge.number(v_u) / @bridge.number(@bridge.value(32)),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_v) / @bridge.number(@bridge.value(16)),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_u) / @bridge.number(@bridge.value(32)),
                ),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ])
    })
    return @bridge.object([
      ("east", @bridge.invoke(v_tile_axis.val, [v_east])),
      ("south", @bridge.invoke(v_tile_axis.val, [v_south])),
      ("elevation", @bridge.get(v_camera.val, "up")),
    ])
  })
  v_camera.val = @bridge.object([
    (
      "east",
      @bridge.list([
        @bridge.value(0.965926),
        @bridge.value(-@bridge.number(@bridge.value(0.194114))),
      ]),
    ),
    ("south", @bridge.list([@bridge.value(0.258819), @bridge.value(0.724444)])),
    ("up", @bridge.value(0.661438)),
  ])
  v_project.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_202 : @bridge.V = arg_0
    let v_e : @bridge.V = @bridge.get(group_202, "0")
    let v_s : @bridge.V = @bridge.get(group_202, "1")
    @bridge.list([
      @bridge.add(
        @bridge.value(
          @bridge.number(v_e) *
          @bridge.number(
            @bridge.get(
              @bridge.get(v_camera.val, "east"),
              @bridge.text(@bridge.value(0)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(v_s) *
          @bridge.number(
            @bridge.get(
              @bridge.get(v_camera.val, "south"),
              @bridge.text(@bridge.value(0)),
            ),
          ),
        ),
      ),
      @bridge.add(
        @bridge.value(
          @bridge.number(v_e) *
          @bridge.number(
            @bridge.get(
              @bridge.get(v_camera.val, "east"),
              @bridge.text(@bridge.value(1)),
            ),
          ),
        ),
        @bridge.value(
          @bridge.number(v_s) *
          @bridge.number(
            @bridge.get(
              @bridge.get(v_camera.val, "south"),
              @bridge.text(@bridge.value(1)),
            ),
          ),
        ),
      ),
    ])
  })
  v_geo.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_325 : @bridge.V = arg_0
    let v_lon : @bridge.V = @bridge.get(group_325, "0")
    let v_lat : @bridge.V = @bridge.get(group_325, "1")
    @bridge.list([
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_lon) - @bridge.number(@bridge.value(116.2)),
          ),
        ) *
        @bridge.number(@bridge.value(85130)),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(40.2)) - @bridge.number(v_lat),
          ),
        ) *
        @bridge.number(@bridge.value(111045)),
      ),
    ])
  })
  let v_centre : @bridge.V = @bridge.value((v_r : @bridge.V) => {
    let v_b : @bridge.V = @bridge.invoke(v_bounds.val, [v_r])
    return @bridge.list([@bridge.get(v_b, "x"), @bridge.get(v_b, "y")])
  })
  @bridge.object([
    ("camera", v_camera.val),
    ("project", v_project.val),
    ("geo", v_geo.val),
    ("register", v_register.val),
    ("bounds", v_bounds.val),
    ("centre", v_centre),
    ("bakeAxes", v_bake_axes.val),
  ])
}
