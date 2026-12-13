///|
/// src/ui/rabbita-town/runtime_asset_manifest.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__f_i_x_e_d__r_u_n_t_i_m_e__a_s_s_e_t_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__r_u_n_t_i_m_e__a_s_s_e_t__d_i_r_e_c_t_o_r_i_e_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__m_o_d_u_l_e__c_o_n_f_i_g__p_a_t_h : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__s_t_u_d_i_o__d_i_r_e_c_t_o_r_y : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__s_t_u_d_i_o__l_o_c_a_l__f_i_l_e_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_safe_runtime_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resolve_runtime_asset_path : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_directory_asset_paths : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_configured_module_asset_paths : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_runtime_asset_paths : Ref[@bridge.V] = Ref(@bridge.missing)
  v_safe_runtime_path.val = @bridge.value((v_relative_path : @bridge.V) => {
    let v_normalized : @bridge.V = @bridge.call(
      @bridge.get(@bridge.get(bindings, "path"), "posix"),
      "normalize",
      [
        @bridge.invoke(@bridge.global("String"), [
          @bridge.alternative(v_relative_path, () => @bridge.value("")),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_normalized)), () => {
                @bridge.value(@bridge.equal(v_normalized, @bridge.value(".")))
              }),
              () => {
                @bridge.call(v_normalized, "startsWith", [@bridge.value("../")])
              },
            ),
            () => @bridge.call(v_normalized, "includes", [@bridge.value("\\")]),
          ),
          () => {
            @bridge.call(
              @bridge.get(@bridge.get(bindings, "path"), "posix"),
              "isAbsolute",
              [v_normalized],
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Unsafe runtime asset path: " + @bridge.text(v_relative_path) + "",
          ),
        ]),
      )
    }
    return v_normalized
  })
  v_resolve_runtime_asset_path.val = @bridge.value((
    v_asset_root : @bridge.V,
    v_relative_path : @bridge.V,
  ) => {
    let v_normalized : @bridge.V = @bridge.invoke(v_safe_runtime_path.val, [
      v_relative_path,
    ])
    let group_9899 : @bridge.V = @bridge.call(v_normalized, "split", [
      @bridge.value("/"),
    ])
    let v_directory : @bridge.V = @bridge.get(group_9899, "0")
    let v_children : @bridge.V = @bridge.call(group_9899, "slice", [
      @bridge.value(1),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(v_directory, v__s_t_u_d_i_o__d_i_r_e_c_t_o_r_y.val),
        ),
      ) {
      return @bridge.call(
        @bridge.get(bindings, "path"),
        "resolve",
        @bridge.spread([
          @bridge.list([v_asset_root]),
          @bridge.list([@bridge.value("../landmark-studio/web")]),
          @bridge.call(@bridge.global("Array"), "from", [v_children]),
        ]),
      )
    }
    let v_root : @bridge.V = @bridge.call(
      @bridge.get(bindings, "path"),
      "resolve",
      [v_asset_root],
    )
    let v_resolved : @bridge.V = @bridge.call(
      @bridge.get(bindings, "path"),
      "resolve",
      @bridge.spread([
        @bridge.list([v_root]),
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_normalized, "split", [@bridge.value("/")]),
        ]),
      ]),
    )
    if @bridge.truth(
        @bridge.and_then(@bridge.value(!@bridge.equal(v_resolved, v_root)), () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_resolved, "startsWith", [
                @bridge.value(
                  "" +
                  @bridge.text(v_root) +
                  "" +
                  @bridge.text(
                    @bridge.get(@bridge.get(bindings, "path"), "sep"),
                  ) +
                  "",
                ),
              ]),
            ),
          )
        }),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "Runtime asset escapes source root: " +
            @bridge.text(v_relative_path) +
            "",
          ),
        ]),
      )
    }
    return v_resolved
  })
  v_directory_asset_paths.val = @bridge.value((
    v_asset_root : @bridge.V,
    v_relative_directory : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_entries : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "readdir"), [
          @bridge.checked_invoke(v_resolve_runtime_asset_path.val, [
            v_asset_root, v_relative_directory,
          ]),
          @bridge.object([("withFileTypes", @bridge.value(true))]),
        ]),
      )
      return @bridge.checked_call(
        @bridge.checked_call(
          @bridge.checked_call(
            @bridge.checked_call(v_entries, "filter", [
              @bridge.value((v_entry : @bridge.V) => {
                @bridge.and_then(@bridge.call(v_entry, "isFile", []), () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.get(v_entry, "name"), "startsWith", [
                        @bridge.value("."),
                      ]),
                    ),
                  )
                })
              }),
            ]),
            "map",
            [
              @bridge.value((v_entry : @bridge.V) => {
                @bridge.value(
                  "" +
                  @bridge.text(v_relative_directory) +
                  "/" +
                  @bridge.text(@bridge.get(v_entry, "name")) +
                  "",
                )
              }),
            ],
          ),
          "filter",
          [
            @bridge.value((v_relative_path : @bridge.V) => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    v__s_t_u_d_i_o__l_o_c_a_l__f_i_l_e_s.val,
                    "has",
                    [v_relative_path],
                  ),
                ),
              )
            }),
          ],
        ),
        "filter",
        [
          @bridge.value((v_relative_path : @bridge.V) => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("\\.(?:gz|etag)$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [v_relative_path],
                ),
              ),
            )
          }),
        ],
      )
    })
  })
  v_configured_module_asset_paths.val = @bridge.value((v_asset_root : @bridge.V) => {
    @bridge.promise(() => {
      let v_config : @bridge.V = @bridge.checked_call(
        @bridge.global("JSON"),
        "parse",
        [
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                v_asset_root,
                v__m_o_d_u_l_e__c_o_n_f_i_g__p_a_t_h.val,
              ]),
              @bridge.value("utf8"),
            ]),
          ),
        ],
      )
      return @bridge.checked_call(
        @bridge.alternative(@bridge.get(v_config, "modules"), () => {
          @bridge.list([])
        }),
        "map",
        [
          @bridge.value((v_module : @bridge.V) => {
            @bridge.invoke(v_safe_runtime_path.val, [
              @bridge.get(v_module, "asset_base"),
            ])
          }),
        ],
      )
    })
  })
  v_runtime_asset_paths.val = @bridge.value((v_asset_root : @bridge.V) => {
    @bridge.promise(() => {
      let v_paths : @bridge.V = @bridge.checked_construct(
        @bridge.global("Set"),
        [v__f_i_x_e_d__r_u_n_t_i_m_e__a_s_s_e_t_s.val],
      )
      for
        item_11149 in @bridge.entries(
          v__r_u_n_t_i_m_e__a_s_s_e_t__d_i_r_e_c_t_o_r_i_e_s.val,
        ) {
        let v_directory : @bridge.V = item_11149
        for
          item_11206 in @bridge.entries(
            @bridge.resolve(
              @bridge.checked_invoke(v_directory_asset_paths.val, [
                v_asset_root, v_directory,
              ]),
            ),
          ) {
          let v_relative_path : @bridge.V = item_11206
          @bridge.checked_call(v_paths, "add", [v_relative_path]) |> ignore
        }
      }
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_11327 = true
        while true {
          if first_11327 {
            first_11327 = false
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
          @bridge.checked_call(v_paths, "add", [
            @bridge.value(
              "tilemap/actors/roster/resident_" +
              @bridge.text(v_index) +
              "_walk_strip.png",
            ),
          ])
          |> ignore
        }
      }
      for
        item_11452 in @bridge.entries(
          @bridge.resolve(
            @bridge.checked_invoke(v_configured_module_asset_paths.val, [
              v_asset_root,
            ]),
          ),
        ) {
        let v_relative_path : @bridge.V = item_11452
        @bridge.checked_call(v_paths, "add", [v_relative_path]) |> ignore
      }
      let v_validated : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_paths]),
            ]),
          ),
          "map",
          [v_safe_runtime_path.val],
        ),
        "sort",
        [],
      )
      for item_11620 in @bridge.entries(v_validated) {
        let v_relative_path : @bridge.V = item_11620
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_invoke(@bridge.get(bindings, "existsSync"), [
                  @bridge.checked_invoke(v_resolve_runtime_asset_path.val, [
                    v_asset_root, v_relative_path,
                  ]),
                ]),
              ),
            ),
          ) {
          return @bridge.invalid(
            @bridge.checked_construct(@bridge.global("Error"), [
              @bridge.value(
                "Missing runtime asset: " + @bridge.text(v_relative_path) + "",
              ),
            ]),
          )
        }
      }
      return v_validated
    })
  })
  v__f_i_x_e_d__r_u_n_t_i_m_e__a_s_s_e_t_s.val = @bridge.list([
    @bridge.value("landmark-studio/models.js"),
    @bridge.value("landmark-studio/navigation.json"),
    @bridge.value("coffee/cup.png"),
    @bridge.value("coffee/logo.svg"),
    @bridge.value("coffee/banxing-logo-20261112.png"),
    @bridge.value("coffee/community-star.webp"),
    @bridge.value("coffee/claim-group-20261109.jpg"),
    @bridge.value("coffee/prizes-v1.webp"),
    @bridge.value("coffee/transformation-reference.webp"),
    @bridge.value("coffee/prize-figure-real.webp"),
    @bridge.value("coffee/prize-tote-real.webp"),
    @bridge.value("coffee/claim-group-20261116.jpg"),
    @bridge.value("coffee/warm-reference.webp"),
    @bridge.value("coffee/winter-reference.webp"),
    @bridge.value("coffee/snowfall-reference.webp"),
    @bridge.value("coffee/community-qr.png"),
    @bridge.value("coffee/claim-group-20261123.jpg"),
    @bridge.value("moontown.svg"),
    @bridge.value("moonsuite-i18n.js"),
    @bridge.value("effects/anomaly-signal.svg"),
    @bridge.value("props/gate-sign.svg"),
    @bridge.value("tilemap/actors/keeper_walk_1.png"),
    @bridge.value("tilemap/actors/keeper_walk_strip.png"),
    @bridge.value("tilemap/actors/mayor_walk_1.png"),
    @bridge.value("tilemap/actors/mayor_walk_strip.png"),
    @bridge.value("tilemap/actors/researcher_walk_strip.png"),
    @bridge.value("tilemap/actors/worker_walk_1.png"),
    @bridge.value("tilemap/actors/worker_walk_strip.png"),
    @bridge.value("tilemap/actors/roster/resident_0.png"),
    @bridge.value("tilemap/actors/roster/resident_1.png"),
    @bridge.value("tilemap/actors/roster/resident_2.png"),
    @bridge.value("tilemap/buildings/book_house_base.png"),
    @bridge.value("tilemap/buildings/book_house_roof.png"),
    @bridge.value("tilemap/buildings/city_hall_base.png"),
    @bridge.value("tilemap/buildings/city_hall_roof.png"),
    @bridge.value("tilemap/buildings/moontown-spring-civic-v1/ai-garden.png"),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/contest-express.png",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/physical-bridge.png",
    ),
    @bridge.value("tilemap/buildings/moontown-spring-civic-v1/policy-hall.png"),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/research-ai-agents.png",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/research-ai-hardware.png",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/research-embodied-robotics.png",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/research-llm-training.png",
    ),
    @bridge.value("tilemap/buildings/moontown-spring-civic-v1/research-opc.png"),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/resident-twins.png",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/social-square.png",
    ),
    @bridge.value("tilemap/buildings/moontown-spring-civic-v1/story-radar.png"),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/talent-avenue.png",
    ),
    @bridge.value("tilemap/buildings/moontown-spring-civic-v1/town-shell.png"),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/valley-market.png",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-civic-v1/vitality-tower.png",
    ),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-0.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-1.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-2.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-3.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-4.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-5.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-6.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-7.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-8.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/block-9.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-0.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-1.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-2.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-3.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-4.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-5.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-6.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-7.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-8.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/campus-9.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-0.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-1.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-2.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-3.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-4.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-5.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-6.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-7.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-8.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/civic-9.webp"),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-0.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-1.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-2.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-3.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-4.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-5.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-6.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-7.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-8.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/courtyard-9.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-0.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-1.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-2.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-3.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-4.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-5.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-6.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-7.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-8.webp",
    ),
    @bridge.value(
      "tilemap/buildings/moontown-spring-ambient-v1/industrial-9.webp",
    ),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-0.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-1.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-2.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-3.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-4.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-5.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-6.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-7.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-8.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/lowrise-9.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-0.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-1.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-2.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-3.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-4.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-5.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-6.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-7.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-8.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/row-9.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-0.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-1.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-2.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-3.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-4.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-5.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-6.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-7.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-8.webp"),
    @bridge.value("tilemap/buildings/moontown-spring-ambient-v1/tower-9.webp"),
    @bridge.value("tilemap/buildings/worker_yard_base.png"),
    @bridge.value("tilemap/buildings/worker_yard_roof.png"),
    @bridge.value("tilemap/rooms/moontown-spatial-v3/indoor-room.jpg"),
    @bridge.value(
      "tilemap/rooms/moontown-spatial-v1/underground-empty-room.jpg",
    ),
    @bridge.value("tilemap/props/moontown-spatial-v2/compute-props-atlas.png"),
    @bridge.value(
      "tilemap/props/moontown-spatial-v2/indoor-furniture-atlas.png",
    ),
    @bridge.value("tilemap/props/moontown-spatial-v2/route-terminal.png"),
    @bridge.value("tilemap/modules/moondesk-handoff.json"),
    @bridge.value("tilemap/modules/wenyu-town-modules.json"),
    @bridge.value("tilemap/wenyu_reference_buildings.json"),
    @bridge.value("tilemap/wenyu_reference_intersections.json"),
    @bridge.value("tilemap/energy-valley-osm-block-graph-v1.json"),
    @bridge.value("tilemap/wenyu_reference_labels.json"),
    @bridge.value("tilemap/wenyu-bank-road-v2.svg"),
    @bridge.value("tilemap/wenyu-unshifted-road-overlay.svg"),
    @bridge.value("tilemap/wenyu-bank-scene-v2.json"),
    @bridge.value("tilemap/wenyu-frontier-exits.json"),
    @bridge.value("tilemap/wenyu_reference_roads.json"),
    @bridge.value("tilemap/wenyu_reference_tilemap_iso.png"),
  ])
  v__r_u_n_t_i_m_e__a_s_s_e_t__d_i_r_e_c_t_o_r_i_e_s.val = @bridge.list([
    @bridge.value("landmark-studio"),
    @bridge.value("landmark-studio/vendor"),
    @bridge.value("landmark-studio/town-projections"),
    @bridge.value("tilemap/districts"),
    @bridge.value("tilemap/objects"),
    @bridge.value("tilemap/tiles"),
  ])
  v__m_o_d_u_l_e__c_o_n_f_i_g__p_a_t_h.val = @bridge.value(
    "tilemap/modules/wenyu-town-modules.json",
  )
  v__s_t_u_d_i_o__d_i_r_e_c_t_o_r_y.val = @bridge.value("landmark-studio")
  v__s_t_u_d_i_o__l_o_c_a_l__f_i_l_e_s.val = @bridge.construct(
    @bridge.global("Set"),
    [
      @bridge.list([
        @bridge.value("landmark-studio/interior-reference.jpg"),
        @bridge.value("landmark-studio/town-projections/center.png"),
      ]),
    ],
  )
  let v__k_n_o_w_l_e_d_g_e__d_o_m_a_i_n__c_a_t_a_l_o_g__s_o_u_r_c_e : @bridge.V = @bridge.value(
    "../../../assets/templates/domains/catalog.v1.json",
  )
  let v__k_n_o_w_l_e_d_g_e__d_o_m_a_i_n__c_a_t_a_l_o_g__t_a_r_g_e_t : @bridge.V = @bridge.value(
    "knowledge-domain-catalog.json",
  )
  let v__a_u_t_h_o_r_i_n_g__o_n_l_y__a_s_s_e_t__s_e_g_m_e_n_t_s : @bridge.V = @bridge.list([
      @bridge.value("/georeference/"),
      @bridge.value("/source/"),
      @bridge.value("/prompts/"),
      @bridge.value("/style-sheets/"),
      @bridge.value("/tilesets/"),
    ],
  )
  @bridge.object([
    (
      "KNOWLEDGE_DOMAIN_CATALOG_SOURCE", v__k_n_o_w_l_e_d_g_e__d_o_m_a_i_n__c_a_t_a_l_o_g__s_o_u_r_c_e,
    ),
    (
      "KNOWLEDGE_DOMAIN_CATALOG_TARGET", v__k_n_o_w_l_e_d_g_e__d_o_m_a_i_n__c_a_t_a_l_o_g__t_a_r_g_e_t,
    ),
    ("resolveRuntimeAssetPath", v_resolve_runtime_asset_path.val),
    ("runtimeAssetPaths", v_runtime_asset_paths.val),
    (
      "AUTHORING_ONLY_ASSET_SEGMENTS", v__a_u_t_h_o_r_i_n_g__o_n_l_y__a_s_s_e_t__s_e_g_m_e_n_t_s,
    ),
  ])
}
