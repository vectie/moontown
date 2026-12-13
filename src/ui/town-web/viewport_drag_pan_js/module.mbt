///|
/// src/ui/rabbita-town/viewport_drag_pan.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__v_i_e_w_p_o_r_t__f_r_a_m_e__s_e_l_e_c_t_o_r : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__i_n_i_t_i_a_l__f_o_c_u_s__s_e_l_e_c_t_o_r_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__d_r_a_g__i_g_n_o_r_e__s_e_l_e_c_t_o_r : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__v_i_e_w_p_o_r_t__n_a_v_i_g_a_t_i_o_n__s_e_l_e_c_t_o_r : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__z_o_o_m__i_n__s_e_l_e_c_t_o_r : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__z_o_o_m__o_u_t__s_e_l_e_c_t_o_r : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__z_o_o_m__t_r_a_n_s_i_t_i_o_n__m_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__d_r_a_g__t_h_r_e_s_h_o_l_d__p_x : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__z_o_o_m__l_i_m_i_t_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_viewport_drag_pan : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_teardown_viewport_drag_pan : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_viewport_path_enabled : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_viewport_drag_pan_controller : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_find_initial_focus : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clamp_zoom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clamp_scroll : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_initial_cover_zoom : Ref[@bridge.V] = Ref(@bridge.missing)
  v_install_viewport_drag_pan.val = @bridge.value((
    arg_0 : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_document_ref : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.global("document")
    })
    let v_window_ref : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.global("globalThis")
    })
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_viewport_path_enabled.val, [
              @bridge.get(v_window_ref, "location"),
            ]),
          ),
        ),
      ) {
      @bridge.invoke(v_teardown_viewport_drag_pan.val, [v_window_ref]) |> ignore
      return @bridge.null_value
    }
    let v_installed : @bridge.V = @bridge.get(
      v_window_ref,
      @bridge.text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val),
    )
    if @bridge.truth(@bridge.method_if(v_installed, "isInstalled", [])) {
      return v_installed
    }
    @bridge.method_if(v_installed, "destroy", []) |> ignore
    let v_controller : @bridge.V = @bridge.invoke(
      v_create_viewport_drag_pan_controller.val,
      [v_document_ref, v_window_ref],
    )
    @bridge.call(v_controller, "install", []) |> ignore
    @bridge.put(
      v_window_ref,
      @bridge.text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val),
      v_controller,
    )
    |> ignore
    return v_controller
  })
  v_teardown_viewport_drag_pan.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_window_ref : @bridge.V = @bridge.defaulted(arg_0, () => {
      @bridge.global("globalThis")
    })
    let v_controller : @bridge.V = @bridge.get(
      v_window_ref,
      @bridge.text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val),
    )
    @bridge.method_if(v_controller, "destroy", []) |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              v_window_ref,
              @bridge.text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val),
            ),
            v_controller,
          ),
        ),
      ) {
      @bridge.remove(
        v_window_ref,
        @bridge.text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_viewport_path_enabled.val = @bridge.value((v_location : @bridge.V) => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(
                @bridge.get(
                  @bridge.construct(@bridge.global("URL"), [
                    @bridge.alternative(@bridge.get(v_location, "href"), () => {
                      @bridge.value("http://local/")
                    }),
                  ]),
                  "searchParams",
                ),
                "get",
                [@bridge.value("surface")],
              ),
              @bridge.value("operations"),
            ),
          ),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value(false)
    }
    @bridge.missing
  })
  v_create_viewport_drag_pan_controller.val = @bridge.value((
    v_document_ref : @bridge.V,
    v_window_ref : @bridge.V,
  ) => {
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_install : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_destroy : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cancel_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_find_frame : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_center_initial_viewport : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_apply_zoom : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sync_zoom_dataset : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_zoom_click : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_viewport_navigation_click : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_pointer_down : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_on_pointer_move : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_flush_pan : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stop_drag : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_suppress_click_after_drag : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_observe_frame_changes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_should_ignore_drag_start : Ref[@bridge.V] = Ref(@bridge.missing)
    v_install.val = @bridge.value(() => {
      if @bridge.truth(@bridge.get(v_state.val, "installed")) {
        return @bridge.missing
      }
      @bridge.put(v_state.val, "installed", @bridge.value(true)) |> ignore
      @bridge.call(v_document_ref, "addEventListener", [
        @bridge.value("pointerdown"),
        v_on_pointer_down.val,
      ])
      |> ignore
      @bridge.call(v_document_ref, "addEventListener", [
        @bridge.value("pointermove"),
        v_on_pointer_move.val,
        @bridge.object([("passive", @bridge.value(false))]),
      ])
      |> ignore
      @bridge.call(v_document_ref, "addEventListener", [
        @bridge.value("pointerup"),
        v_stop_drag.val,
      ])
      |> ignore
      @bridge.call(v_document_ref, "addEventListener", [
        @bridge.value("pointercancel"),
        v_stop_drag.val,
      ])
      |> ignore
      @bridge.call(v_document_ref, "addEventListener", [
        @bridge.value("click"),
        v_on_viewport_navigation_click.val,
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(v_document_ref, "addEventListener", [
        @bridge.value("click"),
        v_on_zoom_click.val,
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(v_document_ref, "addEventListener", [
        @bridge.value("click"),
        v_suppress_click_after_drag.val,
        @bridge.value(true),
      ])
      |> ignore
      @bridge.invoke(v_observe_frame_changes.val, []) |> ignore
      @bridge.invoke(v_find_frame.val, []) |> ignore
      @bridge.missing
    })
    v_destroy.val = @bridge.value(() => {
      if @bridge.truth(@bridge.get(v_state.val, "installed")) {
        @bridge.call(v_document_ref, "removeEventListener", [
          @bridge.value("pointerdown"),
          v_on_pointer_down.val,
        ])
        |> ignore
        @bridge.call(v_document_ref, "removeEventListener", [
          @bridge.value("pointermove"),
          v_on_pointer_move.val,
        ])
        |> ignore
        @bridge.call(v_document_ref, "removeEventListener", [
          @bridge.value("pointerup"),
          v_stop_drag.val,
        ])
        |> ignore
        @bridge.call(v_document_ref, "removeEventListener", [
          @bridge.value("pointercancel"),
          v_stop_drag.val,
        ])
        |> ignore
        @bridge.call(v_document_ref, "removeEventListener", [
          @bridge.value("click"),
          v_on_viewport_navigation_click.val,
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(v_document_ref, "removeEventListener", [
          @bridge.value("click"),
          v_on_zoom_click.val,
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(v_document_ref, "removeEventListener", [
          @bridge.value("click"),
          v_suppress_click_after_drag.val,
          @bridge.value(true),
        ])
        |> ignore
      }
      @bridge.put(v_state.val, "installed", @bridge.value(false)) |> ignore
      @bridge.method_if(@bridge.get(v_state.val, "observer"), "disconnect", [])
      |> ignore
      @bridge.put(v_state.val, "observer", @bridge.null_value) |> ignore
      @bridge.invoke(v_cancel_frame.val, [@bridge.value("panFrame")]) |> ignore
      @bridge.invoke(v_cancel_frame.val, [@bridge.value("findFrameRaf")])
      |> ignore
      @bridge.invoke(v_cancel_frame.val, [@bridge.value("centerFrameRaf")])
      |> ignore
      @bridge.invoke(v_cancel_frame.val, [@bridge.value("zoomFrameRaf")])
      |> ignore
      @bridge.invoke(v_cancel_frame.val, [@bridge.value("navigationFrameRaf")])
      |> ignore
      if @bridge.truth(@bridge.get(v_state.val, "zoomResetTimer")) {
        @bridge.call(v_window_ref, "clearTimeout", [
          @bridge.get(v_state.val, "zoomResetTimer"),
        ])
        |> ignore
        @bridge.put(v_state.val, "zoomResetTimer", @bridge.value(0)) |> ignore
      }
      if @bridge.truth(@bridge.get(v_state.val, "frame")) {
        @bridge.call(
          @bridge.get(@bridge.get(v_state.val, "frame"), "classList"),
          "remove",
          [@bridge.value("is-drag-panning"), @bridge.value("is-zooming")],
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_state.val, "pointerId"),
                @bridge.null_value,
              ),
            ),
          ) {
          @bridge.method_if(
            @bridge.get(v_state.val, "frame"),
            "releasePointerCapture",
            [@bridge.get(v_state.val, "pointerId")],
          )
          |> ignore
        }
      }
      @bridge.put(v_state.val, "frame", @bridge.null_value) |> ignore
      @bridge.put(v_state.val, "dragging", @bridge.value(false)) |> ignore
      @bridge.put(v_state.val, "moved", @bridge.value(false)) |> ignore
      @bridge.put(v_state.val, "pointerId", @bridge.null_value) |> ignore
      @bridge.missing
    })
    v_cancel_frame.val = @bridge.value((v_key : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.get(v_state.val, @bridge.text(v_key))),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.call(v_window_ref, "cancelAnimationFrame", [
        @bridge.get(v_state.val, @bridge.text(v_key)),
      ])
      |> ignore
      @bridge.put(v_state.val, @bridge.text(v_key), @bridge.value(0)) |> ignore
      @bridge.missing
    })
    v_find_frame.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "installed"))),
        ) {
        return @bridge.null_value
      }
      @bridge.put(
        v_state.val,
        "frame",
        @bridge.call(v_document_ref, "querySelector", [
          v__v_i_e_w_p_o_r_t__f_r_a_m_e__s_e_l_e_c_t_o_r.val,
        ]),
      )
      |> ignore
      if @bridge.truth(@bridge.get(v_state.val, "frame")) {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(v_state.val, "initialPanDone")),
            ),
          ) {
          @bridge.put(
            v_state.val,
            "zoom",
            @bridge.invoke(v_initial_cover_zoom.val, [
              @bridge.get(v_state.val, "frame"),
            ]),
          )
          |> ignore
        }
        @bridge.invoke(v_apply_zoom.val, [
          @bridge.get(v_state.val, "zoom"),
          @bridge.object([("preserveCenter", @bridge.value(false))]),
        ])
        |> ignore
        @bridge.invoke(v_center_initial_viewport.val, []) |> ignore
      }
      return @bridge.get(v_state.val, "frame")
    })
    v_center_initial_viewport.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "frame"))),
            () => @bridge.get(v_state.val, "initialPanDone"),
          ),
        ) {
        return @bridge.missing
      }
      let v_focus : @bridge.V = @bridge.invoke(v_find_initial_focus.val, [
        v_document_ref,
      ])
      let v_active_frame : @bridge.V = @bridge.get(v_state.val, "frame")
      @bridge.invoke(v_cancel_frame.val, [@bridge.value("centerFrameRaf")])
      |> ignore
      @bridge.put(
        v_state.val,
        "centerFrameRaf",
        @bridge.call(v_window_ref, "requestAnimationFrame", [
          @bridge.value(() => {
            @bridge.put(v_state.val, "centerFrameRaf", @bridge.value(0))
            |> ignore
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_state.val, "installed")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_state.val, "frame"),
                        v_active_frame,
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            let v_max_left : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "max",
              [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(v_active_frame, "scrollWidth")) -
                  @bridge.number(@bridge.get(v_active_frame, "clientWidth")),
                ),
              ],
            )
            let v_max_top : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "max",
              [
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(v_active_frame, "scrollHeight")) -
                  @bridge.number(@bridge.get(v_active_frame, "clientHeight")),
                ),
              ],
            )
            let v_target_left : @bridge.V = if @bridge.truth(v_focus) {
              @bridge.value(
                @bridge.number(@bridge.get(v_focus, "offsetLeft")) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_active_frame, "clientWidth")) *
                    @bridge.number(@bridge.value(0.35)),
                  ),
                ),
              )
            } else {
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_active_frame, "scrollWidth")) *
                    @bridge.number(@bridge.value(0.5)),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_active_frame, "clientWidth")) *
                    @bridge.number(@bridge.value(0.5)),
                  ),
                ),
              )
            }
            let v_target_top : @bridge.V = if @bridge.truth(v_focus) {
              @bridge.value(
                @bridge.number(@bridge.get(v_focus, "offsetTop")) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_active_frame, "clientHeight")) *
                    @bridge.number(@bridge.value(0.44)),
                  ),
                ),
              )
            } else {
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_active_frame, "scrollHeight")) *
                    @bridge.number(@bridge.value(0.5)),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_active_frame, "clientHeight")) *
                    @bridge.number(@bridge.value(0.5)),
                  ),
                ),
              )
            }
            @bridge.put(
              v_active_frame,
              "scrollLeft",
              @bridge.invoke(v_clamp_scroll.val, [v_target_left, v_max_left]),
            )
            |> ignore
            @bridge.put(
              v_active_frame,
              "scrollTop",
              @bridge.invoke(v_clamp_scroll.val, [v_target_top, v_max_top]),
            )
            |> ignore
            @bridge.put(v_state.val, "initialPanDone", @bridge.value(true))
            |> ignore
            @bridge.missing
          }),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    v_apply_zoom.val = @bridge.value((
      v_next_zoom : @bridge.V,
      arg_1 : @bridge.V,
    ) => {
      let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.object([])
      })
      let v_active_frame : @bridge.V = @bridge.alternative(
        @bridge.get(v_state.val, "frame"),
        () => @bridge.invoke(v_find_frame.val, []),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_active_frame))) {
        return @bridge.missing
      }
      let v_previous_zoom : @bridge.V = @bridge.get(v_state.val, "zoom")
      let v_center_x : @bridge.V = @bridge.add(
        @bridge.get(v_active_frame, "scrollLeft"),
        @bridge.value(
          @bridge.number(@bridge.get(v_active_frame, "clientWidth")) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      let v_center_y : @bridge.V = @bridge.add(
        @bridge.get(v_active_frame, "scrollTop"),
        @bridge.value(
          @bridge.number(@bridge.get(v_active_frame, "clientHeight")) /
          @bridge.number(@bridge.value(2)),
        ),
      )
      @bridge.put(
        v_state.val,
        "zoom",
        @bridge.invoke(v_clamp_zoom.val, [v_next_zoom]),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_state.val, "zoom"), v_previous_zoom),
          ),
        ) {
        @bridge.invoke(v_sync_zoom_dataset.val, [v_active_frame]) |> ignore
        return @bridge.missing
      }
      @bridge.call(@bridge.get(v_active_frame, "classList"), "add", [
        @bridge.value("is-zooming"),
      ])
      |> ignore
      @bridge.call(v_window_ref, "clearTimeout", [
        @bridge.get(v_state.val, "zoomResetTimer"),
      ])
      |> ignore
      @bridge.put(
        v_state.val,
        "zoomResetTimer",
        @bridge.call(v_window_ref, "setTimeout", [
          @bridge.value(() => {
            @bridge.call(@bridge.get(v_active_frame, "classList"), "remove", [
              @bridge.value("is-zooming"),
            ])
            |> ignore
            @bridge.missing
          }),
          v__z_o_o_m__t_r_a_n_s_i_t_i_o_n__m_s.val,
        ]),
      )
      |> ignore
      @bridge.invoke(v_sync_zoom_dataset.val, [v_active_frame]) |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_options, "preserveCenter"),
                @bridge.value(false),
              ),
            ),
            () => {
              @bridge.value(@bridge.equal(v_previous_zoom, @bridge.value(0)))
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.invoke(v_cancel_frame.val, [@bridge.value("zoomFrameRaf")])
      |> ignore
      @bridge.put(
        v_state.val,
        "zoomFrameRaf",
        @bridge.call(v_window_ref, "requestAnimationFrame", [
          @bridge.value(() => {
            @bridge.put(v_state.val, "zoomFrameRaf", @bridge.value(0)) |> ignore
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_state.val, "installed")),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_state.val, "frame"),
                        v_active_frame,
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            let v_ratio : @bridge.V = @bridge.value(
              @bridge.number(@bridge.get(v_state.val, "zoom")) /
              @bridge.number(v_previous_zoom),
            )
            @bridge.put(
              v_active_frame,
              "scrollLeft",
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_center_x) * @bridge.number(v_ratio),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_active_frame, "clientWidth")) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              v_active_frame,
              "scrollTop",
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_center_y) * @bridge.number(v_ratio),
                  ),
                ) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_active_frame, "clientHeight")) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
            )
            |> ignore
            @bridge.missing
          }),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    v_sync_zoom_dataset.val = @bridge.value((v_active_frame : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_active_frame, "dataset"), "zoom"),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.get(v_state.val, "zoom"),
              ]),
            ),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.call(@bridge.get(v_active_frame, "style"), "setProperty", [
        @bridge.value("--viewport-zoom"),
        @bridge.invoke(@bridge.global("String"), [
          @bridge.get(v_state.val, "zoom"),
        ]),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_active_frame, "dataset"),
        "zoom",
        @bridge.invoke(@bridge.global("String"), [
          @bridge.get(v_state.val, "zoom"),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    v_on_zoom_click.val = @bridge.value((v_event : @bridge.V) => {
      let v_zoom_in : @bridge.V = @bridge.method_if(
        @bridge.get(v_event, "target"),
        "closest",
        [v__z_o_o_m__i_n__s_e_l_e_c_t_o_r.val],
      )
      let v_zoom_out : @bridge.V = @bridge.method_if(
        @bridge.get(v_event, "target"),
        "closest",
        [v__z_o_o_m__o_u_t__s_e_l_e_c_t_o_r.val],
      )
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_zoom_in)), () => {
            @bridge.value(!@bridge.truth(v_zoom_out))
          }),
        ) {
        return @bridge.missing
      }
      @bridge.call(v_event, "preventDefault", []) |> ignore
      @bridge.call(v_event, "stopPropagation", []) |> ignore
      @bridge.method_if(v_event, "stopImmediatePropagation", []) |> ignore
      @bridge.invoke(v_apply_zoom.val, [
        @bridge.add(
          @bridge.get(v_state.val, "zoom"),
          if @bridge.truth(v_zoom_in) {
            @bridge.get(v__z_o_o_m__l_i_m_i_t_s.val, "step")
          } else {
            @bridge.value(
              -@bridge.number(@bridge.get(v__z_o_o_m__l_i_m_i_t_s.val, "step")),
            )
          },
        ),
      ])
      |> ignore
      @bridge.missing
    })
    v_on_viewport_navigation_click.val = @bridge.value((v_event : @bridge.V) => {
      let v_link : @bridge.V = @bridge.method_if(
        @bridge.get(v_event, "target"),
        "closest",
        [v__v_i_e_w_p_o_r_t__n_a_v_i_g_a_t_i_o_n__s_e_l_e_c_t_o_r.val],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_link))) {
        return @bridge.missing
      }
      let v_href : @bridge.V = @bridge.call(v_link, "getAttribute", [
        @bridge.value("href"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_href))) {
        return @bridge.missing
      }
      @bridge.call(v_event, "preventDefault", []) |> ignore
      @bridge.call(v_event, "stopPropagation", []) |> ignore
      @bridge.method_if(v_event, "stopImmediatePropagation", []) |> ignore
      @bridge.put(@bridge.get(v_window_ref, "location"), "href", v_href)
      |> ignore
      @bridge.invoke(v_cancel_frame.val, [@bridge.value("navigationFrameRaf")])
      |> ignore
      @bridge.put(
        v_state.val,
        "navigationFrameRaf",
        @bridge.call(v_window_ref, "requestAnimationFrame", [
          @bridge.value(() => {
            @bridge.put(v_state.val, "navigationFrameRaf", @bridge.value(0))
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state.val, "installed")),
                ),
              ) {
              return @bridge.missing
            }
            @bridge.call(@bridge.get(v_window_ref, "location"), "reload", [])
            |> ignore
            @bridge.missing
          }),
        ]),
      )
      |> ignore
      @bridge.missing
    })
    v_on_pointer_down.val = @bridge.value((v_event : @bridge.V) => {
      let v_active_frame : @bridge.V = @bridge.alternative(
        @bridge.get(v_state.val, "frame"),
        () => @bridge.invoke(v_find_frame.val, []),
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_active_frame)), () => {
            @bridge.invoke(v_should_ignore_drag_start.val, [
              @bridge.get(v_event, "target"),
            ])
          }),
        ) {
        return @bridge.missing
      }
      @bridge.put(v_state.val, "dragging", @bridge.value(true)) |> ignore
      @bridge.put(v_state.val, "moved", @bridge.value(false)) |> ignore
      @bridge.put(v_state.val, "pointerId", @bridge.get(v_event, "pointerId"))
      |> ignore
      @bridge.put(v_state.val, "startX", @bridge.get(v_event, "clientX"))
      |> ignore
      @bridge.put(v_state.val, "startY", @bridge.get(v_event, "clientY"))
      |> ignore
      @bridge.put(
        v_state.val,
        "startScrollLeft",
        @bridge.get(v_active_frame, "scrollLeft"),
      )
      |> ignore
      @bridge.put(
        v_state.val,
        "startScrollTop",
        @bridge.get(v_active_frame, "scrollTop"),
      )
      |> ignore
      @bridge.put(
        v_state.val,
        "pendingScrollLeft",
        @bridge.get(v_state.val, "startScrollLeft"),
      )
      |> ignore
      @bridge.put(
        v_state.val,
        "pendingScrollTop",
        @bridge.get(v_state.val, "startScrollTop"),
      )
      |> ignore
      @bridge.call(@bridge.get(v_active_frame, "classList"), "add", [
        @bridge.value("is-drag-panning"),
      ])
      |> ignore
      @bridge.method_if(v_active_frame, "setPointerCapture", [
        @bridge.get(v_event, "pointerId"),
      ])
      |> ignore
      @bridge.missing
    })
    v_on_pointer_move.val = @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_state.val, "dragging")),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "pointerId"),
                    @bridge.get(v_state.val, "pointerId"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "frame")))
            },
          ),
        ) {
        return @bridge.missing
      }
      let v_dx : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_event, "clientX")) -
        @bridge.number(@bridge.get(v_state.val, "startX")),
      )
      let v_dy : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_event, "clientY")) -
        @bridge.number(@bridge.get(v_state.val, "startY")),
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.add(
                @bridge.call(@bridge.global("Math"), "abs", [v_dx]),
                @bridge.call(@bridge.global("Math"), "abs", [v_dy]),
              ),
              v__d_r_a_g__t_h_r_e_s_h_o_l_d__p_x.val,
              ">",
            ),
          ),
        ) {
        @bridge.put(v_state.val, "moved", @bridge.value(true)) |> ignore
      }
      @bridge.put(
        v_state.val,
        "pendingScrollLeft",
        @bridge.value(
          @bridge.number(@bridge.get(v_state.val, "startScrollLeft")) -
          @bridge.number(v_dx),
        ),
      )
      |> ignore
      @bridge.put(
        v_state.val,
        "pendingScrollTop",
        @bridge.value(
          @bridge.number(@bridge.get(v_state.val, "startScrollTop")) -
          @bridge.number(v_dy),
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "panFrame"))),
        ) {
        @bridge.put(
          v_state.val,
          "panFrame",
          @bridge.call(v_window_ref, "requestAnimationFrame", [v_flush_pan.val]),
        )
        |> ignore
      }
      @bridge.call(v_event, "preventDefault", []) |> ignore
      @bridge.missing
    })
    v_flush_pan.val = @bridge.value(() => {
      @bridge.put(v_state.val, "panFrame", @bridge.value(0)) |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_state.val, "installed")),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state.val, "dragging")),
                )
              },
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "frame")))
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(
        @bridge.get(v_state.val, "frame"),
        "scrollLeft",
        @bridge.get(v_state.val, "pendingScrollLeft"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_state.val, "frame"),
        "scrollTop",
        @bridge.get(v_state.val, "pendingScrollTop"),
      )
      |> ignore
      @bridge.missing
    })
    v_stop_drag.val = @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.get(v_state.val, "dragging")),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_event, "pointerId"),
                    @bridge.get(v_state.val, "pointerId"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "frame")))
            },
          ),
        ) {
        return @bridge.missing
      }
      @bridge.method_if(
        @bridge.get(v_state.val, "frame"),
        "releasePointerCapture",
        [@bridge.get(v_event, "pointerId")],
      )
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.get(v_state.val, "frame"), "classList"),
        "remove",
        [@bridge.value("is-drag-panning")],
      )
      |> ignore
      @bridge.put(v_state.val, "dragging", @bridge.value(false)) |> ignore
      @bridge.put(v_state.val, "pointerId", @bridge.null_value) |> ignore
      if @bridge.truth(@bridge.get(v_state.val, "panFrame")) {
        @bridge.call(v_window_ref, "cancelAnimationFrame", [
          @bridge.get(v_state.val, "panFrame"),
        ])
        |> ignore
        @bridge.put(v_state.val, "panFrame", @bridge.value(0)) |> ignore
        @bridge.put(
          @bridge.get(v_state.val, "frame"),
          "scrollLeft",
          @bridge.get(v_state.val, "pendingScrollLeft"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_state.val, "frame"),
          "scrollTop",
          @bridge.get(v_state.val, "pendingScrollTop"),
        )
        |> ignore
      }
      @bridge.missing
    })
    v_suppress_click_after_drag.val = @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_state.val, "moved"))),
        ) {
        return @bridge.missing
      }
      @bridge.put(v_state.val, "moved", @bridge.value(false)) |> ignore
      @bridge.call(v_event, "preventDefault", []) |> ignore
      @bridge.call(v_event, "stopPropagation", []) |> ignore
      @bridge.missing
    })
    v_observe_frame_changes.val = @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(
                @bridge.kind(@bridge.get(v_window_ref, "MutationObserver")),
              ),
              @bridge.value("function"),
            ),
          ),
        ) {
        return @bridge.missing
      }
      @bridge.put(
        v_state.val,
        "observer",
        @bridge.construct(@bridge.get(v_window_ref, "MutationObserver"), [
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state.val, "installed")),
                ),
              ) {
              return @bridge.missing
            }
            if @bridge.truth(@bridge.get(v_state.val, "findFrameRaf")) {
              return @bridge.missing
            }
            @bridge.put(
              v_state.val,
              "findFrameRaf",
              @bridge.call(v_window_ref, "requestAnimationFrame", [
                @bridge.value(() => {
                  @bridge.put(v_state.val, "findFrameRaf", @bridge.value(0))
                  |> ignore
                  @bridge.invoke(v_find_frame.val, []) |> ignore
                  @bridge.missing
                }),
              ]),
            )
            |> ignore
            @bridge.missing
          }),
        ]),
      )
      |> ignore
      @bridge.call(@bridge.get(v_state.val, "observer"), "observe", [
        @bridge.get(v_document_ref, "body"),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("subtree", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.missing
    })
    v_should_ignore_drag_start.val = @bridge.value((v_target : @bridge.V) => {
      return @bridge.method_if(v_target, "closest", [
        v__d_r_a_g__i_g_n_o_r_e__s_e_l_e_c_t_o_r.val,
      ])
    })
    v_state.val = @bridge.object([
      ("frame", @bridge.null_value),
      ("dragging", @bridge.value(false)),
      ("moved", @bridge.value(false)),
      ("pointerId", @bridge.null_value),
      ("startX", @bridge.value(0)),
      ("startY", @bridge.value(0)),
      ("startScrollLeft", @bridge.value(0)),
      ("startScrollTop", @bridge.value(0)),
      ("pendingScrollLeft", @bridge.value(0)),
      ("pendingScrollTop", @bridge.value(0)),
      ("panFrame", @bridge.value(0)),
      ("findFrameRaf", @bridge.value(0)),
      ("centerFrameRaf", @bridge.value(0)),
      ("zoomFrameRaf", @bridge.value(0)),
      ("navigationFrameRaf", @bridge.value(0)),
      ("zoomResetTimer", @bridge.value(0)),
      ("observer", @bridge.null_value),
      ("installed", @bridge.value(false)),
      ("initialPanDone", @bridge.value(false)),
      ("zoom", @bridge.value(1)),
    ])
    return @bridge.object([
      ("install", v_install.val),
      ("destroy", v_destroy.val),
      (
        "isInstalled",
        @bridge.value(() => @bridge.get(v_state.val, "installed")),
      ),
    ])
  })
  v_find_initial_focus.val = @bridge.value((v_document_ref : @bridge.V) => {
    for
      item_11073 in @bridge.entries(
        v__i_n_i_t_i_a_l__f_o_c_u_s__s_e_l_e_c_t_o_r_s.val,
      ) {
      let v_selector : @bridge.V = item_11073
      let v_element : @bridge.V = @bridge.call(
        v_document_ref,
        "querySelector",
        [v_selector],
      )
      if @bridge.truth(v_element) {
        return v_element
      }
    }
    return @bridge.null_value
  })
  v_clamp_zoom.val = @bridge.value((v_value : @bridge.V) => {
    let v_rounded : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.call(@bridge.global("Math"), "round", [
          @bridge.value(
            @bridge.number(v_value) * @bridge.number(@bridge.value(100)),
          ),
        ]),
      ) /
      @bridge.number(@bridge.value(100)),
    )
    return @bridge.call(@bridge.global("Math"), "min", [
      @bridge.get(v__z_o_o_m__l_i_m_i_t_s.val, "max"),
      @bridge.call(@bridge.global("Math"), "max", [
        @bridge.get(v__z_o_o_m__l_i_m_i_t_s.val, "min"),
        v_rounded,
      ]),
    ])
  })
  v_clamp_scroll.val = @bridge.value((
    v_value : @bridge.V,
    v_max_value : @bridge.V,
  ) => {
    return @bridge.call(@bridge.global("Math"), "min", [
      v_max_value,
      @bridge.call(@bridge.global("Math"), "max", [@bridge.value(0), v_value]),
    ])
  })
  v_initial_cover_zoom.val = @bridge.value((v_frame : @bridge.V) => {
    let v_stage : @bridge.V = @bridge.call(v_frame, "querySelector", [
      @bridge.value(".scene-stage"),
    ])
    let v_width : @bridge.V = @bridge.alternative(
      @bridge.get(v_stage, "offsetWidth"),
      () => @bridge.value(1280),
    )
    let v_height : @bridge.V = @bridge.alternative(
      @bridge.get(v_stage, "offsetHeight"),
      () => @bridge.value(720),
    )
    let v_cover : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(
        @bridge.number(@bridge.get(v_frame, "clientWidth")) /
        @bridge.number(v_width),
      ),
      @bridge.value(
        @bridge.number(@bridge.get(v_frame, "clientHeight")) /
        @bridge.number(v_height),
      ),
    ])
    return @bridge.invoke(v_clamp_zoom.val, [v_cover])
  })
  v__v_i_e_w_p_o_r_t__f_r_a_m_e__s_e_l_e_c_t_o_r.val = @bridge.value(
    ".viewport-frame",
  )
  v__i_n_i_t_i_a_l__f_o_c_u_s__s_e_l_e_c_t_o_r_s.val = @bridge.list([
    @bridge.value(".node-city-hall"),
    @bridge.value(".node-book-house"),
    @bridge.value(".scene-node"),
  ])
  v__d_r_a_g__i_g_n_o_r_e__s_e_l_e_c_t_o_r.val = @bridge.value(
    "button, a, input, textarea, select, [contenteditable=\"true\"]",
  )
  v__v_i_e_w_p_o_r_t__n_a_v_i_g_a_t_i_o_n__s_e_l_e_c_t_o_r.val = @bridge.value(
    "a.wenyu-module-building[href], a.viewport-back-town[href]",
  )
  v__z_o_o_m__i_n__s_e_l_e_c_t_o_r.val = @bridge.value(".viewport-zoom-in")
  v__z_o_o_m__o_u_t__s_e_l_e_c_t_o_r.val = @bridge.value(".viewport-zoom-out")
  v__z_o_o_m__t_r_a_n_s_i_t_i_o_n__m_s.val = @bridge.value(140)
  v__d_r_a_g__t_h_r_e_s_h_o_l_d__p_x.val = @bridge.value(4)
  v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val = @bridge.value(
    "__moontownViewportDragPanController",
  )
  v__z_o_o_m__l_i_m_i_t_s.val = @bridge.object([
    ("min", @bridge.value(0.55)),
    ("max", @bridge.value(1.9)),
    ("step", @bridge.value(0.25)),
  ])
  @bridge.put(
    @bridge.global("globalThis"),
    "__moontownInstallViewportDragPan",
    v_install_viewport_drag_pan.val,
  )
  |> ignore
  @bridge.put(
    @bridge.global("globalThis"),
    "__moontownTeardownViewportDragPan",
    v_teardown_viewport_drag_pan.val,
  )
  |> ignore
  if @bridge.truth(
      @bridge.get(@bridge.get(@bridge.get(bindings, "meta"), "hot"), "dispose"),
    ) {
    @bridge.call(@bridge.get(@bridge.get(bindings, "meta"), "hot"), "dispose", [
      @bridge.value(() => @bridge.invoke(v_teardown_viewport_drag_pan.val, [])),
    ])
    |> ignore
  }
  @bridge.object([
    ("installViewportDragPan", v_install_viewport_drag_pan.val),
    ("teardownViewportDragPan", v_teardown_viewport_drag_pan.val),
    (
      "createViewportDragPanController",
      v_create_viewport_drag_pan_controller.val,
    ),
  ])
}
