///|
/// src/ui/rabbita-town/bootstrap.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_app : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_account_demo_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_account_projection_for_moon : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stored_account_session : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_store_account_session : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fetch_account_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_create_visitor_account : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_account_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_browser_require_shim : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_boot_failure : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare_runtime_bridge : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_moontown : Ref[@bridge.V] = Ref(@bridge.missing)
  v_account_demo_fixture.val = @bridge.value(() => {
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
    let v_host : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("globalThis"), "location"),
        "hostname",
      ),
      () => @bridge.value(""),
    )
    let v_local_preview : @bridge.V = @bridge.alternative(
      @bridge.alternative(
        @bridge.value(@bridge.equal(v_host, @bridge.value("127.0.0.1"))),
        () => @bridge.value(@bridge.equal(v_host, @bridge.value("localhost"))),
      ),
      () => @bridge.value(@bridge.equal(v_host, @bridge.value("::1"))),
    )
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_local_preview)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.call(v_params, "get", [@bridge.value("demo")]),
              @bridge.value("1"),
            ),
          )
        }),
      ) {
      return @bridge.null_value
    }
    return @bridge.alternative(
      @bridge.get(
        @bridge.get(bindings, "ACCOUNT_DEMO_FIXTURES"),
        @bridge.text(
          @bridge.alternative(
            @bridge.call(v_params, "get", [@bridge.value("account")]),
            () => @bridge.value("visitor"),
          ),
        ),
      ),
      () => @bridge.null_value,
    )
  })
  v_account_projection_for_moon.val = @bridge.value((v_account : @bridge.V) => {
    let v_projection : @bridge.V = {
      let object_1461 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_1461, v_account])
      |> ignore
      object_1461
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.loose_equal(
            @bridge.get(v_projection, "active_tenant_id"),
            @bridge.null_value,
          ),
        ),
      ) {
      @bridge.remove(v_projection, "active_tenant_id") |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.loose_equal(
            @bridge.get(v_projection, "active_tenant_name"),
            @bridge.null_value,
          ),
        ),
      ) {
      @bridge.remove(v_projection, "active_tenant_name") |> ignore
    }
    return v_projection
  })
  v_stored_account_session.val = @bridge.value(() => {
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
  v_store_account_session.val = @bridge.value((v_token : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_token))) {
      return @bridge.missing
    }
    match
      @bridge.attempt(() => {
        @bridge.method_if(
          @bridge.get(@bridge.global("globalThis"), "localStorage"),
          "setItem",
          [v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y.val, v_token],
        )
        |> ignore
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    @bridge.missing
  })
  v_fetch_account_context.val = @bridge.value((v_token : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_token))) {
        return @bridge.null_value
      }
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.value("/miniapp/me"),
          @bridge.object([
            ("cache", @bridge.value("no-store")),
            (
              "signal",
              @bridge.checked_call(@bridge.global("AbortSignal"), "timeout", [
                @bridge.value(4000),
              ]),
            ),
            ("headers", @bridge.object([("x-miniapp-session", v_token)])),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.null_value
      }
      return @bridge.alternative(
        @bridge.get(
          @bridge.resolve(@bridge.checked_call(v_response, "json", [])),
          "account",
        ),
        () => @bridge.null_value,
      )
    })
  })
  v_create_visitor_account.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.value("/miniapp/auth/visitor"),
          @bridge.object([
            ("method", @bridge.value("POST")),
            ("cache", @bridge.value("no-store")),
            (
              "signal",
              @bridge.checked_call(@bridge.global("AbortSignal"), "timeout", [
                @bridge.value(4000),
              ]),
            ),
            (
              "headers",
              @bridge.object([
                ("content-type", @bridge.value("application/json")),
              ]),
            ),
            ("body", @bridge.value("{}")),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.null_value
      }
      let v_result : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      @bridge.checked_invoke(v_store_account_session.val, [
        @bridge.get(v_result, "session_token"),
      ])
      |> ignore
      return @bridge.alternative(@bridge.get(v_result, "account"), () => {
        @bridge.null_value
      })
    })
  })
  v_prepare_account_context.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_demo : @bridge.V = @bridge.checked_invoke(
        v_account_demo_fixture.val,
        [],
      )
      if @bridge.truth(v_demo) {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownAccountContextJson",
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.checked_invoke(v_account_projection_for_moon.val, [v_demo]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.global("document"), "documentElement"),
            "dataset",
          ),
          "accountPlan",
          @bridge.get(v_demo, "plan"),
        )
        |> ignore
        return @bridge.missing
      }
      let mut v_account : @bridge.V = @bridge.null_value
      match
        @bridge.attempt_async(() => {
          let v_unified : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(
              @bridge.get(bindings, "loadUnifiedAccount"),
              [],
            ),
          )
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownUnifiedAccountActive",
            @bridge.get(v_unified, "authoritative"),
          )
          |> ignore
          if @bridge.truth(@bridge.get(v_unified, "authoritative")) {
            ({
              v_account = @bridge.get(v_unified, "account")
              v_account
            })
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "__moontownSessionToken",
              @bridge.value(""),
            )
            |> ignore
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
              Ok(Some(result)) => return Some(result)
              Ok(None) => ()
              Err(_) => ()
            }
          } else {
            ({
              v_account = @bridge.resolve(
                @bridge.checked_invoke(v_fetch_account_context.val, [
                  @bridge.checked_invoke(v_stored_account_session.val, []),
                ]),
              )
              v_account
            })
            |> ignore
            if @bridge.truth(@bridge.value(!@bridge.truth(v_account))) {
              ({
                v_account = @bridge.resolve(
                  @bridge.checked_invoke(v_create_visitor_account.val, []),
                )
                v_account
              })
              |> ignore
            }
          }
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__MOONTOWN_PUBLIC_PLATFORM",
                  ),
                  @bridge.value(true),
                ),
              ),
            ) {
            return @bridge.invalid(v_error)
          }
        }
      }
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownAccountContextJson",
        @bridge.checked_call(@bridge.global("JSON"), "stringify", [
          @bridge.checked_invoke(v_account_projection_for_moon.val, [
            @bridge.alternative(v_account, () => {
              @bridge.get(
                @bridge.get(bindings, "ACCOUNT_DEMO_FIXTURES"),
                "visitor",
              )
            }),
          ]),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "dataset",
        ),
        "accountPlan",
        @bridge.alternative(@bridge.get(v_account, "plan"), () => {
          @bridge.get(
            @bridge.get(
              @bridge.get(bindings, "ACCOUNT_DEMO_FIXTURES"),
              "visitor",
            ),
            "plan",
          )
        }),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_install_browser_require_shim.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(
              @bridge.kind(@bridge.get(@bridge.global("globalThis"), "require")),
            ),
            @bridge.value("function"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    @bridge.put(
      @bridge.global("globalThis"),
      "require",
      @bridge.value((v_specifier : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_specifier, @bridge.value("process"))),
          ) {
          return @bridge.object([("platform", @bridge.value("browser"))])
        }
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.value(
              "Unsupported browser require: " + @bridge.text(v_specifier) + "",
            ),
          ]),
        )
      }),
    )
    |> ignore
    @bridge.missing
  })
  v_show_boot_failure.val = @bridge.value((v_detail : @bridge.V) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_app.val))) {
      return @bridge.missing
    }
    let v_message : @bridge.V = @bridge.alternative(v_detail, () => {
      @bridge.value("The browser entry failed before the town surface mounted.")
    })
    @bridge.put(
      v_app.val,
      "innerHTML",
      @bridge.value(
        "\n    <div class=\"boot-shell\">\n      <div class=\"boot-panel\">\n        <p class=\"boot-eyebrow\">MoonTown</p>\n        <h1 class=\"boot-headline\">MoonTown could not start</h1>\n        <p class=\"boot-copy\"></p>\n      </div>\n    </div>\n  ",
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.call(v_app.val, "querySelector", [@bridge.value(".boot-copy")]),
      "textContent",
      v_message,
    )
    |> ignore
    @bridge.missing
  })
  v_prepare_runtime_bridge.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(@bridge.global("Promise"), "all", [
          @bridge.list([
            @bridge.checked_invoke(v_prepare_account_context.val, []),
            @bridge.checked_call(@bridge.global("Promise"), "allSettled", [
              @bridge.list([
                @bridge.checked_invoke(
                  @bridge.get(bindings, "loadEnergyValleyOsmBlockGraph"),
                  [],
                ),
                @bridge.checked_invoke(
                  @bridge.get(bindings, "loadWenyuReferenceBuildings"),
                  [],
                ),
                @bridge.checked_invoke(
                  @bridge.get(bindings, "loadWenyuReferenceIntersections"),
                  [],
                ),
                @bridge.checked_invoke(
                  @bridge.get(bindings, "loadWenyuReferenceLabels"),
                  [],
                ),
                @bridge.checked_invoke(
                  @bridge.get(bindings, "loadWenyuReferenceRoads"),
                  [],
                ),
                @bridge.checked_invoke(
                  @bridge.get(bindings, "loadWenyuTownModules"),
                  [],
                ),
                @bridge.checked_invoke(
                  @bridge.get(bindings, "loadKnowledgeDomainCatalog"),
                  [],
                ),
              ]),
            ]),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_start_moontown.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_references : @bridge.V = @bridge.checked_invoke(
        v_prepare_runtime_bridge.val,
        [],
      )
      @bridge.resolve(
        @bridge.checked_call(@bridge.global("Promise"), "all", [
          @bridge.list([
            v_references,
            @bridge.checked_invoke(@bridge.get(bindings, "loadPublicWorld"), [
              v_references,
            ]),
          ]),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./main.js?landmarks-v3"), []),
      )
      |> ignore
      ({
        @bridge.checked_call(
          @bridge.checked_invoke(
            @bridge.get(bindings, "refreshRuntimeSnapshots"),
            [],
          ),
          "finally",
          [@bridge.get(bindings, "startRuntimeSnapshotRefresh")],
        )
        |> ignore
        @bridge.missing
      })
      |> ignore
      let group_6292 : @bridge.V = @bridge.resolve(
        @bridge.checked_call(@bridge.global("Promise"), "all", [
          @bridge.list([
            @bridge.invoke(
              @bridge.get(bindings, "load:./account_management.js"),
              [],
            ),
            @bridge.invoke(
              @bridge.get(bindings, "load:./pack_bridge_panel.js"),
              [],
            ),
          ]),
        ]),
      )
      let group_6293 : @bridge.V = @bridge.get(group_6292, "0")
      let v_install_account_management : @bridge.V = @bridge.get(
        group_6293, "installAccountManagement",
      )
      let group_6323 : @bridge.V = @bridge.get(group_6292, "1")
      let v_install_pack_bridge_panel : @bridge.V = @bridge.get(
        group_6323, "installPackBridgePanel",
      )
      @bridge.checked_invoke(v_install_account_management, []) |> ignore
      @bridge.checked_invoke(v_install_pack_bridge_panel, []) |> ignore
      @bridge.missing
    })
  })
  @bridge.put(
    @bridge.global("globalThis"),
    "__moonTownLoadPanel",
    @bridge.value(() => {
      @bridge.invoke(@bridge.get(bindings, "load:./pack_bridge_panel.js"), [])
    }),
  )
  |> ignore
  @bridge.put(
    @bridge.global("globalThis"),
    "__moonTownLoadScene",
    @bridge.value((v_base : @bridge.V) => {
      @bridge.invoke(@bridge.get(bindings, "load"), [
        @bridge.add(
          v_base,
          @bridge.value("/landmark-studio/town-space-loader.js"),
        ),
      ])
    }),
  )
  |> ignore
  v_app.val = @bridge.call(@bridge.global("document"), "getElementById", [
    @bridge.value("app"),
  ])
  if @bridge.truth(
      @bridge.and_then(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\/(?:town|moontown)\\/"),
            @bridge.value(""),
          ]),
          "test",
          [
            @bridge.alternative(
              @bridge.get(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "pathname",
              ),
              () => @bridge.value(""),
            ),
          ],
        ),
        () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__MOONTOWN_SCOPE_READY",
              ),
              @bridge.value(true),
            ),
          )
        },
      ),
    ) {
    @bridge.put(
      v_app.val,
      "textContent",
      @bridge.value("账户连接暂时不可用，请刷新重试。"),
    )
    |> ignore
    return @bridge.throw_error(
      @bridge.construct(@bridge.global("Error"), [
        @bridge.value("Hosted MoonTown account scope is unavailable"),
      ]),
    )
  }
  v__a_c_c_o_u_n_t__s_e_s_s_i_o_n__k_e_y.val = @bridge.value(
    "moontown.account-session.v1",
  )
  @bridge.invoke(v_install_browser_require_shim.val, []) |> ignore
  @bridge.call(@bridge.global("globalThis"), "addEventListener", [
    @bridge.value("error"),
    @bridge.value((v_event : @bridge.V) => {
      @bridge.invoke(v_show_boot_failure.val, [
        @bridge.alternative(
          @bridge.get(@bridge.get(v_event, "error"), "message"),
          () => @bridge.get(v_event, "message"),
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(@bridge.global("globalThis"), "addEventListener", [
    @bridge.value("unhandledrejection"),
    @bridge.value((v_event : @bridge.V) => {
      @bridge.invoke(v_show_boot_failure.val, [
        @bridge.alternative(
          @bridge.get(@bridge.get(v_event, "reason"), "message"),
          () => {
            @bridge.invoke(@bridge.global("String"), [
              @bridge.alternative(@bridge.get(v_event, "reason"), () => {
                @bridge.value("Startup promise rejected.")
              }),
            ])
          },
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  if @bridge.truth(v_app.val) {
    @bridge.put(
      v_app.val,
      "innerHTML",
      @bridge.value(
        "\n    <div class=\"boot-shell\">\n      <div class=\"boot-panel\">\n        <p class=\"boot-eyebrow\">MoonTown</p>\n        <h1 class=\"boot-headline\">Loading Rabbita Town</h1>\n        <p class=\"boot-copy\">Preparing city hall, moonbook houses, worker yard, and anomaly corner.</p>\n      </div>\n    </div>\n  ",
      ),
    )
    |> ignore
  }
  ({
    @bridge.call(@bridge.invoke(v_start_moontown.val, []), "catch", [
      @bridge.value((v_error : @bridge.V) => {
        @bridge.invoke(v_show_boot_failure.val, [
          @bridge.alternative(@bridge.get(v_error, "message"), () => {
            @bridge.invoke(@bridge.global("String"), [v_error])
          }),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.missing
  })
  |> ignore
  @bridge.object([])
}
