///|
/// scripts/export-fab-moonmold.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_require : @bridge.V = @bridge.invoke(
    @bridge.get(bindings, "loadRequires"),
    [@bridge.get(@bridge.get(bindings, "meta"), "url")],
  )
  let v_assert : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:assert/strict"),
  ])
  let group_211 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "PLAYWRIGHT_MODULE",
      ),
      () => @bridge.value("playwright"),
    ),
  ])
  let v_chromium : @bridge.V = @bridge.get(group_211, "chromium")
  let v_fs : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:fs/promises"),
  ])
  let v_path : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:path"),
  ])
  let group_346 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:child_process"),
  ])
  let v_exec_file_sync : @bridge.V = @bridge.get(group_346, "execFileSync")
  let group_398 : @bridge.V = @bridge.invoke(v_require, [
    @bridge.value("node:crypto"),
  ])
  let v_create_hash : @bridge.V = @bridge.get(group_398, "createHash")
  let v_base : @bridge.V = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("process"), "env"), "FAB_URL"),
    () => @bridge.value("http://127.0.0.1:17880/landmark-studio/fab.html"),
  )
  let v_output : @bridge.V = @bridge.call(v_path, "resolve", [
    @bridge.alternative(
      @bridge.get(@bridge.get(@bridge.global("process"), "env"), "FAB_EXPORT"),
      () => @bridge.value("output/fab-factory-moonmold"),
    ),
  ])
  let v_moonmold : @bridge.V = @bridge.call(v_path, "resolve", [
    @bridge.alternative(
      @bridge.get(
        @bridge.get(@bridge.global("process"), "env"),
        "MOONMOLD_ROOT",
      ),
      () => @bridge.value("../moonmold"),
    ),
  ])
  @bridge.call(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_browser : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_chromium, "launch", [
              @bridge.object([("channel", @bridge.value("chrome"))]),
            ]),
          )
          let mut v_files : @bridge.V = @bridge.missing
          {
            let outcome = @bridge.attempt_async(() => {
              let v_page : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_browser, "newPage", [
                  @bridge.object([("reducedMotion", @bridge.value("reduce"))]),
                ]),
              )
              @bridge.resolve(@bridge.checked_call(v_page, "goto", [v_base]))
              |> ignore
              ({
                v_files = @bridge.resolve(
                  @bridge.checked_call(v_page, "evaluate", [
                    @bridge.get(@bridge.get(bindings, "probes"), "probe0"),
                  ]),
                )
                v_files
              })
              |> ignore
              None
            })
            @bridge.resolve(@bridge.checked_call(v_browser, "close", []))
            |> ignore
            match outcome {
              Ok(_) => ()
              Err(cause) => @bridge.throw_error(cause) |> ignore
            }
          }
          @bridge.resolve(
            @bridge.checked_call(v_fs, "mkdir", [
              v_output,
              @bridge.object([("recursive", @bridge.value(true))]),
            ]),
          )
          |> ignore
          let v_manifest : @bridge.V = @bridge.list([])
          for item_1000 in @bridge.entries(v_files) {
            let group_1010 : @bridge.V = item_1000
            let v_name : @bridge.V = @bridge.get(group_1010, "name")
            let v_geometry : @bridge.V = @bridge.get(group_1010, "geometry")
            let v_expected : @bridge.V = @bridge.omit(group_1010, [
              "name", "geometry",
            ])
            let v_bytes : @bridge.V = @bridge.checked_call(
              @bridge.global("Buffer"),
              "from",
              [v_geometry],
            )
            let v_file : @bridge.V = @bridge.checked_call(v_path, "join", [
              v_output,
              @bridge.add(v_name, @bridge.value(".glb")),
            ])
            let v_layout : @bridge.V = @bridge.checked_call(v_path, "join", [
              v_output,
              @bridge.add(v_name, @bridge.value(".layout.json")),
            ])
            @bridge.resolve(
              @bridge.checked_call(v_fs, "writeFile", [
                v_file,
                v_bytes,
                @bridge.object([("flag", @bridge.value("wx"))]),
              ]),
            )
            |> ignore
            @bridge.checked_invoke(v_exec_file_sync, [
              @bridge.get(@bridge.global("process"), "execPath"),
              @bridge.list([
                @bridge.value("bin/moonmold-reference-glb-import.mjs"),
                @bridge.value("--input"),
                v_file,
                @bridge.value("--name"),
                v_name,
                @bridge.value("--output"),
                v_layout,
              ]),
              @bridge.object([
                ("cwd", v_moonmold),
                ("stdio", @bridge.value("inherit")),
              ]),
            ])
            |> ignore
            let v_saved : @bridge.V = @bridge.checked_call(
              @bridge.global("JSON"),
              "parse",
              [
                @bridge.resolve(
                  @bridge.checked_call(v_fs, "readFile", [
                    v_layout,
                    @bridge.value("utf8"),
                  ]),
                ),
              ],
            )
            @bridge.checked_call(v_assert, "equal", [
              @bridge.get(@bridge.get(v_saved, "instances"), "length"),
              @bridge.get(@bridge.get(v_expected, "nodes"), "length"),
            ])
            |> ignore
            @bridge.checked_call(v_manifest, "push", [
              {
                let object_1534 = @bridge.object([])
                @bridge.put(
                  object_1534,
                  "file",
                  @bridge.add(v_name, @bridge.value(".glb")),
                )
                |> ignore
                @bridge.put(
                  object_1534,
                  "layout",
                  @bridge.add(v_name, @bridge.value(".layout.json")),
                )
                |> ignore
                @bridge.put(
                  object_1534,
                  "bytes",
                  @bridge.get(v_bytes, "length"),
                )
                |> ignore
                @bridge.put(
                  object_1534,
                  "sha256",
                  @bridge.checked_call(
                    @bridge.checked_call(
                      @bridge.checked_invoke(v_create_hash, [
                        @bridge.value("sha256"),
                      ]),
                      "update",
                      [v_bytes],
                    ),
                    "digest",
                    [@bridge.value("hex")],
                  ),
                )
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_1534, v_expected,
                ])
                |> ignore
                object_1534
              },
            ])
            |> ignore
            @bridge.checked_call(@bridge.global("console"), "log", [
              v_name,
              @bridge.add(
                @bridge.get(@bridge.get(v_expected, "nodes"), "length"),
                @bridge.value(" placements"),
              ),
              @bridge.add(
                @bridge.get(v_expected, "triangles"),
                @bridge.value(" triangles"),
              ),
              @bridge.add(
                @bridge.get(v_bytes, "length"),
                @bridge.value(" bytes"),
              ),
            ])
            |> ignore
          }
          @bridge.resolve(
            @bridge.checked_call(v_fs, "writeFile", [
              @bridge.checked_call(v_path, "join", [
                v_output,
                @bridge.value("manifest.json"),
              ]),
              @bridge.add(
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("units", @bridge.value("m")),
                    ("frame", @bridge.value("glTF Y-up")),
                    (
                      "scope",
                      @bridge.value(
                        "Illustrative static reference geometry. MoonMold converts to Z-up millimeters.",
                      ),
                    ),
                    ("files", v_manifest),
                  ]),
                  @bridge.null_value,
                  @bridge.value(2),
                ]),
                @bridge.value("\n"),
              ),
              @bridge.object([("flag", @bridge.value("wx"))]),
            ]),
          )
          |> ignore
          @bridge.missing
        })
      }),
      [],
    ),
    "catch",
    [
      @bridge.value((v_err : @bridge.V) => {
        @bridge.call(@bridge.global("console"), "error", [v_err]) |> ignore
        @bridge.put(@bridge.global("process"), "exitCode", @bridge.value(1))
        |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.object([])
}
