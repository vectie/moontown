///|
/// src/ui/rabbita-town/account_management.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_account_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_account_token : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_append : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_field : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_metric : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_result_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_billing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_change_billing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_member_row : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_enterprise_member_form : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_enterprise : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_account_create_form : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_user_row : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_system_settings_shape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_system_setting_relationships : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_setting_mode_label : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_system_settings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render_admin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_requested_surface : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hydrate_management : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_tenant_controls : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_account_management : Ref[@bridge.V] = Ref(@bridge.missing)
  v_account_context.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.alternative(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownAccountContextJson",
              ),
              () => @bridge.value("{}"),
            ),
          ]),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.object([])
    }
    @bridge.missing
  })
  v_account_token.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(
              @bridge.kind(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownSessionToken",
                ),
              ),
            ),
            @bridge.value("string"),
          ),
        ),
      ) {
      return @bridge.get(@bridge.global("globalThis"), "__moontownSessionToken")
    }
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.alternative(
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "getItem",
              [v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y.val],
            ),
            () => @bridge.value(""),
          ),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value("")
    }
    @bridge.missing
  })
  v_node.val = @bridge.value((
    v_tag : @bridge.V,
    v_class_name : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_element : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_class_name) {
      @bridge.put(v_element, "className", v_class_name) |> ignore
    }
    if @bridge.truth(
        @bridge.value(!@bridge.loose_equal(v_text, @bridge.null_value)),
      ) {
      @bridge.put(
        v_element,
        "textContent",
        @bridge.invoke(@bridge.global("String"), [v_text]),
      )
      |> ignore
    }
    return v_element
  })
  v_append.val = @bridge.variadic(
    @bridge.value((all_args : @bridge.V) => {
      let v_parent : @bridge.V = @bridge.get(all_args, "0")
      let v_children : @bridge.V = @bridge.call(all_args, "slice", [
        @bridge.value(1),
      ])
      @bridge.call(
        v_parent,
        "append",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_children, "filter", [@bridge.global("Boolean")]),
          ]),
        ]),
      )
      |> ignore
      return v_parent
    }),
  )
  v_button.val = @bridge.value((
    v_label : @bridge.V,
    v_action : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_secondary : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    let v_control : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      if @bridge.truth(v_secondary) {
        @bridge.value("account-management-button is-secondary")
      } else {
        @bridge.value("account-management-button")
      },
      v_label,
    ])
    @bridge.put(v_control, "type", @bridge.value("button")) |> ignore
    @bridge.call(v_control, "addEventListener", [
      @bridge.value("click"),
      v_action,
    ])
    |> ignore
    return v_control
  })
  v_field.val = @bridge.value((
    v_label : @bridge.V,
    v_name : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.object([])
    })
    let v_wrapper : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("label"),
      @bridge.value("account-management-field"),
    ])
    let v_caption : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("span"),
      @bridge.value("account-management-field-label"),
      v_label,
    ])
    let mut v_control : @bridge.V = @bridge.missing
    if @bridge.truth(@bridge.get(v_options, "choices")) {
      ({
        v_control = @bridge.call(@bridge.global("document"), "createElement", [
          @bridge.value("select"),
        ])
        v_control
      })
      |> ignore
      for item_1319 in @bridge.entries(@bridge.get(v_options, "choices")) {
        let group_1330 : @bridge.V = item_1319
        let v_value : @bridge.V = @bridge.get(group_1330, "0")
        let v_text : @bridge.V = @bridge.get(group_1330, "1")
        let v_option : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("option")],
        )
        @bridge.put(v_option, "value", v_value) |> ignore
        @bridge.put(v_option, "textContent", v_text) |> ignore
        @bridge.call(v_control, "append", [v_option]) |> ignore
      }
    } else {
      ({
        v_control = @bridge.call(@bridge.global("document"), "createElement", [
          @bridge.value("input"),
        ])
        v_control
      })
      |> ignore
      @bridge.put(
        v_control,
        "type",
        @bridge.alternative(@bridge.get(v_options, "type"), () => {
          @bridge.value("text")
        }),
      )
      |> ignore
      @bridge.put(
        v_control,
        "placeholder",
        @bridge.alternative(@bridge.get(v_options, "placeholder"), () => {
          @bridge.value("")
        }),
      )
      |> ignore
    }
    @bridge.put(v_control, "name", v_name) |> ignore
    @bridge.put(
      v_control,
      "className",
      @bridge.value("account-management-input"),
    )
    |> ignore
    @bridge.put(
      v_control,
      "required",
      @bridge.value(
        !@bridge.equal(@bridge.get(v_options, "required"), @bridge.value(false)),
      ),
    )
    |> ignore
    @bridge.call(v_wrapper, "append", [v_caption, v_control]) |> ignore
    return @bridge.object([("wrapper", v_wrapper), ("control", v_control)])
  })
  v_request.val = @bridge.value((v_path : @bridge.V, arg_1 : @bridge.V) => {
    @bridge.promise(() => {
      let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.object([])
      })
      let v_token : @bridge.V = @bridge.checked_invoke(v_account_token.val, [])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_token))) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "A real account session is required for this operation.",
            ),
          ]),
        )
      }
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          v_path,
          {
            let object_2057 = @bridge.object([])
            @bridge.put(object_2057, "cache", @bridge.value("no-store"))
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_2057, v_options,
            ])
            |> ignore
            @bridge.put(
              object_2057,
              "headers",
              {
                let object_2111 = @bridge.object([])
                @bridge.put(object_2111, "x-miniapp-session", v_token) |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_2111,
                  if @bridge.truth(@bridge.get(v_options, "body")) {
                    @bridge.object([
                      ("content-type", @bridge.value("application/json")),
                    ])
                  } else {
                    @bridge.object([])
                  },
                ])
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_2111,
                  @bridge.alternative(@bridge.get(v_options, "headers"), () => {
                    @bridge.object([])
                  }),
                ])
                |> ignore
                object_2111
              },
            )
            |> ignore
            object_2057
          },
        ]),
      )
      let v_result : @bridge.V = @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_response, "json", []),
          "catch",
          [@bridge.value(() => @bridge.object([]))],
        ),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_result, "message"), () => {
                @bridge.get(v_result, "error")
              }),
              () => {
                @bridge.value(
                  "Request failed (" +
                  @bridge.text(@bridge.get(v_response, "status")) +
                  ")",
                )
              },
            ),
          ]),
        )
      }
      return v_result
    })
  })
  v_set_status.val = @bridge.value((v_message : @bridge.V, arg_1 : @bridge.V) => {
    let v_state : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("info")
    })
    let v_status : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("account-management-status")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_status))) {
      return @bridge.missing
    }
    @bridge.put(v_status, "textContent", v_message) |> ignore
    @bridge.put(
      v_status,
      "className",
      @bridge.value(
        "account-management-status is-" + @bridge.text(v_state) + "",
      ),
    )
    |> ignore
    @bridge.call(v_status, "setAttribute", [
      @bridge.value("role"),
      if @bridge.truth(
          @bridge.value(@bridge.equal(v_state, @bridge.value("error"))),
        ) {
        @bridge.value("alert")
      } else {
        @bridge.value("status")
      },
    ])
    |> ignore
    @bridge.missing
  })
  v_metric.val = @bridge.value((v_label : @bridge.V, v_value : @bridge.V) => {
    return @bridge.invoke(v_append.val, [
      @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("account-management-metric"),
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("span"),
        @bridge.value("account-management-metric-label"),
        v_label,
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("strong"),
        @bridge.value("account-management-metric-value"),
        v_value,
      ]),
    ])
  })
  v_result_panel.val = @bridge.value((v_title : @bridge.V, v_detail : @bridge.V) => {
    return @bridge.invoke(v_append.val, [
      @bridge.invoke(v_node.val, [
        @bridge.value("section"),
        @bridge.value("account-management-result"),
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("h2"),
        @bridge.value(""),
        v_title,
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value(""),
        v_detail,
      ]),
    ])
  })
  v_render_billing.val = @bridge.value((
    v_root : @bridge.V,
    v_billing : @bridge.V,
  ) => {
    let v_summary : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("section"),
      @bridge.value("account-management-summary"),
    ])
    @bridge.invoke(v_append.val, [
      v_summary,
      @bridge.invoke(v_metric.val, [
        @bridge.value("Account kind"),
        @bridge.get(v_billing, "account_kind"),
      ]),
      @bridge.invoke(v_metric.val, [
        @bridge.value("Plan"),
        @bridge.get(v_billing, "plan"),
      ]),
      @bridge.invoke(v_metric.val, [
        @bridge.value("Subscription"),
        @bridge.get(v_billing, "status"),
      ]),
    ])
    |> ignore
    let v_actions : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
      @bridge.value("account-management-actions"),
    ])
    if @bridge.truth(@bridge.get(v_billing, "can_upgrade")) {
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("Activate paid workspace"),
          @bridge.value(() => {
            @bridge.invoke(v_change_billing.val, [@bridge.value(true)])
          }),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_billing, "can_cancel")) {
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("Cancel paid subscription"),
          @bridge.value(() => {
            @bridge.invoke(v_change_billing.val, [@bridge.value(false)])
          }),
          @bridge.value(true),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.get(v_billing, "managed_by_organization")) {
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.value("account-management-note"),
          @bridge.value("This workspace is managed by the active organization."),
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_root, "append", [v_summary, v_actions]) |> ignore
    @bridge.missing
  })
  v_change_billing.val = @bridge.value((v_active : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.checked_invoke(v_set_status.val, [
        if @bridge.truth(v_active) {
          @bridge.value("Activating paid workspace…")
        } else {
          @bridge.value("Cancelling subscription…")
        },
      ])
      |> ignore
      match
        @bridge.attempt_async(() => {
          let v_result : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_request.val, [
              @bridge.value("/miniapp/account/billing"),
              @bridge.object([
                ("method", @bridge.value("POST")),
                (
                  "body",
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.object([
                      (
                        "action",
                        if @bridge.truth(v_active) {
                          @bridge.value("activate")
                        } else {
                          @bridge.value("cancel")
                        },
                      ),
                    ]),
                  ]),
                ),
              ]),
            ]),
          )
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownAccountContextJson",
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.get(v_result, "account"),
            ]),
          )
          |> ignore
          @bridge.checked_invoke(v_set_status.val, [
            @bridge.value(
              "Billing change saved. Reloading the account experience…",
            ),
            @bridge.value("success"),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "reload",
            [],
          )
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.checked_invoke(v_set_status.val, [
            @bridge.get(v_error, "message"),
            @bridge.value("error"),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_member_row.val = @bridge.value((
    v_member : @bridge.V,
    v_can_manage : @bridge.V,
    v_refresh : @bridge.V,
  ) => {
    let v_row : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
      @bridge.value("account-management-row"),
    ])
    let v_identity : @bridge.V = @bridge.invoke(v_append.val, [
      @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("account-management-row-main"),
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("strong"),
        @bridge.value(""),
        @bridge.get(v_member, "display_name"),
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("span"),
        @bridge.value(""),
        @bridge.get(v_member, "user_id"),
      ]),
    ])
    let v_role : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("span"),
      @bridge.value("account-management-badge"),
      @bridge.call(@bridge.get(v_member, "roles"), "join", [@bridge.value(", ")]),
    ])
    @bridge.call(v_row, "append", [v_identity, v_role]) |> ignore
    if @bridge.truth(
        @bridge.and_then(v_can_manage, () => @bridge.get(v_member, "active")),
      ) {
      @bridge.call(v_row, "append", [
        @bridge.invoke(v_button.val, [
          @bridge.value("Remove"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.value(
                  "Removing " +
                  @bridge.text(@bridge.get(v_member, "display_name")) +
                  "…",
                ),
              ])
              |> ignore
              match
                @bridge.attempt_async(() => {
                  @bridge.resolve(
                    @bridge.checked_invoke(v_request.val, [
                      @bridge.value("/miniapp/account/enterprise"),
                      @bridge.object([
                        ("method", @bridge.value("POST")),
                        (
                          "body",
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "stringify",
                            [
                              @bridge.object([
                                ("action", @bridge.value("remove-member")),
                                ("user_id", @bridge.get(v_member, "user_id")),
                              ]),
                            ],
                          ),
                        ),
                      ]),
                    ]),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_set_status.val, [
                    @bridge.value("Member access removed."),
                    @bridge.value("success"),
                  ])
                  |> ignore
                  @bridge.resolve(@bridge.checked_invoke(v_refresh, []))
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  @bridge.checked_invoke(v_set_status.val, [
                    @bridge.get(v_error, "message"),
                    @bridge.value("error"),
                  ])
                  |> ignore
                }
              }
              @bridge.missing
            })
          }),
          @bridge.value(true),
        ]),
      ])
      |> ignore
    }
    return v_row
  })
  v_enterprise_member_form.val = @bridge.value((v_refresh : @bridge.V) => {
    let v_form : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("form"),
      @bridge.value("account-management-form"),
    ])
    let v_user_id : @bridge.V = @bridge.invoke(v_field.val, [
      @bridge.value("User ID"),
      @bridge.value("user_id"),
      @bridge.object([("placeholder", @bridge.value("ada-lovelace"))]),
    ])
    let v_display_name : @bridge.V = @bridge.invoke(v_field.val, [
      @bridge.value("Display name"),
      @bridge.value("display_name"),
      @bridge.object([("placeholder", @bridge.value("Ada Lovelace"))]),
    ])
    let v_role : @bridge.V = @bridge.invoke(v_field.val, [
      @bridge.value("Organization role"),
      @bridge.value("organization_role"),
      @bridge.object([
        (
          "choices",
          @bridge.list([
            @bridge.list([@bridge.value("member"), @bridge.value("Member")]),
            @bridge.list([
              @bridge.value("admin"),
              @bridge.value("Organization administrator"),
            ]),
          ]),
        ),
      ]),
    ])
    let v_submit : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      @bridge.value("account-management-button"),
      @bridge.value("Invite or update member"),
    ])
    @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
    @bridge.call(v_form, "append", [
      @bridge.get(v_user_id, "wrapper"),
      @bridge.get(v_display_name, "wrapper"),
      @bridge.get(v_role, "wrapper"),
      v_submit,
    ])
    |> ignore
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_form, "reportValidity", []),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.checked_invoke(v_set_status.val, [
            @bridge.value("Saving organization membership…"),
          ])
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_result : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_request.val, [
                  @bridge.value("/miniapp/account/enterprise"),
                  @bridge.object([
                    ("method", @bridge.value("POST")),
                    (
                      "body",
                      @bridge.checked_call(
                        @bridge.global("JSON"),
                        "stringify",
                        [
                          @bridge.object([
                            ("action", @bridge.value("upsert-member")),
                            (
                              "user_id",
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_user_id, "control"),
                                  "value",
                                ),
                                "trim",
                                [],
                              ),
                            ),
                            (
                              "display_name",
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_display_name, "control"),
                                  "value",
                                ),
                                "trim",
                                [],
                              ),
                            ),
                            (
                              "organization_admin",
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(
                                    @bridge.get(v_role, "control"),
                                    "value",
                                  ),
                                  @bridge.value("admin"),
                                ),
                              ),
                            ),
                          ]),
                        ],
                      ),
                    ),
                  ]),
                ]),
              )
              let v_invite : @bridge.V = @bridge.checked_invoke(
                v_result_panel.val,
                [
                  @bridge.value("One-time member session"),
                  @bridge.value(
                    "Copy this token now and deliver it through an approved secure channel.",
                  ),
                ],
              )
              let v_token : @bridge.V = @bridge.checked_invoke(v_node.val, [
                @bridge.value("code"),
                @bridge.value("account-management-token"),
                @bridge.get(v_result, "session_token"),
              ])
              @bridge.checked_call(v_invite, "append", [v_token]) |> ignore
              @bridge.checked_call(v_form, "reset", []) |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_refresh, [])) |> ignore
              @bridge.checked_method_if(
                @bridge.checked_call(
                  @bridge.global("document"),
                  "getElementById",
                  [@bridge.value("account-management-root")],
                ),
                "append",
                [v_invite],
              )
              |> ignore
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.value("Membership saved and a one-time session issued."),
                @bridge.value("success"),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.get(v_error, "message"),
                @bridge.value("error"),
              ])
              |> ignore
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    return v_form
  })
  v_render_enterprise.val = @bridge.value((
    v_root : @bridge.V,
    v_enterprise : @bridge.V,
    v_surface : @bridge.V,
    v_refresh : @bridge.V,
  ) => {
    @bridge.call(v_root, "append", [
      @bridge.invoke(v_append.val, [
        @bridge.invoke(v_node.val, [
          @bridge.value("section"),
          @bridge.value("account-management-summary"),
        ]),
        @bridge.invoke(v_metric.val, [
          @bridge.value("Organization"),
          @bridge.get(v_enterprise, "tenant_name"),
        ]),
        @bridge.invoke(v_metric.val, [
          @bridge.value("Active members"),
          @bridge.get(@bridge.get(v_enterprise, "usage"), "active_members"),
        ]),
        @bridge.invoke(v_metric.val, [
          @bridge.value("Active sessions"),
          @bridge.get(@bridge.get(v_enterprise, "usage"), "active_sessions"),
        ]),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_surface, @bridge.value("compliance"))),
      ) {
      let v_controls : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("section"),
        @bridge.value("account-management-list"),
      ])
      let v_labels : @bridge.V = @bridge.object([
        (
          "session_tokens_stored_as_digests",
          @bridge.value("Session tokens stored only as digests"),
        ),
        ("audit_log_enabled", @bridge.value("Account audit log enabled")),
        (
          "impersonation_disabled",
          @bridge.value("Administrator impersonation disabled"),
        ),
      ])
      for
        item_7870 in @bridge.entries(
          @bridge.call(@bridge.global("Object"), "entries", [v_labels]),
        ) {
        let group_7881 : @bridge.V = item_7870
        let v_key : @bridge.V = @bridge.get(group_7881, "0")
        let v_label : @bridge.V = @bridge.get(group_7881, "1")
        @bridge.call(v_controls, "append", [
          @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [
              @bridge.value("div"),
              @bridge.value("account-management-row"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              v_label,
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value(
                "account-management-badge " +
                @bridge.text(
                  if @bridge.truth(
                      @bridge.get(
                        @bridge.get(v_enterprise, "compliance"),
                        @bridge.text(v_key),
                      ),
                    ) {
                    @bridge.value("is-good")
                  } else {
                    @bridge.value("is-bad")
                  },
                ) +
                "",
              ),
              if @bridge.truth(
                  @bridge.get(
                    @bridge.get(v_enterprise, "compliance"),
                    @bridge.text(v_key),
                  ),
                ) {
                @bridge.value("Verified")
              } else {
                @bridge.value("Not verified")
              },
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_root, "append", [v_controls]) |> ignore
      return @bridge.missing
    }
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_surface, @bridge.value("members"))),
      ) {
      if @bridge.truth(@bridge.get(v_enterprise, "can_manage_members")) {
        @bridge.call(v_root, "append", [
          @bridge.invoke(v_enterprise_member_form.val, [v_refresh]),
        ])
        |> ignore
      }
      let v_list : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("section"),
        @bridge.value("account-management-list"),
      ])
      @bridge.call(v_list, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("h2"),
          @bridge.value(""),
          @bridge.value("Current members"),
        ]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_enterprise, "members"), "length"),
            ),
          ),
        ) {
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("account-management-empty"),
            @bridge.value("No active members."),
          ]),
        ])
        |> ignore
      }
      for item_8677 in @bridge.entries(@bridge.get(v_enterprise, "members")) {
        let v_member : @bridge.V = item_8677
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_member_row.val, [
            v_member,
            @bridge.get(v_enterprise, "can_manage_members"),
            v_refresh,
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_root, "append", [v_list]) |> ignore
    }
    @bridge.missing
  })
  v_account_create_form.val = @bridge.value((v_refresh : @bridge.V) => {
    let v_form : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("form"),
      @bridge.value("account-management-form"),
    ])
    let v_user_id : @bridge.V = @bridge.invoke(v_field.val, [
      @bridge.value("User ID"),
      @bridge.value("user_id"),
      @bridge.object([("placeholder", @bridge.value("new-user"))]),
    ])
    let v_display_name : @bridge.V = @bridge.invoke(v_field.val, [
      @bridge.value("Display name"),
      @bridge.value("display_name"),
      @bridge.object([("placeholder", @bridge.value("New user"))]),
    ])
    let v_kind : @bridge.V = @bridge.invoke(v_field.val, [
      @bridge.value("Account kind"),
      @bridge.value("account_kind"),
      @bridge.object([
        (
          "choices",
          @bridge.list([
            @bridge.list([@bridge.value("visitor"), @bridge.value("Visitor")]),
            @bridge.list([
              @bridge.value("paid-user"),
              @bridge.value("Paid user"),
            ]),
            @bridge.list([
              @bridge.value("enterprise"),
              @bridge.value("Enterprise"),
            ]),
            @bridge.list([
              @bridge.value("admin"),
              @bridge.value("Administrator"),
            ]),
          ]),
        ),
      ]),
    ])
    let v_tenant_id : @bridge.V = @bridge.invoke(v_field.val, [
      @bridge.value("Tenant ID (enterprise only)"),
      @bridge.value("tenant_id"),
      @bridge.object([
        ("placeholder", @bridge.value("energy-labs")),
        ("required", @bridge.value(false)),
      ]),
    ])
    let v_tenant_name : @bridge.V = @bridge.invoke(v_field.val, [
      @bridge.value("Tenant name (enterprise only)"),
      @bridge.value("tenant_name"),
      @bridge.object([
        ("placeholder", @bridge.value("Energy Labs")),
        ("required", @bridge.value(false)),
      ]),
    ])
    let v_submit : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      @bridge.value("account-management-button"),
      @bridge.value("Create account"),
    ])
    @bridge.put(v_submit, "type", @bridge.value("submit")) |> ignore
    @bridge.call(v_form, "append", [
      @bridge.get(v_user_id, "wrapper"),
      @bridge.get(v_display_name, "wrapper"),
      @bridge.get(v_kind, "wrapper"),
      @bridge.get(v_tenant_id, "wrapper"),
      @bridge.get(v_tenant_name, "wrapper"),
      v_submit,
    ])
    |> ignore
    let v_validate_tenant : @bridge.V = @bridge.value(() => {
      let v_required : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.get(@bridge.get(v_kind, "control"), "value"),
          @bridge.value("enterprise"),
        ),
      )
      @bridge.put(@bridge.get(v_tenant_id, "control"), "required", v_required)
      |> ignore
      @bridge.put(@bridge.get(v_tenant_name, "control"), "required", v_required)
      |> ignore
      @bridge.missing
    })
    @bridge.call(@bridge.get(v_kind, "control"), "addEventListener", [
      @bridge.value("change"),
      v_validate_tenant,
    ])
    |> ignore
    @bridge.invoke(v_validate_tenant, []) |> ignore
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_form, "reportValidity", []),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.checked_invoke(v_set_status.val, [
            @bridge.value("Creating account…"),
          ])
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_result : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_request.val, [
                  @bridge.value("/miniapp/account/admin"),
                  @bridge.object([
                    ("method", @bridge.value("POST")),
                    (
                      "body",
                      @bridge.checked_call(
                        @bridge.global("JSON"),
                        "stringify",
                        [
                          @bridge.object([
                            ("action", @bridge.value("create-account")),
                            (
                              "user_id",
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_user_id, "control"),
                                  "value",
                                ),
                                "trim",
                                [],
                              ),
                            ),
                            (
                              "display_name",
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_display_name, "control"),
                                  "value",
                                ),
                                "trim",
                                [],
                              ),
                            ),
                            (
                              "account_kind",
                              @bridge.get(
                                @bridge.get(v_kind, "control"),
                                "value",
                              ),
                            ),
                            (
                              "tenant_id",
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_tenant_id, "control"),
                                  "value",
                                ),
                                "trim",
                                [],
                              ),
                            ),
                            (
                              "tenant_name",
                              @bridge.checked_call(
                                @bridge.get(
                                  @bridge.get(v_tenant_name, "control"),
                                  "value",
                                ),
                                "trim",
                                [],
                              ),
                            ),
                          ]),
                        ],
                      ),
                    ),
                  ]),
                ]),
              )
              let v_invite : @bridge.V = @bridge.checked_invoke(
                v_result_panel.val,
                [
                  @bridge.value("One-time account session"),
                  @bridge.value(
                    "Copy this token now. MoonTown stores only its digest.",
                  ),
                ],
              )
              @bridge.checked_call(v_invite, "append", [
                @bridge.checked_invoke(v_node.val, [
                  @bridge.value("code"),
                  @bridge.value("account-management-token"),
                  @bridge.get(v_result, "session_token"),
                ]),
              ])
              |> ignore
              @bridge.checked_call(v_form, "reset", []) |> ignore
              @bridge.checked_invoke(v_validate_tenant, []) |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_refresh, [])) |> ignore
              @bridge.checked_method_if(
                @bridge.checked_call(
                  @bridge.global("document"),
                  "getElementById",
                  [@bridge.value("account-management-root")],
                ),
                "append",
                [v_invite],
              )
              |> ignore
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.value("Account created and a one-time session issued."),
                @bridge.value("success"),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.get(v_error, "message"),
                @bridge.value("error"),
              ])
              |> ignore
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    return v_form
  })
  v_user_row.val = @bridge.value((v_user : @bridge.V, v_refresh : @bridge.V) => {
    let v_row : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("div"),
      @bridge.value("account-management-row"),
    ])
    @bridge.call(v_row, "append", [
      @bridge.invoke(v_append.val, [
        @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.value("account-management-row-main"),
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("strong"),
          @bridge.value(""),
          @bridge.get(v_user, "display_name"),
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("span"),
          @bridge.value(""),
          @bridge.get(v_user, "user_id"),
        ]),
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("span"),
        @bridge.value("account-management-badge"),
        @bridge.get(v_user, "account_kind"),
      ]),
      @bridge.invoke(v_node.val, [
        @bridge.value("span"),
        @bridge.value(
          "account-management-badge " +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_user, "active")) {
              @bridge.value("is-good")
            } else {
              @bridge.value("is-bad")
            },
          ) +
          "",
        ),
        if @bridge.truth(@bridge.get(v_user, "active")) {
          @bridge.value("Active")
        } else {
          @bridge.value("Inactive")
        },
      ]),
      @bridge.invoke(v_button.val, [
        if @bridge.truth(@bridge.get(v_user, "active")) {
          @bridge.value("Deactivate")
        } else {
          @bridge.value("Activate")
        },
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.checked_invoke(v_set_status.val, [
              @bridge.value(
                "" +
                @bridge.text(
                  if @bridge.truth(@bridge.get(v_user, "active")) {
                    @bridge.value("Deactivating")
                  } else {
                    @bridge.value("Activating")
                  },
                ) +
                " " +
                @bridge.text(@bridge.get(v_user, "display_name")) +
                "…",
              ),
            ])
            |> ignore
            match
              @bridge.attempt_async(() => {
                @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.value("/miniapp/account/admin"),
                    @bridge.object([
                      ("method", @bridge.value("POST")),
                      (
                        "body",
                        @bridge.checked_call(
                          @bridge.global("JSON"),
                          "stringify",
                          [
                            @bridge.object([
                              ("action", @bridge.value("set-active")),
                              ("user_id", @bridge.get(v_user, "user_id")),
                              (
                                "active",
                                @bridge.value(
                                  !@bridge.truth(@bridge.get(v_user, "active")),
                                ),
                              ),
                            ]),
                          ],
                        ),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.checked_invoke(v_set_status.val, [
                  @bridge.value("Account lifecycle state saved."),
                  @bridge.value("success"),
                ])
                |> ignore
                @bridge.resolve(@bridge.checked_invoke(v_refresh, [])) |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_set_status.val, [
                  @bridge.get(v_error, "message"),
                  @bridge.value("error"),
                ])
                |> ignore
              }
            }
            @bridge.missing
          })
        }),
        @bridge.value(true),
      ]),
    ])
    |> ignore
    return v_row
  })
  v_system_settings_shape.val = @bridge.value((v_snapshot : @bridge.V) => {
    return @bridge.object([
      (
        "revision",
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.alternative(@bridge.get(v_snapshot, "revision"), () => {
            @bridge.value(1)
          }),
        ]),
      ),
      (
        "values",
        {
          let object_12436 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_12436,
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_snapshot, "values"), () => {
                @bridge.get(v_snapshot, "settings")
              }),
              () => @bridge.object([]),
            ),
          ])
          |> ignore
          object_12436
        },
      ),
      (
        "descriptors",
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_snapshot, "settings"),
            ]),
          ) {
          @bridge.get(v_snapshot, "settings")
        } else if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_snapshot, "catalog"),
            ]),
          ) {
          @bridge.get(v_snapshot, "catalog")
        } else {
          @bridge.list([])
        },
      ),
      (
        "auditEvents",
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_snapshot, "audit_events"),
            ]),
          ) {
          @bridge.get(v_snapshot, "audit_events")
        } else {
          @bridge.list([])
        },
      ),
    ])
  })
  v_validate_system_setting_relationships.val = @bridge.value((
    v_values : @bridge.V,
  ) => {
    let v_errors : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_values, "max_live_external_executions"),
            @bridge.get(v_values, "max_concurrent_tasks"),
            ">",
          ),
        ),
      ) {
      @bridge.call(v_errors, "set", [
        @bridge.value("max_live_external_executions"),
        @bridge.value(
          "Live external executions cannot exceed concurrent town tasks.",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_values, "daemon_stale_after_ms"),
            @bridge.value(
              @bridge.number(@bridge.get(v_values, "daemon_poll_interval_ms")) *
              @bridge.number(@bridge.value(2)),
            ),
            "<",
          ),
        ),
      ) {
      @bridge.call(v_errors, "set", [
        @bridge.value("daemon_stale_after_ms"),
        @bridge.value(
          "The daemon stale threshold must be at least twice the poll interval.",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_values, "frontend_runtime_stale_after_ms"),
            @bridge.value(
              @bridge.number(
                @bridge.get(v_values, "frontend_snapshot_refresh_interval_ms"),
              ) *
              @bridge.number(@bridge.value(2)),
            ),
            "<",
          ),
        ),
      ) {
      @bridge.call(v_errors, "set", [
        @bridge.value("frontend_runtime_stale_after_ms"),
        @bridge.value(
          "The runtime stale threshold must be at least twice the refresh interval.",
        ),
      ])
      |> ignore
    }
    return v_errors
  })
  v_setting_mode_label.val = @bridge.value((v_mode : @bridge.V) => {
    return @bridge.alternative(
      @bridge.get(
        @bridge.object([
          ("immediate", @bridge.value("Immediate")),
          ("next-tick", @bridge.value("Next tick")),
          ("reload-required", @bridge.value("Reload")),
          ("restart-required", @bridge.value("Restart")),
        ]),
        @bridge.text(v_mode),
      ),
      () => v_mode,
    )
  })
  v_render_system_settings.val = @bridge.value((
    v_root : @bridge.V,
    v_snapshot : @bridge.V,
    v_refresh : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_read_only : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let v_save : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_model : @bridge.V = @bridge.invoke(v_system_settings_shape.val, [
      v_snapshot,
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_model, "descriptors"), "length"),
          ),
        ),
      ) {
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_result_panel.val, [
          @bridge.value("Settings catalog unavailable"),
          @bridge.value(
            "The service returned no configurable operational settings.",
          ),
        ]),
      ])
      |> ignore
      return @bridge.missing
    }
    let v_form : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("form"),
      @bridge.value("system-settings-form"),
    ])
    let v_controls : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_original_values : @bridge.V = {
      let object_14121 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_14121,
        @bridge.get(v_model, "values"),
      ])
      |> ignore
      object_14121
    }
    let v_groups : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    for item_14170 in @bridge.entries(@bridge.get(v_model, "descriptors")) {
      let v_descriptor : @bridge.V = item_14170
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_groups, "has", [@bridge.get(v_descriptor, "group")]),
            ),
          ),
        ) {
        @bridge.call(v_groups, "set", [
          @bridge.get(v_descriptor, "group"),
          @bridge.list([]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.call(v_groups, "get", [@bridge.get(v_descriptor, "group")]),
        "push",
        [v_descriptor],
      )
      |> ignore
    }
    let v_update_form_state : @bridge.V = @bridge.value(() => {
      let v_values : Ref[@bridge.V] = Ref(@bridge.missing)
      v_values.val = {
        let object_14396 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_14396,
          @bridge.get(v_model, "values"),
        ])
        |> ignore
        object_14396
      }
      for item_14420 in @bridge.entries(v_controls) {
        let group_14431 : @bridge.V = item_14420
        let v_key : @bridge.V = @bridge.get(group_14431, "0")
        let v_control : @bridge.V = @bridge.get(group_14431, "1")
        @bridge.put(
          v_values.val,
          @bridge.text(v_key),
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(v_control, "value"),
          ]),
        )
        |> ignore
      }
      let v_relationship_errors : @bridge.V = @bridge.invoke(
        v_validate_system_setting_relationships.val,
        [v_values.val],
      )
      let mut v_valid : @bridge.V = @bridge.value(true)
      let mut v_changed : @bridge.V = @bridge.value(0)
      for item_14614 in @bridge.entries(v_controls) {
        let group_14625 : @bridge.V = item_14614
        let v_key : @bridge.V = @bridge.get(group_14625, "0")
        let v_control : @bridge.V = @bridge.get(group_14625, "1")
        let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_descriptor : @bridge.V = @bridge.call(
          @bridge.get(v_model, "descriptors"),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(@bridge.equal(@bridge.get(v_item, "key"), v_key))
            }),
          ],
        )
        v_value.val = @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(v_control, "value"),
        ])
        let mut v_message : @bridge.V = @bridge.alternative(
          @bridge.call(v_relationship_errors, "get", [v_key]),
          () => @bridge.value(""),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                  v_value.val,
                ]),
              ),
            ),
          ) {
          ({
            v_message = @bridge.value("Enter a whole number.")
            v_message
          })
          |> ignore
        } else if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  v_value.val,
                  @bridge.get(v_descriptor, "minimum"),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_value.val,
                    @bridge.get(v_descriptor, "maximum"),
                    ">",
                  ),
                )
              },
            ),
          ) {
          ({
            v_message = @bridge.value(
              "Use a value from " +
              @bridge.text(@bridge.get(v_descriptor, "minimum")) +
              " to " +
              @bridge.text(@bridge.get(v_descriptor, "maximum")) +
              ".",
            )
            v_message
          })
          |> ignore
        }
        @bridge.call(v_control, "setCustomValidity", [v_message]) |> ignore
        @bridge.method_if(
          @bridge.get(
            @bridge.call(v_control, "closest", [
              @bridge.value(".system-setting-row"),
            ]),
            "classList",
          ),
          "toggle",
          [
            @bridge.value("has-error"),
            @bridge.invoke(@bridge.global("Boolean"), [v_message]),
          ],
        )
        |> ignore
        let v_error : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "getElementById",
          [@bridge.value("setting-error-" + @bridge.text(v_key) + "")],
        )
        if @bridge.truth(v_error) {
          @bridge.put(v_error, "textContent", v_message) |> ignore
        }
        ({
          v_valid = @bridge.and_then(v_valid, () => {
            @bridge.value(!@bridge.truth(v_message))
          })
          v_valid
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_value.val,
                @bridge.get(v_original_values, @bridge.text(v_key)),
              ),
            ),
          ) {
          ({
            v_changed = @bridge.add(v_changed, @bridge.value(1))
            v_changed
          })
          |> ignore
        }
      }
      let v_save : @bridge.V = @bridge.call(v_form, "querySelector", [
        @bridge.value("[data-settings-save]"),
      ])
      let v_dirty : @bridge.V = @bridge.call(v_form, "querySelector", [
        @bridge.value("[data-settings-dirty]"),
      ])
      if @bridge.truth(v_save) {
        @bridge.put(
          v_save,
          "disabled",
          @bridge.alternative(
            @bridge.alternative(v_read_only, () => {
              @bridge.value(!@bridge.truth(v_valid))
            }),
            () => @bridge.value(@bridge.equal(v_changed, @bridge.value(0))),
          ),
        )
        |> ignore
      }
      if @bridge.truth(v_dirty) {
        @bridge.put(
          v_dirty,
          "textContent",
          if @bridge.truth(v_changed) {
            @bridge.value(
              "" +
              @bridge.text(v_changed) +
              " unsaved change" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_changed, @bridge.value(1))),
                  ) {
                  @bridge.value("")
                } else {
                  @bridge.value("s")
                },
              ) +
              "",
            )
          } else {
            @bridge.value("No unsaved changes")
          },
        )
        |> ignore
      }
      return @bridge.object([
        ("valid", v_valid),
        ("changed", v_changed),
        ("values", v_values.val),
      ])
    })
    let mut v_group_index : @bridge.V = @bridge.value(0)
    for item_15777 in @bridge.entries(v_groups) {
      let group_15788 : @bridge.V = item_15777
      let v_group_name : @bridge.V = @bridge.get(group_15788, "0")
      let v_descriptors : @bridge.V = @bridge.get(group_15788, "1")
      let v_details : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("details"),
        @bridge.value("system-settings-group"),
      ])
      @bridge.put(
        v_details,
        "open",
        @bridge.value(@bridge.compare(v_group_index, @bridge.value(2), "<")),
      )
      |> ignore
      let v_summary : @bridge.V = @bridge.invoke(v_append.val, [
        @bridge.invoke(v_node.val, [
          @bridge.value("summary"),
          @bridge.value("system-settings-group-summary"),
        ]),
        @bridge.invoke(v_append.val, [
          @bridge.invoke(v_node.val, [
            @bridge.value("span"),
            @bridge.value("system-settings-group-title"),
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("strong"),
            @bridge.value(""),
            v_group_name,
          ]),
          @bridge.invoke(v_node.val, [
            @bridge.value("span"),
            @bridge.value(""),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_descriptors, "length")) +
              " settings",
            ),
          ]),
        ]),
      ])
      let v_list : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("system-settings-list"),
      ])
      for item_16243 in @bridge.entries(v_descriptors) {
        let v_descriptor : @bridge.V = item_16243
        let v_input : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("input")],
        )
        @bridge.put(v_input, "type", @bridge.value("number")) |> ignore
        @bridge.put(
          v_input,
          "id",
          @bridge.value(
            "setting-" + @bridge.text(@bridge.get(v_descriptor, "key")) + "",
          ),
        )
        |> ignore
        @bridge.put(v_input, "name", @bridge.get(v_descriptor, "key")) |> ignore
        @bridge.put(
          v_input,
          "value",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.or_else(
              @bridge.get(
                @bridge.get(v_model, "values"),
                @bridge.text(@bridge.get(v_descriptor, "key")),
              ),
              () => @bridge.get(v_descriptor, "value"),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          v_input,
          "min",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_descriptor, "minimum"),
          ]),
        )
        |> ignore
        @bridge.put(
          v_input,
          "max",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_descriptor, "maximum"),
          ]),
        )
        |> ignore
        @bridge.put(v_input, "step", @bridge.value("1")) |> ignore
        @bridge.put(v_input, "inputMode", @bridge.value("numeric")) |> ignore
        @bridge.put(
          v_input,
          "disabled",
          @bridge.alternative(v_read_only, () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_descriptor, "editable"),
                @bridge.value(false),
              ),
            )
          }),
        )
        |> ignore
        @bridge.put(v_input, "className", @bridge.value("system-setting-input"))
        |> ignore
        @bridge.call(v_input, "setAttribute", [
          @bridge.value("aria-describedby"),
          @bridge.value(
            "setting-help-" +
            @bridge.text(@bridge.get(v_descriptor, "key")) +
            " setting-error-" +
            @bridge.text(@bridge.get(v_descriptor, "key")) +
            "",
          ),
        ])
        |> ignore
        @bridge.call(v_input, "addEventListener", [
          @bridge.value("input"),
          v_update_form_state,
        ])
        |> ignore
        @bridge.call(v_input, "addEventListener", [
          @bridge.value("blur"),
          v_update_form_state,
        ])
        |> ignore
        @bridge.call(v_controls, "set", [
          @bridge.get(v_descriptor, "key"),
          v_input,
        ])
        |> ignore
        let v_row : @bridge.V = @bridge.invoke(v_append.val, [
          @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("system-setting-row"),
          ]),
          @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [
              @bridge.value("div"),
              @bridge.value("system-setting-copy"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("label"),
              @bridge.value("system-setting-label"),
              @bridge.get(v_descriptor, "label"),
            ]),
            @bridge.invoke(v_append.val, [
              @bridge.invoke(v_node.val, [
                @bridge.value("details"),
                @bridge.value("system-setting-help"),
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("summary"),
                @bridge.value(""),
                @bridge.value("Details"),
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("p"),
                @bridge.value("system-setting-description"),
                @bridge.get(v_descriptor, "description"),
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("code"),
                @bridge.value(""),
                @bridge.get(v_descriptor, "key"),
              ]),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value("account-management-badge"),
              @bridge.invoke(v_setting_mode_label.val, [
                @bridge.get(v_descriptor, "apply_mode"),
              ]),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value("system-setting-error"),
              @bridge.value(""),
            ]),
          ]),
          @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [
              @bridge.value("div"),
              @bridge.value("system-setting-control"),
            ]),
            v_input,
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value("system-setting-unit"),
              @bridge.get(v_descriptor, "unit"),
            ]),
          ]),
        ])
        @bridge.put(
          @bridge.call(v_row, "querySelector", [
            @bridge.value(".system-setting-description"),
          ]),
          "id",
          @bridge.value(
            "setting-help-" +
            @bridge.text(@bridge.get(v_descriptor, "key")) +
            "",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.call(v_row, "querySelector", [
            @bridge.value(".system-setting-label"),
          ]),
          "htmlFor",
          @bridge.get(v_input, "id"),
        )
        |> ignore
        let v_error : @bridge.V = @bridge.call(v_row, "querySelector", [
          @bridge.value(".system-setting-error"),
        ])
        @bridge.put(
          v_error,
          "id",
          @bridge.value(
            "setting-error-" +
            @bridge.text(@bridge.get(v_descriptor, "key")) +
            "",
          ),
        )
        |> ignore
        @bridge.call(v_error, "setAttribute", [
          @bridge.value("aria-live"),
          @bridge.value("polite"),
        ])
        |> ignore
        @bridge.call(v_list, "append", [v_row]) |> ignore
      }
      @bridge.call(v_details, "append", [v_summary, v_list]) |> ignore
      @bridge.call(v_form, "append", [v_details]) |> ignore
      ({
        v_group_index = @bridge.add(v_group_index, @bridge.value(1))
        v_group_index
      })
      |> ignore
    }
    let v_save_bar : @bridge.V = @bridge.invoke(v_append.val, [
      @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("system-settings-savebar"),
      ]),
      @bridge.invoke(v_append.val, [
        @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.value("system-settings-save-state"),
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("strong"),
          @bridge.value(""),
          if @bridge.truth(v_read_only) {
            @bridge.value("Preview mode")
          } else {
            @bridge.value("Ready to configure")
          },
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("span"),
          @bridge.value(""),
          if @bridge.truth(v_read_only) {
            @bridge.value("Sign in as a platform administrator to save.")
          } else {
            @bridge.value("No unsaved changes")
          },
        ]),
      ]),
    ])
    @bridge.put(
      @bridge.get(
        @bridge.call(v_save_bar, "querySelector", [
          @bridge.value(".system-settings-save-state span"),
        ]),
        "dataset",
      ),
      "settingsDirty",
      @bridge.value(""),
    )
    |> ignore
    let v_discard : @bridge.V = @bridge.invoke(v_button.val, [
      @bridge.value("Discard changes"),
      @bridge.value(() => {
        for item_18713 in @bridge.entries(v_controls) {
          let group_18724 : @bridge.V = item_18713
          let v_key : @bridge.V = @bridge.get(group_18724, "0")
          let v_control : @bridge.V = @bridge.get(group_18724, "1")
          @bridge.put(
            v_control,
            "value",
            @bridge.invoke(@bridge.global("String"), [
              @bridge.get(v_original_values, @bridge.text(v_key)),
            ]),
          )
          |> ignore
        }
        @bridge.invoke(v_update_form_state, []) |> ignore
        @bridge.invoke(v_set_status.val, [
          @bridge.value("Unsaved settings were discarded."),
        ])
        |> ignore
        @bridge.missing
      }),
      @bridge.value(true),
    ])
    @bridge.put(v_discard, "disabled", v_read_only) |> ignore
    v_save.val = @bridge.invoke(v_node.val, [
      @bridge.value("button"),
      @bridge.value("account-management-button"),
      @bridge.value("Save settings"),
    ])
    @bridge.put(v_save.val, "type", @bridge.value("submit")) |> ignore
    @bridge.put(
      @bridge.get(v_save.val, "dataset"),
      "settingsSave",
      @bridge.value(""),
    )
    |> ignore
    @bridge.put(v_save.val, "disabled", @bridge.value(true)) |> ignore
    @bridge.call(v_save_bar, "append", [v_discard, v_save.val]) |> ignore
    @bridge.call(v_form, "append", [v_save_bar]) |> ignore
    if @bridge.truth(@bridge.get(@bridge.get(v_model, "auditEvents"), "length")) {
      let v_audit : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("details"),
        @bridge.value("system-settings-audit"),
      ])
      @bridge.call(v_audit, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("summary"),
          @bridge.value(""),
          @bridge.value(
            "Recent settings changes (" +
            @bridge.text(
              @bridge.get(@bridge.get(v_model, "auditEvents"), "length"),
            ) +
            ")",
          ),
        ]),
      ])
      |> ignore
      let v_events : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.value("account-management-list"),
      ])
      for
        item_19370 in @bridge.entries(
          @bridge.call(@bridge.get(v_model, "auditEvents"), "slice", [
            @bridge.value(0),
            @bridge.value(12),
          ]),
        ) {
        let v_event : @bridge.V = item_19370
        @bridge.call(v_events, "append", [
          @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [
              @bridge.value("div"),
              @bridge.value("account-management-row"),
            ]),
            @bridge.invoke(v_append.val, [
              @bridge.invoke(v_node.val, [
                @bridge.value("div"),
                @bridge.value("account-management-row-main"),
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("strong"),
                @bridge.value(""),
                @bridge.value(
                  "Revision " +
                  @bridge.text(@bridge.get(v_event, "revision")) +
                  "",
                ),
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("span"),
                @bridge.value(""),
                @bridge.get(v_event, "actor_id"),
              ]),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value("account-management-badge"),
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(@bridge.get(v_event, "changed_keys"), "length"),
                ) +
                " changes",
              ),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_audit, "append", [v_events]) |> ignore
      @bridge.call(v_form, "append", [v_audit]) |> ignore
    }
    @bridge.call(v_form, "addEventListener", [
      @bridge.value("submit"),
      @bridge.value((v_event : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_call(v_event, "preventDefault", []) |> ignore
          let v_state : @bridge.V = @bridge.checked_invoke(
            v_update_form_state,
            [],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_state, "valid"))),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_state, "changed")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(v_form, "reportValidity", []),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          @bridge.put(v_save.val, "disabled", @bridge.value(true)) |> ignore
          @bridge.checked_invoke(v_set_status.val, [
            @bridge.value(
              "Saving " +
              @bridge.text(@bridge.get(v_state, "changed")) +
              " system setting" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_state, "changed"),
                        @bridge.value(1),
                      ),
                    ),
                  ) {
                  @bridge.value("")
                } else {
                  @bridge.value("s")
                },
              ) +
              "…",
            ),
          ])
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_result : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_request.val, [
                  @bridge.value("/miniapp/system/settings"),
                  @bridge.object([
                    ("method", @bridge.value("POST")),
                    (
                      "body",
                      @bridge.checked_call(
                        @bridge.global("JSON"),
                        "stringify",
                        [
                          @bridge.object([
                            (
                              "expected_revision",
                              @bridge.get(v_model, "revision"),
                            ),
                            ("values", @bridge.get(v_state, "values")),
                          ]),
                        ],
                      ),
                    ),
                  ]),
                ]),
              )
              @bridge.put(
                @bridge.global("globalThis"),
                "__moontownSystemSettingsJson",
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    (
                      "schema",
                      @bridge.get(
                        @bridge.get(v_result, "system_settings"),
                        "schema",
                      ),
                    ),
                    (
                      "revision",
                      @bridge.get(
                        @bridge.get(v_result, "system_settings"),
                        "revision",
                      ),
                    ),
                    (
                      "settings",
                      @bridge.get(
                        @bridge.get(v_result, "system_settings"),
                        "values",
                      ),
                    ),
                  ]),
                ]),
              )
              |> ignore
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.value(
                  "System settings saved. Reload or restart badges identify deferred changes.",
                ),
                @bridge.value("success"),
              ])
              |> ignore
              @bridge.resolve(@bridge.checked_invoke(v_refresh, [])) |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.get(v_error, "message"),
                @bridge.value("error"),
              ])
              |> ignore
              @bridge.put(v_save.val, "disabled", @bridge.value(false))
              |> ignore
            }
          }
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.call(v_root, "append", [v_form]) |> ignore
    @bridge.invoke(v_update_form_state, []) |> ignore
    @bridge.missing
  })
  v_render_admin.val = @bridge.value((
    v_root : @bridge.V,
    v_admin : @bridge.V,
    v_surface : @bridge.V,
    v_refresh : @bridge.V,
  ) => {
    @bridge.call(v_root, "append", [
      @bridge.invoke(v_append.val, [
        @bridge.invoke(v_node.val, [
          @bridge.value("section"),
          @bridge.value("account-management-summary"),
        ]),
        @bridge.invoke(v_metric.val, [
          @bridge.value("Accounts"),
          @bridge.get(@bridge.get(v_admin, "users"), "length"),
        ]),
        @bridge.invoke(v_metric.val, [
          @bridge.value("Organizations"),
          @bridge.get(@bridge.get(v_admin, "tenant_ids"), "length"),
        ]),
        @bridge.invoke(v_metric.val, [
          @bridge.value("Active sessions"),
          @bridge.get(v_admin, "active_sessions"),
        ]),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.equal(v_surface, @bridge.value("users"))),
          () => {
            @bridge.value(@bridge.equal(v_surface, @bridge.value("overview")))
          },
        ),
      ) {
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_account_create_form.val, [v_refresh]),
      ])
      |> ignore
      let v_list : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("section"),
        @bridge.value("account-management-list"),
      ])
      @bridge.call(v_list, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("h2"),
          @bridge.value(""),
          @bridge.value("Platform accounts"),
        ]),
      ])
      |> ignore
      for item_21388 in @bridge.entries(@bridge.get(v_admin, "users")) {
        let v_user : @bridge.V = item_21388
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_user_row.val, [v_user, v_refresh]),
        ])
        |> ignore
      }
      @bridge.call(v_root, "append", [v_list]) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_surface, @bridge.value("tenants"))),
      ) {
      let v_list : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("section"),
        @bridge.value("account-management-list"),
      ])
      @bridge.call(v_list, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("h2"),
          @bridge.value(""),
          @bridge.value("Organizations"),
        ]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_admin, "tenant_ids"), "length"),
            ),
          ),
        ) {
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("account-management-empty"),
            @bridge.value("No enterprise tenants."),
          ]),
        ])
        |> ignore
      }
      for item_21754 in @bridge.entries(@bridge.get(v_admin, "tenant_ids")) {
        let v_tenant_id : @bridge.V = item_21754
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [
              @bridge.value("div"),
              @bridge.value("account-management-row"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("strong"),
              @bridge.value(""),
              v_tenant_id,
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value("account-management-badge"),
              @bridge.value("Enterprise"),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_root, "append", [v_list]) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_surface, @bridge.value("audit"))),
      ) {
      let v_list : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("section"),
        @bridge.value("account-management-list"),
      ])
      @bridge.call(v_list, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("h2"),
          @bridge.value(""),
          @bridge.value("Recent account events"),
        ]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_admin, "audit_events"), "length"),
            ),
          ),
        ) {
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("account-management-empty"),
            @bridge.value("No account events yet."),
          ]),
        ])
        |> ignore
      }
      for item_22318 in @bridge.entries(@bridge.get(v_admin, "audit_events")) {
        let v_event : @bridge.V = item_22318
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_append.val, [
            @bridge.invoke(v_node.val, [
              @bridge.value("div"),
              @bridge.value("account-management-row"),
            ]),
            @bridge.invoke(v_append.val, [
              @bridge.invoke(v_node.val, [
                @bridge.value("div"),
                @bridge.value("account-management-row-main"),
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("strong"),
                @bridge.value(""),
                @bridge.get(v_event, "action"),
              ]),
              @bridge.invoke(v_node.val, [
                @bridge.value("span"),
                @bridge.value(""),
                @bridge.value(
                  "" +
                  @bridge.text(@bridge.get(v_event, "actor_id")) +
                  " → " +
                  @bridge.text(@bridge.get(v_event, "target_id")) +
                  "",
                ),
              ]),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value("account-management-badge"),
              @bridge.get(v_event, "detail"),
            ]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_root, "append", [v_list]) |> ignore
    } else if @bridge.truth(
        @bridge.value(@bridge.equal(v_surface, @bridge.value("analytics"))),
      ) {
      @bridge.call(v_root, "append", [
        @bridge.invoke(v_result_panel.val, [
          @bridge.value("Authoritative platform totals"),
          @bridge.value(
            "These counts come from durable account records. Product engagement analytics remain separate from account administration.",
          ),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_requested_surface.val = @bridge.value((v_context : @bridge.V) => {
    let v_params : @bridge.V = @bridge.construct(
      @bridge.global("URLSearchParams"),
      [
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "location"),
            "search",
          ),
          () => @bridge.value(""),
        ),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_context, "account_kind"),
            @bridge.value("admin"),
          ),
        ),
      ) {
      return @bridge.alternative(
        @bridge.call(v_params, "get", [@bridge.value("admin")]),
        () => @bridge.value("overview"),
      )
    }
    return @bridge.alternative(
      @bridge.call(v_params, "get", [@bridge.value("panel")]),
      () => @bridge.value(""),
    )
  })
  v_hydrate_management.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_root : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "getElementById",
        [@bridge.value("account-management-root")],
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_root))) {
        return @bridge.missing
      }
      let v_context : @bridge.V = @bridge.checked_invoke(
        v_account_context.val,
        [],
      )
      let v_surface : @bridge.V = @bridge.checked_invoke(
        v_requested_surface.val,
        [v_context],
      )
      let v_demo : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.checked_call(
            @bridge.checked_construct(@bridge.global("URLSearchParams"), [
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                  "search",
                ),
                () => @bridge.value(""),
              ),
            ]),
            "get",
            [@bridge.value("demo")],
          ),
          @bridge.value("1"),
        ),
      )
      if @bridge.truth(v_demo) {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_context, "account_kind"),
                  @bridge.value("admin"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(v_surface, @bridge.value("settings")),
                )
              },
            ),
          ) {
          @bridge.checked_invoke(v_set_status.val, [
            @bridge.value("Loading the read-only settings catalog…"),
          ])
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  @bridge.value("./system-settings.json"),
                  @bridge.object([("cache", @bridge.value("no-store"))]),
                ]),
              )
              let v_snapshot : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_response, "json", []),
              )
              @bridge.checked_invoke(v_render_system_settings.val, [
                v_root,
                v_snapshot,
                v_hydrate_management.val,
                @bridge.value(true),
              ])
              |> ignore
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.value(
                  "Preview mode shows effective defaults but cannot save changes.",
                ),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              @bridge.checked_call(v_root, "append", [
                @bridge.checked_invoke(v_result_panel.val, [
                  @bridge.value("Settings preview unavailable"),
                  @bridge.get(v_error, "message"),
                ]),
              ])
              |> ignore
              @bridge.checked_invoke(v_set_status.val, [
                @bridge.get(v_error, "message"),
                @bridge.value("error"),
              ])
              |> ignore
            }
          }
          return @bridge.missing
        }
        @bridge.checked_call(v_root, "append", [
          @bridge.checked_invoke(v_result_panel.val, [
            @bridge.value("Preview only"),
            @bridge.value(
              "Demo projections never enable management actions. Start the account API and sign in with a real session to use this surface.",
            ),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(v_set_status.val, [
          @bridge.value("Management is disabled in preview mode."),
          @bridge.value("error"),
        ])
        |> ignore
        return @bridge.missing
      }
      @bridge.checked_call(
        @bridge.checked_call(v_root, "querySelectorAll", [
          @bridge.value(":scope > :not(#account-management-status)"),
        ]),
        "forEach",
        [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.call(v_item, "remove", [])
          }),
        ],
      )
      |> ignore
      @bridge.checked_invoke(v_set_status.val, [
        @bridge.value("Loading authoritative account data…"),
      ])
      |> ignore
      match
        @bridge.attempt_async(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_context, "account_kind"),
                    @bridge.value("visitor"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_context, "account_kind"),
                      @bridge.value("paid-user"),
                    ),
                  )
                },
              ),
            ) {
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_request.val, [
                @bridge.value("/miniapp/account/billing"),
              ]),
            )
            @bridge.checked_invoke(v_render_billing.val, [
              v_root,
              @bridge.get(v_result, "billing"),
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_context, "account_kind"),
                  @bridge.value("enterprise"),
                ),
              ),
            ) {
            let v_refresh : @bridge.V = v_hydrate_management.val
            let v_result : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_request.val, [
                @bridge.value("/miniapp/account/enterprise"),
              ]),
            )
            @bridge.checked_invoke(v_render_enterprise.val, [
              v_root,
              @bridge.get(v_result, "enterprise"),
              v_surface,
              v_refresh,
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_context, "account_kind"),
                  @bridge.value("admin"),
                ),
              ),
            ) {
            let v_refresh : @bridge.V = v_hydrate_management.val
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_surface, @bridge.value("settings")),
                ),
              ) {
              let v_result : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_request.val, [
                  @bridge.value("/miniapp/system/settings"),
                ]),
              )
              @bridge.checked_invoke(v_render_system_settings.val, [
                v_root,
                @bridge.get(v_result, "system_settings"),
                v_refresh,
              ])
              |> ignore
            } else {
              let v_result : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_request.val, [
                  @bridge.value("/miniapp/account/admin"),
                ]),
              )
              @bridge.checked_invoke(v_render_admin.val, [
                v_root,
                @bridge.get(v_result, "admin"),
                v_surface,
                v_refresh,
              ])
              |> ignore
            }
          } else {
            return Some(
              @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "The server returned an unsupported account kind.",
                  ),
                ]),
              ),
            )
          }
          @bridge.checked_invoke(v_set_status.val, [
            @bridge.value("Account data is current."),
            @bridge.value("success"),
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.checked_call(v_root, "append", [
            @bridge.checked_invoke(v_append.val, [
              @bridge.checked_invoke(v_result_panel.val, [
                @bridge.value("Unable to load account management"),
                @bridge.get(v_error, "message"),
              ]),
              @bridge.checked_invoke(v_button.val, [
                @bridge.value("Try again"),
                v_hydrate_management.val,
              ]),
            ]),
          ])
          |> ignore
          @bridge.checked_invoke(v_set_status.val, [
            @bridge.get(v_error, "message"),
            @bridge.value("error"),
          ])
          |> ignore
        }
      }
      @bridge.missing
    })
  })
  v_install_tenant_controls.val = @bridge.value(() => {
    let v_host : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("account-tenant-switcher")],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(v_host))) {
      return @bridge.missing
    }
    let v_context : @bridge.V = @bridge.invoke(v_account_context.val, [])
    let v_choices : @bridge.V = @bridge.alternative(
      @bridge.get(v_context, "tenant_choices"),
      () => @bridge.list([]),
    )
    if @bridge.truth(@bridge.get(v_choices, "length")) {
      let v_label : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("label"),
        @bridge.value("account-tenant-label"),
      ])
      let v_select : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("select")],
      )
      @bridge.put(v_select, "className", @bridge.value("account-tenant-select"))
      |> ignore
      @bridge.call(v_select, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("Active account workspace"),
      ])
      |> ignore
      let v_personal : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("option")],
      )
      @bridge.put(v_personal, "value", @bridge.value("")) |> ignore
      @bridge.put(
        v_personal,
        "textContent",
        @bridge.value("Personal workspace"),
      )
      |> ignore
      @bridge.call(v_select, "append", [v_personal]) |> ignore
      for item_26427 in @bridge.entries(v_choices) {
        let v_tenant : @bridge.V = item_26427
        let v_option : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("option")],
        )
        @bridge.put(v_option, "value", @bridge.get(v_tenant, "tenant_id"))
        |> ignore
        @bridge.put(
          v_option,
          "textContent",
          @bridge.get(v_tenant, "tenant_name"),
        )
        |> ignore
        @bridge.put(
          v_option,
          "selected",
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_tenant, "tenant_id"),
              @bridge.get(v_context, "active_tenant_id"),
            ),
          ),
        )
        |> ignore
        @bridge.call(v_select, "append", [v_option]) |> ignore
      }
      @bridge.call(v_select, "addEventListener", [
        @bridge.value("change"),
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.put(v_select, "disabled", @bridge.value(true)) |> ignore
            match
              @bridge.attempt_async(() => {
                @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.value("/miniapp/account/tenant"),
                    @bridge.object([
                      ("method", @bridge.value("POST")),
                      (
                        "body",
                        @bridge.checked_call(
                          @bridge.global("JSON"),
                          "stringify",
                          [
                            @bridge.object([
                              (
                                "tenant_id",
                                @bridge.alternative(
                                  @bridge.get(v_select, "value"),
                                  () => @bridge.null_value,
                                ),
                              ),
                            ]),
                          ],
                        ),
                      ),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                  "assign",
                  [@bridge.value("./index.html")],
                )
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.put(v_select, "disabled", @bridge.value(false))
                |> ignore
                @bridge.checked_method_if(
                  @bridge.global("globalThis"),
                  "alert",
                  [@bridge.get(v_error, "message")],
                )
                |> ignore
              }
            }
            @bridge.missing
          })
        }),
      ])
      |> ignore
      @bridge.call(v_label, "append", [v_select]) |> ignore
      @bridge.call(v_host, "append", [v_label]) |> ignore
    }
    if @bridge.truth(@bridge.invoke(v_account_token.val, [])) {
      let v_logout : Ref[@bridge.V] = Ref(@bridge.missing)
      v_logout.val = @bridge.invoke(v_button.val, [
        @bridge.value("Sign out"),
        @bridge.value(() => {
          @bridge.promise(() => {
            @bridge.put(v_logout.val, "disabled", @bridge.value(true)) |> ignore
            {
              let outcome = @bridge.attempt_async(() => {
                @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.value("/miniapp/auth/logout"),
                    @bridge.object([
                      ("method", @bridge.value("POST")),
                      ("body", @bridge.value("{}")),
                    ]),
                  ]),
                )
                |> ignore
                None
              })
              match
                @bridge.attempt(() => {
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "removeItem",
                    [v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y.val],
                  )
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) => ()
              }
              @bridge.checked_call(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "assign",
                [@bridge.value("./index.html")],
              )
              |> ignore
              match outcome {
                Ok(_) => ()
                Err(cause) => @bridge.throw_error(cause) |> ignore
              }
            }
            @bridge.missing
          })
        }),
        @bridge.value(true),
      ])
      @bridge.call(@bridge.get(v_logout.val, "classList"), "add", [
        @bridge.value("account-logout-button"),
      ])
      |> ignore
      @bridge.call(v_host, "append", [v_logout.val]) |> ignore
    }
    @bridge.missing
  })
  v_install_account_management.val = @bridge.value(() => {
    @bridge.invoke(v_install_tenant_controls.val, []) |> ignore
    ({
      @bridge.invoke(v_hydrate_management.val, []) |> ignore
      @bridge.missing
    })
    |> ignore
    @bridge.missing
  })
  v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y.val = @bridge.value(
    "moontown.account-session.v1",
  )
  @bridge.object([
    ("systemSettingsShape", v_system_settings_shape.val),
    (
      "validateSystemSettingRelationships",
      v_validate_system_setting_relationships.val,
    ),
    ("installAccountManagement", v_install_account_management.val),
  ])
}
