///|
/// src/ui/rabbita-town/scripts/verify-production-build.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_files_under : Ref[@bridge.V] = Ref(@bridge.missing)
    v_files_under.val = @bridge.value((v_root : @bridge.V, arg_1 : @bridge.V) => {
      @bridge.promise(() => {
        let v_relative_directory : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value("")
        })
        let v_directory : @bridge.V = @bridge.checked_call(
          @bridge.get(bindings, "path"),
          "join",
          [v_root, v_relative_directory],
        )
        let v_entries : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readdir"), [
            v_directory,
            @bridge.object([("withFileTypes", @bridge.value(true))]),
          ]),
        )
        let v_files : @bridge.V = @bridge.list([])
        for
          item_3590 in @bridge.entries(
            @bridge.checked_call(v_entries, "sort", [
              @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
                @bridge.call(@bridge.get(v_left, "name"), "localeCompare", [
                  @bridge.get(v_right, "name"),
                ])
              }),
            ]),
          ) {
          let v_entry : @bridge.V = item_3590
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
    let v_frontend_root : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "resolve",
      [
        @bridge.get(@bridge.get(bindings, "meta"), "dirname"),
        @bridge.value(".."),
      ],
    )
    let v_asset_root : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "resolve",
      [v_frontend_root, @bridge.value("../assets")],
    )
    let v_dist_root : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_frontend_root, @bridge.value("dist")],
    )
    let v__m_a_x__d_i_s_t__b_y_t_e_s : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(@bridge.value(74)) *
          @bridge.number(@bridge.value(1024)),
        ),
      ) *
      @bridge.number(@bridge.value(1024)),
    )
    let v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(460)) * @bridge.number(@bridge.value(1024)),
    )
    let v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(74)) * @bridge.number(@bridge.value(1024)),
    )
    let v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(30)) * @bridge.number(@bridge.value(1024)),
    )
    let v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(43)) * @bridge.number(@bridge.value(1024)),
    )
    let v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(32)) * @bridge.number(@bridge.value(1024)),
    )
    let v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s : @bridge.V = @bridge.checked_call(
      @bridge.list([
        @bridge.value("equipment-workshop.js"),
        @bridge.value("equipment-workshop-core.js"),
        @bridge.value("equipment-workshop-layout.js"),
        @bridge.value("equipment-workshop-record.js"),
      ]),
      "map",
      [
        @bridge.value((v_name : @bridge.V) => {
          @bridge.value("landmark-studio/" + @bridge.text(v_name) + "")
        }),
      ],
    )
    let v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s : @bridge.V = @bridge.checked_call(
      @bridge.list([
        @bridge.value("trolley"),
        @bridge.value("vacuum"),
        @bridge.value("optics"),
        @bridge.value("wet"),
        @bridge.value("package"),
      ]),
      "map",
      [
        @bridge.value((v_family : @bridge.V) => {
          @bridge.value(
            "landmark-studio/equipment-manufacturing-" +
            @bridge.text(v_family) +
            ".js",
          )
        }),
      ],
    )
    let v__c_u_t_a_w_a_y__e_n_t_r_y : @bridge.V = @bridge.value(
      "landmark-studio/equipment-cutaway.js",
    )
    let v__t_r_o_l_l_e_y__r_i_g : @bridge.V = @bridge.value(
      "landmark-studio/equipment-cutaway-geometry.js",
    )
    let v__p_a_c_k_a_g_i_n_g__r_i_g : @bridge.V = @bridge.value(
      "landmark-studio/equipment-cutaway-package-rig.js",
    )
    let v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s : @bridge.V = @bridge.checked_construct(
      @bridge.global("Map"),
      [
        @bridge.checked_call(
          @bridge.list([
            @bridge.list([
              @bridge.value("st"),
              @bridge.list([v__t_r_o_l_l_e_y__r_i_g]),
            ]),
            @bridge.list([@bridge.value("vacuum"), @bridge.list([])]),
            @bridge.list([@bridge.value("optics"), @bridge.list([])]),
            @bridge.list([@bridge.value("wet"), @bridge.list([])]),
            @bridge.list([
              @bridge.value("package"),
              @bridge.list([v__p_a_c_k_a_g_i_n_g__r_i_g]),
            ]),
            @bridge.list([
              @bridge.value("test-cell"),
              @bridge.list([v__p_a_c_k_a_g_i_n_g__r_i_g]),
            ]),
          ]),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_2115 : @bridge.V = arg_0
              let v_family : @bridge.V = @bridge.get(group_2115, "0")
              let v_dependencies : @bridge.V = @bridge.get(group_2115, "1")
              @bridge.list([
                @bridge.value(
                  "landmark-studio/equipment-cutaway-" +
                  @bridge.text(v_family) +
                  ".js",
                ),
                v_dependencies,
              ])
            }),
          ],
        ),
      ],
    )
    let v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.list([v__c_u_t_a_w_a_y__e_n_t_r_y]),
        @bridge.list([v__t_r_o_l_l_e_y__r_i_g]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.checked_call(
            v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s,
            "keys",
            [],
          ),
        ]),
        @bridge.list([v__p_a_c_k_a_g_i_n_g__r_i_g]),
        @bridge.list([
          @bridge.value("landmark-studio/equipment-cutaway-references.js"),
        ]),
      ]),
    )
    let v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("./verify-production-files.json"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s : @bridge.V = @bridge.list([
        @bridge.value("/book-output/"),
        @bridge.value("/node_modules/"),
        @bridge.value("/watchers/"),
      ],
    )
    let v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s : @bridge.V = @bridge.checked_construct(
      @bridge.global("Set"),
      [
        @bridge.list([
          @bridge.value("book-template-requests.json"),
          @bridge.value("civic-status.json"),
          @bridge.value("daemon.json"),
          @bridge.value("editor-pipeline.json"),
          @bridge.value("live-autonomy.json"),
          @bridge.value("live-digest.md"),
          @bridge.value("landmark-studio/interior-reference.jpg"),
          @bridge.value("module-projections.json"),
          @bridge.value("moondesk-bridge.json"),
          @bridge.value("operator-requests.json"),
          @bridge.value("standing-goals.json"),
          @bridge.value("town.json"),
          @bridge.value("visual-projection.json"),
        ]),
      ],
    )
    let v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s : @bridge.V = @bridge.checked_construct(
      @bridge.global("Set"),
      [
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s,
            ]),
            @bridge.call(@bridge.global("Array"), "from", [
              v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s,
            ]),
            @bridge.list([@bridge.value("landmark-studio/equipment.js")]),
            @bridge.list([@bridge.value("landmark-studio/equipment-campus.js")]),
            @bridge.list([
              @bridge.value("landmark-studio/equipment-rendering.js"),
            ]),
            @bridge.call(@bridge.global("Array"), "from", [
              v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s,
            ]),
            @bridge.list([@bridge.value("landmark-studio/fab-model.js")]),
            @bridge.list([@bridge.value("landmark-studio/fab.js")]),
            @bridge.list([@bridge.value("landmark-studio/models.js")]),
            @bridge.list([@bridge.value("landmark-studio/navigation.json")]),
            @bridge.list([
              @bridge.value("landmark-studio/vendor/moonrend-v1.js"),
            ]),
          ]),
        ),
      ],
    )
    let v_dist_files : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(v_files_under.val, [v_dist_root]),
    )
    let v_dist_path_set : @bridge.V = @bridge.checked_construct(
      @bridge.global("Set"),
      [v_dist_files],
    )
    let v_runtime_paths : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "runtimeAssetPaths"), [
        v_asset_root,
      ]),
    )
    let mut v_total_bytes : @bridge.V = @bridge.value(0)
    for item_4097 in @bridge.entries(v_dist_files) {
      let v_relative_path : @bridge.V = item_4097
      ({
        v_total_bytes = @bridge.add(
          v_total_bytes,
          @bridge.get(
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  v_dist_root, v_relative_path,
                ]),
              ]),
            ),
            "size",
          ),
        )
        v_total_bytes
      })
      |> ignore
    }
    for
      item_4208 in @bridge.entries(v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s) {
      let v_relative_path : @bridge.V = item_4208
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.checked_call(v_dist_path_set, "has", [v_relative_path]),
        @bridge.value(
          "missing browser file: " + @bridge.text(v_relative_path) + "",
        ),
      ])
      |> ignore
    }
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.checked_call(v_dist_path_set, "has", [
        @bridge.get(bindings, "KNOWLEDGE_DOMAIN_CATALOG_TARGET"),
      ]),
      @bridge.value(
        "missing knowledge catalog: " +
        @bridge.text(@bridge.get(bindings, "KNOWLEDGE_DOMAIN_CATALOG_TARGET")) +
        "",
      ),
    ])
    |> ignore
    let v_page_styles : @bridge.V = @bridge.checked_construct(
      @bridge.global("Set"),
      [],
    )
    for
      item_4590 in @bridge.entries(
        @bridge.checked_call(
          v__r_e_q_u_i_r_e_d__b_r_o_w_s_e_r__f_i_l_e_s,
          "filter",
          [
            @bridge.value((v_name : @bridge.V) => {
              @bridge.and_then(
                @bridge.call(v_name, "endsWith", [@bridge.value(".html")]),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_name, "includes", [@bridge.value("/")]),
                    ),
                  )
                },
              )
            }),
          ],
        ),
      ) {
      let v_file : @bridge.V = item_4590
      let v_page : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_dist_root, v_file,
          ]),
          @bridge.value("utf8"),
        ]),
      )
      for
        item_4764 in @bridge.entries(
          @bridge.checked_call(v_page, "matchAll", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("href=[\"'](?:\\.\\/)?(styles\\/[^\"'?]+\\.css)"),
              @bridge.value("g"),
            ]),
          ]),
        ) {
        let group_4775 : @bridge.V = item_4764
        let v_href : @bridge.V = @bridge.get(group_4775, "1")
        @bridge.checked_call(v_page_styles, "add", [v_href]) |> ignore
      }
    }
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
      @bridge.checked_construct(@bridge.global("Set"), [
        @bridge.checked_call(v_dist_files, "filter", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.and_then(
              @bridge.call(v_p, "startsWith", [@bridge.value("styles/")]),
              () => @bridge.call(v_p, "endsWith", [@bridge.value(".css")]),
            )
          }),
        ]),
      ]),
      v_page_styles,
      @bridge.value(
        "standalone stylesheets must match their page references without shipping duplicate bundle sources",
      ),
    ])
    |> ignore
    for item_5090 in @bridge.entries(v_runtime_paths) {
      let v_relative_path : @bridge.V = item_5090
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.checked_call(v_dist_path_set, "has", [v_relative_path]),
        @bridge.value(
          "missing product asset: " + @bridge.text(v_relative_path) + "",
        ),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.and_then(
            @bridge.checked_call(v_relative_path, "startsWith", [
              @bridge.value("landmark-studio/"),
            ]),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(
                    v__t_r_a_n_s_f_o_r_m_e_d__s_t_u_d_i_o__f_i_l_e_s,
                    "has",
                    [v_relative_path],
                  ),
                ),
              )
            },
          ),
        ) {
        let source = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_invoke(
              @bridge.get(bindings, "resolveRuntimeAssetPath"),
              [v_asset_root, v_relative_path],
            ),
          ]),
        )
        let expected = if @bridge.text(v_relative_path).has_suffix(".js") &&
          @bridge.text(source).has_prefix("// Generated from src/ui/town-web/") {
          let result = @bridge.checked_invoke(
            @bridge.get(bindings, "transformSync"),
            [
              @bridge.value(@bridge.text(source)),
              @bridge.object([
                ("minify", @bridge.value(true)),
                ("charset", @bridge.value("utf8")),
                ("target", @bridge.value("es2022")),
                ("format", @bridge.value("esm")),
                ("legalComments", @bridge.value("inline")),
              ]),
            ],
          )
          @bridge.checked_call(@bridge.global("Buffer"), "from", [
            @bridge.get(result, "code"),
          ])
        } else {
          source
        }
        let shipped = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_dist_root, v_relative_path,
            ]),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(shipped, "equals", [expected]),
          @bridge.value(
            "stale studio asset: " + @bridge.text(v_relative_path) + "",
          ),
        ])
        |> ignore
      }
    }
    for item_5545 in @bridge.entries(v_dist_path_set) {
      let v_relative_path : @bridge.V = item_5545
      let v_searchable : @bridge.V = @bridge.value(
        "/" + @bridge.text(v_relative_path) + "",
      )
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(
          v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__f_i_l_e_s,
          "has",
          [v_relative_path],
        ),
        @bridge.value(false),
        @bridge.value(
          "legacy runtime data leaked into release: " +
          @bridge.text(v_relative_path) +
          "",
        ),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_relative_path,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("\\.(?:jsx|ts|tsx)$"),
          @bridge.value("i"),
        ]),
        @bridge.value(
          "typed frontend source leaked into release: " +
          @bridge.text(v_relative_path) +
          "",
        ),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
        v_searchable,
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("(?:^|\\/)(?:react|vite)(?:\\/|$)"),
          @bridge.value("i"),
        ]),
        @bridge.value(
          "bundler dependency leaked into release: " +
          @bridge.text(v_relative_path) +
          "",
        ),
      ])
      |> ignore
      for
        item_6053 in @bridge.entries(
          v__f_o_r_b_i_d_d_e_n__r_e_l_e_a_s_e__s_e_g_m_e_n_t_s,
        ) {
        let v_segment : @bridge.V = item_6053
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_searchable, "includes", [v_segment]),
          @bridge.value(false),
          v_relative_path,
        ])
        |> ignore
      }
      for
        item_6179 in @bridge.entries(
          @bridge.get(bindings, "AUTHORING_ONLY_ASSET_SEGMENTS"),
        ) {
        let v_segment : @bridge.V = item_6179
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_searchable, "includes", [v_segment]),
          @bridge.value(false),
          v_relative_path,
        ])
        |> ignore
      }
    }
    let v_interior_html : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_dist_root,
          @bridge.value("landmark-studio/interior.html"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      v_interior_html,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("interior-reference\\.jpg"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    let v_html : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_dist_root,
          @bridge.value("index.html"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
      v_html,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("MoonTown · 能源谷"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      v_html,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("operations\\.html|viewport\\.html"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      v_html,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("\\.tsx|react|typescript"),
        @bridge.value("i"),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
      v_html,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("id=\"app\""),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
      v_html,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("src=\"\\.\\/bootstrap\\.js(?:\\?[^\"\\s]+)?\""),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
      v_html,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("href=\"\\.\\/styles\\.css\""),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    let v_viewport_alias : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_dist_root,
          @bridge.value("viewport.html"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
      v_viewport_alias,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("MoonTown · 能源谷"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
      v_viewport_alias,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("rel=\"canonical\" href=\"\\.\\/index\\.html\""),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      v_viewport_alias,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("standalone|legacy-viewport"),
        @bridge.value("i"),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.checked_call(v_viewport_alias, "includes", [
        @bridge.value("src=\"./viewport.js\""),
      ]),
    ])
    |> ignore
    let mut v_destination : @bridge.V = @bridge.missing
    @bridge.checked_call(@bridge.get(bindings, "vm"), "runInNewContext", [
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_dist_root,
            @bridge.value("viewport.js"),
          ]),
          @bridge.value("utf8"),
        ]),
      ),
      @bridge.object([
        ("URL", @bridge.global("URL")),
        (
          "location",
          @bridge.object([
            (
              "href",
              @bridge.value("https://fixture.invalid/town/viewport.html"),
            ),
            ("search", @bridge.value("?view=region")),
            ("hash", @bridge.value("#hall")),
            (
              "replace",
              @bridge.value((v_url : @bridge.V) => {
                ({
                  v_destination = v_url
                  v_destination
                })
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      v_destination,
      @bridge.value("https://fixture.invalid/town/?view=region#hall"),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      v_viewport_alias,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("bootstrap\\.js"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    let v_bootstrap : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_dist_root,
          @bridge.value("bootstrap.js"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
      v_bootstrap,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("import\\(['\"]\\.\\/main\\.js(?:\\?[^'\"\\s]+)?['\"]\\)"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
      v_bootstrap,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("import\\(['\"]\\.\\/account_management\\.js['\"]\\)"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      v_bootstrap,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("vite|react|typescript|\\.tsx"),
        @bridge.value("i"),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      v_bootstrap,
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("import\\s+['\"][^'\"]+\\.css['\"]"),
        @bridge.value(""),
      ]),
      @bridge.value(
        "native browser bootstrap must load styles through HTML, not a bundler import",
      ),
    ])
    |> ignore
    let v_main_stat : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_dist_root,
          @bridge.value("main.js"),
        ]),
      ]),
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        @bridge.compare(
          @bridge.get(v_main_stat, "size"),
          @bridge.value(100000),
          ">",
        ),
      ),
      @bridge.value("compiled MoonBit entry is unexpectedly small"),
    ])
    |> ignore
    let v_projection_root : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_dist_root, @bridge.value("landmark-studio")],
    )
    let v_projection_version : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_projection_root,
              @bridge.value("town-projection-version.json"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v_projections : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_projection_root,
              @bridge.value("town-projections/manifest.json"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_projections, "version"),
      @bridge.get(v_projection_version, "sha256"),
      @bridge.value(
        "Rebake the landmark models using ?landmarks=center&bake-tiles=1 and import-town-projections.mbtx",
      ),
    ])
    |> ignore
    let v_expected_models : @bridge.V = @bridge.checked_call(
      @bridge.list(
        @bridge.spread([
          @bridge.list([@bridge.value("vision")]),
          @bridge.list([@bridge.value("east-bridge")]),
          @bridge.list([@bridge.value("arch-bridge")]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.checked_call(@bridge.global("Array"), "from", [
              @bridge.object([("length", @bridge.value(7))]),
              @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
                @bridge.value(
                  "center-" +
                  @bridge.text(@bridge.add(v_i, @bridge.value(1))) +
                  "",
                )
              }),
            ]),
          ]),
        ]),
      ),
      "sort",
      [],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
      @bridge.checked_call(
        @bridge.checked_call(@bridge.get(v_projections, "tiles"), "map", [
          @bridge.value((v_p : @bridge.V) => @bridge.get(v_p, "id")),
        ]),
        "sort",
        [],
      ),
      v_expected_models,
    ])
    |> ignore
    for item_8744 in @bridge.entries(@bridge.get(v_projections, "tiles")) {
      let v_tile : @bridge.V = item_8744
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.checked_call(v_dist_path_set, "has", [
          @bridge.add(
            @bridge.value("landmark-studio/"),
            @bridge.get(v_tile, "source"),
          ),
        ]),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.checked_call(@bridge.get(v_tile, "id"), "endsWith", [
            @bridge.value("bridge"),
          ]),
        ) {
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_dist_path_set, "has", [
            @bridge.add(
              @bridge.value("landmark-studio/"),
              @bridge.get(@bridge.get(v_tile, "front"), "source"),
            ),
          ]),
        ])
        |> ignore
      }
    }
    let v_styles : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_dist_root,
          @bridge.value("styles.css"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    for
      item_9017 in @bridge.entries(
        @bridge.checked_call(v_styles, "matchAll", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("@import url\\([\"']?([^\"')]+)[\"']?\\)"),
            @bridge.value("g"),
          ]),
        ]),
      ) {
      let v_match : @bridge.V = item_9017
      let v_imported_path : @bridge.V = @bridge.checked_call(
        @bridge.get(@bridge.get(bindings, "path"), "posix"),
        "normalize",
        [@bridge.get(v_match, @bridge.text(@bridge.value(1)))],
      )
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.checked_call(v_dist_path_set, "has", [
          @bridge.checked_call(v_imported_path, "replace", [
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^\\.\\/"),
              @bridge.value(""),
            ]),
            @bridge.value(""),
          ]),
        ]),
        @bridge.value(
          "missing imported stylesheet: " +
          @bridge.text(@bridge.get(v_match, @bridge.text(@bridge.value(1)))) +
          "",
        ),
      ])
      |> ignore
    }
    let v_scene_path : @bridge.V = @bridge.value(
      "tilemap/wenyu-bank-scene-v2.json",
    )
    let v_shipped_roads : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_dist_root, v_scene_path,
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v_road_audit : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
              v_frontend_root,
              @bridge.value("../../../docs/project/wenyu-town-road-audit.json"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_shipped_roads, "layout"),
      @bridge.value("major-road-fit"),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(@bridge.get(v_road_audit, "leftDike"), "surfaceWet"),
      @bridge.value(0),
    ])
    |> ignore
    let v_dike : @bridge.V = @bridge.checked_call(
      @bridge.get(v_shipped_roads, "paths"),
      "find",
      [
        @bridge.value((v_way : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_way, "id"),
              @bridge.get(@bridge.get(v_road_audit, "leftDike"), "way"),
            ),
          )
        }),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.and_then(@bridge.get(v_dike, "polyline"), () => {
        @bridge.get(@bridge.get(v_shipped_roads, "parcelRuns"), "length")
      }),
    ])
    |> ignore
    let v_road_overlay : @bridge.V = @bridge.value(
      "tilemap/wenyu-bank-road-v2.svg",
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_dist_root, v_road_overlay,
          ]),
        ]),
      ),
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_asset_root, v_road_overlay,
          ]),
        ]),
      ),
    ])
    |> ignore
    let v_shore_review : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_dist_root,
              @bridge.value("landmark-studio/town-road-review.json"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v_shown_wet : @bridge.V = @bridge.checked_call(
      @bridge.get(v_shore_review, "contacts"),
      "reduce",
      [
        @bridge.value((v_sum : @bridge.V, arg_1 : @bridge.V) => {
          let group_10193 : @bridge.V = arg_1
          let v_x : @bridge.V = @bridge.get(group_10193, "0")
          let v_y : @bridge.V = @bridge.get(group_10193, "1")
          let v_u : @bridge.V = @bridge.get(group_10193, "2")
          let v_v : @bridge.V = @bridge.get(group_10193, "3")
          @bridge.add(
            v_sum,
            @bridge.call(@bridge.global("Math"), "hypot", [
              @bridge.value(@bridge.number(v_u) - @bridge.number(v_x)),
              @bridge.value(@bridge.number(v_v) - @bridge.number(v_y)),
            ]),
          )
        }),
        @bridge.value(0),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        @bridge.compare(
          @bridge.checked_call(@bridge.global("Math"), "abs", [
            @bridge.value(
              @bridge.number(v_shown_wet) -
              @bridge.number(@bridge.get(v_road_audit, "surfaceEnvelopeAfter")),
            ),
          ]),
          @bridge.value(0.02),
          "<",
        ),
      ),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.and_then(
        @bridge.get(
          @bridge.get(v_shore_review, "focus"),
          @bridge.text(@bridge.get(v_dike, "id")),
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_shore_review, "crossings"), "length"),
              @bridge.value(0),
              ">",
            ),
          )
        },
      ),
    ])
    |> ignore
    let v_tour : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_dist_root,
          @bridge.value("landmark-studio/wlxk.html"),
        ]),
      ]),
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
      v_tour,
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "reviewedTour"), []),
      ),
      @bridge.value(
        "WLXK page does not match the pinned shell and MoonBit runtime",
      ),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.checked_call(v_dist_path_set, "has", [
        @bridge.value("landmark-studio/vendor/moonrend-v1.js"),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
      @bridge.checked_call(v_tour, "toString", [@bridge.value("utf8")]),
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("three@|three\\/addons|cdn\\.jsdelivr\\.net"),
        @bridge.value(""),
      ]),
    ])
    |> ignore
    let v_manifest_path : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_dist_root, @bridge.value("asset-manifest.json")],
    )
    let v_manifest : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            v_manifest_path,
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_manifest, "schema"),
      @bridge.value("moontown.static-product.v1"),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.checked_call(@bridge.global("Array"), "isArray", [
        @bridge.get(v_manifest, "files"),
      ]),
      @bridge.value("asset manifest must list files"),
    ])
    |> ignore
    let v_manifested_paths : @bridge.V = @bridge.checked_call(
      @bridge.get(v_manifest, "files"),
      "map",
      [@bridge.value((v_file : @bridge.V) => @bridge.get(v_file, "path"))],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
      v_manifested_paths,
      @bridge.checked_call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_manifested_paths]),
          ]),
        ),
        "sort",
        [],
      ),
      @bridge.value("asset manifest paths must be deterministic"),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
      @bridge.checked_construct(@bridge.global("Set"), [v_manifested_paths]),
      @bridge.checked_construct(@bridge.global("Set"), [
        @bridge.checked_call(v_dist_files, "filter", [
          @bridge.value((v_file : @bridge.V) => {
            @bridge.value(
              !@bridge.equal(v_file, @bridge.value("asset-manifest.json")),
            )
          }),
        ]),
      ]),
      @bridge.value("asset manifest must describe the complete static product"),
    ])
    |> ignore
    for item_11338 in @bridge.entries(@bridge.get(v_manifest, "files")) {
      let v_file : @bridge.V = item_11338
      let v_file_path : @bridge.V = @bridge.checked_call(
        @bridge.get(bindings, "path"),
        "join",
        [v_dist_root, @bridge.get(v_file, "path")],
      )
      let v_content : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [v_file_path]),
      )
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "stat"), [v_file_path]),
          ),
          "size",
        ),
        @bridge.get(v_file, "bytes"),
        @bridge.value(
          "" + @bridge.text(@bridge.get(v_file, "path")) + " size drift",
        ),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_invoke(@bridge.get(bindings, "createHash"), [
              @bridge.value("sha256"),
            ]),
            "update",
            [v_content],
          ),
          "digest",
          [@bridge.value("hex")],
        ),
        @bridge.get(v_file, "sha256"),
        @bridge.value(
          "" + @bridge.text(@bridge.get(v_file, "path")) + " digest drift",
        ),
      ])
      |> ignore
    }
    let v_wheel_names : @bridge.V = @bridge.list(
      @bridge.spread([
        @bridge.list([@bridge.value("overview")]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.checked_call(@bridge.global("Array"), "from", [
            @bridge.object([("length", @bridge.value(16))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              @bridge.add(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(v_i) % @bridge.number(@bridge.value(4)),
                  ),
                  @bridge.value("-"),
                ),
                @bridge.call(@bridge.global("Math"), "floor", [
                  @bridge.value(
                    @bridge.number(v_i) / @bridge.number(@bridge.value(4)),
                  ),
                ]),
              )
            }),
          ]),
        ]),
      ]),
    )
    let mut v_wheel_bytes : @bridge.V = @bridge.value(0)
    for
      item_11953 in @bridge.entries(
        @bridge.list([
          @bridge.list([@bridge.value("wheel-"), @bridge.value(2)]),
          @bridge.list([@bridge.value("frontier-wheel-"), @bridge.value(5)]),
        ]),
      ) {
      let group_11963 : @bridge.V = item_11953
      let v_prefix : @bridge.V = @bridge.get(group_11963, "0")
      let v_limit : @bridge.V = @bridge.get(group_11963, "1")
      let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_bytes : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_inputs : @bridge.V = @bridge.checked_call(
        @bridge.global("JSON"),
        "parse",
        [
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
                v_frontend_root,
                @bridge.add(
                  @bridge.add(@bridge.value("../landmark-studio/"), v_prefix),
                  @bridge.value("art-sources.json"),
                ),
              ]),
              @bridge.value("utf8"),
            ]),
          ),
        ],
      )
      for
        item_12147 in @bridge.entries(
          @bridge.checked_call(@bridge.global("Object"), "entries", [v_inputs]),
        ) {
        let group_12157 : @bridge.V = item_12147
        let v_file : @bridge.V = @bridge.get(group_12157, "0")
        let v_version : @bridge.V = @bridge.get(group_12157, "1")
        let v_bytes : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
              v_frontend_root,
              @bridge.value("../../.."),
              v_file,
            ]),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(@bridge.get(bindings, "createHash"), [
                @bridge.value("sha256"),
              ]),
              "update",
              [v_bytes],
            ),
            "digest",
            [@bridge.value("hex")],
          ),
          v_version,
          @bridge.value("Map inputs changed: rebake the affected camera atlas"),
        ])
        |> ignore
      }
      v_files.val = @bridge.checked_call(
        @bridge.get(v_manifest, "files"),
        "filter",
        [
          @bridge.value((v_f : @bridge.V) => {
            @bridge.and_then(
              @bridge.call(@bridge.get(v_f, "path"), "startsWith", [
                @bridge.add(
                  @bridge.value("landmark-studio/town-projections/"),
                  v_prefix,
                ),
              ]),
              () => {
                @bridge.call(@bridge.get(v_f, "path"), "endsWith", [
                  @bridge.value(".webp"),
                ])
              },
            )
          }),
        ],
      )
      @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.checked_call(
          @bridge.checked_call(v_files.val, "map", [
            @bridge.value((v_f : @bridge.V) => {
              @bridge.call(
                @bridge.call(@bridge.get(v_f, "path"), "split", [
                  @bridge.value("/"),
                ]),
                "pop",
                [],
              )
            }),
          ]),
          "sort",
          [],
        ),
        @bridge.checked_call(
          @bridge.checked_call(v_wheel_names, "map", [
            @bridge.value((v_n : @bridge.V) => {
              @bridge.add(@bridge.add(v_prefix, v_n), @bridge.value(".webp"))
            }),
          ]),
          "sort",
          [],
        ),
      ])
      |> ignore
      v_bytes.val = @bridge.checked_call(v_files.val, "reduce", [
        @bridge.value((v_n : @bridge.V, v_f : @bridge.V) => {
          @bridge.add(v_n, @bridge.get(v_f, "bytes"))
        }),
        @bridge.value(0),
      ])
      ({
        v_wheel_bytes = @bridge.add(v_wheel_bytes, v_bytes.val)
        v_wheel_bytes
      })
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.and_then(
          @bridge.value(@bridge.compare(v_bytes.val, @bridge.value(0), ">")),
          () => {
            @bridge.value(
              @bridge.compare(
                v_bytes.val,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_limit) *
                      @bridge.number(@bridge.value(1024)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(1024)),
                ),
                "<",
              ),
            )
          },
        ),
        @bridge.add(
          v_prefix,
          @bridge.value(" optional scenery exceeds its transfer budget"),
        ),
      ])
      |> ignore
    }
    let v_regional_files : @bridge.V = @bridge.checked_call(
      @bridge.get(v_manifest, "files"),
      "filter",
      [
        @bridge.value((v_f : @bridge.V) => {
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "^landmark-studio\\/(?:town-projections\\/)?region-",
              ),
              @bridge.value(""),
            ]),
            "test",
            [@bridge.get(v_f, "path")],
          )
        }),
      ],
    )
    let v_regional_bytes : @bridge.V = @bridge.checked_call(
      v_regional_files,
      "reduce",
      [
        @bridge.value((v_total : @bridge.V, v_f : @bridge.V) => {
          @bridge.add(v_total, @bridge.get(v_f, "bytes"))
        }),
        @bridge.value(0),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.and_then(
        @bridge.value(@bridge.compare(v_regional_bytes, @bridge.value(0), ">")),
        () => {
          @bridge.value(
            @bridge.compare(
              v_regional_bytes,
              @bridge.value(
                @bridge.number(@bridge.value(1280)) *
                @bridge.number(@bridge.value(1024)),
              ),
              "<",
            ),
          )
        },
      ),
      @bridge.value("regional map exceeds its 1.25 MiB release allowance"),
    ])
    |> ignore
    let v_anchors : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_projection_root,
              @bridge.value("region-anchors.json"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v_regional_projection : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_projection_root,
              @bridge.value("region-projections.json"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v_regional_version : @bridge.V = @bridge.checked_invoke(
      @bridge.get(bindings, "createHash"),
      [@bridge.value("sha256")],
    )
    for
      item_13383 in @bridge.entries(
        @bridge.list([
          @bridge.value("models.js"),
          @bridge.value("town-bake.js"),
          @bridge.value("scene-adapter.js"),
          @bridge.value("region-geometry.js"),
          @bridge.value("vendor/moonrend-v1.js"),
        ]),
      ) {
      let v_source : @bridge.V = item_13383
      @bridge.checked_call(v_regional_version, "update", [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
              v_frontend_root,
              @bridge.value("../landmark-studio/web"),
              v_source,
            ]),
          ]),
        ),
      ])
      |> ignore
    }
    @bridge.checked_call(v_regional_version, "update", [
      @bridge.checked_call(@bridge.global("JSON"), "stringify", [
        @bridge.get(v_anchors, "landmarkAxes"),
      ]),
    ])
    |> ignore
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_regional_projection, "version"),
      @bridge.checked_call(v_regional_version, "digest", [@bridge.value("hex")]),
      @bridge.value(
        "rebake the regional camera with scripts/bake-science-city-landmarks.mbtx",
      ),
    ])
    |> ignore
    let v_region_tiles : @bridge.V = @bridge.get(v_regional_projection, "tiles")
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
      @bridge.checked_call(
        @bridge.checked_call(v_region_tiles, "map", [
          @bridge.value((v_t : @bridge.V) => @bridge.get(v_t, "id")),
        ]),
        "sort",
        [],
      ),
      v_expected_models,
    ])
    |> ignore
    for item_13921 in @bridge.entries(v_region_tiles) {
      let v_t : @bridge.V = item_13921
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.and_then(
          @bridge.get(
            @bridge.get(v_anchors, "landmarks"),
            @bridge.text(@bridge.get(v_t, "id")),
          ),
          () => {
            @bridge.checked_call(v_dist_path_set, "has", [
              @bridge.add(
                @bridge.value("landmark-studio/"),
                @bridge.get(v_t, "source"),
              ),
            ])
          },
        ),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.checked_call(@bridge.get(v_t, "id"), "endsWith", [
            @bridge.value("-bridge"),
          ]),
        ) {
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.and_then(@bridge.get(v_t, "front"), () => {
            @bridge.checked_call(v_dist_path_set, "has", [
              @bridge.add(
                @bridge.value("landmark-studio/"),
                @bridge.get(@bridge.get(v_t, "front"), "source"),
              ),
            ])
          }),
        ])
        |> ignore
      }
    }
    let v_studies : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
              v_projection_root,
              @bridge.value("district-studies.json"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    for
      item_14245 in @bridge.entries(
        @bridge.checked_call(@bridge.get(v_studies, "blocks"), "filter", [
          @bridge.value((v_b : @bridge.V) => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.get(v_b, "base"),
                  @bridge.text(@bridge.value(0)),
                ),
              ),
            )
          }),
        ]),
      ) {
      let v_b : @bridge.V = item_14245
      let v_registration : Ref[@bridge.V] = Ref(@bridge.missing)
      v_registration.val = @bridge.get(
        @bridge.get(v_anchors, "registration"),
        @bridge.text(@bridge.get(v_b, "key")),
      )
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.and_then(
          @bridge.get(@bridge.get(v_registration.val, "controls"), "length"),
          () => {
            @bridge.checked_call(
              @bridge.get(v_registration.val, "matrix"),
              "every",
              [@bridge.get(@bridge.global("Number"), "isFinite")],
            )
          },
        ),
        @bridge.add(
          @bridge.value("missing registration for "),
          @bridge.get(v_b, "key"),
        ),
      ])
      |> ignore
      let group_14484 : @bridge.V = @bridge.get(v_registration.val, "matrix")
      let v_a : @bridge.V = @bridge.get(group_14484, "0")
      let v_bearing : @bridge.V = @bridge.get(group_14484, "1")
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "abs", [
                  @bridge.checked_call(@bridge.global("Math"), "atan2", [
                    v_bearing, v_a,
                  ]),
                ]),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) /
                  @bridge.number(@bridge.value(6)),
                ),
                "<",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "hypot", [
                    v_a, v_bearing,
                  ]),
                  @bridge.value(0.6),
                  ">",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.checked_call(@bridge.global("Math"), "hypot", [
                  v_a, v_bearing,
                ]),
                @bridge.value(1.65),
                "<",
              ),
            )
          },
        ),
        @bridge.value("inconsistent source plan orientation"),
      ])
      |> ignore
    }
    let v_baseline_files : @bridge.V = @bridge.checked_call(
      @bridge.get(v_manifest, "files"),
      "filter",
      [
        @bridge.value((v_f : @bridge.V) => {
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "^landmark-studio\\/public-world-[a-f0-9]{20}\\.bin$",
              ),
              @bridge.value(""),
            ]),
            "test",
            [@bridge.get(v_f, "path")],
          )
        }),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_baseline_files, "length"),
      @bridge.value(1),
      @bridge.value("missing compiled public world"),
    ])
    |> ignore
    let v_baseline_bytes : @bridge.V = @bridge.get(
      @bridge.get(v_baseline_files, @bridge.text(@bridge.value(0))),
      "bytes",
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        @bridge.compare(
          v_baseline_bytes,
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(1.3)) *
                @bridge.number(@bridge.value(1024)),
              ),
            ) *
            @bridge.number(@bridge.value(1024)),
          ),
          "<=",
        ),
      ),
      @bridge.value("compressed world exceeds its startup transfer budget"),
    ])
    |> ignore
    let v_tour_files : @bridge.V = @bridge.checked_call(
      @bridge.get(v_manifest, "files"),
      "filter",
      [
        @bridge.value((v_f : @bridge.V) => {
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^landmark-studio\\/wlxk\\.html(?:\\.gz|\\.etag)?$"),
              @bridge.value(""),
            ]),
            "test",
            [@bridge.get(v_f, "path")],
          )
        }),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_tour_files, "length"),
      @bridge.value(3),
      @bridge.value("the standalone tour requires HTML, gzip and ETag"),
    ])
    |> ignore
    let v_tour_bytes : @bridge.V = @bridge.checked_call(
      v_tour_files,
      "reduce",
      [
        @bridge.value((v_sum : @bridge.V, v_file : @bridge.V) => {
          @bridge.add(v_sum, @bridge.get(v_file, "bytes"))
        }),
        @bridge.value(0),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        @bridge.compare(
          v_tour_bytes,
          @bridge.value(
            @bridge.number(@bridge.value(576)) *
            @bridge.number(@bridge.value(1024)),
          ),
          "<",
        ),
      ),
      @bridge.value("on-demand tour exceeds its 576 KiB release allowance"),
    ])
    |> ignore
    let v_hall_files : @bridge.V = @bridge.checked_call(
      @bridge.get(v_manifest, "files"),
      "filter",
      [
        @bridge.value((v_f : @bridge.V) => {
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "^(?:styles\\/)?communication-hall(?:-replay)?\\.(?:html|js|css)(?:\\.gz|\\.etag)?$",
              ),
              @bridge.value(""),
            ]),
            "test",
            [@bridge.get(v_f, "path")],
          )
        }),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
      @bridge.get(v_hall_files, "length"),
      @bridge.value(12),
      @bridge.value("the hall requires four assets with gzip and ETags"),
    ])
    |> ignore
    let v_hall_bytes : @bridge.V = @bridge.checked_call(
      v_hall_files,
      "reduce",
      [
        @bridge.value((v_sum : @bridge.V, v_file : @bridge.V) => {
          @bridge.add(v_sum, @bridge.get(v_file, "bytes"))
        }),
        @bridge.value(0),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        @bridge.compare(
          v_hall_bytes,
          @bridge.value(
            @bridge.number(@bridge.value(48)) *
            @bridge.number(@bridge.value(1024)),
          ),
          "<",
        ),
      ),
      @bridge.value(
        "on-demand communication hall exceeds its 48 KiB release allowance",
      ),
    ])
    |> ignore
    let v_cutaway_files : @bridge.V = @bridge.checked_construct(
      @bridge.global("Set"),
      [
        @bridge.checked_call(
          v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s,
          "flatMap",
          [
            @bridge.value((v_module : @bridge.V) => {
              @bridge.list([
                v_module,
                @bridge.value("" + @bridge.text(v_module) + ".gz"),
                @bridge.value("" + @bridge.text(v_module) + ".etag"),
              ])
            }),
          ],
        ),
      ],
    )
    for
      item_16029 in @bridge.entries(
        v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__m_o_d_u_l_e_s,
      ) {
      let v_module : @bridge.V = item_16029
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.checked_call(v_dist_path_set, "has", [
          @bridge.value("" + @bridge.text(v_module) + ".etag"),
        ]),
        @bridge.value("missing cutaway ETag: " + @bridge.text(v_module) + ""),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                    @bridge.checked_call(
                      @bridge.get(bindings, "path"),
                      "join",
                      [v_dist_root, v_module],
                    ),
                  ]),
                ),
                "size",
              ),
              @bridge.value(1024),
              ">",
            ),
          ),
        ) {
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_dist_path_set, "has", [
            @bridge.value("" + @bridge.text(v_module) + ".gz"),
          ]),
          @bridge.value(
            "missing compressed cutaway: " + @bridge.text(v_module) + "",
          ),
        ])
        |> ignore
      }
    }
    let v_cutaway_bytes : @bridge.V = @bridge.checked_call(
      @bridge.get(v_manifest, "files"),
      "reduce",
      [
        @bridge.value((v_sum : @bridge.V, v_file : @bridge.V) => {
          @bridge.add(
            v_sum,
            if @bridge.truth(
                @bridge.call(v_cutaway_files, "has", [
                  @bridge.get(v_file, "path"),
                ]),
              ) {
              @bridge.get(v_file, "bytes")
            } else {
              @bridge.value(0)
            },
          )
        }),
        @bridge.value(0),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        @bridge.compare(
          v_cutaway_bytes, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s,
          "<=",
        ),
      ),
      @bridge.value(
        "on-demand equipment cutaways use " +
        @bridge.text(v_cutaway_bytes) +
        " bytes; budget is " +
        @bridge.text(
          v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__a_r_c_h_i_v_e__b_y_t_e_s,
        ) +
        " bytes",
      ),
    ])
    |> ignore
    for
      item_16617 in @bridge.entries(
        v__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__f_a_m_i_l_i_e_s,
      ) {
      let group_16628 : @bridge.V = item_16617
      let v_module : @bridge.V = @bridge.get(group_16628, "0")
      let v_dependencies : @bridge.V = @bridge.get(group_16628, "1")
      let v_startup_files : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.list([v__c_u_t_a_w_a_y__e_n_t_r_y]),
          @bridge.list([v_module]),
          @bridge.call(@bridge.global("Array"), "from", [v_dependencies]),
        ]),
      )
      let v_source_bytes : @bridge.V = @bridge.checked_call(
        @bridge.get(v_manifest, "files"),
        "reduce",
        [
          @bridge.value((v_sum : @bridge.V, v_file : @bridge.V) => {
            @bridge.add(
              v_sum,
              if @bridge.truth(
                  @bridge.call(v_startup_files, "includes", [
                    @bridge.get(v_file, "path"),
                  ]),
                ) {
                @bridge.get(v_file, "bytes")
              } else {
                @bridge.value(0)
              },
            )
          }),
          @bridge.value(0),
        ],
      )
      let v_compressed_files : @bridge.V = @bridge.checked_call(
        v_startup_files,
        "map",
        [
          @bridge.value((v_path : @bridge.V) => {
            if @bridge.truth(
                @bridge.call(v_dist_path_set, "has", [
                  @bridge.value("" + @bridge.text(v_path) + ".gz"),
                ]),
              ) {
              @bridge.value("" + @bridge.text(v_path) + ".gz")
            } else {
              v_path
            }
          }),
        ],
      )
      let v_compressed_bytes : @bridge.V = @bridge.checked_call(
        @bridge.get(v_manifest, "files"),
        "reduce",
        [
          @bridge.value((v_sum : @bridge.V, v_file : @bridge.V) => {
            @bridge.add(
              v_sum,
              if @bridge.truth(
                  @bridge.call(v_compressed_files, "includes", [
                    @bridge.get(v_file, "path"),
                  ]),
                ) {
                @bridge.get(v_file, "bytes")
              } else {
                @bridge.value(0)
              },
            )
          }),
          @bridge.value(0),
        ],
      )
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            v_source_bytes, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s,
            "<=",
          ),
        ),
        @bridge.value(
          "opening " +
          @bridge.text(v_module) +
          " reads " +
          @bridge.text(v_source_bytes) +
          " bytes of JavaScript; budget is " +
          @bridge.text(
            v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__b_y_t_e_s,
          ) +
          " bytes",
        ),
      ])
      |> ignore
      @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
        @bridge.value(
          @bridge.compare(
            v_compressed_bytes, v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s,
            "<=",
          ),
        ),
        @bridge.value(
          "opening " +
          @bridge.text(v_module) +
          " transfers " +
          @bridge.text(v_compressed_bytes) +
          " gzip bytes; budget is " +
          @bridge.text(
            v__m_a_x__e_q_u_i_p_m_e_n_t__c_u_t_a_w_a_y__o_p_e_n__g_z_i_p__b_y_t_e_s,
          ) +
          " bytes",
        ),
      ])
      |> ignore
    }
    let v_workshop_bytes : @bridge.V = @bridge.checked_call(
      v__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__m_o_d_u_l_e_s,
      "reduce",
      [
        @bridge.value((v_sum : @bridge.V, v_module : @bridge.V) => {
          let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_paths : @bridge.V = @bridge.construct(@bridge.global("Set"), [
            @bridge.list([
              v_module,
              @bridge.value("" + @bridge.text(v_module) + ".gz"),
              @bridge.value("" + @bridge.text(v_module) + ".etag"),
            ]),
          ])
          v_files.val = @bridge.call(
            @bridge.get(v_manifest, "files"),
            "filter",
            [
              @bridge.value((v_file : @bridge.V) => {
                @bridge.call(v_paths, "has", [@bridge.get(v_file, "path")])
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_files.val, "length"),
            @bridge.value(3),
            @bridge.value(
              "missing workshop file or sidecar for " +
              @bridge.text(v_module) +
              "",
            ),
          ])
          |> ignore
          return @bridge.add(
            v_sum,
            @bridge.call(v_files.val, "reduce", [
              @bridge.value((v_total : @bridge.V, v_file : @bridge.V) => {
                @bridge.add(v_total, @bridge.get(v_file, "bytes"))
              }),
              @bridge.value(0),
            ]),
          )
        }),
        @bridge.value(0),
      ],
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        @bridge.compare(
          v_workshop_bytes, v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s,
          "<=",
        ),
      ),
      @bridge.value(
        "on-demand equipment workshop uses " +
        @bridge.text(v_workshop_bytes) +
        " bytes; budget is " +
        @bridge.text(v__m_a_x__e_q_u_i_p_m_e_n_t__w_o_r_k_s_h_o_p__b_y_t_e_s) +
        " bytes",
      ),
    ])
    |> ignore
    let v_manufacturing_bytes : @bridge.V = @bridge.checked_call(
      v__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__m_o_d_u_l_e_s,
      "reduce",
      [
        @bridge.value((v_sum : @bridge.V, v_module : @bridge.V) => {
          let v_files : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_bytes : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_paths : @bridge.V = @bridge.construct(@bridge.global("Set"), [
            @bridge.list([
              v_module,
              @bridge.value("" + @bridge.text(v_module) + ".gz"),
              @bridge.value("" + @bridge.text(v_module) + ".etag"),
            ]),
          ])
          v_files.val = @bridge.call(
            @bridge.get(v_manifest, "files"),
            "filter",
            [
              @bridge.value((v_file : @bridge.V) => {
                @bridge.call(v_paths, "has", [@bridge.get(v_file, "path")])
              }),
            ],
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_files.val, "length"),
            @bridge.value(3),
            @bridge.value(
              "missing manufacturing file or sidecar for " +
              @bridge.text(v_module) +
              "",
            ),
          ])
          |> ignore
          v_bytes.val = @bridge.call(v_files.val, "reduce", [
            @bridge.value((v_total : @bridge.V, v_file : @bridge.V) => {
              @bridge.add(v_total, @bridge.get(v_file, "bytes"))
            }),
            @bridge.value(0),
          ])
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                v_bytes.val,
                v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s,
                "<=",
              ),
            ),
            @bridge.value(
              "" +
              @bridge.text(v_module) +
              " uses " +
              @bridge.text(v_bytes.val) +
              " bytes; budget is " +
              @bridge.text(
                v__m_a_x__e_q_u_i_p_m_e_n_t__m_a_n_u_f_a_c_t_u_r_i_n_g__f_a_m_i_l_y__b_y_t_e_s,
              ) +
              " bytes",
            ),
          ])
          |> ignore
          return @bridge.add(v_sum, v_bytes.val)
        }),
        @bridge.value(0),
      ],
    )
    let v_street_bytes : @bridge.V = @bridge.value(
      @bridge.number(
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.value(
                                  @bridge.number(v_total_bytes) -
                                  @bridge.number(v_regional_bytes),
                                ),
                              ) -
                              @bridge.number(v_baseline_bytes),
                            ),
                          ) -
                          @bridge.number(v_wheel_bytes),
                        ),
                      ) -
                      @bridge.number(v_tour_bytes),
                    ),
                  ) -
                  @bridge.number(v_cutaway_bytes),
                ),
              ) -
              @bridge.number(v_workshop_bytes),
            ),
          ) -
          @bridge.number(v_manufacturing_bytes),
        ),
      ) -
      @bridge.number(v_hall_bytes),
    )
    @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
      @bridge.value(
        @bridge.compare(v_street_bytes, v__m_a_x__d_i_s_t__b_y_t_e_s, "<"),
      ),
      @bridge.value(
        "street and existing studios are " +
        @bridge.text(
          @bridge.checked_call(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_street_bytes) /
                  @bridge.number(@bridge.value(1024)),
                ),
              ) /
              @bridge.number(@bridge.value(1024)),
            ),
            "toFixed",
            [@bridge.value(1)],
          ),
        ) +
        " MiB; budget is " +
        @bridge.text(
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(v__m_a_x__d_i_s_t__b_y_t_e_s) /
                @bridge.number(@bridge.value(1024)),
              ),
            ) /
            @bridge.number(@bridge.value(1024)),
          ),
        ) +
        " MiB",
      ),
    ])
    |> ignore
    @bridge.checked_call(@bridge.global("console"), "log", [
      @bridge.value(
        "Production artifact verified: " +
        @bridge.text(@bridge.get(v_dist_files, "length")) +
        " files, " +
        @bridge.text(
          @bridge.checked_call(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_total_bytes) /
                  @bridge.number(@bridge.value(1024)),
                ),
              ) /
              @bridge.number(@bridge.value(1024)),
            ),
            "toFixed",
            [@bridge.value(1)],
          ),
        ) +
        " MiB",
      ),
    ])
    |> ignore
    @bridge.object([])
  })
}
