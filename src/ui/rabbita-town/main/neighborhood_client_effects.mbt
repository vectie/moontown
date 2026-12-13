///|
/// Transport only. Identity is supplied by the verified same-origin server
/// session. The expected actor is only a stale-form fence, never an identity
/// credential; this browser cannot assign the server actor or hosting role.
fn fetch_neighborhood_json(
  endpoint : String,
  http_method : String,
  body : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_endpoint : @bridge.V,
      v_method : @bridge.V,
      v_body : @bridge.V,
    ) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                v_endpoint,
                {
                  let object_87 = @bridge.object([])
                  @bridge.put(object_87, "method", v_method) |> ignore
                  @bridge.put(
                    object_87,
                    "credentials",
                    @bridge.value("same-origin"),
                  )
                  |> ignore
                  @bridge.put(object_87, "cache", @bridge.value("no-store"))
                  |> ignore
                  @bridge.put(
                    object_87,
                    "headers",
                    {
                      let object_165 = @bridge.object([])
                      @bridge.put(
                        object_165,
                        "Accept",
                        @bridge.value("application/json"),
                      )
                      |> ignore
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_165,
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(v_method, @bridge.value("POST")),
                            ),
                          ) {
                          @bridge.object([
                            ("Content-Type", @bridge.value("application/json")),
                          ])
                        } else {
                          @bridge.object([])
                        },
                      ])
                      |> ignore
                      object_165
                    },
                  )
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_87,
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_method, @bridge.value("POST")),
                        ),
                      ) {
                      @bridge.object([("body", v_body)])
                    } else {
                      @bridge.object([])
                    },
                  ])
                  |> ignore
                  @bridge.put(
                    object_87,
                    "signal",
                    @bridge.checked_call(
                      @bridge.global("AbortSignal"),
                      "timeout",
                      [@bridge.value(15000)],
                    ),
                  )
                  |> ignore
                  object_87
                },
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "body"))),
              ) {
              return Some(
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("status", @bridge.get(v_response, "status")),
                    ("body", @bridge.value("")),
                  ]),
                ]),
              )
            }
            let v_reader : @bridge.V = @bridge.checked_call(
              @bridge.get(v_response, "body"),
              "getReader",
              [],
            )
            let v_chunks : @bridge.V = @bridge.list([])
            let mut v_size : @bridge.V = @bridge.value(0)
            while @bridge.truth(@bridge.value(true)) {
              let group_556 : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_reader, "read", []),
              )
              let v_value : @bridge.V = @bridge.get(group_556, "value")
              let v_done : @bridge.V = @bridge.get(group_556, "done")
              if @bridge.truth(v_done) {
                break
              }
              ({
                v_size = @bridge.add(v_size, @bridge.get(v_value, "byteLength"))
                v_size
              })
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(v_size, @bridge.value(2097152), ">"),
                  ),
                ) {
                @bridge.resolve(@bridge.checked_call(v_reader, "cancel", []))
                |> ignore
                return Some(
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.object([
                      ("status", @bridge.value(0)),
                      ("body", @bridge.value("")),
                    ]),
                  ]),
                )
              }
              @bridge.checked_call(v_chunks, "push", [v_value]) |> ignore
            }
            let v_bytes : @bridge.V = @bridge.checked_construct(
              @bridge.global("Uint8Array"),
              [v_size],
            )
            let mut v_offset : @bridge.V = @bridge.value(0)
            for item_843 in @bridge.entries(v_chunks) {
              let v_chunk : @bridge.V = item_843
              @bridge.checked_call(v_bytes, "set", [v_chunk, v_offset])
              |> ignore
              ({
                v_offset = @bridge.add(
                  v_offset,
                  @bridge.get(v_chunk, "byteLength"),
                )
                v_offset
              })
              |> ignore
            }
            return Some(
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                @bridge.object([
                  ("status", @bridge.get(v_response, "status")),
                  (
                    "body",
                    @bridge.checked_call(
                      @bridge.checked_construct(@bridge.global("TextDecoder"), [
                        @bridge.value("utf-8"),
                        @bridge.object([("fatal", @bridge.value(true))]),
                      ]),
                      "decode",
                      [v_bytes],
                    ),
                  ),
                ]),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            return @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("status", @bridge.value(0)),
                ("body", @bridge.value("")),
              ]),
            ])
        }
        @bridge.missing
      })
    }),
    [@bridge.value(endpoint), @bridge.value(http_method), @bridge.value(body)],
  ).cast()
}

///|
async fn wait_neighborhood_json(
  promise : @js.Promise[@js.Value],
) -> String noraise {
  promise.wait().cast() catch {
    _ => ""
  }
}

///|
fn neighborhood_read_cmd(
  dispatch : Dispatch[Msg],
  generation : Int32,
  route : String,
) -> Cmd {
  @rabbita.perform(
    raw => dispatch(NeighborhoodEvent(Loaded(generation, route, raw))),
    async fn() noraise {
      wait_neighborhood_json(
        fetch_neighborhood_json(
          neighborhood_api_path(current_browser_pathname(), route),
          "GET",
          "",
        ),
      )
    },
  )
}

///|
fn neighborhood_cmd(
  dispatch : Dispatch[Msg],
  request : NeighborhoodRequest?,
) -> Cmd {
  match request {
    None => @rabbita.none
    Some(PublicLoad(generation)) =>
      neighborhood_read_cmd(dispatch, generation, "public")
    Some(Load(generation)) =>
      @rabbita.batch([
        neighborhood_read_cmd(dispatch, generation, "public"),
        neighborhood_read_cmd(dispatch, generation, "mine"),
      ])
    Some(Submit(generation, expected_actor_id, action, payload)) => {
      let body : Json = {
        "action": action,
        "payload": payload,
        "expected_actor_id": expected_actor_id,
      }
      @rabbita.perform(
        raw => dispatch(NeighborhoodEvent(Loaded(generation, "action", raw))),
        async fn() noraise {
          wait_neighborhood_json(
            fetch_neighborhood_json(
              neighborhood_api_path(current_browser_pathname(), "actions"),
              "POST",
              body.stringify(),
            ),
          )
        },
      )
    }
  }
}

///|
/// The neighborhood belongs to the shared town, not each user's workspace.
/// platform-base.js exempts this precise API family from workspace rewriting.
fn neighborhood_api_path(pathname : String, route : String) -> String {
  let base = if pathname == "/town" || pathname.has_prefix("/town/") {
    "/town"
  } else if pathname == "/moontown" || pathname.has_prefix("/moontown/") {
    "/moontown"
  } else {
    ""
  }
  base + "/api/neighborhood/" + route
}

///|
fn neighborhood_focus(target : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_target : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(@bridge.global("document"))),
                @bridge.value("undefined"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_el : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "getElementById",
          [v_target],
        )
        @bridge.method_if(
          if @bridge.truth(
              @bridge.and_then(v_el, () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_el, "hidden")))
              }),
            ) {
            v_el
          } else {
            @bridge.call(@bridge.global("document"), "getElementById", [
              @bridge.value("street-location"),
            ])
          },
          "focus",
          [@bridge.object([("preventScroll", @bridge.value(true))])],
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(target)],
    ),
  )
}

///|
fn neighborhood_open_id(section : String, id : String) -> String {
  "nh-open-" + section + "-" + id
}

///|
fn neighborhood_sheet_focus(target : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_target : @bridge.V) => {
        let v_panel : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "getElementById",
          [@bridge.value("neighborhood-panel")],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_panel))) {
          return @bridge.missing
        }
        let v_button : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "getElementById",
          [v_target],
        )
        let v_body : @bridge.V = @bridge.call(v_panel, "querySelector", [
          @bridge.value(".nh-body"),
        ])
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(v_target, @bridge.value("neighborhood-back")),
              ),
              () => v_body,
            ),
          ) {
          @bridge.put(v_body, "scrollTop", @bridge.value(0)) |> ignore
        }
        let v_action : @bridge.V = if @bridge.truth(
            @bridge.get(
              @bridge.method_if(v_button, "getClientRects", []),
              "length",
            ),
          ) {
          v_button
        } else {
          @bridge.call(v_panel, "querySelector", [
            @bridge.value(".nh-tab.is-active"),
          ])
        }
        @bridge.method_if(v_action, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
        if @bridge.truth(@bridge.method_if(v_body, "contains", [v_action])) {
          @bridge.call(v_action, "scrollIntoView", [
            @bridge.object([("block", @bridge.value("nearest"))]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(target)],
    ),
  )
}

///|
fn update_neighborhood(
  dispatch : Dispatch[Msg],
  model : Model,
  event : NeighborhoodMsg,
) -> (Cmd, Model) {
  let (state, request) = neighborhood_transition(model.neighborhood, event)
  let base = if event is Open {
    {
      ..close_town_transient_surfaces(model),
      town_spatial_layer: match model.town_spatial_layer {
        Indoor(_) | ReferenceInterior => model.town_spatial_layer
        _ => Outdoor
      },
      selection: Overview,
      map_lab_open: false,
      energy_intro_open: false,
    }
  } else {
    model
  }
  let changed_identity = state.actor_id != model.neighborhood.actor_id
  let managed = if changed_identity {
    initial_neighborhood_manage_state()
  } else if event is Loaded(_, _, _) {
    let reconciled = neighborhood_manage_reconcile(
      model.neighborhood_manage,
      state.mine,
    )
    if state.needs_refresh {
      neighborhood_manage_revoke_consent(reconciled)
    } else {
      reconciled
    }
  } else {
    model.neighborhood_manage
  }
  let next = { ..base, neighborhood: state, neighborhood_manage: managed, }
  let route_cmd = match event {
    Open =>
      @cmd.custom_cmd(
        _ => {
          if model.town_spatial_layer is Outdoor ||
            model.town_spatial_layer is Underground(_) {
            replace_browser_query_param("layer", "")
          }
          replace_browser_query_param("request", "")
          replace_browser_query_param("area", "")
          replace_browser_query_param("panel", "")
          replace_browser_query_param("community", "1")
          neighborhood_focus("neighborhood-close")
        },
        kind=@cmd.after_render,
      )
    Close =>
      @cmd.custom_cmd(
        _ => {
          replace_browser_query_param("community", "0")
          replace_browser_query_param("street-content", "")
          neighborhood_focus(
            if model.town_spatial_layer is ReferenceInterior {
              "g3-events"
            } else if model.town_spatial_layer is Indoor(_) {
              "indoor-community"
            } else if model.neighborhood.section == "mine" {
              "street-me"
            } else if model.neighborhood.section == "stories" {
              "street-stories"
            } else {
              "street-events"
            },
          )
        },
        kind=@cmd.after_render,
      )
    SelectSection(_) | SelectStory(_) | SelectEvent(_) | Back =>
      @cmd.custom_cmd(
        _ => {
          replace_browser_query_param(
            "street-content",
            neighborhood_content_key(state),
          )
          // Switching sections and detail pages replaces the action that had
          // focus. Keep keyboard navigation and the sheet's scroll position local.
          if event is SelectStory(_) || event is SelectEvent(_) || event is Back {
            neighborhood_sheet_focus(
              if event is Back {
                neighborhood_open_id(
                  model.neighborhood.section,
                  model.neighborhood.selected_id,
                )
              } else {
                "neighborhood-back"
              },
            )
          }
        },
        kind=@cmd.after_render,
      )
    _ => @rabbita.none
  }
  (@rabbita.batch([route_cmd, neighborhood_cmd(dispatch, request)]), next)
}

///|
fn neighborhood_date_label(raw : String) -> String {
  @bridge.invoke(
    @bridge.value((v_raw : @bridge.V) => {
      match
        @bridge.attempt(() => {
          let v_value : @bridge.V = @bridge.call(
            @bridge.global("JSON"),
            "parse",
            [v_raw],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(@bridge.kind(v_value)),
                    @bridge.value("number"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_value, @bridge.value(0), "<="),
                  )
                },
              ),
            ) {
            return Some(@bridge.value("时间待确认"))
          }
          let v_date : @bridge.V = @bridge.construct(@bridge.global("Date"), [
            v_value,
          ])
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Number"), "isFinite", [
                    @bridge.call(v_date, "getTime", []),
                  ]),
                ),
              ),
            ) {
            return Some(@bridge.value("时间待确认"))
          }
          return Some(
            @bridge.call(v_date, "toLocaleString", [
              @bridge.value("zh-CN"),
              @bridge.object([
                ("timeZone", @bridge.value("Asia/Shanghai")),
                ("month", @bridge.value("numeric")),
                ("day", @bridge.value("numeric")),
                ("hour", @bridge.value("2-digit")),
                ("minute", @bridge.value("2-digit")),
                ("hour12", @bridge.value(false)),
              ]),
            ]),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("时间待确认")
      }
      @bridge.missing
    }),
    [@bridge.value(raw)],
  ).cast()
}

///|
fn neighborhood_event_time(event : Json) -> String {
  neighborhood_date_label(
    neighborhood_field(event, "starts_ms").unwrap_or(Json::null()).stringify(),
  ) +
  " – " +
  neighborhood_date_label(
    neighborhood_field(event, "ends_ms").unwrap_or(Json::null()).stringify(),
  )
}
