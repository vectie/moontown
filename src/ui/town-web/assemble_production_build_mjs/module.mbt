///|
/// src/ui/rabbita-town/scripts/assemble-production-build.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_frontend_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_asset_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dist_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_staging_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_compiled_main_path : Ref[@bridge.V] = Ref(@bridge.missing)
    let v__b_r_o_w_s_e_r__f_i_l_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_copy_required_file : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_files_under : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_file_digest : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_write_asset_manifest : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_assemble : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
    v_copy_required_file.val = @bridge.value((
      v_source_path : @bridge.V,
      v_relative_path : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_source_stat : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "stat"), [v_source_path]),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.checked_call(v_source_stat, "isFile", [])),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.value(
                "Required product input is not a file: " +
                @bridge.text(v_source_path) +
                "",
              ),
            ]),
          )
        }
        let v_target_path : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "join",
          [v_staging_root.val, v_relative_path],
        )
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "dirname", [
              v_target_path,
            ]),
            @bridge.object([("recursive", @bridge.value(true))]),
          ]),
        )
        |> ignore
        let relative = @bridge.text(v_relative_path)
        if (
            relative.has_prefix("landmark-studio/equipment") &&
            relative.has_suffix(".js")
          ) ||
          @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  v_relative_path,
                  @bridge.value("communication-hall.js"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    v_relative_path,
                    @bridge.value("communication-hall-replay.js"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            v_target_path,
            @bridge.checked_invoke(@bridge.get(bindings, "compact"), [
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  v_source_path,
                  @bridge.value("utf8"),
                ]),
              ),
            ]),
          ])
        }
        if relative.has_prefix("tilemap/") && relative.has_suffix(".png") {
          let input = @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              v_source_path,
            ]),
          )
          return @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            v_target_path,
            pack_png(input, @bridge.get(bindings, "zlib")),
          ])
        }
        if relative.has_suffix(".js") {
          let v_code : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              v_source_path,
              @bridge.value("utf8"),
            ]),
          )
          if @bridge.truth(
              @bridge.checked_call(v_code, "startsWith", [
                @bridge.value("// Generated from src/ui/town-web/"),
              ]),
            ) {
            let v_module : @bridge.V = @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(
                  @bridge.list([
                    @bridge.value("platform-base.js"),
                    @bridge.value("platform-scope.js"),
                    @bridge.value("performance-probe.js"),
                    @bridge.value("viewport.js"),
                  ]),
                  "includes",
                  [v_relative_path],
                ),
              ),
            )
            return @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
              v_target_path,
              @bridge.get(
                @bridge.checked_invoke(@bridge.get(bindings, "transformSync"), [
                  v_code,
                  @bridge.object([
                    ("minify", @bridge.value(true)),
                    ("charset", @bridge.value("utf8")),
                    ("target", @bridge.value("es2022")),
                    (
                      "format",
                      if @bridge.truth(v_module) {
                        @bridge.value("esm")
                      } else {
                        @bridge.value("iife")
                      },
                    ),
                    ("legalComments", @bridge.value("inline")),
                  ]),
                ]),
                "code",
              ),
            ])
          }
        }
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "copyFile"), [
            v_source_path, v_target_path,
          ]),
        )
        |> ignore
        @bridge.missing
      })
    })
    v_files_under.val = @bridge.value((v_root : @bridge.V, arg_1 : @bridge.V) => {
      @bridge.promise(() => {
        let v_relative_directory : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value("")
        })
        let v_entries : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readdir"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_root, v_relative_directory,
            ]),
            @bridge.object([("withFileTypes", @bridge.value(true))]),
          ]),
        )
        let v_files : @bridge.V = @bridge.list([])
        for
          item_2185 in @bridge.entries(
            @bridge.checked_call(v_entries, "sort", [
              @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
                @bridge.call(@bridge.get(v_left, "name"), "localeCompare", [
                  @bridge.get(v_right, "name"),
                ])
              }),
            ]),
          ) {
          let v_entry : @bridge.V = item_2185
          let v_relative_path : @bridge.V = @bridge.checked_call(
            @bridge.get(@bridge.get(bindings, "path"), "posix"),
            "join",
            [v_relative_directory, @bridge.get(v_entry, "name")],
          )
          if @bridge.truth(@bridge.checked_call(v_entry, "isDirectory", [])) {
            @bridge.checked_call(
              v_files,
              "push",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.resolve(
                    @bridge.checked_invoke(v_files_under.val, [
                      v_root, v_relative_path,
                    ]),
                  ),
                ]),
              ]),
            )
            |> ignore
          } else if @bridge.truth(@bridge.checked_call(v_entry, "isFile", [])) {
            @bridge.checked_call(v_files, "push", [v_relative_path]) |> ignore
          }
        }
        return v_files
      })
    })
    v_file_digest.val = @bridge.value((v_file_path : @bridge.V) => {
      @bridge.promise(() => {
        return @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_invoke(@bridge.get(bindings, "createHash"), [
              @bridge.value("sha256"),
            ]),
            "update",
            [
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  v_file_path,
                ]),
              ),
            ],
          ),
          "digest",
          [@bridge.value("hex")],
        )
      })
    })
    v_write_asset_manifest.val = @bridge.value(() => {
      @bridge.promise(() => {
        let v_paths : @bridge.V = @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_invoke(v_files_under.val, [v_staging_root.val]),
          ),
          "sort",
          [],
        )
        let v_files : @bridge.V = @bridge.list([])
        for item_2764 in @bridge.entries(v_paths) {
          let v_relative_path : @bridge.V = item_2764
          let v_file_path : @bridge.V = @bridge.checked_call(
            @bridge.get(bindings, "path"),
            "join",
            [v_staging_root.val, v_relative_path],
          )
          // Precompress the largest route bundles at build time. Check the
          // decoded bytes before publishing either the size or digest.
          let relative = @bridge.text(v_relative_path)
          if relative.has_suffix(".js.gz") &&
            (
              relative.has_prefix("landmark-studio/equipment") ||
              relative == "main.js.gz"
            ) {
            let path = @bridge.text(v_file_path)
            let source = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.value(path[:path.length() - 3].to_owned()),
              ]),
            )
            let options = @bridge.object([
              (
                "numiterations",
                @bridge.value(if relative == "main.js.gz" { 3 } else { 25 }),
              ),
            ])
            let packed = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "gzipAsync"), [
                source, options,
              ]),
            )
            let decoded = @bridge.checked_call(
              @bridge.get(bindings, "zlib"),
              "gunzipSync",
              [packed],
            )
            guard @bridge.truth(
              @bridge.checked_call(source, "equals", [decoded]),
            ) else {
              return @bridge.invalid(
                @bridge.value("Invalid precompressed file " + relative),
              )
            }
            let previous = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                v_file_path,
              ]),
            )
            if @bridge.number(@bridge.get(packed, "length")) <
              @bridge.number(@bridge.get(previous, "size")) {
              @bridge.resolve(
                @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
                  v_file_path, packed,
                ]),
              )
              |> ignore
            }
          }
          @bridge.checked_call(v_files, "push", [
            @bridge.object([
              ("path", v_relative_path),
              (
                "bytes",
                @bridge.get(
                  @bridge.resolve(
                    @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                      v_file_path,
                    ]),
                  ),
                  "size",
                ),
              ),
              (
                "sha256",
                @bridge.resolve(
                  @bridge.checked_invoke(v_file_digest.val, [v_file_path]),
                ),
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_staging_root.val,
              @bridge.value("asset-manifest.json"),
            ]),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                  @bridge.object([
                    ("schema", @bridge.value("moontown.static-product.v1")),
                    ("files", v_files),
                  ]),
                ]),
              ) +
              "\n",
            ),
            @bridge.value("utf8"),
          ]),
        )
        |> ignore
        @bridge.missing
      })
    })
    v_assemble.val = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
            v_staging_root.val,
            @bridge.object([
              ("recursive", @bridge.value(true)),
              ("force", @bridge.value(true)),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "mkdir"), [
            v_staging_root.val,
            @bridge.object([("recursive", @bridge.value(true))]),
          ]),
        )
        |> ignore
        for item_3315 in @bridge.entries(v__b_r_o_w_s_e_r__f_i_l_e_s.val) {
          let v_relative_path : @bridge.V = item_3315
          @bridge.resolve(
            @bridge.checked_invoke(v_copy_required_file.val, [
              @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                v_frontend_root.val,
                v_relative_path,
              ]),
              v_relative_path,
            ]),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_invoke(v_copy_required_file.val, [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_frontend_root.val,
              @bridge.value("../coffee-display/display-awards.js"),
            ]),
            @bridge.value("coffee-archive.js"),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(v_copy_required_file.val, [
            v_compiled_main_path.val,
            @bridge.value("main.js"),
          ]),
        )
        |> ignore
        for
          item_3687 in @bridge.entries(
            @bridge.resolve(
              @bridge.checked_invoke(
                @bridge.get(bindings, "runtimeAssetPaths"),
                [v_asset_root.val],
              ),
            ),
          ) {
          let v_relative_path : @bridge.V = item_3687
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  v_relative_path,
                  @bridge.value("landmark-studio/wlxk.html"),
                ),
              ),
            ) {
            let v_runtime : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "reviewedTour"), []),
            )
            let v_preview : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_invoke(
                  @bridge.get(bindings, "resolveRuntimeAssetPath"),
                  [v_asset_root.val, v_relative_path],
                ),
              ]),
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(v_runtime, "equals", [v_preview]),
                  ),
                ),
              ) {
              return @bridge.invalid(
                @bridge.checked_invoke(@bridge.global("Error"), [
                  @bridge.value(
                    "Run node scripts/derive-wlxk.mjs before packaging WLXK",
                  ),
                ]),
              )
            }
          }
          @bridge.resolve(
            @bridge.checked_invoke(v_copy_required_file.val, [
              @bridge.checked_invoke(
                @bridge.get(bindings, "resolveRuntimeAssetPath"),
                [v_asset_root.val, v_relative_path],
              ),
              v_relative_path,
            ]),
          )
          |> ignore
        }
        @bridge.resolve(
          @bridge.checked_invoke(v_copy_required_file.val, [
            @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
              v_frontend_root.val,
              @bridge.get(bindings, "KNOWLEDGE_DOMAIN_CATALOG_SOURCE"),
            ]),
            @bridge.get(bindings, "KNOWLEDGE_DOMAIN_CATALOG_TARGET"),
          ]),
        )
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "execFileSync"), [
          @bridge.value("moon"),
          @bridge.list([
            @bridge.value("run"),
            @bridge.value("scripts/pack-wenyu-browser-geometry.mbtx"),
            v_staging_root.val,
          ]),
          @bridge.object([
            (
              "cwd",
              @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
                v_frontend_root.val,
                @bridge.value("../../.."),
              ]),
            ),
            ("stdio", @bridge.value("inherit")),
          ]),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "execFileSync"), [
          @bridge.get(@bridge.global("process"), "execPath"),
          @bridge.list([
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_frontend_root.val,
              @bridge.value("scripts/bake-public-world.mjs"),
            ]),
            v_staging_root.val,
          ]),
          @bridge.object([("stdio", @bridge.value("inherit"))]),
        ])
        |> ignore
        @bridge.checked_invoke(@bridge.get(bindings, "execFileSync"), [
          @bridge.value("moon"),
          @bridge.list([
            @bridge.value("run"),
            @bridge.value("scripts/optimize-town-ui.mbtx"),
            v_staging_root.val,
          ]),
          @bridge.object([
            (
              "cwd",
              @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
                v_frontend_root.val,
                @bridge.value("../../.."),
              ]),
            ),
            ("stdio", @bridge.value("inherit")),
          ]),
        ])
        |> ignore
        @bridge.resolve(@bridge.checked_invoke(v_write_asset_manifest.val, []))
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "rm"), [
            v_dist_root.val,
            @bridge.object([
              ("recursive", @bridge.value(true)),
              ("force", @bridge.value(true)),
            ]),
          ]),
        )
        |> ignore
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "rename"), [
            v_staging_root.val,
            v_dist_root.val,
          ]),
        )
        |> ignore
        @bridge.missing
      })
    })
    v_frontend_root.val = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "resolve",
      [
        @bridge.get(@bridge.get(bindings, "meta"), "dirname"),
        @bridge.value(".."),
      ],
    )
    v_asset_root.val = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "resolve",
      [v_frontend_root.val, @bridge.value("../assets")],
    )
    v_dist_root.val = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_frontend_root.val, @bridge.value("dist")],
    )
    v_staging_root.val = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_frontend_root.val, @bridge.value(".dist-next")],
    )
    v_compiled_main_path.val = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [
        v_frontend_root.val,
        @bridge.value(
          "_build/js/release/build/vectie/moontown-rabbita/main/main.js",
        ),
      ],
    )
    v__b_r_o_w_s_e_r__f_i_l_e_s.val = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("./assemble-production-files.json"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    @bridge.resolve(@bridge.checked_invoke(v_assemble.val, [])) |> ignore
    v_files.val = @bridge.resolve(
      @bridge.checked_invoke(v_files_under.val, [v_dist_root.val]),
    )
    @bridge.checked_call(@bridge.global("console"), "log", [
      @bridge.value(
        "Static MoonBit product assembled: " +
        @bridge.text(@bridge.get(v_files.val, "length")) +
        " files",
      ),
    ])
    |> ignore
    @bridge.object([])
  })
}
