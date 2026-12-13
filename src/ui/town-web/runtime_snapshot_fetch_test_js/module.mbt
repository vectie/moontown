///|
/// src/ui/rabbita-town/runtime_snapshot_fetch.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_snapshot_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear_snapshot : Ref[@bridge.V] = Ref(@bridge.missing)
  v_snapshot_fixture.val = @bridge.value((v_suffix : @bridge.V) => {
    return @bridge.object([
      (
        "jsonGlobal",
        @bridge.value("__moontownSnapshotValue_" + @bridge.text(v_suffix) + ""),
      ),
      (
        "versionGlobal",
        @bridge.value(
          "__moontownSnapshotVersion_" + @bridge.text(v_suffix) + "",
        ),
      ),
      ("fallback", @bridge.value("unavailable")),
    ])
  })
  v_clear_snapshot.val = @bridge.value((v_snapshot : @bridge.V) => {
    @bridge.remove(
      @bridge.global("globalThis"),
      @bridge.text(@bridge.get(v_snapshot, "jsonGlobal")),
    )
    |> ignore
    @bridge.remove(
      @bridge.global("globalThis"),
      @bridge.text(@bridge.get(v_snapshot, "versionGlobal")),
    )
    |> ignore
    @bridge.missing
  })
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("snapshot version changes only when fetched content changes"),
    @bridge.value(() => {
      let v_snapshot : @bridge.V = @bridge.invoke(v_snapshot_fixture.val, [
        @bridge.value("content"),
      ])
      @bridge.invoke(v_clear_snapshot.val, [v_snapshot]) |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setSnapshotValue"), [
          v_snapshot,
          @bridge.value("alpha"),
          @bridge.object([("bumpVersion", @bridge.value(true))]),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.global("globalThis"),
          @bridge.text(@bridge.get(v_snapshot, "versionGlobal")),
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setSnapshotValue"), [
          v_snapshot,
          @bridge.value("alpha"),
          @bridge.object([("bumpVersion", @bridge.value(true))]),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.global("globalThis"),
          @bridge.text(@bridge.get(v_snapshot, "versionGlobal")),
        ),
        @bridge.value(1),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setSnapshotValue"), [
          v_snapshot,
          @bridge.value("beta"),
          @bridge.object([("bumpVersion", @bridge.value(true))]),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.global("globalThis"),
          @bridge.text(@bridge.get(v_snapshot, "versionGlobal")),
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.invoke(v_clear_snapshot.val, [v_snapshot]) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("fallback transition bumps once and then remains stable"),
    @bridge.value(() => {
      let v_snapshot : @bridge.V = @bridge.invoke(v_snapshot_fixture.val, [
        @bridge.value("fallback"),
      ])
      @bridge.invoke(v_clear_snapshot.val, [v_snapshot]) |> ignore
      @bridge.invoke(@bridge.get(bindings, "setSnapshotValue"), [
        v_snapshot,
        @bridge.value("live"),
        @bridge.object([("bumpVersion", @bridge.value(true))]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setSnapshotFallback"), [
          v_snapshot,
          @bridge.object([("bumpVersion", @bridge.value(true))]),
        ]),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.global("globalThis"),
          @bridge.text(@bridge.get(v_snapshot, "versionGlobal")),
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.invoke(@bridge.get(bindings, "setSnapshotFallback"), [
          v_snapshot,
          @bridge.object([("bumpVersion", @bridge.value(true))]),
        ]),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.global("globalThis"),
          @bridge.text(@bridge.get(v_snapshot, "versionGlobal")),
        ),
        @bridge.value(2),
      ])
      |> ignore
      @bridge.invoke(v_clear_snapshot.val, [v_snapshot]) |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "static reference data revalidates; operational snapshots never cache",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_calls : @bridge.V = @bridge.list([])
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
            @bridge.promise(() => {
              @bridge.checked_call(v_calls, "push", [
                @bridge.object([("url", v_url), ("options", v_options)]),
              ])
              |> ignore
              return @bridge.checked_construct(@bridge.global("Response"), [
                @bridge.value("{\"ok\":true}"),
              ])
            })
          }),
        ])
        |> ignore
        let v_asset : @bridge.V = {
          let object_1858 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1858,
            @bridge.checked_invoke(v_snapshot_fixture.val, [
              @bridge.value("static"),
            ]),
          ])
          |> ignore
          @bridge.put(
            object_1858,
            "url",
            @bridge.value("./tilemap/reference.json"),
          )
          |> ignore
          object_1858
        }
        let v_live : @bridge.V = {
          let object_1936 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1936,
            @bridge.checked_invoke(v_snapshot_fixture.val, [
              @bridge.value("live"),
            ]),
          ])
          |> ignore
          @bridge.put(
            object_1936,
            "url",
            @bridge.value("./secret-compute-room.json"),
          )
          |> ignore
          object_1936
        }
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "loadJsonGlobal"), [
                v_asset,
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "refreshTextSnapshot"),
                [v_live],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                "url",
              ),
              @bridge.get(v_asset, "url"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(0))),
                  "options",
                ),
                "cache",
              ),
              @bridge.value("default"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
              @bridge.get(
                @bridge.get(v_calls, @bridge.text(@bridge.value(1))),
                "url",
              ),
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("secret-compute-room\\.json\\?ts="),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_calls, @bridge.text(@bridge.value(1))),
                  "options",
                ),
                "cache",
              ),
              @bridge.value("no-store"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_asset, "jsonGlobal")),
              ),
              @bridge.object([("ok", @bridge.value(true))]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_live, "versionGlobal")),
              ),
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.checked_invoke(v_clear_snapshot.val, [v_asset]) |> ignore
          @bridge.checked_invoke(v_clear_snapshot.val, [v_live]) |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "snapshot deadline remains active while a response body stalls",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_snapshot : @bridge.V = {
          let object_2562 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_2562,
            @bridge.checked_invoke(v_snapshot_fixture.val, [
              @bridge.value("body-timeout"),
            ]),
          ])
          |> ignore
          @bridge.put(object_2562, "url", @bridge.value("./live.json"))
          |> ignore
          object_2562
        }
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value((_v__url : @bridge.V, arg_1 : @bridge.V) => {
            @bridge.promise(() => {
              let group_2668 : @bridge.V = arg_1
              let v_signal : @bridge.V = @bridge.get(group_2668, "signal")
              @bridge.object([
                ("ok", @bridge.value(true)),
                (
                  "text",
                  @bridge.value(() => {
                    @bridge.construct(@bridge.global("Promise"), [
                      @bridge.value((
                        _v__resolve : @bridge.V,
                        v_reject : @bridge.V,
                      ) => {
                        @bridge.call(v_signal, "addEventListener", [
                          @bridge.value("abort"),
                          @bridge.value(() => {
                            @bridge.invoke(v_reject, [
                              @bridge.get(v_signal, "reason"),
                            ])
                          }),
                          @bridge.object([("once", @bridge.value(true))]),
                        ])
                      }),
                    ])
                  }),
                ),
              ])
            })
          }),
        ])
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "refreshTextSnapshot"),
                [v_snapshot],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_snapshot, "jsonGlobal")),
              ),
              @bridge.get(v_snapshot, "fallback"),
            ])
            |> ignore
            None
          })
          @bridge.checked_invoke(v_clear_snapshot.val, [v_snapshot]) |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "compute organization is a server-validated selector and stale identity is cleared",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_snapshot : @bridge.V = {
          let object_3105 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3105,
            @bridge.checked_invoke(v_snapshot_fixture.val, [
              @bridge.value("scope"),
            ]),
          ])
          |> ignore
          @bridge.put(
            object_3105,
            "url",
            @bridge.value("./secret-compute-room.json"),
          )
          |> ignore
          object_3105
        }
        let mut v_reloads : @bridge.V = @bridge.value(0)
        let v_prior_location : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "location",
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "location",
          @bridge.object([
            ("search", @bridge.value("?compute-organization=org-b")),
            (
              "reload",
              @bridge.value(() => {
                ({
                  let prior = v_reloads
                  ({
                    v_reloads = @bridge.add(v_reloads, @bridge.value(1))
                    v_reloads
                  })
                  |> ignore
                  prior
                })
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownUnifiedAccountActive",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownAccountContextJson",
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("user_id", @bridge.value("a")),
              ("account_kind", @bridge.value("member")),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value((_v__url : @bridge.V, v_options : @bridge.V) => {
            @bridge.promise(() => {
              @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.get(v_options, "credentials"),
                @bridge.value("same-origin"),
              ])
              |> ignore
              @bridge.checked_call(
                @bridge.get(bindings, "assert"),
                "deepEqual",
                [
                  @bridge.get(v_options, "headers"),
                  @bridge.object([
                    ("X-LunaNexa-Organization", @bridge.value("org-b")),
                  ]),
                ],
              )
              |> ignore
              return @bridge.checked_call(@bridge.global("Response"), "json", [
                @bridge.object([
                  (
                    "scope",
                    @bridge.object([
                      ("state", @bridge.value("bound")),
                      (
                        "account",
                        @bridge.object([("user_id", @bridge.value("b"))]),
                      ),
                    ]),
                  ),
                ]),
              ])
            })
          }),
        ])
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "setSnapshotValue"), [
              v_snapshot,
              @bridge.value("old-user-data"),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "refreshTextSnapshot"),
                [v_snapshot],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_snapshot, "jsonGlobal")),
              ),
              @bridge.get(v_snapshot, "fallback"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_reloads,
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.put(
            @bridge.global("globalThis"),
            "location",
            v_prior_location,
          )
          |> ignore
          @bridge.remove(
            @bridge.global("globalThis"),
            "__moontownUnifiedAccountActive",
          )
          |> ignore
          @bridge.remove(
            @bridge.global("globalThis"),
            "__moontownAccountContextJson",
          )
          |> ignore
          @bridge.checked_invoke(v_clear_snapshot.val, [v_snapshot]) |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "revoked hosted gateway clears the previous account before reloading",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let v_snapshot : @bridge.V = {
          let object_4227 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_4227,
            @bridge.checked_invoke(v_snapshot_fixture.val, [
              @bridge.value("revoked"),
            ]),
          ])
          |> ignore
          @bridge.put(
            object_4227,
            "url",
            @bridge.value("./secret-compute-room.json"),
          )
          |> ignore
          object_4227
        }
        let v_previous_location : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "location",
        )
        let mut v_reloads : @bridge.V = @bridge.value(0)
        @bridge.put(
          @bridge.global("globalThis"),
          "location",
          @bridge.object([
            (
              "reload",
              @bridge.value(() => {
                ({
                  let prior = v_reloads
                  ({
                    v_reloads = @bridge.add(v_reloads, @bridge.value(1))
                    v_reloads
                  })
                  |> ignore
                  prior
                })
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownUnifiedAccountActive",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownAccountContextJson",
          @bridge.value("{\"user_id\":\"a\"}"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSessionToken",
          @bridge.value("legacy-token"),
        )
        |> ignore
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value(() => {
            @bridge.promise(() => {
              @bridge.checked_construct(@bridge.global("Response"), [
                @bridge.value("Reopen from portal"),
                @bridge.object([("status", @bridge.value(401))]),
              ])
            })
          }),
        ])
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.checked_invoke(@bridge.get(bindings, "setSnapshotValue"), [
              v_snapshot,
              @bridge.value("private old resources"),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "refreshTextSnapshot"),
                [v_snapshot],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_snapshot, "jsonGlobal")),
              ),
              @bridge.get(v_snapshot, "fallback"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownAccountContextJson",
              ),
              @bridge.value("{}"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownSessionToken",
              ),
              @bridge.value(""),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              v_reloads,
              @bridge.value(1),
            ])
            |> ignore
            None
          })
          @bridge.put(
            @bridge.global("globalThis"),
            "location",
            v_previous_location,
          )
          |> ignore
          @bridge.remove(
            @bridge.global("globalThis"),
            "__moontownUnifiedAccountActive",
          )
          |> ignore
          @bridge.remove(
            @bridge.global("globalThis"),
            "__moontownAccountContextJson",
          )
          |> ignore
          @bridge.remove(@bridge.global("globalThis"), "__moontownSessionToken")
          |> ignore
          @bridge.checked_invoke(v_clear_snapshot.val, [v_snapshot]) |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "public town refreshes compute without polling workspace files",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_5328 : @bridge.V = @bridge.resolve(
          @bridge.invoke(
            @bridge.get(bindings, "load:./runtime_snapshot_manifest.js"),
            [],
          ),
        )
        let v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s : @bridge.V = @bridge.get(
          group_5328, "RUNTIME_TEXT_SNAPSHOTS",
        )
        let v_requested : @bridge.V = @bridge.list([])
        let v_saved_fetch : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "fetch",
        )
        let v_saved_scope : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__MOONTOWN_PUBLIC_PLATFORM",
        )
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.put(
              @bridge.global("globalThis"),
              "fetch",
              @bridge.value((v_url : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.checked_call(v_requested, "push", [
                    @bridge.get(
                      @bridge.checked_call(v_url, "split", [@bridge.value("?")]),
                      @bridge.text(@bridge.value(0)),
                    ),
                  ])
                  |> ignore
                  return @bridge.checked_construct(@bridge.global("Response"), [
                    @bridge.value("{}"),
                  ])
                })
              }),
            )
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "__MOONTOWN_PUBLIC_PLATFORM",
              @bridge.value(true),
            )
            |> ignore
            let v_private_data : @bridge.V = @bridge.checked_call(
              v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s,
              "find",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "url"),
                      @bridge.value("./town.json"),
                    ),
                  )
                }),
              ],
            )
            @bridge.put(
              @bridge.global("globalThis"),
              @bridge.text(@bridge.get(v_private_data, "jsonGlobal")),
              @bridge.value("old workspace"),
            )
            |> ignore
            {
              let mut v_i : @bridge.V = @bridge.value(0)
              let mut first_5846 = true
              while true {
                if first_5846 {
                  first_5846 = false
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
                    @bridge.value(@bridge.compare(v_i, @bridge.value(2), "<")),
                  ) {
                  break
                }
                @bridge.resolve(
                  @bridge.checked_call(@bridge.global("Promise"), "all", [
                    @bridge.checked_call(
                      v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s,
                      "map",
                      [@bridge.get(bindings, "refreshTextSnapshot")],
                    ),
                  ]),
                )
                |> ignore
              }
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_requested,
              @bridge.list([
                @bridge.value("./secret-compute-room.json"),
                @bridge.value("./secret-compute-room.json"),
              ]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_private_data, "jsonGlobal")),
              ),
              @bridge.get(v_private_data, "fallback"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_private_data, "versionGlobal")),
              ),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "__MOONTOWN_PUBLIC_PLATFORM",
              @bridge.value(false),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "refreshTextSnapshot"),
                [v_private_data],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_requested, "at", [
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ]),
              @bridge.value("./town.json"),
            ])
            |> ignore
            None
          })
          @bridge.put(@bridge.global("globalThis"), "fetch", v_saved_fetch)
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_saved_scope, @bridge.missing)),
            ) {
            @bridge.remove(
              @bridge.global("globalThis"),
              "__MOONTOWN_PUBLIC_PLATFORM",
            )
            |> ignore
          } else {
            @bridge.put(
              @bridge.global("globalThis"),
              "__MOONTOWN_PUBLIC_PLATFORM",
              v_saved_scope,
            )
            |> ignore
          }
          @bridge.checked_call(
            v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s,
            "forEach",
            [v_clear_snapshot.val],
          )
          |> ignore
          match outcome {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => return @bridge.invalid(failure)
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the public street uses the packaged geometry while private module handoff stays local",
    ),
    @bridge.value((v_t : @bridge.V) => {
      @bridge.promise(() => {
        let group_6686 : @bridge.V = @bridge.resolve(
          @bridge.invoke(
            @bridge.get(bindings, "load:./runtime_snapshot_manifest.js"),
            [],
          ),
        )
        let v_geometry : @bridge.V = @bridge.get(
          group_6686, "WENYU_TOWN_MODULES_SNAPSHOT",
        )
        let v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s : @bridge.V = @bridge.get(
          group_6686, "RUNTIME_TEXT_SNAPSHOTS",
        )
        let v_handoff : @bridge.V = @bridge.checked_call(
          v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s,
          "find",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.call(@bridge.get(v_row, "url"), "endsWith", [
                @bridge.value("/moondesk-handoff.json"),
              ])
            }),
          ],
        )
        let v_saved : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__MOONTOWN_PUBLIC_PLATFORM",
        )
        let v_body : @bridge.V = @bridge.value(
          "{\"modules\":[{\"id\":\"town-shell\"}]}",
        )
        let v_requests : @bridge.V = @bridge.list([])
        @bridge.checked_call(@bridge.get(v_t, "mock"), "method", [
          @bridge.global("globalThis"),
          @bridge.value("fetch"),
          @bridge.value((v_url : @bridge.V) => {
            @bridge.promise(() => {
              @bridge.checked_call(v_requests, "push", [v_url]) |> ignore
              return @bridge.checked_construct(@bridge.global("Response"), [
                v_body,
              ])
            })
          }),
        ])
        |> ignore
        {
          let outcome = @bridge.attempt_async(() => {
            @bridge.put(
              @bridge.global("globalThis"),
              "__MOONTOWN_PUBLIC_PLATFORM",
              @bridge.value(true),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "refreshTextSnapshot"),
                [v_geometry],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "refreshTextSnapshot"),
                [v_handoff],
              ),
            )
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
              v_requests,
              @bridge.list([@bridge.get(v_geometry, "url")]),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_geometry, "jsonGlobal")),
              ),
              v_body,
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(
                @bridge.global("globalThis"),
                @bridge.text(@bridge.get(v_handoff, "jsonGlobal")),
              ),
              @bridge.get(v_handoff, "fallback"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s,
                    "includes",
                    [v_geometry],
                  ),
                ),
              ),
            ])
            |> ignore
            None
          })
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_saved, @bridge.missing)),
            ) {
            @bridge.remove(
              @bridge.global("globalThis"),
              "__MOONTOWN_PUBLIC_PLATFORM",
            )
            |> ignore
          } else {
            @bridge.put(
              @bridge.global("globalThis"),
              "__MOONTOWN_PUBLIC_PLATFORM",
              v_saved,
            )
            |> ignore
          }
          @bridge.checked_invoke(v_clear_snapshot.val, [v_geometry]) |> ignore
          @bridge.checked_invoke(v_clear_snapshot.val, [v_handoff]) |> ignore
          match outcome {
            Ok(_) => ()
            Err(cause) => @bridge.throw_error(cause) |> ignore
          }
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
