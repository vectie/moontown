///|
/// src/ui/coffee-display-app/app-init.test.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_setup : Ref[@bridge.V] = Ref(@bridge.missing)
    v_setup.val = @bridge.value((arg_0 : @bridge.V) => {
      let group_305 : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.object([])
      })
      let v_origin : @bridge.V = @bridge.defaulted(
        @bridge.get(group_305, "origin"),
        () => @bridge.value("https://suanli.kechuangfuwu.com:8443"),
      )
      let v_frame : @bridge.V = @bridge.defaulted(
        @bridge.get(group_305, "frame"),
        () => @bridge.value(false),
      )
      let v_loading : @bridge.V = @bridge.defaulted(
        @bridge.get(group_305, "loading"),
        () => @bridge.value(false),
      )
      let v_calls : @bridge.V = @bridge.list([])
      let v_listeners : @bridge.V = @bridge.object([])
      let v_timers : @bridge.V = @bridge.list([])
      let mut v_reloads : @bridge.V = @bridge.value(0)
      let mut v_fetches : @bridge.V = @bridge.value(0)
      let mut v_next : @bridge.V = @bridge.object([
        ("ok", @bridge.value(true)),
        ("version", @bridge.value("one")),
      ])
      let v_make_page : @bridge.V = @bridge.value((v_version : @bridge.V) => {
        let object_503 = @bridge.object([])
        @bridge.put(object_503, "title", @bridge.value("第四期")) |> ignore
        @bridge.put(
          object_503,
          "body",
          @bridge.object([
            ("dataset", @bridge.object([("cover", @bridge.value("winter"))])),
          ]),
        )
        |> ignore
        @bridge.put(
          object_503,
          "images",
          @bridge.list([
            @bridge.object([
              ("complete", @bridge.value(true)),
              ("naturalWidth", @bridge.value(1672)),
              (
                "getBoundingClientRect",
                @bridge.value(() => {
                  @bridge.object([
                    ("width", @bridge.value(1280)),
                    ("height", @bridge.value(720)),
                    ("right", @bridge.value(1280)),
                    ("bottom", @bridge.value(720)),
                    ("left", @bridge.value(0)),
                    ("top", @bridge.value(0)),
                  ])
                }),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          object_503,
          "stage",
          @bridge.object([
            ("dataset", @bridge.object([("paused", @bridge.value("false"))])),
          ]),
        )
        |> ignore
        @bridge.put(object_503, "dialog", @bridge.value(false)) |> ignore
        @bridge.put(
          object_503,
          "querySelectorAll",
          @bridge.value(() => {
            @bridge.list([
              @bridge.object([
                (
                  "getAttribute",
                  @bridge.value((v_name : @bridge.V) => {
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_name, @bridge.value("src")),
                        ),
                      ) {
                      @bridge.add(v_version, @bridge.value(".js"))
                    } else {
                      @bridge.null_value
                    }
                  }),
                ),
              ]),
            ])
          }),
        )
        |> ignore
        @bridge.put(
          object_503,
          "querySelector",
          @bridge.value((v_selector : @bridge.V) => {
            return if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_selector, @bridge.value(".copy h1")),
                ),
              ) {
              @bridge.object([("textContent", @bridge.value("把冬天泡开"))])
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_selector, @bridge.value(".carousel-cycle")),
                ),
              ) {
              @bridge.object([
                (
                  "querySelectorAll",
                  @bridge.value(() => {
                    @bridge.invoke(@bridge.global("Array"), [@bridge.value(18)])
                  }),
                ),
              ])
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_selector, @bridge.value("#hero-art")),
                ),
              ) {
              @bridge.object([])
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_selector, @bridge.value(".display")),
                ),
              ) {
              @bridge.get(object_503, "stage")
            } else if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(v_selector, @bridge.value("dialog[open]")),
                  ),
                  () => @bridge.get(object_503, "dialog"),
                ),
              ) {
              @bridge.object([])
            } else {
              @bridge.null_value
            }
          }),
        )
        |> ignore
        object_503
      })
      let v_document : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "assign",
        [
          @bridge.invoke(v_make_page, [@bridge.value("one")]),
          @bridge.object([
            (
              "readyState",
              if @bridge.truth(v_loading) {
                @bridge.value("loading")
              } else {
                @bridge.value("complete")
              },
            ),
            (
              "addEventListener",
              @bridge.value((v_name : @bridge.V, v_fn : @bridge.V) => {
                @bridge.put(v_listeners, @bridge.text(v_name), v_fn) |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ],
      )
      let v_window : @bridge.V = @bridge.object([
        (
          "lepusa",
          @bridge.object([
            (
              "invoke",
              @bridge.value((v_route : @bridge.V, v_payload : @bridge.V) => {
                @bridge.promise(() => {
                  @bridge.checked_call(v_calls, "push", [
                    @bridge.list([v_route, v_payload]),
                  ])
                  |> ignore
                  @bridge.missing
                })
              }),
            ),
          ]),
        ),
      ])
      @bridge.put(
        v_window,
        "top",
        if @bridge.truth(v_frame) {
          @bridge.object([])
        } else {
          v_window
        },
      )
      |> ignore
      let v_location : @bridge.V = @bridge.object([
        ("origin", v_origin),
        ("pathname", @bridge.value("/disp/")),
        (
          "reload",
          @bridge.value(() => {
            let prior = v_reloads
            ({
              v_reloads = @bridge.add(v_reloads, @bridge.value(1))
              v_reloads
            })
            |> ignore
            prior
          }),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "vm"), "runInNewContext", [
        v_source.val,
        @bridge.object([
          ("window", v_window),
          ("document", v_document),
          ("location", v_location),
          ("innerWidth", @bridge.value(1280)),
          ("innerHeight", @bridge.value(720)),
          ("console", @bridge.global("console")),
          ("AbortController", @bridge.global("AbortController")),
          ("setTimeout", @bridge.global("setTimeout")),
          ("clearTimeout", @bridge.global("clearTimeout")),
          (
            "setInterval",
            @bridge.value((v_fn : @bridge.V, v_ms : @bridge.V) => {
              @bridge.call(v_timers, "push", [@bridge.list([v_fn, v_ms])])
            }),
          ),
          (
            "fetch",
            @bridge.value(() => {
              @bridge.promise(() => {
                ({
                  let prior = v_fetches
                  ({
                    v_fetches = @bridge.add(v_fetches, @bridge.value(1))
                    v_fetches
                  })
                  |> ignore
                  prior
                })
                |> ignore
                return @bridge.object([
                  ("ok", @bridge.get(v_next, "ok")),
                  (
                    "text",
                    @bridge.value(() => {
                      @bridge.promise(() => @bridge.get(v_next, "version"))
                    }),
                  ),
                ])
              })
            }),
          ),
          (
            "DOMParser",
            @bridge.factory(_ => {
              let instance_1621 = @bridge.call(
                @bridge.global("Object"),
                "create",
                [@bridge.get(@bridge.global("Object"), "prototype")],
              )
              @bridge.put(
                instance_1621,
                "parseFromString",
                @bridge.value((v_text : @bridge.V) => {
                  return @bridge.invoke(v_make_page, [v_text])
                }),
              )
              |> ignore
              instance_1621
            }),
          ),
        ]),
      ])
      |> ignore
      return @bridge.object([
        ("calls", v_calls),
        ("listeners", v_listeners),
        ("timers", v_timers),
        ("document", v_document),
        (
          "setResponse",
          @bridge.value((v_r : @bridge.V) => {
            ({
              v_next = v_r
              v_next
            })
            |> ignore
            @bridge.missing
          }),
        ),
        ("reloads", @bridge.value(() => { return v_reloads })),
        ("fetches", @bridge.value(() => { return v_fetches })),
      ])
    })
    v_source.val = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_construct(@bridge.global("URL"), [
          @bridge.value("./app-init.js"),
          @bridge.get(@bridge.get(bindings, "meta"), "url"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    let v_flush : @bridge.V = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "resolve", []),
        )
        |> ignore
        @bridge.missing
      })
    })
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "native startup enters fullscreen, reflects the loaded topic and F11 toggles it",
      ),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_app : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
          @bridge.resolve(@bridge.checked_invoke(v_flush, [])) |> ignore
          let v_full : @bridge.V = @bridge.value(() => {
            @bridge.call(
              @bridge.call(@bridge.get(v_app, "calls"), "filter", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_1948 : @bridge.V = arg_0
                  let v_route : @bridge.V = @bridge.get(group_1948, "0")
                  @bridge.value(
                    @bridge.equal(
                      v_route,
                      @bridge.value("window.setFullscreen"),
                    ),
                  )
                }),
              ]),
              "map",
              [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_1995 : @bridge.V = arg_0
                  let v_p : @bridge.V = @bridge.get(group_1995, "1")
                  @bridge.get(v_p, "fullscreen")
                }),
              ],
            )
          })
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.checked_invoke(v_full, []),
            @bridge.list([@bridge.value(true)]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(@bridge.get(v_app, "calls"), "some", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_2076 : @bridge.V = arg_0
                let v_r : @bridge.V = @bridge.get(group_2076, "0")
                let v_p : @bridge.V = @bridge.get(group_2076, "1")
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(v_r, @bridge.value("window.setTitle")),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_p, "title"),
                        @bridge.value("未来社区 · 把冬天泡开"),
                      ),
                    )
                  },
                )
              }),
            ]),
          ])
          |> ignore
          let mut v_prevented : @bridge.V = @bridge.value(0)
          let v_event : @bridge.V = @bridge.object([
            ("key", @bridge.value("F11")),
            (
              "preventDefault",
              @bridge.value(() => {
                let prior = v_prevented
                ({
                  v_prevented = @bridge.add(v_prevented, @bridge.value(1))
                  v_prevented
                })
                |> ignore
                prior
              }),
            ),
            ("stopPropagation", @bridge.value(() => @bridge.missing)),
          ])
          @bridge.checked_call(@bridge.get(v_app, "listeners"), "keydown", [
            v_event,
          ])
          |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_flush, [])) |> ignore
          @bridge.checked_call(@bridge.get(v_app, "listeners"), "keydown", [
            v_event,
          ])
          |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_flush, [])) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.checked_invoke(v_full, []),
            @bridge.list([
              @bridge.value(true),
              @bridge.value(false),
              @bridge.value(true),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            v_prevented,
            @bridge.value(2),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(v_app, "timers"),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(1)),
            ),
            @bridge.value(300000),
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "untrusted origins and child frames never receive native window operations",
      ),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_app : Ref[@bridge.V] = Ref(@bridge.missing)
          for
            item_2525 in @bridge.entries(
              @bridge.list([
                @bridge.object([("origin", @bridge.value("https://other.test"))]),
                @bridge.object([("frame", @bridge.value(true))]),
              ]),
            ) {
            let v_options : @bridge.V = item_2525
            let v_app : @bridge.V = @bridge.checked_invoke(v_setup.val, [
              v_options,
            ])
            @bridge.resolve(@bridge.checked_invoke(v_flush, [])) |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_app, "calls"), "length"),
              @bridge.value(0),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(@bridge.get(v_app, "timers"), "length"),
              @bridge.value(0),
            ])
            |> ignore
          }
          v_app.val = @bridge.checked_invoke(v_setup.val, [
            @bridge.object([("loading", @bridge.value(true))]),
          ])
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(@bridge.get(v_app.val, "calls"), "length"),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(v_app.val, "listeners"),
            "DOMContentLoaded",
            [],
          )
          |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_flush, [])) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_app.val, "calls"),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.text(@bridge.value(1)),
              ),
              "fullscreen",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "poster updates retain the current release on errors and defer during pause or enlargement",
      ),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_app : @bridge.V = @bridge.checked_invoke(v_setup.val, [])
          @bridge.resolve(@bridge.checked_invoke(v_flush, [])) |> ignore
          let v_poll : @bridge.V = @bridge.get(
            @bridge.get(
              @bridge.get(v_app, "timers"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(0)),
          )
          @bridge.resolve(@bridge.checked_invoke(v_poll, [])) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_app, "reloads", []),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(v_app, "setResponse", [
            @bridge.object([
              ("ok", @bridge.value(false)),
              ("version", @bridge.value("two")),
            ]),
          ])
          |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_poll, [])) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_app, "reloads", []),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.checked_call(v_app, "setResponse", [
            @bridge.object([
              ("ok", @bridge.value(true)),
              ("version", @bridge.value("two")),
            ]),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.get(v_app, "document"), "stage"),
              "dataset",
            ),
            "paused",
            @bridge.value("true"),
          )
          |> ignore
          let v_before : @bridge.V = @bridge.checked_call(v_app, "fetches", [])
          @bridge.resolve(@bridge.checked_invoke(v_poll, [])) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_app, "fetches", []),
            v_before,
          ])
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.get(@bridge.get(v_app, "document"), "stage"),
              "dataset",
            ),
            "paused",
            @bridge.value("false"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_app, "document"),
            "dialog",
            @bridge.value(true),
          )
          |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_poll, [])) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_app, "reloads", []),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(v_app, "document"),
            "dialog",
            @bridge.value(false),
          )
          |> ignore
          @bridge.resolve(@bridge.checked_invoke(v_poll, [])) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_app, "reloads", []),
            @bridge.value(1),
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.object([])
  })
}
