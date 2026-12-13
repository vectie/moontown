///|
/// src/ui/landmark-studio/web/region-map.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ctx : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_study : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_street : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scale : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scene : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frame : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hooks : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resize : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_base : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_traffic_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ground_ctx : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_traffic_ctx : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_moving : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_motion_timer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paused : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selection : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspect : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unit_list : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unit_info : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unit_sources : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unit_title : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fitted : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_origin_focus : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clamp : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_paint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_animate_traffic : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_repaint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_frame_site : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_position_names : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_facade_names : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_unit_name : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_inspect_unit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select_site : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_zoom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_setup : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_region : Ref[@bridge.V] = Ref(@bridge.missing)
  v_paint.val = @bridge.value(() => {
    ({
      v_frame.val = @bridge.value(0)
      v_frame.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_dialog.val, "open"))),
          () => @bridge.value(!@bridge.truth(v_scene.val)),
        ),
      ) {
      return @bridge.missing
    }
    let v_result : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "paintScene"),
      [
        v_ground_ctx.val,
        v_ctx.val,
        v_scene.val,
        {
          let object_783 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_783,
            v_camera.val,
          ])
          |> ignore
          @bridge.put(object_783, "selected", v_selection.val) |> ignore
          @bridge.put(object_783, "unit", v_unit.val) |> ignore
          object_783
        },
      ],
    )
    ({
      v_hits.val = @bridge.get(v_result, "hits")
      v_hits.val
    })
    |> ignore
    ({
      v_moving.val = @bridge.get(v_result, "moving")
      v_moving.val
    })
    |> ignore
    @bridge.invoke(v_animate_traffic.val, []) |> ignore
    let v_dist : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(70)) /
      @bridge.number(@bridge.get(v_camera.val, "z")),
    )
    let v_decade : @bridge.V = @bridge.call(@bridge.global("Math"), "pow", [
      @bridge.value(10),
      @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.call(@bridge.global("Math"), "log10", [v_dist]),
      ]),
    ])
    let v_m : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.alternative(
          @bridge.call(
            @bridge.list([@bridge.value(5), @bridge.value(2), @bridge.value(1)]),
            "find",
            [
              @bridge.value((v_n : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(v_n) * @bridge.number(v_decade),
                    ),
                    v_dist,
                    "<=",
                  ),
                )
              }),
            ],
          ),
          () => @bridge.value(1),
        ),
      ) *
      @bridge.number(v_decade),
    )
    @bridge.put(
      @bridge.get(v_scale.val, "style"),
      "width",
      @bridge.add(
        @bridge.value(
          @bridge.number(v_m) * @bridge.number(@bridge.get(v_camera.val, "z")),
        ),
        @bridge.value("px"),
      ),
    )
    |> ignore
    @bridge.put(
      v_scale.val,
      "textContent",
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_m, @bridge.value(1000), ">=")),
        ) {
        @bridge.add(
          @bridge.value(
            @bridge.number(v_m) / @bridge.number(@bridge.value(1000)),
          ),
          @bridge.value(" km"),
        )
      } else {
        @bridge.add(v_m, @bridge.value(" m"))
      },
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_canvas.val, "dataset"),
      "zoom",
      @bridge.call(@bridge.get(v_camera.val, "z"), "toFixed", [@bridge.value(3)]),
    )
    |> ignore
    @bridge.missing
  })
  v_animate_traffic.val = @bridge.value(() => {
    @bridge.invoke(@bridge.global("clearTimeout"), [v_motion_timer.val])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_dialog.val, "open"))),
          () => @bridge.get(@bridge.global("document"), "hidden"),
        ),
      ) {
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.call(@bridge.global("document"), "querySelector", [
          @bridge.value(".town-studio-dialog[open]"),
        ]),
      ) {
      ({
        v_motion_timer.val = @bridge.invoke(@bridge.global("setTimeout"), [
          v_animate_traffic.val,
          @bridge.value(450),
        ])
        v_motion_timer.val
      })
      |> ignore
      return @bridge.missing
    }
    @bridge.invoke(@bridge.get(bindings, "paintTraffic"), [
      v_traffic_ctx.val,
      v_moving.val,
      v_camera.val,
      if @bridge.truth(v_paused.val) {
        @bridge.value(0)
      } else {
        @bridge.value(
          @bridge.number(@bridge.call(@bridge.global("performance"), "now", [])) /
          @bridge.number(@bridge.value(1000)),
        )
      },
    ])
    |> ignore
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_paused.val)), () => {
          @bridge.get(v_moving.val, "length")
        }),
      ) {
      ({
        v_motion_timer.val = @bridge.invoke(@bridge.global("setTimeout"), [
          v_animate_traffic.val,
          @bridge.value(80),
        ])
        v_motion_timer.val
      })
      |> ignore
    }
    @bridge.missing
  })
  v_repaint.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.truth(v_frame.val)), () => {
          @bridge.get(v_dialog.val, "open")
        }),
      ) {
      ({
        v_frame.val = @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          v_paint.val,
        ])
        v_frame.val
      })
      |> ignore
    }
    @bridge.missing
  })
  v_frame_site.val = @bridge.value(() => {
    let v_b : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_scene.val)), () => {
          @bridge.value(
            !@bridge.truth(@bridge.get(v_canvas.val, "clientWidth")),
          )
        }),
      ) {
      return @bridge.missing
    }
    v_b.val = @bridge.alternative(
      @bridge.get(
        @bridge.call(@bridge.get(v_scene.val, "sites"), "get", [v_selection.val]),
        "b",
      ),
      () => @bridge.get(v_scene.val, "boundsAll"),
    )
    let group_1801 : @bridge.V = v_camera.val
    let v_w : @bridge.V = @bridge.get(group_1801, "w")
    let v_h : @bridge.V = @bridge.get(group_1801, "h")
    let v_fraction : @bridge.V = if @bridge.truth(v_selection.val) {
      @bridge.value(0.7)
    } else {
      @bridge.value(0.89)
    }
    let v_room : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0.01),
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(
          @bridge.number(
            @bridge.value(@bridge.number(v_w) * @bridge.number(v_fraction)),
          ) /
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(100),
              @bridge.value(
                @bridge.number(@bridge.get(v_b.val, "right")) -
                @bridge.number(@bridge.get(v_b.val, "left")),
              ),
            ]),
          ),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_h) - @bridge.number(@bridge.value(142)),
                ),
              ) *
              @bridge.number(v_fraction),
            ),
          ) /
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(85),
              @bridge.value(
                @bridge.number(@bridge.get(v_b.val, "bottom")) -
                @bridge.number(@bridge.get(v_b.val, "top")),
              ),
            ]),
          ),
        ),
      ]),
    ])
    @bridge.put(
      v_camera.val,
      "z",
      @bridge.invoke(v_clamp.val, [
        v_room,
        @bridge.value(0.008),
        @bridge.value(3.2),
      ]),
    )
    |> ignore
    @bridge.put(v_camera.val, "x", @bridge.get(v_b.val, "x")) |> ignore
    @bridge.put(
      v_camera.val,
      "y",
      @bridge.value(
        @bridge.number(@bridge.get(v_b.val, "y")) -
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(12)) /
            @bridge.number(@bridge.get(v_camera.val, "z")),
          ),
        ),
      ),
    )
    |> ignore
    ({
      v_fitted.val = @bridge.value(true)
      v_fitted.val
    })
    |> ignore
    @bridge.invoke(v_repaint.val, []) |> ignore
    @bridge.missing
  })
  v_unit_name.val = @bridge.value((v_o : @bridge.V) => {
    let v_legal : @bridge.V = @bridge.get(
      @bridge.get(
        @bridge.get(v_scene.val, "info"),
        @bridge.text(@bridge.get(v_o, "id")),
      ),
      @bridge.text(@bridge.value(0)),
    )
    if @bridge.truth(v_legal) {
      return if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\d+$"),
              @bridge.value(""),
            ]),
            "test",
            [v_legal],
          ),
        ) {
        @bridge.add(v_legal, @bridge.value(" 号楼"))
      } else {
        v_legal
      }
    }
    if @bridge.truth(@bridge.get(v_o, "tile")) {
      return if @bridge.truth(
          @bridge.call(@bridge.get(v_o, "id"), "startsWith", [
            @bridge.value("center-"),
          ]),
        ) {
        @bridge.add(
          @bridge.get(
            @bridge.call(@bridge.get(v_o, "id"), "split", [@bridge.value("-")]),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.value(" 号楼"),
        )
      } else {
        @bridge.get(@bridge.get(v_o, "site"), "name")
      }
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_o, "id"),
            @bridge.value("xingke/东组团/西南配套"),
          ),
        ),
      ) {
      return @bridge.value("东组团 · 西南楼体")
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_o, "id"),
            @bridge.value("xingke/西组团/东侧配套"),
          ),
        ),
      ) {
      return @bridge.value("西组团 · 东侧楼体")
    }
    let v_bits : @bridge.V = @bridge.call(@bridge.get(v_o, "id"), "split", [
      @bridge.value("/"),
    ])
    return if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_bits, "length"), @bridge.value(1), ">"),
        ),
      ) {
      @bridge.call(
        @bridge.call(v_bits, "slice", [
          @bridge.value(-@bridge.number(@bridge.value(2))),
        ]),
        "join",
        [@bridge.value(" · ")],
      )
    } else {
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.value("研究楼体 "),
            @bridge.call(
              @bridge.call(@bridge.get(v_o, "id"), "split", [@bridge.value("-")]),
              "at",
              [@bridge.value(-@bridge.number(@bridge.value(1)))],
            ),
          ),
          @bridge.value(" · "),
        ),
        @bridge.get(v_o, "block"),
      )
    }
  })
  v_inspect_unit.val = @bridge.value((v_id : @bridge.V) => {
    ({
      v_unit.val = v_id
      v_unit.val
    })
    |> ignore
    @bridge.put(v_unit_list.val, "value", v_id) |> ignore
    let v_o : @bridge.V = @bridge.call(
      @bridge.get(v_scene.val, "items"),
      "find",
      [
        @bridge.value((v_v : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_v, "id"), v_id))
        }),
      ],
    )
    @bridge.put(v_unit_info.val, "textContent", @bridge.value("")) |> ignore
    @bridge.put(
      v_unit_title.val,
      "textContent",
      if @bridge.truth(v_o) {
        @bridge.invoke(v_unit_name.val, [v_o])
      } else {
        @bridge.value("建筑资料")
      },
    )
    |> ignore
    if @bridge.truth(v_o) {
      let group_3267 : @bridge.V = @bridge.alternative(
        @bridge.get(@bridge.get(v_scene.val, "info"), @bridge.text(v_id)),
        () => {
          @bridge.list([
            @bridge.value(""),
            @bridge.value("local"),
            @bridge.value("landmark-study"),
          ])
        },
      )
      let v_p : @bridge.V = @bridge.get(group_3267, "1")
      let v_f : @bridge.V = @bridge.get(group_3267, "2")
      @bridge.put(
        v_unit_info.val,
        "textContent",
        @bridge.call(
          @bridge.call(
            @bridge.list([
              @bridge.get(v_position_names.val, @bridge.text(v_p)),
              @bridge.get(v_facade_names.val, @bridge.text(v_f)),
              if @bridge.truth(@bridge.get(v_o, "h")) {
                @bridge.add(
                  @bridge.add(
                    @bridge.value("模型高 "),
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.call(@bridge.get(v_o, "h"), "toFixed", [
                        @bridge.value(1),
                      ]),
                    ]),
                  ),
                  @bridge.value(" m"),
                )
              } else {
                @bridge.value("")
              },
            ]),
            "filter",
            [@bridge.global("Boolean")],
          ),
          "join",
          [@bridge.value(" · ")],
        ),
      )
      |> ignore
    }
    @bridge.invoke(v_repaint.val, []) |> ignore
    @bridge.missing
  })
  v_select_site.val = @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
    let group_3550 : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    let v_fit : @bridge.V = @bridge.defaulted(@bridge.get(group_3550, "fit"), () => {
      @bridge.value(true)
    })
    let v_building : @bridge.V = @bridge.defaulted(
      @bridge.get(group_3550, "building"),
      () => @bridge.value(""),
    )
    let v_site : @bridge.V = @bridge.method_if(
      @bridge.get(v_scene.val, "sites"),
      "get",
      [v_id],
    )
    ({
      v_selection.val = @bridge.alternative(@bridge.get(v_site, "id"), () => {
        @bridge.value("")
      })
      v_selection.val
    })
    |> ignore
    @bridge.put(v_select.val, "value", v_selection.val) |> ignore
    @bridge.put(v_study.val, "hidden", @bridge.value(!@bridge.truth(v_site)))
    |> ignore
    @bridge.put(
      v_street.val,
      "hidden",
      @bridge.value(
        !@bridge.truth(@bridge.call(v_hooks.val, "canEnter", [v_selection.val])),
      ),
    )
    |> ignore
    @bridge.put(v_inspect.val, "hidden", @bridge.value(!@bridge.truth(v_site)))
    |> ignore
    @bridge.call(v_unit_list.val, "replaceChildren", [
      @bridge.construct(@bridge.global("Option"), [
        @bridge.value("选择楼体"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.call(v_unit_sources.val, "replaceChildren", []) |> ignore
    let v_members : @bridge.V = if @bridge.truth(@bridge.get(v_site, "host")) {
      @bridge.call(
        @bridge.alternative(@bridge.get(v_site, "hosts"), () => {
          @bridge.list([@bridge.get(v_site, "host")])
        }),
        "flatMap",
        [
          @bridge.value((v_k : @bridge.V) => {
            @bridge.get(
              @bridge.call(@bridge.get(v_scene.val, "sites"), "get", [v_k]),
              "items",
            )
          }),
        ],
      )
    } else {
      @bridge.alternative(@bridge.get(v_site, "items"), () => @bridge.list([]))
    }
    for item_3986 in @bridge.entries(v_members) {
      let v_o : @bridge.V = item_3986
      @bridge.call(v_unit_list.val, "append", [
        @bridge.construct(@bridge.global("Option"), [
          @bridge.invoke(v_unit_name.val, [v_o]),
          @bridge.get(v_o, "id"),
        ]),
      ])
      |> ignore
    }
    for
      item_4060 in @bridge.entries(
        @bridge.call(
          @bridge.alternative(@bridge.get(v_site, "refs"), () => {
            @bridge.list([])
          }),
          "entries",
          [],
        ),
      ) {
      let group_4071 : @bridge.V = item_4060
      let v_i : @bridge.V = @bridge.get(group_4071, "0")
      let v_k : @bridge.V = @bridge.get(group_4071, "1")
      let v_a : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("a")],
      )
      @bridge.put(
        v_a,
        "href",
        @bridge.get(@bridge.get(v_scene.val, "sources"), @bridge.text(v_k)),
      )
      |> ignore
      @bridge.put(
        v_a,
        "textContent",
        @bridge.add(
          @bridge.value("资料 "),
          @bridge.add(v_i, @bridge.value(1)),
        ),
      )
      |> ignore
      @bridge.put(v_a, "target", @bridge.value("_blank")) |> ignore
      @bridge.put(v_a, "rel", @bridge.value("noopener")) |> ignore
      @bridge.call(v_unit_sources.val, "append", [v_a]) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(v_site, () => {
          @bridge.value(!@bridge.truth(@bridge.get(v_site, "refs")))
        }),
      ) {
      let v_a : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_a, "textContent", @bridge.value("建筑研究")) |> ignore
      @bridge.put(
        v_a,
        "onclick",
        @bridge.value(() => {
          @bridge.call(v_hooks.val, "study", [v_selection.val])
        }),
      )
      |> ignore
      @bridge.call(v_unit_sources.val, "append", [v_a]) |> ignore
    }
    @bridge.invoke(v_inspect_unit.val, [v_building]) |> ignore
    @bridge.put(
      v_inspect.val,
      "open",
      @bridge.value(!@bridge.truth(@bridge.value(!@bridge.truth(v_building)))),
    )
    |> ignore
    let v_label : @bridge.V = if @bridge.truth(@bridge.get(v_site, "host")) {
      @bridge.value("入驻园区")
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_site, "method"), @bridge.value("campus")),
        ),
      ) {
      @bridge.value("园区定位 · 方案楼位")
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_site, "method"), @bridge.value("parcels")),
        ),
      ) {
      @bridge.value("按分区定位 · 方案楼位")
    } else if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_site, "method"),
            @bridge.value("numbered"),
          ),
        ),
      ) {
      @bridge.value("按楼号定位 · 方案楼位")
    } else {
      @bridge.value("")
    }
    @bridge.put(v_status.val, "textContent", v_label) |> ignore
    @bridge.put(v_status.val, "hidden", @bridge.value(!@bridge.truth(v_label)))
    |> ignore
    @bridge.put(
      @bridge.get(v_dialog.val, "dataset"),
      "project",
      v_selection.val,
    )
    |> ignore
    @bridge.call(v_hooks.val, "selected", [v_selection.val]) |> ignore
    if @bridge.truth(v_fit) {
      @bridge.invoke(v_frame_site.val, []) |> ignore
    } else {
      @bridge.invoke(v_repaint.val, []) |> ignore
    }
    @bridge.missing
  })
  v_zoom.val = @bridge.value((
    v_factor : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_sx : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(
        @bridge.number(@bridge.get(v_camera.val, "w")) /
        @bridge.number(@bridge.value(2)),
      )
    })
    let v_sy : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(
        @bridge.number(@bridge.get(v_camera.val, "h")) /
        @bridge.number(@bridge.value(2)),
      )
    })
    let v_old : @bridge.V = @bridge.get(v_camera.val, "z")
    @bridge.put(
      v_camera.val,
      "z",
      @bridge.invoke(v_clamp.val, [
        @bridge.value(@bridge.number(v_old) * @bridge.number(v_factor)),
        @bridge.value(0.008),
        @bridge.value(5),
      ]),
    )
    |> ignore
    @bridge.put(
      v_camera.val,
      "x",
      @bridge.add(
        @bridge.get(v_camera.val, "x"),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_sx) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_camera.val, "w")) /
                  @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
          ) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) / @bridge.number(v_old),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) /
                  @bridge.number(@bridge.get(v_camera.val, "z")),
                ),
              ),
            ),
          ),
        ),
      ),
    )
    |> ignore
    @bridge.put(
      v_camera.val,
      "y",
      @bridge.add(
        @bridge.get(v_camera.val, "y"),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(v_sy) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_camera.val, "h")) /
                  @bridge.number(@bridge.value(2)),
                ),
              ),
            ),
          ) *
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) / @bridge.number(v_old),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(1)) /
                  @bridge.number(@bridge.get(v_camera.val, "z")),
                ),
              ),
            ),
          ),
        ),
      ),
    )
    |> ignore
    ({
      v_fitted.val = @bridge.value(false)
      v_fitted.val
    })
    |> ignore
    @bridge.invoke(v_repaint.val, []) |> ignore
    @bridge.missing
  })
  v_setup.val = @bridge.value(() => {
    let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_motion : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_motion_button : Ref[@bridge.V] = Ref(@bridge.missing)
    v_button.val = @bridge.value((
      v_parent : @bridge.V,
      v_label : @bridge.V,
      v_icon : @bridge.V,
      v_run : @bridge.V,
    ) => {
      let v_b : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("button")],
      )
      @bridge.put(v_b, "type", @bridge.value("button")) |> ignore
      @bridge.put(v_b, "title", v_label) |> ignore
      @bridge.call(v_b, "setAttribute", [@bridge.value("aria-label"), v_label])
      |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_icon, @bridge.value("plus"))),
            () => @bridge.value(@bridge.equal(v_icon, @bridge.value("minus"))),
          ),
        ) {
        @bridge.put(
          v_b,
          "textContent",
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_icon, @bridge.value("plus"))),
            ) {
            @bridge.value("＋")
          } else {
            @bridge.value("−")
          },
        )
        |> ignore
      } else {
        @bridge.call(v_b, "append", [
          @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [v_icon]),
        ])
        |> ignore
      }
      @bridge.put(v_b, "onclick", v_run) |> ignore
      @bridge.call(v_parent, "append", [v_b]) |> ignore
      return v_b
    })
    v_motion_button.val = @bridge.value(() => {
      let v_label : @bridge.V = if @bridge.truth(v_paused.val) {
        @bridge.value("继续车流")
      } else {
        @bridge.value("暂停车流")
      }
      @bridge.call(v_motion.val, "replaceChildren", [
        @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [
          if @bridge.truth(v_paused.val) {
            @bridge.value("play")
          } else {
            @bridge.value("pause")
          },
        ]),
      ])
      |> ignore
      @bridge.put(v_motion.val, "title", v_label) |> ignore
      @bridge.call(v_motion.val, "setAttribute", [
        @bridge.value("aria-label"),
        v_label,
      ])
      |> ignore
      @bridge.call(v_motion.val, "setAttribute", [
        @bridge.value("aria-pressed"),
        @bridge.invoke(@bridge.global("String"), [v_paused.val]),
      ])
      |> ignore
      @bridge.missing
    })
    let v_styles : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("link")],
    )
    @bridge.put(v_styles, "rel", @bridge.value("stylesheet")) |> ignore
    @bridge.put(
      v_styles,
      "href",
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value("region-map.css"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ]),
    )
    |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "head"), "append", [
      v_styles,
    ])
    |> ignore
    ({
      v_dialog.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("dialog"),
      ])
      v_dialog.val
    })
    |> ignore
    @bridge.put(v_dialog.val, "className", @bridge.value("region-map"))
    |> ignore
    @bridge.call(v_dialog.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("未来科学城项目分布"),
    ])
    |> ignore
    ({
      v_base.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("canvas"),
      ])
      v_base.val
    })
    |> ignore
    ({
      v_traffic_canvas.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("canvas")],
      )
      v_traffic_canvas.val
    })
    |> ignore
    for
      item_5610 in @bridge.entries(
        @bridge.list([v_base.val, v_traffic_canvas.val]),
      ) {
      let v_layer : @bridge.V = item_5610
      @bridge.call(v_layer, "setAttribute", [
        @bridge.value("aria-hidden"),
        @bridge.value("true"),
      ])
      |> ignore
      @bridge.put(v_layer, "className", @bridge.value("region-plane")) |> ignore
    }
    ({
      v_ground_ctx.val = @bridge.call(v_base.val, "getContext", [
        @bridge.value("2d"),
        @bridge.object([("alpha", @bridge.value(false))]),
      ])
      v_ground_ctx.val
    })
    |> ignore
    ({
      v_traffic_ctx.val = @bridge.call(v_traffic_canvas.val, "getContext", [
        @bridge.value("2d"),
      ])
      v_traffic_ctx.val
    })
    |> ignore
    ({
      v_canvas.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("canvas"),
      ])
      v_canvas.val
    })
    |> ignore
    @bridge.put(v_canvas.val, "tabIndex", @bridge.value(0)) |> ignore
    @bridge.call(v_canvas.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value(
        "未来科学城项目分布，方向键移动，加减键缩放",
      ),
    ])
    |> ignore
    ({
      v_ctx.val = @bridge.call(v_canvas.val, "getContext", [@bridge.value("2d")])
      v_ctx.val
    })
    |> ignore
    let v_tools : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("header")],
    )
    @bridge.put(v_tools, "className", @bridge.value("region-tools")) |> ignore
    @bridge.invoke(v_button.val, [
      v_tools,
      @bridge.value("返回小镇"),
      @bridge.value("back"),
      @bridge.value(() => @bridge.call(v_dialog.val, "close", [])),
    ])
    |> ignore
    ({
      v_select.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("select"),
      ])
      v_select.val
    })
    |> ignore
    @bridge.call(v_select.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("定位项目"),
    ])
    |> ignore
    @bridge.call(v_select.val, "append", [
      @bridge.construct(@bridge.global("Option"), [
        @bridge.value("未来科学城 · 全域"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.call(v_tools, "append", [v_select.val]) |> ignore
    @bridge.put(
      v_select.val,
      "onchange",
      @bridge.value(() => {
        @bridge.invoke(v_select_site.val, [@bridge.get(v_select.val, "value")])
      }),
    )
    |> ignore
    let v_actions : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_actions, "className", @bridge.value("region-actions"))
    |> ignore
    ({
      v_study.val = @bridge.invoke(v_button.val, [
        v_actions,
        @bridge.value("打开完整 3D"),
        @bridge.value("cube"),
        @bridge.value(() => {
          @bridge.call(v_hooks.val, "study", [
            @bridge.alternative(
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(
                    @bridge.call(@bridge.get(v_scene.val, "items"), "find", [
                      @bridge.value((v_o : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(@bridge.get(v_o, "id"), v_unit.val),
                        )
                      }),
                    ]),
                    "site",
                  ),
                  "id",
                ),
                () => {
                  @bridge.get(
                    @bridge.call(@bridge.get(v_scene.val, "sites"), "get", [
                      v_selection.val,
                    ]),
                    "host",
                  )
                },
              ),
              () => v_selection.val,
            ),
            v_unit.val,
          ])
        }),
      ])
      v_study.val
    })
    |> ignore
    ({
      v_street.val = @bridge.invoke(v_button.val, [
        v_actions,
        @bridge.value("进入街区"),
        @bridge.value("indoor"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.call(v_hooks.val, "enter", [v_selection.val]),
            ) {
            @bridge.call(v_dialog.val, "close", []) |> ignore
          }
          @bridge.missing
        }),
      ])
      v_street.val
    })
    |> ignore
    @bridge.put(
      v_study.val,
      "hidden",
      @bridge.put(v_street.val, "hidden", @bridge.value(true)),
    )
    |> ignore
    ({
      v_inspect.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("details")],
      )
      v_inspect.val
    })
    |> ignore
    @bridge.put(v_inspect.val, "className", @bridge.value("region-evidence"))
    |> ignore
    @bridge.put(v_inspect.val, "hidden", @bridge.value(true)) |> ignore
    let v_summary : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("summary")],
    )
    @bridge.put(v_summary, "title", @bridge.value("楼栋与资料")) |> ignore
    @bridge.call(v_summary, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("楼栋与资料"),
    ])
    |> ignore
    @bridge.call(v_summary, "append", [
      @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [
        @bridge.value("sliders"),
      ]),
    ])
    |> ignore
    @bridge.call(v_inspect.val, "append", [v_summary]) |> ignore
    let v_panel : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("section")],
    )
    ({
      v_unit_title.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("strong")],
      )
      v_unit_title.val
    })
    |> ignore
    ({
      v_unit_list.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("select")],
      )
      v_unit_list.val
    })
    |> ignore
    @bridge.call(v_unit_list.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("选择楼体"),
    ])
    |> ignore
    @bridge.put(
      v_unit_list.val,
      "onchange",
      @bridge.value(() => {
        @bridge.invoke(v_inspect_unit.val, [
          @bridge.get(v_unit_list.val, "value"),
        ])
      }),
    )
    |> ignore
    ({
      v_unit_info.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("p")],
      )
      v_unit_info.val
    })
    |> ignore
    ({
      v_unit_sources.val = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("nav")],
      )
      v_unit_sources.val
    })
    |> ignore
    @bridge.call(v_unit_sources.val, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("项目依据"),
    ])
    |> ignore
    @bridge.call(v_panel, "append", [
      v_unit_title.val,
      v_unit_list.val,
      v_unit_info.val,
      v_unit_sources.val,
    ])
    |> ignore
    @bridge.call(v_inspect.val, "append", [v_panel]) |> ignore
    ({
      v_status.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("small"),
      ])
      v_status.val
    })
    |> ignore
    @bridge.put(v_status.val, "hidden", @bridge.value(true)) |> ignore
    @bridge.put(v_status.val, "className", @bridge.value("region-status"))
    |> ignore
    @bridge.call(v_status.val, "setAttribute", [
      @bridge.value("role"),
      @bridge.value("status"),
    ])
    |> ignore
    let v_zooms : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("nav")],
    )
    @bridge.put(v_zooms, "className", @bridge.value("region-zoom")) |> ignore
    @bridge.call(v_zooms, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("地图视角"),
    ])
    |> ignore
    @bridge.invoke(v_button.val, [
      v_zooms,
      @bridge.value("放大"),
      @bridge.value("plus"),
      @bridge.value(() => @bridge.invoke(v_zoom.val, [@bridge.value(1.6)])),
    ])
    |> ignore
    @bridge.invoke(v_button.val, [
      v_zooms,
      @bridge.value("缩小"),
      @bridge.value("minus"),
      @bridge.value(() => {
        @bridge.invoke(v_zoom.val, [
          @bridge.value(
            @bridge.number(@bridge.value(1)) /
            @bridge.number(@bridge.value(1.6)),
          ),
        ])
      }),
    ])
    |> ignore
    @bridge.invoke(v_button.val, [
      v_zooms,
      @bridge.value("查看全域"),
      @bridge.value("fit"),
      @bridge.value(() => @bridge.invoke(v_select_site.val, [@bridge.value("")])),
    ])
    |> ignore
    v_motion.val = @bridge.invoke(v_button.val, [
      v_zooms,
      @bridge.value("暂停车流"),
      @bridge.value("pause"),
      @bridge.value(() => {
        ({
          v_paused.val = @bridge.value(!@bridge.truth(v_paused.val))
          v_paused.val
        })
        |> ignore
        @bridge.invoke(v_motion_button.val, []) |> ignore
        @bridge.invoke(v_animate_traffic.val, []) |> ignore
        @bridge.missing
      }),
    ])
    @bridge.invoke(v_motion_button.val, []) |> ignore
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("visibilitychange"),
      v_animate_traffic.val,
    ])
    |> ignore
    let v_footer : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("footer")],
    )
    ({
      v_scale.val = @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("span"),
      ])
      v_scale.val
    })
    |> ignore
    @bridge.put(v_scale.val, "className", @bridge.value("region-scale"))
    |> ignore
    @bridge.call(v_footer, "append", [v_scale.val]) |> ignore
    let v_north : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_north, "className", @bridge.value("region-north")) |> ignore
    @bridge.put(v_north, "title", @bridge.value("地理正北")) |> ignore
    @bridge.call(v_north, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.value("地理正北"),
    ])
    |> ignore
    @bridge.put(v_north, "textContent", @bridge.value("N")) |> ignore
    @bridge.call(v_footer, "prepend", [v_north]) |> ignore
    let v_attribution : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("a")],
    )
    @bridge.put(v_attribution, "textContent", @bridge.value("© OpenStreetMap"))
    |> ignore
    @bridge.put(
      v_attribution,
      "href",
      @bridge.value("https://www.openstreetmap.org/copyright"),
    )
    |> ignore
    @bridge.put(v_attribution, "target", @bridge.value("_blank")) |> ignore
    @bridge.put(v_attribution, "rel", @bridge.value("noopener")) |> ignore
    @bridge.call(v_footer, "append", [v_attribution]) |> ignore
    let v_sources : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("a")],
    )
    @bridge.put(v_sources, "textContent", @bridge.value("建筑来源"))
    |> ignore
    @bridge.put(
      v_sources,
      "href",
      @bridge.value("https://docs.overturemaps.org/attribution/"),
    )
    |> ignore
    @bridge.put(v_sources, "target", @bridge.value("_blank")) |> ignore
    @bridge.put(v_sources, "rel", @bridge.value("noopener")) |> ignore
    @bridge.call(v_footer, "append", [v_sources]) |> ignore
    let v_hud : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_hud, "className", @bridge.value("region-head")) |> ignore
    @bridge.call(v_hud, "append", [
      v_tools,
      v_actions,
      v_inspect.val,
      v_status.val,
    ])
    |> ignore
    @bridge.call(v_dialog.val, "append", [
      v_base.val,
      v_traffic_canvas.val,
      v_canvas.val,
      v_hud,
      v_zooms,
      v_footer,
    ])
    |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_dialog.val,
    ])
    |> ignore
    @bridge.invoke(@bridge.global("addEventListener"), [
      @bridge.value("town-districts-ready"),
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(v_dialog.val, "open")) {
          @bridge.put(
            v_street.val,
            "hidden",
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_hooks.val, "canEnter", [v_selection.val]),
              ),
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.call(v_dialog.val, "addEventListener", [
      @bridge.value("close"),
      @bridge.value(() => {
        if @bridge.truth(v_frame.val) {
          @bridge.invoke(@bridge.global("cancelAnimationFrame"), [v_frame.val])
          |> ignore
        }
        ({
          v_frame.val = @bridge.value(0)
          v_frame.val
        })
        |> ignore
        @bridge.invoke(@bridge.global("clearTimeout"), [v_motion_timer.val])
        |> ignore
        @bridge.call(v_resize.val, "disconnect", []) |> ignore
        @bridge.call(v_hooks.val, "closed", []) |> ignore
        if @bridge.truth(@bridge.get(v_origin_focus.val, "isConnected")) {
          @bridge.call(v_origin_focus.val, "focus", [
            @bridge.object([("preventScroll", @bridge.value(true))]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    ])
    |> ignore
    ({
      v_resize.val = @bridge.construct(@bridge.global("ResizeObserver"), [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_dialog.val, "open"))),
            ) {
            return @bridge.missing
          }
          @bridge.put(
            v_camera.val,
            "w",
            @bridge.get(v_canvas.val, "clientWidth"),
          )
          |> ignore
          @bridge.put(
            v_camera.val,
            "h",
            @bridge.get(v_canvas.val, "clientHeight"),
          )
          |> ignore
          @bridge.put(
            v_camera.val,
            "ratio",
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(2),
              @bridge.global("devicePixelRatio"),
            ]),
          )
          |> ignore
          for
            item_10397 in @bridge.entries(
              @bridge.list([v_canvas.val, v_base.val, v_traffic_canvas.val]),
            ) {
            let v_layer : @bridge.V = item_10397
            @bridge.put(
              v_layer,
              "width",
              @bridge.call(@bridge.global("Math"), "round", [
                @bridge.value(
                  @bridge.number(@bridge.get(v_camera.val, "w")) *
                  @bridge.number(@bridge.get(v_camera.val, "ratio")),
                ),
              ]),
            )
            |> ignore
            @bridge.put(
              v_layer,
              "height",
              @bridge.call(@bridge.global("Math"), "round", [
                @bridge.value(
                  @bridge.number(@bridge.get(v_camera.val, "h")) *
                  @bridge.number(@bridge.get(v_camera.val, "ratio")),
                ),
              ]),
            )
            |> ignore
          }
          if @bridge.truth(v_fitted.val) {
            @bridge.invoke(v_frame_site.val, []) |> ignore
          } else {
            @bridge.invoke(v_repaint.val, []) |> ignore
          }
          @bridge.missing
        }),
      ])
      v_resize.val
    })
    |> ignore
    @bridge.put(
      v_canvas.val,
      "onwheel",
      @bridge.value((v_e : @bridge.V) => {
        @bridge.call(v_e, "preventDefault", []) |> ignore
        let v_r : @bridge.V = @bridge.call(
          v_canvas.val,
          "getBoundingClientRect",
          [],
        )
        @bridge.invoke(v_zoom.val, [
          @bridge.call(@bridge.global("Math"), "exp", [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  -@bridge.number(
                    @bridge.invoke(v_clamp.val, [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_e, "deltaY")) *
                        @bridge.number(
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_e, "deltaMode"),
                                  @bridge.value(1),
                                ),
                              ),
                            ) {
                            @bridge.value(16)
                          } else {
                            @bridge.value(1)
                          },
                        ),
                      ),
                      @bridge.value(-@bridge.number(@bridge.value(180))),
                      @bridge.value(180),
                    ]),
                  ),
                ),
              ) *
              @bridge.number(@bridge.value(0.004)),
            ),
          ]),
          @bridge.value(
            @bridge.number(@bridge.get(v_e, "clientX")) -
            @bridge.number(@bridge.get(v_r, "left")),
          ),
          @bridge.value(
            @bridge.number(@bridge.get(v_e, "clientY")) -
            @bridge.number(@bridge.get(v_r, "top")),
          ),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    let v_pointers : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let mut v_start : @bridge.V = @bridge.missing
    let mut v_dragged : @bridge.V = @bridge.value(false)
    let v_point : @bridge.V = @bridge.value((v_e : @bridge.V) => {
      let v_r : @bridge.V = @bridge.call(
        v_canvas.val,
        "getBoundingClientRect",
        [],
      )
      return @bridge.list([
        @bridge.value(
          @bridge.number(@bridge.get(v_e, "clientX")) -
          @bridge.number(@bridge.get(v_r, "left")),
        ),
        @bridge.value(
          @bridge.number(@bridge.get(v_e, "clientY")) -
          @bridge.number(@bridge.get(v_r, "top")),
        ),
      ])
    })
    let v_midpoint : @bridge.V = @bridge.value((v_ps : @bridge.V) => {
      @bridge.call(v_ps, "reduce", [
        @bridge.value((v_m : @bridge.V, v_p : @bridge.V) => {
          @bridge.list([
            @bridge.add(
              @bridge.get(v_m, @bridge.text(@bridge.value(0))),
              @bridge.value(
                @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(0)))) /
                @bridge.number(@bridge.get(v_ps, "length")),
              ),
            ),
            @bridge.add(
              @bridge.get(v_m, @bridge.text(@bridge.value(1))),
              @bridge.value(
                @bridge.number(@bridge.get(v_p, @bridge.text(@bridge.value(1)))) /
                @bridge.number(@bridge.get(v_ps, "length")),
              ),
            ),
          ])
        }),
        @bridge.list([@bridge.value(0), @bridge.value(0)]),
      ])
    })
    @bridge.put(
      v_canvas.val,
      "onpointerdown",
      @bridge.value((v_e : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_e, "button"), @bridge.value(0)),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_canvas.val, "setPointerCapture", [
          @bridge.get(v_e, "pointerId"),
        ])
        |> ignore
        let v_p : @bridge.V = @bridge.invoke(v_point, [v_e])
        @bridge.call(v_pointers, "set", [@bridge.get(v_e, "pointerId"), v_p])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_pointers, "size"), @bridge.value(1)),
            ),
          ) {
          ({
            v_start = v_p
            v_start
          })
          |> ignore
          ({
            v_dragged = @bridge.value(false)
            v_dragged
          })
          |> ignore
        } else {
          ({
            v_dragged = @bridge.value(true)
            v_dragged
          })
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_canvas.val,
      "onpointermove",
      @bridge.value((v_e : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_pointers, "has", [@bridge.get(v_e, "pointerId")]),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_before : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_pointers, "values", []),
            ]),
          ]),
        )
        let v_p : @bridge.V = @bridge.invoke(v_point, [v_e])
        @bridge.call(v_pointers, "set", [@bridge.get(v_e, "pointerId"), v_p])
        |> ignore
        let v_after : @bridge.V = @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_pointers, "values", []),
            ]),
          ]),
        )
        if @bridge.truth(
            @bridge.and_then(@bridge.value(!@bridge.truth(v_dragged)), () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_start, @bridge.text(@bridge.value(0))),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(v_start, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ]),
                  @bridge.value(4),
                  "<",
                ),
              )
            }),
          ) {
          return @bridge.missing
        }
        ({
          v_dragged = @bridge.value(true)
          v_dragged
        })
        |> ignore
        let v_a : @bridge.V = @bridge.invoke(v_midpoint, [v_before])
        let v_b : @bridge.V = @bridge.invoke(v_midpoint, [v_after])
        @bridge.put(
          v_camera.val,
          "x",
          @bridge.value(
            @bridge.number(@bridge.get(v_camera.val, "x")) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                    ),
                  ),
                ) /
                @bridge.number(@bridge.get(v_camera.val, "z")),
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          v_camera.val,
          "y",
          @bridge.value(
            @bridge.number(@bridge.get(v_camera.val, "y")) -
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                    ),
                  ),
                ) /
                @bridge.number(@bridge.get(v_camera.val, "z")),
              ),
            ),
          ),
        )
        |> ignore
        ({
          v_fitted.val = @bridge.value(false)
          v_fitted.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_after, "length"), @bridge.value(2)),
            ),
          ) {
          let v_span : @bridge.V = @bridge.value((v_ps : @bridge.V) => {
            @bridge.call(@bridge.global("Math"), "hypot", [
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_ps, @bridge.text(@bridge.value(0))),
                    @bridge.text(@bridge.value(0)),
                  ),
                ) -
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_ps, @bridge.text(@bridge.value(1))),
                    @bridge.text(@bridge.value(0)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_ps, @bridge.text(@bridge.value(0))),
                    @bridge.text(@bridge.value(1)),
                  ),
                ) -
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_ps, @bridge.text(@bridge.value(1))),
                    @bridge.text(@bridge.value(1)),
                  ),
                ),
              ),
            ])
          })
          @bridge.invoke(
            v_zoom.val,
            @bridge.spread([
              @bridge.list([
                @bridge.value(
                  @bridge.number(@bridge.invoke(v_span, [v_after])) /
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.value(1),
                      @bridge.invoke(v_span, [v_before]),
                    ]),
                  ),
                ),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [v_b]),
            ]),
          )
          |> ignore
        } else {
          @bridge.invoke(v_repaint.val, []) |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_canvas.val,
      "onpointerup",
      @bridge.value((v_e : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_pointers, "has", [@bridge.get(v_e, "pointerId")]),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(v_pointers, "delete", [@bridge.get(v_e, "pointerId")])
        |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(v_dragged, () => {
                @bridge.get(v_pointers, "size")
              }),
              () => @bridge.value(!@bridge.truth(v_scene.val)),
            ),
          ) {
          return @bridge.missing
        }
        let group_12262 : @bridge.V = @bridge.invoke(v_point, [v_e])
        let v_x : @bridge.V = @bridge.get(group_12262, "0")
        let v_y : @bridge.V = @bridge.get(group_12262, "1")
        let v_label : @bridge.V = @bridge.call(v_hits.val, "find", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(v_x, @bridge.get(v_p, "left"), ">="),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_x, @bridge.get(v_p, "right"), "<="),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_y, @bridge.get(v_p, "top"), ">="),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_y, @bridge.get(v_p, "bottom"), "<="),
                )
              },
            )
          }),
        ])
        if @bridge.truth(v_label) {
          @bridge.invoke(v_select_site.val, [@bridge.get(v_label, "id")])
          |> ignore
          return @bridge.missing
        }
        let v_hit : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "hitProject"),
          [
            v_scene.val,
            @bridge.list([
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_x) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_camera.val, "w")) /
                          @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_camera.val, "z")),
                ),
                @bridge.get(v_camera.val, "x"),
              ),
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_y) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_camera.val, "h")) /
                          @bridge.number(@bridge.value(2)),
                        ),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_camera.val, "z")),
                ),
                @bridge.get(v_camera.val, "y"),
              ),
            ]),
          ],
        )
        if @bridge.truth(v_hit) {
          @bridge.invoke(v_select_site.val, [
            @bridge.get(v_hit, "id"),
            @bridge.object([
              (
                "fit",
                @bridge.value(
                  !@bridge.equal(v_selection.val, @bridge.get(v_hit, "id")),
                ),
              ),
              ("building", @bridge.get(v_hit, "unit")),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_canvas.val,
      "onpointercancel",
      @bridge.value((v_e : @bridge.V) => {
        @bridge.call(v_pointers, "delete", [@bridge.get(v_e, "pointerId")])
        |> ignore
        ({
          v_dragged = @bridge.value(true)
          v_dragged
        })
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_canvas.val,
      "onkeydown",
      @bridge.value((v_e : @bridge.V) => {
        let v_d : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(60)) /
          @bridge.number(@bridge.get(v_camera.val, "z")),
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("+")),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("=")),
                )
              },
            ),
          ) {
          @bridge.invoke(v_zoom.val, [@bridge.value(1.5)]) |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("-")),
            ),
          ) {
          @bridge.invoke(v_zoom.val, [
            @bridge.value(
              @bridge.number(@bridge.value(1)) /
              @bridge.number(@bridge.value(1.5)),
            ),
          ])
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("Home")),
            ),
          ) {
          @bridge.invoke(v_select_site.val, [@bridge.value("")]) |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_e, "key"),
                @bridge.value("ArrowRight"),
              ),
            ),
          ) {
          @bridge.put(
            v_camera.val,
            "x",
            @bridge.add(@bridge.get(v_camera.val, "x"), v_d),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("ArrowLeft")),
            ),
          ) {
          @bridge.put(
            v_camera.val,
            "x",
            @bridge.value(
              @bridge.number(@bridge.get(v_camera.val, "x")) -
              @bridge.number(v_d),
            ),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("ArrowDown")),
            ),
          ) {
          @bridge.put(
            v_camera.val,
            "y",
            @bridge.add(@bridge.get(v_camera.val, "y"), v_d),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("ArrowUp")),
            ),
          ) {
          @bridge.put(
            v_camera.val,
            "y",
            @bridge.value(
              @bridge.number(@bridge.get(v_camera.val, "y")) -
              @bridge.number(v_d),
            ),
          )
          |> ignore
        } else {
          return @bridge.missing
        }
        @bridge.call(v_e, "preventDefault", []) |> ignore
        if @bridge.truth(
            @bridge.call(@bridge.get(v_e, "key"), "startsWith", [
              @bridge.value("Arrow"),
            ]),
          ) {
          ({
            v_fitted.val = @bridge.value(false)
            v_fitted.val
          })
          |> ignore
        }
        @bridge.invoke(v_repaint.val, []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.missing
  })
  v_open_region.val = @bridge.value((v_id : @bridge.V, v_callbacks : @bridge.V) => {
    @bridge.promise(() => {
      ({
        v_hooks.val = v_callbacks
        v_hooks.val
      })
      |> ignore
      if @bridge.truth(@bridge.value(!@bridge.truth(v_dialog.val))) {
        @bridge.checked_invoke(v_setup.val, []) |> ignore
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_dialog.val, "open"))),
        ) {
        ({
          v_origin_focus.val = @bridge.get(
            @bridge.global("document"),
            "activeElement",
          )
          v_origin_focus.val
        })
        |> ignore
        @bridge.checked_call(v_dialog.val, "showModal", []) |> ignore
        @bridge.checked_call(v_resize.val, "observe", [v_canvas.val]) |> ignore
        @bridge.checked_call(v_canvas.val, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_scene.val))) {
        @bridge.put(v_status.val, "hidden", @bridge.value(false)) |> ignore
        @bridge.put(
          v_status.val,
          "textContent",
          @bridge.value("正在载入项目分布…"),
        )
        |> ignore
        @bridge.put(v_select.val, "disabled", @bridge.value(true)) |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_pending.val))) {
          ({
            v_pending.val = @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_invoke(@bridge.get(bindings, "loadScene"), [
                  v_repaint.val,
                ]),
                "then",
                [
                  @bridge.value((v_result : @bridge.V) => {
                    ({
                      v_scene.val = v_result
                      v_scene.val
                    })
                    |> ignore
                    for
                      item_13731 in @bridge.entries(
                        @bridge.list([
                          @bridge.value("住宅"),
                          @bridge.value("产业园"),
                          @bridge.value("产业空间"),
                          @bridge.value("地标"),
                        ]),
                      ) {
                      let v_category : @bridge.V = item_13731
                      let v_group : @bridge.V = @bridge.call(
                        @bridge.global("document"),
                        "createElement",
                        [@bridge.value("optgroup")],
                      )
                      @bridge.put(v_group, "label", v_category) |> ignore
                      for
                        item_13893 in @bridge.entries(
                          @bridge.call(
                            @bridge.get(v_scene.val, "sites"),
                            "values",
                            [],
                          ),
                        ) {
                        let v_p : @bridge.V = item_13893
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_p, "type"),
                                v_category,
                              ),
                            ),
                          ) {
                          @bridge.call(v_group, "append", [
                            @bridge.construct(@bridge.global("Option"), [
                              @bridge.get(v_p, "name"),
                              @bridge.get(v_p, "id"),
                            ]),
                          ])
                          |> ignore
                        }
                      }
                      @bridge.call(v_select.val, "append", [v_group]) |> ignore
                    }
                    @bridge.missing
                  }),
                ],
              ),
              "catch",
              [
                @bridge.value((v_error : @bridge.V) => {
                  ({
                    v_pending.val = @bridge.null_value
                    v_pending.val
                  })
                  |> ignore
                  return @bridge.throw_error(v_error)
                }),
              ],
            )
            v_pending.val
          })
          |> ignore
        }
        match
          @bridge.attempt_async(() => {
            @bridge.resolve(v_pending.val) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_dialog.val, "open")),
                  ),
                  () => @bridge.value(!@bridge.equal(v_hooks.val, v_callbacks)),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(
              v_status.val,
              "textContent",
              @bridge.value("项目分布载入失败"),
            )
            |> ignore
            let v_retry : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("button")],
            )
            @bridge.put(v_retry, "textContent", @bridge.value("重试"))
            |> ignore
            @bridge.put(
              v_retry,
              "onclick",
              @bridge.value(() => {
                @bridge.invoke(v_open_region.val, [v_id, v_callbacks])
              }),
            )
            |> ignore
            @bridge.checked_call(v_status.val, "append", [
              @bridge.value(" "),
              v_retry,
            ])
            |> ignore
            @bridge.checked_call(@bridge.global("console"), "error", [v_error])
            |> ignore
            return @bridge.missing
          }
        }
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_dialog.val, "open"))),
            () => @bridge.value(!@bridge.equal(v_hooks.val, v_callbacks)),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(v_select.val, "disabled", @bridge.value(false)) |> ignore
      @bridge.checked_invoke(v_select_site.val, [v_id]) |> ignore
      @bridge.put(
        @bridge.get(v_dialog.val, "dataset"),
        "state",
        @bridge.value("ready"),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_dialog.val = @bridge.missing
  v_canvas.val = @bridge.missing
  v_ctx.val = @bridge.missing
  v_select.val = @bridge.missing
  v_study.val = @bridge.missing
  v_street.val = @bridge.missing
  v_status.val = @bridge.missing
  v_scale.val = @bridge.missing
  v_scene.val = @bridge.missing
  v_pending.val = @bridge.missing
  v_frame.val = @bridge.missing
  v_hits.val = @bridge.list([])
  v_hooks.val = @bridge.missing
  v_resize.val = @bridge.missing
  v_base.val = @bridge.missing
  v_traffic_canvas.val = @bridge.missing
  v_ground_ctx.val = @bridge.missing
  v_traffic_ctx.val = @bridge.missing
  v_moving.val = @bridge.list([])
  v_motion_timer.val = @bridge.value(0)
  v_paused.val = @bridge.get(
    @bridge.invoke(@bridge.global("matchMedia"), [
      @bridge.value("(prefers-reduced-motion: reduce)"),
    ]),
    "matches",
  )
  v_selection.val = @bridge.value("")
  v_unit.val = @bridge.value("")
  v_inspect.val = @bridge.missing
  v_unit_list.val = @bridge.missing
  v_unit_info.val = @bridge.missing
  v_unit_sources.val = @bridge.missing
  v_unit_title.val = @bridge.missing
  v_fitted.val = @bridge.value(true)
  v_origin_focus.val = @bridge.missing
  v_camera.val = @bridge.object([
    ("x", @bridge.value(0)),
    ("y", @bridge.value(0)),
    ("z", @bridge.value(0.05)),
    ("w", @bridge.value(1)),
    ("h", @bridge.value(1)),
    ("ratio", @bridge.value(1)),
  ])
  v_clamp.val = @bridge.value((
    v_n : @bridge.V,
    v_a : @bridge.V,
    v_b : @bridge.V,
  ) => {
    @bridge.call(@bridge.global("Math"), "max", [
      v_a,
      @bridge.call(@bridge.global("Math"), "min", [v_b, v_n]),
    ])
  })
  v_position_names.val = @bridge.object([
    ("imagery-trace", @bridge.value("按现状影像辨认轮廓")),
    ("revised", @bridge.value("已按匹配轮廓修订")),
    ("court", @bridge.value("按影像重描外圈和中庭")),
    ("strong", @bridge.value("与参考轮廓较强重合")),
    ("partial", @bridge.value("与参考轮廓部分重合")),
    ("weak", @bridge.value("与参考轮廓吻合度低")),
    ("none", @bridge.value("未找到重合参考轮廓")),
    ("local", @bridge.value("方案图配准")),
  ])
  v_facade_names.val = @bridge.object([
    ("unidentified", @bridge.value("研究推定")),
    ("project-height", @bridge.value("项目公布层数，窗墙推定")),
    ("documented-family", @bridge.value("有项目实景和设计资料")),
    ("design-study", @bridge.value("公开方案示意")),
    ("identified-view", @bridge.value("有该栋实景")),
    ("landmark-study", @bridge.value("专用建筑模型")),
  ])
  @bridge.object([("openRegion", v_open_region.val)])
}
