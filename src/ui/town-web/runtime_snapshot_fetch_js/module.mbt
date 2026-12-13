///|
/// src/ui/rabbita-town/runtime_snapshot_fetch.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_versioned_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__s_n_a_p_s_h_o_t__f_e_t_c_h__t_i_m_e_o_u_t__m_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_fetch_snapshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_snapshot_fallback : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bump_snapshot_version : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_snapshot_value : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_snapshot_value : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refresh_text_snapshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_json_global : Ref[@bridge.V] = Ref(@bridge.missing)
  v_versioned_url.val = @bridge.value((v_url : @bridge.V) => {
    return @bridge.value(
      "" +
      @bridge.text(v_url) +
      "?ts=" +
      @bridge.text(@bridge.call(@bridge.global("Date"), "now", [])) +
      "",
    )
  })
  v_fetch_snapshot.val = @bridge.value((
    v_url : @bridge.V,
    v_read_value : @bridge.V,
    v_cacheable : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_account_compute : @bridge.V = @bridge.value(
        @bridge.equal(v_url, @bridge.value("./secret-compute-room.json")),
      )
      let v_controller : @bridge.V = @bridge.checked_construct(
        @bridge.global("AbortController"),
        [],
      )
      let v_timeout : @bridge.V = @bridge.checked_invoke(
        @bridge.global("setTimeout"),
        [
          @bridge.value(() => @bridge.call(v_controller, "abort", [])),
          if @bridge.truth(v_account_compute) {
            @bridge.value(11000)
          } else {
            v__s_n_a_p_s_h_o_t__f_e_t_c_h__t_i_m_e_o_u_t__m_s.val
          },
        ],
      )
      {
        let outcome = @bridge.attempt_async(() => {
          let v_organization : @bridge.V = if @bridge.truth(v_account_compute) {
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
              [@bridge.value("compute-organization")],
            )
          } else {
            @bridge.null_value
          }
          let v_response : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.global("fetch"), [
              if @bridge.truth(v_cacheable) {
                v_url
              } else {
                @bridge.checked_invoke(v_versioned_url.val, [v_url])
              },
              @bridge.object([
                (
                  "cache",
                  if @bridge.truth(v_cacheable) {
                    @bridge.value("default")
                  } else {
                    @bridge.value("no-store")
                  },
                ),
                ("credentials", @bridge.value("same-origin")),
                (
                  "headers",
                  if @bridge.truth(v_organization) {
                    @bridge.object([("X-LunaNexa-Organization", v_organization)])
                  } else {
                    @bridge.object([])
                  },
                ),
                ("signal", @bridge.get(v_controller, "signal")),
              ]),
            ]),
          )
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
            ) {
            let v_error : @bridge.V = @bridge.checked_construct(
              @bridge.global("Error"),
              [
                @bridge.value(
                  "Snapshot HTTP " +
                  @bridge.text(@bridge.get(v_response, "status")) +
                  "",
                ),
              ],
            )
            @bridge.put(v_error, "status", @bridge.get(v_response, "status"))
            |> ignore
            return Some(@bridge.invalid(v_error))
          }
          return Some(
            @bridge.resolve(@bridge.checked_invoke(v_read_value, [v_response])),
          )
        })
        @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timeout])
        |> ignore
        match outcome {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.invalid(failure)
        }
      }
      @bridge.missing
    })
  })
  v_set_snapshot_fallback.val = @bridge.value((
    v_snapshot : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.object([])
    })
    return @bridge.invoke(v_set_snapshot_value.val, [
      v_snapshot,
      @bridge.get(v_snapshot, "fallback"),
      v_options,
    ])
  })
  v_bump_snapshot_version.val = @bridge.value((v_snapshot : @bridge.V) => {
    @bridge.put(
      @bridge.global("globalThis"),
      @bridge.text(@bridge.get(v_snapshot, "versionGlobal")),
      @bridge.add(
        @bridge.alternative(
          @bridge.get(
            @bridge.global("globalThis"),
            @bridge.text(@bridge.get(v_snapshot, "versionGlobal")),
          ),
          () => @bridge.value(0),
        ),
        @bridge.value(1),
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_set_snapshot_value.val = @bridge.value((
    v_snapshot : @bridge.V,
    v_value : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_options : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.object([])
    })
    let v_changed : @bridge.V = @bridge.value(
      !@bridge.truth(
        @bridge.call(@bridge.global("Object"), "is", [
          @bridge.get(
            @bridge.global("globalThis"),
            @bridge.text(@bridge.get(v_snapshot, "jsonGlobal")),
          ),
          v_value,
        ]),
      ),
    )
    @bridge.put(
      @bridge.global("globalThis"),
      @bridge.text(@bridge.get(v_snapshot, "jsonGlobal")),
      v_value,
    )
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(v_changed, () => {
            @bridge.get(v_options, "bumpVersion")
          }),
          () => @bridge.get(v_snapshot, "versionGlobal"),
        ),
      ) {
      @bridge.invoke(v_bump_snapshot_version.val, [v_snapshot]) |> ignore
    }
    return v_changed
  })
  v_load_snapshot_value.val = @bridge.value((
    v_snapshot : @bridge.V,
    v_read_value : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_options : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.object([])
      })
      match
        @bridge.attempt_async(() => {
          let v_value : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_fetch_snapshot.val, [
              @bridge.get(v_snapshot, "url"),
              v_read_value,
              @bridge.get(v_options, "cacheable"),
            ]),
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_snapshot, "url"),
                    @bridge.value("./secret-compute-room.json"),
                  ),
                ),
                () => {
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownUnifiedAccountActive",
                  )
                },
              ),
            ) {
            let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
            v_scope.val = @bridge.get(
              @bridge.checked_call(@bridge.global("JSON"), "parse", [v_value]),
              "scope",
            )
            let v_current : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.alternative(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownAccountContextJson",
                  ),
                  () => @bridge.value("{}"),
                ),
              ],
            )
            let v_current_id : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_current, "account_kind"),
                    @bridge.value("member"),
                  ),
                ),
              ) {
              @bridge.get(v_current, "user_id")
            } else {
              @bridge.value("")
            }
            let v_next_id : @bridge.V = @bridge.alternative(
              @bridge.get(@bridge.get(v_scope.val, "account"), "user_id"),
              () => @bridge.value(""),
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_scope.val, "state"),
                          @bridge.value("bound"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_scope.val, "state"),
                            @bridge.value("sign-in-required"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_scope.val, "state"),
                          @bridge.value("public-demo"),
                        ),
                      )
                    },
                  ),
                  () => @bridge.value(!@bridge.equal(v_current_id, v_next_id)),
                ),
              ) {
              @bridge.checked_invoke(v_set_snapshot_fallback.val, [
                v_snapshot, v_options,
              ])
              |> ignore
              @bridge.checked_method_if(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "reload",
                [],
              )
              |> ignore
              return Some(@bridge.missing)
            }
          }
          @bridge.checked_invoke(v_set_snapshot_value.val, [
            v_snapshot, v_value, v_options,
          ])
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.checked_invoke(v_set_snapshot_fallback.val, [
            v_snapshot, v_options,
          ])
          |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_snapshot, "url"),
                      @bridge.value("./secret-compute-room.json"),
                    ),
                  ),
                  () => {
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__moontownUnifiedAccountActive",
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_error, "status"),
                      @bridge.value(401),
                    ),
                  )
                },
              ),
            ) {
            @bridge.put(
              @bridge.global("globalThis"),
              "__moontownAccountContextJson",
              @bridge.value("{}"),
            )
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "__moontownSessionToken",
              @bridge.value(""),
            )
            |> ignore
            @bridge.checked_method_if(
              @bridge.get(@bridge.global("globalThis"), "location"),
              "reload",
              [],
            )
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_refresh_text_snapshot.val = @bridge.value((v_snapshot : @bridge.V) => {
    @bridge.promise(() => {
      let v_hosted : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.global("globalThis"),
            "__MOONTOWN_PUBLIC_PLATFORM",
          ),
          @bridge.value(true),
        ),
      )
      let v_geometry : @bridge.V = @bridge.and_then(v_hosted, () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_snapshot, "url"),
            @bridge.value("./tilemap/modules/wenyu-town-modules.json"),
          ),
        )
      })
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(v_hosted, () => {
              @bridge.value(!@bridge.truth(v_geometry))
            }),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_snapshot, "url"),
                  @bridge.value("./secret-compute-room.json"),
                ),
              )
            },
          ),
        ) {
        @bridge.checked_invoke(v_set_snapshot_fallback.val, [
          v_snapshot,
          @bridge.object([("bumpVersion", @bridge.value(true))]),
        ])
        |> ignore
        return @bridge.missing
      }
      @bridge.resolve(
        @bridge.checked_invoke(v_load_snapshot_value.val, [
          v_snapshot,
          @bridge.value((v_response : @bridge.V) => {
            @bridge.promise(() => {
              let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
              v_text.val = @bridge.resolve(
                @bridge.checked_call(v_response, "text", []),
              )
              return if @bridge.truth(@bridge.get(v_snapshot, "transform")) {
                @bridge.checked_call(v_snapshot, "transform", [v_text.val])
              } else {
                v_text.val
              }
            })
          }),
          @bridge.object([
            ("bumpVersion", @bridge.value(true)),
            ("cacheable", v_geometry),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_load_json_global.val = @bridge.value((v_snapshot : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(v_load_snapshot_value.val, [
          v_snapshot,
          @bridge.value((v_response : @bridge.V) => {
            @bridge.call(v_response, "json", [])
          }),
          @bridge.object([("cacheable", @bridge.value(true))]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v__s_n_a_p_s_h_o_t__f_e_t_c_h__t_i_m_e_o_u_t__m_s.val = @bridge.value(1600)
  @bridge.object([
    ("versionedUrl", v_versioned_url.val),
    ("setSnapshotFallback", v_set_snapshot_fallback.val),
    ("bumpSnapshotVersion", v_bump_snapshot_version.val),
    ("setSnapshotValue", v_set_snapshot_value.val),
    ("refreshTextSnapshot", v_refresh_text_snapshot.val),
    ("loadJsonGlobal", v_load_json_global.val),
  ])
}
