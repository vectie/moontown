///|
// Execute commands through the supported App.mount runtime. Fixtures keep
// their fetch/media mocks; no private framework command representation is used.
fn fixture_command_dom_begin(
  loader : @js.Value,
  mount : (String) -> Unit,
  on_frame : () -> Unit,
) -> () -> Unit {
  @bridge.invoke(
    @bridge.value((
      v_load : @bridge.V,
      v_mount : @bridge.V,
      v_on_frame : @bridge.V,
    ) => {
      let v_close : Ref[@bridge.V] = Ref(@bridge.missing)
      let group_36 : @bridge.V = @bridge.invoke(v_load, [@bridge.value("jsdom")])
      let v__j_s_d_o_m : @bridge.V = @bridge.get(group_36, "JSDOM")
      let v_dom : @bridge.V = @bridge.construct(v__j_s_d_o_m, [
        @bridge.value("<!doctype html><div id=\"command-fixture\"></div>"),
        @bridge.object([
          ("url", @bridge.value("http://localhost.test/")),
          ("pretendToBeVisual", @bridge.value(true)),
        ]),
      ])
      let v_win : @bridge.V = @bridge.get(v_dom, "window")
      let v_old_window : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "window",
      )
      let v_old_document : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "document",
      )
      if @bridge.truth(@bridge.get(v_old_window, "EventSource")) {
        @bridge.put(
          v_win,
          "EventSource",
          @bridge.get(v_old_window, "EventSource"),
        )
        |> ignore
      }
      let v_get : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(v_win, "document"), "getElementById"),
        "bind",
        [@bridge.get(v_win, "document")],
      )
      @bridge.put(
        @bridge.get(v_win, "document"),
        "getElementById",
        @bridge.value((v_id : @bridge.V) => {
          @bridge.alternative(
            @bridge.alternative(@bridge.invoke(v_get, [v_id]), () => {
              @bridge.method_if(v_old_document, "getElementById", [v_id])
            }),
            () => @bridge.null_value,
          )
        }),
      )
      |> ignore
      let v_names : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.construct(@bridge.global("Set"), [
              @bridge.list(
                @bridge.spread([
                  @bridge.list([@bridge.value("window")]),
                  @bridge.list([@bridge.value("document")]),
                  @bridge.list([@bridge.value("navigator")]),
                  @bridge.list([@bridge.value("location")]),
                  @bridge.list([@bridge.value("history")]),
                  @bridge.list([@bridge.value("Node")]),
                  @bridge.list([@bridge.value("Element")]),
                  @bridge.list([@bridge.value("HTMLElement")]),
                  @bridge.list([@bridge.value("SVGElement")]),
                  @bridge.list([@bridge.value("Event")]),
                  @bridge.list([@bridge.value("MouseEvent")]),
                  @bridge.list([@bridge.value("KeyboardEvent")]),
                  @bridge.list([@bridge.value("CustomEvent")]),
                  @bridge.list([@bridge.value("Text")]),
                  @bridge.list([@bridge.value("DocumentFragment")]),
                  @bridge.list([@bridge.value("MutationObserver")]),
                  @bridge.list([@bridge.value("requestAnimationFrame")]),
                  @bridge.list([@bridge.value("cancelAnimationFrame")]),
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(
                      @bridge.call(
                        @bridge.global("Object"),
                        "getOwnPropertyNames",
                        [v_win],
                      ),
                      "filter",
                      [
                        @bridge.value((v_n : @bridge.V) => {
                          @bridge.call(
                            @bridge.construct(@bridge.global("RegExp"), [
                              @bridge.value("^(HTML|SVG).+Element$"),
                              @bridge.value(""),
                            ]),
                            "test",
                            [v_n],
                          )
                        }),
                      ],
                    ),
                  ]),
                ]),
              ),
            ]),
          ]),
        ]),
      )
      let v_previous : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(v_names, "map", [
          @bridge.value((v_n : @bridge.V) => {
            @bridge.list([
              v_n,
              @bridge.call(
                @bridge.global("Object"),
                "getOwnPropertyDescriptor",
                [@bridge.global("globalThis"), v_n],
              ),
            ])
          }),
        ]),
      ])
      let v_old_flush : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__commandFixtureFlush",
      )
      let v_queue : @bridge.V = @bridge.list([])
      let v_frames : @bridge.V = @bridge.list([])
      let mut v_draining : @bridge.V = @bridge.value(false)
      @bridge.put(
        v_win,
        "queueMicrotask",
        @bridge.value((v_f : @bridge.V) => @bridge.call(v_queue, "push", [v_f])),
      )
      |> ignore
      @bridge.put(
        v_win,
        "requestAnimationFrame",
        @bridge.value((v_f : @bridge.V) => {
          @bridge.call(v_frames, "push", [v_f]) |> ignore
          return @bridge.get(v_frames, "length")
        }),
      )
      |> ignore
      @bridge.put(
        v_win,
        "cancelAnimationFrame",
        @bridge.value(() => @bridge.missing),
      )
      |> ignore
      for item_1224 in @bridge.entries(v_names) {
        let v_n : @bridge.V = item_1224
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          v_n,
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_n, @bridge.value("window"))),
                ) {
                v_win
              } else if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(v_n, @bridge.value("requestAnimationFrame")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          v_n,
                          @bridge.value("cancelAnimationFrame"),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.call(@bridge.get(v_win, @bridge.text(v_n)), "bind", [
                  v_win,
                ])
              } else {
                @bridge.get(v_win, @bridge.text(v_n))
              },
            ),
          ]),
        ])
        |> ignore
      }
      v_close.val = @bridge.value(() => {
        @bridge.call(@bridge.get(v_dom, "window"), "close", []) |> ignore
        for item_1462 in @bridge.entries(v_previous) {
          let group_1471 : @bridge.V = item_1462
          let v_n : @bridge.V = @bridge.get(group_1471, "0")
          let v_d : @bridge.V = @bridge.get(group_1471, "1")
          if @bridge.truth(v_d) {
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              v_n,
              v_d,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_n))
            |> ignore
          }
        }
        if @bridge.truth(v_old_flush) {
          @bridge.put(
            @bridge.global("globalThis"),
            "__commandFixtureFlush",
            v_old_flush,
          )
          |> ignore
        } else {
          @bridge.remove(@bridge.global("globalThis"), "__commandFixtureFlush")
          |> ignore
        }
        @bridge.missing
      })
      @bridge.put(
        @bridge.global("globalThis"),
        "__commandFixtureFlush",
        @bridge.value(() => {
          if @bridge.truth(v_draining) {
            return @bridge.missing
          }
          ({
            v_draining = @bridge.value(true)
            v_draining
          })
          |> ignore
          let mut v_steps : @bridge.V = @bridge.value(0)
          {
            let outcome = @bridge.attempt(() => {
              while @bridge.truth(
                      @bridge.alternative(@bridge.get(v_queue, "length"), () => {
                        @bridge.get(v_frames, "length")
                      }),
                    ) {
                if @bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        {
                          v_steps = @bridge.add(v_steps, @bridge.value(1))
                          v_steps
                        },
                        @bridge.value(1000),
                        ">",
                      ),
                    ),
                  ) {
                  return Some(
                    @bridge.throw_error(
                      @bridge.construct(@bridge.global("Error"), [
                        @bridge.value("Unbounded fixture command loop"),
                      ]),
                    ),
                  )
                }
                while @bridge.truth(@bridge.get(v_queue, "length")) {
                  @bridge.invoke(@bridge.call(v_queue, "shift", []), [])
                  |> ignore
                }
                if @bridge.truth(@bridge.get(v_frames, "length")) {
                  @bridge.invoke(v_on_frame, []) |> ignore
                  @bridge.invoke(@bridge.call(v_frames, "shift", []), [
                    @bridge.value(0),
                  ])
                  |> ignore
                }
              }
              None
            })
            ({
              v_draining = @bridge.value(false)
              v_draining
            })
            |> ignore
            match outcome {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => return @bridge.throw_error(failure)
            }
          }
          @bridge.missing
        }),
      )
      |> ignore
      match
        @bridge.attempt(() => {
          @bridge.invoke(v_mount, [@bridge.value("command-fixture")]) |> ignore
          @bridge.call(@bridge.global("globalThis"), "__commandFixtureFlush", [])
          |> ignore
          return Some(v_close.val)
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_e : @bridge.V = failure
          @bridge.invoke(v_close.val, []) |> ignore
          return @bridge.throw_error(v_e)
        }
      }
      @bridge.missing
    }),
    [@bridge.value(loader), @bridge.value(mount), @bridge.value(on_frame)],
  ).cast()
}

///|
fn fixture_command_flush() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.call(@bridge.global("globalThis"), "__commandFixtureFlush", [])
      }),
      [],
    ),
  )
}

///|
fn fixture_command_host(
  on_frame~ : () -> Unit = () => (),
) -> (&@cmd.Scheduler, () -> Unit) {
  let saved : Ref[&@cmd.Scheduler?] = Ref(None)
  let close = fixture_command_dom_begin(
    test_dom_loader(test_dom_package_path()),
    id => {
      @rabbita.new(() => {
        let (state, _) = @rabbita.create_state_with_init(
          init=_ => {
            (false, @cmd.custom_cmd(scheduler => saved.val = Some(scheduler)))
          },
          update=(state, _message : Unit, _emit) => (state, @cmd.none),
        )
        state.map(_ => @html.text(""))
      }).mount(id)
    },
    on_frame,
  )
  (saved.val.unwrap(), close)
}

///|
fn fixture_run_command(scheduler : &@cmd.Scheduler, command : @cmd.Cmd) -> Unit {
  scheduler.add(command)
  fixture_command_flush()
}
