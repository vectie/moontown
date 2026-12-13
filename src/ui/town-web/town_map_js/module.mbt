///|
/// src/ui/landmark-studio/web/town-map.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_tiles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_api : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pins : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_progress : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_viewer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_building_picker : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_volumes : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_volumes_by_depth : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_reviewing_site : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_site_toggle : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_district_selection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_district_names : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frame_actor : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_baked : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paused : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pause_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stop_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bridge : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_screen : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_icon : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint_approaches : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_focus : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_study : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_walk : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_building_picking : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_setup_u_i : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shore_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shore_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shore_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_shore_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_review_roads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_road_review : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_directory_ready : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_directory_picker : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_route_generation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_regional_landmarks : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_focus_in_town : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_project_list : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_projects : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_map_destination : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_projects : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visit_district : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_apply_map_route : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_project_error : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inside_bridge : Ref[@bridge.V] = Ref(@bridge.missing)
  v_paint.val = @bridge.value((
    v_ctx : @bridge.V,
    v_p : @bridge.V,
    v_t : @bridge.V,
    v_f : @bridge.V,
  ) => {
    let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
    let group_1924 : @bridge.V = @bridge.invoke(v_screen.val, [
      @bridge.list([@bridge.get(v_p, "x"), @bridge.get(v_p, "y")]),
      v_f,
    ])
    v_x.val = @bridge.get(group_1924, "0")
    v_y.val = @bridge.get(group_1924, "1")
    let v_transform : @bridge.V = @bridge.call(v_ctx, "getTransform", [])
    let v_pixel_ratio : @bridge.V = @bridge.alternative(
      @bridge.call(@bridge.global("Math"), "hypot", [
        @bridge.get(v_transform, "a"),
        @bridge.get(v_transform, "b"),
      ]),
      () => @bridge.value(1),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.add(
                    v_x.val,
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_t, "left"),
                          @bridge.get(v_t, "width"),
                        ),
                      ) *
                      @bridge.number(@bridge.get(v_f, "z")),
                    ),
                  ),
                  @bridge.value(0),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.add(
                      v_x.val,
                      @bridge.value(
                        @bridge.number(@bridge.get(v_t, "left")) *
                        @bridge.number(@bridge.get(v_f, "z")),
                      ),
                    ),
                    @bridge.get(v_f, "w"),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(v_y.val) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_t, "top")) *
                        @bridge.number(@bridge.get(v_f, "z")),
                      ),
                    ),
                  ),
                  @bridge.get(v_f, "h"),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.add(
                  v_y.val,
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_t, "height")) -
                        @bridge.number(@bridge.get(v_t, "top")),
                      ),
                    ) *
                    @bridge.number(@bridge.get(v_f, "z")),
                  ),
                ),
                @bridge.value(0),
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_target : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.get(v_t, "width")) *
          @bridge.number(@bridge.get(v_f, "z")),
        ),
      ) *
      @bridge.number(v_pixel_ratio),
    )
    v_image.val = @bridge.get(v_t, "image")
    for item_2200 in @bridge.entries(@bridge.get(v_t, "levels")) {
      let v_level : @bridge.V = item_2200
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(@bridge.get(v_level, "width"), v_target, "<"),
          ),
        ) {
        break
      }
      ({
        v_image.val = v_level
        v_image.val
      })
      |> ignore
    }
    @bridge.call(v_ctx, "save", []) |> ignore
    @bridge.put(v_ctx, "imageSmoothingEnabled", @bridge.value(true)) |> ignore
    @bridge.put(v_ctx, "imageSmoothingQuality", @bridge.value("high")) |> ignore
    if @bridge.truth(
        @bridge.and_then(v_reviewing_site.val, () => {
          @bridge.get(v_p, "component")
        }),
      ) {
      @bridge.put(
        v_ctx,
        "globalAlpha",
        @bridge.value(
          @bridge.number(@bridge.get(v_ctx, "globalAlpha")) *
          @bridge.number(@bridge.value(0.36)),
        ),
      )
      |> ignore
    }
    @bridge.call(v_ctx, "drawImage", [
      v_image.val,
      @bridge.add(
        v_x.val,
        @bridge.value(
          @bridge.number(@bridge.get(v_t, "left")) *
          @bridge.number(@bridge.get(v_f, "z")),
        ),
      ),
      @bridge.value(
        @bridge.number(v_y.val) -
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.get(v_t, "top")) *
            @bridge.number(@bridge.get(v_f, "z")),
          ),
        ),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_t, "width")) *
        @bridge.number(@bridge.get(v_f, "z")),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_t, "height")) *
        @bridge.number(@bridge.get(v_f, "z")),
      ),
    ])
    |> ignore
    @bridge.call(v_ctx, "restore", []) |> ignore
    @bridge.missing
  })
  v_paint_approaches.val = @bridge.value((
    v_ctx : @bridge.V,
    v_p : @bridge.V,
    v_f : @bridge.V,
  ) => {
    let v_at : @bridge.V = @bridge.value((v_u : @bridge.V, v_v : @bridge.V) => {
      @bridge.invoke(v_screen.val, [
        @bridge.list([
          @bridge.add(
            @bridge.add(
              @bridge.get(v_p, "x"),
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_p, "east"),
                    @bridge.text(@bridge.value(0)),
                  ),
                ) *
                @bridge.number(v_u),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.get(
                  @bridge.get(v_p, "south"),
                  @bridge.text(@bridge.value(0)),
                ),
              ) *
              @bridge.number(v_v),
            ),
          ),
          @bridge.add(
            @bridge.add(
              @bridge.get(v_p, "y"),
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_p, "east"),
                    @bridge.text(@bridge.value(1)),
                  ),
                ) *
                @bridge.number(v_u),
              ),
            ),
            @bridge.value(
              @bridge.number(
                @bridge.get(
                  @bridge.get(v_p, "south"),
                  @bridge.text(@bridge.value(1)),
                ),
              ) *
              @bridge.number(v_v),
            ),
          ),
        ]),
        v_f,
      ])
    })
    @bridge.call(v_ctx, "save", []) |> ignore
    for
      item_2793 in @bridge.entries(
        @bridge.list([
          @bridge.value(-@bridge.number(@bridge.value(1))),
          @bridge.value(1),
        ]),
      ) {
      let v_sign : @bridge.V = item_2793
      let v_inner : @bridge.V = @bridge.value(
        @bridge.number(v_sign) * @bridge.number(@bridge.value(168)),
      )
      let v_outer : @bridge.V = @bridge.value(
        @bridge.number(v_sign) * @bridge.number(@bridge.get(v_p, "halfWidth")),
      )
      let v_a : @bridge.V = @bridge.invoke(v_at, [v_inner, @bridge.value(0)])
      let v_b : @bridge.V = @bridge.invoke(v_at, [v_outer, @bridge.value(0)])
      let v_fill : @bridge.V = @bridge.call(
        v_ctx,
        "createLinearGradient",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_a]),
          @bridge.call(@bridge.global("Array"), "from", [v_b]),
        ]),
      )
      @bridge.call(v_fill, "addColorStop", [
        @bridge.value(0),
        @bridge.value("rgba(171,185,173,.96)"),
      ])
      |> ignore
      @bridge.call(v_fill, "addColorStop", [
        @bridge.value(0.5),
        @bridge.value("rgba(180,190,169,.8)"),
      ])
      |> ignore
      @bridge.call(v_fill, "addColorStop", [
        @bridge.value(1),
        @bridge.value("rgba(180,190,169,0)"),
      ])
      |> ignore
      let v_half : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_p, "halfDepth")) -
        @bridge.number(@bridge.value(1)),
      )
      let v_corners : @bridge.V = @bridge.list([
        @bridge.invoke(v_at, [v_inner, @bridge.value(-@bridge.number(v_half))]),
        @bridge.invoke(v_at, [v_inner, v_half]),
        @bridge.invoke(v_at, [v_outer, @bridge.value(7)]),
        @bridge.invoke(v_at, [
          v_outer,
          @bridge.value(-@bridge.number(@bridge.value(7))),
        ]),
      ])
      @bridge.call(v_ctx, "beginPath", []) |> ignore
      @bridge.call(v_corners, "forEach", [
        @bridge.value((v_v : @bridge.V, v_i : @bridge.V) => {
          if @bridge.truth(v_i) {
            @bridge.call(
              v_ctx,
              "lineTo",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_v]),
              ]),
            )
          } else {
            @bridge.call(
              v_ctx,
              "moveTo",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_v]),
              ]),
            )
          }
        }),
      ])
      |> ignore
      @bridge.call(v_ctx, "closePath", []) |> ignore
      @bridge.put(v_ctx, "fillStyle", v_fill) |> ignore
      @bridge.call(v_ctx, "fill", []) |> ignore
    }
    @bridge.call(v_ctx, "restore", []) |> ignore
    @bridge.missing
  })
  v_focus.val = @bridge.value((v_p : @bridge.V, arg_1 : @bridge.V) => {
    let v_building : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.null_value
    })
    ({
      v_district_selection.val = @bridge.null_value
      v_district_selection.val
    })
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("[data-action=\"wlxk\"]"),
      ]),
      "hidden",
      @bridge.value(true),
    )
    |> ignore
    ({
      v_selected.val = v_p
      v_selected.val
    })
    |> ignore
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyCamera",
    )
    @bridge.method_if(
      @bridge.call(@bridge.global("document"), "querySelector", [
        @bridge.value("[aria-label=\"关闭建筑详情\"]"),
      ]),
      "click",
      [],
    )
    |> ignore
    let v_summary : @bridge.V = @bridge.call(v_inspector.val, "querySelector", [
      @bridge.value("summary"),
    ])
    @bridge.put(
      @bridge.call(v_summary, "querySelector", [@bridge.value("b")]),
      "textContent",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_p, "id"), @bridge.value("vision")),
          ),
        ) {
        @bridge.value("视界")
      } else {
        @bridge.value("地标")
      },
    )
    |> ignore
    @bridge.put(v_summary, "title", @bridge.get(v_p, "title")) |> ignore
    @bridge.call(v_summary, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.add(
        @bridge.get(v_p, "title"),
        @bridge.value(" · 地标与三层空间"),
      ),
    ])
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [@bridge.value("details")]),
      "open",
      @bridge.value(
        @bridge.compare(@bridge.global("innerWidth"), @bridge.value(700), ">="),
      ),
    )
    |> ignore
    let v_members : @bridge.V = if @bridge.truth(v_building) {
      @bridge.list([v_building])
    } else if @bridge.truth(
        @bridge.get(@bridge.get(v_p, "buildings"), "length"),
      ) {
      @bridge.get(v_p, "buildings")
    } else {
      @bridge.list([v_p])
    }
    let v_xs : @bridge.V = @bridge.call(v_members, "map", [
      @bridge.value((v_m : @bridge.V) => {
        @bridge.value(
          @bridge.number(@bridge.value(32)) *
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_m, "x")) -
              @bridge.number(@bridge.get(v_m, "y")),
            ),
          ),
        )
      }),
    ])
    let v_ys : @bridge.V = @bridge.call(v_members, "map", [
      @bridge.value((v_m : @bridge.V) => {
        @bridge.value(
          @bridge.number(@bridge.value(16)) *
          @bridge.number(
            @bridge.add(@bridge.get(v_m, "x"), @bridge.get(v_m, "y")),
          ),
        )
      }),
    ])
    if @bridge.truth(v_c) {
      @bridge.remove(v_c, "streetTransition") |> ignore
      @bridge.put(v_c, "streetFollow", @bridge.value(false)) |> ignore
      @bridge.put(
        v_c,
        "x",
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.call(
                @bridge.global("Math"),
                "min",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                ]),
              ),
              @bridge.call(
                @bridge.global("Math"),
                "max",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                ]),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      |> ignore
      @bridge.put(
        v_c,
        "y",
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.call(
                    @bridge.global("Math"),
                    "min",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                    ]),
                  ),
                  @bridge.call(
                    @bridge.global("Math"),
                    "max",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                    ]),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(@bridge.value(25)),
        ),
      )
      |> ignore
      let v_canvas : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value("#energy-valley-canvas")],
      )
      let v_group_fit : @bridge.V = if @bridge.truth(v_canvas) {
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_canvas, "clientWidth")) -
                @bridge.number(@bridge.value(48)),
              ),
            ) /
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(
                      @bridge.global("Math"),
                      "max",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                      ]),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.call(
                      @bridge.global("Math"),
                      "min",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                      ]),
                    ),
                  ),
                ),
                @bridge.value(90),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_canvas, "clientHeight")) -
                @bridge.number(@bridge.value(100)),
              ),
            ) /
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(
                      @bridge.global("Math"),
                      "max",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                      ]),
                    ),
                  ) -
                  @bridge.number(
                    @bridge.call(
                      @bridge.global("Math"),
                      "min",
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                      ]),
                    ),
                  ),
                ),
                @bridge.value(115),
              ),
            ),
          ),
        ])
      } else {
        @bridge.value(1)
      }
      @bridge.put(
        v_c,
        "z",
        if @bridge.truth(v_building) {
          @bridge.value(1.8)
        } else if @bridge.truth(
            @bridge.get(@bridge.get(v_p, "buildings"), "length"),
          ) {
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.35),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1.65),
              v_group_fit,
            ]),
          ])
        } else {
          @bridge.value(0.95)
        },
      )
      |> ignore
      let v_tile : @bridge.V = @bridge.and_then(
        @bridge.value(!@bridge.truth(v_building)),
        () => @bridge.call(v_tiles.val, "get", [@bridge.get(v_p, "id")]),
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(v_tile, () => {
              @bridge.value(!@bridge.truth(@bridge.invoke(v_bridge.val, [v_p])))
            }),
            () => v_canvas,
          ),
        ) {
        let v_usable_width : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_canvas, "clientWidth")) *
          @bridge.number(
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_canvas, "clientWidth"),
                    @bridge.value(700),
                    ">",
                  ),
                ),
              ) {
              @bridge.value(0.72)
            } else {
              @bridge.value(0.9)
            },
          ),
        )
        @bridge.put(
          v_c,
          "z",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.35),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(2.3),
              @bridge.value(
                @bridge.number(v_usable_width) /
                @bridge.number(@bridge.get(v_tile, "width")),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_canvas, "clientHeight")) -
                    @bridge.number(@bridge.value(120)),
                  ),
                ) /
                @bridge.number(@bridge.get(v_tile, "height")),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          v_c,
          "x",
          @bridge.add(
            @bridge.get(v_c, "x"),
            @bridge.add(
              @bridge.get(v_tile, "left"),
              @bridge.value(
                @bridge.number(@bridge.get(v_tile, "width")) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          v_c,
          "y",
          @bridge.add(
            @bridge.value(
              @bridge.number(@bridge.get(v_ys, @bridge.text(@bridge.value(0)))) -
              @bridge.number(@bridge.get(v_tile, "top")),
            ),
            @bridge.value(
              @bridge.number(@bridge.get(v_tile, "height")) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        |> ignore
      }
      @bridge.put(v_c, "gentleTrialFramed", @bridge.value(true)) |> ignore
    }
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value(".landmark-advanced"),
      ]),
      "hidden",
      @bridge.value(false),
    )
    |> ignore
    @bridge.put(
      v_building_picker.val,
      "hidden",
      @bridge.value(
        !@bridge.truth(@bridge.get(@bridge.get(v_p, "buildings"), "length")),
      ),
    )
    |> ignore
    @bridge.put(
      v_site_toggle.val,
      "hidden",
      @bridge.value(
        !@bridge.truth(@bridge.get(@bridge.get(v_p, "buildings"), "length")),
      ),
    )
    |> ignore
    @bridge.put(
      v_building_picker.val,
      "value",
      @bridge.alternative(@bridge.get(v_building, "id"), () => {
        @bridge.value("center")
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("select[aria-label=\"步行终点\"]"),
      ]),
      "value",
      @bridge.alternative(@bridge.get(v_building, "id"), () => {
        @bridge.get(v_p, "id")
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [@bridge.value("h2")]),
      "textContent",
      @bridge.get(v_p, "title"),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value(".landmark-note"),
      ]),
      "textContent",
      @bridge.get(v_p, "note"),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("[data-action=\"cross\"]"),
      ]),
      "hidden",
      @bridge.value(!@bridge.truth(@bridge.invoke(v_bridge.val, [v_p]))),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("[data-action=\"indoor\"]"),
      ]),
      "hidden",
      @bridge.value(
        !@bridge.equal(@bridge.get(v_p, "id"), @bridge.value("center")),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("[data-action=\"compute\"]"),
      ]),
      "hidden",
      @bridge.value(
        !@bridge.equal(@bridge.get(v_p, "id"), @bridge.value("center")),
      ),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_inspector.val, "querySelectorAll", [
        @bridge.value("[data-place]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_b, "dataset"), "place"),
                  @bridge.get(v_p, "id"),
                ),
              ),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
  v_open_study.val = @bridge.value((
    v_kind : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_district : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_landmark : @bridge.V = @bridge.defaulted(arg_2, () => v_selected.val)
    let v_unit : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(""))
    let v_from_history : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(false)
    })
    let v_close : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("indoor"))),
          () => @bridge.value(@bridge.equal(v_kind, @bridge.value("compute"))),
        ),
      ) {
      let v_deliver : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moonTownSpaceDeliver",
      )
      if @bridge.truth(v_deliver) {
        @bridge.invoke(v_deliver, [@bridge.value("open-center")]) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("compute"))),
          ) {
          @bridge.invoke(v_deliver, [@bridge.value("open-compute")]) |> ignore
        }
      } else {
        let v_route : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(@bridge.global("location"), "href"),
        ])
        @bridge.call(@bridge.get(v_route, "searchParams"), "set", [
          @bridge.value("layer"),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_kind, @bridge.value("compute"))),
            ) {
            @bridge.value("compute")
          } else {
            @bridge.value("indoor")
          },
        ])
        |> ignore
        @bridge.call(@bridge.get(v_route, "searchParams"), "set", [
          @bridge.value("building"),
          @bridge.value("future-center-g3"),
        ])
        |> ignore
        @bridge.call(@bridge.global("location"), "assign", [v_route]) |> ignore
      }
      return @bridge.missing
    }
    let v_tour : @bridge.V = @bridge.value(
      @bridge.equal(v_kind, @bridge.value("wlxk")),
    )
    let v_fab : @bridge.V = @bridge.value(
      @bridge.equal(v_kind, @bridge.value("fab")),
    )
    let v_study_id : @bridge.V = if @bridge.truth(v_fab) {
      @bridge.value("fab")
    } else if @bridge.truth(v_tour) {
      @bridge.value("wlxk")
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("district"))),
      ) {
      @bridge.add(
        @bridge.value("district/"),
        @bridge.alternative(v_district, () => @bridge.value("huiyuan")),
      )
    } else {
      @bridge.add(@bridge.value("landmark/"), @bridge.get(v_landmark, "id"))
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_viewer.val, "dataset"), "study"),
            v_study_id,
          ),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(v_viewer.val) {
      @bridge.call(v_viewer.val, "close", []) |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_from_history))) {
      let v_next : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        @bridge.get(@bridge.global("location"), "href"),
      ])
      @bridge.call(@bridge.get(v_next, "searchParams"), "set", [
        @bridge.value("study"),
        v_study_id,
      ])
      |> ignore
      if @bridge.truth(v_unit) {
        @bridge.call(@bridge.get(v_next, "searchParams"), "set", [
          @bridge.value("unit"),
          v_unit,
        ])
        |> ignore
      } else {
        @bridge.call(@bridge.get(v_next, "searchParams"), "delete", [
          @bridge.value("unit"),
        ])
        |> ignore
      }
      @bridge.invoke(@bridge.get(bindings, "pushMap"), [v_next]) |> ignore
      @bridge.call(@bridge.global("history"), "replaceState", [
        {
          let object_6675 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_6675,
            @bridge.get(@bridge.global("history"), "state"),
          ])
          |> ignore
          @bridge.put(object_6675, "townViewerFrom", @bridge.value(true))
          |> ignore
          object_6675
        },
        @bridge.value(""),
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.global("globalThis"),
      "__moontownStudioOpen",
      @bridge.value(true),
    )
    |> ignore
    let v_url : @bridge.V = if @bridge.truth(v_fab) {
      @bridge.value("fab.html?v=19")
    } else if @bridge.truth(v_tour) {
      @bridge.value("wlxk.html")
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_kind, @bridge.value("district"))),
      ) {
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.value("districts.html"),
            if @bridge.truth(v_unit) {
              @bridge.add(
                @bridge.value("?unit="),
                @bridge.invoke(@bridge.global("encodeURIComponent"), [v_unit]),
              )
            } else {
              @bridge.value("")
            },
          ),
          @bridge.value("#"),
        ),
        @bridge.invoke(@bridge.global("encodeURIComponent"), [
          @bridge.alternative(v_district, () => @bridge.value("huiyuan")),
        ]),
      )
    } else {
      @bridge.value(
        "index.html#" + @bridge.text(@bridge.get(v_landmark, "id")) + "",
      )
    }
    let v_dialog : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("dialog")],
    )
    ({
      v_viewer.val = v_dialog
      v_viewer.val
    })
    |> ignore
    @bridge.put(v_dialog, "className", @bridge.value("town-studio-dialog"))
    |> ignore
    @bridge.put(@bridge.get(v_dialog, "dataset"), "study", v_study_id) |> ignore
    let v_header : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("header")],
    )
    let v_title : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("strong")],
    )
    @bridge.put(
      v_title,
      "textContent",
      if @bridge.truth(v_fab) {
        @bridge.value("晶圆厂")
      } else if @bridge.truth(v_tour) {
        @bridge.value("能源谷漫游")
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_kind, @bridge.value("district"))),
        ) {
        @bridge.value("住宅与园区")
      } else {
        @bridge.add(@bridge.get(v_landmark, "title"), @bridge.value(" · 3D"))
      },
    )
    |> ignore
    @bridge.call(v_dialog, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.get(v_title, "textContent"),
    ])
    |> ignore
    v_close.val = @bridge.call(@bridge.global("document"), "createElement", [
      @bridge.value("button"),
    ])
    @bridge.put(
      v_close.val,
      "innerHTML",
      @bridge.add(
        @bridge.invoke(v_icon.val, [@bridge.value("back")]),
        @bridge.value("<span>小镇</span>"),
      ),
    )
    |> ignore
    @bridge.put(v_close.val, "title", @bridge.value("返回小镇")) |> ignore
    @bridge.call(v_close.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("返回小镇"),
    ])
    |> ignore
    let v_leave : @bridge.V = @bridge.value(() => {
      if @bridge.truth(
          @bridge.and_then(
            @bridge.get(
              @bridge.get(@bridge.global("history"), "state"),
              "townViewerFrom",
            ),
            () => {
              @bridge.call(@bridge.global("document"), "getElementById", [
                @bridge.value("street-overview"),
              ])
            },
          ),
        ) {
        @bridge.call(@bridge.global("history"), "back", []) |> ignore
      } else {
        let v_u : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.get(@bridge.global("location"), "href"),
        ])
        @bridge.call(@bridge.get(v_u, "searchParams"), "delete", [
          @bridge.value("study"),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_u, "searchParams"), "delete", [
          @bridge.value("unit"),
        ])
        |> ignore
        @bridge.call(@bridge.global("history"), "replaceState", [
          @bridge.get(@bridge.global("history"), "state"),
          @bridge.value(""),
          v_u,
        ])
        |> ignore
        @bridge.call(v_dialog, "close", []) |> ignore
      }
      @bridge.missing
    })
    @bridge.put(v_close.val, "onclick", v_leave) |> ignore
    @bridge.call(v_dialog, "addEventListener", [
      @bridge.value("cancel"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.call(v_event, "preventDefault", []) |> ignore
        @bridge.invoke(v_leave, []) |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_header, "append", [v_title, v_close.val]) |> ignore
    let v_frame : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("iframe")],
    )
    @bridge.put(v_frame, "title", @bridge.get(v_title, "textContent")) |> ignore
    @bridge.put(
      v_frame,
      "src",
      @bridge.get(
        @bridge.construct(@bridge.global("URL"), [
          v_url,
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
        "href",
      ),
    )
    |> ignore
    let v_on_message : @bridge.V = @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_event, "origin"),
                @bridge.get(@bridge.global("location"), "origin"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "source"),
                  @bridge.get(v_frame, "contentWindow"),
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_event, "data"),
              @bridge.value("moontown:close-fab"),
            ),
          ),
        ) {
        @bridge.invoke(v_leave, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_event, "data"),
              @bridge.value("moontown:fab-controls-ready"),
            ),
          ),
        ) {
        let v_was_focused : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.global("document"), "activeElement"),
            v_close.val,
          ),
        )
        @bridge.put(
          @bridge.get(v_dialog, "dataset"),
          "fabReady",
          @bridge.value(""),
        )
        |> ignore
        if @bridge.truth(v_was_focused) {
          @bridge.method_if(
            @bridge.method_if(
              @bridge.get(v_frame, "contentDocument"),
              "getElementById",
              [@bridge.value("fab-canvas")],
            ),
            "focus",
            [@bridge.object([("preventScroll", @bridge.value(true))])],
          )
          |> ignore
        }
      }
      @bridge.missing
    })
    if @bridge.truth(v_fab) {
      @bridge.invoke(@bridge.global("addEventListener"), [
        @bridge.value("message"),
        v_on_message,
      ])
      |> ignore
    }
    @bridge.call(v_viewer.val, "append", [v_header, v_frame]) |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_viewer.val,
    ])
    |> ignore
    @bridge.call(v_dialog, "addEventListener", [
      @bridge.value("close"),
      @bridge.value(() => {
        if @bridge.truth(v_fab) {
          @bridge.invoke(@bridge.global("removeEventListener"), [
            @bridge.value("message"),
            v_on_message,
          ])
          |> ignore
        }
        @bridge.call(v_dialog, "remove", []) |> ignore
        if @bridge.truth(@bridge.value(!@bridge.equal(v_viewer.val, v_dialog))) {
          return @bridge.missing
        }
        ({
          v_viewer.val = @bridge.null_value
          v_viewer.val
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownStudioOpen",
          @bridge.value(false),
        )
        |> ignore
        let v_return_target : @bridge.V = if @bridge.truth(v_fab) {
          @bridge.alternative(
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.value("street-location"),
            ]),
            () => {
              @bridge.method_if(v_inspector.val, "querySelector", [
                @bridge.value("[data-action=\"fab\"]"),
              ])
            },
          )
        } else {
          @bridge.method_if(v_inspector.val, "querySelector", [
            if @bridge.truth(
                @bridge.and_then(v_tour, () => {
                  @bridge.value(
                    @bridge.equal(
                      v_district_selection.val,
                      @bridge.value("xingke"),
                    ),
                  )
                }),
              ) {
              @bridge.value("[data-action=\"wlxk\"]")
            } else {
              @bridge.value("[data-action=\"study\"]")
            },
          ])
        }
        @bridge.method_if(v_return_target, "focus", []) |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
      @bridge.object([("once", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.call(v_dialog, "showModal", []) |> ignore
    @bridge.call(v_close.val, "focus", []) |> ignore
    @bridge.missing
  })
  v_walk.val = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
    let v_result : @bridge.V = @bridge.call(v_api.val, "walk", [v_a, v_b])
    ({
      v_frame_actor.val = @bridge.null_value
      v_frame_actor.val
    })
    |> ignore
    ({
      v_paused.val = @bridge.value(false)
      v_paused.val
    })
    |> ignore
    @bridge.put(v_pause_button.val, "textContent", @bridge.value("暂停"))
    |> ignore
    @bridge.put(
      v_pause_button.val,
      "hidden",
      @bridge.put(
        v_stop_button.val,
        "hidden",
        @bridge.value(!@bridge.truth(@bridge.get(v_result, "ok"))),
      ),
    )
    |> ignore
    @bridge.put(v_status.val, "hidden", @bridge.value(false)) |> ignore
    @bridge.put(
      v_status.val,
      "textContent",
      if @bridge.truth(@bridge.get(v_result, "ok")) {
        @bridge.value("演示角色行走中")
      } else {
        @bridge.value("没有可通行路线，请更换起点或终点。")
      },
    )
    |> ignore
    @bridge.put(
      v_progress.val,
      "hidden",
      @bridge.value(!@bridge.truth(@bridge.get(v_result, "ok"))),
    )
    |> ignore
    @bridge.put(
      @bridge.get(
        @bridge.get(@bridge.global("document"), "documentElement"),
        "dataset",
      ),
      "landmarkRoute",
      if @bridge.truth(@bridge.get(v_result, "ok")) {
        @bridge.value("walking")
      } else {
        @bridge.value("disconnected")
      },
    )
    |> ignore
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
  v_install_building_picking.val = @bridge.value(() => {
    let mut v_start : @bridge.V = @bridge.null_value
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("pointerdown"),
      @bridge.value((v_e : @bridge.V) => {
        ({
          v_start = if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(@bridge.get(v_e, "isPrimary"), () => {
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_e, "button"), @bridge.value(0)),
                  )
                }),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_e, "target"), "id"),
                      @bridge.value("energy-valley-canvas"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.object([
              ("id", @bridge.get(v_e, "pointerId")),
              ("x", @bridge.get(v_e, "clientX")),
              ("y", @bridge.get(v_e, "clientY")),
            ])
          } else {
            @bridge.null_value
          }
          v_start
        })
        |> ignore
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("pointermove"),
      @bridge.value((v_e : @bridge.V) => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_start, "id"),
                  @bridge.get(v_e, "pointerId"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "hypot", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_e, "clientX")) -
                        @bridge.number(@bridge.get(v_start, "x")),
                      ),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_e, "clientY")) -
                        @bridge.number(@bridge.get(v_start, "y")),
                      ),
                    ]),
                    @bridge.value(4),
                    ">",
                  ),
                )
              },
            ),
          ) {
          ({
            v_start = @bridge.null_value
            v_start
          })
          |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("pointercancel"),
      @bridge.value(() => {
        ({
          v_start = @bridge.null_value
          v_start
        })
        |> ignore
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("click"),
      @bridge.value((v_e : @bridge.V) => {
        let v_tap : @bridge.V = v_start
        ({
          v_start = @bridge.null_value
          v_start
        })
        |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_tap)), () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_e, "target"), "id"),
                      @bridge.value("energy-valley-canvas"),
                    ),
                  )
                }),
                () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_e, "isTrusted")))
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_e, "target"), "dataset"),
                      "townGesture",
                    ),
                    @bridge.value("drag"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.value("map-lab-panel"),
            ]),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.get(
                @bridge.get(@bridge.get(v_e, "target"), "dataset"),
                "townTool",
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(@bridge.get(v_e, "target"), "dataset"),
                      "townTool",
                    ),
                    @bridge.value("inspect"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_camera : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        if @bridge.truth(
            @bridge.and_then(v_camera, () => {
              @bridge.call(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__townLandmarkPainter",
                ),
                "pick",
                [
                  @bridge.get(v_e, "clientX"),
                  @bridge.get(v_e, "clientY"),
                  @bridge.get(v_e, "target"),
                  v_camera,
                ],
              )
            }),
          ) {
          @bridge.call(v_e, "preventDefault", []) |> ignore
          @bridge.call(v_e, "stopImmediatePropagation", []) |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    |> ignore
    @bridge.missing
  })
  v_setup_u_i.val = @bridge.value(() => {
    ({
      v_inspector.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("section")],
      )
      v_inspector.val
    })
    |> ignore
    @bridge.put(
      v_inspector.val,
      "className",
      @bridge.value("town-landmark-inspector"),
    )
    |> ignore
    @bridge.call(v_inspector.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("地标与三层空间"),
    ])
    |> ignore
    @bridge.put(
      v_inspector.val,
      "innerHTML",
      @bridge.value(
        "<details name=\"moontown-hud-disclosure\"><summary title=\"地标与三层空间\" aria-label=\"地标与三层空间\">" +
        @bridge.text(@bridge.invoke(v_icon.val, [@bridge.value("layers")])) +
        "<b>地标</b></summary><div class=\"landmark-body\"><nav aria-label=\"地标选择\"></nav><div class=\"landmark-heading\"><div><span class=\"landmark-design-badge\">设计模型</span><h2>未来中心</h2></div><button data-action=\"fit\" title=\"查看全镇\" aria-label=\"查看全镇\">" +
        @bridge.text(@bridge.invoke(v_icon.val, [@bridge.value("fit")])) +
        "</button></div><div class=\"landmark-actions\"><button data-action=\"study\" title=\"查看完整 3D 模型，自由旋转\" aria-label=\"查看完整 3D 模型\">" +
        @bridge.text(@bridge.invoke(v_icon.val, [@bridge.value("cube")])) +
        "<span>3D</span></button><button data-action=\"indoor\" title=\"室内设计模型\" aria-label=\"室内设计模型\">" +
        @bridge.text(@bridge.invoke(v_icon.val, [@bridge.value("indoor")])) +
        "<span>室内</span></button><button data-action=\"compute\" title=\"数据中心设计模型\" aria-label=\"数据中心设计模型\">" +
        @bridge.text(@bridge.invoke(v_icon.val, [@bridge.value("server")])) +
        "<span>地下</span></button></div><progress max=\"1\" value=\"0\" hidden aria-label=\"步行进度\"></progress><p class=\"landmark-status\" role=\"status\" hidden></p><details class=\"landmark-advanced\"><summary title=\"步行演示与模型说明\" aria-label=\"Advanced · 步行演示与模型说明\">" +
        @bridge.text(@bridge.invoke(v_icon.val, [@bridge.value("sliders")])) +
        "<span>高级</span></summary><div class=\"landmark-journey\"><label>从 <select aria-label=\"步行起点\"></select></label><label>到 <select aria-label=\"步行终点\"></select></label><button data-action=\"walk\">演示步行</button><button data-action=\"cross\" hidden>演示过桥</button></div><p class=\"landmark-note\"></p><small>本地步行演示，不执行远程任务。室内与数据中心为设计模型，不代表实际楼层或机器位置。</small></details></div></details>",
      ),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_inspector.val, "querySelector", [@bridge.value("details")]),
      "addEventListener",
      [
        @bridge.value("toggle"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.get(
                @bridge.call(v_inspector.val, "querySelector", [
                  @bridge.value("details"),
                ]),
                "open",
              ),
            ) {
            @bridge.method_if(
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value("[aria-label=\"关闭建筑详情\"]"),
              ]),
              "click",
              [],
            )
            |> ignore
          }
          @bridge.missing
        }),
      ],
    )
    |> ignore
    let v_tour : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(@bridge.get(v_tour, "dataset"), "action", @bridge.value("wlxk"))
    |> ignore
    @bridge.put(v_tour, "textContent", @bridge.value("能源谷漫游"))
    |> ignore
    @bridge.put(v_tour, "hidden", @bridge.value(true)) |> ignore
    @bridge.call(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("[data-action=\"study\"]"),
      ]),
      "after",
      [v_tour],
    )
    |> ignore
    let v_nav : @bridge.V = @bridge.call(v_inspector.val, "querySelector", [
      @bridge.value("nav"),
    ])
    for item_12513 in @bridge.entries(@bridge.get(v_api.val, "places")) {
      let v_p : @bridge.V = item_12513
      let v_b : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(@bridge.get(v_b, "dataset"), "place", @bridge.get(v_p, "id"))
      |> ignore
      @bridge.put(
        v_b,
        "textContent",
        @bridge.alternative(
          @bridge.get(
            @bridge.object([
              ("center", @bridge.value("中心")),
              ("vision", @bridge.value("视界")),
              ("east-bridge", @bridge.value("东路桥")),
              ("arch-bridge", @bridge.value("路桥")),
            ]),
            @bridge.text(@bridge.get(v_p, "id")),
          ),
          () => @bridge.get(v_p, "title"),
        ),
      )
      |> ignore
      @bridge.put(v_b, "title", @bridge.get(v_p, "title")) |> ignore
      @bridge.call(v_b, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.get(v_p, "title"),
      ])
      |> ignore
      @bridge.put(
        v_b,
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_set_map_destination.val, [@bridge.get(v_p, "id")])
          |> ignore
          @bridge.invoke(v_focus.val, [v_p]) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_nav, "append", [v_b]) |> ignore
      for
        item_12824 in @bridge.entries(
          @bridge.call(v_inspector.val, "querySelectorAll", [
            @bridge.value(".landmark-journey select"),
          ]),
        ) {
        let v_select : @bridge.V = item_12824
        for
          item_12907 in @bridge.entries(
            @bridge.list(
              @bridge.spread([
                @bridge.list([v_p]),
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(v_p, "buildings"),
                ]),
              ]),
            ),
          ) {
          let v_destination : @bridge.V = item_12907
          @bridge.call(v_select, "add", [
            @bridge.construct(@bridge.global("Option"), [
              @bridge.get(v_destination, "title"),
              @bridge.get(v_destination, "id"),
            ]),
          ])
          |> ignore
        }
      }
    }
    let v_directory : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(v_directory, "textContent", @bridge.value("住宅与园区"))
    |> ignore
    @bridge.put(
      v_directory,
      "onclick",
      @bridge.value(() => {
        @bridge.invoke(v_open_study.val, [@bridge.value("district")])
      }),
    )
    |> ignore
    @bridge.call(v_nav, "after", [v_directory]) |> ignore
    let v_fab : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(@bridge.get(v_fab, "dataset"), "action", @bridge.value("fab"))
    |> ignore
    @bridge.put(v_fab, "textContent", @bridge.value("晶圆厂")) |> ignore
    @bridge.call(v_directory, "after", [v_fab]) |> ignore
    let group_13288 : @bridge.V = @bridge.call(
      v_inspector.val,
      "querySelectorAll",
      [@bridge.value(".landmark-journey select")],
    )
    let v_from : @bridge.V = @bridge.get(group_13288, "0")
    let v_to : @bridge.V = @bridge.get(group_13288, "1")
    @bridge.put(v_to, "value", @bridge.value("vision")) |> ignore
    let v_campus : @bridge.V = @bridge.call(
      @bridge.get(v_api.val, "places"),
      "find",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.value(
            @bridge.equal(@bridge.get(v_p, "id"), @bridge.value("center")),
          )
        }),
      ],
    )
    ({
      v_site_toggle.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      v_site_toggle.val
    })
    |> ignore
    @bridge.put(
      v_site_toggle.val,
      "textContent",
      @bridge.value("街坊与楼栋占地"),
    )
    |> ignore
    @bridge.put(
      v_site_toggle.val,
      "title",
      @bridge.value("按街道和影像复核，边界为道路中心线"),
    )
    |> ignore
    @bridge.call(v_site_toggle.val, "setAttribute", [
      @bridge.value("aria-pressed"),
      @bridge.invoke(@bridge.global("String"), [v_reviewing_site.val]),
    ])
    |> ignore
    @bridge.put(
      v_site_toggle.val,
      "onclick",
      @bridge.value(() => {
        ({
          v_reviewing_site.val = @bridge.value(
            !@bridge.truth(v_reviewing_site.val),
          )
          v_reviewing_site.val
        })
        |> ignore
        @bridge.call(v_site_toggle.val, "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.invoke(@bridge.global("String"), [v_reviewing_site.val]),
        ])
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value(".landmark-journey"),
      ]),
      "before",
      [v_site_toggle.val],
    )
    |> ignore
    ({
      v_building_picker.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("select")],
      )
      v_building_picker.val
    })
    |> ignore
    @bridge.call(v_building_picker.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("未来中心楼栋"),
    ])
    |> ignore
    @bridge.call(v_building_picker.val, "add", [
      @bridge.construct(@bridge.global("Option"), [
        @bridge.value("全园"),
        @bridge.value("center"),
      ]),
    ])
    |> ignore
    for item_13964 in @bridge.entries(@bridge.get(v_campus, "buildings")) {
      let v_b : @bridge.V = item_13964
      @bridge.call(v_building_picker.val, "add", [
        @bridge.construct(@bridge.global("Option"), [
          @bridge.get(v_b, "title"),
          @bridge.get(v_b, "id"),
        ]),
      ])
      |> ignore
    }
    @bridge.put(
      v_building_picker.val,
      "onchange",
      @bridge.value(() => {
        let v_b : Ref[@bridge.V] = Ref(@bridge.missing)
        v_b.val = @bridge.call(@bridge.get(v_campus, "buildings"), "find", [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_b, "id"),
                @bridge.get(v_building_picker.val, "value"),
              ),
            )
          }),
        ])
        @bridge.invoke(v_set_map_destination.val, [
          @bridge.value("center"),
          @bridge.value(false),
          @bridge.get(v_b.val, "id"),
        ])
        |> ignore
        @bridge.invoke(v_focus.val, [v_campus, v_b.val]) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value(".landmark-heading"),
      ]),
      "after",
      [v_building_picker.val],
    )
    |> ignore
    ({
      v_pause_button.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      v_pause_button.val
    })
    |> ignore
    @bridge.put(v_pause_button.val, "textContent", @bridge.value("暂停"))
    |> ignore
    @bridge.put(v_pause_button.val, "hidden", @bridge.value(true)) |> ignore
    @bridge.put(
      v_pause_button.val,
      "onclick",
      @bridge.value(() => {
        ({
          v_paused.val = @bridge.value(!@bridge.truth(v_paused.val))
          v_paused.val
        })
        |> ignore
        @bridge.call(v_api.val, "playback", [
          if @bridge.truth(v_paused.val) {
            @bridge.value("pause")
          } else {
            @bridge.value("resume")
          },
        ])
        |> ignore
        @bridge.put(
          v_pause_button.val,
          "textContent",
          if @bridge.truth(v_paused.val) {
            @bridge.value("继续")
          } else {
            @bridge.value("暂停")
          },
        )
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    ({
      v_stop_button.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      v_stop_button.val
    })
    |> ignore
    @bridge.put(v_stop_button.val, "textContent", @bridge.value("结束步行"))
    |> ignore
    @bridge.put(v_stop_button.val, "hidden", @bridge.value(true)) |> ignore
    @bridge.put(
      v_stop_button.val,
      "onclick",
      @bridge.value(() => {
        @bridge.call(v_api.val, "playback", [@bridge.value("stop")]) |> ignore
        ({
          v_frame_actor.val = @bridge.null_value
          v_frame_actor.val
        })
        |> ignore
        @bridge.put(
          v_pause_button.val,
          "hidden",
          @bridge.put(v_stop_button.val, "hidden", @bridge.value(true)),
        )
        |> ignore
        @bridge.put(v_progress.val, "hidden", @bridge.value(true)) |> ignore
        @bridge.put(
          v_status.val,
          "textContent",
          @bridge.value("本地导航演示已结束"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "documentElement"),
            "dataset",
          ),
          "landmarkRoute",
          @bridge.value("stopped"),
        )
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value(".landmark-journey"),
      ]),
      "append",
      [v_pause_button.val, v_stop_button.val],
    )
    |> ignore
    for
      item_14904 in @bridge.entries(
        @bridge.call(v_inspector.val, "querySelectorAll", [
          @bridge.value("[data-action]"),
        ]),
      ) {
      let v_b : @bridge.V = item_14904
      @bridge.put(
        v_b,
        "onclick",
        @bridge.value(() => {
          let v_a : @bridge.V = @bridge.get(
            @bridge.get(v_b, "dataset"),
            "action",
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(@bridge.equal(v_a, @bridge.value("wlxk"))),
                () => @bridge.value(@bridge.equal(v_a, @bridge.value("fab"))),
              ),
            ) {
            @bridge.invoke(v_open_study.val, [v_a]) |> ignore
          } else if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_a, @bridge.value("study"))),
                () => v_district_selection.val,
              ),
            ) {
            @bridge.invoke(v_open_study.val, [
              @bridge.value("district"),
              v_district_selection.val,
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("study"),
                  @bridge.value("indoor"),
                  @bridge.value("compute"),
                ]),
                "includes",
                [v_a],
              ),
            ) {
            @bridge.invoke(v_open_study.val, [v_a]) |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_a, @bridge.value("walk"))),
            ) {
            @bridge.invoke(v_walk.val, [
              @bridge.get(v_from, "value"),
              @bridge.get(v_to, "value"),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_a, @bridge.value("cross"))),
            ) {
            @bridge.invoke(v_walk.val, [
              @bridge.get(v_selected.val, "id"),
              @bridge.get(v_selected.val, "id"),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_a, @bridge.value("fit"))),
            ) {
            @bridge.put(
              @bridge.call(v_inspector.val, "querySelector", [
                @bridge.value("details"),
              ]),
              "open",
              @bridge.value(false),
            )
            |> ignore
            let v_button : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "getElementById",
              [@bridge.value("street-overview")],
            )
            let v_camera : @bridge.V = @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCamera",
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.method_if(v_button, "getAttribute", [
                      @bridge.value("aria-pressed"),
                    ]),
                    @bridge.value("false"),
                  ),
                ),
              ) {
              if @bridge.truth(v_camera) {
                @bridge.put(v_camera, "streetRefit", @bridge.value(true))
                |> ignore
              }
              @bridge.call(v_button, "click", []) |> ignore
            } else if @bridge.truth(v_camera) {
              if @bridge.truth(v_button) {
                @bridge.invoke(v_set_map_destination.val, [
                  @bridge.value(""),
                  @bridge.value(false),
                  @bridge.value(""),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.put(v_camera, "streetRefit", @bridge.value(true))
                |> ignore
              } else {
                @bridge.put(v_camera, "gentleTrialFramed", @bridge.value(false))
                |> ignore
              }
              @bridge.invoke(v_render.val, []) |> ignore
            }
          }
          @bridge.missing
        }),
      )
      |> ignore
    }
    ({
      v_status.val = @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value(".landmark-status"),
      ])
      v_status.val
    })
    |> ignore
    ({
      v_progress.val = @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("progress"),
      ])
      v_progress.val
    })
    |> ignore
    ({
      v_selected.val = @bridge.get(
        @bridge.get(v_api.val, "places"),
        @bridge.text(@bridge.value(0)),
      )
      v_selected.val
    })
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value(".landmark-note"),
      ]),
      "textContent",
      @bridge.get(v_selected.val, "note"),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("[data-place=\"center\"]"),
      ]),
      "setAttribute",
      [@bridge.value("aria-pressed"), @bridge.value("true")],
    )
    |> ignore
    ({
      v_pins.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("div"),
      ])
      v_pins.val
    })
    |> ignore
    @bridge.put(v_pins.val, "className", @bridge.value("town-landmark-pins"))
    |> ignore
    for item_16143 in @bridge.entries(@bridge.get(v_api.val, "places")) {
      let v_p : @bridge.V = item_16143
      let v_b : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_b, "textContent", @bridge.get(v_p, "title")) |> ignore
      @bridge.put(@bridge.get(v_b, "dataset"), "place", @bridge.get(v_p, "id"))
      |> ignore
      @bridge.put(
        v_b,
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_set_map_destination.val, [@bridge.get(v_p, "id")])
          |> ignore
          @bridge.invoke(v_focus.val, [v_p]) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.call(v_pins.val, "append", [v_b]) |> ignore
    }
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_inspector.val,
      v_pins.val,
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.global("innerWidth"), @bridge.value(700), "<"),
        ),
      ) {
      @bridge.put(
        @bridge.call(v_inspector.val, "querySelector", [
          @bridge.value("details"),
        ]),
        "open",
        @bridge.value(false),
      )
      |> ignore
    }
    let v_town_root : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("app")],
    )
    if @bridge.truth(v_town_root) {
      @bridge.call(
        @bridge.construct(@bridge.global("MutationObserver"), [
          @bridge.value(() => {
            let v_map : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "getElementById",
              [@bridge.value("energy-valley-canvas")],
            )
            @bridge.put(
              v_inspector.val,
              "hidden",
              @bridge.put(
                v_pins.val,
                "hidden",
                @bridge.alternative(@bridge.value(!@bridge.truth(v_map)), () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_map, "offsetParent"),
                      @bridge.null_value,
                    ),
                  )
                }),
              ),
            )
            |> ignore
            if @bridge.truth(
                @bridge.call(@bridge.global("document"), "querySelector", [
                  @bridge.value(".knowledge-library-inspector"),
                ]),
              ) {
              @bridge.put(
                @bridge.call(v_inspector.val, "querySelector", [
                  @bridge.value("details"),
                ]),
                "open",
                @bridge.value(false),
              )
              |> ignore
            }
            @bridge.missing
          }),
        ]),
        "observe",
        [
          v_town_root,
          @bridge.object([
            ("childList", @bridge.value(true)),
            ("subtree", @bridge.value(true)),
          ]),
        ],
      )
      |> ignore
    }
    @bridge.missing
  })
  v_install.val = @bridge.value(() => {
    @bridge.promise(() => {
      if @bridge.truth(
          @bridge.alternative(v_baked.val, () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.global("globalThis"), "__townLandmarks"),
              ),
            )
          }),
        ) {
        return @bridge.missing
      }
      ({
        v_baked.val = @bridge.value(true)
        v_baked.val
      })
      |> ignore
      ({
        v_api.val = @bridge.get(@bridge.global("globalThis"), "__townLandmarks")
        v_api.val
      })
      |> ignore
      match
        @bridge.attempt_async(() => {
          ({
            v_volumes.val = @bridge.checked_call(
              @bridge.checked_call(
                @bridge.get(v_api.val, "places"),
                "flatMap",
                [
                  @bridge.value((v_p : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.get(@bridge.get(v_p, "buildings"), "length"),
                      ) {
                      @bridge.get(v_p, "buildings")
                    } else {
                      @bridge.list([v_p])
                    }
                  }),
                ],
              ),
              "sort",
              [
                @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.add(
                            @bridge.get(v_a, "x"),
                            @bridge.get(v_a, "y"),
                          ),
                        ) -
                        @bridge.number(@bridge.get(v_b, "x")),
                      ),
                    ) -
                    @bridge.number(@bridge.get(v_b, "y")),
                  )
                }),
              ],
            )
            v_volumes.val
          })
          |> ignore
          let v_records : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "loadTownTiles"), [
              v_volumes.val,
            ]),
          )
          for item_17090 in @bridge.entries(v_volumes.val) {
            let v_p : @bridge.V = item_17090
            let v_front : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_record : @bridge.V = @bridge.checked_call(v_records, "find", [
              @bridge.value((v_r : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_r, "id"), @bridge.get(v_p, "id")),
                )
              }),
            ])
            let v_tile : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "decodeTile"), [
                v_record,
              ]),
            )
            v_front.val = if @bridge.truth(@bridge.get(v_record, "front")) {
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "decodeTile"), [
                  @bridge.get(v_record, "front"),
                ]),
              )
            } else {
              @bridge.null_value
            }
            let v_depth : @bridge.V = @bridge.checked_call(
              @bridge.global("Math"),
              "floor",
              [@bridge.add(@bridge.get(v_p, "x"), @bridge.get(v_p, "y"))],
            )
            @bridge.checked_call(v_tiles.val, "set", [
              @bridge.get(v_p, "id"),
              {
                let object_17323 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_17323, v_tile,
                ])
                |> ignore
                @bridge.put(object_17323, "front", v_front.val) |> ignore
                @bridge.put(object_17323, "depth", v_depth) |> ignore
                object_17323
              },
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(v_volumes_by_depth.val, "has", [
                      v_depth,
                    ]),
                  ),
                ),
              ) {
              @bridge.checked_call(v_volumes_by_depth.val, "set", [
                v_depth,
                @bridge.list([]),
              ])
              |> ignore
            }
            @bridge.checked_call(
              @bridge.checked_call(v_volumes_by_depth.val, "get", [v_depth]),
              "push",
              [v_p],
            )
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.global("document"),
                          "documentElement",
                        ),
                        "dataset",
                      ),
                      "landmarkTileSource",
                    ),
                    @bridge.value("baking"),
                  ),
                ),
              ) {
              @bridge.resolve(
                @bridge.checked_construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V) => {
                    @bridge.invoke(@bridge.global("requestAnimationFrame"), [
                      v_resolve,
                    ])
                  }),
                ]),
              )
              |> ignore
            }
          }
          @bridge.checked_invoke(v_setup_u_i.val, []) |> ignore
          @bridge.checked_invoke(v_install_building_picking.val, []) |> ignore
          @bridge.put(
            @bridge.get(@bridge.global("globalThis"), "__townLandmarkPainter"),
            "ready",
            @bridge.value(true),
          )
          |> ignore
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.get(bindings, "traffic"),
                "loadTraffic",
                [],
              ),
              "then",
              [v_render.val],
            ),
            "catch",
            [
              @bridge.value((v_e : @bridge.V) => {
                @bridge.call(@bridge.global("console"), "warn", [
                  @bridge.value("Street activity unavailable:"),
                  v_e,
                ])
              }),
            ],
          )
          |> ignore
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.get(bindings, "districts"),
                "loadDistricts",
                [],
              ),
              "then",
              [
                @bridge.value(() => {
                  @bridge.call(
                    @bridge.get(bindings, "surroundings"),
                    "registerTown",
                    [
                      @bridge.call(@bridge.get(v_api.val, "places"), "find", [
                        @bridge.value((v_p : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_p, "id"),
                              @bridge.value("vision"),
                            ),
                          )
                        }),
                      ]),
                    ],
                  )
                  |> ignore
                  ({
                    v_directory_ready.val = @bridge.value(true)
                    v_directory_ready.val
                  })
                  |> ignore
                  @bridge.invoke(v_apply_map_route.val, []) |> ignore
                  @bridge.invoke(@bridge.global("dispatchEvent"), [
                    @bridge.construct(@bridge.global("Event"), [
                      @bridge.value("town-districts-ready"),
                    ]),
                  ])
                  |> ignore
                  @bridge.invoke(v_render.val, []) |> ignore
                  @bridge.missing
                }),
              ],
            ),
            "catch",
            [
              @bridge.value((v_error : @bridge.V) => {
                @bridge.call(@bridge.global("console"), "warn", [
                  @bridge.value("District geometry unavailable:"),
                  v_error,
                ])
              }),
            ],
          )
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "documentElement"),
              "dataset",
            ),
            "landmarkModels",
            @bridge.value("ready"),
          )
          |> ignore
          let v_requested : @bridge.V = @bridge.checked_call(
            @bridge.checked_construct(@bridge.global("URLSearchParams"), [
              @bridge.get(@bridge.global("location"), "search"),
            ]),
            "get",
            [@bridge.value("landmarks")],
          )
          let v_place : @bridge.V = @bridge.checked_call(
            @bridge.get(v_api.val, "places"),
            "find",
            [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_p, "id"), v_requested),
                  ),
                  () => {
                    @bridge.call(@bridge.get(v_p, "buildings"), "some", [
                      @bridge.value((v_b : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_b, "id"), v_requested),
                        )
                      }),
                    ])
                  },
                )
              }),
            ],
          )
          if @bridge.truth(
              @bridge.and_then(v_place, () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(@bridge.global("history"), "state"),
                      "townCamera",
                    ),
                  ),
                )
              }),
            ) {
            @bridge.checked_invoke(v_focus.val, [
              v_place,
              @bridge.checked_call(@bridge.get(v_place, "buildings"), "find", [
                @bridge.value((v_b : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_b, "id"), v_requested),
                  )
                }),
              ]),
            ])
            |> ignore
          }
          @bridge.checked_invoke(v_render.val, []) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.checked_call(@bridge.global("console"), "error", [
            @bridge.value("Landmark projection unavailable"),
            v_error,
          ])
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "documentElement"),
              "dataset",
            ),
            "landmarkModels",
            @bridge.value("error"),
          )
          |> ignore
          let v_notice : @bridge.V = @bridge.checked_call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("p")],
          )
          @bridge.put(
            v_notice,
            "className",
            @bridge.value("town-landmark-error"),
          )
          |> ignore
          @bridge.put(
            v_notice,
            "textContent",
            @bridge.value(
              "3D 地标未载入；原地图保留。刷新可重试。",
            ),
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(@bridge.global("document"), "body"),
            "append",
            [v_notice],
          )
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_load_shore_geometry.val = @bridge.value(() => {
    return {
      v_shore_request.val = @bridge.or_else(v_shore_request.val, () => {
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.global("fetch"), [
                @bridge.construct(@bridge.global("URL"), [
                  @bridge.value("./town-road-review.json"),
                  @bridge.get(@bridge.get(bindings, "meta"), "url"),
                ]),
              ]),
              "then",
              [
                @bridge.value((v_response : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_response, "ok")),
                      ),
                    ) {
                    return @bridge.throw_error(
                      @bridge.construct(@bridge.global("Error"), [
                        @bridge.value("Road geometry unavailable"),
                      ]),
                    )
                  }
                  return @bridge.call(v_response, "json", [])
                }),
              ],
            ),
            "then",
            [
              @bridge.value((v_data : @bridge.V) => {
                ({
                  v_shore_geometry.val = v_data
                  v_shore_geometry.val
                })
                |> ignore
                return v_data
              }),
            ],
          ),
          "catch",
          [
            @bridge.value((v_error : @bridge.V) => {
              ({
                v_shore_request.val = @bridge.null_value
                v_shore_request.val
              })
              |> ignore
              return @bridge.throw_error(v_error)
            }),
          ],
        )
      })
      v_shore_request.val
    }
  })
  v_review_roads.val = @bridge.value((v_way : @bridge.V) => {
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_shore_review.val)), () => {
          @bridge.value(!@bridge.truth(v_way))
        }),
      ) {
      return @bridge.missing
    }
    @bridge.call(
      @bridge.call(@bridge.invoke(v_load_shore_geometry.val, []), "then", [
        @bridge.value((v_data : @bridge.V) => {
          let v_focus : Ref[@bridge.V] = Ref(@bridge.missing)
          v_focus.val = @bridge.and_then(v_way, () => {
            @bridge.get(@bridge.get(v_data, "focus"), @bridge.text(v_way))
          })
          let v_camera : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(v_focus.val, () => v_camera),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.call(
                          @bridge.construct(@bridge.global("URLSearchParams"), [
                            @bridge.get(@bridge.global("location"), "search"),
                          ]),
                          "get",
                          [@bridge.value("road")],
                        ),
                        v_way,
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(
                        @bridge.get(@bridge.global("history"), "state"),
                        "townCamera",
                      ),
                    ),
                  )
                },
              ),
            ) {
            @bridge.remove(v_camera, "streetTransition") |> ignore
            @bridge.put(v_camera, "streetFollow", @bridge.value(false))
            |> ignore
            @bridge.put(v_camera, "gentleTrialFramed", @bridge.value(true))
            |> ignore
            @bridge.put(
              v_camera,
              "x",
              @bridge.value(
                @bridge.number(@bridge.value(32)) *
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_focus.val, @bridge.text(@bridge.value(0))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_focus.val, @bridge.text(@bridge.value(1))),
                    ),
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              v_camera,
              "y",
              @bridge.value(
                @bridge.number(@bridge.value(16)) *
                @bridge.number(
                  @bridge.add(
                    @bridge.get(v_focus.val, @bridge.text(@bridge.value(0))),
                    @bridge.get(v_focus.val, @bridge.text(@bridge.value(1))),
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.put(v_camera, "z", @bridge.value(1.05)) |> ignore
            if @bridge.truth(v_inspector.val) {
              @bridge.put(
                @bridge.call(v_inspector.val, "querySelector", [
                  @bridge.value("details"),
                ]),
                "open",
                @bridge.value(false),
              )
              |> ignore
            }
          }
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "documentElement"),
              "dataset",
            ),
            "shoreReview",
            if @bridge.truth(v_shore_review.val) {
              @bridge.value("on")
            } else {
              @bridge.value("off")
            },
          )
          |> ignore
          @bridge.invoke(v_render.val, []) |> ignore
          @bridge.missing
        }),
      ]),
      "catch",
      [
        @bridge.value(() => {
          let v_status : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "getElementById",
            [@bridge.value("street-walk-status")],
          )
          if @bridge.truth(v_status) {
            @bridge.put(
              v_status,
              "textContent",
              @bridge.value("路网复核未载入，请重试"),
            )
            |> ignore
          }
          ({
            v_shore_review.val = @bridge.value(false)
            v_shore_review.val
          })
          |> ignore
          let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
            @bridge.get(@bridge.global("location"), "href"),
          ])
          @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
            @bridge.value("shore-review"),
          ])
          |> ignore
          @bridge.call(@bridge.global("history"), "replaceState", [
            @bridge.get(@bridge.global("history"), "state"),
            @bridge.value(""),
            v_url,
          ])
          |> ignore
          @bridge.method_if(
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.value("street-shore-review"),
            ]),
            "setAttribute",
            [@bridge.value("aria-pressed"), @bridge.value("false")],
          )
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "documentElement"),
              "dataset",
            ),
            "shoreReview",
            @bridge.value("error"),
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_draw_road_review.val = @bridge.value((v_ctx : @bridge.V, v_f : @bridge.V) => {
    let v_visible : @bridge.V = @bridge.value((v_x : @bridge.V, v_y : @bridge.V) => {
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                v_x,
                @bridge.value(-@bridge.number(@bridge.value(8))),
                ">=",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_x,
                  @bridge.add(@bridge.get(v_f, "w"), @bridge.value(8)),
                  "<=",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                v_y,
                @bridge.value(-@bridge.number(@bridge.value(8))),
                ">=",
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              v_y,
              @bridge.add(@bridge.get(v_f, "h"), @bridge.value(8)),
              "<=",
            ),
          )
        },
      )
    })
    @bridge.call(v_ctx, "save", []) |> ignore
    @bridge.put(v_ctx, "lineCap", @bridge.value("round")) |> ignore
    @bridge.put(
      v_ctx,
      "lineWidth",
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(2),
        @bridge.value(
          @bridge.number(@bridge.value(4)) *
          @bridge.number(@bridge.get(v_f, "z")),
        ),
      ]),
    )
    |> ignore
    @bridge.put(v_ctx, "strokeStyle", @bridge.value("#c64f3d")) |> ignore
    @bridge.call(v_ctx, "beginPath", []) |> ignore
    for
      item_21140 in @bridge.entries(
        @bridge.get(v_shore_geometry.val, "contacts"),
      ) {
      let group_21150 : @bridge.V = item_21140
      let v_ax : @bridge.V = @bridge.get(group_21150, "0")
      let v_ay : @bridge.V = @bridge.get(group_21150, "1")
      let v_bx : @bridge.V = @bridge.get(group_21150, "2")
      let v_by : @bridge.V = @bridge.get(group_21150, "3")
      let group_21202 : @bridge.V = @bridge.invoke(v_screen.val, [
        @bridge.list([v_ax, v_ay]),
        v_f,
      ])
      let v_x : @bridge.V = @bridge.get(group_21202, "0")
      let v_y : @bridge.V = @bridge.get(group_21202, "1")
      let group_21226 : @bridge.V = @bridge.invoke(v_screen.val, [
        @bridge.list([v_bx, v_by]),
        v_f,
      ])
      let v_u : @bridge.V = @bridge.get(group_21226, "0")
      let v_v : @bridge.V = @bridge.get(group_21226, "1")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "max", [v_x, v_u]),
                    @bridge.value(-@bridge.number(@bridge.value(8))),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "max", [v_y, v_v]),
                      @bridge.value(-@bridge.number(@bridge.value(8))),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "min", [v_x, v_u]),
                    @bridge.add(@bridge.get(v_f, "w"), @bridge.value(8)),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "min", [v_y, v_v]),
                  @bridge.add(@bridge.get(v_f, "h"), @bridge.value(8)),
                  ">",
                ),
              )
            },
          ),
        ) {
        continue
      }
      @bridge.call(v_ctx, "moveTo", [v_x, v_y]) |> ignore
      @bridge.call(v_ctx, "lineTo", [v_u, v_v]) |> ignore
    }
    @bridge.call(v_ctx, "stroke", []) |> ignore
    @bridge.put(v_ctx, "lineWidth", @bridge.value(2)) |> ignore
    @bridge.put(v_ctx, "strokeStyle", @bridge.value("#673e72")) |> ignore
    for
      item_21452 in @bridge.entries(
        @bridge.get(v_shore_geometry.val, "crossings"),
      ) {
      let group_21462 : @bridge.V = item_21452
      let v_gx : @bridge.V = @bridge.get(group_21462, "0")
      let v_gy : @bridge.V = @bridge.get(group_21462, "1")
      let v_lost : @bridge.V = @bridge.get(group_21462, "2")
      let group_21514 : @bridge.V = @bridge.invoke(v_screen.val, [
        @bridge.list([v_gx, v_gy]),
        v_f,
      ])
      let v_x : @bridge.V = @bridge.get(group_21514, "0")
      let v_y : @bridge.V = @bridge.get(group_21514, "1")
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.invoke(v_visible, [v_x, v_y]))),
        ) {
        continue
      }
      @bridge.call(v_ctx, "beginPath", []) |> ignore
      if @bridge.truth(v_lost) {
        @bridge.call(v_ctx, "moveTo", [
          @bridge.value(@bridge.number(v_x) - @bridge.number(@bridge.value(4))),
          @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(4))),
        ])
        |> ignore
        @bridge.call(v_ctx, "lineTo", [
          @bridge.add(v_x, @bridge.value(4)),
          @bridge.add(v_y, @bridge.value(4)),
        ])
        |> ignore
        @bridge.call(v_ctx, "moveTo", [
          @bridge.add(v_x, @bridge.value(4)),
          @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(4))),
        ])
        |> ignore
        @bridge.call(v_ctx, "lineTo", [
          @bridge.value(@bridge.number(v_x) - @bridge.number(@bridge.value(4))),
          @bridge.add(v_y, @bridge.value(4)),
        ])
        |> ignore
      } else {
        @bridge.call(v_ctx, "arc", [
          v_x,
          v_y,
          @bridge.value(4),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
      }
      @bridge.call(v_ctx, "stroke", []) |> ignore
    }
    @bridge.call(v_ctx, "restore", []) |> ignore
    @bridge.missing
  })
  v_focus_in_town.val = @bridge.value((
    v_id : @bridge.V,
    v_component : @bridge.V,
  ) => {
    let v_host : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_place : @bridge.V = @bridge.method_if(
      @bridge.get(v_api.val, "places"),
      "find",
      [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_p, "id"), v_id))
        }),
      ],
    )
    if @bridge.truth(@bridge.and_then(v_place, () => v_inspector.val)) {
      @bridge.invoke(v_focus.val, [
        v_place,
        @bridge.call(@bridge.get(v_place, "buildings"), "find", [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.value(@bridge.equal(@bridge.get(v_b, "id"), v_component))
          }),
        ]),
      ])
      |> ignore
      return @bridge.value(true)
    }
    v_host.val = @bridge.get(
      @bridge.method_if(v_project_list.val, "find", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_p, "id"), v_id))
        }),
      ]),
      "host",
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(bindings, "districts"),
                "focusDistrict",
                [@bridge.alternative(v_host.val, () => v_id)],
              ),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(bindings, "surroundings"), "locate", [
                  v_id,
                  @bridge.call(@bridge.global("document"), "getElementById", [
                    @bridge.value("energy-valley-canvas"),
                  ]),
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownGoldenValleyCamera",
                  ),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    @bridge.invoke(v_render.val, []) |> ignore
    ({
      v_district_selection.val = v_id
      v_district_selection.val
    })
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [
        @bridge.value("[data-action=\"wlxk\"]"),
      ]),
      "hidden",
      @bridge.value(!@bridge.equal(v_id, @bridge.value("xingke"))),
    )
    |> ignore
    let v_summary : @bridge.V = @bridge.call(v_inspector.val, "querySelector", [
      @bridge.value("summary"),
    ])
    @bridge.put(
      @bridge.call(v_summary, "querySelector", [@bridge.value("b")]),
      "textContent",
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_id, @bridge.value("xingke"))),
        ) {
        @bridge.value("星科")
      } else {
        @bridge.value("园区")
      },
    )
    |> ignore
    @bridge.put(v_summary, "title", @bridge.value("住宅与园区")) |> ignore
    @bridge.call(v_summary, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("住宅与园区"),
    ])
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [@bridge.value("details")]),
      "open",
      @bridge.value(
        @bridge.compare(@bridge.global("innerWidth"), @bridge.value(700), ">="),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_inspector.val, "querySelector", [@bridge.value("h2")]),
      "textContent",
      @bridge.value("住宅与园区"),
    )
    |> ignore
    for
      item_22728 in @bridge.entries(
        @bridge.call(v_inspector.val, "querySelectorAll", [
          @bridge.value(
            "[data-action=\"indoor\"],[data-action=\"compute\"],.landmark-advanced",
          ),
        ]),
      ) {
      let v_el : @bridge.V = item_22728
      @bridge.put(v_el, "hidden", @bridge.value(true)) |> ignore
    }
    @bridge.put(
      v_building_picker.val,
      "hidden",
      @bridge.put(v_site_toggle.val, "hidden", @bridge.value(true)),
    )
    |> ignore
    @bridge.call(
      @bridge.call(v_inspector.val, "querySelectorAll", [
        @bridge.value("[data-place]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.value("false"),
          ])
        }),
      ],
    )
    |> ignore
    ({
      v_district_names.val = @bridge.or_else(v_district_names.val, () => {
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.global("fetch"), [
                @bridge.construct(@bridge.global("URL"), [
                  @bridge.value("district-studies.json"),
                  @bridge.get(@bridge.get(bindings, "meta"), "url"),
                ]),
              ]),
              "then",
              [
                @bridge.value((v_r : @bridge.V) => @bridge.call(v_r, "json", [])),
              ],
            ),
            "then",
            [
              @bridge.value((v_db : @bridge.V) => {
                @bridge.construct(@bridge.global("Map"), [
                  @bridge.call(
                    @bridge.get(@bridge.get(v_db, "catalog"), "projects"),
                    "map",
                    [
                      @bridge.value((v_s : @bridge.V) => {
                        @bridge.list([
                          @bridge.get(v_s, "id"),
                          @bridge.get(v_s, "name"),
                        ])
                      }),
                    ],
                  ),
                ])
              }),
            ],
          ),
          "catch",
          [
            @bridge.value(() => {
              ({
                v_district_names.val = @bridge.null_value
                v_district_names.val
              })
              |> ignore
              return @bridge.construct(@bridge.global("Map"), [])
            }),
          ],
        )
      })
      v_district_names.val
    })
    |> ignore
    @bridge.call(v_district_names.val, "then", [
      @bridge.value((v_names : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(!@bridge.equal(v_district_selection.val, v_id)),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.call(v_names, "has", [v_id])),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_title : @bridge.V = @bridge.call(v_names, "get", [v_id])
        @bridge.put(
          @bridge.call(v_inspector.val, "querySelector", [@bridge.value("h2")]),
          "textContent",
          v_title,
        )
        |> ignore
        @bridge.put(v_summary, "title", v_title) |> ignore
        @bridge.call(v_summary, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.add(v_title, @bridge.value(" · 地标")),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    return @bridge.value(true)
  })
  v_projects.val = @bridge.value(() => {
    @bridge.promise(() => {
      ({
        v_project_list.val = @bridge.resolve(
          @bridge.checked_call(
            @bridge.get(bindings, "surroundings"),
            "directory",
            [],
          ),
        )
        v_project_list.val
      })
      |> ignore
      return v_project_list.val
    })
  })
  v_set_map_destination.val = @bridge.value((
    v_id : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_picker : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    let v_component : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value("")
    })
    let v_refit : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let v_u : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.get(@bridge.global("location"), "href"),
    ])
    let v_button : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("street-overview")],
    )
    if @bridge.truth(v_button) {
      @bridge.call(@bridge.get(v_u, "searchParams"), "set", [
        @bridge.value("view"),
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.call(v_button, "getAttribute", [
                  @bridge.value("aria-pressed"),
                ]),
                @bridge.value("true"),
              ),
            ),
          ) {
          @bridge.value("overview")
        } else {
          @bridge.value("living-room")
        },
      ])
      |> ignore
    }
    for
      item_23861 in @bridge.entries(
        @bridge.list([
          @bridge.value("projects"),
          @bridge.value("district"),
          @bridge.value("road"),
          @bridge.value("landmarks"),
          @bridge.value("study"),
          @bridge.value("unit"),
        ]),
      ) {
      let v_k : @bridge.V = item_23861
      @bridge.call(@bridge.get(v_u, "searchParams"), "delete", [v_k]) |> ignore
    }
    if @bridge.truth(v_id) {
      @bridge.call(@bridge.get(v_u, "searchParams"), "set", [
        @bridge.value("district"),
        v_id,
      ])
      |> ignore
    } else if @bridge.truth(v_picker) {
      @bridge.call(@bridge.get(v_u, "searchParams"), "set", [
        @bridge.value("projects"),
        @bridge.value("1"),
      ])
      |> ignore
    }
    if @bridge.truth(v_component) {
      @bridge.call(@bridge.get(v_u, "searchParams"), "set", [
        @bridge.value("landmarks"),
        v_component,
      ])
      |> ignore
    }
    @bridge.invoke(@bridge.get(bindings, "pushMap"), [v_u, v_refit]) |> ignore
    @bridge.missing
  })
  v_show_projects.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_list : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_projects.val, []),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_directory_picker.val))) {
        ({
          v_directory_picker.val = @bridge.checked_call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("select")],
          )
          v_directory_picker.val
        })
        |> ignore
        @bridge.checked_call(v_directory_picker.val, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("定位项目"),
        ])
        |> ignore
        @bridge.put(
          v_directory_picker.val,
          "className",
          @bridge.value("street-button town-project-picker"),
        )
        |> ignore
        @bridge.checked_call(v_directory_picker.val, "add", [
          @bridge.checked_construct(@bridge.global("Option"), [
            @bridge.value("选择项目"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        for
          item_24442 in @bridge.entries(
            @bridge.checked_call(@bridge.global("Object"), "entries", [
              v_regional_landmarks.val,
            ]),
          ) {
          let group_24452 : @bridge.V = item_24442
          let v_id : @bridge.V = @bridge.get(group_24452, "0")
          let v_name : @bridge.V = @bridge.get(group_24452, "1")
          @bridge.checked_call(v_directory_picker.val, "add", [
            @bridge.checked_construct(@bridge.global("Option"), [v_name, v_id]),
          ])
          |> ignore
        }
        for item_24545 in @bridge.entries(v_list) {
          let v_p : @bridge.V = item_24545
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    v_regional_landmarks.val,
                    @bridge.text(@bridge.get(v_p, "id")),
                  ),
                ),
              ),
            ) {
            @bridge.checked_call(v_directory_picker.val, "add", [
              @bridge.checked_construct(@bridge.global("Option"), [
                @bridge.get(v_p, "name"),
                @bridge.get(v_p, "id"),
              ]),
            ])
            |> ignore
          }
        }
        @bridge.put(
          v_directory_picker.val,
          "onchange",
          @bridge.value(() => {
            if @bridge.truth(@bridge.get(v_directory_picker.val, "value")) {
              @bridge.call(
                @bridge.invoke(v_visit_district.val, [
                  @bridge.get(v_directory_picker.val, "value"),
                ]),
                "catch",
                [v_project_error.val],
              )
              |> ignore
            }
            @bridge.missing
          }),
        )
        |> ignore
      }
      let v_mount : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "querySelector",
        [@bridge.value(".street-walk-hud")],
      )
      if @bridge.truth(v_mount) {
        let v_menu : @bridge.V = @bridge.checked_call(v_mount, "closest", [
          @bridge.value(".street-menu"),
        ])
        if @bridge.truth(v_menu) {
          @bridge.put(v_menu, "open", @bridge.value(true)) |> ignore
        }
        @bridge.checked_call(v_mount, "append", [v_directory_picker.val])
        |> ignore
        @bridge.put(v_directory_picker.val, "hidden", @bridge.value(false))
        |> ignore
        @bridge.checked_call(v_directory_picker.val, "focus", []) |> ignore
      }
      @bridge.missing
    })
  })
  v_visit_district.val = @bridge.value((v_key : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.checked_method_if(v_viewer.val, "close", []) |> ignore
      let v_n : @bridge.V = {
        v_route_generation.val = @bridge.add(
          v_route_generation.val,
          @bridge.value(1),
        )
        v_route_generation.val
      }
      @bridge.resolve(@bridge.checked_invoke(v_projects.val, [])) |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.equal(v_n, v_route_generation.val)),
        ) {
        return @bridge.missing
      }
      @bridge.checked_invoke(v_set_map_destination.val, [v_key]) |> ignore
      if @bridge.truth(v_directory_picker.val) {
        @bridge.put(v_directory_picker.val, "hidden", @bridge.value(true))
        |> ignore
        let v_menu : @bridge.V = @bridge.checked_call(
          v_directory_picker.val,
          "closest",
          [@bridge.value(".street-menu")],
        )
        if @bridge.truth(v_menu) {
          @bridge.put(v_menu, "open", @bridge.value(false)) |> ignore
          @bridge.checked_call(
            @bridge.checked_call(v_menu, "querySelector", [
              @bridge.value("summary"),
            ]),
            "focus",
            [@bridge.object([("preventScroll", @bridge.value(true))])],
          )
          |> ignore
        }
      }
      @bridge.checked_method_if(v_inspector.val, "setAttribute", [
        @bridge.value("data-district"),
        @bridge.value(""),
      ])
      |> ignore
      @bridge.checked_invoke(v_focus_in_town.val, [v_key]) |> ignore
      @bridge.missing
    })
  })
  v_apply_map_route.val = @bridge.value(() => {
    let v_n : @bridge.V = {
      v_route_generation.val = @bridge.add(
        v_route_generation.val,
        @bridge.value(1),
      )
      v_route_generation.val
    }
    let v_q : @bridge.V = @bridge.construct(@bridge.global("URLSearchParams"), [
      @bridge.get(@bridge.global("location"), "search"),
    ])
    let v_study : @bridge.V = @bridge.call(v_q, "get", [@bridge.value("study")])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_study))) {
      @bridge.method_if(v_viewer.val, "close", []) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_study, @bridge.value("fab"))),
      ) {
      @bridge.invoke(v_open_study.val, [
        @bridge.value("fab"),
        @bridge.value(""),
        @bridge.null_value,
        @bridge.value(""),
        @bridge.value(true),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_directory_ready.val))) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_study, @bridge.value("wlxk"))),
      ) {
      @bridge.invoke(v_open_study.val, [
        @bridge.value("wlxk"),
        @bridge.value(""),
        v_selected.val,
        @bridge.value(""),
        @bridge.value(true),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.method_if(v_study, "startsWith", [@bridge.value("district/")]),
      ) {
      @bridge.invoke(v_open_study.val, [
        @bridge.value("district"),
        @bridge.call(v_study, "slice", [@bridge.value(9)]),
        v_selected.val,
        @bridge.alternative(@bridge.call(v_q, "get", [@bridge.value("unit")]), () => {
          @bridge.value("")
        }),
        @bridge.value(true),
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.method_if(v_study, "startsWith", [@bridge.value("landmark/")]),
      ) {
      let v_p : Ref[@bridge.V] = Ref(@bridge.missing)
      v_p.val = @bridge.call(@bridge.get(v_api.val, "places"), "find", [
        @bridge.value((v_p : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_p, "id"),
              @bridge.call(v_study, "slice", [@bridge.value(9)]),
            ),
          )
        }),
      ])
      if @bridge.truth(v_p.val) {
        @bridge.invoke(v_open_study.val, [
          @bridge.value("study"),
          @bridge.value(""),
          v_p.val,
          @bridge.value(""),
          @bridge.value(true),
        ])
        |> ignore
      }
    }
    if @bridge.truth(v_directory_picker.val) {
      @bridge.put(v_directory_picker.val, "hidden", @bridge.value(true))
      |> ignore
    }
    if @bridge.truth(v_inspector.val) {
      @bridge.call(v_inspector.val, "toggleAttribute", [
        @bridge.value("data-district"),
        @bridge.call(v_q, "has", [@bridge.value("district")]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_q, "has", [@bridge.value("district")]),
            ),
          ),
        ) {
        @bridge.put(
          @bridge.call(v_inspector.val, "querySelector", [
            @bridge.value("details"),
          ]),
          "open",
          @bridge.value(false),
        )
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.call(v_q, "has", [@bridge.value("district")]),
          () => @bridge.call(v_q, "has", [@bridge.value("projects")]),
        ),
      ) {
      @bridge.call(
        @bridge.call(@bridge.invoke(v_projects.val, []), "then", [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_n, v_route_generation.val)),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.call(v_q, "has", [@bridge.value("district")]),
              ) {
              @bridge.invoke(v_focus_in_town.val, [
                @bridge.call(v_q, "get", [@bridge.value("district")]),
                @bridge.call(v_q, "get", [@bridge.value("landmarks")]),
              ])
              |> ignore
            } else {
              @bridge.invoke(v_show_projects.val, []) |> ignore
            }
            @bridge.invoke(@bridge.get(bindings, "restoreCamera"), []) |> ignore
            @bridge.missing
          }),
        ]),
        "catch",
        [v_project_error.val],
      )
      |> ignore
    } else if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(@bridge.get(bindings, "restoreCamera"), []),
          ),
        ),
      ) {
      @bridge.invoke(v_review_roads.val, [
        @bridge.call(v_q, "get", [@bridge.value("road")]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_project_error.val = @bridge.value(() => {
    let v_status : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("street-walk-status")],
    )
    if @bridge.truth(v_status) {
      @bridge.put(
        v_status,
        "textContent",
        @bridge.value("项目暂未载入，请重试"),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_inside_bridge.val = @bridge.value((v_pos : @bridge.V, v_p : @bridge.V) => {
    let v_dx : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_pos, @bridge.text(@bridge.value(0)))) -
      @bridge.number(@bridge.get(v_p, "x")),
    )
    let v_dy : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_pos, @bridge.text(@bridge.value(1)))) -
      @bridge.number(@bridge.get(v_p, "y")),
    )
    let group_33289 : @bridge.V = @bridge.get(v_p, "east")
    let v_a : @bridge.V = @bridge.get(group_33289, "0")
    let v_b : @bridge.V = @bridge.get(group_33289, "1")
    let group_33302 : @bridge.V = @bridge.get(v_p, "south")
    let v_c : @bridge.V = @bridge.get(group_33302, "0")
    let v_d : @bridge.V = @bridge.get(group_33302, "1")
    let v_det : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(@bridge.number(v_a) * @bridge.number(v_d))) -
      @bridge.number(@bridge.value(@bridge.number(v_b) * @bridge.number(v_c))),
    )
    let v_u : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_dx) * @bridge.number(v_d)),
          ) -
          @bridge.number(
            @bridge.value(@bridge.number(v_dy) * @bridge.number(v_c)),
          ),
        ),
      ) /
      @bridge.number(v_det),
    )
    let v_v : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_dy) * @bridge.number(v_a)),
          ) -
          @bridge.number(
            @bridge.value(@bridge.number(v_dx) * @bridge.number(v_b)),
          ),
        ),
      ) /
      @bridge.number(v_det),
    )
    return @bridge.and_then(
      @bridge.value(
        @bridge.compare(
          @bridge.call(@bridge.global("Math"), "abs", [v_u]),
          @bridge.get(v_p, "halfWidth"),
          "<",
        ),
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("Math"), "abs", [v_v]),
            @bridge.get(v_p, "halfDepth"),
            "<",
          ),
        )
      },
    )
  })
  v_tiles.val = @bridge.construct(@bridge.global("Map"), [])
  v_selected.val = @bridge.missing
  v_api.val = @bridge.missing
  v_inspector.val = @bridge.missing
  v_pins.val = @bridge.missing
  v_status.val = @bridge.missing
  v_progress.val = @bridge.missing
  v_viewer.val = @bridge.missing
  v_building_picker.val = @bridge.missing
  v_volumes.val = @bridge.list([])
  v_volumes_by_depth.val = @bridge.construct(@bridge.global("Map"), [])
  v_reviewing_site.val = @bridge.value(
    @bridge.equal(
      @bridge.call(
        @bridge.construct(@bridge.global("URLSearchParams"), [
          @bridge.get(@bridge.global("location"), "search"),
        ]),
        "get",
        [@bridge.value("site-review")],
      ),
      @bridge.value("1"),
    ),
  )
  v_site_toggle.val = @bridge.missing
  v_district_selection.val = @bridge.missing
  v_district_names.val = @bridge.missing
  v_frame_actor.val = @bridge.missing
  v_baked.val = @bridge.value(false)
  v_paused.val = @bridge.value(false)
  v_pause_button.val = @bridge.missing
  v_stop_button.val = @bridge.missing
  @bridge.put(
    @bridge.get(
      @bridge.get(@bridge.global("document"), "documentElement"),
      "dataset",
    ),
    "landmarkModels",
    @bridge.value("loading"),
  )
  |> ignore
  v_bridge.val = @bridge.value((v_p : @bridge.V) => {
    @bridge.call(@bridge.get(v_p, "id"), "endsWith", [@bridge.value("bridge")])
  })
  v_screen.val = @bridge.value((
    v_p : @bridge.V,
    v_f : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_h : @bridge.V = @bridge.defaulted(arg_2, () => @bridge.value(0))
    @bridge.list([
      @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.get(v_f, "w")) /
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
                        @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ),
                ),
              ) -
              @bridge.number(@bridge.get(v_f, "cx")),
            ),
          ) *
          @bridge.number(@bridge.get(v_f, "z")),
        ),
      ),
      @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.get(v_f, "h")) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.value(16)) *
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                          @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                        ),
                      ),
                    ),
                  ) -
                  @bridge.number(@bridge.get(v_f, "cy")),
                ),
              ) -
              @bridge.number(v_h),
            ),
          ) *
          @bridge.number(@bridge.get(v_f, "z")),
        ),
      ),
    ])
  })
  v_render.val = @bridge.value(() => {
    @bridge.method_if(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyRender",
      [@bridge.value("landmark-interaction")],
    )
  })
  v_icon.val = @bridge.value((v_name : @bridge.V) => {
    @bridge.value(
      "<svg class=\"town-ui-svg\" aria-hidden=\"true\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"" +
      @bridge.text(
        @bridge.get(
          @bridge.object([
            (
              "layers",
              @bridge.value(
                "M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5",
              ),
            ),
            (
              "cube",
              @bridge.value("M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10"),
            ),
            (
              "indoor",
              @bridge.value("M4 22V3h16v19M2 22h20M9 22V9h6v13M12 14h.01"),
            ),
            (
              "server",
              @bridge.value(
                "M3 3h18v7H3zM3 14h18v7H3zM6 6h1M6 17h1M11 6h7M11 17h7",
              ),
            ),
            ("fit", @bridge.value("M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5")),
            (
              "sliders",
              @bridge.value(
                "M4 3v6m0 6v6M12 3v12m0 4v2M20 3v2m0 6v10M1 9h6v6H1zM9 15h6v4H9zM17 5h6v6h-6z",
              ),
            ),
            ("back", @bridge.value("M15 5l-7 7 7 7M8 12h13")),
          ]),
          @bridge.text(v_name),
        ),
      ) +
      "\"></path></svg>",
    )
  })
  let v_region_request : @bridge.V = @bridge.construct(
    @bridge.global("URLSearchParams"),
    [@bridge.get(@bridge.global("location"), "search")],
  )
  v_shore_review.val = @bridge.value(
    @bridge.equal(
      @bridge.call(v_region_request, "get", [@bridge.value("shore-review")]),
      @bridge.value("1"),
    ),
  )
  v_shore_geometry.val = @bridge.missing
  v_shore_request.val = @bridge.missing
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("click"),
    @bridge.value((v_event : @bridge.V) => {
      let v_control : @bridge.V = @bridge.method_if(
        @bridge.get(v_event, "target"),
        "closest",
        [@bridge.value("#street-shore-review")],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_control))) {
        return @bridge.missing
      }
      ({
        v_shore_review.val = @bridge.value(!@bridge.truth(v_shore_review.val))
        v_shore_review.val
      })
      |> ignore
      @bridge.call(v_control, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.global("String"), [v_shore_review.val]),
      ])
      |> ignore
      let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        @bridge.get(@bridge.global("location"), "href"),
      ])
      if @bridge.truth(v_shore_review.val) {
        @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
          @bridge.value("shore-review"),
          @bridge.value("1"),
        ])
        |> ignore
      } else {
        @bridge.call(@bridge.get(v_url, "searchParams"), "delete", [
          @bridge.value("shore-review"),
        ])
        |> ignore
      }
      @bridge.call(@bridge.global("history"), "replaceState", [
        @bridge.get(@bridge.global("history"), "state"),
        @bridge.value(""),
        v_url,
      ])
      |> ignore
      if @bridge.truth(v_shore_review.val) {
        @bridge.invoke(v_review_roads.val, []) |> ignore
      } else {
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "documentElement"),
            "dataset",
          ),
          "shoreReview",
          @bridge.value("off"),
        )
        |> ignore
        @bridge.invoke(v_render.val, []) |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  v_directory_ready.val = @bridge.value(false)
  v_directory_picker.val = @bridge.missing
  v_route_generation.val = @bridge.value(0)
  v_regional_landmarks.val = @bridge.object([
    ("center", @bridge.value("未来中心")),
    ("vision", @bridge.value("未来视界")),
    ("east-bridge", @bridge.value("未来科学城东路桥")),
    ("arch-bridge", @bridge.value("未来科学城路桥")),
  ])
  v_project_list.val = @bridge.missing
  @bridge.invoke(@bridge.global("addEventListener"), [
    @bridge.value("town-map-route"),
    v_apply_map_route.val,
  ])
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("click"),
    @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
            @bridge.value("#street-fab"),
          ]),
        ) {
        @bridge.invoke(v_open_study.val, [@bridge.value("fab")]) |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  if @bridge.truth(
      @bridge.value(
        @bridge.equal(
          @bridge.call(
            @bridge.construct(@bridge.global("URLSearchParams"), [
              @bridge.get(@bridge.global("location"), "search"),
            ]),
            "get",
            [@bridge.value("study")],
          ),
          @bridge.value("fab"),
        ),
      ),
    ) {
    @bridge.invoke(v_apply_map_route.val, []) |> ignore
  }
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("click"),
    @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.method_if(
                          @bridge.get(v_event, "target"),
                          "closest",
                          [@bridge.value("#street-project-distribution")],
                        ),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_event, "button"),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                  () => @bridge.get(v_event, "ctrlKey"),
                ),
                () => @bridge.get(v_event, "metaKey"),
              ),
              () => @bridge.get(v_event, "shiftKey"),
            ),
            () => @bridge.get(v_event, "altKey"),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.call(v_event, "preventDefault", []) |> ignore
      if @bridge.truth(@bridge.value(!@bridge.truth(v_directory_ready.val))) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_directory_picker.val, "isConnected"), () => {
            @bridge.value(
              !@bridge.truth(@bridge.get(v_directory_picker.val, "hidden")),
            )
          }),
        ) {
        @bridge.put(v_directory_picker.val, "hidden", @bridge.value(true))
        |> ignore
        @bridge.invoke(v_set_map_destination.val, [@bridge.value("")]) |> ignore
        return @bridge.missing
      }
      @bridge.invoke(v_set_map_destination.val, [
        @bridge.value(""),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.invoke(v_show_projects.val, []), "catch", [
        v_project_error.val,
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.put(
    @bridge.global("globalThis"),
    "__townLandmarkPainter",
    {
      let object_27335 = @bridge.object([])
      @bridge.put(object_27335, "ready", @bridge.value(false)) |> ignore
      @bridge.put(
        object_27335,
        "districtReserved",
        @bridge.get(@bridge.get(bindings, "districts"), "reserved"),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "districtReady",
        @bridge.get(@bridge.get(bindings, "districts"), "ready"),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "warmGround",
        @bridge.get(@bridge.get(bindings, "surroundings"), "warmGround"),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "drawSurroundings",
        @bridge.value((
          v_ctx : @bridge.V,
          v_cx : @bridge.V,
          v_cy : @bridge.V,
          v_z : @bridge.V,
          v_w : @bridge.V,
          v_h : @bridge.V,
        ) => {
          @bridge.call(@bridge.get(bindings, "surroundings"), "ground", [
            v_ctx,
            @bridge.object([
              ("cx", v_cx),
              ("cy", v_cy),
              ("z", v_z),
              ("w", v_w),
              ("h", v_h),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "openXingkeTour",
        @bridge.value(() => {
          @bridge.invoke(v_open_study.val, [@bridge.value("wlxk")]) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "visitDistrict",
        @bridge.value((v_key : @bridge.V) => {
          @bridge.call(@bridge.invoke(v_visit_district.val, [v_key]), "catch", [
            v_project_error.val,
          ])
          |> ignore
          return @bridge.value(true)
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "expandTrafficBand",
        @bridge.value((
          v_bounds : @bridge.V,
          v_first : @bridge.V,
          v_last : @bridge.V,
          v_f : @bridge.V,
        ) => {
          {
            let mut v_d : @bridge.V = v_first
            let mut first_27697 = true
            while true {
              if first_27697 {
                first_27697 = false
              } else {
                ({
                  let prior = v_d
                  ({
                    v_d = @bridge.add(v_d, @bridge.value(1))
                    v_d
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_d, v_last, "<=")),
                ) {
                break
              }
              for
                item_27734 in @bridge.entries(
                  @bridge.alternative(
                    @bridge.call(v_volumes_by_depth.val, "get", [v_d]),
                    () => @bridge.list([]),
                  ),
                ) {
                let v_p : @bridge.V = item_27734
                let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
                let v_tile : @bridge.V = @bridge.call(v_tiles.val, "get", [
                  @bridge.get(v_p, "id"),
                ])
                v_y.val = @bridge.get(
                  @bridge.invoke(v_screen.val, [
                    @bridge.list([@bridge.get(v_p, "x"), @bridge.get(v_p, "y")]),
                    v_f,
                  ]),
                  @bridge.text(@bridge.value(1)),
                )
                @bridge.put(
                  v_bounds,
                  "top",
                  @bridge.call(@bridge.global("Math"), "min", [
                    @bridge.get(v_bounds, "top"),
                    @bridge.value(
                      @bridge.number(v_y.val) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.add(
                              @bridge.get(v_tile, "top"),
                              @bridge.value(128),
                            ),
                          ) *
                          @bridge.number(@bridge.get(v_f, "z")),
                        ),
                      ),
                    ),
                  ]),
                )
                |> ignore
                @bridge.put(
                  v_bounds,
                  "bottom",
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.get(v_bounds, "bottom"),
                    @bridge.add(
                      v_y.val,
                      @bridge.value(
                        @bridge.number(
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(@bridge.get(v_tile, "height")) -
                              @bridge.number(@bridge.get(v_tile, "top")),
                            ),
                            @bridge.value(128),
                          ),
                        ) *
                        @bridge.number(@bridge.get(v_f, "z")),
                      ),
                    ),
                  ]),
                )
                |> ignore
              }
              @bridge.call(
                @bridge.get(bindings, "districts"),
                "expandTrafficBand",
                [v_bounds, v_d, v_f],
              )
              |> ignore
            }
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "trafficStats",
        @bridge.get(@bridge.get(bindings, "traffic"), "stats"),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "trafficLayers",
        @bridge.get(@bridge.get(bindings, "traffic"), "layers"),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "canWalkDistrict",
        @bridge.value((v_key : @bridge.V) => {
          return @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.method_if(v_api.val, "route", [
                  @bridge.value("center"),
                  @bridge.add(@bridge.value("district:"), v_key),
                ]),
                "ok",
              ),
              @bridge.value(true),
            ),
          )
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "walkDistrict",
        @bridge.value((v_key : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(object_27335, "canWalkDistrict", [v_key]),
                ),
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.method_if(v_viewer.val, "close", []) |> ignore
          @bridge.invoke(v_set_map_destination.val, [v_key]) |> ignore
          @bridge.invoke(v_walk.val, [
            @bridge.value("center"),
            @bridge.add(@bridge.value("district:"), v_key),
          ])
          |> ignore
          @bridge.put(
            @bridge.call(v_inspector.val, "querySelector", [
              @bridge.value("details"),
            ]),
            "open",
            @bridge.value(true),
          )
          |> ignore
          return @bridge.value(true)
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "draw",
        @bridge.value((
          v_ctx : @bridge.V,
          v_depth : @bridge.V,
          v_cx : @bridge.V,
          v_cy : @bridge.V,
          v_z : @bridge.V,
          v_w : @bridge.V,
          v_h : @bridge.V,
          v_seconds : @bridge.V,
          v_reduced : @bridge.V,
          v_hour : @bridge.V,
        ) => {
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(object_27335, "ready"))),
            ) {
            return @bridge.missing
          }
          let v_f : @bridge.V = @bridge.object([
            ("cx", v_cx),
            ("cy", v_cy),
            ("z", v_z),
            ("w", v_w),
            ("h", v_h),
          ])
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(@bridge.equal(v_depth, @bridge.value(0))),
                  () => v_shore_review.val,
                ),
                () => v_shore_geometry.val,
              ),
            ) {
            @bridge.invoke(v_draw_road_review.val, [v_ctx, v_f]) |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_depth, @bridge.value(0))),
                () => v_reviewing_site.val,
              ),
            ) {
            let v_campus : @bridge.V = @bridge.call(
              @bridge.get(v_api.val, "places"),
              "find",
              [
                @bridge.value((v_p : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_p, "id"),
                      @bridge.value("center"),
                    ),
                  )
                }),
              ],
            )
            let v_colors : @bridge.V = @bridge.object([
              ("excluded-west", @bridge.value("#817969")),
              ("west", @bridge.value("#659187")),
              ("middle-west", @bridge.value("#477b9b")),
              ("middle-east", @bridge.value("#477b9b")),
              ("east", @bridge.value("#8f6d9a")),
            ])
            let v_polygon : @bridge.V = @bridge.value((
              v_ring : @bridge.V,
              v_color : @bridge.V,
              v_opacity : @bridge.V,
            ) => {
              @bridge.call(v_ctx, "beginPath", []) |> ignore
              for
                item_28846 in @bridge.entries(
                  @bridge.call(v_ring, "entries", []),
                ) {
                let group_28856 : @bridge.V = item_28846
                let v_i : @bridge.V = @bridge.get(group_28856, "0")
                let v_point : @bridge.V = @bridge.get(group_28856, "1")
                let group_28891 : @bridge.V = @bridge.invoke(v_screen.val, [
                  v_point, v_f,
                ])
                let v_x : @bridge.V = @bridge.get(group_28891, "0")
                let v_y : @bridge.V = @bridge.get(group_28891, "1")
                if @bridge.truth(v_i) {
                  @bridge.call(v_ctx, "lineTo", [v_x, v_y]) |> ignore
                } else {
                  @bridge.call(v_ctx, "moveTo", [v_x, v_y]) |> ignore
                }
              }
              @bridge.call(v_ctx, "closePath", []) |> ignore
              @bridge.put(v_ctx, "fillStyle", v_color) |> ignore
              @bridge.put(v_ctx, "globalAlpha", v_opacity) |> ignore
              @bridge.call(v_ctx, "fill", []) |> ignore
              @bridge.put(v_ctx, "globalAlpha", @bridge.value(0.95)) |> ignore
              @bridge.put(v_ctx, "strokeStyle", v_color) |> ignore
              @bridge.call(v_ctx, "stroke", []) |> ignore
              @bridge.missing
            })
            @bridge.call(v_ctx, "save", []) |> ignore
            @bridge.put(
              v_ctx,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1),
                @bridge.get(v_f, "z"),
              ]),
            )
            |> ignore
            for item_29155 in @bridge.entries(@bridge.get(v_campus, "blocks")) {
              let v_block : @bridge.V = item_29155
              @bridge.invoke(v_polygon, [
                @bridge.get(v_block, "ring"),
                @bridge.get(v_colors, @bridge.text(@bridge.get(v_block, "id"))),
                @bridge.value(0.18),
              ])
              |> ignore
            }
            for
              item_29236 in @bridge.entries(@bridge.get(v_campus, "buildings")) {
              let v_b : @bridge.V = item_29236
              @bridge.invoke(v_polygon, [
                @bridge.get(v_b, "footprint"),
                @bridge.value("#163f42"),
                @bridge.value(0.24),
              ])
              |> ignore
            }
            @bridge.call(v_ctx, "restore", []) |> ignore
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_depth, @bridge.value(0))),
            ) {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.get(@bridge.get(bindings, "traffic"), "layers"),
                      "recording",
                      [],
                    ),
                  ),
                ),
              ) {
              @bridge.call(@bridge.get(bindings, "traffic"), "prepare", [
                v_f, v_seconds, v_reduced, v_hour,
              ])
              |> ignore
            }
            @bridge.call(@bridge.get(bindings, "districts"), "setHour", [v_hour])
            |> ignore
            @bridge.call(@bridge.get(bindings, "traffic"), "draw", [
              v_ctx,
              @bridge.value(-@bridge.number(@bridge.value(1))),
              v_f,
            ])
            |> ignore
            @bridge.call(
              @bridge.get(bindings, "surroundings"),
              "drawBuildings",
              [v_ctx, v_f],
            )
            |> ignore
          }
          @bridge.call(@bridge.get(bindings, "traffic"), "draw", [
            v_ctx, v_depth, v_f,
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "districts"), "drawDepth", [
            v_ctx, v_depth, v_f,
          ])
          |> ignore
          let v_row : @bridge.V = @bridge.call(v_volumes_by_depth.val, "get", [
            v_depth,
          ])
          if @bridge.truth(v_row) {
            for item_29618 in @bridge.entries(v_row) {
              let v_p : @bridge.V = item_29618
              if @bridge.truth(@bridge.invoke(v_bridge.val, [v_p])) {
                @bridge.invoke(v_paint_approaches.val, [v_ctx, v_p, v_f])
                |> ignore
              }
              @bridge.invoke(v_paint.val, [
                v_ctx,
                v_p,
                @bridge.call(v_tiles.val, "get", [@bridge.get(v_p, "id")]),
                v_f,
              ])
              |> ignore
            }
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_depth, @bridge.value(431))),
            ) {
            @bridge.call(object_27335, "projectPins", [v_f]) |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "wheelArtBlocked",
        @bridge.value(() => {
          return @bridge.alternative(
            @bridge.alternative(v_reviewing_site.val, () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.value(!@bridge.truth(v_shore_review.val)),
                ),
              )
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_frame_actor.val, "position")),
                  ),
                ),
              )
            },
          )
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "projectPins",
        @bridge.value((v_f : @bridge.V) => {
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_pins.val)), () => {
                @bridge.value(!@bridge.truth(v_api.val))
              }),
            ) {
            return @bridge.missing
          }
          let group_29886 : @bridge.V = v_f
          let v_w : @bridge.V = @bridge.get(group_29886, "w")
          let v_h : @bridge.V = @bridge.get(group_29886, "h")
          let v_z : @bridge.V = @bridge.get(group_29886, "z")
          let v_rect : @bridge.V = @bridge.method_if(
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.value("energy-valley-canvas"),
            ]),
            "getBoundingClientRect",
            [],
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_rect))) {
            return @bridge.missing
          }
          for item_30017 in @bridge.entries(@bridge.get(v_pins.val, "children")) {
            let v_b : @bridge.V = item_30017
            let v_p : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
            v_p.val = @bridge.call(@bridge.get(v_api.val, "places"), "find", [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_p, "id"),
                    @bridge.get(@bridge.get(v_b, "dataset"), "place"),
                  ),
                )
              }),
            ])
            let group_30104 : @bridge.V = @bridge.invoke(v_screen.val, [
              @bridge.list([
                @bridge.get(v_p.val, "x"),
                @bridge.get(v_p.val, "y"),
              ]),
              v_f,
            ])
            v_x.val = @bridge.get(group_30104, "0")
            v_y.val = @bridge.get(group_30104, "1")
            @bridge.put(
              @bridge.get(v_b, "style"),
              "left",
              @bridge.value(
                "" +
                @bridge.text(@bridge.add(@bridge.get(v_rect, "left"), v_x.val)) +
                "px",
              ),
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_b, "style"),
              "top",
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.add(
                    @bridge.add(
                      @bridge.get(v_rect, "top"),
                      @bridge.call(
                        @bridge.invoke(@bridge.get(bindings, "forCanvas"), [
                          @bridge.call(
                            @bridge.global("document"),
                            "getElementById",
                            [@bridge.value("energy-valley-canvas")],
                          ),
                        ]),
                        "screenY",
                        [v_x.val, v_y.val],
                      ),
                    ),
                    @bridge.value(18),
                  ),
                ) +
                "px",
              ),
            )
            |> ignore
            @bridge.put(
              v_b,
              "hidden",
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(v_x.val, @bridge.value(0), "<"),
                      ),
                      () => @bridge.value(@bridge.compare(v_x.val, v_w, ">")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_y.val, @bridge.value(0), "<"),
                      )
                    },
                  ),
                  () => @bridge.value(@bridge.compare(v_y.val, v_h, ">")),
                ),
                () => {
                  @bridge.value(@bridge.compare(v_z, @bridge.value(0.13), "<"))
                },
              ),
            )
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "drawRoute",
        @bridge.value((
          v_ctx : @bridge.V,
          v_path : @bridge.V,
          v_position : @bridge.V,
          v_done : @bridge.V,
          v_cx : @bridge.V,
          v_cy : @bridge.V,
          v_z : @bridge.V,
          v_w : @bridge.V,
          v_h : @bridge.V,
          v_draw_agent : @bridge.V,
        ) => {
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(object_27335, "ready"))),
            ) {
            return @bridge.missing
          }
          let v_f : @bridge.V = @bridge.object([
            ("cx", v_cx),
            ("cy", v_cy),
            ("z", v_z),
            ("w", v_w),
            ("h", v_h),
          ])
          ({
            v_frame_actor.val = @bridge.object([
              ("position", v_position),
              ("progress", v_done),
            ])
            v_frame_actor.val
          })
          |> ignore
          let v_selected_bridge : @bridge.V = @bridge.call(
            @bridge.get(v_api.val, "places"),
            "find",
            [
              @bridge.value((v_p : @bridge.V) => {
                @bridge.and_then(@bridge.invoke(v_bridge.val, [v_p]), () => {
                  @bridge.invoke(v_inside_bridge.val, [v_position, v_p])
                })
              }),
            ],
          )
          let v_elevation : @bridge.V = @bridge.value(0)
          @bridge.call(v_ctx, "save", []) |> ignore
          @bridge.call(v_ctx, "beginPath", []) |> ignore
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_30670 = true
            while true {
              if first_30670 {
                first_30670 = false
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
                  @bridge.value(
                    @bridge.compare(v_i, @bridge.get(v_path, "length"), "<"),
                  ),
                ) {
                break
              }
              let v_a : @bridge.V = @bridge.invoke(v_screen.val, [
                @bridge.get(v_path, @bridge.text(v_i)),
                v_f,
              ])
              (if @bridge.truth(v_i) {
                @bridge.call(
                  v_ctx,
                  "lineTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_a]),
                  ]),
                )
              } else {
                @bridge.call(
                  v_ctx,
                  "moveTo",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_a]),
                  ]),
                )
              })
              |> ignore
            }
          }
          @bridge.put(v_ctx, "strokeStyle", @bridge.value("#4d8174")) |> ignore
          @bridge.put(v_ctx, "lineWidth", @bridge.value(2)) |> ignore
          @bridge.call(v_ctx, "setLineDash", [
            @bridge.list([@bridge.value(4), @bridge.value(5)]),
          ])
          |> ignore
          @bridge.call(v_ctx, "stroke", []) |> ignore
          @bridge.call(v_ctx, "setLineDash", [@bridge.list([])]) |> ignore
          let group_30873 : @bridge.V = @bridge.invoke(v_screen.val, [
            v_position, v_f, v_elevation,
          ])
          let v_x : @bridge.V = @bridge.get(group_30873, "0")
          let v_y : @bridge.V = @bridge.get(group_30873, "1")
          @bridge.invoke(v_draw_agent, [v_x, v_y]) |> ignore
          @bridge.call(@bridge.get(bindings, "districts"), "drawNearer", [
            v_ctx, v_position, v_f,
          ])
          |> ignore
          for item_31129 in @bridge.entries(v_volumes.val) {
            let v_p : @bridge.V = item_31129
            let v_t : @bridge.V = @bridge.call(v_tiles.val, "get", [
              @bridge.get(v_p, "id"),
            ])
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_selected_bridge, "id"),
                    @bridge.get(v_p, "id"),
                  ),
                ),
              ) {
              @bridge.invoke(v_paint.val, [
                v_ctx,
                v_p,
                @bridge.get(v_t, "front"),
                v_f,
              ])
              |> ignore
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.add(@bridge.get(v_p, "x"), @bridge.get(v_p, "y")),
                    @bridge.add(
                      @bridge.get(v_position, @bridge.text(@bridge.value(0))),
                      @bridge.get(v_position, @bridge.text(@bridge.value(1))),
                    ),
                    ">",
                  ),
                ),
              ) {
              @bridge.invoke(v_paint.val, [v_ctx, v_p, v_t, v_f]) |> ignore
            }
          }
          @bridge.call(v_ctx, "restore", []) |> ignore
          @bridge.put(v_progress.val, "value", v_done) |> ignore
          let v_label : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_done, @bridge.value(1), ">=")),
            ) {
            @bridge.value("演示已到达")
          } else if @bridge.truth(v_paused.val) {
            @bridge.value("演示已暂停")
          } else {
            @bridge.value("演示角色行走中")
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_status.val, "textContent"),
                  v_label,
                ),
              ),
            ) {
            @bridge.put(v_status.val, "textContent", v_label) |> ignore
          }
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.global("document"), "documentElement"),
              "dataset",
            ),
            "landmarkRoute",
            if @bridge.truth(
                @bridge.value(@bridge.compare(v_done, @bridge.value(1), ">=")),
              ) {
              @bridge.value("arrived")
            } else if @bridge.truth(v_paused.val) {
              @bridge.value("paused")
            } else {
              @bridge.value("walking")
            },
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "pick",
        @bridge.value((
          v_client_x : @bridge.V,
          v_client_y : @bridge.V,
          v_canvas : @bridge.V,
          v_camera : @bridge.V,
        ) => {
          let mut v_client_y = v_client_y
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(object_27335, "ready"))),
            ) {
            return @bridge.value(false)
          }
          let v_rect : @bridge.V = @bridge.call(
            v_canvas,
            "getBoundingClientRect",
            [],
          )
          let v_v : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "forCanvas"),
            [v_canvas],
          )
          ({
            v_client_y = @bridge.add(
              @bridge.get(v_rect, "top"),
              @bridge.call(v_v, "localY", [
                @bridge.value(
                  @bridge.number(v_client_x) -
                  @bridge.number(@bridge.get(v_rect, "left")),
                ),
                @bridge.value(
                  @bridge.number(v_client_y) -
                  @bridge.number(@bridge.get(v_rect, "top")),
                ),
              ]),
            )
            v_client_y
          })
          |> ignore
          let v_frame : @bridge.V = @bridge.object([
            ("w", @bridge.get(v_v, "w")),
            ("h", @bridge.get(v_v, "h")),
            ("cx", @bridge.get(v_camera, "x")),
            ("cy", @bridge.get(v_camera, "y")),
            ("z", @bridge.get(v_camera, "z")),
          ])
          {
            let mut v_i : @bridge.V = @bridge.value(
              @bridge.number(@bridge.get(v_volumes.val, "length")) -
              @bridge.number(@bridge.value(1)),
            )
            let mut first_31994 = true
            while true {
              if first_31994 {
                first_31994 = false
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
              let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_p : @bridge.V = @bridge.get(
                v_volumes.val,
                @bridge.text(v_i),
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_p, "component"))),
                ) {
                continue
              }
              let v_t : @bridge.V = @bridge.call(v_tiles.val, "get", [
                @bridge.get(v_p, "id"),
              ])
              let group_32113 : @bridge.V = @bridge.invoke(v_screen.val, [
                @bridge.list([@bridge.get(v_p, "x"), @bridge.get(v_p, "y")]),
                v_frame,
              ])
              v_x.val = @bridge.get(group_32113, "0")
              v_y.val = @bridge.get(group_32113, "1")
              let v_u : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_client_x) -
                                @bridge.number(@bridge.get(v_rect, "left")),
                              ),
                            ) -
                            @bridge.number(v_x.val),
                          ),
                        ) /
                        @bridge.number(@bridge.get(v_frame, "z")),
                      ),
                    ) -
                    @bridge.number(@bridge.get(v_t, "left")),
                  ),
                ) /
                @bridge.number(@bridge.get(v_t, "width")),
              )
              let v_v : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(v_client_y) -
                              @bridge.number(@bridge.get(v_rect, "top")),
                            ),
                          ) -
                          @bridge.number(v_y.val),
                        ),
                      ) /
                      @bridge.number(@bridge.get(v_frame, "z")),
                    ),
                    @bridge.get(v_t, "top"),
                  ),
                ) /
                @bridge.number(@bridge.get(v_t, "height")),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.compare(v_u, @bridge.value(0), "<"),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(v_v, @bridge.value(0), "<"),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(v_u, @bridge.value(1), ">="),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_v, @bridge.value(1), ">="),
                      )
                    },
                  ),
                ) {
                continue
              }
              let v_level : @bridge.V = @bridge.call(
                @bridge.get(v_t, "levels"),
                "at",
                [@bridge.value(-@bridge.number(@bridge.value(1)))],
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_t, "hit"))),
                ) {
                let v_mask : @bridge.V = @bridge.call(
                  @bridge.global("document"),
                  "createElement",
                  [@bridge.value("canvas")],
                )
                @bridge.put(v_mask, "width", @bridge.get(v_level, "width"))
                |> ignore
                @bridge.put(v_mask, "height", @bridge.get(v_level, "height"))
                |> ignore
                let v_ctx : @bridge.V = @bridge.call(v_mask, "getContext", [
                  @bridge.value("2d"),
                ])
                @bridge.call(v_ctx, "drawImage", [
                  v_level,
                  @bridge.value(0),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.put(
                  v_t,
                  "hit",
                  @bridge.get(
                    @bridge.call(v_ctx, "getImageData", [
                      @bridge.value(0),
                      @bridge.value(0),
                      @bridge.get(v_mask, "width"),
                      @bridge.get(v_mask, "height"),
                    ]),
                    "data",
                  ),
                )
                |> ignore
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(
                        @bridge.get(v_t, "hit"),
                        @bridge.text(
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(
                                @bridge.add(
                                  @bridge.value(
                                    @bridge.number(
                                      @bridge.call(
                                        @bridge.global("Math"),
                                        "floor",
                                        [
                                          @bridge.value(
                                            @bridge.number(v_v) *
                                            @bridge.number(
                                              @bridge.get(v_level, "height"),
                                            ),
                                          ),
                                        ],
                                      ),
                                    ) *
                                    @bridge.number(
                                      @bridge.get(v_level, "width"),
                                    ),
                                  ),
                                  @bridge.call(
                                    @bridge.global("Math"),
                                    "floor",
                                    [
                                      @bridge.value(
                                        @bridge.number(v_u) *
                                        @bridge.number(
                                          @bridge.get(v_level, "width"),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ) *
                              @bridge.number(@bridge.value(4)),
                            ),
                            @bridge.value(3),
                          ),
                        ),
                      ),
                      @bridge.value(190),
                      "<",
                    ),
                  ),
                ) {
                continue
              }
              @bridge.invoke(v_set_map_destination.val, [
                @bridge.value("center"),
                @bridge.value(false),
                @bridge.get(v_p, "id"),
              ])
              |> ignore
              @bridge.invoke(v_focus.val, [
                @bridge.call(@bridge.get(v_api.val, "places"), "find", [
                  @bridge.value((v_item : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_item, "id"),
                        @bridge.value("center"),
                      ),
                    )
                  }),
                ]),
                v_p,
              ])
              |> ignore
              return @bridge.value(true)
            }
          }
          let v_district : @bridge.V = @bridge.alternative(
            @bridge.call(@bridge.get(bindings, "districts"), "hit", [
              @bridge.value(
                @bridge.number(v_client_x) -
                @bridge.number(@bridge.get(v_rect, "left")),
              ),
              @bridge.value(
                @bridge.number(v_client_y) -
                @bridge.number(@bridge.get(v_rect, "top")),
              ),
              v_frame,
            ]),
            () => {
              @bridge.call(@bridge.get(bindings, "surroundings"), "hit", [
                @bridge.value(
                  @bridge.number(v_client_x) -
                  @bridge.number(@bridge.get(v_rect, "left")),
                ),
                @bridge.value(
                  @bridge.number(v_client_y) -
                  @bridge.number(@bridge.get(v_rect, "top")),
                ),
                v_frame,
              ])
            },
          )
          if @bridge.truth(v_district) {
            @bridge.invoke(v_open_study.val, [
              @bridge.value("district"),
              v_district,
            ])
            |> ignore
            return @bridge.value(true)
          }
          return @bridge.value(false)
        }),
      )
      |> ignore
      @bridge.put(
        object_27335,
        "inspect",
        @bridge.value(() => {
          return @bridge.object([
            ("ready", @bridge.get(object_27335, "ready")),
            ("places", @bridge.get(v_api.val, "places")),
            ("actor", v_frame_actor.val),
            (
              "tiles",
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_tiles.val]),
                  ]),
                ),
                "map",
                [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_33156 : @bridge.V = arg_0
                    let v_id : @bridge.V = @bridge.get(group_33156, "0")
                    let v_t : @bridge.V = @bridge.get(group_33156, "1")
                    @bridge.object([
                      ("id", v_id),
                      ("width", @bridge.get(v_t, "width")),
                      ("height", @bridge.get(v_t, "height")),
                      ("depth", @bridge.get(v_t, "depth")),
                    ])
                  }),
                ],
              ),
            ),
          ])
        }),
      )
      |> ignore
      object_27335
    },
  )
  |> ignore
  @bridge.invoke(@bridge.global("addEventListener"), [
    @bridge.value("town-landmarks-ready"),
    v_install.val,
  ])
  |> ignore
  @bridge.invoke(@bridge.global("addEventListener"), [
    @bridge.value("load"),
    v_install.val,
    @bridge.object([("once", @bridge.value(true))]),
  ])
  |> ignore
  @bridge.invoke(v_install.val, []) |> ignore
  @bridge.object([])
}
