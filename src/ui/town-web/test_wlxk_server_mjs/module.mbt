///|
/// scripts/test-wlxk-server.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_http : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_spawn : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exec_file_sync : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_chromium : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_base : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_local : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_data_dir : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_process_handle : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_browser : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_identity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_account_active : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_result : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sleep : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_boot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stop : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_tab : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_api : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_socket : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_main : Ref[@bridge.V] = Ref(@bridge.missing)
  v_boot.val = @bridge.value(() => {
    @bridge.promise(() => {
      ({
        v_process_handle.val = @bridge.checked_invoke(v_spawn.val, [
          @bridge.add(
            @bridge.checked_call(@bridge.global("process"), "cwd", []),
            @bridge.value(
              "/src/wlxk_server/_build/native/release/build/main/main.exe",
            ),
          ),
          @bridge.list([]),
          @bridge.object([
            (
              "env",
              {
                let object_962 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_962,
                  @bridge.get(@bridge.global("process"), "env"),
                ])
                |> ignore
                @bridge.put(object_962, "WLXK_STATE_DIR", v_data_dir.val)
                |> ignore
                @bridge.put(
                  object_962,
                  "WLXK_BIND",
                  @bridge.value("127.0.0.1:17888"),
                )
                |> ignore
                @bridge.put(object_962, "WLXK_ORIGIN", v_base.val) |> ignore
                @bridge.put(
                  object_962,
                  "WLXK_IDENTITY_URL",
                  @bridge.value("http://127.0.0.1:17889/self"),
                )
                |> ignore
                object_962
              },
            ),
            (
              "stdio",
              @bridge.list([
                @bridge.value("ignore"),
                @bridge.value("pipe"),
                @bridge.value("pipe"),
              ]),
            ),
          ]),
        ])
        v_process_handle.val
      })
      |> ignore
      @bridge.checked_call(@bridge.get(v_process_handle.val, "stderr"), "on", [
        @bridge.value("data"),
        @bridge.value((v_d : @bridge.V) => {
          @bridge.call(
            @bridge.get(@bridge.global("process"), "stderr"),
            "write",
            [v_d],
          )
        }),
      ])
      |> ignore
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_1194 = true
        while true {
          if first_1194 {
            first_1194 = false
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
              @bridge.value(@bridge.compare(v_i, @bridge.value(80), "<")),
            ) {
            break
          }
          match
            @bridge.attempt_async(() => {
              if @bridge.truth(
                  @bridge.get(
                    @bridge.resolve(
                      @bridge.checked_invoke(@bridge.global("fetch"), [
                        @bridge.add(
                          v_base.val,
                          @bridge.value("/wlxk/api/health"),
                        ),
                      ]),
                    ),
                    "ok",
                  ),
                ) {
                return Some(@bridge.missing)
              }
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
          @bridge.resolve(
            @bridge.checked_invoke(v_sleep.val, [@bridge.value(100)]),
          )
          |> ignore
        }
      }
      return @bridge.invalid(
        @bridge.checked_construct(@bridge.global("Error"), [
          @bridge.value("server startup failed"),
        ]),
      )
    })
  })
  v_stop.val = @bridge.value(() => {
    @bridge.promise(() => {
      if @bridge.truth(v_process_handle.val) {
        let v_p : @bridge.V = v_process_handle.val
        ({
          v_process_handle.val = @bridge.null_value
          v_process_handle.val
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_p, "exitCode"), @bridge.null_value),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.checked_call(v_p, "kill", [@bridge.value("SIGTERM")]) |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.call(v_p, "once", [@bridge.value("exit"), v_r])
            }),
          ]),
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_tab.val = @bridge.value((v_cookie : @bridge.V) => {
    @bridge.promise(() => {
      let v_context : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_browser.val, "newContext", [
          @bridge.object([("ignoreHTTPSErrors", @bridge.value(true))]),
        ]),
      )
      if @bridge.truth(v_cookie) {
        @bridge.resolve(
          @bridge.checked_call(v_context, "addCookies", [
            @bridge.list([
              @bridge.object([
                ("name", @bridge.value("lunanexa_http_enterprise_oidc")),
                ("value", v_cookie),
                ("url", v_base.val),
              ]),
            ]),
          ]),
        )
        |> ignore
      }
      let v_page : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_context, "newPage", []),
      )
      @bridge.checked_call(v_page, "on", [
        @bridge.value("console"),
        @bridge.value((v_m : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.call(v_m, "type", []),
                  @bridge.value("error"),
                ),
              ),
            ) {
            @bridge.call(@bridge.global("console"), "error", [
              @bridge.value("browser:"),
              @bridge.call(v_m, "text", []),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.checked_call(v_page, "on", [
        @bridge.value("websocket"),
        @bridge.value((v_ws : @bridge.V) => {
          @bridge.call(v_ws, "on", [
            @bridge.value("socketerror"),
            @bridge.value((v_e : @bridge.V) => {
              @bridge.call(@bridge.global("console"), "error", [
                @bridge.value("websocket:"),
                v_e,
              ])
            }),
          ])
        }),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "goto", [
          @bridge.add(v_base.val, @bridge.value("/wlxk/api/health")),
        ]),
      )
      |> ignore
      return v_page
    })
  })
  v_api.val = @bridge.value((
    v_page : @bridge.V,
    v_path : @bridge.V,
    v_body : @bridge.V,
  ) => {
    @bridge.promise(() => {
      return @bridge.checked_call(v_page, "evaluate", [
        @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
        @bridge.object([("path", v_path), ("body", v_body)]),
      ])
    })
  })
  v_socket.val = @bridge.value((v_page : @bridge.V, v_id : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(v_page, "evaluate", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
          v_id,
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "waitForFunction", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_main.val = @bridge.value(() => {
    @bridge.promise(() => {
      if @bridge.truth(v_local.val) {
        ({
          v_identity.val = @bridge.checked_call(v_http.val, "createServer", [
            @bridge.value((v_req : @bridge.V, v_res : @bridge.V) => {
              let v_match : Ref[@bridge.V] = Ref(@bridge.missing)
              if @bridge.truth(
                  @bridge.method_if(
                    @bridge.get(@bridge.get(v_req, "headers"), "cookie"),
                    "includes",
                    [@bridge.value("=FAIL")],
                  ),
                ) {
                @bridge.call(v_res, "writeHead", [@bridge.value(503)]) |> ignore
                @bridge.call(v_res, "end", [@bridge.value("{}")]) |> ignore
                return @bridge.missing
              }
              v_match.val = @bridge.method_if(
                @bridge.get(@bridge.get(v_req, "headers"), "cookie"),
                "match",
                [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("lunanexa_http_enterprise_oidc=([AB])"),
                    @bridge.value(""),
                  ]),
                ],
              )
              @bridge.call(v_res, "setHeader", [
                @bridge.value("Content-Type"),
                @bridge.value("application/json"),
              ])
              |> ignore
              @bridge.call(v_res, "end", [
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  if @bridge.truth(
                      @bridge.and_then(v_match.val, () => v_account_active.val),
                    ) {
                    @bridge.object([
                      ("state", @bridge.value("bound")),
                      (
                        "account",
                        @bridge.object([
                          (
                            "user_id",
                            @bridge.add(
                              @bridge.value("fixture-"),
                              @bridge.get(
                                v_match.val,
                                @bridge.text(@bridge.value(1)),
                              ),
                            ),
                          ),
                        ]),
                      ),
                    ])
                  } else {
                    @bridge.object([
                      ("state", @bridge.value("sign-in-required")),
                      ("account", @bridge.null_value),
                    ])
                  },
                ]),
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          v_identity.val
        })
        |> ignore
        @bridge.resolve(
          @bridge.checked_construct(@bridge.global("Promise"), [
            @bridge.value((v_r : @bridge.V) => {
              @bridge.call(v_identity.val, "listen", [
                @bridge.value(17889),
                @bridge.value("127.0.0.1"),
                v_r,
              ])
            }),
          ]),
        )
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_boot.val, [])) |> ignore
      }
      ({
        v_browser.val = @bridge.resolve(
          @bridge.checked_call(v_chromium.val, "launch", [
            @bridge.object([
              ("channel", @bridge.value("chrome")),
              ("headless", @bridge.value(true)),
              (
                "args",
                @bridge.list([
                  @bridge.value("--use-angle=swiftshader"),
                  @bridge.value("--enable-unsafe-swiftshader"),
                ]),
              ),
            ]),
          ]),
        )
        v_browser.val
      })
      |> ignore
      let v_a : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_tab.val, []),
      )
      let v_b : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_tab.val, []),
      )
      let v_none : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_tab.val, []),
      )
      let v_pa : @bridge.V = @bridge.get(
        @bridge.resolve(
          @bridge.checked_invoke(v_api.val, [
            v_a,
            @bridge.value("visit"),
            @bridge.object([
              ("name", @bridge.value("ProbeA")),
              ("look", @bridge.object([("shirt", @bridge.value("#ff0000"))])),
            ]),
          ]),
        ),
        "player",
      )
      let v_pb : @bridge.V = @bridge.get(
        @bridge.resolve(
          @bridge.checked_invoke(v_api.val, [
            v_b,
            @bridge.value("visit"),
            @bridge.object([
              ("name", @bridge.value("ProbeB")),
              ("look", @bridge.object([("shirt", @bridge.value("#0000ff"))])),
            ]),
          ]),
        ),
        "player",
      )
      @bridge.checked_call(v_assert.val, "ok", [
        @bridge.and_then(
          @bridge.and_then(@bridge.get(v_pa, "id"), () => {
            @bridge.get(v_pb, "id")
          }),
          () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_pa, "id"), @bridge.get(v_pb, "id")),
            )
          },
        ),
      ])
      |> ignore
      let v_saved : @bridge.V = @bridge.object([
        ("session", @bridge.get(v_pa, "id")),
        (
          "pos",
          @bridge.object([
            ("x", @bridge.value(123)),
            ("z", @bridge.value(456)),
            ("yaw", @bridge.value(0.5)),
          ]),
        ),
        ("visited", @bridge.list([@bridge.value("test-place")])),
        ("metGuide", @bridge.value(true)),
        ("look", @bridge.object([("shirt", @bridge.value("#ff0000"))])),
      ])
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.resolve(
            @bridge.checked_invoke(v_api.val, [
              v_a,
              @bridge.value("save"),
              v_saved,
            ]),
          ),
          "code",
        ),
        @bridge.value(200),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.resolve(
            @bridge.checked_invoke(v_api.val, [
              v_b,
              @bridge.value("save"),
              v_saved,
            ]),
          ),
          "code",
        ),
        @bridge.value(409),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.resolve(
            @bridge.checked_invoke(v_api.val, [
              v_none,
              @bridge.value("save"),
              v_saved,
            ]),
          ),
          "code",
        ),
        @bridge.value(401),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_api.val, [v_b, @bridge.value("session")]),
            ),
            "player",
          ),
          "pos",
        ),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_api.val, [
                  v_a,
                  @bridge.value("session"),
                ]),
              ),
              "player",
            ),
            "pos",
          ),
          "x",
        ),
        @bridge.value(123),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.global("fetch"), [
              @bridge.add(v_base.val, @bridge.value("/wlxk/api/visit")),
              @bridge.object([
                ("method", @bridge.value("POST")),
                (
                  "headers",
                  @bridge.object([
                    ("Origin", @bridge.value("https://unrelated.example")),
                    ("Content-Type", @bridge.value("application/json")),
                  ]),
                ),
                ("body", @bridge.value("{\"name\":\"Nope\"}")),
              ]),
            ]),
          ),
          "status",
        ),
        @bridge.value(403),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_socket.val, [v_a, @bridge.get(v_pa, "id")]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_socket.val, [v_b, @bridge.get(v_pb, "id")]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_a, "waitForFunction", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
          @bridge.get(v_pb, "id"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_a, "evaluate", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_b, "waitForFunction", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
          @bridge.get(v_pa, "id"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_a, "evaluate", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_a, "waitForFunction", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe7"),
        ]),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_api.val, [
                  v_a,
                  @bridge.value("session"),
                ]),
              ),
              "player",
            ),
            "pos",
          ),
          "x",
        ),
        @bridge.value(321),
      ])
      |> ignore
      @bridge.put(
        v_result.val,
        "visitors",
        @bridge.value(
          "two isolated saves, forbidden spoof, origin check, join, position, WS save passed",
        ),
      )
      |> ignore
      let v_duplicate : @bridge.V = @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_a, "context", []),
          "newPage",
          [],
        ),
      )
      @bridge.resolve(
        @bridge.checked_call(v_duplicate, "goto", [
          @bridge.add(v_base.val, @bridge.value("/wlxk/api/health")),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_socket.val, [
          v_duplicate,
          @bridge.get(v_pa, "id"),
        ]),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_a, "waitForFunction", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
        ]),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_duplicate, "close", [])) |> ignore
      @bridge.resolve(@bridge.checked_call(v_a, "close", [])) |> ignore
      @bridge.resolve(@bridge.checked_call(v_b, "close", [])) |> ignore
      @bridge.resolve(@bridge.checked_call(v_none, "close", [])) |> ignore
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_local.val)), () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(@bridge.global("process"), "env"),
                  "WLXK_RESTART_CHECK",
                ),
                @bridge.value("1"),
              ),
            )
          }),
        ) {
        @bridge.checked_invoke(v_exec_file_sync.val, [
          @bridge.value("ssh"),
          @bridge.list([
            @bridge.value("-o"),
            @bridge.value("BatchMode=yes"),
            @bridge.value("-p"),
            @bridge.value("32123"),
            @bridge.value("HwHiAiUser@106.39.18.146"),
            @bridge.value(
              "kubectl --kubeconfig /home/HwHiAiUser/.kube/lunanexa-management -n aigc-acceptance-20260915 rollout restart deployment/wlxk-realtime",
            ),
          ]),
          @bridge.object([("stdio", @bridge.value("inherit"))]),
        ])
        |> ignore
        @bridge.checked_invoke(v_exec_file_sync.val, [
          @bridge.value("ssh"),
          @bridge.list([
            @bridge.value("-o"),
            @bridge.value("BatchMode=yes"),
            @bridge.value("-p"),
            @bridge.value("32123"),
            @bridge.value("HwHiAiUser@106.39.18.146"),
            @bridge.value(
              "kubectl --kubeconfig /home/HwHiAiUser/.kube/lunanexa-management -n aigc-acceptance-20260915 rollout status deployment/wlxk-realtime --timeout=180s",
            ),
          ]),
          @bridge.object([("stdio", @bridge.value("inherit"))]),
        ])
        |> ignore
        let v_restored : @bridge.V = @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_a, "context", []),
            "newPage",
            [],
          ),
        )
        {
          let mut v_attempt : @bridge.V = @bridge.value(0)
          let mut first_4978 = true
          while true {
            if first_4978 {
              first_4978 = false
            } else {
              ({
                let prior = v_attempt
                ({
                  v_attempt = @bridge.add(v_attempt, @bridge.value(1))
                  v_attempt
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_attempt, @bridge.value(30), "<"),
                ),
              ) {
              break
            }
            let v_r : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_restored, "goto", [
                @bridge.add(v_base.val, @bridge.value("/wlxk/api/session")),
              ]),
            )
            if @bridge.truth(@bridge.checked_call(v_r, "ok", [])) {
              break
            }
            @bridge.resolve(
              @bridge.checked_invoke(v_sleep.val, [@bridge.value(500)]),
            )
            |> ignore
          }
        }
        let v_recovered : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_restored, "locator", [
                  @bridge.value("body"),
                ]),
                "innerText",
                [],
              ),
            ),
          ],
        )
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(@bridge.get(v_recovered, "player"), "id"),
          @bridge.get(v_pa, "id"),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_recovered, "player"), "pos"),
            "x",
          ),
          @bridge.value(321),
        ])
        |> ignore
        @bridge.put(
          v_result.val,
          "persistence",
          @bridge.value(
            "live Kubernetes pod replacement retained the visitor save",
          ),
        )
        |> ignore
      }
      if @bridge.truth(v_local.val) {
        let v_ac : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_tab.val, [@bridge.value("A")]),
        )
        let v_bc : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_tab.val, [@bridge.value("B")]),
        )
        let v_ac2 : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_tab.val, [@bridge.value("A")]),
        )
        let v_fail : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_tab.val, [@bridge.value("FAIL")]),
        )
        let v_au : @bridge.V = @bridge.get(
          @bridge.resolve(
            @bridge.checked_invoke(v_api.val, [
              v_ac,
              @bridge.value("visit"),
              @bridge.object([("name", @bridge.value("AccountA"))]),
            ]),
          ),
          "player",
        )
        let v_bu : @bridge.V = @bridge.get(
          @bridge.resolve(
            @bridge.checked_invoke(v_api.val, [
              v_bc,
              @bridge.value("visit"),
              @bridge.object([("name", @bridge.value("AccountB"))]),
            ]),
          ),
          "player",
        )
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(v_au, "kind"),
          @bridge.value("account"),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "notEqual", [
          @bridge.get(v_au, "id"),
          @bridge.get(v_bu, "id"),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_api.val, [
                  v_ac2,
                  @bridge.value("session"),
                ]),
              ),
              "player",
            ),
            "id",
          ),
          @bridge.get(v_au, "id"),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_api.val, [
                v_ac,
                @bridge.value("save"),
                {
                  let object_5751 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_5751, v_saved,
                  ])
                  |> ignore
                  @bridge.put(object_5751, "session", @bridge.get(v_au, "id"))
                  |> ignore
                  object_5751
                },
              ]),
            ),
            "code",
          ),
          @bridge.value(200),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_api.val, [
                v_bc,
                @bridge.value("save"),
                {
                  let object_5827 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_5827, v_saved,
                  ])
                  |> ignore
                  @bridge.put(object_5827, "session", @bridge.get(v_au, "id"))
                  |> ignore
                  object_5827
                },
              ]),
            ),
            "code",
          ),
          @bridge.value(409),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_api.val, [
                v_fail,
                @bridge.value("visit"),
                @bridge.object([("name", @bridge.value("NoFallback"))]),
              ]),
            ),
            "code",
          ),
          @bridge.value(503),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_stop.val, [])) |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_boot.val, [])) |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(v_api.val, [
                    v_ac2,
                    @bridge.value("session"),
                  ]),
                ),
                "player",
              ),
              "pos",
            ),
            "x",
          ),
          @bridge.value(123),
        ])
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.resolve(
                @bridge.checked_invoke(v_api.val, [
                  v_bc,
                  @bridge.value("session"),
                ]),
              ),
              "player",
            ),
            "pos",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_socket.val, [v_ac2, @bridge.get(v_au, "id")]),
        )
        |> ignore
        ({
          v_account_active.val = @bridge.value(false)
          v_account_active.val
        })
        |> ignore
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(v_api.val, [
                v_ac,
                @bridge.value("save"),
                {
                  let object_6181 = @bridge.object([])
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_6181, v_saved,
                  ])
                  |> ignore
                  @bridge.put(object_6181, "session", @bridge.get(v_au, "id"))
                  |> ignore
                  object_6181
                },
              ]),
            ),
            "code",
          ),
          @bridge.value(401),
        ])
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_ac2, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe8"),
            @bridge.null_value,
            @bridge.object([("timeout", @bridge.value(15000))]),
          ]),
        )
        |> ignore
        @bridge.put(
          v_result.val,
          "accounts",
          @bridge.value(
            "fixture A/B: shared account recovery, separation, failed identity closed, process restart, revocation passed",
          ),
        )
        |> ignore
      }
      @bridge.checked_call(@bridge.global("console"), "log", [
        @bridge.checked_call(@bridge.global("JSON"), "stringify", [
          v_result.val,
          @bridge.null_value,
          @bridge.value(2),
        ]),
      ])
      |> ignore
      @bridge.missing
    })
  })
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  v_assert.val = @bridge.invoke(v_require, [@bridge.value("node:assert/strict")])
  let v_fs : @bridge.V = @bridge.invoke(v_require, [@bridge.value("node:fs")])
  let v_os : @bridge.V = @bridge.invoke(v_require, [@bridge.value("node:os")])
  v_http.val = @bridge.invoke(v_require, [@bridge.value("node:http")])
  let group_307 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:child_process"),
  ])
  v_spawn.val = @bridge.get(group_307, "spawn")
  v_exec_file_sync.val = @bridge.get(group_307, "execFileSync")
  let group_367 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => {
        @bridge.value(
          "/Users/kq/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright",
        )
      },
    ),
  ])
  v_chromium.val = @bridge.get(group_367, "chromium")
  v_base.val = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "WLXK_TEST_URL"),
    () => @bridge.value("http://127.0.0.1:17888"),
  )
  v_local.val = @bridge.value(
    !@bridge.truth(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "WLXK_TEST_URL",
      ),
    ),
  )
  v_data_dir.val = if @bridge.truth(v_local.val) {
    @bridge.call(v_fs, "mkdtempSync", [
      @bridge.add(
        @bridge.call(v_os, "tmpdir", []),
        @bridge.value("/wlxk-test-"),
      ),
    ])
  } else {
    @bridge.null_value
  }
  v_process_handle.val = @bridge.missing
  v_browser.val = @bridge.missing
  v_identity.val = @bridge.missing
  v_account_active.val = @bridge.value(true)
  v_result.val = @bridge.object([])
  v_sleep.val = @bridge.value((v_ms : @bridge.V) => {
    @bridge.construct(@bridge.global("Promise"), [
      @bridge.value((v_r : @bridge.V) => {
        @bridge.invoke(@bridge.global("setTimeout"), [v_r, v_ms])
      }),
    ])
  })
  @bridge.call(
    @bridge.call(@bridge.invoke(v_main.val, []), "catch", [
      @bridge.value((v_e : @bridge.V) => {
        @bridge.call(@bridge.global("console"), "error", [v_e]) |> ignore
        @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(1))
        |> ignore
        @bridge.missing
      }),
    ]),
    "finally",
    [
      @bridge.value(() => {
        @bridge.promise(() => {
          if @bridge.truth(v_browser.val) {
            @bridge.resolve(@bridge.checked_call(v_browser.val, "close", []))
            |> ignore
          }
          @bridge.resolve(@bridge.checked_invoke(v_stop.val, [])) |> ignore
          if @bridge.truth(v_identity.val) {
            @bridge.checked_call(v_identity.val, "close", []) |> ignore
          }
          @bridge.missing
        })
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
