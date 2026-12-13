///|
/// Exterior is an additional layer, never an alternative world renderer.
fn frontier_draw_ground(
  context : @dom.CanvasRenderingContext2D,
  chunks : Array[@frontier.Chunk],
  width : Int32,
  height : Int32,
) -> Unit {
  if chunks.is_empty() {
    return
  }
  frontier_clip_exterior(context, width, height)
  let zoom = golden_valley_camera_zoom()
  // A low-detail continuous lawn avoids a sea of empty background at overview.
  frontier_paint_lawn(context, width, height, town_daylight_color("grass"))
  if zoom >= 0.35 {
    for c in chunks {
      for y in (c.y * 32)..<(c.y * 32 + 32) {
        for x in (c.x * 32)..<(c.x * 32 + 32) {
          if frontier_core.contains({
              x: x.to_double() + 0.5,
              y: y.to_double() + 0.5,
            }) {
            continue
          }
          let sx = golden_screen_x(
            x.to_double() + 0.5,
            y.to_double() + 0.5,
            width,
          )
          let sy = golden_screen_y(
            x.to_double() + 0.5,
            y.to_double() + 0.5,
            height,
          )
          if sx < -80 ||
            sx > width.to_double() + 80 ||
            sy < -80 ||
            sy > height.to_double() + 80 {
            continue
          }
          golden_draw_canonical_old_map_terrain(
            context,
            "grass",
            sx,
            sy,
            town_scene_ground_variation(x, y),
            x,
            y,
          )
        }
      }
    }
  }
  let patches : Array[Json] = []
  for c in chunks {
    for iy in 0..<2 {
      for ix in 0..<2 {
        let x = (c.x * 32 + ix * 16 + 8).to_double()
        let y = (c.y * 32 + iy * 16 + 8).to_double()
        patches.push([x, y, @frontier.woodland({ x, y, })])
      }
    }
  }
  frontier_paint_meadow(context, Json(patches).stringify(), width, height)
  frontier_draw_edge_ground(context, width, height)
  let corners = [
    (0.0, 0.0),
    (width.to_double(), 0.0),
    (0.0, height.to_double()),
    (width.to_double(), height.to_double()),
  ].map(p => {
    golden_canvas_world_at_screen(
      p.0,
      p.1,
      width,
      height,
      golden_valley_camera_x(),
      golden_valley_camera_y(),
      zoom,
    )
  })
  for m in frontier_mouths {
    let reach = corners
      .fold(init=-1.0e12, (a, p) => {
        a.max((p.0 - m.point.x) * m.normal.x + (p.1 - m.point.y) * m.normal.y)
      })
      .ceil()
      .to_int() +
      8
    let start = (corners
    .fold(init=1.0e12, (a, p) => {
      a.min((p.0 - m.point.x) * m.normal.x + (p.1 - m.point.y) * m.normal.y)
    })
    .floor()
    .to_int() -
    8).max(0)
    if reach <= start {
      continue
    }
    let left : Array[@frontier.Point] = []
    let right : Array[@frontier.Point] = []
    for i in start..<=reach {
      let d = i.to_double()
      let center = m.center_at(d)
      for (points, side) in [(left, -1.0), (right, 1.0)] {
        let offset = side * m.radius_at(d)
        points.push({
          x: center.x - offset * m.normal.y,
          y: center.y + offset * m.normal.x,
        })
      }
    }
    left.append(right.rev())
    frontier_paint_water(context, Json(left).stringify(), width, height)
  }
  let lots : Array[@frontier.Lot] = []
  let roads : Array[@frontier.Road] = []
  for c in chunks {
    lots.append(c.lots)
    roads.append(c.roads)
  }
  for l in lots {
    town_bearing_draw_lot(
      context,
      frontier_lot_building(l),
      width,
      height,
      bearing=frontier_lot_bearing(l),
      variant=l.variant,
      connect_street=false,
    )
  }
  frontier_paint_roads(
    context,
    Json(roads).stringify(),
    Json(lots).stringify(),
    width,
    height,
  )
  context.restore()
}

///|
fn frontier_draw_props(
  context : @dom.CanvasRenderingContext2D,
  chunks : Array[@frontier.Chunk],
  view : TownCanvasViewState,
  width : Int32,
  height : Int32,
) -> Unit {
  let lots : Array[@frontier.Lot] = []
  let plants : Array[@frontier.Plant] = []
  let ordered : Array[(Double, Int32, Int32)] = []
  let zoom = golden_valley_camera_zoom()
  for c in chunks {
    for l in c.lots {
      let x = l.x.to_double() + l.size.to_double() / 2
      let y = l.y.to_double() + l.size.to_double() / 2
      if !golden_spring_building_asset_visible(
          golden_screen_x(x, y, width),
          golden_screen_y(x, y, height),
          l.size.to_double(),
          l.size.to_double(),
          zoom,
          width,
          height,
        ) {
        continue
      }
      ordered.push(((l.x + l.y + l.size * 2).to_double(), 0, lots.length()))
      lots.push(l)
    }
    for p in c.plants {
      let sx = golden_screen_x(p.point.x, p.point.y, width)
      let sy = golden_screen_y(p.point.x, p.point.y, height)
      if sx < -80 ||
        sx > width.to_double() + 80 ||
        sy < -80 ||
        sy > height.to_double() + 160 {
        continue
      }
      if zoom < 0.2 &&
        ((p.point.x * 10).to_int() + (p.point.y * 10).to_int()) % 3 != 0 {
        continue
      }
      ordered.push((p.point.x + p.point.y, 1, plants.length()))
      plants.push(p)
    }
  }
  let position = match
    town_canvas_follow_position({ ..view, follow_enabled: true, }) {
    Some(p) => Some(p)
    None => street_arrival()
  }
  if position is Some(p) && !frontier_core.contains({ x: p.0, y: p.1, }) {
    ordered.push((p.0 + p.1, 2, 0))
  }
  ordered.sort_by((a, b) => a.0.compare(b.0))
  for item in ordered {
    match item.1 {
      0 => {
        let l = lots[item.2]
        town_bearing_draw_building(
          context,
          frontier_lot_building(l),
          width,
          height,
          bearing=frontier_lot_bearing(l),
          variant=l.variant,
        )
      }
      1 => {
        let p = plants[item.2]
        let sx = golden_screen_x(p.point.x, p.point.y, width)
        let sy = golden_screen_y(p.point.x, p.point.y, height)
        if sx < -80 ||
          sx > width.to_double() + 80 ||
          sy < -80 ||
          sy > height.to_double() + 160 {
          continue
        }
        town_botanical_draw_tree(
          context,
          sx,
          sy,
          golden_valley_camera_zoom(),
          p.kind,
          p.size,
          0.4,
        )
        if item.2 % 3 == 0 && golden_valley_camera_zoom() >= 0.2 {
          town_botanical_draw_flowers(
            context,
            sx + 12,
            sy + 6,
            golden_valley_camera_zoom(),
            p.kind % 4,
          )
        }
      }
      _ =>
        street_draw_visitor(
          context,
          view,
          item.0.floor().to_int(),
          width,
          height,
        )
    }
  }
  frontier_publish(
    frontier_render_cache.length(),
    frontier_navigation_chunks.length(),
    position
    .map(p => frontier_core.contains({ x: p.0, y: p.1, }))
    .unwrap_or(true),
  )
}

///|
/// Use the generator's actual street frame. Never extrapolate the finite-core
/// projective calibration to distant procedural land.
fn frontier_lot_bearing(l : @frontier.Lot) -> TownBuildingBearing {
  {
    east: { x: l.east.x, y: l.east.y, },
    north: { x: l.north.x, y: l.north.y, },
    deviation: 0,
  }
}

///|
fn frontier_lot_building(l : @frontier.Lot) -> IntersectionRoadPreviewBuilding {
  {
    id: l.id,
    style: l.style,
    asset_path: "",
    x: l.x,
    y: l.y,
    width: l.size,
    depth: l.size,
    apron: 0,
    depth_key: l.x + l.y + l.size * 2,
  }
}

///|
/// Extend authored edge land-cover outwards, fading only on the new side.
/// No blur, alpha mask or repaint is ever applied to the accepted core.
fn frontier_draw_edge_ground(
  context : @dom.CanvasRenderingContext2D,
  width : Int32,
  height : Int32,
) -> Unit {
  let cells : Array[Json] = []
  for y in -20..<164 {
    for x in -20..<276 {
      let p : @frontier.Point = {
        x: x.to_double() + 0.5,
        y: y.to_double() + 0.5,
      }
      if frontier_core.contains(p) {
        continue
      }
      let d = frontier_core.distance(p)
      if d > 20 {
        continue
      }
      let sx = golden_screen_x(p.x, p.y, width)
      let sy = golden_screen_y(p.x, p.y, height)
      if sx < -80 ||
        sx > width.to_double() + 80 ||
        sy < -80 ||
        sy > height.to_double() + 80 {
        continue
      }
      let terrain = intersection_road_view_stale_ground_terrain(
        x.clamp(min=0, max=255),
        y.clamp(min=0, max=143),
      )
      cells.push([x, y, terrain, (1.0 - d / 20).max(0)])
    }
  }
  frontier_paint_edge_ground(context, Json(cells).stringify(), width, height)
}

///|
fn frontier_paint_edge_ground(
  c : @dom.CanvasRenderingContext2D,
  cells : String,
  w : Int32,
  h : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_raw : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
      ) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        v_z.val = @bridge.get(v_cam, "z")
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "transform", [
          @bridge.value(
            @bridge.number(@bridge.value(32)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(32)))) *
            @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "x")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "y")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
        ])
        |> ignore
        for
          item_140 in @bridge.entries(
            @bridge.call(@bridge.global("JSON"), "parse", [v_raw]),
          ) {
          let group_150 : @bridge.V = item_140
          let v_x : @bridge.V = @bridge.get(group_150, "0")
          let v_y : @bridge.V = @bridge.get(group_150, "1")
          let _v_t : @bridge.V = @bridge.get(group_150, "2")
          let v_a : @bridge.V = @bridge.get(group_150, "3")
          @bridge.put(
            v_c,
            "globalAlpha",
            @bridge.value(
              @bridge.number(
                @bridge.value(@bridge.number(v_a) * @bridge.number(v_a)),
              ) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(3)) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(2)) * @bridge.number(v_a),
                    ),
                  ),
                ),
              ),
            ),
          )
          |> ignore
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
                        @bridge.number(v_y) *
                        @bridge.number(@bridge.value(0.047)),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_x) *
                        @bridge.number(@bridge.value(0.019)),
                      ),
                    ),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(2.5)),
            ),
          )
          @bridge.put(
            v_c,
            "fillStyle",
            @bridge.value(
              "rgb(" +
              @bridge.text(
                @bridge.call(@bridge.global("Math"), "round", [
                  @bridge.add(@bridge.value(171), v_light),
                ]),
              ) +
              "," +
              @bridge.text(
                @bridge.call(@bridge.global("Math"), "round", [
                  @bridge.add(@bridge.value(216), v_light),
                ]),
              ) +
              "," +
              @bridge.text(
                @bridge.call(@bridge.global("Math"), "round", [
                  @bridge.add(@bridge.value(94), v_light),
                ]),
              ) +
              ")",
            ),
          )
          |> ignore
          @bridge.call(v_c, "fillRect", [
            v_x,
            v_y,
            @bridge.value(1.02),
            @bridge.value(1.02),
          ])
          |> ignore
        }
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(cells),
        @bridge.value(w),
        @bridge.value(h),
      ],
    ),
  )
}

///|
/// Explicit even-odd cutout protects core pixels even when a long generated
/// river, wide road stroke, or ground-cache padding spans the original extent.
fn frontier_clip_exterior(
  c : @dom.CanvasRenderingContext2D,
  w : Int32,
  h : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_c : @bridge.V, v_w : @bridge.V, v_h : @bridge.V) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        v_z.val = @bridge.get(v_cam, "z")
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "rect", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.add(v_w, @bridge.value(2)),
          @bridge.add(v_h, @bridge.value(2)),
        ])
        |> ignore
        let v_ps : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.list([@bridge.value(0), @bridge.value(0)]),
            @bridge.list([@bridge.value(256), @bridge.value(0)]),
            @bridge.list([@bridge.value(256), @bridge.value(144)]),
            @bridge.list([@bridge.value(0), @bridge.value(144)]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_163 : @bridge.V = arg_0
              let v_x : @bridge.V = @bridge.get(group_163, "0")
              let v_y : @bridge.V = @bridge.get(group_163, "1")
              @bridge.list([
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(32)) *
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_x) - @bridge.number(v_y),
                              ),
                            ),
                          ),
                        ) -
                        @bridge.number(@bridge.get(v_cam, "x")),
                      ),
                    ) *
                    @bridge.number(v_z.val),
                  ),
                ),
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(16)) *
                            @bridge.number(@bridge.add(v_x, v_y)),
                          ),
                        ) -
                        @bridge.number(@bridge.get(v_cam, "y")),
                      ),
                    ) *
                    @bridge.number(v_z.val),
                  ),
                ),
              ])
            }),
          ],
        )
        @bridge.call(v_ps, "forEach", [
          @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
            let group_233 : @bridge.V = arg_0
            let v_x : @bridge.V = @bridge.get(group_233, "0")
            let v_y : @bridge.V = @bridge.get(group_233, "1")
            if @bridge.truth(v_i) {
              @bridge.call(v_c, "lineTo", [v_x, v_y])
            } else {
              @bridge.call(v_c, "moveTo", [v_x, v_y])
            }
          }),
        ])
        |> ignore
        @bridge.call(v_c, "closePath", []) |> ignore
        @bridge.call(v_c, "clip", [@bridge.value("evenodd")]) |> ignore
        @bridge.missing
      }),
      [@bridge.value(c), @bridge.value(w), @bridge.value(h)],
    ),
  )
}

///|
fn frontier_paint_lawn(
  c : @dom.CanvasRenderingContext2D,
  w : Int32,
  h : Int32,
  color : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_color : @bridge.V,
      ) => {
        @bridge.put(v_c, "fillStyle", v_color) |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(0),
          @bridge.value(0),
          v_w,
          v_h,
        ])
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(w),
        @bridge.value(h),
        @bridge.value(color),
      ],
    ),
  )
}

///|
fn frontier_paint_meadow(
  c : @dom.CanvasRenderingContext2D,
  patches : String,
  w : Int32,
  h : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_raw : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
      ) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        v_z.val = @bridge.get(v_cam, "z")
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "transform", [
          @bridge.value(
            @bridge.number(@bridge.value(32)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(32)))) *
            @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "x")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "y")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
        ])
        |> ignore
        for
          item_140 in @bridge.entries(
            @bridge.call(@bridge.global("JSON"), "parse", [v_raw]),
          ) {
          let group_150 : @bridge.V = item_140
          let v_x : @bridge.V = @bridge.get(group_150, "0")
          let v_y : @bridge.V = @bridge.get(group_150, "1")
          let v_value : @bridge.V = @bridge.get(group_150, "2")
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_value, @bridge.value(0.1), "<=")),
            ) {
            continue
          }
          let v_d : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.value(-@bridge.number(v_x)),
              @bridge.value(
                @bridge.number(v_x) - @bridge.number(@bridge.value(256)),
              ),
            ]),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0),
              @bridge.value(-@bridge.number(v_y)),
              @bridge.value(
                @bridge.number(v_y) - @bridge.number(@bridge.value(144)),
              ),
            ]),
          ])
          let v_g : @bridge.V = @bridge.call(v_c, "createRadialGradient", [
            v_x,
            v_y,
            @bridge.value(0),
            v_x,
            v_y,
            @bridge.value(20),
          ])
          @bridge.call(v_g, "addColorStop", [
            @bridge.value(0),
            @bridge.value(
              "rgba(102,161,68," +
              @bridge.text(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "min", [
                      @bridge.value(0.28),
                      @bridge.value(
                        @bridge.number(v_value) *
                        @bridge.number(@bridge.value(0.24)),
                      ),
                    ]),
                  ) *
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "min", [
                      @bridge.value(1),
                      @bridge.value(
                        @bridge.number(v_d) / @bridge.number(@bridge.value(24)),
                      ),
                    ]),
                  ),
                ),
              ) +
              ")",
            ),
          ])
          |> ignore
          @bridge.call(v_g, "addColorStop", [
            @bridge.value(1),
            @bridge.value("rgba(102,161,68,0)"),
          ])
          |> ignore
          @bridge.put(v_c, "fillStyle", v_g) |> ignore
          @bridge.call(v_c, "fillRect", [
            @bridge.value(
              @bridge.number(v_x) - @bridge.number(@bridge.value(20)),
            ),
            @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(20)),
            ),
            @bridge.value(40),
            @bridge.value(40),
          ])
          |> ignore
        }
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(patches),
        @bridge.value(w),
        @bridge.value(h),
      ],
    ),
  )
}

///|
fn frontier_paint_water(
  c : @dom.CanvasRenderingContext2D,
  polygon : String,
  width : Int32,
  height : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_raw : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
      ) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_ps : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
          v_raw,
        ])
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        v_z.val = @bridge.get(v_cam, "z")
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "transform", [
          @bridge.value(
            @bridge.number(@bridge.value(32)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(32)))) *
            @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "x")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "y")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
        ])
        |> ignore
        let v_n : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_ps, "length")) /
          @bridge.number(@bridge.value(2)),
        )
        let v_band : @bridge.V = @bridge.value((
          v_lo : @bridge.V,
          v_hi : @bridge.V,
          v_color : @bridge.V,
        ) => {
          let v_q : @bridge.V = @bridge.value((v_i : @bridge.V, v_t : @bridge.V) => {
            let v_a : @bridge.V = @bridge.get(v_ps, @bridge.text(v_i))
            let v_b : @bridge.V = @bridge.get(
              v_ps,
              @bridge.text(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_ps, "length")) -
                      @bridge.number(@bridge.value(1)),
                    ),
                  ) -
                  @bridge.number(v_i),
                ),
              ),
            )
            return @bridge.list([
              @bridge.add(
                @bridge.get(v_a, "x"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "x")) -
                      @bridge.number(@bridge.get(v_a, "x")),
                    ),
                  ) *
                  @bridge.number(v_t),
                ),
              ),
              @bridge.add(
                @bridge.get(v_a, "y"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "y")) -
                      @bridge.number(@bridge.get(v_a, "y")),
                    ),
                  ) *
                  @bridge.number(v_t),
                ),
              ),
            ])
          })
          @bridge.call(v_c, "beginPath", []) |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_306 = true
            while true {
              if first_306 {
                first_306 = false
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
              if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_n, "<"))) {
                break
              }
              (if @bridge.truth(v_i) {
                @bridge.call(
                  v_c,
                  "lineTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.invoke(v_q, [v_i, v_lo]),
                    ]),
                  ]),
                )
              } else {
                @bridge.call(
                  v_c,
                  "moveTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.invoke(v_q, [v_i, v_lo]),
                    ]),
                  ]),
                )
              })
              |> ignore
            }
          }
          {
            let mut v_i : @bridge.V = @bridge.value(
              @bridge.number(v_n) - @bridge.number(@bridge.value(1)),
            )
            let mut first_370 = true
            while true {
              if first_370 {
                first_370 = false
              } else {
                ({
                  let prior = v_i
                  ({
                    v_i = @bridge.value(
                      @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                    )
                    v_i
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(0), ">=")),
                ) {
                break
              }
              @bridge.call(
                v_c,
                "lineTo",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.invoke(v_q, [v_i, v_hi]),
                  ]),
                ]),
              )
              |> ignore
            }
          }
          @bridge.call(v_c, "closePath", []) |> ignore
          @bridge.put(v_c, "fillStyle", v_color) |> ignore
          @bridge.call(v_c, "fill", []) |> ignore
          @bridge.missing
        })
        @bridge.invoke(v_band, [
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value("#eeddb8"),
        ])
        |> ignore
        @bridge.invoke(v_band, [
          @bridge.value(0.025),
          @bridge.value(0.975),
          @bridge.value("#91d6bd"),
        ])
        |> ignore
        @bridge.invoke(v_band, [
          @bridge.value(0.07),
          @bridge.value(0.93),
          @bridge.value("#67cfce"),
        ])
        |> ignore
        @bridge.invoke(v_band, [
          @bridge.value(0.16),
          @bridge.value(0.84),
          @bridge.value("#319fc8"),
        ])
        |> ignore
        @bridge.invoke(v_band, [
          @bridge.value(0.34),
          @bridge.value(0.66),
          @bridge.value("rgba(34,111,158,.62)"),
        ])
        |> ignore
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(polygon),
        @bridge.value(width),
        @bridge.value(height),
      ],
    ),
  )
}

///|
fn frontier_paint_roads(
  c : @dom.CanvasRenderingContext2D,
  roads : String,
  lots : String,
  width : Int32,
  height : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_raw : @bridge.V,
        v_raw_lots : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
      ) => {
        let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_rs : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
          v_raw,
        ])
        let v_ls : @bridge.V = @bridge.call(@bridge.global("JSON"), "parse", [
          v_raw_lots,
        ])
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        v_z.val = @bridge.get(v_cam, "z")
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.call(v_c, "transform", [
          @bridge.value(
            @bridge.number(@bridge.value(32)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(@bridge.value(32)))) *
            @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(@bridge.value(16)) * @bridge.number(v_z.val),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "x")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_cam, "y")) *
                @bridge.number(v_z.val),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.put(v_c, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_c, "lineJoin", @bridge.value("round")) |> ignore
        let v_line : @bridge.V = @bridge.value((
          v_a : @bridge.V,
          v_b : @bridge.V,
          v_color : @bridge.V,
          v_width : @bridge.V,
        ) => {
          @bridge.call(v_c, "beginPath", []) |> ignore
          @bridge.call(v_c, "moveTo", [
            @bridge.get(v_a, "x"),
            @bridge.get(v_a, "y"),
          ])
          |> ignore
          @bridge.call(v_c, "lineTo", [
            @bridge.get(v_b, "x"),
            @bridge.get(v_b, "y"),
          ])
          |> ignore
          @bridge.put(v_c, "strokeStyle", v_color) |> ignore
          @bridge.put(v_c, "lineWidth", v_width) |> ignore
          @bridge.call(v_c, "stroke", []) |> ignore
          @bridge.missing
        })
        for item_360 in @bridge.entries(v_ls) {
          let v_l : @bridge.V = item_360
          @bridge.invoke(v_line, [
            @bridge.get(v_l, "entrance"),
            @bridge.get(v_l, "frontage"),
            @bridge.value("#e4ddc7"),
            @bridge.value(0.6),
          ])
          |> ignore
        }
        for item_420 in @bridge.entries(v_rs) {
          let v_r : @bridge.V = item_420
          @bridge.invoke(v_line, [
            @bridge.get(v_r, "a"),
            @bridge.get(v_r, "b"),
            if @bridge.truth(@bridge.get(v_r, "bridge")) {
              @bridge.value("#9a9986")
            } else {
              @bridge.value("#c4b698")
            },
            @bridge.add(@bridge.get(v_r, "width"), @bridge.value(0.09)),
          ])
          |> ignore
        }
        for item_494 in @bridge.entries(v_rs) {
          let v_r : @bridge.V = item_494
          @bridge.invoke(v_line, [
            @bridge.get(v_r, "a"),
            @bridge.get(v_r, "b"),
            if @bridge.truth(@bridge.get(v_r, "bridge")) {
              @bridge.value("#ded3b4")
            } else {
              @bridge.value("#eeddb8")
            },
            @bridge.get(v_r, "width"),
          ])
          |> ignore
        }
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(roads),
        @bridge.value(lots),
        @bridge.value(width),
        @bridge.value(height),
      ],
    ),
  )
}

///|
fn frontier_publish(chunks : Int32, nav_chunks : Int32, in_core : Bool) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_chunks : @bridge.V,
        v_nav : @bridge.V,
        v_in_core : @bridge.V,
      ) => {
        let v_root : @bridge.V = @bridge.get(
          @bridge.global("document"),
          "documentElement",
        )
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "frontierChunks",
          @bridge.invoke(@bridge.global("String"), [v_chunks]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "frontierNavChunks",
          @bridge.invoke(@bridge.global("String"), [v_nav]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "frontierVersion",
          @bridge.value("exterior-city-v3"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "frontierCorePreserved",
          @bridge.value("true"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "frontierArea",
          if @bridge.truth(v_in_core) {
            @bridge.value("core")
          } else {
            @bridge.value("exterior")
          },
        )
        |> ignore
        let v_el : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "getElementById",
          [@bridge.value("frontier-diagnostics")],
        )
        if @bridge.truth(v_el) {
          let v_text : @bridge.V = @bridge.value(
            "原图 256 × 144 保留 · seed 20261028 · " +
            @bridge.text(v_chunks) +
            " 绘制块 / " +
            @bridge.text(v_nav) +
            " 临近导航块 · 4 个原路出口",
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(@bridge.get(v_el, "textContent"), v_text),
              ),
            ) {
            @bridge.put(v_el, "textContent", v_text) |> ignore
          }
        }
        let v_name : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value(".street-location .town-ui-label > span:last-child")],
        )
        let v_overview : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(
                @bridge.call(@bridge.global("document"), "getElementById", [
                  @bridge.value("energy-valley-canvas"),
                ]),
                "dataset",
              ),
              "townView",
            ),
            @bridge.value("street-overview"),
          ),
        )
        let v_title : @bridge.V = if @bridge.truth(v_overview) {
          @bridge.value("全镇")
        } else if @bridge.truth(v_in_core) {
          @bridge.value("未来中心")
        } else {
          @bridge.value("外围街区")
        }
        if @bridge.truth(
            @bridge.and_then(v_name, () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_name, "textContent"), v_title),
              )
            }),
          ) {
          @bridge.put(v_name, "textContent", v_title) |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(chunks), @bridge.value(nav_chunks), @bridge.value(in_core)],
    ),
  )
}
