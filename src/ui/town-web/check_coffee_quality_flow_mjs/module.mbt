///|
/// scripts/check-coffee-quality-flow.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_origin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_route : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_out : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_private_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_run_id : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_context : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_finish_submission : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_submit : Ref[@bridge.V] = Ref(@bridge.missing)
  v_context.val = @bridge.value((
    v_browser : @bridge.V,
    v_key : @bridge.V,
    v_width : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_context : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_browser, "newContext", [
          @bridge.object([
            (
              "viewport",
              @bridge.object([
                ("width", v_width),
                ("height", @bridge.value(844)),
              ]),
            ),
            ("deviceScaleFactor", @bridge.value(1)),
          ]),
        ]),
      )
      let v_cookies : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.resolve(
              @bridge.checked_call(v_fs.val, "readFile", [
                @bridge.checked_call(v_path.val, "join", [
                  v_private_root.val,
                  @bridge.add(v_key, @bridge.value("-cookies.txt")),
                ]),
                @bridge.value("utf8"),
              ]),
            ),
            "split",
            [@bridge.value("\n")],
          ),
          "filter",
          [
            @bridge.value((v_l : @bridge.V) => {
              @bridge.alternative(
                @bridge.call(v_l, "startsWith", [@bridge.value("#HttpOnly_")]),
                () => {
                  @bridge.and_then(v_l, () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_l, "startsWith", [@bridge.value("#")]),
                      ),
                    )
                  })
                },
              )
            }),
          ],
        ),
        "map",
        [
          @bridge.value((v_l : @bridge.V) => {
            let v_p : @bridge.V = @bridge.call(
              @bridge.call(v_l, "replace", [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^#HttpOnly_"),
                  @bridge.value(""),
                ]),
                @bridge.value(""),
              ]),
              "split",
              [@bridge.value("\t")],
            )
            return @bridge.object([
              ("domain", @bridge.get(v_p, @bridge.text(@bridge.value(0)))),
              ("path", @bridge.get(v_p, @bridge.text(@bridge.value(2)))),
              (
                "secure",
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_p, @bridge.text(@bridge.value(3))),
                    @bridge.value("TRUE"),
                  ),
                ),
              ),
              ("name", @bridge.get(v_p, @bridge.text(@bridge.value(5)))),
              ("value", @bridge.get(v_p, @bridge.text(@bridge.value(6)))),
              (
                "httpOnly",
                @bridge.call(v_l, "startsWith", [@bridge.value("#HttpOnly_")]),
              ),
            ])
          }),
        ],
      )
      @bridge.resolve(
        @bridge.checked_call(v_context, "addCookies", [v_cookies]),
      )
      |> ignore
      let mut v_mine : @bridge.V = @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_context, "request"), "get", [
          @bridge.add(
            @bridge.add(v_origin.val, v_route.val),
            @bridge.value("api/creative/mine"),
          ),
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.checked_call(v_mine, "status", []),
              @bridge.value(401),
            ),
          ),
        ) {
        let v_saved : @bridge.V = if @bridge.truth(
            @bridge.value(@bridge.equal(v_key, @bridge.value("host"))),
          ) {
          @bridge.checked_call(
            @bridge.checked_call(@bridge.global("JSON"), "parse", [
              @bridge.resolve(
                @bridge.checked_call(v_fs.val, "readFile", [
                  @bridge.value(
                    "/Users/kq/.codex/coffee-qa-accounts-real-20261107/credentials.json",
                  ),
                  @bridge.value("utf8"),
                ]),
              ),
            ]),
            "find",
            [
              @bridge.value((v_person : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_person, "role"),
                    @bridge.value("host"),
                  ),
                )
              }),
            ],
          )
        } else {
          @bridge.checked_call(@bridge.global("JSON"), "parse", [
            @bridge.resolve(
              @bridge.checked_call(v_fs.val, "readFile", [
                @bridge.add(
                  @bridge.add(
                    @bridge.value("/Users/kq/.codex/coffee-load20-20261107/"),
                    v_key,
                  ),
                  @bridge.value("-register.json"),
                ),
                @bridge.value("utf8"),
              ]),
            ),
          ])
        }
        let v_login : @bridge.V = @bridge.resolve(
          @bridge.checked_call(@bridge.get(v_context, "request"), "post", [
            @bridge.add(v_origin.val, @bridge.value("/user/auth/password")),
            @bridge.object([
              (
                "headers",
                @bridge.object([
                  ("Origin", v_origin.val),
                  ("Sec-Fetch-Site", @bridge.value("same-origin")),
                  ("Sec-Fetch-Dest", @bridge.value("empty")),
                  ("Accept", @bridge.value("application/json")),
                ]),
              ),
              (
                "data",
                @bridge.object([
                  (
                    "username",
                    @bridge.alternative(@bridge.get(v_saved, "username"), () => {
                      @bridge.get(v_saved, "email")
                    }),
                  ),
                  ("password", @bridge.get(v_saved, "password")),
                  ("audience", @bridge.value("enterprise")),
                ]),
              ),
            ]),
          ]),
        )
        @bridge.checked_call(v_assert.val, "equal", [
          @bridge.checked_call(v_login, "status", []),
          @bridge.value(200),
          @bridge.add(v_key, @bridge.value(" password login")),
        ])
        |> ignore
        ({
          v_mine = @bridge.resolve(
            @bridge.checked_call(@bridge.get(v_context, "request"), "get", [
              @bridge.add(
                @bridge.add(v_origin.val, v_route.val),
                @bridge.value("api/creative/mine"),
              ),
            ]),
          )
          v_mine
        })
        |> ignore
      }
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.checked_call(v_mine, "status", []),
        @bridge.value(200),
        @bridge.add(v_key, @bridge.value(" authenticated read")),
      ])
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.resolve(@bridge.checked_call(v_mine, "json", [])),
            "viewer",
          ),
          "operator",
        ),
        @bridge.value(@bridge.equal(v_key, @bridge.value("host"))),
      ])
      |> ignore
      return v_context
    })
  })
  v_action.val = @bridge.value((v_page : @bridge.V, v_click : @bridge.V) => {
    @bridge.promise(() => {
      let v_r : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_response : @bridge.V = @bridge.checked_call(
        v_page,
        "waitForResponse",
        [
          @bridge.value((v_r : @bridge.V) => {
            @bridge.and_then(
              @bridge.call(@bridge.call(v_r, "url", []), "endsWith", [
                @bridge.value("/api/creative/actions"),
              ]),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(@bridge.call(v_r, "request", []), "method", []),
                    @bridge.value("POST"),
                  ),
                )
              },
            )
          }),
        ],
      )
      @bridge.resolve(@bridge.checked_invoke(v_click, [])) |> ignore
      v_r.val = @bridge.resolve(v_response)
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.checked_call(v_r.val, "status", []),
        @bridge.value(200),
      ])
      |> ignore
      return @bridge.checked_call(v_r.val, "json", [])
    })
  })
  v_shot.val = @bridge.value((
    v_page : @bridge.V,
    v_name : @bridge.V,
    v_locator : @bridge.V,
  ) => {
    @bridge.promise(() => {
      if @bridge.truth(v_locator) {
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [v_locator]),
            "waitFor",
            [@bridge.object([("state", @bridge.value("visible"))])],
          ),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [v_locator]),
            "evaluate",
            [@bridge.get(@bridge.get(bindings, "probes"), "probe0")],
          ),
        )
        |> ignore
      }
      @bridge.resolve(
        @bridge.checked_call(v_page, "waitForFunction", [
          @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
          v_locator,
        ]),
      )
      |> ignore
      @bridge.checked_call(v_assert.val, "equal", [
        @bridge.resolve(
          @bridge.checked_call(v_page, "evaluate", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
          ]),
        ),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(v_page, "screenshot", [
          @bridge.object([
            (
              "path",
              @bridge.checked_call(v_path.val, "join", [
                v_out.val,
                @bridge.add(v_name, @bridge.value(".png")),
              ]),
            ),
          ]),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_finish_submission.val = @bridge.value((v_page : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#submit-dialog"),
          ]),
          "waitFor",
          [@bridge.object([("state", @bridge.value("hidden"))])],
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_page, "locator", [
                @bridge.value("#claim-dialog"),
              ]),
              "evaluate",
              [@bridge.get(@bridge.get(bindings, "probes"), "probe3")],
            ),
          ),
        ) {
        @bridge.resolve(
          @bridge.checked_call(
            @bridge.checked_call(v_page, "locator", [
              @bridge.value("#claim-done"),
            ]),
            "click",
            [],
          ),
        )
        |> ignore
      }
      @bridge.missing
    })
  })
  v_submit.val = @bridge.value((v_page : @bridge.V, v_key : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [@bridge.value("#wall-mine")]),
          "click",
          [],
        ),
      )
      |> ignore
      let v_withdraw : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(v_page, "locator", [@bridge.value("#own-wall")]),
        "getByRole",
        [
          @bridge.value("button"),
          @bridge.object([
            ("name", @bridge.value("撤回参赛")),
            ("exact", @bridge.value(true)),
          ]),
        ],
      )
      if @bridge.truth(
          @bridge.resolve(@bridge.checked_call(v_withdraw, "count", [])),
        ) {
        @bridge.resolve(
          @bridge.checked_invoke(v_action.val, [
            v_page,
            @bridge.value(() => @bridge.call(v_withdraw, "click", [])),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_withdraw, "waitFor", [
            @bridge.object([("state", @bridge.value("detached"))]),
          ]),
        )
        |> ignore
      }
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [@bridge.value("#choose")]),
          "click",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#entry-title"),
          ]),
          "fill",
          [
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.value("风雪中的温度 · "),
                  v_run_id.val,
                ),
                @bridge.value(" · 验收"),
              ),
              v_key,
            ),
          ],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#display-name"),
          ]),
          "fill",
          [@bridge.add(@bridge.value("私有验收"), v_key)],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [@bridge.value("#consent")]),
          "check",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_action.val, [
          v_page,
          @bridge.value(() => {
            @bridge.call(
              @bridge.call(v_page, "locator", [@bridge.value("#submit-entry")]),
              "click",
              [],
            )
          }),
        ]),
      )
      |> ignore
      @bridge.resolve(@bridge.checked_invoke(v_finish_submission.val, [v_page]))
      |> ignore
      @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_call(v_page, "locator", [
            @bridge.value("#own-wall .state-pending"),
          ]),
          "waitFor",
          [],
        ),
      )
      |> ignore
      @bridge.resolve(
        @bridge.checked_invoke(v_shot.val, [
          v_page,
          @bridge.add(v_key, @bridge.value("-pending")),
          @bridge.value("#own-wall"),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let group_173 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value(
      "/Users/kq/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright",
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_173, "chromium")
  v_assert.val = @bridge.invoke(v_require, [@bridge.value("node:assert/strict")])
  v_fs.val = @bridge.invoke(v_require, [@bridge.value("node:fs/promises")])
  v_path.val = @bridge.invoke(v_require, [@bridge.value("node:path")])
  v_origin.val = @bridge.value("https://suanli.kechuangfuwu.com:8443")
  v_route.val = @bridge.value("/coffee-week05-quality-qa/")
  v_out.val = @bridge.call(v_path.val, "resolve", [
    @bridge.value("output/coffee-quality-20261207"),
  ])
  v_private_root.val = @bridge.value("/Users/kq/.codex/coffee-week05-20261207")
  v_run_id.val = @bridge.invoke(@bridge.global("String"), [
    @bridge.call(@bridge.global("Date"), "now", []),
  ])
  @bridge.call(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_browser : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_chromium, "launch", []),
          )
          let v_contexts : @bridge.V = @bridge.list([])
          {
            let outcome = @bridge.attempt_async(() => {
              let v_first : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_users : @bridge.V = @bridge.list([])
              for
                item_3488 in @bridge.entries(
                  @bridge.list([
                    @bridge.list([@bridge.value("01"), @bridge.value(390)]),
                    @bridge.list([@bridge.value("02"), @bridge.value(320)]),
                  ]),
                ) {
                let group_3498 : @bridge.V = item_3488
                let v_key : @bridge.V = @bridge.get(group_3498, "0")
                let v_width : @bridge.V = @bridge.get(group_3498, "1")
                let v_c : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_context.val, [
                    v_browser, v_key, v_width,
                  ]),
                )
                @bridge.checked_call(v_contexts, "push", [v_c]) |> ignore
                let v_p : @bridge.V = @bridge.resolve(
                  @bridge.checked_call(v_c, "newPage", []),
                )
                @bridge.resolve(
                  @bridge.checked_call(v_p, "goto", [
                    @bridge.add(
                      @bridge.add(v_origin.val, v_route.val),
                      @bridge.value("coffee-contest.html"),
                    ),
                    @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_p, "waitForFunction", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_submit.val, [v_p, v_key]),
                )
                |> ignore
                @bridge.checked_call(v_users, "push", [v_p]) |> ignore
              }
              let mut v_pub : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.get(v_users, @bridge.text(@bridge.value(0))),
                        "request",
                      ),
                      "get",
                      [
                        @bridge.add(
                          @bridge.add(v_origin.val, v_route.val),
                          @bridge.value("api/creative/public"),
                        ),
                      ],
                    ),
                  ),
                  "json",
                  [],
                ),
              )
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.get(@bridge.get(v_pub, "gallery"), "length"),
                @bridge.value(0),
              ])
              |> ignore
              let v_hc : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_context.val, [
                  v_browser,
                  @bridge.value("host"),
                  @bridge.value(390),
                ]),
              )
              @bridge.checked_call(v_contexts, "push", [v_hc]) |> ignore
              let v_host : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_hc, "newPage", []),
              )
              @bridge.resolve(
                @bridge.checked_call(v_host, "goto", [
                  @bridge.add(
                    @bridge.add(v_origin.val, v_route.val),
                    @bridge.value("coffee-contest.html#moderation"),
                  ),
                  @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_host, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe5"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_shot.val, [
                  v_host,
                  @bridge.value("host-review"),
                  @bridge.value("#review-queue"),
                ]),
              )
              |> ignore
              v_first.val = @bridge.checked_call(
                @bridge.checked_call(v_host, "locator", [
                  @bridge.value("[data-review-entry]"),
                ]),
                "first",
                [],
              )
              @bridge.resolve(
                @bridge.checked_invoke(v_action.val, [
                  v_host,
                  @bridge.value(() => {
                    @bridge.call(
                      @bridge.call(v_first.val, "locator", [
                        @bridge.value("[data-review-action=\"approve\"]"),
                      ]),
                      "click",
                      [],
                    )
                  }),
                ]),
              )
              |> ignore
              let v_remaining : @bridge.V = @bridge.checked_call(
                @bridge.checked_call(v_host, "locator", [
                  @bridge.value("[data-review-entry]"),
                ]),
                "first",
                [],
              )
              let v_rejected_title : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_remaining, "locator", [
                    @bridge.value("h3"),
                  ]),
                  "textContent",
                  [],
                ),
              )
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.checked_call(v_remaining, "locator", [
                      @bridge.value("[data-review-action=\"reject\"]"),
                    ]),
                    "first",
                    [],
                  ),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_remaining, "locator", [
                    @bridge.value("textarea"),
                  ]),
                  "fill",
                  [@bridge.value("请补充作品名称后重新提交。")],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_action.val, [
                  v_host,
                  @bridge.value(() => {
                    @bridge.call(
                      @bridge.call(v_remaining, "locator", [
                        @bridge.value("button[type=\"submit\"]"),
                      ]),
                      "click",
                      [],
                    )
                  }),
                ]),
              )
              |> ignore
              ({
                v_pub = @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.get(v_host, "request"),
                        "get",
                        [
                          @bridge.add(
                            @bridge.add(v_origin.val, v_route.val),
                            @bridge.value("api/creative/public"),
                          ),
                        ],
                      ),
                    ),
                    "json",
                    [],
                  ),
                )
                v_pub
              })
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.get(@bridge.get(v_pub, "gallery"), "length"),
                @bridge.value(1),
              ])
              |> ignore
              let v_rejected : @bridge.V = @bridge.get(
                v_users,
                @bridge.text(
                  if @bridge.truth(
                      @bridge.checked_call(v_rejected_title, "endsWith", [
                        @bridge.value("01"),
                      ]),
                    ) {
                    @bridge.value(0)
                  } else {
                    @bridge.value(1)
                  },
                ),
              )
              @bridge.resolve(
                @bridge.checked_call(v_rejected, "reload", [
                  @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_rejected, "locator", [
                    @bridge.value("#wall-mine"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_rejected, "locator", [
                    @bridge.value("#own-wall .state-rejected"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_shot.val, [
                  v_rejected,
                  @bridge.value("rejected-stays-visible"),
                  @bridge.value("#own-wall"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_rejected, "locator", [
                    @bridge.value("#choose"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_rejected, "locator", [
                    @bridge.value("#entry-title"),
                  ]),
                  "fill",
                  [
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("风雪中的温度 · "),
                        v_run_id.val,
                      ),
                      @bridge.value(" · 已补充名称"),
                    ),
                  ],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_rejected, "locator", [
                    @bridge.value("#consent"),
                  ]),
                  "check",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_action.val, [
                  v_rejected,
                  @bridge.value(() => {
                    @bridge.call(
                      @bridge.call(v_rejected, "locator", [
                        @bridge.value("#submit-entry"),
                      ]),
                      "click",
                      [],
                    )
                  }),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_finish_submission.val, [v_rejected]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_host, "reload", [
                  @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_host, "locator", [
                    @bridge.value("[data-review-entry]"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_action.val, [
                  v_host,
                  @bridge.value(() => {
                    @bridge.call(
                      @bridge.call(v_host, "locator", [
                        @bridge.value("[data-review-action=\"approve\"]"),
                      ]),
                      "click",
                      [],
                    )
                  }),
                ]),
              )
              |> ignore
              ({
                v_pub = @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.get(v_host, "request"),
                        "get",
                        [
                          @bridge.add(
                            @bridge.add(v_origin.val, v_route.val),
                            @bridge.value("api/creative/public"),
                          ),
                        ],
                      ),
                    ),
                    "json",
                    [],
                  ),
                )
                v_pub
              })
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.get(@bridge.get(v_pub, "gallery"), "length"),
                @bridge.value(2),
              ])
              |> ignore
              for
                item_5560 in @bridge.entries(
                  @bridge.checked_call(v_users, "entries", []),
                ) {
                let group_5570 : @bridge.V = item_5560
                let v_i : @bridge.V = @bridge.get(group_5570, "0")
                let v_p : @bridge.V = @bridge.get(group_5570, "1")
                @bridge.resolve(
                  @bridge.checked_call(v_p, "reload", [
                    @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_p, "locator", [
                      @bridge.value("#wall-mine"),
                    ]),
                    "click",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_p, "locator", [
                      @bridge.value("#own-wall .state-approved"),
                    ]),
                    "waitFor",
                    [],
                  ),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_invoke(v_shot.val, [
                    v_p,
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("0"),
                        @bridge.add(v_i, @bridge.value(1)),
                      ),
                      @bridge.value("-approved"),
                    ),
                    @bridge.value("#own-wall"),
                  ]),
                )
                |> ignore
              }
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(v_users, @bridge.text(@bridge.value(0))),
                    "locator",
                    [@bridge.value("#wall-public")],
                  ),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_invoke(v_shot.val, [
                  @bridge.get(v_users, @bridge.text(@bridge.value(0))),
                  @bridge.value("public-two-works"),
                  @bridge.value("#gallery"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "ok", [
                @bridge.value(
                  @bridge.equal(
                    @bridge.resolve(
                      @bridge.checked_call(
                        @bridge.checked_call(
                          @bridge.get(v_users, @bridge.text(@bridge.value(0))),
                          "locator",
                          [@bridge.value(".gallery-vote")],
                        ),
                        "count",
                        [],
                      ),
                    ),
                    @bridge.value(2),
                  ),
                ),
              ])
              |> ignore
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.get(@bridge.get(v_pub, "voting"), "phase"),
                @bridge.value("waiting"),
              ])
              |> ignore
              let v_display : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([
                    (
                      "viewport",
                      @bridge.object([
                        ("width", @bridge.value(3840)),
                        ("height", @bridge.value(2160)),
                      ]),
                    ),
                    ("deviceScaleFactor", @bridge.value(1)),
                  ]),
                ]),
              )
              @bridge.resolve(
                @bridge.checked_call(v_display, "goto", [
                  @bridge.add(v_origin.val, @bridge.value("/disp/")),
                  @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_display, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_display, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.checked_call(v_path.val, "join", [
                        v_out.val,
                        @bridge.value("live-display-4k.png"),
                      ]),
                    ),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_display, "locator", [
                    @bridge.value("#motion"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              let v_card : @bridge.V = @bridge.checked_call(
                @bridge.checked_call(v_display, "locator", [
                  @bridge.value(".carousel-cycle:not([data-clone]) .slide"),
                ]),
                "first",
                [],
              )
              @bridge.resolve(@bridge.checked_call(v_card, "click", []))
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_display, "locator", [
                    @bridge.value("dialog[open]"),
                  ]),
                  "waitFor",
                  [],
                ),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "match", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_display, "locator", [
                      @bridge.value("#detail-image"),
                    ]),
                    "getAttribute",
                    [@bridge.value("src")],
                  ),
                ),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("week04-thaw.png"),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_display, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.checked_call(v_path.val, "join", [
                        v_out.val,
                        @bridge.value("live-first-award-enlarged.png"),
                      ]),
                    ),
                  ]),
                ]),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_display, "locator", [
                    @bridge.value("#close-detail"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              for
                item_6660 in @bridge.entries(
                  @bridge.list([@bridge.value(390), @bridge.value(320)]),
                ) {
                let v_width : @bridge.V = item_6660
                @bridge.resolve(
                  @bridge.checked_call(v_display, "setViewportSize", [
                    @bridge.object([
                      ("width", v_width),
                      ("height", @bridge.value(844)),
                    ]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_display, "goto", [
                    @bridge.add(v_origin.val, @bridge.value("/disp/")),
                    @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
                  ]),
                )
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_display, "waitForFunction", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe6"),
                  ]),
                )
                |> ignore
                @bridge.checked_call(v_assert.val, "equal", [
                  @bridge.resolve(
                    @bridge.checked_call(v_display, "evaluate", [
                      @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                    ]),
                  ),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_display, "screenshot", [
                    @bridge.object([
                      (
                        "path",
                        @bridge.checked_call(v_path.val, "join", [
                          v_out.val,
                          @bridge.add(
                            @bridge.add(@bridge.value("live-display-"), v_width),
                            @bridge.value(".png"),
                          ),
                        ]),
                      ),
                      ("fullPage", @bridge.value(true)),
                    ]),
                  ]),
                )
                |> ignore
              }
              @bridge.resolve(
                @bridge.checked_call(v_fs.val, "writeFile", [
                  @bridge.checked_call(v_path.val, "join", [
                    v_out.val,
                    @bridge.value("flow-receipt.json"),
                  ]),
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    @bridge.object([
                      ("twoUsers", @bridge.value(true)),
                      ("host", @bridge.value(true)),
                      ("pendingPrivate", @bridge.value(true)),
                      ("rejectedRetained", @bridge.value(true)),
                      ("resubmission", @bridge.value(true)),
                      ("approvedPublic", @bridge.value(2)),
                      ("votingLockedUntilScheduled", @bridge.value(true)),
                      ("displayWorks", @bridge.value(24)),
                      (
                        "phoneWidths",
                        @bridge.list([@bridge.value(320), @bridge.value(390)]),
                      ),
                      ("displayWidth", @bridge.value(3840)),
                      ("fullArtworkOnEnlargement", @bridge.value(true)),
                      ("formalContestWritten", @bridge.value(false)),
                    ]),
                    @bridge.null_value,
                    @bridge.value(2),
                  ]),
                ]),
              )
              |> ignore
              @bridge.checked_call(@bridge.global("console"), "log", [
                @bridge.value(
                  "Two mobile users and organizer: submit, return, resubmit and approval passed; 24 display works passed at 4K/390/320",
                ),
              ])
              |> ignore
              None
            })
            for item_7462 in @bridge.entries(v_contexts) {
              let v_c : @bridge.V = item_7462
              @bridge.resolve(@bridge.checked_call(v_c, "close", [])) |> ignore
            }
            @bridge.resolve(@bridge.checked_call(v_browser, "close", []))
            |> ignore
            match outcome {
              Ok(_) => ()
              Err(cause) => @bridge.throw_error(cause) |> ignore
            }
          }
          @bridge.missing
        })
      }),
      [],
    ),
    "catch",
    [
      @bridge.value((v_e : @bridge.V) => {
        @bridge.call(@bridge.global("console"), "error", [v_e]) |> ignore
        @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(1))
        |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
