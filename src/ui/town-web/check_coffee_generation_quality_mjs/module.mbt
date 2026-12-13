///|
/// scripts/check-coffee-generation-quality.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_chromium : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_assert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_origin : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_route : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_api : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_out : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_private_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_custom : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_cookies : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_main : Ref[@bridge.V] = Ref(@bridge.missing)
  v_cookies.val = @bridge.value((v_context : @bridge.V, v_key : @bridge.V) => {
    @bridge.promise(() => {
      let v_rows : @bridge.V = @bridge.checked_call(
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
      @bridge.resolve(@bridge.checked_call(v_context, "addCookies", [v_rows]))
      |> ignore
      @bridge.missing
    })
  })
  v_main.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_call(v_fs.val, "mkdir", [
          v_out.val,
          @bridge.object([("recursive", @bridge.value(true))]),
        ]),
      )
      |> ignore
      let v_browser : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_chromium.val, "launch", [
          @bridge.object([("headless", @bridge.value(true))]),
        ]),
      )
      let v_results : @bridge.V = @bridge.list([])
      {
        let outcome = @bridge.attempt_async(() => {
          for
            item_1281 in @bridge.entries(
              @bridge.checked_call(
                @bridge.list([
                  @bridge.list([
                    @bridge.value("01"),
                    @bridge.value(390),
                    @bridge.value(""),
                  ]),
                  @bridge.list([
                    @bridge.value("02"),
                    @bridge.value(320),
                    v_custom.val,
                  ]),
                  @bridge.list([
                    @bridge.value("guest"),
                    @bridge.value(390),
                    @bridge.value(""),
                  ]),
                ]),
                "filter",
                [
                  @bridge.value((v_row : @bridge.V) => {
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.get(@bridge.global("process"), "env"),
                            "QUALITY_GUEST_ONLY",
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_row, @bridge.text(@bridge.value(0))),
                            @bridge.value("guest"),
                          ),
                        )
                      },
                    )
                  }),
                ],
              ),
            ) {
            let group_1291 : @bridge.V = item_1281
            let v_key : @bridge.V = @bridge.get(group_1291, "0")
            let v_width : @bridge.V = @bridge.get(group_1291, "1")
            let v_prompt : @bridge.V = @bridge.get(group_1291, "2")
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
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_key, @bridge.value("guest"))),
              ) {
              @bridge.resolve(
                @bridge.checked_invoke(v_cookies.val, [v_context, v_key]),
              )
              |> ignore
            }
            let v_page : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_context, "newPage", []),
            )
            let v_errors : @bridge.V = @bridge.list([])
            @bridge.checked_call(v_page, "on", [
              @bridge.value("pageerror"),
              @bridge.value((v_e : @bridge.V) => {
                @bridge.call(v_errors, "push", [@bridge.get(v_e, "message")])
              }),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "goto", [
                @bridge.add(
                  @bridge.add(v_origin.val, v_route.val),
                  @bridge.value("coffee-contest.html"),
                ),
                @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "waitForFunction", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
              ]),
            )
            |> ignore
            @bridge.checked_call(v_assert.val, "equal", [
              @bridge.resolve(
                @bridge.checked_call(v_page, "evaluate", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
                ]),
              ),
              @bridge.value(true),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#prompt"),
                ]),
                "fill",
                [v_prompt],
              ),
            )
            |> ignore
            let v_started : @bridge.V = @bridge.checked_call(
              @bridge.global("Date"),
              "now",
              [],
            )
            let v_response : @bridge.V = @bridge.checked_call(
              v_page,
              "waitForResponse",
              [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.call(v_r, "url", []),
                        @bridge.add(v_api.val, @bridge.value("actions")),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.call(
                            @bridge.call(v_r, "request", []),
                            "method",
                            [],
                          ),
                          @bridge.value("POST"),
                        ),
                      )
                    },
                  )
                }),
              ],
            )
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#generate"),
                ]),
                "click",
                [],
              ),
            )
            |> ignore
            let v_posted : @bridge.V = @bridge.resolve(v_response)
            @bridge.checked_call(v_assert.val, "equal", [
              @bridge.checked_call(v_posted, "status", []),
              @bridge.value(200),
            ])
            |> ignore
            let v_body : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_posted, "json", []),
            )
            let v_job : @bridge.V = @bridge.checked_call(
              @bridge.get(v_body, "generations"),
              "at",
              [@bridge.value(-@bridge.number(@bridge.value(1)))],
            )
            @bridge.checked_call(v_assert.val, "ok", [@bridge.get(v_job, "id")])
            |> ignore
            @bridge.checked_call(v_assert.val, "ok", [
              @bridge.checked_call(@bridge.get(v_job, "prompt"), "trim", []),
            ])
            |> ignore
            if @bridge.truth(v_prompt) {
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.get(v_job, "prompt"),
                v_prompt,
              ])
              |> ignore
            } else {
              @bridge.checked_call(v_assert.val, "match", [
                @bridge.get(v_job, "prompt"),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("未来中心"),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
            }
            @bridge.resolve(
              @bridge.checked_call(v_page, "screenshot", [
                @bridge.object([
                  (
                    "path",
                    @bridge.checked_call(v_path.val, "join", [
                      v_out.val,
                      @bridge.add(v_key, @bridge.value("-queued.png")),
                    ]),
                  ),
                  ("fullPage", @bridge.value(true)),
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "reload", [
                @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
              ]),
            )
            |> ignore
            @bridge.checked_call(v_assert.val, "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#prompt"),
                  ]),
                  "inputValue",
                  [],
                ),
              ),
              @bridge.get(v_job, "prompt"),
            ])
            |> ignore
            let mut v_mine : @bridge.V = @bridge.missing
            let mut v_completed : @bridge.V = @bridge.missing
            while @bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.value(
                          @bridge.number(
                            @bridge.checked_call(
                              @bridge.global("Date"),
                              "now",
                              [],
                            ),
                          ) -
                          @bridge.number(v_started),
                        ),
                        @bridge.value(240000),
                        "<",
                      ),
                    ),
                  ) {
              let v_r : @bridge.V = @bridge.resolve(
                @bridge.checked_call(@bridge.get(v_context, "request"), "get", [
                  @bridge.add(
                    v_api.val,
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_key, @bridge.value("guest")),
                        ),
                      ) {
                      @bridge.value("guest")
                    } else {
                      @bridge.value("mine")
                    },
                  ),
                ]),
              )
              @bridge.checked_call(v_assert.val, "equal", [
                @bridge.checked_call(v_r, "status", []),
                @bridge.value(200),
              ])
              |> ignore
              ({
                v_mine = @bridge.resolve(@bridge.checked_call(v_r, "json", []))
                v_mine
              })
              |> ignore
              ({
                v_completed = @bridge.checked_call(
                  @bridge.get(v_mine, "generations"),
                  "find",
                  [
                    @bridge.value((v_j : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_j, "id"),
                          @bridge.get(v_job, "id"),
                        ),
                      )
                    }),
                  ],
                )
                v_completed
              })
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_completed, "state"),
                      @bridge.value("completed"),
                    ),
                  ),
                ) {
                break
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_completed, "state"),
                        @bridge.value("failed"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_completed, "state"),
                          @bridge.value("needs_reconcile"),
                        ),
                      )
                    },
                  ),
                ) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.add(
                        @bridge.add(v_key, @bridge.value(" generation ")),
                        @bridge.get(v_completed, "state"),
                      ),
                    ]),
                  ),
                )
              }
              @bridge.resolve(
                @bridge.checked_call(v_page, "waitForTimeout", [
                  @bridge.value(1500),
                ]),
              )
              |> ignore
            }
            @bridge.checked_call(v_assert.val, "equal", [
              @bridge.get(v_completed, "state"),
              @bridge.value("completed"),
            ])
            |> ignore
            let v_elapsed_ms : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.checked_call(@bridge.global("Date"), "now", []),
              ) -
              @bridge.number(v_started),
            )
            @bridge.resolve(
              @bridge.checked_call(v_page, "waitForFunction", [
                @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                @bridge.get(v_job, "id"),
                @bridge.object([("timeout", @bridge.value(30000))]),
              ]),
            )
            |> ignore
            let v_image : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_context, "request"), "get", [
                @bridge.add(
                  @bridge.add(v_api.val, @bridge.value("images/")),
                  @bridge.get(v_job, "id"),
                ),
              ]),
            )
            @bridge.checked_call(v_assert.val, "equal", [
              @bridge.checked_call(v_image, "status", []),
              @bridge.value(200),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_fs.val, "writeFile", [
                @bridge.checked_call(v_path.val, "join", [
                  v_out.val,
                  @bridge.add(v_key, @bridge.value("-generated.png")),
                ]),
                @bridge.resolve(@bridge.checked_call(v_image, "body", [])),
              ]),
            )
            |> ignore
            let v_preview : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_context, "request"), "get", [
                @bridge.add(
                  @bridge.add(
                    @bridge.add(v_api.val, @bridge.value("images/")),
                    @bridge.get(v_job, "id"),
                  ),
                  @bridge.value("/preview"),
                ),
              ]),
            )
            let v_thumb : @bridge.V = @bridge.resolve(
              @bridge.checked_call(@bridge.get(v_context, "request"), "get", [
                @bridge.add(
                  @bridge.add(
                    @bridge.add(v_api.val, @bridge.value("images/")),
                    @bridge.get(v_job, "id"),
                  ),
                  @bridge.value("/thumb"),
                ),
              ]),
            )
            @bridge.checked_call(v_assert.val, "equal", [
              @bridge.checked_call(v_preview, "status", []),
              @bridge.value(200),
            ])
            |> ignore
            @bridge.checked_call(v_assert.val, "equal", [
              @bridge.checked_call(v_thumb, "status", []),
              @bridge.value(200),
            ])
            |> ignore
            let v_thumb_bytes : @bridge.V = @bridge.get(
              @bridge.resolve(@bridge.checked_call(v_thumb, "body", [])),
              "length",
            )
            @bridge.checked_call(v_assert.val, "ok", [
              @bridge.value(
                @bridge.compare(
                  v_thumb_bytes,
                  @bridge.value(
                    @bridge.number(@bridge.value(100)) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                  "<",
                ),
              ),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#result"),
                ]),
                "scrollIntoViewIfNeeded",
                [],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "screenshot", [
                @bridge.object([
                  (
                    "path",
                    @bridge.checked_call(v_path.val, "join", [
                      v_out.val,
                      @bridge.add(v_key, @bridge.value("-result-phone.png")),
                    ]),
                  ),
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_context, "setOffline", [
                @bridge.value(true),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(
                @bridge.checked_call(v_page, "locator", [
                  @bridge.value("#prompt"),
                ]),
                "fill",
                [@bridge.add(@bridge.value("断网保留草稿 · "), v_key)],
              ),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "waitForTimeout", [
                @bridge.value(300),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_context, "setOffline", [
                @bridge.value(false),
              ]),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_page, "reload", [
                @bridge.object([("waitUntil", @bridge.value("networkidle"))]),
              ]),
            )
            |> ignore
            @bridge.checked_call(v_assert.val, "equal", [
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#prompt"),
                  ]),
                  "inputValue",
                  [],
                ),
              ),
              @bridge.add(@bridge.value("断网保留草稿 · "), v_key),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_key, @bridge.value("guest"))),
              ) {
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_page, "locator", [
                    @bridge.value("#choose"),
                  ]),
                  "click",
                  [],
                ),
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "waitForSelector", [
                  @bridge.value("dialog[open]"),
                ]),
              )
              |> ignore
              @bridge.checked_call(v_assert.val, "match", [
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.checked_call(v_page, "locator", [
                      @bridge.value("dialog[open]"),
                    ]),
                    "innerText",
                    [],
                  ),
                ),
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("登录|注册"),
                  @bridge.value(""),
                ]),
              ])
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(v_page, "screenshot", [
                  @bridge.object([
                    (
                      "path",
                      @bridge.checked_call(v_path.val, "join", [
                        v_out.val,
                        @bridge.value("guest-login-gate.png"),
                      ]),
                    ),
                  ]),
                ]),
              )
              |> ignore
            }
            @bridge.checked_call(v_assert.val, "deepEqual", [
              v_errors,
              @bridge.list([]),
            ])
            |> ignore
            @bridge.checked_call(v_results, "push", [
              @bridge.object([
                ("key", v_key),
                ("width", v_width),
                ("generationId", @bridge.get(v_job, "id")),
                ("prompt", @bridge.get(v_job, "prompt")),
                ("elapsedMs", v_elapsed_ms),
                ("thumbBytes", v_thumb_bytes),
                ("blankUsesDefault", @bridge.value(!@bridge.truth(v_prompt))),
                ("jobSurvivedReload", @bridge.value(true)),
                ("draftSurvivedOffline", @bridge.value(true)),
                (
                  "loginRequiredToSubmit",
                  @bridge.value(@bridge.equal(v_key, @bridge.value("guest"))),
                ),
                ("errors", v_errors),
              ]),
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_fs.val, "writeFile", [
                @bridge.checked_call(v_path.val, "join", [
                  v_out.val,
                  @bridge.add(
                    @bridge.add(
                      @bridge.value("generation-receipt"),
                      if @bridge.truth(
                          @bridge.get(
                            @bridge.get(@bridge.global("process"), "env"),
                            "QUALITY_GUEST_ONLY",
                          ),
                        ) {
                        @bridge.value("-guest")
                      } else {
                        @bridge.value("")
                      },
                    ),
                    @bridge.value(".json"),
                  ),
                ]),
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  v_results,
                  @bridge.null_value,
                  @bridge.value(2),
                ]),
              ]),
            )
            |> ignore
            @bridge.resolve(@bridge.checked_call(v_context, "close", []))
            |> ignore
            @bridge.checked_call(@bridge.global("console"), "log", [
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    v_key,
                    @bridge.value(": generation completed in "),
                  ),
                  @bridge.checked_call(@bridge.global("Math"), "round", [
                    @bridge.value(
                      @bridge.number(v_elapsed_ms) /
                      @bridge.number(@bridge.value(1000)),
                    ),
                  ]),
                ),
                @bridge.value("s; reload and offline draft passed"),
              ),
            ])
            |> ignore
          }
          @bridge.resolve(
            @bridge.checked_call(v_fs.val, "writeFile", [
              @bridge.checked_call(v_path.val, "join", [
                v_out.val,
                @bridge.add(
                  @bridge.add(
                    @bridge.value("generation-receipt"),
                    if @bridge.truth(
                        @bridge.get(
                          @bridge.get(@bridge.global("process"), "env"),
                          "QUALITY_GUEST_ONLY",
                        ),
                      ) {
                      @bridge.value("-guest")
                    } else {
                      @bridge.value("")
                    },
                  ),
                  @bridge.value(".json"),
                ),
              ]),
              @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                v_results,
                @bridge.null_value,
                @bridge.value(2),
              ]),
            ]),
          )
          |> ignore
          None
        })
        @bridge.resolve(@bridge.checked_call(v_browser, "close", [])) |> ignore
        match outcome {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.invalid(failure)
        }
      }
      @bridge.missing
    })
  })
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let group_179 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value(
      "/Users/kq/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright",
    ),
  ])
  v_chromium.val = @bridge.get(group_179, "chromium")
  v_fs.val = @bridge.invoke(v_require, [@bridge.value("node:fs/promises")])
  v_path.val = @bridge.invoke(v_require, [@bridge.value("node:path")])
  v_assert.val = @bridge.invoke(v_require, [@bridge.value("node:assert/strict")])
  v_origin.val = @bridge.value("https://suanli.kechuangfuwu.com:8443")
  v_route.val = @bridge.value("/coffee-week05-quality-qa/")
  v_api.val = @bridge.add(
    @bridge.add(v_origin.val, v_route.val),
    @bridge.value("api/creative/"),
  )
  v_out.val = @bridge.call(v_path.val, "resolve", [
    @bridge.value("output/coffee-quality-20261207"),
  ])
  v_private_root.val = @bridge.value("/Users/kq/.codex/coffee-week05-20261207")
  v_custom.val = @bridge.value(
    "成熟的丝网版画，平面色块、粗粝纸张和清晰刻线，绝不是摄影或三维渲染。就让这大雪落下，俯视一张深蓝色咖啡桌，一杯琥珀咖啡，白雪绕着杯子形成自由的旋涡，蒸汽是细细铜金色弧线，蓝、白、铜金三色套印，简洁有力，大面积留白，不要文字和商标。",
  )
  @bridge.call(@bridge.invoke(v_main.val, []), "catch", [
    @bridge.value((v_e : @bridge.V) => {
      @bridge.call(@bridge.global("console"), "error", [v_e]) |> ignore
      @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(1))
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
