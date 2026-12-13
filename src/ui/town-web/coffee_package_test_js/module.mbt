///|
/// src/ui/rabbita-town/coffee-package.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_root : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_listed_files : Ref[@bridge.V] = Ref(@bridge.missing)
  v_listed_files.val = @bridge.value((v_script : @bridge.V) => {
    @bridge.promise(() => {
      return @bridge.checked_construct(@bridge.global("Set"), [
        @bridge.checked_call(@bridge.global("JSON"), "parse", [
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                v_root.val,
                @bridge.value("scripts"),
                v_script,
              ]),
              @bridge.value("utf8"),
            ]),
          ),
        ]),
      ])
    })
  })
  v_root.val = @bridge.get(@bridge.get(bindings, "meta"), "dirname")
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "the full coffee ESM graph is shipped and required by production acceptance",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_assembled : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_listed_files.val, [
            @bridge.value("assemble-production-files.json"),
          ]),
        )
        let v_required : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_listed_files.val, [
            @bridge.value("verify-production-files.json"),
          ]),
        )
        let v_pending : @bridge.V = @bridge.list([
          @bridge.value("coffee-contest.js"),
        ])
        let v_visited : @bridge.V = @bridge.checked_construct(
          @bridge.global("Set"),
          [],
        )
        while @bridge.truth(@bridge.get(v_pending, "length")) {
          let v_file : @bridge.V = @bridge.checked_call(v_pending, "pop", [])
          if @bridge.truth(@bridge.checked_call(v_visited, "has", [v_file])) {
            continue
          }
          @bridge.checked_call(v_visited, "add", [v_file]) |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(v_assembled, "has", [v_file]),
            @bridge.value(
              "Production assembly omits " + @bridge.text(v_file) + "",
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(v_required, "has", [v_file]),
            @bridge.value(
              "Production acceptance omits " + @bridge.text(v_file) + "",
            ),
          ])
          |> ignore
          let v_source : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                v_root.val,
                v_file,
              ]),
              @bridge.value("utf8"),
            ]),
          )
          for
            item_958 in @bridge.entries(
              @bridge.checked_call(v_source, "matchAll", [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value(
                    "(?:\\bfrom\\s*|\\bimport\\s*\\(\\s*)['\"](\\.\\/[^'\"]+\\.js)['\"]",
                  ),
                  @bridge.value("g"),
                ]),
              ]),
            ) {
            let v_match : @bridge.V = item_958
            @bridge.checked_call(v_pending, "push", [
              @bridge.checked_call(
                @bridge.get(@bridge.get(bindings, "path"), "posix"),
                "normalize",
                [
                  @bridge.checked_call(
                    @bridge.get(@bridge.get(bindings, "path"), "posix"),
                    "join",
                    [
                      @bridge.checked_call(
                        @bridge.get(@bridge.get(bindings, "path"), "posix"),
                        "dirname",
                        [v_file],
                      ),
                      @bridge.get(v_match, @bridge.text(@bridge.value(1))),
                    ],
                  ),
                ],
              ),
            ])
            |> ignore
          }
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_visited, "has", [
            @bridge.value("coffee-share.js"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_visited, "has", [@bridge.value("coffee-qr.js")]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "coffee page image references survive a normal production asset build",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_html : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_root.val,
              @bridge.value("coffee-contest.html"),
            ]),
            @bridge.value("utf8"),
          ]),
        )
        let v_assets : @bridge.V = @bridge.checked_construct(
          @bridge.global("Set"),
          [
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "runtimeAssetPaths"),
                [
                  @bridge.checked_call(
                    @bridge.get(bindings, "path"),
                    "resolve",
                    [v_root.val, @bridge.value("../assets")],
                  ),
                ],
              ),
            ),
          ],
        )
        for
          item_1488 in @bridge.entries(
            @bridge.checked_call(v_html, "matchAll", [
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("src=['\"](coffee\\/[^'\"]+)['\"]"),
                @bridge.value("g"),
              ]),
            ]),
          ) {
          let v_match : @bridge.V = item_1488
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(v_assets, "has", [
              @bridge.get(v_match, @bridge.text(@bridge.value(1))),
            ]),
            @bridge.value(
              "Runtime asset list omits " +
              @bridge.text(@bridge.get(v_match, @bridge.text(@bridge.value(1)))) +
              "",
            ),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
