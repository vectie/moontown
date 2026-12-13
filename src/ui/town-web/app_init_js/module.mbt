///|
/// src/ui/coffee-display-app/app-init.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.global("window"),
                @bridge.get(@bridge.global("window"), "top"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.global("location"), "origin"),
                  @bridge.value("https://suanli.kechuangfuwu.com:8443"),
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      let mut v_fullscreen : @bridge.V = @bridge.value(false)
      let mut v_pending : @bridge.V = @bridge.value(false)
      let v_set_fullscreen : @bridge.V = @bridge.value((v_value : @bridge.V) => {
        @bridge.promise(() => {
          if @bridge.truth(
              @bridge.alternative(v_pending, () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.get(@bridge.global("window"), "lepusa"),
                      "invoke",
                    ),
                  ),
                )
              }),
            ) {
            return @bridge.missing
          }
          ({
            v_pending = @bridge.value(true)
            v_pending
          })
          |> ignore
          {
            defer ({
                v_pending = @bridge.value(false)
                v_pending
              })
              |> ignore
            match
              @bridge.attempt_async(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.get(@bridge.global("window"), "lepusa"),
                    "invoke",
                    [
                      @bridge.value("window.setFullscreen"),
                      @bridge.object([
                        ("windowLabel", @bridge.value("main")),
                        ("fullscreen", v_value),
                      ]),
                    ],
                  ),
                )
                |> ignore
                ({
                  v_fullscreen = v_value
                  v_fullscreen
                })
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_call(@bridge.global("console"), "error", [
                  @bridge.value("无法切换展屏全屏"),
                  v_error,
                ])
                |> ignore
              }
            }
          }
          @bridge.missing
        })
      })
      @bridge.call(@bridge.global("document"), "addEventListener", [
        @bridge.value("keydown"),
        @bridge.value((v_event : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_event, "key"),
                  @bridge.value("F11"),
                ),
              ),
            ) {
            return @bridge.missing
          }
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.call(v_event, "stopPropagation", []) |> ignore
          ({
            @bridge.invoke(v_set_fullscreen, [
              @bridge.value(!@bridge.truth(v_fullscreen)),
            ])
            |> ignore
            @bridge.missing
          })
          |> ignore
          @bridge.missing
        }),
        @bridge.value(true),
      ])
      |> ignore
      let v_ready : @bridge.V = @bridge.value(() => {
        let v_follow_title : Ref[@bridge.V] = Ref(@bridge.missing)
        ({
          @bridge.invoke(v_set_fullscreen, [@bridge.value(true)]) |> ignore
          @bridge.missing
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^\\/disp\\/?$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [@bridge.get(@bridge.global("location"), "pathname")],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let mut v_attempts : @bridge.V = @bridge.value(0)
        v_follow_title.val = @bridge.value(() => {
          @bridge.promise(() => {
            let v_images : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_topic : @bridge.V = @bridge.checked_method_if(
              @bridge.get(
                @bridge.checked_call(
                  @bridge.global("document"),
                  "querySelector",
                  [@bridge.value(".copy h1")],
                ),
                "textContent",
              ),
              "trim",
              [],
            )
            let v_works : @bridge.V = @bridge.get(
              @bridge.checked_method_if(
                @bridge.checked_call(
                  @bridge.global("document"),
                  "querySelector",
                  [@bridge.value(".carousel-cycle")],
                ),
                "querySelectorAll",
                [@bridge.value(".slide")],
              ),
              "length",
            )
            v_images.val = @bridge.checked_call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(@bridge.global("document"), "images"),
                  ]),
                ]),
              ),
              "filter",
              [
                @bridge.value((v_image : @bridge.V) => {
                  let v_bounds : @bridge.V = @bridge.call(
                    v_image,
                    "getBoundingClientRect",
                    [],
                  )
                  return @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(@bridge.get(v_bounds, "width"), () => {
                            @bridge.get(v_bounds, "height")
                          }),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(v_bounds, "right"),
                                @bridge.value(0),
                                ">",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_bounds, "bottom"),
                              @bridge.value(0),
                              ">",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_bounds, "left"),
                            @bridge.global("innerWidth"),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_bounds, "top"),
                          @bridge.global("innerHeight"),
                          "<",
                        ),
                      )
                    },
                  )
                }),
              ],
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(@bridge.and_then(v_topic, () => v_works), () => {
                    @bridge.get(v_images.val, "length")
                  }),
                  () => {
                    @bridge.checked_call(v_images.val, "every", [
                      @bridge.value((v_image : @bridge.V) => {
                        @bridge.and_then(@bridge.get(v_image, "complete"), () => {
                          @bridge.get(v_image, "naturalWidth")
                        })
                      }),
                    ])
                  },
                ),
              ) {
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(
                    @bridge.get(@bridge.global("window"), "lepusa"),
                    "invoke",
                    [
                      @bridge.value("window.setTitle"),
                      @bridge.object([
                        ("windowLabel", @bridge.value("main")),
                        (
                          "title",
                          @bridge.value(
                            "未来社区 · " + @bridge.text(v_topic) + "",
                          ),
                        ),
                      ]),
                    ],
                  ),
                  "catch",
                  [
                    @bridge.value((v_error : @bridge.V) => {
                      @bridge.call(@bridge.global("console"), "error", [
                        @bridge.value("无法更新展屏标题"),
                        v_error,
                      ])
                    }),
                  ],
                ),
              )
              |> ignore
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    {
                      v_attempts = @bridge.add(v_attempts, @bridge.value(1))
                      v_attempts
                    },
                    @bridge.value(100),
                    "<",
                  ),
                ),
              ) {
              @bridge.checked_invoke(@bridge.global("setTimeout"), [
                v_follow_title.val,
                @bridge.value(200),
              ])
              |> ignore
            }
            @bridge.missing
          })
        })
        ({
          @bridge.invoke(v_follow_title.val, []) |> ignore
          @bridge.missing
        })
        |> ignore
        let v_fingerprint : @bridge.V = @bridge.value((v_page : @bridge.V) => {
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.list([
              @bridge.get(v_page, "title"),
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.call(v_page, "querySelectorAll", [
                        @bridge.value(
                          "head link[rel=\"stylesheet\"],head script[src],.hero img",
                        ),
                      ]),
                    ]),
                  ]),
                ),
                "map",
                [
                  @bridge.value((v_node : @bridge.V) => {
                    @bridge.alternative(
                      @bridge.call(v_node, "getAttribute", [
                        @bridge.value("href"),
                      ]),
                      () => {
                        @bridge.call(v_node, "getAttribute", [
                          @bridge.value("src"),
                        ])
                      },
                    )
                  }),
                ],
              ),
              @bridge.get(
                @bridge.get(@bridge.get(v_page, "body"), "dataset"),
                "cover",
              ),
              @bridge.get(
                @bridge.get(@bridge.get(v_page, "body"), "dataset"),
                "theme",
              ),
              @bridge.get(
                @bridge.get(@bridge.get(v_page, "body"), "dataset"),
                "opensMs",
              ),
            ]),
          ])
        })
        let v_initial : @bridge.V = @bridge.invoke(v_fingerprint, [
          @bridge.global("document"),
        ])
        @bridge.invoke(@bridge.global("setInterval"), [
          @bridge.value(() => {
            @bridge.promise(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.checked_call(
                      @bridge.global("document"),
                      "querySelector",
                      [@bridge.value("dialog[open]")],
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(
                              @bridge.checked_call(
                                @bridge.global("document"),
                                "querySelector",
                                [@bridge.value(".display")],
                              ),
                              "dataset",
                            ),
                            "paused",
                          ),
                          @bridge.value("true"),
                        ),
                      )
                    },
                  ),
                ) {
                return @bridge.missing
              }
              let v_controller : @bridge.V = @bridge.checked_construct(
                @bridge.global("AbortController"),
                [],
              )
              let v_timeout : @bridge.V = @bridge.checked_invoke(
                @bridge.global("setTimeout"),
                [
                  @bridge.value(() => @bridge.call(v_controller, "abort", [])),
                  @bridge.value(10000),
                ],
              )
              {
                defer @bridge.checked_invoke(@bridge.global("clearTimeout"), [
                    v_timeout,
                  ])
                  |> ignore
                match
                  @bridge.attempt_async(() => {
                    let v_response : @bridge.V = @bridge.resolve(
                      @bridge.checked_invoke(@bridge.global("fetch"), [
                        @bridge.value("/disp/"),
                        @bridge.object([
                          ("cache", @bridge.value("no-store")),
                          ("credentials", @bridge.value("omit")),
                          ("signal", @bridge.get(v_controller, "signal")),
                        ]),
                      ]),
                    )
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_response, "ok")),
                        ),
                      ) {
                      return Some(@bridge.missing)
                    }
                    let v_latest : @bridge.V = @bridge.checked_call(
                      @bridge.checked_construct(@bridge.global("DOMParser"), []),
                      "parseFromString",
                      [
                        @bridge.resolve(
                          @bridge.checked_call(v_response, "text", []),
                        ),
                        @bridge.value("text/html"),
                      ],
                    )
                    if @bridge.truth(
                        @bridge.and_then(
                          @bridge.checked_call(v_latest, "querySelector", [
                            @bridge.value("#hero-art"),
                          ]),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.checked_invoke(v_fingerprint, [v_latest]),
                                v_initial,
                              ),
                            )
                          },
                        ),
                      ) {
                      @bridge.checked_call(
                        @bridge.global("location"),
                        "reload",
                        [],
                      )
                      |> ignore
                    }
                    None
                  }) {
                  Ok(Some(result)) => return result
                  Ok(None) => ()
                  Err(_) => ()
                }
              }
              @bridge.missing
            })
          }),
          @bridge.value(300000),
        ])
        |> ignore
        @bridge.missing
      })
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.global("document"), "readyState"),
              @bridge.value("loading"),
            ),
          ),
        ) {
        @bridge.call(@bridge.global("document"), "addEventListener", [
          @bridge.value("DOMContentLoaded"),
          v_ready,
          @bridge.object([("once", @bridge.value(true))]),
        ])
        |> ignore
      } else {
        @bridge.invoke(v_ready, []) |> ignore
      }
      @bridge.missing
    }),
    [],
  )
  |> ignore
  @bridge.object([])
}
