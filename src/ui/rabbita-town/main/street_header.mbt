///|
/// The list stays reachable before the graph loads and at every zoom level.
/// Only the projected controls move. The menu targets the same destinations.
fn render_street_header(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  let overview = model.street_overview
  let location = if overview { "全镇" } else { "未来中心" }
  let menu = @html.Attrs::build().name("street-menu")
  let mine = dispatch(OpenStreetContent("mine", ""))
  let personal = model.neighborhood
  let reply = !personal.actor_id.is_empty() &&
    personal.mine is Some(data) &&
    neighborhood_items(data, "registrations").any(r => {
      !neighborhood_text(r, "answer").is_empty()
    })
  header(class="street-header", [
    h1(class="street-sr-only", location),
    @html.details(class="street-menu street-places", attrs=menu, [
      @html.summary(
        id="street-location",
        class="street-location",
        title="地点与总览",
        [town_ui_label("pin", location), town_ui_icon("down")],
      ),
      div(class="street-menu-body", [
        button(
          on_click=dispatch(OpenReferenceInterior),
          town_ui_label("building", "G 座 · 三层"),
        ),
        button(
          on_click=dispatch(StreetVisit("cafe", "")),
          town_ui_label("coffee", "咖啡亭"),
        ),
        button(
          on_click=dispatch(OpenStreetContent("events", "")),
          town_ui_label("clock", "街区活动"),
        ),
        button(
          on_click=dispatch(OpenStreetContent("stories", "")),
          town_ui_label("book", "邻里故事"),
        ),
        button(
          on_click=dispatch(StreetVisit("seat", "")),
          town_ui_label(
            "seat",
            if model.street_seated {
              "起身"
            } else {
              "坐一会"
            },
          ),
        ),
        button(
          on_click=dispatch(FactoryEvent(OpenFloor)),
          town_ui_label("factory", "工厂 01 · 控制器装配"),
        ),
        button(
          id="street-fab",
          attrs=@html.Attrs::build().aria_haspopup("dialog"),
          town_ui_label("building", "晶圆厂"),
        ),
        render_compute_entry(),
        render_street_tools(
          dispatch,
          overview,
          frontier_requested(),
          can_edit=current_quest(model) is None,
        ),
      ]),
    ]),
    @html.details(
      class="street-menu street-profile",
      attrs=@html.Attrs::build().name("street-menu"),
      [
        @html.summary(
          id="street-me",
          title="我的",
          attrs=@html.Attrs::build().aria_label("我的"),
          img(
            src="./tilemap/actors/roster/resident_\{street_sprite(model)}_walk_strip.png",
            alt="",
          ),
        ),
        div(class="street-menu-body", [
          button(
            id="street-mine",
            on_click=mine,
            town_ui_label("chat", "我的街区"),
          ),
          if public_platform_enabled() {
            a(
              href=street_cafe_source() + "&wall=mine#gallery",
              town_ui_label("coffee", "我的作品"),
            )
          } else {
            @html.nothing
          },
          if public_platform_enabled() {
            a(
              href="./activity-program.html",
              town_ui_label("work", "活动企划"),
            )
          } else {
            @html.nothing
          },
          button(
            id="street-character",
            on_click=dispatch(AvatarOpenEditor),
            town_ui_label(
              "people",
              if model.player is Some(_) {
                "编辑角色"
              } else {
                "创建角色"
              },
            ),
          ),
          button(
            id="town-pack-tools-open",
            on_click=@cmd.custom_cmd(_ => open_advanced_pack_tools()),
            town_ui_label("sliders", "扩展工具"),
          ),
          if public_platform_enabled() {
            render_shared_account_link()
          } else {
            @html.nothing
          },
        ]),
      ],
    ),
    if reply && !personal.open && !overview {
      button(
        class="street-reply",
        on_click=mine,
        town_ui_label("chat", "查看答复"),
      )
    } else {
      @html.nothing
    },
  ])
}

///|
fn street_sprite(model : Model) -> Int32 {
  model.player.map(p => p.sprite_index.max(0) % 64).unwrap_or(0)
}

///|
fn street_open_character() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            let v_dialog : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "getElementById",
              [@bridge.value("street-character-dialog")],
            )
            if @bridge.truth(
                @bridge.and_then(v_dialog, () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_dialog, "open")))
                }),
              ) {
              @bridge.call(v_dialog, "showModal", []) |> ignore
            }
            @bridge.missing
          }),
        ])
      }),
      [],
    ),
  )
}

///|
fn render_street_character(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  if !model.energy_intro_open {
    return @html.nothing
  }
  street_open_character()
  @html.dialog(
    id="street-character-dialog",
    closedby="none",
    attrs=@html.Attrs::build()
      .aria_labelledby("avatar-wizard-title")
      .on_keydown(e => {
        if e.key() == "Escape" {
          dispatch(CloseEnergyIntro)
        } else {
          @rabbita.none
        }
      }),
    [
      render_avatar_wizard(dispatch, model),
      button(
        type_="button",
        class="town-ui-icon-button",
        title="取消",
        attrs=@html.Attrs::build().aria_label("取消编辑"),
        on_click=dispatch(CloseEnergyIntro),
        town_ui_icon("close"),
      ),
    ],
  )
}
