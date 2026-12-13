///|
/// src/ui/rabbita-town/platform-base.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(
    @bridge.value(() => {
      let v_pathname : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_script : @bridge.V = @bridge.get(
        @bridge.global("document"),
        "currentScript",
      )
      v_pathname.val = if @bridge.truth(v_script) {
        @bridge.get(
          @bridge.construct(@bridge.global("URL"), [
            @bridge.get(v_script, "src"),
            @bridge.get(@bridge.global("location"), "href"),
          ]),
          "pathname",
        )
      } else {
        @bridge.value("")
      }
      let v_base : @bridge.V = if @bridge.truth(
          @bridge.call(v_pathname.val, "endsWith", [
            @bridge.value("/platform-base.js"),
          ]),
        ) {
        @bridge.call(v_pathname.val, "slice", [
          @bridge.value(0),
          @bridge.value(
            -@bridge.number(
              @bridge.get(@bridge.value("/platform-base.js"), "length"),
            ),
          ),
        ])
      } else {
        @bridge.value("")
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_base))) {
        return @bridge.missing
      }
      let v_scope : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__MOONTOWN_ACCOUNT_SCOPE",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_base, @bridge.value("/town"))),
              () => {
                @bridge.value(@bridge.equal(v_base, @bridge.value("/moontown")))
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(v_base, @bridge.value("/moontown/workspace")),
              )
            },
          ),
        ) {
        let v_public_scope : @bridge.V = @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__MOONTOWN_PUBLIC_PLATFORM",
              ),
              @bridge.value(true),
            ),
          ),
          () => {
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_scope, @bridge.value("public"))),
              () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^account-[a-f0-9]{64}$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_scope],
                )
              },
            )
          },
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(v_scope)),
                  @bridge.value("string"),
                ),
              ),
              () => {
                @bridge.and_then(
                  @bridge.value(!@bridge.truth(v_public_scope)),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("^webide-[a-f0-9]{64}$"),
                            @bridge.value(""),
                          ]),
                          "test",
                          [v_scope],
                        ),
                      ),
                    )
                  },
                )
              },
            ),
          ) {
          @bridge.put(
            @bridge.global("globalThis"),
            "__MOONTOWN_SCOPE_READY",
            @bridge.value(false),
          )
          |> ignore
          return @bridge.missing
        }
        let v_prefix : @bridge.V = @bridge.value(
          "moontown:" + @bridge.text(v_scope) + ":",
        )
        let v_scoped_storage : @bridge.V = @bridge.value((v_storage : @bridge.V) => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_storage))) {
            return @bridge.null_value
          }
          let v_keys : @bridge.V = @bridge.value(() => {
            let v_result : @bridge.V = @bridge.list([])
            {
              let mut v_i : @bridge.V = @bridge.value(0)
              let mut first_1255 = true
              while true {
                if first_1255 {
                  first_1255 = false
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
                    @bridge.value(
                      @bridge.compare(
                        v_i,
                        @bridge.get(v_storage, "length"),
                        "<",
                      ),
                    ),
                  ) {
                  break
                }
                let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
                v_key.val = @bridge.call(v_storage, "key", [v_i])
                if @bridge.truth(
                    @bridge.method_if(v_key.val, "startsWith", [v_prefix]),
                  ) {
                  @bridge.call(v_result, "push", [
                    @bridge.call(v_key.val, "slice", [
                      @bridge.get(v_prefix, "length"),
                    ]),
                  ])
                  |> ignore
                }
              }
            }
            return v_result
          })
          return {
            let object_1465 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              object_1465,
              @bridge.value("length"),
              @bridge.object([
                (
                  "get",
                  @bridge.value(() => {
                    return @bridge.get(@bridge.invoke(v_keys, []), "length")
                  }),
                ),
                ("configurable", @bridge.value(true)),
                ("enumerable", @bridge.value(true)),
              ]),
            ])
            |> ignore
            @bridge.put(
              object_1465,
              "key",
              @bridge.value((v_index : @bridge.V) => {
                return @bridge.or_else(
                  @bridge.get(@bridge.invoke(v_keys, []), @bridge.text(v_index)),
                  () => @bridge.null_value,
                )
              }),
            )
            |> ignore
            @bridge.put(
              object_1465,
              "getItem",
              @bridge.value((v_key : @bridge.V) => {
                return @bridge.call(v_storage, "getItem", [
                  @bridge.add(
                    v_prefix,
                    @bridge.invoke(@bridge.global("String"), [v_key]),
                  ),
                ])
              }),
            )
            |> ignore
            @bridge.put(
              object_1465,
              "setItem",
              @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                @bridge.call(v_storage, "setItem", [
                  @bridge.add(
                    v_prefix,
                    @bridge.invoke(@bridge.global("String"), [v_key]),
                  ),
                  @bridge.invoke(@bridge.global("String"), [v_value]),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              object_1465,
              "removeItem",
              @bridge.value((v_key : @bridge.V) => {
                @bridge.call(v_storage, "removeItem", [
                  @bridge.add(
                    v_prefix,
                    @bridge.invoke(@bridge.global("String"), [v_key]),
                  ),
                ])
                |> ignore
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.put(
              object_1465,
              "clear",
              @bridge.value(() => {
                for item_1812 in @bridge.entries(@bridge.invoke(v_keys, [])) {
                  let v_key : @bridge.V = item_1812
                  @bridge.call(v_storage, "removeItem", [
                    @bridge.add(v_prefix, v_key),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            )
            |> ignore
            object_1465
          }
        })
        match
          @bridge.attempt(() => {
            let v_local : @bridge.V = @bridge.invoke(v_scoped_storage, [
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
            ])
            let v_session : @bridge.V = @bridge.invoke(v_scoped_storage, [
              @bridge.get(@bridge.global("globalThis"), "sessionStorage"),
            ])
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              @bridge.value("localStorage"),
              @bridge.object([
                ("configurable", @bridge.value(true)),
                ("get", @bridge.value(() => { return v_local })),
              ]),
            ])
            |> ignore
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              @bridge.value("sessionStorage"),
              @bridge.object([
                ("configurable", @bridge.value(true)),
                ("get", @bridge.value(() => { return v_session })),
              ]),
            ])
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "__MOONTOWN_SCOPE_READY",
              @bridge.value(true),
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => {
            @bridge.put(
              @bridge.global("globalThis"),
              "__MOONTOWN_SCOPE_READY",
              @bridge.value(false),
            )
            |> ignore
            return @bridge.missing
          }
        }
      }
      let v_other_products : @bridge.V = @bridge.list([
        @bridge.value("/disp"),
        @bridge.value("/mana"),
        @bridge.value("/user"),
        @bridge.value("/docs"),
        @bridge.value("/moondesk"),
        @bridge.value("/comfyui"),
        @bridge.value("/moonrobo"),
      ])
      let v_shared_neighborhood_paths : @bridge.V = @bridge.construct(
        @bridge.global("Set"),
        [
          @bridge.list([
            @bridge.value("/moontown/api/neighborhood/public"),
            @bridge.value("/moontown/api/neighborhood/mine"),
            @bridge.value("/moontown/api/neighborhood/actions"),
          ]),
        ],
      )
      let v_rewrite : @bridge.V = @bridge.value((v_input : @bridge.V) => {
        let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          v_input,
          @bridge.get(@bridge.global("location"), "href"),
        ])
        let v_same_origin : @bridge.V = @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_url, "host"),
              @bridge.get(@bridge.global("location"), "host"),
            ),
          ),
          () => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_url, "protocol"),
                    @bridge.get(@bridge.global("location"), "protocol"),
                  ),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.global("location"), "protocol"),
                        @bridge.value("https:"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_url, "protocol"),
                          @bridge.value("wss:"),
                        ),
                      )
                    },
                  )
                },
              ),
              () => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.global("location"), "protocol"),
                      @bridge.value("http:"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_url, "protocol"),
                        @bridge.value("ws:"),
                      ),
                    )
                  },
                )
              },
            )
          },
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_same_origin)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_url, "pathname"), "startsWith", [
                    @bridge.value("/"),
                  ]),
                ),
              )
            }),
          ) {
          return v_input
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(v_base, @bridge.value("/moontown/workspace")),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_url, "pathname"),
                    @bridge.value(
                      "" + @bridge.text(v_base) + "/coffee-contest.html",
                    ),
                  ),
                )
              },
            ),
          ) {
          @bridge.put(
            v_url,
            "pathname",
            @bridge.value("/moontown/coffee-contest.html"),
          )
          |> ignore
          return @bridge.get(v_url, "href")
        }
        if @bridge.truth(
            @bridge.call(v_shared_neighborhood_paths, "has", [
              @bridge.get(v_url, "pathname"),
            ]),
          ) {
          return v_input
        }
        if @bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^\\/coffee-week0[1234](?:\\/|$)"),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.get(v_url, "pathname")],
            ),
          ) {
          return v_input
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(@bridge.get(v_url, "pathname"), v_base),
              ),
              () => {
                @bridge.call(@bridge.get(v_url, "pathname"), "startsWith", [
                  @bridge.value("" + @bridge.text(v_base) + "/"),
                ])
              },
            ),
          ) {
          return v_input
        }
        if @bridge.truth(
            @bridge.call(v_other_products, "some", [
              @bridge.value((v_prefix : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_url, "pathname"), v_prefix),
                  ),
                  () => {
                    @bridge.call(@bridge.get(v_url, "pathname"), "startsWith", [
                      @bridge.value("" + @bridge.text(v_prefix) + "/"),
                    ])
                  },
                )
              }),
            ]),
          ) {
          return v_input
        }
        @bridge.put(
          v_url,
          "pathname",
          @bridge.value(
            "" +
            @bridge.text(v_base) +
            "" +
            @bridge.text(@bridge.get(v_url, "pathname")) +
            "",
          ),
        )
        |> ignore
        return @bridge.get(v_url, "href")
      })
      let v_original_fetch : @bridge.V = @bridge.call(
        @bridge.get(@bridge.global("globalThis"), "fetch"),
        "bind",
        [@bridge.global("globalThis")],
      )
      @bridge.put(
        @bridge.global("globalThis"),
        "fetch",
        @bridge.value((v_input : @bridge.V, v_init : @bridge.V) => {
          if @bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("Request"), "prototype"),
                "isPrototypeOf",
                [v_input],
              ),
            ) {
            let v_target : @bridge.V = @bridge.invoke(v_rewrite, [
              @bridge.get(v_input, "url"),
            ])
            return @bridge.invoke(v_original_fetch, [
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(v_target, @bridge.get(v_input, "url")),
                  ),
                ) {
                v_input
              } else {
                @bridge.construct(@bridge.global("Request"), [v_target, v_input])
              },
              v_init,
            ])
          }
          return @bridge.invoke(v_original_fetch, [
            @bridge.invoke(v_rewrite, [v_input]),
            v_init,
          ])
        }),
      )
      |> ignore
      let v__native_web_socket : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "WebSocket",
      )
      if @bridge.truth(v__native_web_socket) {
        @bridge.put(
          @bridge.global("globalThis"),
          "WebSocket",
          @bridge.subclass(
            v__native_web_socket,
            @bridge.value((v_url : @bridge.V, v_protocols : @bridge.V) => {
              @bridge.list([@bridge.invoke(v_rewrite, [v_url]), v_protocols])
            }),
          ),
        )
        |> ignore
      }
      let v__native_event_source : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "EventSource",
      )
      if @bridge.truth(v__native_event_source) {
        @bridge.put(
          @bridge.global("globalThis"),
          "EventSource",
          @bridge.subclass(
            v__native_event_source,
            @bridge.value((v_url : @bridge.V, v_options : @bridge.V) => {
              @bridge.list([@bridge.invoke(v_rewrite, [v_url]), v_options])
            }),
          ),
        )
        |> ignore
      }
      let v_url_attributes : @bridge.V = @bridge.construct(
        @bridge.global("Set"),
        [
          @bridge.list([
            @bridge.value("href"),
            @bridge.value("src"),
            @bridge.value("action"),
            @bridge.value("poster"),
          ]),
        ],
      )
      let v_original_set_attribute : @bridge.V = @bridge.get(
        @bridge.get(@bridge.global("Element"), "prototype"),
        "setAttribute",
      )
      @bridge.put(
        @bridge.get(@bridge.global("Element"), "prototype"),
        "setAttribute",
        @bridge.bind_method(context_4961 => {
          @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
            return @bridge.call(v_original_set_attribute, "call", [
              context_4961,
              v_name,
              if @bridge.truth(
                  @bridge.call(v_url_attributes, "has", [
                    @bridge.call(
                      @bridge.invoke(@bridge.global("String"), [v_name]),
                      "toLowerCase",
                      [],
                    ),
                  ]),
                ) {
                @bridge.invoke(v_rewrite, [
                  @bridge.invoke(@bridge.global("String"), [v_value]),
                ])
              } else {
                v_value
              },
            ])
          })
        }),
      )
      |> ignore
      for
        item_5146 in @bridge.entries(
          @bridge.list([
            @bridge.list([
              @bridge.get(@bridge.global("globalThis"), "HTMLAnchorElement"),
              @bridge.value("href"),
            ]),
            @bridge.list([
              @bridge.get(@bridge.global("globalThis"), "HTMLImageElement"),
              @bridge.value("src"),
            ]),
            @bridge.list([
              @bridge.get(@bridge.global("globalThis"), "HTMLIFrameElement"),
              @bridge.value("src"),
            ]),
            @bridge.list([
              @bridge.get(@bridge.global("globalThis"), "HTMLFormElement"),
              @bridge.value("action"),
            ]),
          ]),
        ) {
        let group_5157 : @bridge.V = item_5146
        let v_constructor : @bridge.V = @bridge.get(group_5157, "0")
        let v_property : @bridge.V = @bridge.get(group_5157, "1")
        if @bridge.truth(@bridge.value(!@bridge.truth(v_constructor))) {
          continue
        }
        let v_descriptor : @bridge.V = @bridge.call(
          @bridge.global("Object"),
          "getOwnPropertyDescriptor",
          [@bridge.get(v_constructor, "prototype"), v_property],
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_descriptor, "set"))),
          ) {
          continue
        }
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.get(v_constructor, "prototype"),
          v_property,
          {
            let object_5579 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_5579, v_descriptor,
            ])
            |> ignore
            @bridge.put(
              object_5579,
              "set",
              @bridge.bind_method(context_5611 => {
                @bridge.value((v_value : @bridge.V) => {
                  @bridge.call(@bridge.get(v_descriptor, "set"), "call", [
                    context_5611,
                    @bridge.invoke(v_rewrite, [
                      @bridge.invoke(@bridge.global("String"), [v_value]),
                    ]),
                  ])
                  |> ignore
                  @bridge.missing
                })
              }),
            )
            |> ignore
            object_5579
          },
        ])
        |> ignore
      }
      @bridge.put(@bridge.global("globalThis"), "__MOONTOWN_BASE_PATH", v_base)
      |> ignore
      @bridge.missing
    }),
    [],
  )
  |> ignore
  @bridge.object([])
}
