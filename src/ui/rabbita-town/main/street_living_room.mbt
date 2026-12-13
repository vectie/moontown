///|
/// A presentation preset, never a second world or a new road registration.
fn street_living_room_requested(view : String, review : Bool) -> Bool {
  ["living-room", "overview", "region"].contains(view) ||
  (view != "town" && !review)
}

///|
fn initial_street_living_room() -> Bool {
  street_living_room_requested(
    current_browser_query_param("view"),
    ["road-trial", "registration-review", "area", "panel", "edit"].any(key => {
      !current_browser_query_param(key).is_empty()
    }) ||
    town_design_registration_review_requested() ||
    browser_handoff_requested(),
  )
}

///|
/// Frame the registered landmark, not an independently positioned illustration.
fn prepare_street_living_room_camera(
  arriving : Bool,
  overview~ : Bool = false,
) -> Unit {
  town_landmarks_init()
  match town_landmark_find("center") {
    Some(center) => {
      // The south forecourt, not the roof mass, is the arrival focal point.
      let forecourt = town_landmark_at(center, -15.0, 125.0)
      street_living_room_camera(arriving, overview, forecourt.x, forecourt.y)
    }
    None => ()
  }
  frontier_camera_limits(arriving && frontier_requested())
}

///|
/// Browser viewport transport only. World projection, bearing and model stay
/// unchanged. The overview retains its original fit/pan/zoom behavior.
fn street_living_room_camera(
  arriving : Bool,
  overview : Bool,
  world_x : Double,
  world_y : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_arriving : @bridge.V,
        v_overview : @bridge.V,
        v_world_x : @bridge.V,
        v_world_y : @bridge.V,
      ) => {
        let v_canvas : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "getElementById",
          [@bridge.value("energy-valley-canvas")],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_canvas))) {
          return @bridge.missing
        }
        let v_camera : @bridge.V = @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
          @bridge.alternative(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyCamera",
            ),
            () => {
              @bridge.object([
                ("x", @bridge.value(1792)),
                ("y", @bridge.value(3200)),
                ("z", @bridge.value(0.42)),
              ])
            },
          ),
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_arriving))) {
          if @bridge.truth(@bridge.get(v_camera, "livingRoom")) {
            @bridge.put(v_camera, "x", @bridge.value(1792)) |> ignore
            @bridge.put(v_camera, "y", @bridge.value(3200)) |> ignore
            @bridge.put(v_camera, "gentleTrialFramed", @bridge.value(false))
            |> ignore
            @bridge.put(v_camera, "livingRoom", @bridge.value(false)) |> ignore
            @bridge.remove(v_camera, "livingRoomSize") |> ignore
            @bridge.remove(v_camera, "streetTransition") |> ignore
            @bridge.remove(v_camera, "streetClose") |> ignore
            @bridge.remove(v_camera, "streetWide") |> ignore
          }
          @bridge.put(
            @bridge.get(v_canvas, "dataset"),
            "townView",
            @bridge.value("overview"),
          )
          |> ignore
          return @bridge.missing
        }
        let v_w : @bridge.V = @bridge.alternative(
          @bridge.get(v_canvas, "clientWidth"),
          () => @bridge.value(1280),
        )
        let v_h : @bridge.V = @bridge.alternative(
          @bridge.get(v_canvas, "clientHeight"),
          () => @bridge.value(720),
        )
        let v_stamp : @bridge.V = @bridge.value(
          "" + @bridge.text(v_w) + ":" + @bridge.text(v_h) + "",
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_camera, "livingRoom"))),
          ) {
          let v_mobile : @bridge.V = @bridge.value(
            @bridge.compare(v_w, @bridge.value(700), "<"),
          )
          @bridge.put(
            v_camera,
            "z",
            if @bridge.truth(v_mobile) {
              @bridge.value(2.6)
            } else {
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.value(3.6),
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(2.8),
                  @bridge.value(
                    @bridge.number(v_w) / @bridge.number(@bridge.value(340)),
                  ),
                ]),
              ])
            },
          )
          |> ignore
          @bridge.put(
            v_camera,
            "x",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_world_x) - @bridge.number(v_world_y),
                ),
              ) *
              @bridge.number(@bridge.value(32)),
            ),
          )
          |> ignore
          @bridge.put(
            v_camera,
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_world_x, v_world_y)) *
                  @bridge.number(@bridge.value(16)),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_h) * @bridge.number(@bridge.value(0.08)),
                    ),
                  ) /
                  @bridge.number(@bridge.get(v_camera, "z")),
                ),
              ),
            ),
          )
          |> ignore
          @bridge.put(v_camera, "livingRoom", @bridge.value(true)) |> ignore
          @bridge.put(v_camera, "streetOverview", @bridge.value(false))
          |> ignore
          @bridge.put(v_camera, "streetFollow", @bridge.value(true)) |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  v_overview,
                  @bridge.get(v_camera, "streetOverview"),
                ),
              ),
              () => {
                @bridge.and_then(v_overview, () => {
                  @bridge.get(v_camera, "streetRefit")
                })
              },
            ),
          ) {
          let v_from : @bridge.V = @bridge.object([
            ("x", @bridge.get(v_camera, "x")),
            ("y", @bridge.get(v_camera, "y")),
            ("z", @bridge.get(v_camera, "z")),
          ])
          let mut v_to : @bridge.V = @bridge.missing
          if @bridge.truth(v_overview) {
            let v_shear : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_camera, "streetOverview")),
                ),
              ) {
              @bridge.put(
                v_camera,
                "streetClose",
                @bridge.alternative(
                  @bridge.get(@bridge.get(v_camera, "streetTransition"), "to"),
                  () => v_from,
                ),
              )
              |> ignore
            }
            v_shear.val = @bridge.alternative(
              @bridge.get(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
                  "forCanvas",
                  [v_canvas],
                ),
                "shear",
              ),
              () => @bridge.value(0),
            )
            let v_span_y : @bridge.V = @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.value(256)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.add(
                      @bridge.value(16),
                      @bridge.value(
                        @bridge.number(@bridge.value(32)) *
                        @bridge.number(v_shear.val),
                      ),
                    ),
                  ]),
                ),
              ),
              @bridge.value(
                @bridge.number(@bridge.value(144)) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "abs", [
                    @bridge.value(
                      @bridge.number(@bridge.value(16)) -
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(32)) *
                          @bridge.number(v_shear.val),
                        ),
                      ),
                    ),
                  ]),
                ),
              ),
            )
            ({
              v_to = @bridge.alternative(
                @bridge.and_then(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_camera, "streetRefit")),
                  ),
                  () => @bridge.get(v_camera, "streetWide"),
                ),
                () => {
                  @bridge.object([
                    ("x", @bridge.value(1792)),
                    ("y", @bridge.value(3200)),
                    (
                      "z",
                      @bridge.call(@bridge.global("Math"), "max", [
                        @bridge.value(0.025),
                        @bridge.call(@bridge.global("Math"), "min", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_w) *
                                @bridge.number(@bridge.value(0.94)),
                              ),
                            ) /
                            @bridge.number(@bridge.value(12800)),
                          ),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_h) *
                                @bridge.number(@bridge.value(0.9)),
                              ),
                            ) /
                            @bridge.number(v_span_y),
                          ),
                        ]),
                      ]),
                    ),
                  ])
                },
              )
              v_to
            })
            |> ignore
          } else if @bridge.truth(@bridge.get(v_camera, "streetClose")) {
            @bridge.put(v_camera, "streetWide", v_from) |> ignore
            ({
              v_to = {
                let object_1606 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_1606,
                  @bridge.get(v_camera, "streetClose"),
                ])
                |> ignore
                object_1606
              }
              v_to
            })
            |> ignore
          }
          @bridge.put(v_camera, "streetOverview", v_overview) |> ignore
          @bridge.remove(v_camera, "streetRefit") |> ignore
          if @bridge.truth(v_to) {
            @bridge.put(
              v_camera,
              "streetTransition",
              @bridge.object([
                ("from", v_from),
                ("to", v_to),
                (
                  "start",
                  @bridge.call(@bridge.global("performance"), "now", []),
                ),
              ]),
            )
            |> ignore
          }
        }
        if @bridge.truth(@bridge.get(v_camera, "streetTransition")) {
          let v_t : @bridge.V = @bridge.get(v_camera, "streetTransition")
          let v_progress : @bridge.V = if @bridge.truth(
              @bridge.get(
                @bridge.method_if(@bridge.global("globalThis"), "matchMedia", [
                  @bridge.value("(prefers-reduced-motion: reduce)"),
                ]),
                "matches",
              ),
            ) {
            @bridge.value(1)
          } else {
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("performance"), "now", []),
                    ) -
                    @bridge.number(@bridge.get(v_t, "start")),
                  ),
                ) /
                @bridge.number(@bridge.value(320)),
              ),
            ])
          }
          let v_mix : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(1)) -
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "pow", [
                @bridge.value(
                  @bridge.number(@bridge.value(1)) - @bridge.number(v_progress),
                ),
                @bridge.value(3),
              ]),
            ),
          )
          @bridge.put(
            v_camera,
            "x",
            @bridge.add(
              @bridge.get(@bridge.get(v_t, "from"), "x"),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(@bridge.get(v_t, "to"), "x")) -
                    @bridge.number(@bridge.get(@bridge.get(v_t, "from"), "x")),
                  ),
                ) *
                @bridge.number(v_mix),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            v_camera,
            "y",
            @bridge.add(
              @bridge.get(@bridge.get(v_t, "from"), "y"),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(@bridge.get(v_t, "to"), "y")) -
                    @bridge.number(@bridge.get(@bridge.get(v_t, "from"), "y")),
                  ),
                ) *
                @bridge.number(v_mix),
              ),
            ),
          )
          |> ignore
          @bridge.put(
            v_camera,
            "z",
            @bridge.call(@bridge.global("Math"), "exp", [
              @bridge.add(
                @bridge.call(@bridge.global("Math"), "log", [
                  @bridge.get(@bridge.get(v_t, "from"), "z"),
                ]),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "log", [
                          @bridge.get(@bridge.get(v_t, "to"), "z"),
                        ]),
                      ) -
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "log", [
                          @bridge.get(@bridge.get(v_t, "from"), "z"),
                        ]),
                      ),
                    ),
                  ) *
                  @bridge.number(v_mix),
                ),
              ),
            ]),
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_progress, @bridge.value(1))),
            ) {
            @bridge.call(@bridge.global("Object"), "assign", [
              v_camera,
              @bridge.get(v_t, "to"),
            ])
            |> ignore
            @bridge.remove(v_camera, "streetTransition") |> ignore
          }
        }
        @bridge.put(v_camera, "livingRoomSize", v_stamp) |> ignore
        @bridge.put(v_camera, "gentleTrialFramed", @bridge.value(true))
        |> ignore
        @bridge.put(
          @bridge.get(v_canvas, "dataset"),
          "townView",
          if @bridge.truth(v_overview) {
            @bridge.value("street-overview")
          } else {
            @bridge.value("living-room")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_canvas, "dataset"),
          "streetZoom",
          @bridge.invoke(@bridge.global("String"), [@bridge.get(v_camera, "z")]),
        )
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(arriving),
        @bridge.value(overview),
        @bridge.value(world_x),
        @bridge.value(world_y),
      ],
    ),
  )
}

///|
/// Public-only notices. Never use `mine`, drafts, attendee counts, or local demo
/// posts as public content. Prefer an upcoming/current event over the archive.
fn street_featured_item(
  state : NeighborhoodState,
  stories : Bool,
  now : Double,
) -> Json? {
  guard state.snapshot is Some(snapshot) else { return None }
  let items = neighborhood_items(
    snapshot,
    if stories {
      "stories"
    } else {
      "events"
    },
  )
  let published = items.filter(item => {
    neighborhood_text(item, "state") == "published"
  })
  if stories {
    return published.get(0)
  }
  let upcoming = published.filter(item => {
    neighborhood_field(item, "ends_ms") is Some(Number(ends, ..)) && ends > now
  })
  if !upcoming.is_empty() {
    upcoming.sort_by((a, b) => {
      let start = fn(item) {
        match neighborhood_field(item, "starts_ms") {
          Some(Number(n, ..)) => n
          _ => 1.0e30
        }
      }
      start(a).compare(start(b))
    })
    upcoming.get(0)
  } else {
    items
    .filter(item => {
      ["published", "ended"].contains(neighborhood_text(item, "state"))
    })
    .get(0)
  }
}

///|
fn render_street_notice(
  dispatch : Dispatch[Msg],
  state : NeighborhoodState,
  stories : Bool,
  walk~ : Bool = true,
) -> @rabbita.Html {
  let section = if stories { "stories" } else { "events" }
  let item = street_featured_item(state, stories, browser_now_ms())
  let title = match item {
    Some(item) => neighborhood_text(item, "title")
    None if state.loading => "正在读取…"
    None if !state.error.is_empty() => "暂未连接"
    None =>
      if stories {
        "等你来写第一篇"
      } else {
        "下一场，敬请期待"
      }
  }
  button(
    id=if stories { "street-stories" } else { "street-events" },
    class="street-world-entry",
    title~,
    attrs=@html.Attrs::build().aria_label(
      if stories {
        "邻里故事"
      } else {
        "街区活动"
      },
    ),
    on_click=dispatch(
      if walk {
        StreetVisit(section)
      } else {
        OpenStreetContent(section, "")
      },
    ),
    [
      town_ui_label(
        if stories {
          "book"
        } else {
          "clock"
        },
        if stories {
          "故事"
        } else {
          "活动"
        },
      ),
    ],
  )
}

///|
fn render_street_living_room(
  dispatch : Dispatch[Msg],
  model : Model,
  snapshot : @energy_valley_contract.TownSnapshot,
  view : TownCanvasViewState,
) -> @rabbita.Html {
  street_courtyard_state(
    model.street_seated,
    model.street_visit,
    model.street_memories.join(","),
  )
  div(class="energy-valley-golden street-living-room", [
    div(class="street-scene", [
      render_golden_valley_canvas(
        dispatch,
        snapshot,
        view,
        living_room=true,
        street_overview=model.street_overview,
      ),
    ]),
    header(class="street-header", [
      h1(
        class=if model.street_overview {
          "street-location street-sr-only"
        } else {
          "street-location"
        },
        town_ui_label(
          "pin",
          if model.street_overview {
            "全镇"
          } else {
            "未来中心"
          },
        ),
      ),
      div(class="street-header-actions", [
        button(
          id="street-fab",
          class="street-button",
          attrs=@html.Attrs::build().aria_haspopup("dialog"),
          town_ui_label("building", "晶圆厂"),
        ),
        render_public_platform_account(),
      ]),
    ]),
    @html.nav(
      class="street-destinations",
      attrs=@html.Attrs::build().aria_label("街区去处"),
      [
        button(
          id="street-interior",
          class="street-world-entry street-door-button",
          on_click=dispatch(
            if model.street_overview {
              OpenReferenceInterior
            } else {
              StreetVisit("interior")
            },
          ),
          attrs=@html.Attrs::build().aria_label("进入室内"),
          town_ui_label("forward", "室内"),
        ),
        render_street_notice(
          dispatch,
          model.neighborhood,
          false,
          walk=!model.street_overview,
        ),
        render_street_notice(
          dispatch,
          model.neighborhood,
          true,
          walk=!model.street_overview,
        ),
        button(
          id="street-seat",
          class="street-world-entry street-prop-entry",
          title=if model.street_seated { "起身" } else { "坐一会" },
          attrs=@html.Attrs::build().aria_label(
            if model.street_seated {
              "起身"
            } else {
              "坐一会"
            },
          ),
          on_click=dispatch(StreetVisit("seat")),
          town_ui_icon(if model.street_seated { "forward" } else { "seat" }),
        ),
        button(
          id="street-cafe",
          class="street-world-entry street-prop-entry",
          title="去咖啡亭看看",
          attrs=@html.Attrs::build().aria_label("去咖啡亭看看"),
          on_click=dispatch(StreetVisit("cafe")),
          town_ui_icon("coffee"),
        ),
      ],
    ),
    render_street_tools(
      dispatch,
      model.street_overview,
      frontier_requested(),
      can_edit=current_quest(model) is None,
    ),
    @html.footer(class="street-footer", [
      a(href="https://www.openstreetmap.org/copyright", "© OpenStreetMap"),
    ]),
    render_neighborhood_panel(dispatch, model),
    if model.energy_request_open {
      div(
        class="town-modal-backdrop pointer-events-auto bg-slate-950/60",
        render_energy_valley_request_dialog(dispatch, model),
      )
    } else {
      @html.nothing
    },
    render_energy_valley_handoff_layer(dispatch, model),
    render_imported_outputs_drawer(dispatch, model.imported_outputs),
    render_energy_valley_toast_stack(dispatch, model),
  ])
}

///|
fn street_shore_review_active() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.call(
            @bridge.construct(@bridge.global("URLSearchParams"), [
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                  "search",
                ),
                () => @bridge.value(""),
              ),
            ]),
            "get",
            [@bridge.value("shore-review")],
          ),
          @bridge.value("1"),
        ),
      )
    }),
    [],
  ).cast()
}

///|
/// Conventional utilities share one compact dock. Explanations appear only
/// inside the control panel; live walking state remains available to readers.
fn render_street_tools(
  dispatch : Dispatch[Msg],
  overview : Bool,
  experiment : Bool,
  can_edit~ : Bool = false,
) -> @rabbita.Html {
  if overview && can_edit {
    install_map_lab_shortcuts()
  }
  div(
    class="street-walk-hud",
    attrs=@html.Attrs::build().role("group").aria_label("地图操作"),
    [
      button(
        id="street-overview",
        class="street-button street-tool street-overview",
        title=if overview { "返回街区" } else { "总览" },
        attrs=@html.Attrs::build()
          .aria_label(if overview { "返回街区" } else { "总览" })
          .aria_pressed(if overview { "true" } else { "false" }),
        on_click=dispatch(StreetOverview),
        town_ui_icon(if overview { "back" } else { "menu" }),
      ),
      button(
        class="street-button street-tool street-recenter",
        title="找到我",
        attrs=@html.Attrs::build().aria_label("找到我"),
        on_click=dispatch(StreetRecenter),
        town_ui_icon("pin"),
      ),
      if overview {
        a(
          id="street-project-distribution",
          href="?view=overview&projects=1",
          class="street-button street-project-distribution",
          "项目分布",
        )
      } else {
        @html.nothing
      },
      span(
        id="street-walk-status",
        class="street-sr-only",
        attrs=@html.Attrs::build().role("status").aria_live("polite"),
        "",
      ),
      @html.details(class="street-controls", [
        @html.summary(
          title="地图设置",
          attrs=@html.Attrs::build().aria_label("地图设置"),
          town_ui_icon("sliders"),
        ),
        div(class="street-controls-panel", [
          div(class="street-dpad", [
            button(
              on_click=dispatch(StreetStep(-1, -1)),
              attrs=@html.Attrs::build().aria_label("向屏幕上走"),
              "↑",
            ),
            button(
              on_click=dispatch(StreetStep(-1, 1)),
              attrs=@html.Attrs::build().aria_label("向屏幕左走"),
              "←",
            ),
            button(
              on_click=dispatch(StreetStep(1, 1)),
              attrs=@html.Attrs::build().aria_label("向屏幕下走"),
              "↓",
            ),
            button(
              on_click=dispatch(StreetStep(1, -1)),
              attrs=@html.Attrs::build().aria_label("向屏幕右走"),
              "→",
            ),
            span("WASD / 方向键 · 拖动环顾"),
          ]),
          if overview {
            button(
              id="street-shore-review",
              class="street-button street-shore-review",
              attrs=@html.Attrs::build().aria_pressed(
                if street_shore_review_active() {
                  "true"
                } else {
                  "false"
                },
              ),
              "路网复核",
            )
          } else {
            @html.nothing
          },
          if overview && can_edit {
            button(
              class="street-button",
              title="地图编辑 · Shift+M",
              on_click=dispatch(ToggleMapLab),
              attrs=@html.Attrs::build()
                .aria_label("打开地图编辑")
                .aria_controls("map-lab-panel")
                .aria_expanded("false"),
              town_ui_label("sliders", "地图编辑"),
            )
          } else {
            @html.nothing
          },
          if experiment {
            @html.details(class="frontier-diagnostics", [
              @html.summary("高级"),
              div([
                span("外围生成 · 实验"),
                div(id="frontier-diagnostics", ""),
              ]),
            ])
          } else {
            span(class="street-scene-note", "场景示意")
          },
        ]),
      ]),
    ],
  )
}

///|
fn street_project_entries(width : Int32, height : Int32) -> Unit {
  let points = ["interior", "events", "stories", "seat", "cafe"].filter_map(
    street_courtyard_point,
  )
  guard points.length() == 5 else { return }
  street_place_entries(
    Json(
      points.map(p => {
        [golden_screen_x(p.0, p.1, width), golden_screen_y(p.0, p.1, height)]
      }),
    ).stringify(),
    width,
    height,
  )
}

///|
/// DOM positioning only; content/actions remain MoonBit. When the destination
/// is offscreen, use a compact dock instead of a misleading floating pin.
fn street_place_entries(points : String, width : Int32, height : Int32) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_points : @bridge.V, v_w : @bridge.V, v_h : @bridge.V) => {
        let mut v_h = v_h
        let v_nav : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value(".street-destinations")],
        )
        if @bridge.truth(v_nav) {
          @bridge.put(
            @bridge.get(v_nav, "style"),
            "transform",
            @bridge.value(""),
          )
          |> ignore
        }
        let v_display : @bridge.V = @bridge.get(
          @bridge.call(@bridge.global("document"), "getElementById", [
            @bridge.value("energy-valley-canvas"),
          ]),
          "townProjection",
        )
        let v_ps : @bridge.V = @bridge.call(
          @bridge.call(@bridge.global("JSON"), "parse", [v_points]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_233 : @bridge.V = arg_0
              let v_x : @bridge.V = @bridge.get(group_233, "0")
              let v_y : @bridge.V = @bridge.get(group_233, "1")
              @bridge.list([
                v_x,
                if @bridge.truth(v_display) {
                  @bridge.call(v_display, "screenY", [v_x, v_y])
                } else {
                  v_y
                },
              ])
            }),
          ],
        )
        ({
          v_h = @bridge.or_else(@bridge.get(v_display, "height"), () => v_h)
          v_h
        })
        |> ignore
        let v_ids : @bridge.V = @bridge.list([
          @bridge.value("street-interior"),
          @bridge.value("street-events"),
          @bridge.value("street-stories"),
          @bridge.value("street-seat"),
          @bridge.value("street-cafe"),
        ])
        let v_dock : @bridge.V = @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCamera",
          ),
          "streetOverview",
        )
        let v_pos : @bridge.V = @bridge.method_if(
          @bridge.method_if(
            @bridge.get(
              @bridge.get(
                @bridge.call(@bridge.global("document"), "getElementById", [
                  @bridge.value("street-walk-status"),
                ]),
                "dataset",
              ),
              "position",
            ),
            "split",
            [@bridge.value(",")],
          ),
          "map",
          [@bridge.global("Number")],
        )
        let v_camera : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        let v_visitor : @bridge.V = if @bridge.truth(v_pos) {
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
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(v_pos, @bridge.text(@bridge.value(0))),
                            ) -
                            @bridge.number(
                              @bridge.get(v_pos, @bridge.text(@bridge.value(1))),
                            ),
                          ),
                        ) *
                        @bridge.number(@bridge.value(32)),
                      ),
                    ) -
                    @bridge.number(@bridge.get(v_camera, "x")),
                  ),
                ) *
                @bridge.number(@bridge.get(v_camera, "z")),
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
                        @bridge.number(
                          @bridge.add(
                            @bridge.get(v_pos, @bridge.text(@bridge.value(0))),
                            @bridge.get(v_pos, @bridge.text(@bridge.value(1))),
                          ),
                        ) *
                        @bridge.number(@bridge.value(16)),
                      ),
                    ) -
                    @bridge.number(@bridge.get(v_camera, "y")),
                  ),
                ) *
                @bridge.number(@bridge.get(v_camera, "z")),
              ),
            ),
          ])
        } else {
          @bridge.null_value
        }
        if @bridge.truth(@bridge.and_then(v_visitor, () => v_display)) {
          @bridge.put(
            v_visitor,
            @bridge.text(@bridge.value(1)),
            @bridge.call(v_display, "screenY", [
              @bridge.get(v_visitor, @bridge.text(@bridge.value(0))),
              @bridge.add(
                @bridge.get(v_visitor, @bridge.text(@bridge.value(1))),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_display, "h")) -
                      @bridge.number(v_h),
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ),
            ]),
          )
          |> ignore
        }
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_826 = true
          while true {
            if first_826 {
              first_826 = false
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
                  @bridge.compare(v_i, @bridge.get(v_ids, "length"), "<"),
                ),
              ) {
              break
            }
            let v_el : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "getElementById",
              [@bridge.get(v_ids, @bridge.text(v_i))],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_el))) {
              continue
            }
            let v_x : @bridge.V = if @bridge.truth(v_dock) {
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(92)),
                ),
              )
            } else {
              @bridge.add(
                @bridge.get(
                  @bridge.get(v_ps, @bridge.text(v_i)),
                  @bridge.text(@bridge.value(0)),
                ),
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_i, @bridge.value(3))),
                  ) {
                  @bridge.value(52)
                } else {
                  @bridge.value(0)
                },
              )
            }
            let v_y : @bridge.V = if @bridge.truth(v_dock) {
              @bridge.value(
                @bridge.number(v_h) - @bridge.number(@bridge.value(110)),
              )
            } else {
              @bridge.add(
                @bridge.get(
                  @bridge.get(v_ps, @bridge.text(v_i)),
                  @bridge.text(@bridge.value(1)),
                ),
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_i, @bridge.value(3))),
                  ) {
                  @bridge.value(16)
                } else {
                  @bridge.value(-@bridge.number(@bridge.value(52)))
                },
              )
            }
            let v_transform : @bridge.V = @bridge.value(
              "translate(" +
              @bridge.text(v_x) +
              "px," +
              @bridge.text(v_y) +
              "px) translate(-50%,-50%)",
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_el, "style"), "transform"),
                    v_transform,
                  ),
                ),
              ) {
              @bridge.put(@bridge.get(v_el, "style"), "transform", v_transform)
              |> ignore
            }
            let v_visible : @bridge.V = if @bridge.truth(v_dock) {
              @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<"))
            } else {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(@bridge.compare(v_x, @bridge.value(24), ">")),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          v_x,
                          @bridge.value(
                            @bridge.number(v_w) -
                            @bridge.number(@bridge.value(24)),
                          ),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(@bridge.compare(v_y, @bridge.value(70), ">"))
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_y,
                      @bridge.value(
                        @bridge.number(v_h) - @bridge.number(@bridge.value(76)),
                      ),
                      "<",
                    ),
                  )
                },
              )
            }
            @bridge.put(
              @bridge.get(v_el, "style"),
              "visibility",
              if @bridge.truth(v_visible) {
                @bridge.value("visible")
              } else {
                @bridge.value("hidden")
              },
            )
            |> ignore
            let v_near : @bridge.V = @bridge.and_then(v_visitor, () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_visitor, @bridge.text(@bridge.value(0))),
                      ) -
                      @bridge.number(
                        @bridge.get(
                          @bridge.get(v_ps, @bridge.text(v_i)),
                          @bridge.text(@bridge.value(0)),
                        ),
                      ),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(v_visitor, @bridge.text(@bridge.value(1))),
                      ) -
                      @bridge.number(
                        @bridge.get(
                          @bridge.get(v_ps, @bridge.text(v_i)),
                          @bridge.text(@bridge.value(1)),
                        ),
                      ),
                    ),
                  ]),
                  @bridge.value(150),
                  "<",
                ),
              )
            })
            @bridge.put(
              @bridge.get(v_el, "dataset"),
              "near",
              if @bridge.truth(
                  @bridge.alternative(v_dock, () => {
                    @bridge.and_then(
                      @bridge.and_then(v_near, () => {
                        @bridge.value(
                          @bridge.compare(v_x, @bridge.value(60), ">"),
                        )
                      }),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            v_x,
                            @bridge.value(
                              @bridge.number(v_w) -
                              @bridge.number(@bridge.value(60)),
                            ),
                            "<",
                          ),
                        )
                      },
                    )
                  }),
                ) {
                @bridge.value("true")
              } else {
                @bridge.value("false")
              },
            )
            |> ignore
            @bridge.put(
              @bridge.get(v_el, "dataset"),
              "anchored",
              if @bridge.truth(v_dock) {
                @bridge.value("false")
              } else {
                @bridge.value("true")
              },
            )
            |> ignore
          }
        }
        @bridge.missing
      }),
      [@bridge.value(points), @bridge.value(width), @bridge.value(height)],
    ),
  )
}
