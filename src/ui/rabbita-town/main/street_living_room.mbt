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
extern "js" fn street_living_room_camera(
  arriving : Bool,
  overview : Bool,
  world_x : Double,
  world_y : Double,
) -> Unit =
  #| (arriving, overview, worldX, worldY) => {
  #|   const canvas = globalThis.document?.getElementById('energy-valley-canvas');
  #|   if (!canvas) return;
  #|   const camera = globalThis.__moontownGoldenValleyCamera ||= {x:1792, y:3200, z:0.42};
  #|   if (!arriving) {
  #|     if (camera.livingRoom) {
  #|       camera.x = 1792; camera.y = 3200;
  #|       camera.gentleTrialFramed = false;
  #|       camera.livingRoom = false;
  #|       delete camera.livingRoomSize;
  #|       delete camera.streetTransition;
  #|       delete camera.streetClose;delete camera.streetWide;
  #|     }
  #|     canvas.dataset.townView = 'overview';
  #|     return;
  #|   }
  #|   const w = canvas.clientWidth || 1280, h = canvas.clientHeight || 720;
  #|   const stamp = `${w}:${h}`;
  #|   if (!camera.livingRoom) {
  #|     const mobile = w < 700;
  #|     camera.z = mobile ? 2.6 : Math.min(3.6, Math.max(2.8, w / 340));
  #|     camera.x = (worldX-worldY)*32;
  #|     camera.y = (worldX+worldY)*16 - h*0.08/camera.z;
  #|     camera.livingRoom = true;
  #|     camera.streetOverview = false;
  #|     camera.streetFollow = true;
  #|   }
  #|   if (overview !== camera.streetOverview || (overview && camera.streetRefit)) {
  #|     const from = {x:camera.x,y:camera.y,z:camera.z};
  #|     let to;
  #|     if (overview) {
  #|       if (!camera.streetOverview) camera.streetClose = camera.streetTransition?.to || from;
  #|       const shear=globalThis.__townDisplay?.forCanvas(canvas).shear || 0;
  #|       const spanY=256*Math.abs(16+32*shear)+144*Math.abs(16-32*shear);
  #|       to = !camera.streetRefit && camera.streetWide || {x:1792,y:3200,z:Math.max(.025,Math.min(w*.94/12800,h*.9/spanY))};
  #|     } else if (camera.streetClose) {
  #|       camera.streetWide = from;
  #|       to = {...camera.streetClose};
  #|     }
  #|     camera.streetOverview = overview;
  #|     delete camera.streetRefit;
  #|     if (to) camera.streetTransition = {from,to,start:performance.now()};
  #|   }
  #|   if (camera.streetTransition) {
  #|     const t=camera.streetTransition;
  #|     const progress=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 1 : Math.min(1,(performance.now()-t.start)/320);
  #|     const mix=1-Math.pow(1-progress,3);
  #|     camera.x=t.from.x+(t.to.x-t.from.x)*mix;
  #|     camera.y=t.from.y+(t.to.y-t.from.y)*mix;
  #|     camera.z=Math.exp(Math.log(t.from.z)+(Math.log(t.to.z)-Math.log(t.from.z))*mix);
  #|     if(progress===1) { Object.assign(camera,t.to); delete camera.streetTransition; }
  #|   }
  #|   // Manual zoom and project focus use the full range in either camera preset.
  #|   camera.livingRoomSize = stamp;
  #|   camera.gentleTrialFramed = true;
  #|   canvas.dataset.townView = overview ? 'street-overview' : 'living-room';
  #|   canvas.dataset.streetZoom=String(camera.z);
  #| }

///|
/// Public-only notices. Never use `mine`, drafts, attendee counts, or local demo
/// posts as public content. Prefer an upcoming/current event over the archive.
fn street_featured_item(
  state : NeighborhoodState,
  stories : Bool,
  now : Double,
) -> Json? {
  guard state.snapshot is Some(snapshot) else { return None }
  let items = neighborhood_ordered(snapshot, stories, now)
  items
  .iter()
  .find_first(item => neighborhood_text(item, "state") != "cancelled")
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
  let target = item.map(row => neighborhood_text(row, "id")).unwrap_or("")
  // Keep the five projection slots. A confirmed empty feed should not
  // spend two of them sending a visitor to blank lists.
  if item is None &&
    state.snapshot is Some(_) &&
    state.error.is_empty() &&
    !state.loading {
    let mine = stories
    return button(
      id=if stories { "street-stories" } else { "street-events" },
      class="street-world-entry",
      title=if mine { "我的街区" } else { "街区动态" },
      on_click=dispatch(
        OpenStreetContent(if mine { "mine" } else { "events" }, ""),
      ),
      town_ui_label(
        if mine {
          "people"
        } else {
          "book"
        },
        if mine {
          "我的"
        } else {
          "街区"
        },
      ),
    )
  }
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
      } else if !state.error.is_empty() && item is None {
        "重试连接街区"
      } else {
        "街区活动"
      },
    ),
    on_click=dispatch(
      if !stories && !state.error.is_empty() && item is None {
        NeighborhoodEvent(Preview)
      } else if walk {
        StreetVisit(section, target)
      } else {
        OpenStreetContent(section, target)
      },
    ),
    [
      town_ui_label(
        if stories {
          "book"
        } else {
          "clock"
        },
        if !stories && !state.error.is_empty() && item is None {
          "重试"
        } else if stories {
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
  let now = browser_now_ms()
  let venue = !current_browser_query_param("venue").is_empty()
  let quiet = !model.neighborhood.loading &&
    model.neighborhood.error.is_empty() &&
    model.neighborhood.snapshot is Some(summary) &&
    street_cafe_scope().is_empty() &&
    !neighborhood_items(summary, "stories").any(s => {
      neighborhood_text(s, "state") == "published"
    }) &&
    !neighborhood_items(summary, "events").any(e => {
      neighborhood_registration_open(e, now)
    })
  let archive = public_platform_enabled() &&
    !model.street_overview &&
    !model.neighborhood.open &&
    (venue || quiet)
  street_courtyard_state(
    model.street_seated,
    model.street_visit,
    model.street_memories.join(","),
    archive,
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
      class=if model.neighborhood.open {
        "street-destinations street-panel-open"
      } else {
        "street-destinations"
      },
      attrs=@html.Attrs::build().aria_label("街区去处"),
      [
        button(
          id="street-interior",
          class="street-world-entry street-door-button",
          on_click=dispatch(
            if model.street_overview {
              OpenReferenceInterior
            } else {
              StreetVisit("interior", "")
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
          on_click=dispatch(StreetVisit("seat", "")),
          town_ui_icon(if model.street_seated { "forward" } else { "seat" }),
        ),
        button(
          id="street-cafe",
          class="street-world-entry street-prop-entry",
          title="去咖啡亭看看",
          attrs=@html.Attrs::build().aria_label("去咖啡亭看看"),
          on_click=dispatch(StreetVisit("cafe", "")),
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
    if archive {
      div(id="street-window", class="street-window", no_children())
    } else {
      @html.nothing
    },
    render_street_cafe(),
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
extern "js" fn street_shore_review_active() -> Bool =
  #| () => new URLSearchParams(globalThis.location?.search || '').get('shore-review') === '1'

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
