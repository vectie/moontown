///|
/// scripts/bake-town-wheel.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let group_167 : @bridge.V = @bridge.checked_call(
      @bridge.get(@bridge.global("process"), "argv"),
      "slice",
      [@bridge.value(2)],
    )
    let v_origin : @bridge.V = @bridge.get(group_167, "0")
    let v_library : @bridge.V = @bridge.get(group_167, "1")
    let v_mode : @bridge.V = @bridge.defaulted(@bridge.get(group_167, "2"), () => {
      @bridge.value("public")
    })
    let v_u : @bridge.V = @bridge.checked_construct(@bridge.global("URL"), [
      v_origin,
    ])
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.checked_call(
              @bridge.list([@bridge.value("public"), @bridge.value("frontier")]),
              "includes",
              [v_mode],
            ),
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_invoke(@bridge.global("Error"), [
          @bridge.value("Expected public or frontier"),
        ]),
      )
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.checked_call(
              @bridge.list([
                @bridge.value("127.0.0.1"),
                @bridge.value("localhost"),
              ]),
              "includes",
              [@bridge.get(v_u, "hostname")],
            ),
          ),
        ),
      ) {
      return @bridge.invalid(
        @bridge.checked_invoke(@bridge.global("Error"), [
          @bridge.value("Bake only the clean public preview"),
        ]),
      )
    }
    let group_432 : @bridge.V = @bridge.resolve(
      @bridge.invoke(@bridge.get(bindings, "load"), [
        @bridge.checked_invoke(@bridge.get(bindings, "pathToFileURL"), [
          v_library,
        ]),
      ]),
    )
    let v_chromium : @bridge.V = @bridge.get(group_432, "chromium")
    let v_browser : @bridge.V = @bridge.resolve(
      @bridge.checked_call(v_chromium, "launch", [
        @bridge.object([("channel", @bridge.value("chrome"))]),
      ]),
    )
    {
      let outcome = @bridge.attempt_async(() => {
        let v_p : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_out : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_take : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_save : Ref[@bridge.V] = Ref(@bridge.missing)
        v_take.val = @bridge.value((
          v_name : @bridge.V,
          v_x : @bridge.V,
          v_y : @bridge.V,
          v_z : @bridge.V,
          v_w : @bridge.V,
          v_h : @bridge.V,
        ) => {
          @bridge.promise(() => {
            @bridge.resolve(
              @bridge.checked_call(v_p.val, "setViewportSize", [
                @bridge.object([
                  ("width", v_w),
                  ("height", @bridge.add(v_h, @bridge.value(64))),
                ]),
              ]),
            )
            |> ignore
            let v_capture : @bridge.V = @bridge.get(
              @bridge.get(bindings, "probes"),
              "probe5",
            )
            @bridge.resolve(
              @bridge.checked_call(v_p.val, "evaluate", [
                v_capture,
                @bridge.object([("x", v_x), ("y", v_y), ("z", v_z)]),
              ]),
            )
            |> ignore
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_name, @bridge.value("overview"))),
              ) {
              @bridge.resolve(
                @bridge.checked_call(v_p.val, "waitForFunction", [
                  @bridge.get(@bridge.get(bindings, "probes"), "probe2"),
                ]),
              )
              |> ignore
            }
            let group_1126 : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_p.val, "evaluate", [
                v_capture,
                @bridge.object([("x", v_x), ("y", v_y), ("z", v_z)]),
              ]),
            )
            let v_cx : @bridge.V = @bridge.get(group_1126, "0")
            let v_cy : @bridge.V = @bridge.get(group_1126, "1")
            let v_cz : @bridge.V = @bridge.get(group_1126, "2")
            let v_bw : @bridge.V = @bridge.get(group_1126, "3")
            let v_bh : @bridge.V = @bridge.get(group_1126, "4")
            let v_cw : @bridge.V = @bridge.get(group_1126, "5")
            let v_ch : @bridge.V = @bridge.get(group_1126, "6")
            let v_data : @bridge.V = @bridge.get(group_1126, "7")
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(!@bridge.equal(v_cx, v_x)),
                            () => @bridge.value(!@bridge.equal(v_cy, v_y)),
                          ),
                          () => @bridge.value(!@bridge.equal(v_cz, v_z)),
                        ),
                        () => @bridge.value(!@bridge.equal(v_bw, v_w)),
                      ),
                      () => @bridge.value(!@bridge.equal(v_bh, v_h)),
                    ),
                    () => @bridge.value(!@bridge.equal(v_cw, v_w)),
                  ),
                  () => @bridge.value(!@bridge.equal(v_ch, v_h)),
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_invoke(@bridge.global("Error"), [
                  @bridge.add(
                    @bridge.value("Unregistered canvas "),
                    @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                      @bridge.object([
                        ("name", v_name),
                        ("cx", v_cx),
                        ("cy", v_cy),
                        ("cz", v_cz),
                        ("bw", v_bw),
                        ("bh", v_bh),
                        ("cw", v_cw),
                        ("ch", v_ch),
                        ("w", v_w),
                        ("h", v_h),
                      ]),
                    ]),
                  ),
                ]),
              )
            }
            if @bridge.truth(@bridge.value(!@bridge.truth(v_name))) {
              return v_data
            }
            @bridge.checked_invoke(v_save.val, [v_name, v_data]) |> ignore
            @bridge.missing
          })
        })
        v_save.val = @bridge.value((v_name : @bridge.V, v_data : @bridge.V) => {
          let v_prefix : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_mode, @bridge.value("frontier"))),
            ) {
            @bridge.value("frontier-wheel-")
          } else {
            @bridge.value("wheel-")
          }
          @bridge.call(@bridge.get(bindings, "fs"), "writeFileSync", [
            @bridge.add(
              @bridge.add(@bridge.add(v_out.val, v_prefix), v_name),
              @bridge.value(".webp"),
            ),
            @bridge.call(@bridge.global("Buffer"), "from", [
              @bridge.get(
                @bridge.call(v_data, "split", [@bridge.value(",")]),
                @bridge.text(@bridge.value(1)),
              ),
              @bridge.value("base64"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.global("console"), "log", [v_name]) |> ignore
          @bridge.missing
        })
        v_p.val = @bridge.resolve(
          @bridge.checked_call(v_browser, "newPage", [
            @bridge.object([
              (
                "viewport",
                @bridge.object([
                  ("width", @bridge.value(2048)),
                  ("height", @bridge.value(1536)),
                ]),
              ),
              ("deviceScaleFactor", @bridge.value(1)),
              ("reducedMotion", @bridge.value("reduce")),
            ]),
          ]),
        )
        @bridge.resolve(
          @bridge.checked_call(v_p.val, "addInitScript", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_p.val, "goto", [
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.add(
                  @bridge.value("?view=overview"),
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_mode, @bridge.value("frontier")),
                      ),
                    ) {
                    @bridge.value("&frontier=1")
                  } else {
                    @bridge.value("")
                  },
                ),
                v_u,
              ]),
              "href",
            ),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_call(v_p.val, "waitForFunction", [
            @bridge.get(@bridge.get(bindings, "probes"), "probe1"),
            @bridge.null_value,
            @bridge.object([("timeout", @bridge.value(90000))]),
          ]),
        )
        |> ignore
        v_out.val = @bridge.value(
          "src/ui/landmark-studio/web/town-projections/",
        )
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_mode, @bridge.value("frontier"))),
          ) {
          @bridge.resolve(
            @bridge.checked_call(v_p.val, "waitForFunction", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe3"),
            ]),
          )
          |> ignore
          let v_quadrants : @bridge.V = @bridge.list([])
          {
            let mut v_y : @bridge.V = @bridge.value(0)
            let mut first_1818 = true
            while true {
              if first_1818 {
                first_1818 = false
              } else {
                ({
                  let prior = v_y
                  ({
                    v_y = @bridge.add(v_y, @bridge.value(1))
                    v_y
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_y, @bridge.value(2), "<")),
                ) {
                break
              }
              let mut v_x : @bridge.V = @bridge.value(0)
              let mut first_1838 = true
              while true {
                if first_1838 {
                  first_1838 = false
                } else {
                  ({
                    let prior = v_x
                    ({
                      v_x = @bridge.add(v_x, @bridge.value(1))
                      v_x
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(@bridge.compare(v_x, @bridge.value(2), "<")),
                  ) {
                  break
                }
                @bridge.checked_call(v_quadrants, "push", [
                  @bridge.resolve(
                    @bridge.checked_invoke(v_take.val, [
                      @bridge.value(""),
                      @bridge.add(
                        @bridge.value(-@bridge.number(@bridge.value(14592))),
                        @bridge.value(
                          @bridge.number(@bridge.add(v_x, @bridge.value(0.5))) *
                          @bridge.number(@bridge.value(16384)),
                        ),
                      ),
                      @bridge.add(
                        @bridge.value(-@bridge.number(@bridge.value(9088))),
                        @bridge.value(
                          @bridge.number(@bridge.add(v_y, @bridge.value(0.5))) *
                          @bridge.number(@bridge.value(12288)),
                        ),
                      ),
                      @bridge.value(0.125),
                      @bridge.value(2048),
                      @bridge.value(1536),
                    ]),
                  ),
                ])
                |> ignore
              }
            }
          }
          let v_overview : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_p.val, "evaluate", [
              @bridge.get(@bridge.get(bindings, "probes"), "probe4"),
              v_quadrants,
            ]),
          )
          @bridge.checked_invoke(v_save.val, [
            @bridge.value("overview"),
            v_overview,
          ])
          |> ignore
        } else {
          @bridge.resolve(
            @bridge.checked_invoke(v_take.val, [
              @bridge.value("overview"),
              @bridge.value(1792),
              @bridge.value(3200),
              @bridge.value(0.0625),
              @bridge.value(2048),
              @bridge.value(1536),
            ]),
          )
          |> ignore
        }
        {
          let mut v_y : @bridge.V = @bridge.value(0)
          let mut first_2105 = true
          while true {
            if first_2105 {
              first_2105 = false
            } else {
              ({
                let prior = v_y
                ({
                  v_y = @bridge.add(v_y, @bridge.value(1))
                  v_y
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_y, @bridge.value(4), "<")),
              ) {
              break
            }
            let mut v_x : @bridge.V = @bridge.value(0)
            let mut first_2125 = true
            while true {
              if first_2125 {
                first_2125 = false
              } else {
                ({
                  let prior = v_x
                  ({
                    v_x = @bridge.add(v_x, @bridge.value(1))
                    v_x
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_x, @bridge.value(4), "<")),
                ) {
                break
              }
              @bridge.resolve(
                @bridge.checked_invoke(v_take.val, [
                  @bridge.add(@bridge.add(v_x, @bridge.value("-")), v_y),
                  @bridge.add(
                    @bridge.value(-@bridge.number(@bridge.value(6400))),
                    @bridge.value(
                      @bridge.number(@bridge.add(v_x, @bridge.value(0.5))) *
                      @bridge.number(@bridge.value(4096)),
                    ),
                  ),
                  @bridge.add(
                    @bridge.value(-@bridge.number(@bridge.value(4992))),
                    @bridge.value(
                      @bridge.number(@bridge.add(v_y, @bridge.value(0.5))) *
                      @bridge.number(@bridge.value(4096)),
                    ),
                  ),
                  @bridge.value(0.25),
                  @bridge.value(1024),
                  @bridge.value(1024),
                ]),
              )
              |> ignore
            }
          }
        }
        let v_signature : @bridge.V = @bridge.add(
          @bridge.value("src/ui/landmark-studio/"),
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_mode, @bridge.value("frontier"))),
            ) {
            @bridge.value("frontier-wheel-art-sources.json")
          } else {
            @bridge.value("wheel-art-sources.json")
          },
        )
        let v_inputs : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.checked_call(@bridge.get(bindings, "fs"), "readFileSync", [
              v_signature,
            ]),
          ],
        )
        for
          item_2392 in @bridge.entries(
            @bridge.checked_call(@bridge.global("Object"), "keys", [v_inputs]),
          ) {
          let v_path : @bridge.V = item_2392
          @bridge.put(
            v_inputs,
            @bridge.text(v_path),
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.checked_invoke(@bridge.get(bindings, "createHash"), [
                  @bridge.value("sha256"),
                ]),
                "update",
                [
                  @bridge.checked_call(
                    @bridge.get(bindings, "fs"),
                    "readFileSync",
                    [v_path],
                  ),
                ],
              ),
              "digest",
              [@bridge.value("hex")],
            ),
          )
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "fs"), "writeFileSync", [
          v_signature,
          @bridge.add(
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              v_inputs,
              @bridge.null_value,
              @bridge.value(2),
            ]),
            @bridge.value("\n"),
          ),
        ])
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
    @bridge.object([])
  })
}
