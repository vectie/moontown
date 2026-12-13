///|
/// src/ui/rabbita-town/runtime_asset_manifest.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_asset_root : @bridge.V = @bridge.call(
    @bridge.get(bindings, "path"),
    "resolve",
    [
      @bridge.get(@bridge.get(bindings, "meta"), "dirname"),
      @bridge.value("../assets"),
    ],
  )
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "runtime asset manifest covers modules, residents, and operating art",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_paths : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "runtimeAssetPaths"), [
            v_asset_root,
          ]),
        )
        let v_path_set : @bridge.V = @bridge.checked_construct(
          @bridge.global("Set"),
          [v_paths],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("moonsuite-i18n.js"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("landmark-studio/fab.html"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("landmark-studio/navigation.json"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_invoke(
            @bridge.get(bindings, "resolveRuntimeAssetPath"),
            [v_asset_root, @bridge.value("landmark-studio/fab.html")],
          ),
          @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
            v_asset_root,
            @bridge.value("../landmark-studio/web/fab.html"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("landmark-studio/interior-reference.jpg"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("landmark-studio/town-projections/manifest.json"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("landmark-studio/town-projections/center.png"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        let v_offices : @bridge.V = @bridge.checked_call(
          @bridge.global("Array"),
          "from",
          [
            @bridge.object([("length", @bridge.value(7))]),
            @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
              @bridge.add(
                @bridge.value("center-"),
                @bridge.add(v_i, @bridge.value(1)),
              )
            }),
          ],
        )
        for
          item_1215 in @bridge.entries(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_offices]),
                @bridge.list([@bridge.value("vision")]),
                @bridge.list([@bridge.value("east-bridge")]),
                @bridge.list([@bridge.value("arch-bridge")]),
                @bridge.list([@bridge.value("east-bridge-front")]),
                @bridge.list([@bridge.value("arch-bridge-front")]),
              ]),
            ),
          ) {
          let v_id : @bridge.V = item_1215
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(v_path_set, "has", [
              @bridge.value(
                "landmark-studio/town-projections/" +
                @bridge.text(v_id) +
                ".png",
              ),
            ]),
          ])
          |> ignore
        }
        let v_module_config : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  v_asset_root,
                  @bridge.value("tilemap/modules/wenyu-town-modules.json"),
                ]),
                @bridge.value("utf8"),
              ]),
            ),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("tilemap/wenyu_reference_tilemap_iso.png"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("tilemap/wenyu_reference_buildings.json"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("tilemap/wenyu_reference_intersections.json"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("tilemap/energy-valley-osm-block-graph-v1.json"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("tilemap/energy-valley-transport-v1.json"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("tilemap/georeference/wenyu-town-georef-v1.json"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        let v_spring_civic_module_ids : @bridge.V = @bridge.list([
          @bridge.value("ai-garden"),
          @bridge.value("contest-express"),
          @bridge.value("physical-bridge"),
          @bridge.value("policy-hall"),
          @bridge.value("research-ai-agents"),
          @bridge.value("research-ai-hardware"),
          @bridge.value("research-embodied-robotics"),
          @bridge.value("research-llm-training"),
          @bridge.value("research-opc"),
          @bridge.value("resident-twins"),
          @bridge.value("social-square"),
          @bridge.value("story-radar"),
          @bridge.value("talent-avenue"),
          @bridge.value("town-shell"),
          @bridge.value("valley-market"),
          @bridge.value("vitality-tower"),
        ])
        for item_2417 in @bridge.entries(v_spring_civic_module_ids) {
          let v_module_id : @bridge.V = item_2417
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(v_path_set, "has", [
              @bridge.value(
                "tilemap/buildings/moontown-spring-civic-v1/" +
                @bridge.text(v_module_id) +
                ".png",
              ),
            ]),
            v_module_id,
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_spring_civic_module_ids, "length"),
          @bridge.value(16),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value(
              "tilemap/buildings/moontown-spring-civic-v1/manifest.json",
            ),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_path_set]),
              ]),
            ),
            "some",
            [
              @bridge.value((v_asset_path : @bridge.V) => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value(
                      "moontown-spring-civic-v1\\/(source-atlas|atlas-alpha)",
                    ),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_asset_path],
                )
              }),
            ],
          ),
          @bridge.value(false),
        ])
        |> ignore
        for
          item_2912 in @bridge.entries(
            @bridge.list([
              @bridge.value("block"),
              @bridge.value("campus"),
              @bridge.value("civic"),
              @bridge.value("courtyard"),
              @bridge.value("industrial"),
              @bridge.value("lowrise"),
              @bridge.value("row"),
              @bridge.value("tower"),
            ]),
          ) {
          let v_style : @bridge.V = item_2912
          let mut v_variant : @bridge.V = @bridge.value(0)
          let mut first_3059 = true
          while true {
            if first_3059 {
              first_3059 = false
            } else {
              ({
                v_variant = @bridge.add(v_variant, @bridge.value(1))
                v_variant
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_variant, @bridge.value(10), "<"),
                ),
              ) {
              break
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_path_set, "has", [
                @bridge.value(
                  "tilemap/buildings/moontown-spring-ambient-v1/" +
                  @bridge.text(v_style) +
                  "-" +
                  @bridge.text(v_variant) +
                  ".webp",
                ),
              ]),
              @bridge.value(
                "" + @bridge.text(v_style) + "-" + @bridge.text(v_variant) + "",
              ),
            ])
            |> ignore
          }
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value(
              "tilemap/buildings/moontown-spring-ambient-v1/manifest.json",
            ),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("moontown.svg"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("tilemap/districts/town_shell.png"),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.checked_call(v_path_set, "has", [
            @bridge.value("tilemap/actors/roster/resident_0.png"),
          ]),
        ])
        |> ignore
        {
          let mut v_index : @bridge.V = @bridge.value(0)
          let mut first_3571 = true
          while true {
            if first_3571 {
              first_3571 = false
            } else {
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_index, @bridge.value(64), "<")),
              ) {
              break
            }
            @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.checked_call(v_path_set, "has", [
                @bridge.value(
                  "tilemap/actors/roster/resident_" +
                  @bridge.text(v_index) +
                  "_walk_strip.png",
                ),
              ]),
            ])
            |> ignore
          }
        }
        for
          item_3738 in @bridge.entries(@bridge.get(v_module_config, "modules")) {
          let v_module : @bridge.V = item_3738
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.checked_call(v_path_set, "has", [
              @bridge.get(v_module, "asset_base"),
            ]),
            @bridge.get(v_module, "asset_base"),
          ])
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("unreviewed geographic calibration remains authoring-only"),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_paths : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "runtimeAssetPaths"), [
            v_asset_root,
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_paths, "includes", [
            @bridge.value("tilemap/energy-valley-transport-v1.json"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.checked_call(v_paths, "some", [
            @bridge.value((v_relative_path : @bridge.V) => {
              @bridge.call(v_relative_path, "includes", [
                @bridge.value("/georeference/"),
              ])
            }),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "spring civic runtime pack has sixteen bounded transparent sprites",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_paths : @bridge.V = @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "runtimeAssetPaths"), [
              v_asset_root,
            ]),
          ),
          "filter",
          [
            @bridge.value((v_asset_path : @bridge.V) => {
              @bridge.call(v_asset_path, "startsWith", [
                @bridge.value("tilemap/buildings/moontown-spring-civic-v1/"),
              ])
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_paths, "length"),
          @bridge.value(16),
        ])
        |> ignore
        let mut v_total_bytes : @bridge.V = @bridge.value(0)
        for item_4469 in @bridge.entries(v_paths) {
          let v_relative_path : @bridge.V = item_4469
          let v_file_path : @bridge.V = @bridge.checked_invoke(
            @bridge.get(bindings, "resolveRuntimeAssetPath"),
            [v_asset_root, v_relative_path],
          )
          let v_png : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              v_file_path,
            ]),
          )
          ({
            v_total_bytes = @bridge.add(
              v_total_bytes,
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                    v_file_path,
                  ]),
                ),
                "size",
              ),
            )
            v_total_bytes
          })
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_png, "subarray", [
                    @bridge.value(0),
                    @bridge.value(8),
                  ]),
                ]),
              ]),
            ),
            @bridge.list([
              @bridge.value(137),
              @bridge.value(80),
              @bridge.value(78),
              @bridge.value(71),
              @bridge.value(13),
              @bridge.value(10),
              @bridge.value(26),
              @bridge.value(10),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_png, "readUInt32BE", [@bridge.value(16)]),
            @bridge.value(1024),
            v_relative_path,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(v_png, "readUInt32BE", [@bridge.value(20)]),
            @bridge.value(1024),
            v_relative_path,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_png, @bridge.text(@bridge.value(24))),
            @bridge.value(8),
            v_relative_path,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_png, @bridge.text(@bridge.value(25))),
            @bridge.value(6),
            v_relative_path,
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              v_total_bytes,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(12)) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                ) *
                @bridge.number(@bridge.value(1024)),
              ),
              "<=",
            ),
          ),
          @bridge.value(
            "spring civic pack is " + @bridge.text(v_total_bytes) + " bytes",
          ),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("spring ambient runtime pack has eighty compact alpha WebPs"),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_paths : @bridge.V = @bridge.checked_call(
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "runtimeAssetPaths"), [
              v_asset_root,
            ]),
          ),
          "filter",
          [
            @bridge.value((v_asset_path : @bridge.V) => {
              @bridge.call(v_asset_path, "startsWith", [
                @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/"),
              ])
            }),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_paths, "length"),
          @bridge.value(80),
        ])
        |> ignore
        let mut v_total_bytes : @bridge.V = @bridge.value(0)
        for item_5364 in @bridge.entries(v_paths) {
          let v_relative_path : @bridge.V = item_5364
          let v_file_path : @bridge.V = @bridge.checked_invoke(
            @bridge.get(bindings, "resolveRuntimeAssetPath"),
            [v_asset_root, v_relative_path],
          )
          let v_webp : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              v_file_path,
            ]),
          )
          ({
            v_total_bytes = @bridge.add(
              v_total_bytes,
              @bridge.get(
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "stat"), [
                    v_file_path,
                  ]),
                ),
                "size",
              ),
            )
            v_total_bytes
          })
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(
              @bridge.checked_call(v_webp, "subarray", [
                @bridge.value(0),
                @bridge.value(4),
              ]),
              "toString",
              [@bridge.value("ascii")],
            ),
            @bridge.value("RIFF"),
            v_relative_path,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(
              @bridge.checked_call(v_webp, "subarray", [
                @bridge.value(8),
                @bridge.value(12),
              ]),
              "toString",
              [@bridge.value("ascii")],
            ),
            @bridge.value("WEBP"),
            v_relative_path,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(
              @bridge.checked_call(v_webp, "subarray", [
                @bridge.value(12),
                @bridge.value(16),
              ]),
              "toString",
              [@bridge.value("ascii")],
            ),
            @bridge.value("VP8X"),
            v_relative_path,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "notEqual", [
            @bridge.bit_and(
              @bridge.get(v_webp, @bridge.text(@bridge.value(20))),
              @bridge.value(16),
            ),
            @bridge.value(0),
            @bridge.value("" + @bridge.text(v_relative_path) + " has alpha"),
          ])
          |> ignore
          let v_width : @bridge.V = @bridge.add(
            @bridge.value(1),
            @bridge.checked_call(v_webp, "readUIntLE", [
              @bridge.value(24),
              @bridge.value(3),
            ]),
          )
          let v_height : @bridge.V = @bridge.add(
            @bridge.value(1),
            @bridge.checked_call(v_webp, "readUIntLE", [
              @bridge.value(27),
              @bridge.value(3),
            ]),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            v_width,
            @bridge.value(512),
            v_relative_path,
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            v_height,
            @bridge.value(512),
            v_relative_path,
          ])
          |> ignore
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              v_total_bytes,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2.25)) *
                    @bridge.number(@bridge.value(1024)),
                  ),
                ) *
                @bridge.number(@bridge.value(1024)),
              ),
              "<=",
            ),
          ),
          @bridge.value(
            "spring ambient pack is " + @bridge.text(v_total_bytes) + " bytes",
          ),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("Wenyu component index preserves every reviewed roof anchor"),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_snapshot : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  v_asset_root,
                  @bridge.value("tilemap/wenyu_reference_buildings.json"),
                ]),
                @bridge.value("utf8"),
              ]),
            ),
          ],
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceBuildings",
          v_snapshot,
        )
        |> ignore
        @bridge.checked_invoke(
          @bridge.get(bindings, "indexWenyuReferenceBuildingComponents"),
          [],
        )
        |> ignore
        let v_label_cells : @bridge.V = @bridge.checked_call(
          @bridge.get(v_snapshot, "labelRows"),
          "reduce",
          [
            @bridge.value((v_total : @bridge.V, v_row : @bridge.V) => {
              @bridge.add(
                v_total,
                @bridge.get(
                  @bridge.call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_row]),
                      ]),
                    ),
                    "filter",
                    [
                      @bridge.value((v_code : @bridge.V) => {
                        @bridge.value(
                          !@bridge.equal(v_code, @bridge.value(".")),
                        )
                      }),
                    ],
                  ),
                  "length",
                ),
              )
            }),
            @bridge.value(0),
          ],
        )
        let v_indexed_cells : @bridge.V = @bridge.checked_call(
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceBuildingComponentRows",
          ),
          "reduce",
          [
            @bridge.value((v_total : @bridge.V, v_row : @bridge.V) => {
              @bridge.add(
                v_total,
                @bridge.get(
                  @bridge.call(v_row, "filter", [@bridge.global("Boolean")]),
                  "length",
                ),
              )
            }),
            @bridge.value(0),
          ],
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_snapshot, "schema"),
          @bridge.value("moontown.wenyu_reference_building_anchors.v1"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_snapshot, "evidenceMode"),
          @bridge.value("roof-provenance-anchor"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_label_cells,
          @bridge.get(@bridge.get(v_snapshot, "anchors"), "length"),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(v_label_cells, @bridge.value(30), ">="),
            ),
            () => {
              @bridge.value(
                @bridge.compare(v_label_cells, @bridge.value(45), "<="),
              )
            },
          ),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          v_indexed_cells, v_label_cells,
        ])
        |> ignore
        let v_indexed_components : @bridge.V = @bridge.checked_construct(
          @bridge.global("Map"),
          [],
        )
        {
          let mut v_y : @bridge.V = @bridge.value(0)
          let mut first_7102 = true
          while true {
            if first_7102 {
              first_7102 = false
            } else {
              ({
                v_y = @bridge.add(v_y, @bridge.value(1))
                v_y
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_y,
                    @bridge.get(@bridge.get(v_snapshot, "tileGrid"), "height"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let mut v_x : @bridge.V = @bridge.value(0)
            let mut first_7162 = true
            while true {
              if first_7162 {
                first_7162 = false
              } else {
                ({
                  v_x = @bridge.add(v_x, @bridge.value(1))
                  v_x
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_x,
                      @bridge.get(@bridge.get(v_snapshot, "tileGrid"), "width"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_indexed : @bridge.V = @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__wenyuReferenceBuildingComponentRows",
                  ),
                  @bridge.text(v_y),
                ),
                @bridge.text(v_x),
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_indexed))) {
                continue
              }
              let v_cells : @bridge.V = @bridge.alternative(
                @bridge.checked_call(v_indexed_components, "get", [
                  @bridge.get(v_indexed, "index"),
                ]),
                () => @bridge.list([]),
              )
              @bridge.checked_call(v_cells, "push", [@bridge.list([v_x, v_y])])
              |> ignore
              @bridge.checked_call(v_indexed_components, "set", [
                @bridge.get(v_indexed, "index"),
                v_cells,
              ])
              |> ignore
            }
          }
        }
        @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_indexed_components, "size"),
          @bridge.get(@bridge.get(v_snapshot, "components"), "length"),
        ])
        |> ignore
        for item_7540 in @bridge.entries(v_indexed_components) {
          let group_7551 : @bridge.V = item_7540
          let v_index : @bridge.V = @bridge.get(group_7551, "0")
          let v_cells : @bridge.V = @bridge.get(group_7551, "1")
          let v_component : @bridge.V = @bridge.get(
            @bridge.get(v_snapshot, "components"),
            @bridge.text(v_index),
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_cells, "length"),
            @bridge.get(v_component, "areaCells"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(
              @bridge.global("Math"),
              "min",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_cells, "map", [
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_7731 : @bridge.V = arg_0
                      let v_x : @bridge.V = @bridge.get(group_7731, "0")
                      return v_x
                    }),
                  ]),
                ]),
              ]),
            ),
            @bridge.get(@bridge.get(v_component, "bbox"), "minX"),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.checked_call(
              @bridge.global("Math"),
              "min",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.checked_call(v_cells, "map", [
                    @bridge.value((arg_0 : @bridge.V) => {
                      let group_7805 : @bridge.V = arg_0
                      let v_y : @bridge.V = @bridge.get(group_7805, "1")
                      return v_y
                    }),
                  ]),
                ]),
              ]),
            ),
            @bridge.get(@bridge.get(v_component, "bbox"), "minY"),
          ])
          |> ignore
          for item_7845 in @bridge.entries(v_cells) {
            let group_7856 : @bridge.V = item_7845
            let v_x : @bridge.V = @bridge.get(group_7856, "0")
            let v_y : @bridge.V = @bridge.get(group_7856, "1")
            let v_indexed : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceBuildingComponentRows",
                ),
                @bridge.text(v_y),
              ),
              @bridge.text(v_x),
            )
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_indexed, "anchorX"),
              @bridge.get(@bridge.get(v_component, "bbox"), "minX"),
            ])
            |> ignore
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_indexed, "anchorY"),
              @bridge.get(@bridge.get(v_component, "bbox"), "minY"),
            ])
            |> ignore
          }
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceBuildings",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceBuildingComponentRows",
        )
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("runtime asset resolution rejects traversal paths"),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveRuntimeAssetPath"), [
            v_asset_root,
            @bridge.value("../outside.png"),
          ])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveRuntimeAssetPath"), [
            v_asset_root,
            @bridge.value("..\\outside.png"),
          ])
        }),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "resolveRuntimeAssetPath"), [
            v_asset_root,
            @bridge.value("/outside.png"),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("runtime asset manifest excludes authoring-only inputs"),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_paths : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "runtimeAssetPaths"), [
            v_asset_root,
          ]),
        )
        for item_8610 in @bridge.entries(v_paths) {
          let v_relative_path : @bridge.V = item_8610
          let v_searchable : @bridge.V = @bridge.value(
            "/" + @bridge.text(v_relative_path) + "",
          )
          for
            item_8692 in @bridge.entries(
              @bridge.get(bindings, "AUTHORING_ONLY_ASSET_SEGMENTS"),
            ) {
            let v_segment : @bridge.V = item_8692
            @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.checked_call(v_searchable, "includes", [v_segment]),
              @bridge.value(false),
              v_relative_path,
            ])
            |> ignore
          }
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_relative_path,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("_walk_[2-4]\\.png$"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
        }
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
