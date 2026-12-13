///|
/// Deterministic public-realm placement rules. These functions deliberately
/// consume the typed Wenyu terrain/road facts without mutating them: visual
/// detail follows the authored geography instead of inventing a second map.
fn golden_public_realm_is_night(hour : Double) -> Bool {
  hour < 6.5 || hour >= 18.5
}

///|
fn golden_public_realm_streetlight_at(
  seed : Int32,
  x : Int32,
  y : Int32,
  terrain : String,
  road_mask : Int32,
  major : Bool,
) -> Bool {
  terrain == "road" &&
  road_mask != 0 &&
  energy_valley_variation(seed, x, y, 701, if major { 7 } else { 11 }) == 0
}

///|
fn golden_public_realm_street_tree_at(
  seed : Int32,
  x : Int32,
  y : Int32,
  terrain : String,
  road_mask : Int32,
) -> Bool {
  terrain == "road" &&
  road_mask != 0 &&
  energy_valley_variation(seed, x, y, 709, 17) == 0
}

///|
/// Returns 0 for no plaza furniture, 1 for a bench, and 2 for a planter.
fn golden_public_realm_plaza_feature(
  seed : Int32,
  x : Int32,
  y : Int32,
  terrain : String,
  occupied : Bool,
) -> Int32 {
  if terrain != "plaza" || occupied {
    return 0
  }
  let roll = energy_valley_variation(seed, x, y, 719, 67)
  if roll == 0 {
    1
  } else if roll == 1 {
    2
  } else {
    0
  }
}

///|
fn golden_public_realm_promenade_district(district : String) -> Bool {
  district == "civic-core" ||
  district == "lake-learning" ||
  district == "lake-exchange" ||
  district == "east-river" ||
  district == "south-showcase"
}

///|
/// The returned mask uses N/E/S/W bits 1/2/4/8 and traces only shore edges
/// that touch authored water. This makes the boardwalk conform to the Wenyu
/// river/lake outline instead of cutting a decorative curve across the map.
fn golden_public_realm_boardwalk_mask(
  terrain : String,
  district : String,
  north : String,
  east : String,
  south : String,
  west : String,
) -> Int32 {
  if terrain == "water" ||
    terrain == "road" ||
    terrain == "bridge" ||
    terrain == "void" ||
    !golden_public_realm_promenade_district(district) {
    return 0
  }
  let mut mask = 0
  if north == "water" {
    mask = mask | 1
  }
  if east == "water" {
    mask = mask | 2
  }
  if south == "water" {
    mask = mask | 4
  }
  if west == "water" {
    mask = mask | 8
  }
  mask
}

///|
fn golden_public_realm_side(
  seed : Int32,
  x : Int32,
  y : Int32,
  salt : Int32,
) -> Int32 {
  if energy_valley_variation(seed, x, y, salt, 2) == 0 {
    -1
  } else {
    1
  }
}

///|
fn golden_draw_public_streetlight(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  road_mask : Int32,
  side : Int32,
  night : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_mask : @bridge.V,
        v_side : @bridge.V,
        v_night : @bridge.V,
      ) => {
        let v_spacing : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(3),
            @bridge.value(
              @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
            ),
          ],
        )
        let v_ox : @bridge.V = @bridge.value(
          @bridge.number(v_spacing) * @bridge.number(v_side),
        )
        let mut v_oy : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_spacing) * @bridge.number(@bridge.value(0.42)),
            ),
          ) *
          @bridge.number(v_side),
        )
        if @bridge.truth(@bridge.value(@bridge.equal(v_mask, @bridge.value(5)))) {
          ({
            v_oy = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_spacing))) *
                  @bridge.number(@bridge.value(0.42)),
                ),
              ) *
              @bridge.number(v_side),
            )
            v_oy
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mask, @bridge.value(10))),
          ) {
          ({
            v_oy = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_spacing) *
                  @bridge.number(@bridge.value(0.42)),
                ),
              ) *
              @bridge.number(v_side),
            )
            v_oy
          })
          |> ignore
        }
        let v_x : @bridge.V = @bridge.add(v_sx, v_ox)
        let v_y : @bridge.V = @bridge.add(v_sy, v_oy)
        let v_pole : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(4),
          @bridge.value(
            @bridge.number(@bridge.value(14)) * @bridge.number(v_zoom),
          ),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(49,53,57,0.96)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.8),
            @bridge.value(
              @bridge.number(@bridge.value(1.5)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [v_x, v_y]) |> ignore
        @bridge.call(v_context, "lineTo", [
          v_x,
          @bridge.value(@bridge.number(v_y) - @bridge.number(v_pole)),
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
                ),
              ) *
              @bridge.number(v_side),
            ),
          ),
          @bridge.value(@bridge.number(v_y) - @bridge.number(v_pole)),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          if @bridge.truth(v_night) {
            @bridge.value("#ffd47c")
          } else {
            @bridge.value("#e8e2cf")
          },
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
                ),
              ) *
              @bridge.number(v_side),
            ),
          ),
          @bridge.value(@bridge.number(v_y) - @bridge.number(v_pole)),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1.1),
            @bridge.value(
              @bridge.number(@bridge.value(2.2)) * @bridge.number(v_zoom),
            ),
          ]),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        if @bridge.truth(v_night) {
          let v_glow : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(5),
            @bridge.value(
              @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
            ),
          ])
          let v_gx : @bridge.V = @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
                ),
              ) *
              @bridge.number(v_side),
            ),
          )
          let v_gy : @bridge.V = @bridge.value(
            @bridge.number(v_y) - @bridge.number(v_pole),
          )
          let v_gradient : @bridge.V = @bridge.call(
            v_context,
            "createRadialGradient",
            [v_gx, v_gy, @bridge.value(0), v_gx, v_gy, v_glow],
          )
          @bridge.call(v_gradient, "addColorStop", [
            @bridge.value(0),
            @bridge.value("rgba(255,211,118,0.72)"),
          ])
          |> ignore
          @bridge.call(v_gradient, "addColorStop", [
            @bridge.value(1),
            @bridge.value("rgba(255,211,118,0)"),
          ])
          |> ignore
          @bridge.put(v_context, "fillStyle", v_gradient) |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_gx,
            v_gy,
            v_glow,
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(road_mask),
        @bridge.value(side),
        @bridge.value(night),
      ],
    ),
  )
}

///|
fn golden_draw_public_street_tree(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  road_mask : Int32,
  side : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_mask : @bridge.V,
        v_side : @bridge.V,
      ) => {
        let v_spacing : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(3.5),
            @bridge.value(
              @bridge.number(@bridge.value(10)) * @bridge.number(v_zoom),
            ),
          ],
        )
        let v_ox : @bridge.V = @bridge.value(
          @bridge.number(v_spacing) * @bridge.number(v_side),
        )
        let mut v_oy : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_spacing) * @bridge.number(@bridge.value(0.42)),
            ),
          ) *
          @bridge.number(v_side),
        )
        if @bridge.truth(@bridge.value(@bridge.equal(v_mask, @bridge.value(5)))) {
          ({
            v_oy = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(-@bridge.number(v_spacing))) *
                  @bridge.number(@bridge.value(0.42)),
                ),
              ) *
              @bridge.number(v_side),
            )
            v_oy
          })
          |> ignore
        }
        let v_x : @bridge.V = @bridge.add(v_sx, v_ox)
        let v_y : @bridge.V = @bridge.add(v_sy, v_oy)
        let v_trunk : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(2.8),
          @bridge.value(
            @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
          ),
        ])
        let v_crown : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1.8),
          @bridge.value(
            @bridge.number(@bridge.value(6.5)) * @bridge.number(v_zoom),
          ),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(18,39,24,0.18)"),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          @bridge.add(v_x, @bridge.value(2)),
          @bridge.add(v_y, @bridge.value(1)),
          v_crown,
          @bridge.value(
            @bridge.number(v_crown) * @bridge.number(@bridge.value(0.42)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#6f4a2c"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.8),
            @bridge.value(
              @bridge.number(@bridge.value(1.5)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [v_x, v_y]) |> ignore
        @bridge.call(v_context, "lineTo", [
          v_x,
          @bridge.value(@bridge.number(v_y) - @bridge.number(v_trunk)),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#4e9a57")) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          v_x,
          @bridge.value(@bridge.number(v_y) - @bridge.number(v_trunk)),
          v_crown,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(130,190,103,0.72)"),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          @bridge.value(
            @bridge.number(v_x) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_crown) * @bridge.number(@bridge.value(0.28)),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_y) - @bridge.number(v_trunk)),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_crown) * @bridge.number(@bridge.value(0.3)),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_crown) * @bridge.number(@bridge.value(0.54)),
          ),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(road_mask),
        @bridge.value(side),
      ],
    ),
  )
}

///|
fn golden_draw_public_bench(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  orientation : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_orientation : @bridge.V,
      ) => {
        let v_width : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(4.5),
          @bridge.value(
            @bridge.number(@bridge.value(13)) * @bridge.number(v_zoom),
          ),
        ])
        let v_rise : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1.4),
          @bridge.value(
            @bridge.number(@bridge.value(4)) * @bridge.number(v_zoom),
          ),
        ])
        let v_slope : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.compare(v_orientation, @bridge.value(0), ">")),
          ) {
          @bridge.value(0.42)
        } else {
          @bridge.value(-@bridge.number(@bridge.value(0.42)))
        }
        let v_ax : @bridge.V = @bridge.value(
          @bridge.number(v_sx) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        let v_ay : @bridge.V = @bridge.value(
          @bridge.number(v_sy) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_width) * @bridge.number(v_slope)),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        let v_bx : @bridge.V = @bridge.add(
          v_sx,
          @bridge.value(
            @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
          ),
        )
        let v_by : @bridge.V = @bridge.add(
          v_sy,
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_width) * @bridge.number(v_slope)),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#81532f"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1.5),
            @bridge.value(
              @bridge.number(@bridge.value(3.2)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [
          v_ax,
          @bridge.value(@bridge.number(v_ay) - @bridge.number(v_rise)),
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          v_bx,
          @bridge.value(@bridge.number(v_by) - @bridge.number(v_rise)),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#47392e"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.7),
            @bridge.value(
              @bridge.number(@bridge.value(1.2)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        for
          item_630 in @bridge.entries(
            @bridge.list([@bridge.value(0.2), @bridge.value(0.8)]),
          ) {
          let v_t : @bridge.V = item_630
          let v_x : @bridge.V = @bridge.add(
            v_ax,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_bx) - @bridge.number(v_ax)),
              ) *
              @bridge.number(v_t),
            ),
          )
          let v_y : @bridge.V = @bridge.add(
            v_ay,
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_by) - @bridge.number(v_ay)),
              ) *
              @bridge.number(v_t),
            ),
          )
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            v_x,
            @bridge.value(@bridge.number(v_y) - @bridge.number(v_rise)),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            v_x,
            @bridge.add(
              v_y,
              @bridge.value(
                @bridge.number(v_rise) * @bridge.number(@bridge.value(0.75)),
              ),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(orientation),
      ],
    ),
  )
}

///|
fn golden_draw_public_planter(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
      ) => {
        let v_radius : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(2),
          @bridge.value(
            @bridge.number(@bridge.value(5.5)) * @bridge.number(v_zoom),
          ),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#8e7561")) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          v_sx,
          v_sy,
          v_radius,
          @bridge.value(
            @bridge.number(v_radius) * @bridge.number(@bridge.value(0.5)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#4f8d4d")) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          v_sx,
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_radius) * @bridge.number(@bridge.value(0.65)),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_radius) * @bridge.number(@bridge.value(0.75)),
          ),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#f4c65e")) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(v_radius) * @bridge.number(@bridge.value(0.25)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_radius) * @bridge.number(@bridge.value(0.95)),
              ),
            ),
          ),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.7),
            @bridge.value(
              @bridge.number(v_radius) * @bridge.number(@bridge.value(0.22)),
            ),
          ]),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
      ],
    ),
  )
}

///|
fn golden_public_realm_boardwalk_casing_width(zoom : Double) -> Double {
  let scaled = 8.0 * zoom
  if scaled < 0.8 {
    0.8
  } else {
    scaled
  }
}

///|
fn golden_public_realm_boardwalk_deck_width(zoom : Double) -> Double {
  let scaled = 6.0 * zoom
  if scaled < 0.5 {
    0.5
  } else {
    scaled
  }
}

///|
fn golden_public_realm_boardwalk_shadow_offset(zoom : Double) -> Double {
  let scaled = 2.0 * zoom
  if scaled < 0.25 {
    0.25
  } else {
    scaled
  }
}

///|
fn golden_draw_public_boardwalk_scaled(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  edge_mask : Int32,
  casing_width : Double,
  deck_width : Double,
  shadow_offset : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_mask : @bridge.V,
        v_casing_width : @bridge.V,
        v_deck_width : @bridge.V,
        v_shadow_offset : @bridge.V,
      ) => {
        let v_top : @bridge.V = @bridge.list([
          v_sx,
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
              ),
            ),
          ),
        ])
        let v_right : @bridge.V = @bridge.list([
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
            ),
          ),
          v_sy,
        ])
        let v_bottom : @bridge.V = @bridge.list([
          v_sx,
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
            ),
          ),
        ])
        let v_left : @bridge.V = @bridge.list([
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(32)) * @bridge.number(v_zoom),
              ),
            ),
          ),
          v_sy,
        ])
        let v_edges : @bridge.V = @bridge.list([
          @bridge.list([@bridge.value(1), v_top, v_right]),
          @bridge.list([@bridge.value(2), v_right, v_bottom]),
          @bridge.list([@bridge.value(4), v_bottom, v_left]),
          @bridge.list([@bridge.value(8), v_left, v_top]),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        let v_daylight : @bridge.V = @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCamera",
            ),
            "livingRoom",
          ),
        ])
        for item_486 in @bridge.entries(v_edges) {
          let group_497 : @bridge.V = item_486
          let v_bit : @bridge.V = @bridge.get(group_497, "0")
          let v_from : @bridge.V = @bridge.get(group_497, "1")
          let v_to : @bridge.V = @bridge.get(group_497, "2")
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.bit_and(v_mask, v_bit))),
            ) {
            continue
          }
          @bridge.put(
            v_context,
            "strokeStyle",
            if @bridge.truth(v_daylight) {
              @bridge.value("rgba(85,115,87,0.18)")
            } else {
              @bridge.value("rgba(67,46,29,0.44)")
            },
          )
          |> ignore
          @bridge.put(v_context, "lineWidth", v_casing_width) |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(v_from, @bridge.text(@bridge.value(0))),
            @bridge.add(
              @bridge.get(v_from, @bridge.text(@bridge.value(1))),
              v_shadow_offset,
            ),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.get(v_to, @bridge.text(@bridge.value(0))),
            @bridge.add(
              @bridge.get(v_to, @bridge.text(@bridge.value(1))),
              v_shadow_offset,
            ),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.put(
            v_context,
            "strokeStyle",
            if @bridge.truth(v_daylight) {
              @bridge.value("#e6d5ad")
            } else {
              @bridge.value("#b9824b")
            },
          )
          |> ignore
          @bridge.put(v_context, "lineWidth", v_deck_width) |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(v_from, @bridge.text(@bridge.value(0))),
            @bridge.get(v_from, @bridge.text(@bridge.value(1))),
          ])
          |> ignore
          @bridge.call(v_context, "lineTo", [
            @bridge.get(v_to, @bridge.text(@bridge.value(0))),
            @bridge.get(v_to, @bridge.text(@bridge.value(1))),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.24), ">=")),
            ) {
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(255,226,175,0.55)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.7),
                v_zoom,
              ]),
            )
            |> ignore
            let mut v_step : @bridge.V = @bridge.value(0.18)
            let mut first_1174 = true
            while true {
              if first_1174 {
                first_1174 = false
              } else {
                ({
                  v_step = @bridge.add(v_step, @bridge.value(0.2))
                  v_step
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_step, @bridge.value(0.95), "<"),
                  ),
                ) {
                break
              }
              let v_x : @bridge.V = @bridge.add(
                @bridge.get(v_from, @bridge.text(@bridge.value(0))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_to, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_from, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                  ) *
                  @bridge.number(v_step),
                ),
              )
              let v_y : @bridge.V = @bridge.add(
                @bridge.get(v_from, @bridge.text(@bridge.value(1))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_to, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_from, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ) *
                  @bridge.number(v_step),
                ),
              )
              let v_nx : @bridge.V = @bridge.value(
                -@bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_to, @bridge.text(@bridge.value(1))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_from, @bridge.text(@bridge.value(1))),
                    ),
                  ),
                ),
              )
              let v_ny : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.get(v_to, @bridge.text(@bridge.value(0))),
                ) -
                @bridge.number(
                  @bridge.get(v_from, @bridge.text(@bridge.value(0))),
                ),
              )
              let v_length : @bridge.V = @bridge.alternative(
                @bridge.call(@bridge.global("Math"), "hypot", [v_nx, v_ny]),
                () => @bridge.value(1),
              )
              let v_reach : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(2.2)) * @bridge.number(v_zoom),
              )
              @bridge.call(v_context, "beginPath", []) |> ignore
              @bridge.call(v_context, "moveTo", [
                @bridge.value(
                  @bridge.number(v_x) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_nx) / @bridge.number(v_length),
                        ),
                      ) *
                      @bridge.number(v_reach),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(v_y) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_ny) / @bridge.number(v_length),
                        ),
                      ) *
                      @bridge.number(v_reach),
                    ),
                  ),
                ),
              ])
              |> ignore
              @bridge.call(v_context, "lineTo", [
                @bridge.add(
                  v_x,
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_nx) / @bridge.number(v_length),
                      ),
                    ) *
                    @bridge.number(v_reach),
                  ),
                ),
                @bridge.add(
                  v_y,
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_ny) / @bridge.number(v_length),
                      ),
                    ) *
                    @bridge.number(v_reach),
                  ),
                ),
              ])
              |> ignore
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(edge_mask),
        @bridge.value(casing_width),
        @bridge.value(deck_width),
        @bridge.value(shadow_offset),
      ],
    ),
  )
}

///|
fn golden_draw_public_boardwalk(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  edge_mask : Int32,
) -> Unit {
  golden_draw_public_boardwalk_scaled(
    context,
    sx,
    sy,
    zoom,
    edge_mask,
    golden_public_realm_boardwalk_casing_width(zoom),
    golden_public_realm_boardwalk_deck_width(zoom),
    golden_public_realm_boardwalk_shadow_offset(zoom),
  )
}
