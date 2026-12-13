///|
/// src/ui/rabbita-town/runtime_snapshots.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_runtime_refresh_interval_ms : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refresh_in_flight : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refresh_runtime_snapshots : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_start_runtime_snapshot_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_wenyu_reference_labels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_index_wenyu_reference_building_components : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_load_wenyu_reference_buildings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_wenyu_reference_roads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__m_e_t_r_i_c_s : Ref[
    @bridge.V,
  ] = Ref(@bridge.missing)
  let v_validate_energy_valley_osm_block_graph : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_accept_energy_valley_osm_block_graph : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_load_energy_valley_osm_block_graph : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h : Ref[
    @bridge.V,
  ] = Ref(@bridge.missing)
  let v_exact_intersection_metrics : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_wenyu_reference_intersection_points : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_exact_preview_graph_metrics : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_preview_graph : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_wenyu_reference_intersections : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_accept_wenyu_reference_intersections : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_load_wenyu_reference_intersections : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_load_wenyu_town_modules : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_knowledge_domain_catalog : Ref[@bridge.V] = Ref(@bridge.missing)
  v_runtime_refresh_interval_ms.val = @bridge.value(() => {
    match
      @bridge.attempt(() => {
        let v_snapshot : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [
            @bridge.alternative(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownSystemSettingsJson",
              ),
              () => @bridge.value("{}"),
            ),
          ],
        )
        let v_value : @bridge.V = @bridge.get(
          @bridge.get(v_snapshot, "settings"),
          "frontend_snapshot_refresh_interval_ms",
        )
        return Some(
          if @bridge.truth(
              @bridge.and_then(
                @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                  v_value,
                ]),
                () => {
                  @bridge.value(
                    @bridge.compare(v_value, @bridge.value(1000), ">="),
                  )
                },
              ),
            ) {
            v_value
          } else {
            @bridge.value(5000)
          },
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value(5000)
    }
    @bridge.missing
  })
  v_refresh_runtime_snapshots.val = @bridge.value(() => {
    return {
      v_refresh_in_flight.val = @bridge.alternative(v_refresh_in_flight.val, () => {
        @bridge.call(
          @bridge.call(@bridge.global("Promise"), "all", [
            @bridge.call(
              @bridge.get(bindings, "RUNTIME_TEXT_SNAPSHOTS"),
              "map",
              [@bridge.get(bindings, "refreshTextSnapshot")],
            ),
          ]),
          "finally",
          [
            @bridge.value(() => {
              ({
                v_refresh_in_flight.val = @bridge.null_value
                v_refresh_in_flight.val
              })
              |> ignore
              @bridge.missing
            }),
          ],
        )
      })
      v_refresh_in_flight.val
    }
  })
  v_start_runtime_snapshot_refresh.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownSnapshotRefreshTimer",
        ),
      ) {
      @bridge.invoke(@bridge.global("clearInterval"), [
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownTownSnapshotRefreshTimer",
        ),
      ])
      |> ignore
    }
    @bridge.put(
      @bridge.global("globalThis"),
      "__moontownTownSnapshotRefreshTimer",
      @bridge.invoke(@bridge.global("setInterval"), [
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("document"), "hidden"),
                ),
              ),
            ) {
            ({
              @bridge.invoke(v_refresh_runtime_snapshots.val, []) |> ignore
              @bridge.missing
            })
            |> ignore
          }
          @bridge.missing
        }),
        @bridge.invoke(v_runtime_refresh_interval_ms.val, []),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  v_load_wenyu_reference_labels.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "loadJsonGlobal"), [
          @bridge.get(bindings, "WENYU_REFERENCE_LABELS_SNAPSHOT"),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_index_wenyu_reference_building_components.val = @bridge.value(() => {
    let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_height : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_snapshot : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "__wenyuReferenceBuildings",
    )
    v_width.val = @bridge.get(@bridge.get(v_snapshot, "tileGrid"), "width")
    v_height.val = @bridge.get(@bridge.get(v_snapshot, "tileGrid"), "height")
    let v_rows : @bridge.V = @bridge.get(v_snapshot, "labelRows")
    let v_supported_schema : @bridge.V = @bridge.alternative(
      @bridge.value(
        @bridge.equal(
          @bridge.get(v_snapshot, "schema"),
          @bridge.value("moontown.wenyu_reference_buildings.v4"),
        ),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_snapshot, "schema"),
            @bridge.value("moontown.wenyu_reference_building_anchors.v1"),
          ),
        )
      },
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_supported_schema)),
                  () => {
                    @bridge.value(
                      !@bridge.equal(v_width.val, @bridge.value(256)),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(v_height.val, @bridge.value(144)),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [v_rows]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(@bridge.get(v_rows, "length"), v_height.val),
              )
            },
          ),
          () => {
            @bridge.call(v_rows, "some", [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.value(@bridge.kind(v_row)),
                      @bridge.value("string"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(@bridge.get(v_row, "length"), v_width.val),
                    )
                  },
                )
              }),
            ])
          },
        ),
      ) {
      @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuReferenceBuildingComponentRows",
        @bridge.null_value,
      )
      |> ignore
      return @bridge.missing
    }
    let v_code_for_kind : @bridge.V = @bridge.object([
      ("lowrise", @bridge.value("l")),
      ("row", @bridge.value("r")),
      ("block", @bridge.value("b")),
      ("tower", @bridge.value("t")),
      ("courtyard", @bridge.value("q")),
      ("campus", @bridge.value("c")),
      ("civic", @bridge.value("v")),
      ("industrial", @bridge.value("i")),
    ])
    let v_component_rows : @bridge.V = @bridge.call(
      @bridge.global("Array"),
      "from",
      [
        @bridge.object([("length", v_height.val)]),
        @bridge.value(() => {
          @bridge.call(
            @bridge.invoke(@bridge.global("Array"), [v_width.val]),
            "fill",
            [@bridge.null_value],
          )
        }),
      ],
    )
    let v_typed_codes : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.call(@bridge.global("Object"), "values", [v_code_for_kind]),
    ])
    let mut v_component_index : @bridge.V = @bridge.value(0)
    {
      let mut v_start_y : @bridge.V = @bridge.value(0)
      let mut first_2499 = true
      while true {
        if first_2499 {
          first_2499 = false
        } else {
          ({
            v_start_y = @bridge.add(v_start_y, @bridge.value(1))
            v_start_y
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_start_y, v_height.val, "<")),
          ) {
          break
        }
        let mut v_start_x : @bridge.V = @bridge.value(0)
        let mut first_2556 = true
        while true {
          if first_2556 {
            first_2556 = false
          } else {
            ({
              v_start_x = @bridge.add(v_start_x, @bridge.value(1))
              v_start_x
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_start_x, v_width.val, "<")),
            ) {
            break
          }
          let v_code : @bridge.V = @bridge.get(
            @bridge.get(v_rows, @bridge.text(v_start_y)),
            @bridge.text(v_start_x),
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.call(v_typed_codes, "has", [v_code])),
                ),
                () => {
                  @bridge.value(
                    !@bridge.loose_equal(
                      @bridge.get(
                        @bridge.get(v_component_rows, @bridge.text(v_start_y)),
                        @bridge.text(v_start_x),
                      ),
                      @bridge.null_value,
                    ),
                  )
                },
              ),
            ) {
            continue
          }
          let v_cells : @bridge.V = @bridge.list([
            @bridge.list([v_start_x, v_start_y]),
          ])
          @bridge.put(
            @bridge.get(v_component_rows, @bridge.text(v_start_y)),
            @bridge.text(v_start_x),
            @bridge.value(false),
          )
          |> ignore
          let mut v_min_x : @bridge.V = v_start_x
          let mut v_min_y : @bridge.V = v_start_y
          {
            let mut v_cursor : @bridge.V = @bridge.value(0)
            let mut first_2887 = true
            while true {
              if first_2887 {
                first_2887 = false
              } else {
                ({
                  v_cursor = @bridge.add(v_cursor, @bridge.value(1))
                  v_cursor
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_cursor,
                      @bridge.get(v_cells, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let group_2960 : @bridge.V = @bridge.get(
                v_cells,
                @bridge.text(v_cursor),
              )
              let v_x : @bridge.V = @bridge.get(group_2960, "0")
              let v_y : @bridge.V = @bridge.get(group_2960, "1")
              ({
                v_min_x = @bridge.call(@bridge.global("Math"), "min", [
                  v_min_x, v_x,
                ])
                v_min_x
              })
              |> ignore
              ({
                v_min_y = @bridge.call(@bridge.global("Math"), "min", [
                  v_min_y, v_y,
                ])
                v_min_y
              })
              |> ignore
              for
                item_3057 in @bridge.entries(
                  @bridge.list([
                    @bridge.list([@bridge.add(v_x, @bridge.value(1)), v_y]),
                    @bridge.list([
                      @bridge.value(
                        @bridge.number(v_x) - @bridge.number(@bridge.value(1)),
                      ),
                      v_y,
                    ]),
                    @bridge.list([v_x, @bridge.add(v_y, @bridge.value(1))]),
                    @bridge.list([
                      v_x,
                      @bridge.value(
                        @bridge.number(v_y) - @bridge.number(@bridge.value(1)),
                      ),
                    ]),
                  ]),
                ) {
                let group_3068 : @bridge.V = item_3057
                let v_next_x : @bridge.V = @bridge.get(group_3068, "0")
                let v_next_y : @bridge.V = @bridge.get(group_3068, "1")
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.and_then(
                              @bridge.value(
                                @bridge.compare(
                                  v_next_x,
                                  @bridge.value(0),
                                  ">=",
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.compare(v_next_x, v_width.val, "<"),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  v_next_y,
                                  @bridge.value(0),
                                  ">=",
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(v_next_y, v_height.val, "<"),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(v_rows, @bridge.text(v_next_y)),
                                @bridge.text(v_next_x),
                              ),
                              v_code,
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.loose_equal(
                            @bridge.get(
                              @bridge.get(
                                v_component_rows,
                                @bridge.text(v_next_y),
                              ),
                              @bridge.text(v_next_x),
                            ),
                            @bridge.null_value,
                          ),
                        )
                      },
                    ),
                  ) {
                  @bridge.put(
                    @bridge.get(v_component_rows, @bridge.text(v_next_y)),
                    @bridge.text(v_next_x),
                    @bridge.value(false),
                  )
                  |> ignore
                  @bridge.call(v_cells, "push", [
                    @bridge.list([v_next_x, v_next_y]),
                  ])
                  |> ignore
                }
              }
            }
          }
          for item_3544 in @bridge.entries(v_cells) {
            let group_3555 : @bridge.V = item_3544
            let v_x : @bridge.V = @bridge.get(group_3555, "0")
            let v_y : @bridge.V = @bridge.get(group_3555, "1")
            @bridge.put(
              @bridge.get(v_component_rows, @bridge.text(v_y)),
              @bridge.text(v_x),
              @bridge.object([
                ("index", v_component_index),
                ("anchorX", v_min_x),
                ("anchorY", v_min_y),
              ]),
            )
            |> ignore
          }
          ({
            v_component_index = @bridge.add(v_component_index, @bridge.value(1))
            v_component_index
          })
          |> ignore
        }
      }
    }
    @bridge.put(
      @bridge.global("globalThis"),
      "__wenyuReferenceBuildingComponentRows",
      v_component_rows,
    )
    |> ignore
    @bridge.missing
  })
  v_load_wenyu_reference_buildings.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "loadJsonGlobal"), [
          @bridge.get(bindings, "WENYU_REFERENCE_BUILDINGS_SNAPSHOT"),
        ]),
      )
      |> ignore
      @bridge.checked_invoke(v_index_wenyu_reference_building_components.val, [])
      |> ignore
      @bridge.missing
    })
  })
  v_load_wenyu_reference_roads.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "loadJsonGlobal"), [
          @bridge.get(bindings, "WENYU_REFERENCE_ROADS_SNAPSHOT"),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_validate_energy_valley_osm_block_graph.val = @bridge.value((
    v_snapshot : @bridge.V,
  ) => {
    let v_metrics : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_points : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_routing_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_edges : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_bridge_span_vertices : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_components : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_expected : @bridge.V = v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__m_e_t_r_i_c_s.val
    v_metrics.val = @bridge.get(v_snapshot, "metrics")
    v_points.val = @bridge.get(v_snapshot, "points")
    v_routing_nodes.val = @bridge.get(
      @bridge.get(v_snapshot, "graph"),
      "routingNodes",
    )
    v_edges.val = @bridge.get(@bridge.get(v_snapshot, "graph"), "edges")
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.alternative(
                                      @bridge.alternative(
                                        @bridge.alternative(
                                          @bridge.alternative(
                                            @bridge.alternative(
                                              @bridge.alternative(
                                                @bridge.alternative(
                                                  @bridge.alternative(
                                                    @bridge.alternative(
                                                      @bridge.alternative(
                                                        @bridge.alternative(
                                                          @bridge.alternative(
                                                            @bridge.alternative(
                                                              @bridge.alternative(
                                                                @bridge.alternative(
                                                                  @bridge.value(
                                                                    !@bridge.equal(
                                                                      @bridge.get(
                                                                        v_snapshot,
                                                                        "schema",
                                                                      ),
                                                                      @bridge.value(
                                                                        "moontown.energy-valley.osm_block_graph.v1",
                                                                      ),
                                                                    ),
                                                                  ),
                                                                  () => {
                                                                    @bridge.value(
                                                                      !@bridge.equal(
                                                                        @bridge.get(
                                                                          v_snapshot,
                                                                          "runtimeEligible",
                                                                        ),
                                                                        @bridge.value(
                                                                          false,
                                                                        ),
                                                                      ),
                                                                    )
                                                                  },
                                                                ),
                                                                () => {
                                                                  @bridge.value(
                                                                    !@bridge.equal(
                                                                      @bridge.get(
                                                                        @bridge.get(
                                                                          v_snapshot,
                                                                          "provenance",
                                                                        ),
                                                                        "source",
                                                                      ),
                                                                      @bridge.value(
                                                                        "OpenStreetMap",
                                                                      ),
                                                                    ),
                                                                  )
                                                                },
                                                              ),
                                                              () => {
                                                                @bridge.value(
                                                                  !@bridge.equal(
                                                                    @bridge.get(
                                                                      @bridge.get(
                                                                        v_snapshot,
                                                                        "provenance",
                                                                      ),
                                                                      "license",
                                                                    ),
                                                                    @bridge.value(
                                                                      "ODbL-1.0",
                                                                    ),
                                                                  ),
                                                                )
                                                              },
                                                            ),
                                                            () => {
                                                              @bridge.value(
                                                                !@bridge.equal(
                                                                  @bridge.get(
                                                                    @bridge.get(
                                                                      v_snapshot,
                                                                      "calibration",
                                                                    ),
                                                                    "rotationDegrees",
                                                                  ),
                                                                  @bridge.value(
                                                                    22.924436871,
                                                                  ),
                                                                ),
                                                              )
                                                            },
                                                          ),
                                                          () => {
                                                            @bridge.value(
                                                              !@bridge.equal(
                                                                @bridge.get(
                                                                  @bridge.get(
                                                                    v_snapshot, "calibration",
                                                                  ),
                                                                  "scaleMetresPerTile",
                                                                ),
                                                                @bridge.value(
                                                                  37.86186326908114,
                                                                ),
                                                              ),
                                                            )
                                                          },
                                                        ),
                                                        () => {
                                                          @bridge.value(
                                                            !@bridge.equal(
                                                              @bridge.get(
                                                                @bridge.get(
                                                                  v_snapshot, "calibration",
                                                                ),
                                                                "rmsTiles",
                                                              ),
                                                              @bridge.value(
                                                                0.476397,
                                                              ),
                                                            ),
                                                          )
                                                        },
                                                      ),
                                                      () => {
                                                        @bridge.value(
                                                          !@bridge.equal(
                                                            @bridge.get(
                                                              @bridge.get(
                                                                v_snapshot, "tileGrid",
                                                              ),
                                                              "width",
                                                            ),
                                                            @bridge.value(256),
                                                          ),
                                                        )
                                                      },
                                                    ),
                                                    () => {
                                                      @bridge.value(
                                                        !@bridge.equal(
                                                          @bridge.get(
                                                            @bridge.get(
                                                              v_snapshot, "tileGrid",
                                                            ),
                                                            "height",
                                                          ),
                                                          @bridge.value(144),
                                                        ),
                                                      )
                                                    },
                                                  ),
                                                  () => {
                                                    @bridge.value(
                                                      !@bridge.equal(
                                                        @bridge.get(
                                                          @bridge.get(
                                                            v_snapshot, "tileGrid",
                                                          ),
                                                          "coordinateUnit",
                                                        ),
                                                        @bridge.value(
                                                          "millitile",
                                                        ),
                                                      ),
                                                    )
                                                  },
                                                ),
                                                () => {
                                                  @bridge.value(
                                                    !@bridge.equal(
                                                      @bridge.get(
                                                        v_metrics.val,
                                                        "intersections",
                                                      ),
                                                      @bridge.get(
                                                        v_expected, "intersections",
                                                      ),
                                                    ),
                                                  )
                                                },
                                              ),
                                              () => {
                                                @bridge.value(
                                                  !@bridge.equal(
                                                    @bridge.get(
                                                      v_metrics.val,
                                                      "routingNodes",
                                                    ),
                                                    @bridge.get(
                                                      v_expected, "routingNodes",
                                                    ),
                                                  ),
                                                )
                                              },
                                            ),
                                            () => {
                                              @bridge.value(
                                                !@bridge.equal(
                                                  @bridge.get(
                                                    v_metrics.val,
                                                    "totalNodes",
                                                  ),
                                                  @bridge.get(
                                                    v_expected, "totalNodes",
                                                  ),
                                                ),
                                              )
                                            },
                                          ),
                                          () => {
                                            @bridge.value(
                                              !@bridge.equal(
                                                @bridge.get(
                                                  v_metrics.val,
                                                  "edges",
                                                ),
                                                @bridge.get(v_expected, "edges"),
                                              ),
                                            )
                                          },
                                        ),
                                        () => {
                                          @bridge.value(
                                            !@bridge.equal(
                                              @bridge.get(
                                                v_metrics.val,
                                                "components",
                                              ),
                                              @bridge.get(
                                                v_expected, "components",
                                              ),
                                            ),
                                          )
                                        },
                                      ),
                                      () => {
                                        @bridge.value(
                                          !@bridge.equal(
                                            @bridge.get(
                                              v_metrics.val,
                                              "cycleRank",
                                            ),
                                            @bridge.get(v_expected, "cycleRank"),
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        !@bridge.equal(
                                          @bridge.get(v_metrics.val, "bridges"),
                                          @bridge.get(v_expected, "bridges"),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.equal(
                                        @bridge.get(
                                          v_metrics.val,
                                          "bridgeSpanVertices",
                                        ),
                                        @bridge.get(
                                          v_expected, "bridgeSpanVertices",
                                        ),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.equal(
                                      @bridge.get(
                                        @bridge.get(v_metrics.val, "kinds"),
                                        "t",
                                      ),
                                      @bridge.get(v_expected, "t"),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(
                                      @bridge.get(v_metrics.val, "kinds"),
                                      "cross",
                                    ),
                                    @bridge.get(v_expected, "cross"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(
                                    @bridge.get(v_metrics.val, "kinds"),
                                    "complex",
                                  ),
                                  @bridge.get(v_expected, "complex"),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(
                                  @bridge.get(v_metrics.val, "confidence"),
                                  "high",
                                ),
                                @bridge.get(v_expected, "high"),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(
                                @bridge.get(v_metrics.val, "confidence"),
                                "medium",
                              ),
                              @bridge.get(v_expected, "medium"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(v_metrics.val, "confidence"),
                              "review",
                            ),
                            @bridge.get(v_expected, "review"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(@bridge.global("Array"), "isArray", [
                            v_points.val,
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_points.val, "length"),
                        @bridge.get(v_expected, "intersections"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        v_routing_nodes.val,
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_routing_nodes.val, "length"),
                    @bridge.get(v_expected, "routingNodes"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [v_edges.val]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_edges.val, "length"),
                @bridge.get(v_expected, "edges"),
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    let v_endpoints : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_coordinates : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_point_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_kind_counts : @bridge.V = @bridge.object([
      ("t", @bridge.value(0)),
      ("cross", @bridge.value(0)),
      ("complex", @bridge.value(0)),
    ])
    let v_confidence_counts : @bridge.V = @bridge.object([
      ("high", @bridge.value(0)),
      ("medium", @bridge.value(0)),
      ("review", @bridge.value(0)),
    ])
    for item_6392 in @bridge.entries(v_points.val) {
      let v_point : @bridge.V = item_6392
      let v_coordinate : @bridge.V = @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_point, "xMillis")) +
        ":" +
        @bridge.text(@bridge.get(v_point, "yMillis")) +
        "",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.value(
                                      !@bridge.truth(
                                        @bridge.call(
                                          @bridge.construct(
                                            @bridge.global("RegExp"),
                                            [
                                              @bridge.value(
                                                "^intersection-[0-9]{3}$",
                                              ),
                                              @bridge.value(""),
                                            ],
                                          ),
                                          "test",
                                          [
                                            @bridge.alternative(
                                              @bridge.get(v_point, "id"),
                                              () => @bridge.value(""),
                                            ),
                                          ],
                                        ),
                                      ),
                                    ),
                                    () => {
                                      @bridge.call(v_point_ids, "has", [
                                        @bridge.get(v_point, "id"),
                                      ])
                                    },
                                  ),
                                  () => {
                                    @bridge.call(v_coordinates, "has", [
                                      v_coordinate,
                                    ])
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.truth(
                                      @bridge.call(
                                        @bridge.global("Number"),
                                        "isInteger",
                                        [@bridge.get(v_point, "xMillis")],
                                      ),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.compare(
                                    @bridge.get(v_point, "xMillis"),
                                    @bridge.value(0),
                                    "<",
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  @bridge.get(v_point, "xMillis"),
                                  @bridge.value(256000),
                                  ">",
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(
                                  @bridge.global("Number"),
                                  "isInteger",
                                  [@bridge.get(v_point, "yMillis")],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_point, "yMillis"),
                              @bridge.value(0),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_point, "yMillis"),
                            @bridge.value(144000),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.list([
                              @bridge.value("t"),
                              @bridge.value("cross"),
                              @bridge.value("complex"),
                            ]),
                            "includes",
                            [@bridge.get(v_point, "kind")],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isInteger", [
                          @bridge.get(v_point, "degree"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_point, "degree"),
                      @bridge.value(1),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_point, "degree"),
                    @bridge.value(12),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("high"),
                      @bridge.value("medium"),
                      @bridge.value("review"),
                    ]),
                    "includes",
                    [
                      @bridge.get(
                        @bridge.get(v_point, "semanticEvidence"),
                        "confidence",
                      ),
                    ],
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.call(v_point_ids, "add", [@bridge.get(v_point, "id")]) |> ignore
      @bridge.call(v_coordinates, "add", [v_coordinate]) |> ignore
      @bridge.call(v_endpoints, "set", [@bridge.get(v_point, "id"), v_point])
      |> ignore
      @bridge.put(
        v_kind_counts,
        @bridge.text(@bridge.get(v_point, "kind")),
        @bridge.add(
          @bridge.get(v_kind_counts, @bridge.text(@bridge.get(v_point, "kind"))),
          @bridge.value(1),
        ),
      )
      |> ignore
      @bridge.put(
        v_confidence_counts,
        @bridge.text(
          @bridge.get(@bridge.get(v_point, "semanticEvidence"), "confidence"),
        ),
        @bridge.add(
          @bridge.get(
            v_confidence_counts,
            @bridge.text(
              @bridge.get(
                @bridge.get(v_point, "semanticEvidence"),
                "confidence",
              ),
            ),
          ),
          @bridge.value(1),
        ),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_kind_counts, "t"),
                      @bridge.get(v_expected, "t"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_kind_counts, "cross"),
                        @bridge.get(v_expected, "cross"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_kind_counts, "complex"),
                      @bridge.get(v_expected, "complex"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_confidence_counts, "high"),
                    @bridge.get(v_expected, "high"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_confidence_counts, "medium"),
                  @bridge.get(v_expected, "medium"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_confidence_counts, "review"),
                @bridge.get(v_expected, "review"),
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    for item_7579 in @bridge.entries(v_routing_nodes.val) {
      let v_node : @bridge.V = item_7579
      let v_coordinate : @bridge.V = @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_node, "xMillis")) +
        ":" +
        @bridge.text(@bridge.get(v_node, "yMillis")) +
        "",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.value(
                                    @bridge.kind(@bridge.get(v_node, "id")),
                                  ),
                                  @bridge.value("string"),
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.truth(@bridge.get(v_node, "id")),
                                )
                              },
                            ),
                            () => {
                              @bridge.call(v_endpoints, "has", [
                                @bridge.get(v_node, "id"),
                              ])
                            },
                          ),
                          () => {
                            @bridge.call(v_coordinates, "has", [v_coordinate])
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.global("Number"),
                                "isInteger",
                                [@bridge.get(v_node, "xMillis")],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_node, "xMillis"),
                            @bridge.value(0),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_node, "xMillis"),
                          @bridge.value(256000),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isInteger", [
                          @bridge.get(v_node, "yMillis"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_node, "yMillis"),
                      @bridge.value(0),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_node, "yMillis"),
                    @bridge.value(144000),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("map-boundary"),
                      @bridge.value("road-terminal"),
                    ]),
                    "includes",
                    [@bridge.get(v_node, "reason")],
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.call(v_coordinates, "add", [v_coordinate]) |> ignore
      @bridge.call(v_endpoints, "set", [@bridge.get(v_node, "id"), v_node])
      |> ignore
    }
    let v_edge_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_graph_nodes : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_adjacency : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_edge_degrees : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let mut v_bridge_count : @bridge.V = @bridge.value(0)
    v_bridge_span_vertices.val = @bridge.value(0)
    let v_connect : @bridge.V = @bridge.value((
      v_from : @bridge.V,
      v_to : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_adjacency, "has", [v_from])),
          ),
        ) {
        @bridge.call(v_adjacency, "set", [
          v_from,
          @bridge.construct(@bridge.global("Set"), []),
        ])
        |> ignore
      }
      @bridge.call(@bridge.call(v_adjacency, "get", [v_from]), "add", [v_to])
      |> ignore
      @bridge.missing
    })
    for item_8453 in @bridge.entries(v_edges.val) {
      let v_edge : @bridge.V = item_8453
      let v_from : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_to : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_path : @bridge.V = @bridge.get(v_edge, "pathMillis")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.construct(@bridge.global("RegExp"), [
                                  @bridge.value("^edge-[0-9]{4}$"),
                                  @bridge.value(""),
                                ]),
                                "test",
                                [
                                  @bridge.alternative(
                                    @bridge.get(v_edge, "id"),
                                    () => @bridge.value(""),
                                  ),
                                ],
                              ),
                            ),
                          ),
                          () => {
                            @bridge.call(v_edge_ids, "has", [
                              @bridge.get(v_edge, "id"),
                            ])
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(v_endpoints, "has", [
                                @bridge.get(v_edge, "from"),
                              ]),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_endpoints, "has", [
                              @bridge.get(v_edge, "to"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_edge, "from"),
                          @bridge.get(v_edge, "to"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Array"), "isArray", [
                          v_path,
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_path, "length"),
                      @bridge.value(2),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("high"),
                        @bridge.value("medium"),
                        @bridge.value("review"),
                      ]),
                      "includes",
                      [@bridge.get(v_edge, "confidence")],
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_edge, "bridgeSpans"),
                  ]),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      for item_8878 in @bridge.entries(v_path) {
        let v_point : @bridge.V = item_8878
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(@bridge.global("Array"), "isArray", [
                                v_point,
                              ]),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(v_point, "length"),
                                @bridge.value(2),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.global("Number"),
                                "isInteger",
                                [
                                  @bridge.get(
                                    v_point,
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                ],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                            @bridge.value(0),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                          @bridge.value(256000),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isInteger", [
                          @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                      @bridge.value(0),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                    @bridge.value(144000),
                    ">",
                  ),
                )
              },
            ),
          ) {
          return @bridge.value(false)
        }
      }
      v_from.val = @bridge.call(v_endpoints, "get", [
        @bridge.get(v_edge, "from"),
      ])
      v_to.val = @bridge.call(v_endpoints, "get", [@bridge.get(v_edge, "to")])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(v_path, @bridge.text(@bridge.value(0))),
                      @bridge.text(@bridge.value(0)),
                    ),
                    @bridge.get(v_from.val, "xMillis"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_path, @bridge.text(@bridge.value(0))),
                        @bridge.text(@bridge.value(1)),
                      ),
                      @bridge.get(v_from.val, "yMillis"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(
                        v_path,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_path, "length")) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    @bridge.get(v_to.val, "xMillis"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      v_path,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_path, "length")) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @bridge.text(@bridge.value(1)),
                  ),
                  @bridge.get(v_to.val, "yMillis"),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let mut v_previous_to : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(1)),
      )
      for item_9479 in @bridge.entries(@bridge.get(v_edge, "bridgeSpans")) {
        let v_span : @bridge.V = item_9479
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(@bridge.global("Number"), "isInteger", [
                            @bridge.get(v_span, "fromIndex"),
                          ]),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.global("Number"),
                              "isInteger",
                              [@bridge.get(v_span, "toIndex")],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_span, "fromIndex"),
                          @bridge.value(0),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_span, "fromIndex"),
                        @bridge.get(v_span, "toIndex"),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_span, "toIndex"),
                      @bridge.get(v_path, "length"),
                      ">=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_span, "fromIndex"),
                    v_previous_to,
                    "<=",
                  ),
                )
              },
            ),
          ) {
          return @bridge.value(false)
        }
        ({
          v_previous_to = @bridge.get(v_span, "toIndex")
          v_previous_to
        })
        |> ignore
        ({
          v_bridge_count = @bridge.add(v_bridge_count, @bridge.value(1))
          v_bridge_count
        })
        |> ignore
        ({
          v_bridge_span_vertices.val = @bridge.add(
            v_bridge_span_vertices.val,
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.get(v_span, "toIndex")) -
                @bridge.number(@bridge.get(v_span, "fromIndex")),
              ),
              @bridge.value(1),
            ),
          )
          v_bridge_span_vertices.val
        })
        |> ignore
      }
      @bridge.call(v_edge_ids, "add", [@bridge.get(v_edge, "id")]) |> ignore
      @bridge.call(v_graph_nodes, "add", [@bridge.get(v_edge, "from")])
      |> ignore
      @bridge.call(v_graph_nodes, "add", [@bridge.get(v_edge, "to")]) |> ignore
      @bridge.call(v_edge_degrees, "set", [
        @bridge.get(v_edge, "from"),
        @bridge.add(
          @bridge.alternative(
            @bridge.call(v_edge_degrees, "get", [@bridge.get(v_edge, "from")]),
            () => @bridge.value(0),
          ),
          @bridge.value(1),
        ),
      ])
      |> ignore
      @bridge.call(v_edge_degrees, "set", [
        @bridge.get(v_edge, "to"),
        @bridge.add(
          @bridge.alternative(
            @bridge.call(v_edge_degrees, "get", [@bridge.get(v_edge, "to")]),
            () => @bridge.value(0),
          ),
          @bridge.value(1),
        ),
      ])
      |> ignore
      @bridge.invoke(v_connect, [
        @bridge.get(v_edge, "from"),
        @bridge.get(v_edge, "to"),
      ])
      |> ignore
      @bridge.invoke(v_connect, [
        @bridge.get(v_edge, "to"),
        @bridge.get(v_edge, "from"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_edge_ids, "size"),
                      @bridge.get(v_expected, "edges"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_graph_nodes, "size"),
                        @bridge.get(v_expected, "totalNodes"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      v_bridge_count,
                      @bridge.get(v_expected, "bridges"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    v_bridge_span_vertices.val,
                    @bridge.get(v_expected, "bridgeSpanVertices"),
                  ),
                )
              },
            ),
            () => {
              @bridge.call(v_points.val, "some", [
                @bridge.value((v_point : @bridge.V) => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_graph_nodes, "has", [
                        @bridge.get(v_point, "id"),
                      ]),
                    ),
                  )
                }),
              ])
            },
          ),
          () => {
            @bridge.call(v_routing_nodes.val, "some", [
              @bridge.value((v_node : @bridge.V) => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_graph_nodes, "has", [
                      @bridge.get(v_node, "id"),
                    ]),
                  ),
                )
              }),
            ])
          },
        ),
      ) {
      return @bridge.value(false)
    }
    for item_10527 in @bridge.entries(v_points.val) {
      let v_point : @bridge.V = item_10527
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.alternative(
                @bridge.call(v_edge_degrees, "get", [@bridge.get(v_point, "id")]),
                () => @bridge.value(0),
              ),
              @bridge.get(v_point, "degree"),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
    }
    v_components.val = @bridge.value(0)
    let v_visited : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    for item_10684 in @bridge.entries(v_graph_nodes) {
      let v_start : @bridge.V = item_10684
      if @bridge.truth(@bridge.call(v_visited, "has", [v_start])) {
        continue
      }
      ({
        v_components.val = @bridge.add(v_components.val, @bridge.value(1))
        v_components.val
      })
      |> ignore
      let v_pending : @bridge.V = @bridge.list([v_start])
      @bridge.call(v_visited, "add", [v_start]) |> ignore
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_10830 = true
      while true {
        if first_10830 {
          first_10830 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(v_index, @bridge.get(v_pending, "length"), "<"),
            ),
          ) {
          break
        }
        for
          item_10894 in @bridge.entries(
            @bridge.alternative(
              @bridge.call(v_adjacency, "get", [
                @bridge.get(v_pending, @bridge.text(v_index)),
              ]),
              () => @bridge.list([]),
            ),
          ) {
          let v_neighbor : @bridge.V = item_10894
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_visited, "has", [v_neighbor])),
              ),
            ) {
            @bridge.call(v_visited, "add", [v_neighbor]) |> ignore
            @bridge.call(v_pending, "push", [v_neighbor]) |> ignore
          }
        }
      }
    }
    return @bridge.and_then(
      @bridge.value(
        @bridge.equal(v_components.val, @bridge.get(v_expected, "components")),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_expected, "cycleRank"),
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.get(v_expected, "edges")) -
                @bridge.number(@bridge.get(v_expected, "totalNodes")),
              ),
              v_components.val,
            ),
          ),
        )
      },
    )
  })
  v_accept_energy_valley_osm_block_graph.val = @bridge.value(() => {
    let v_valid : @bridge.V = @bridge.invoke(
      v_validate_energy_valley_osm_block_graph.val,
      [
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
        ),
      ],
    )
    @bridge.put(
      @bridge.global("globalThis"),
      "__moontownEnergyValleyOsmBlockGraphValidated",
      v_valid,
    )
    |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_valid))) {
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyOsmBlockGraph",
        @bridge.null_value,
      )
      |> ignore
    }
    return v_valid
  })
  v_load_energy_valley_osm_block_graph.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "loadJsonGlobal"), [
          @bridge.get(bindings, "ENERGY_VALLEY_OSM_BLOCK_GRAPH_SNAPSHOT"),
        ]),
      )
      |> ignore
      @bridge.checked_invoke(v_accept_energy_valley_osm_block_graph.val, [])
      |> ignore
      @bridge.missing
    })
  })
  v_exact_intersection_metrics.val = @bridge.value((v_metrics : @bridge.V) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_metrics, "points"),
                                @bridge.get(
                                  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val,
                                  "points",
                                ),
                              ),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_metrics, "tJunctions"),
                                  @bridge.get(
                                    v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val,
                                    "tJunctions",
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_metrics, "crossIntersections"),
                                @bridge.get(
                                  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val,
                                  "crossIntersections",
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_metrics, "complexIntersections"),
                              @bridge.get(
                                v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val,
                                "complexIntersections",
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_metrics, "roofBlobsDiscarded"),
                            @bridge.value(2),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_metrics, "externalArmCounts"),
                            @bridge.text(@bridge.value("3")),
                          ),
                          @bridge.value(84),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_metrics, "externalArmCounts"),
                          @bridge.text(@bridge.value("4")),
                        ),
                        @bridge.value(55),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_metrics, "externalArmCounts"),
                        @bridge.text(@bridge.value("5")),
                      ),
                      @bridge.value(3),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_metrics, "externalArmCounts"),
                      @bridge.text(@bridge.value("6")),
                    ),
                    @bridge.value(1),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(v_metrics, "externalArmCounts"),
                    @bridge.text(@bridge.value("8")),
                  ),
                  @bridge.value(2),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(v_metrics, "semanticConfidence"),
                  "high",
                ),
                @bridge.get(
                  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val,
                  "high",
                ),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(v_metrics, "semanticConfidence"),
                "medium",
              ),
              @bridge.get(
                v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val,
                "medium",
              ),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_metrics, "semanticConfidence"), "review"),
            @bridge.get(
              v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val,
              "review",
            ),
          ),
        )
      },
    )
  })
  v_validate_wenyu_reference_intersection_points.val = @bridge.value((
    v_snapshot : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.alternative(
                                      @bridge.alternative(
                                        @bridge.alternative(
                                          @bridge.alternative(
                                            @bridge.alternative(
                                              @bridge.alternative(
                                                @bridge.alternative(
                                                  @bridge.alternative(
                                                    @bridge.alternative(
                                                      @bridge.alternative(
                                                        @bridge.alternative(
                                                          @bridge.alternative(
                                                            @bridge.alternative(
                                                              @bridge.value(
                                                                !@bridge.truth(
                                                                  @bridge.call(
                                                                    @bridge.list([
                                                                        @bridge.value(
                                                                          "moontown.wenyu_reference_intersections.v1",
                                                                        ),
                                                                        @bridge.value(
                                                                          "moontown.wenyu_reference_intersections.v2",
                                                                        ),
                                                                      ],
                                                                    ),
                                                                    "includes",
                                                                    [
                                                                      @bridge.get(
                                                                        v_snapshot,
                                                                        "schema",
                                                                      ),
                                                                    ],
                                                                  ),
                                                                ),
                                                              ),
                                                              () => {
                                                                @bridge.value(
                                                                  !@bridge.equal(
                                                                    @bridge.get(
                                                                      @bridge.get(
                                                                        v_snapshot,
                                                                        "tileGrid",
                                                                      ),
                                                                      "width",
                                                                    ),
                                                                    @bridge.value(
                                                                      256,
                                                                    ),
                                                                  ),
                                                                )
                                                              },
                                                            ),
                                                            () => {
                                                              @bridge.value(
                                                                !@bridge.equal(
                                                                  @bridge.get(
                                                                    @bridge.get(
                                                                      v_snapshot,
                                                                      "tileGrid",
                                                                    ),
                                                                    "height",
                                                                  ),
                                                                  @bridge.value(
                                                                    144,
                                                                  ),
                                                                ),
                                                              )
                                                            },
                                                          ),
                                                          () => {
                                                            @bridge.value(
                                                              !@bridge.equal(
                                                                @bridge.get(
                                                                  @bridge.get(
                                                                    v_snapshot, "tileGrid",
                                                                  ),
                                                                  "coordinateUnit",
                                                                ),
                                                                @bridge.value(
                                                                  "millitile",
                                                                ),
                                                              ),
                                                            )
                                                          },
                                                        ),
                                                        () => {
                                                          @bridge.value(
                                                            !@bridge.equal(
                                                              @bridge.get(
                                                                v_snapshot, "runtimeEligible",
                                                              ),
                                                              @bridge.value(
                                                                false,
                                                              ),
                                                            ),
                                                          )
                                                        },
                                                      ),
                                                      () => {
                                                        @bridge.value(
                                                          !@bridge.equal(
                                                            @bridge.get(
                                                              @bridge.get(
                                                                @bridge.get(
                                                                  v_snapshot, "source",
                                                                ),
                                                                "image",
                                                              ),
                                                              "path",
                                                            ),
                                                            @bridge.value(
                                                              "asset://tilemap/wenyu_topdown_semantic.png",
                                                            ),
                                                          ),
                                                        )
                                                      },
                                                    ),
                                                    () => {
                                                      @bridge.value(
                                                        !@bridge.equal(
                                                          @bridge.get(
                                                            @bridge.get(
                                                              @bridge.get(
                                                                v_snapshot, "source",
                                                              ),
                                                              "image",
                                                            ),
                                                            "sha256",
                                                          ),
                                                          @bridge.value(
                                                            "sha256:10d09f3fb45da0e6dbcfb89dee19051df23d8be4b6b5e28aafbd51817c64d93b",
                                                          ),
                                                        ),
                                                      )
                                                    },
                                                  ),
                                                  () => {
                                                    @bridge.value(
                                                      !@bridge.equal(
                                                        @bridge.get(
                                                          @bridge.get(
                                                            @bridge.get(
                                                              v_snapshot, "source",
                                                            ),
                                                            "image",
                                                          ),
                                                          "width",
                                                        ),
                                                        @bridge.value(1672),
                                                      ),
                                                    )
                                                  },
                                                ),
                                                () => {
                                                  @bridge.value(
                                                    !@bridge.equal(
                                                      @bridge.get(
                                                        @bridge.get(
                                                          @bridge.get(
                                                            v_snapshot, "source",
                                                          ),
                                                          "image",
                                                        ),
                                                        "height",
                                                      ),
                                                      @bridge.value(941),
                                                    ),
                                                  )
                                                },
                                              ),
                                              () => {
                                                @bridge.value(
                                                  !@bridge.equal(
                                                    @bridge.get(
                                                      @bridge.get(
                                                        @bridge.get(
                                                          v_snapshot, "source",
                                                        ),
                                                        "semanticLabels",
                                                      ),
                                                      "path",
                                                    ),
                                                    @bridge.value(
                                                      "asset://tilemap/wenyu_reference_labels.json",
                                                    ),
                                                  ),
                                                )
                                              },
                                            ),
                                            () => {
                                              @bridge.value(
                                                !@bridge.equal(
                                                  @bridge.get(
                                                    @bridge.get(
                                                      @bridge.get(
                                                        v_snapshot, "source",
                                                      ),
                                                      "semanticLabels",
                                                    ),
                                                    "sha256",
                                                  ),
                                                  @bridge.value(
                                                    "sha256:9b93cc1b9c55aa26ec5e2e21b177aea4cba97940e2a78fea06d36d04d84f6d89",
                                                  ),
                                                ),
                                              )
                                            },
                                          ),
                                          () => {
                                            @bridge.value(
                                              !@bridge.equal(
                                                @bridge.get(
                                                  @bridge.get(
                                                    @bridge.get(
                                                      v_snapshot, "source",
                                                    ),
                                                    "semanticLabels",
                                                  ),
                                                  "schema",
                                                ),
                                                @bridge.value(
                                                  "moontown.wenyu_reference_labels.v3",
                                                ),
                                              ),
                                            )
                                          },
                                        ),
                                        () => {
                                          @bridge.value(
                                            !@bridge.equal(
                                              @bridge.get(
                                                @bridge.get(
                                                  @bridge.get(
                                                    v_snapshot, "source",
                                                  ),
                                                  "semanticLabels",
                                                ),
                                                "role",
                                              ),
                                              @bridge.value(
                                                "independent confidence only; never a point filter",
                                              ),
                                            ),
                                          )
                                        },
                                      ),
                                      () => {
                                        @bridge.value(
                                          !@bridge.equal(
                                            @bridge.call(
                                              @bridge.global("JSON"),
                                              "stringify",
                                              [
                                                @bridge.get(
                                                  @bridge.get(
                                                    @bridge.get(
                                                      v_snapshot, "source",
                                                    ),
                                                    "semanticLabels",
                                                  ),
                                                  "roadCodes",
                                                ),
                                              ],
                                            ),
                                            @bridge.value("[\"M\",\"R\",\"b\"]"),
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        !@bridge.equal(
                                          @bridge.get(
                                            @bridge.get(
                                              v_snapshot, "authoringCalibration",
                                            ),
                                            "source",
                                          ),
                                          @bridge.value(
                                            "asset://tilemap/georeference/wenyu-town-georef-v1.json",
                                          ),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.equal(
                                        @bridge.get(
                                          @bridge.get(
                                            v_snapshot, "authoringCalibration",
                                          ),
                                          "model",
                                        ),
                                        @bridge.value("similarity"),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.equal(
                                      @bridge.get(
                                        @bridge.get(
                                          v_snapshot, "authoringCalibration",
                                        ),
                                        "rotationDegrees",
                                      ),
                                      @bridge.value(22.924436871),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(
                                      @bridge.get(
                                        v_snapshot, "authoringCalibration",
                                      ),
                                      "metersPerTile",
                                    ),
                                    @bridge.value(37.86186326908114),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(
                                    @bridge.get(
                                      v_snapshot, "authoringCalibration",
                                    ),
                                    "fitRmsTiles",
                                  ),
                                  @bridge.value(0.476397),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(
                                  @bridge.get(
                                    v_snapshot, "authoringCalibration",
                                  ),
                                  "runtimeEligible",
                                ),
                                @bridge.value(false),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(
                                @bridge.get(v_snapshot, "authoringCalibration"),
                                "appliedToPoints",
                              ),
                              @bridge.value(false),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(v_snapshot, "authoringCalibration"),
                              "scope",
                            ),
                            @bridge.value(
                              "authoring calibration only; no point transform or transport activation",
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(v_snapshot, "detector"),
                            "roofBlobHalfWidthMinimumPixels",
                          ),
                          @bridge.value(12),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_snapshot, "detector"),
                            "semanticConfidenceThresholdsMillis",
                          ),
                          "highMaximum",
                        ),
                        @bridge.value(750),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_snapshot, "detector"),
                          "semanticConfidenceThresholdsMillis",
                        ),
                        "mediumMaximum",
                      ),
                      @bridge.value(2000),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_exact_intersection_metrics.val, [
                      @bridge.get(v_snapshot, "metrics"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_snapshot, "points"),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_snapshot, "points"), "length"),
                @bridge.get(
                  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val,
                  "points",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_coordinates : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_kinds : @bridge.V = @bridge.object([
      ("t", @bridge.value(0)),
      ("cross", @bridge.value(0)),
      ("complex", @bridge.value(0)),
    ])
    let v_arm_counts : @bridge.V = @bridge.object([
      ("3", @bridge.value(0)),
      ("4", @bridge.value(0)),
      ("5", @bridge.value(0)),
      ("6", @bridge.value(0)),
      ("7", @bridge.value(0)),
      ("8", @bridge.value(0)),
    ])
    let v_confidence : @bridge.V = @bridge.object([
      ("high", @bridge.value(0)),
      ("medium", @bridge.value(0)),
      ("review", @bridge.value(0)),
    ])
    for item_15783 in @bridge.entries(@bridge.get(v_snapshot, "points")) {
      let v_point : @bridge.V = item_15783
      let v_nearest_cell : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_kind_arms_valid : @bridge.V = @bridge.alternative(
        @bridge.alternative(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_point, "kind"), @bridge.value("t")),
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_point, "externalArms"),
                  @bridge.value(3),
                ),
              )
            },
          ),
          () => {
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_point, "kind"),
                  @bridge.value("cross"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_point, "externalArms"),
                    @bridge.value(4),
                  ),
                )
              },
            )
          },
        ),
        () => {
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_point, "kind"),
                  @bridge.value("complex"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_point, "externalArms"),
                    @bridge.value(5),
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_point, "externalArms"),
                  @bridge.value(8),
                  "<=",
                ),
              )
            },
          )
        },
      )
      let v_distance : @bridge.V = @bridge.get(
        @bridge.get(v_point, "semanticEvidence"),
        "nearestDistanceMillis",
      )
      let v_expected_confidence : @bridge.V = if @bridge.truth(
          @bridge.value(@bridge.compare(v_distance, @bridge.value(750), "<=")),
        ) {
        @bridge.value("high")
      } else if @bridge.truth(
          @bridge.value(@bridge.compare(v_distance, @bridge.value(2000), "<=")),
        ) {
        @bridge.value("medium")
      } else {
        @bridge.value("review")
      }
      v_nearest_cell.val = @bridge.get(
        @bridge.get(v_point, "semanticEvidence"),
        "nearestCell",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.alternative(
                                    @bridge.alternative(
                                      @bridge.alternative(
                                        @bridge.alternative(
                                          @bridge.alternative(
                                            @bridge.alternative(
                                              @bridge.alternative(
                                                @bridge.alternative(
                                                  @bridge.alternative(
                                                    @bridge.alternative(
                                                      @bridge.alternative(
                                                        @bridge.alternative(
                                                          @bridge.alternative(
                                                            @bridge.alternative(
                                                              @bridge.alternative(
                                                                @bridge.alternative(
                                                                  @bridge.alternative(
                                                                    @bridge.value(
                                                                      !@bridge.truth(
                                                                        @bridge.call(
                                                                          @bridge.construct(
                                                                            @bridge.global(
                                                                              "RegExp",
                                                                            ),
                                                                            [
                                                                              @bridge.value(
                                                                                "^junction-[0-9]{3}$",
                                                                              ),
                                                                              @bridge.value(
                                                                                "",
                                                                              ),
                                                                            ],
                                                                          ),
                                                                          "test",
                                                                          [
                                                                            @bridge.alternative(
                                                                              @bridge.get(
                                                                                v_point,
                                                                                "id",
                                                                              ),
                                                                              () => {
                                                                                @bridge.value(
                                                                                  "",
                                                                                )
                                                                              },
                                                                            ),
                                                                          ],
                                                                        ),
                                                                      ),
                                                                    ),
                                                                    () => {
                                                                      @bridge.value(
                                                                        !@bridge.truth(
                                                                          @bridge.call(
                                                                            @bridge.global(
                                                                              "Number",
                                                                            ),
                                                                            "isInteger",
                                                                            [
                                                                              @bridge.get(
                                                                                v_point,
                                                                                "xMillis",
                                                                              ),
                                                                            ],
                                                                          ),
                                                                        ),
                                                                      )
                                                                    },
                                                                  ),
                                                                  () => {
                                                                    @bridge.value(
                                                                      @bridge.compare(
                                                                        @bridge.get(
                                                                          v_point,
                                                                          "xMillis",
                                                                        ),
                                                                        @bridge.value(
                                                                          0,
                                                                        ),
                                                                        "<",
                                                                      ),
                                                                    )
                                                                  },
                                                                ),
                                                                () => {
                                                                  @bridge.value(
                                                                    @bridge.compare(
                                                                      @bridge.get(
                                                                        v_point,
                                                                        "xMillis",
                                                                      ),
                                                                      @bridge.value(
                                                                        256000,
                                                                      ),
                                                                      ">=",
                                                                    ),
                                                                  )
                                                                },
                                                              ),
                                                              () => {
                                                                @bridge.value(
                                                                  !@bridge.truth(
                                                                    @bridge.call(
                                                                      @bridge.global(
                                                                        "Number",
                                                                      ),
                                                                      "isInteger",
                                                                      [
                                                                        @bridge.get(
                                                                          v_point,
                                                                          "yMillis",
                                                                        ),
                                                                      ],
                                                                    ),
                                                                  ),
                                                                )
                                                              },
                                                            ),
                                                            () => {
                                                              @bridge.value(
                                                                @bridge.compare(
                                                                  @bridge.get(
                                                                    v_point, "yMillis",
                                                                  ),
                                                                  @bridge.value(
                                                                    0,
                                                                  ),
                                                                  "<",
                                                                ),
                                                              )
                                                            },
                                                          ),
                                                          () => {
                                                            @bridge.value(
                                                              @bridge.compare(
                                                                @bridge.get(
                                                                  v_point, "yMillis",
                                                                ),
                                                                @bridge.value(
                                                                  144000,
                                                                ),
                                                                ">=",
                                                              ),
                                                            )
                                                          },
                                                        ),
                                                        () => {
                                                          @bridge.value(
                                                            !@bridge.truth(
                                                              @bridge.call(
                                                                @bridge.global(
                                                                  "Number",
                                                                ),
                                                                "isInteger",
                                                                [
                                                                  @bridge.get(
                                                                    @bridge.get(
                                                                      v_point, "sourcePixel",
                                                                    ),
                                                                    "x",
                                                                  ),
                                                                ],
                                                              ),
                                                            ),
                                                          )
                                                        },
                                                      ),
                                                      () => {
                                                        @bridge.value(
                                                          @bridge.compare(
                                                            @bridge.get(
                                                              @bridge.get(
                                                                v_point, "sourcePixel",
                                                              ),
                                                              "x",
                                                            ),
                                                            @bridge.value(0),
                                                            "<",
                                                          ),
                                                        )
                                                      },
                                                    ),
                                                    () => {
                                                      @bridge.value(
                                                        @bridge.compare(
                                                          @bridge.get(
                                                            @bridge.get(
                                                              v_point, "sourcePixel",
                                                            ),
                                                            "x",
                                                          ),
                                                          @bridge.value(1672),
                                                          ">=",
                                                        ),
                                                      )
                                                    },
                                                  ),
                                                  () => {
                                                    @bridge.value(
                                                      !@bridge.truth(
                                                        @bridge.call(
                                                          @bridge.global(
                                                            "Number",
                                                          ),
                                                          "isInteger",
                                                          [
                                                            @bridge.get(
                                                              @bridge.get(
                                                                v_point, "sourcePixel",
                                                              ),
                                                              "y",
                                                            ),
                                                          ],
                                                        ),
                                                      ),
                                                    )
                                                  },
                                                ),
                                                () => {
                                                  @bridge.value(
                                                    @bridge.compare(
                                                      @bridge.get(
                                                        @bridge.get(
                                                          v_point, "sourcePixel",
                                                        ),
                                                        "y",
                                                      ),
                                                      @bridge.value(0),
                                                      "<",
                                                    ),
                                                  )
                                                },
                                              ),
                                              () => {
                                                @bridge.value(
                                                  @bridge.compare(
                                                    @bridge.get(
                                                      @bridge.get(
                                                        v_point, "sourcePixel",
                                                      ),
                                                      "y",
                                                    ),
                                                    @bridge.value(941),
                                                    ">=",
                                                  ),
                                                )
                                              },
                                            ),
                                            () => {
                                              @bridge.value(
                                                !@bridge.truth(
                                                  @bridge.call(
                                                    @bridge.global("Number"),
                                                    "isInteger",
                                                    [
                                                      @bridge.get(
                                                        v_point, "externalArms",
                                                      ),
                                                    ],
                                                  ),
                                                ),
                                              )
                                            },
                                          ),
                                          () => {
                                            @bridge.value(
                                              !@bridge.truth(v_kind_arms_valid),
                                            )
                                          },
                                        ),
                                        () => {
                                          @bridge.value(
                                            !@bridge.truth(
                                              @bridge.call(
                                                @bridge.global("Number"),
                                                "isInteger",
                                                [
                                                  @bridge.get(
                                                    v_point, "sourceHalfWidthPixels",
                                                  ),
                                                ],
                                              ),
                                            ),
                                          )
                                        },
                                      ),
                                      () => {
                                        @bridge.value(
                                          @bridge.compare(
                                            @bridge.get(
                                              v_point, "sourceHalfWidthPixels",
                                            ),
                                            @bridge.value(1),
                                            "<",
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        @bridge.compare(
                                          @bridge.get(
                                            v_point, "sourceHalfWidthPixels",
                                          ),
                                          @bridge.value(12),
                                          ">=",
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.truth(
                                        @bridge.call(
                                          @bridge.global("Number"),
                                          "isInteger",
                                          [
                                            @bridge.get(
                                              v_point, "junctionCorePixels",
                                            ),
                                          ],
                                        ),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    @bridge.compare(
                                      @bridge.get(v_point, "junctionCorePixels"),
                                      @bridge.value(1),
                                      "<",
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.truth(
                                    @bridge.call(
                                      @bridge.global("Number"),
                                      "isInteger",
                                      [v_distance],
                                    ),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  v_distance,
                                  @bridge.value(0),
                                  "<",
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(
                                  @bridge.get(v_point, "semanticEvidence"),
                                  "confidence",
                                ),
                                v_expected_confidence,
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.global("Number"),
                                "isInteger",
                                [@bridge.get(v_nearest_cell.val, "x")],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_nearest_cell.val, "x"),
                            @bridge.value(0),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_nearest_cell.val, "x"),
                          @bridge.value(256),
                          ">=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isInteger", [
                          @bridge.get(v_nearest_cell.val, "y"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_nearest_cell.val, "y"),
                      @bridge.value(0),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_nearest_cell.val, "y"),
                    @bridge.value(144),
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("M"),
                      @bridge.value("R"),
                      @bridge.value("b"),
                    ]),
                    "includes",
                    [@bridge.get(v_nearest_cell.val, "code")],
                  ),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_coordinate : @bridge.V = @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_point, "xMillis")) +
        ":" +
        @bridge.text(@bridge.get(v_point, "yMillis")) +
        "",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.call(v_ids, "has", [@bridge.get(v_point, "id")]),
            () => @bridge.call(v_coordinates, "has", [v_coordinate]),
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.call(v_ids, "add", [@bridge.get(v_point, "id")]) |> ignore
      @bridge.call(v_coordinates, "add", [v_coordinate]) |> ignore
      @bridge.put(
        v_kinds,
        @bridge.text(@bridge.get(v_point, "kind")),
        @bridge.add(
          @bridge.get(v_kinds, @bridge.text(@bridge.get(v_point, "kind"))),
          @bridge.value(1),
        ),
      )
      |> ignore
      @bridge.put(
        v_arm_counts,
        @bridge.text(@bridge.get(v_point, "externalArms")),
        @bridge.add(
          @bridge.get(
            v_arm_counts,
            @bridge.text(@bridge.get(v_point, "externalArms")),
          ),
          @bridge.value(1),
        ),
      )
      |> ignore
      @bridge.put(
        v_confidence,
        @bridge.text(
          @bridge.get(@bridge.get(v_point, "semanticEvidence"), "confidence"),
        ),
        @bridge.add(
          @bridge.get(
            v_confidence,
            @bridge.text(
              @bridge.get(
                @bridge.get(v_point, "semanticEvidence"),
                "confidence",
              ),
            ),
          ),
          @bridge.value(1),
        ),
      )
      |> ignore
    }
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_kinds, "t"),
                              @bridge.get(
                                @bridge.get(v_snapshot, "metrics"),
                                "tJunctions",
                              ),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_kinds, "cross"),
                                @bridge.get(
                                  @bridge.get(v_snapshot, "metrics"),
                                  "crossIntersections",
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_kinds, "complex"),
                              @bridge.get(
                                @bridge.get(v_snapshot, "metrics"),
                                "complexIntersections",
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              v_arm_counts,
                              @bridge.text(@bridge.value(3)),
                            ),
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(v_snapshot, "metrics"),
                                "externalArmCounts",
                              ),
                              @bridge.text(@bridge.value("3")),
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            v_arm_counts,
                            @bridge.text(@bridge.value(4)),
                          ),
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_snapshot, "metrics"),
                              "externalArmCounts",
                            ),
                            @bridge.text(@bridge.value("4")),
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          v_arm_counts,
                          @bridge.text(@bridge.value(5)),
                        ),
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_snapshot, "metrics"),
                            "externalArmCounts",
                          ),
                          @bridge.text(@bridge.value("5")),
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_arm_counts, @bridge.text(@bridge.value(6))),
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_snapshot, "metrics"),
                          "externalArmCounts",
                        ),
                        @bridge.text(@bridge.value("6")),
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_arm_counts, @bridge.text(@bridge.value(7))),
                    @bridge.value(0),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_arm_counts, @bridge.text(@bridge.value(8))),
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_snapshot, "metrics"),
                      "externalArmCounts",
                    ),
                    @bridge.text(@bridge.value("8")),
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_confidence, "high"),
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_snapshot, "metrics"),
                    "semanticConfidence",
                  ),
                  "high",
                ),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_confidence, "medium"),
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_snapshot, "metrics"),
                  "semanticConfidence",
                ),
                "medium",
              ),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_confidence, "review"),
            @bridge.get(
              @bridge.get(
                @bridge.get(v_snapshot, "metrics"),
                "semanticConfidence",
              ),
              "review",
            ),
          ),
        )
      },
    )
  })
  v_exact_preview_graph_metrics.val = @bridge.value((
    v_metrics : @bridge.V,
    v_graph_node_count : @bridge.V,
    v_components : @bridge.V,
  ) => {
    let v_expected : @bridge.V = v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.and_then(
                              @bridge.and_then(
                                @bridge.and_then(
                                  @bridge.and_then(
                                    @bridge.and_then(
                                      @bridge.value(
                                        @bridge.equal(
                                          @bridge.get(v_metrics, "nodes"),
                                          @bridge.get(v_expected, "nodes"),
                                        ),
                                      ),
                                      () => {
                                        @bridge.value(
                                          @bridge.equal(
                                            @bridge.get(
                                              v_metrics, "routingNodes",
                                            ),
                                            @bridge.get(
                                              v_expected, "routingNodes",
                                            ),
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        @bridge.equal(
                                          @bridge.get(
                                            v_metrics, "totalGraphNodes",
                                          ),
                                          @bridge.get(
                                            v_expected, "totalGraphNodes",
                                          ),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      @bridge.equal(
                                        @bridge.get(v_metrics, "edges"),
                                        @bridge.get(v_expected, "edges"),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.value(
                                    @bridge.equal(
                                      @bridge.get(v_metrics, "components"),
                                      @bridge.get(v_expected, "components"),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_metrics, "cycleRank"),
                                    @bridge.get(v_expected, "cycleRank"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_metrics, "terminalsOmitted"),
                                  @bridge.get(v_expected, "terminalsOmitted"),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(
                                  v_metrics, "unrepresentedVerifiedArms",
                                ),
                                @bridge.get(
                                  v_expected, "unrepresentedVerifiedArms",
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_metrics, "bridges"),
                              @bridge.get(v_expected, "bridges"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_metrics, "bridgeEvidenceVertices"),
                            @bridge.get(v_expected, "bridgeEvidenceVertices"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_metrics, "bridgeSpanVertices"),
                          @bridge.get(v_expected, "bridgeSpanVertices"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_metrics, "sourceSegments"),
                        @bridge.get(v_expected, "sourceSegments"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_metrics, "enclosedBlocks"),
                      @bridge.get(v_expected, "enclosedBlocks"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_metrics, "waterConflicts"),
                    @bridge.get(v_expected, "waterConflicts"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_metrics, "totalGraphNodes"),
                  v_graph_node_count,
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_metrics, "components"), v_components),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_metrics, "cycleRank"),
              @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.get(v_metrics, "edges")) -
                  @bridge.number(@bridge.get(v_metrics, "totalGraphNodes")),
                ),
                @bridge.get(v_metrics, "components"),
              ),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_metrics, "enclosedBlocks"),
            @bridge.get(v_metrics, "cycleRank"),
          ),
        )
      },
    )
  })
  v_validate_preview_graph.val = @bridge.value((v_snapshot : @bridge.V) => {
    let v_routing_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_points : Ref[@bridge.V] = Ref(@bridge.missing)
    v_routing_nodes.val = @bridge.get(
      @bridge.get(v_snapshot, "previewGraph"),
      "routingNodes",
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_snapshot, "schema"),
                      @bridge.value("moontown.wenyu_reference_intersections.v2"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(v_snapshot, "previewGraph"),
                          "method",
                        ),
                        @bridge.get(
                          v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val,
                          "method",
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        v_routing_nodes.val,
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_routing_nodes.val, "length"),
                    @bridge.get(
                      v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val,
                      "routingNodes",
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(
                      @bridge.get(v_snapshot, "previewGraph"),
                      "edges",
                    ),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(@bridge.get(v_snapshot, "previewGraph"), "edges"),
                  "length",
                ),
                @bridge.get(
                  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val,
                  "edges",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    v_points.val = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(@bridge.get(v_snapshot, "points"), "map", [
        @bridge.value((v_point : @bridge.V) => {
          @bridge.list([@bridge.get(v_point, "id"), v_point])
        }),
      ]),
    ])
    let v_endpoints : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      v_points.val,
    ])
    let v_endpoint_coordinates : @bridge.V = @bridge.construct(
      @bridge.global("Set"),
      [
        @bridge.call(@bridge.get(v_snapshot, "points"), "map", [
          @bridge.value((v_point : @bridge.V) => {
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_point, "xMillis")) +
              ":" +
              @bridge.text(@bridge.get(v_point, "yMillis")) +
              "",
            )
          }),
        ]),
      ],
    )
    let v_declared_routing_nodes : @bridge.V = @bridge.construct(
      @bridge.global("Set"),
      [],
    )
    for
      item_20581 in @bridge.entries(
        @bridge.alternative(v_routing_nodes.val, () => @bridge.list([])),
      ) {
      let v_node : @bridge.V = item_20581
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.value(
                                  @bridge.kind(@bridge.get(v_node, "id")),
                                ),
                                @bridge.value("string"),
                              ),
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.call(
                                    @bridge.construct(
                                      @bridge.global("RegExp"),
                                      [
                                        @bridge.value("^routing-[0-9]{3}$"),
                                        @bridge.value(""),
                                      ],
                                    ),
                                    "test",
                                    [@bridge.get(v_node, "id")],
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.call(v_endpoints, "has", [
                              @bridge.get(v_node, "id"),
                            ])
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.global("Number"),
                                "isInteger",
                                [@bridge.get(v_node, "xMillis")],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_node, "xMillis"),
                            @bridge.value(0),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_node, "xMillis"),
                          @bridge.value(256000),
                          ">=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isInteger", [
                          @bridge.get(v_node, "yMillis"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_node, "yMillis"),
                      @bridge.value(0),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_node, "yMillis"),
                    @bridge.value(144000),
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_node, "reason"),
                  @bridge.value("source-branch"),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_coordinate : @bridge.V = @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_node, "xMillis")) +
        ":" +
        @bridge.text(@bridge.get(v_node, "yMillis")) +
        "",
      )
      if @bridge.truth(
          @bridge.call(v_endpoint_coordinates, "has", [v_coordinate]),
        ) {
        return @bridge.value(false)
      }
      @bridge.call(v_endpoints, "set", [@bridge.get(v_node, "id"), v_node])
      |> ignore
      @bridge.call(v_endpoint_coordinates, "add", [v_coordinate]) |> ignore
      @bridge.call(v_declared_routing_nodes, "add", [@bridge.get(v_node, "id")])
      |> ignore
    }
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_21238 = true
      while true {
        if first_21238 {
          first_21238 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_index,
                @bridge.get(
                  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val,
                  "routingNodes",
                ),
                "<",
              ),
            ),
          ) {
          break
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_declared_routing_nodes, "has", [
                  @bridge.value(
                    "routing-" +
                    @bridge.text(
                      @bridge.call(
                        @bridge.invoke(@bridge.global("String"), [v_index]),
                        "padStart",
                        [@bridge.value(3), @bridge.value("0")],
                      ),
                    ) +
                    "",
                  ),
                ]),
              ),
            ),
          ) {
          return @bridge.value(false)
        }
      }
    }
    let v_edge_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_endpoint_pairs : @bridge.V = @bridge.construct(
      @bridge.global("Set"),
      [],
    )
    let v_graph_nodes : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_adjacency : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_physical_segments : @bridge.V = @bridge.construct(
      @bridge.global("Set"),
      [],
    )
    let v_physical_vertices : @bridge.V = @bridge.construct(
      @bridge.global("Map"),
      [],
    )
    let mut v_bridge_span_vertex_count : @bridge.V = @bridge.value(0)
    let mut v_bridge_count : @bridge.V = @bridge.value(0)
    let v_confidence_rank : @bridge.V = @bridge.object([
      ("high", @bridge.value(0)),
      ("medium", @bridge.value(1)),
      ("review", @bridge.value(2)),
    ])
    let v_connect : @bridge.V = @bridge.value((
      v_from : @bridge.V,
      v_to : @bridge.V,
    ) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_adjacency, "has", [v_from])),
          ),
        ) {
        @bridge.call(v_adjacency, "set", [
          v_from,
          @bridge.construct(@bridge.global("Set"), []),
        ])
        |> ignore
      }
      @bridge.call(@bridge.call(v_adjacency, "get", [v_from]), "add", [v_to])
      |> ignore
      @bridge.missing
    })
    for
      item_21886 in @bridge.entries(
        @bridge.get(@bridge.get(v_snapshot, "previewGraph"), "edges"),
      ) {
      let v_edge : @bridge.V = item_21886
      let v_from : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_to : Ref[@bridge.V] = Ref(@bridge.missing)
      v_from.val = @bridge.call(v_endpoints, "get", [
        @bridge.get(v_edge, "from"),
      ])
      v_to.val = @bridge.call(v_endpoints, "get", [@bridge.get(v_edge, "to")])
      let v_path : @bridge.V = @bridge.get(v_edge, "pathMillis")
      let v_endpoint_pair : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_edge, "from"),
              @bridge.get(v_edge, "to"),
              "<",
            ),
          ),
        ) {
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_edge, "from")) +
          ":" +
          @bridge.text(@bridge.get(v_edge, "to")) +
          "",
        )
      } else {
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_edge, "to")) +
          ":" +
          @bridge.text(@bridge.get(v_edge, "from")) +
          "",
        )
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.alternative(
                                  @bridge.value(
                                    !@bridge.equal(
                                      @bridge.value(
                                        @bridge.kind(@bridge.get(v_edge, "id")),
                                      ),
                                      @bridge.value("string"),
                                    ),
                                  ),
                                  () => {
                                    @bridge.value(
                                      !@bridge.truth(
                                        @bridge.call(
                                          @bridge.construct(
                                            @bridge.global("RegExp"),
                                            [
                                              @bridge.value("^edge-[0-9]{3}$"),
                                              @bridge.value(""),
                                            ],
                                          ),
                                          "test",
                                          [@bridge.get(v_edge, "id")],
                                        ),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  @bridge.call(v_edge_ids, "has", [
                                    @bridge.get(v_edge, "id"),
                                  ])
                                },
                              ),
                              () => @bridge.value(!@bridge.truth(v_from.val)),
                            ),
                            () => @bridge.value(!@bridge.truth(v_to.val)),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(v_edge, "from"),
                                @bridge.get(v_edge, "to"),
                                ">=",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.call(v_endpoint_pairs, "has", [
                            v_endpoint_pair,
                          ])
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(@bridge.global("Array"), "isArray", [
                              v_path,
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_path, "length"),
                          @bridge.value(2),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(@bridge.global("Number"), "isInteger", [
                          @bridge.get(v_edge, "sourceLengthPixels"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_edge, "sourceLengthPixels"),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_path, "length")) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("high"),
                        @bridge.value("medium"),
                        @bridge.value("review"),
                      ]),
                      "includes",
                      [@bridge.get(v_edge, "confidence")],
                    ),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_edge, "bridgeSpans"),
                  ]),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_path_vertices : @bridge.V = @bridge.construct(
        @bridge.global("Set"),
        [],
      )
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_22702 = true
        while true {
          if first_22702 {
            first_22702 = false
          } else {
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_path, "length"), "<"),
              ),
            ) {
            break
          }
          let v_point : @bridge.V = @bridge.get(v_path, @bridge.text(v_index))
          let v_previous : @bridge.V = @bridge.get(
            v_path,
            @bridge.text(
              @bridge.value(
                @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
              ),
            ),
          )
          let v_delta_x : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(0), ">")),
            ) {
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                ) -
                @bridge.number(
                  @bridge.get(v_previous, @bridge.text(@bridge.value(0))),
                ),
              ),
            ])
          } else {
            @bridge.value(0)
          }
          let v_delta_y : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(0), ">")),
            ) {
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                ) -
                @bridge.number(
                  @bridge.get(v_previous, @bridge.text(@bridge.value(1))),
                ),
              ),
            ])
          } else {
            @bridge.value(0)
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.call(
                                    @bridge.global("Array"),
                                    "isArray",
                                    [v_point],
                                  ),
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(v_point, "length"),
                                    @bridge.value(2),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.call(
                                    @bridge.global("Number"),
                                    "isInteger",
                                    [
                                      @bridge.get(
                                        v_point,
                                        @bridge.text(@bridge.value(0)),
                                      ),
                                    ],
                                  ),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(
                                  v_point,
                                  @bridge.text(@bridge.value(0)),
                                ),
                                @bridge.value(0),
                                "<",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(
                                v_point,
                                @bridge.text(@bridge.value(0)),
                              ),
                              @bridge.value(256000),
                              ">=",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.global("Number"),
                              "isInteger",
                              [
                                @bridge.get(
                                  v_point,
                                  @bridge.text(@bridge.value(1)),
                                ),
                              ],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                          @bridge.value(0),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                        @bridge.value(144000),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(v_index, @bridge.value(0), ">"),
                    ),
                    () => {
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.list([
                                  @bridge.value(0),
                                  @bridge.value(153),
                                  @bridge.value(154),
                                ]),
                                "includes",
                                [v_delta_x],
                              ),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.call(
                                  @bridge.list([
                                    @bridge.value(0),
                                    @bridge.value(153),
                                    @bridge.value(154),
                                  ]),
                                  "includes",
                                  [v_delta_y],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.equal(v_delta_x, @bridge.value(0)),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(v_delta_y, @bridge.value(0)),
                              )
                            },
                          )
                        },
                      )
                    },
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          let v_vertex : @bridge.V = @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_point, @bridge.text(@bridge.value(0)))) +
            ":" +
            @bridge.text(@bridge.get(v_point, @bridge.text(@bridge.value(1)))) +
            "",
          )
          if @bridge.truth(@bridge.call(v_path_vertices, "has", [v_vertex])) {
            return @bridge.value(false)
          }
          @bridge.call(v_path_vertices, "add", [v_vertex]) |> ignore
          let v_is_endpoint : @bridge.V = @bridge.alternative(
            @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            () => {
              @bridge.value(
                @bridge.equal(
                  v_index,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_path, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              )
            },
          )
          let v_endpoint_id : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            ) {
            @bridge.get(v_edge, "from")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  v_index,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_path, "length")) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
            ) {
            @bridge.get(v_edge, "to")
          } else {
            @bridge.null_value
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_physical_vertices, "has", [v_vertex]),
                ),
              ),
            ) {
            @bridge.call(v_physical_vertices, "set", [
              v_vertex,
              @bridge.list([]),
            ])
            |> ignore
          }
          @bridge.call(
            @bridge.call(v_physical_vertices, "get", [v_vertex]),
            "push",
            [
              @bridge.object([
                ("isEndpoint", v_is_endpoint),
                ("endpointId", v_endpoint_id),
              ]),
            ],
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(0), ">")),
            ) {
            let v_previous_vertex : @bridge.V = @bridge.value(
              "" +
              @bridge.text(
                @bridge.get(v_previous, @bridge.text(@bridge.value(0))),
              ) +
              ":" +
              @bridge.text(
                @bridge.get(v_previous, @bridge.text(@bridge.value(1))),
              ) +
              "",
            )
            let v_segment : @bridge.V = if @bridge.truth(
                @bridge.value(@bridge.compare(v_previous_vertex, v_vertex, "<")),
              ) {
              @bridge.value(
                "" +
                @bridge.text(v_previous_vertex) +
                "|" +
                @bridge.text(v_vertex) +
                "",
              )
            } else {
              @bridge.value(
                "" +
                @bridge.text(v_vertex) +
                "|" +
                @bridge.text(v_previous_vertex) +
                "",
              )
            }
            if @bridge.truth(
                @bridge.call(v_physical_segments, "has", [v_segment]),
              ) {
              return @bridge.value(false)
            }
            @bridge.call(v_physical_segments, "add", [v_segment]) |> ignore
          }
        }
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(v_path, @bridge.text(@bridge.value(0))),
                      @bridge.text(@bridge.value(0)),
                    ),
                    @bridge.get(v_from.val, "xMillis"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_path, @bridge.text(@bridge.value(0))),
                        @bridge.text(@bridge.value(1)),
                      ),
                      @bridge.get(v_from.val, "yMillis"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(
                        v_path,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_path, "length")) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    @bridge.get(v_to.val, "xMillis"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      v_path,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(@bridge.get(v_path, "length")) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @bridge.text(@bridge.value(1)),
                  ),
                  @bridge.get(v_to.val, "yMillis"),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_from_point : @bridge.V = @bridge.call(v_points.val, "get", [
        @bridge.get(v_edge, "from"),
      ])
      let v_to_point : @bridge.V = @bridge.call(v_points.val, "get", [
        @bridge.get(v_edge, "to"),
      ])
      let v_known_endpoint_confidence : @bridge.V = @bridge.call(
        @bridge.call(@bridge.list([v_from_point, v_to_point]), "filter", [
          @bridge.global("Boolean"),
        ]),
        "reduce",
        [
          @bridge.value((v_rank : @bridge.V, v_point : @bridge.V) => {
            @bridge.call(@bridge.global("Math"), "max", [
              v_rank,
              @bridge.get(
                v_confidence_rank,
                @bridge.text(
                  @bridge.get(
                    @bridge.get(v_point, "semanticEvidence"),
                    "confidence",
                  ),
                ),
              ),
            ])
          }),
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ],
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                v_known_endpoint_confidence,
                @bridge.value(0),
                ">=",
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    v_confidence_rank,
                    @bridge.text(@bridge.get(v_edge, "confidence")),
                  ),
                  v_known_endpoint_confidence,
                  "<",
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let mut v_previous_to : @bridge.V = @bridge.value(
        -@bridge.number(@bridge.value(1)),
      )
      for item_24871 in @bridge.entries(@bridge.get(v_edge, "bridgeSpans")) {
        let v_span : @bridge.V = item_24871
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(@bridge.global("Number"), "isInteger", [
                            @bridge.get(v_span, "fromIndex"),
                          ]),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(
                              @bridge.global("Number"),
                              "isInteger",
                              [@bridge.get(v_span, "toIndex")],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_span, "fromIndex"),
                          @bridge.value(0),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_span, "fromIndex"),
                        @bridge.get(v_span, "toIndex"),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_span, "toIndex"),
                      @bridge.get(v_path, "length"),
                      ">=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_span, "fromIndex"),
                    v_previous_to,
                    "<=",
                  ),
                )
              },
            ),
          ) {
          return @bridge.value(false)
        }
        ({
          v_previous_to = @bridge.get(v_span, "toIndex")
          v_previous_to
        })
        |> ignore
        ({
          v_bridge_count = @bridge.add(v_bridge_count, @bridge.value(1))
          v_bridge_count
        })
        |> ignore
        ({
          v_bridge_span_vertex_count = @bridge.add(
            v_bridge_span_vertex_count,
            @bridge.add(
              @bridge.value(
                @bridge.number(@bridge.get(v_span, "toIndex")) -
                @bridge.number(@bridge.get(v_span, "fromIndex")),
              ),
              @bridge.value(1),
            ),
          )
          v_bridge_span_vertex_count
        })
        |> ignore
      }
      @bridge.call(v_edge_ids, "add", [@bridge.get(v_edge, "id")]) |> ignore
      @bridge.call(v_endpoint_pairs, "add", [v_endpoint_pair]) |> ignore
      @bridge.call(v_graph_nodes, "add", [@bridge.get(v_edge, "from")])
      |> ignore
      @bridge.call(v_graph_nodes, "add", [@bridge.get(v_edge, "to")]) |> ignore
      @bridge.invoke(v_connect, [
        @bridge.get(v_edge, "from"),
        @bridge.get(v_edge, "to"),
      ])
      |> ignore
      @bridge.invoke(v_connect, [
        @bridge.get(v_edge, "to"),
        @bridge.get(v_edge, "from"),
      ])
      |> ignore
    }
    for item_25506 in @bridge.entries(v_declared_routing_nodes) {
      let v_routing_node : @bridge.V = item_25506
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_graph_nodes, "has", [v_routing_node])),
          ),
        ) {
        return @bridge.value(false)
      }
    }
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_25613 = true
      while true {
        if first_25613 {
          first_25613 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_index,
                @bridge.get(
                  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val,
                  "edges",
                ),
                "<",
              ),
            ),
          ) {
          break
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_edge_ids, "has", [
                  @bridge.value(
                    "edge-" +
                    @bridge.text(
                      @bridge.call(
                        @bridge.invoke(@bridge.global("String"), [v_index]),
                        "padStart",
                        [@bridge.value(3), @bridge.value("0")],
                      ),
                    ) +
                    "",
                  ),
                ]),
              ),
            ),
          ) {
          return @bridge.value(false)
        }
      }
    }
    for
      item_25782 in @bridge.entries(
        @bridge.call(v_physical_vertices, "values", []),
      ) {
      let v_uses : @bridge.V = item_25782
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_uses, "length"),
              @bridge.value(1),
              "<=",
            ),
          ),
        ) {
        continue
      }
      if @bridge.truth(
          @bridge.call(v_uses, "some", [
            @bridge.value((v_use : @bridge.V) => {
              @bridge.value(!@bridge.truth(@bridge.get(v_use, "isEndpoint")))
            }),
          ]),
        ) {
        return @bridge.value(false)
      }
      if @bridge.truth(
          @bridge.call(v_uses, "some", [
            @bridge.value((v_use : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_use, "endpointId"),
                  @bridge.get(
                    @bridge.get(v_uses, @bridge.text(@bridge.value(0))),
                    "endpointId",
                  ),
                ),
              )
            }),
          ]),
        ) {
        return @bridge.value(false)
      }
    }
    let v_point_degree_counts : @bridge.V = @bridge.object([
      ("1", @bridge.value(0)),
      ("2", @bridge.value(0)),
      ("3", @bridge.value(0)),
      ("4", @bridge.value(0)),
    ])
    let mut v_unrepresented_verified_arms : @bridge.V = @bridge.value(0)
    for item_26096 in @bridge.entries(@bridge.get(v_snapshot, "points")) {
      let v_point : @bridge.V = item_26096
      let v_degree : @bridge.V = @bridge.alternative(
        @bridge.get(
          @bridge.call(v_adjacency, "get", [@bridge.get(v_point, "id")]),
          "size",
        ),
        () => @bridge.value(0),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(@bridge.compare(v_degree, @bridge.value(1), "<")),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_degree,
                    @bridge.get(v_point, "externalArms"),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(@bridge.compare(v_degree, @bridge.value(4), ">"))
            },
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.put(
        v_point_degree_counts,
        @bridge.text(v_degree),
        @bridge.add(
          @bridge.get(v_point_degree_counts, @bridge.text(v_degree)),
          @bridge.value(1),
        ),
      )
      |> ignore
      ({
        v_unrepresented_verified_arms = @bridge.add(
          v_unrepresented_verified_arms,
          @bridge.value(
            @bridge.number(@bridge.get(v_point, "externalArms")) -
            @bridge.number(v_degree),
          ),
        )
        v_unrepresented_verified_arms
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      v_point_degree_counts,
                      @bridge.text(@bridge.value(1)),
                    ),
                    @bridge.value(22),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        v_point_degree_counts,
                        @bridge.text(@bridge.value(2)),
                      ),
                      @bridge.value(76),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      v_point_degree_counts,
                      @bridge.text(@bridge.value(3)),
                    ),
                    @bridge.value(46),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    v_point_degree_counts,
                    @bridge.text(@bridge.value(4)),
                  ),
                  @bridge.value(1),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                v_unrepresented_verified_arms,
                @bridge.get(
                  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val,
                  "unrepresentedVerifiedArms",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    let v_routing_degree_counts : @bridge.V = @bridge.object([
      ("3", @bridge.value(0)),
      ("4", @bridge.value(0)),
    ])
    for item_26678 in @bridge.entries(v_routing_nodes.val) {
      let v_node : @bridge.V = item_26678
      let v_degree : @bridge.V = @bridge.alternative(
        @bridge.get(
          @bridge.call(v_adjacency, "get", [@bridge.get(v_node, "id")]),
          "size",
        ),
        () => @bridge.value(0),
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(!@bridge.equal(v_degree, @bridge.value(3))),
            () => @bridge.value(!@bridge.equal(v_degree, @bridge.value(4))),
          ),
        ) {
        return @bridge.value(false)
      }
      @bridge.put(
        v_routing_degree_counts,
        @bridge.text(v_degree),
        @bridge.add(
          @bridge.get(v_routing_degree_counts, @bridge.text(v_degree)),
          @bridge.value(1),
        ),
      )
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(
                v_routing_degree_counts,
                @bridge.text(@bridge.value(3)),
              ),
              @bridge.value(36),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  v_routing_degree_counts,
                  @bridge.text(@bridge.value(4)),
                ),
                @bridge.value(2),
              ),
            )
          },
        ),
      ) {
      return @bridge.value(false)
    }
    let mut v_components : @bridge.V = @bridge.value(0)
    let v_visited : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    for item_27002 in @bridge.entries(v_graph_nodes) {
      let v_start : @bridge.V = item_27002
      if @bridge.truth(@bridge.call(v_visited, "has", [v_start])) {
        continue
      }
      ({
        v_components = @bridge.add(v_components, @bridge.value(1))
        v_components
      })
      |> ignore
      let v_pending : @bridge.V = @bridge.list([v_start])
      @bridge.call(v_visited, "add", [v_start]) |> ignore
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_27148 = true
      while true {
        if first_27148 {
          first_27148 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(v_index, @bridge.get(v_pending, "length"), "<"),
            ),
          ) {
          break
        }
        for
          item_27212 in @bridge.entries(
            @bridge.alternative(
              @bridge.call(v_adjacency, "get", [
                @bridge.get(v_pending, @bridge.text(v_index)),
              ]),
              () => @bridge.list([]),
            ),
          ) {
          let v_neighbor : @bridge.V = item_27212
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_visited, "has", [v_neighbor])),
              ),
            ) {
            @bridge.call(v_visited, "add", [v_neighbor]) |> ignore
            @bridge.call(v_pending, "push", [v_neighbor]) |> ignore
          }
        }
      }
    }
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.invoke(v_exact_preview_graph_metrics.val, [
            @bridge.get(@bridge.get(v_snapshot, "previewGraph"), "metrics"),
            @bridge.get(v_graph_nodes, "size"),
            v_components,
          ]),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_snapshot, "previewGraph"),
                    "metrics",
                  ),
                  "bridges",
                ),
                v_bridge_count,
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(@bridge.get(v_snapshot, "previewGraph"), "metrics"),
                "bridgeSpanVertices",
              ),
              v_bridge_span_vertex_count,
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(@bridge.get(v_snapshot, "previewGraph"), "metrics"),
              "sourceSegments",
            ),
            @bridge.get(v_physical_segments, "size"),
          ),
        )
      },
    )
  })
  v_validate_wenyu_reference_intersections.val = @bridge.value((
    v_snapshot : @bridge.V,
  ) => {
    return @bridge.and_then(
      @bridge.invoke(v_validate_wenyu_reference_intersection_points.val, [
        v_snapshot,
      ]),
      () => @bridge.invoke(v_validate_preview_graph.val, [v_snapshot]),
    )
  })
  v_accept_wenyu_reference_intersections.val = @bridge.value(() => {
    let v_snapshot : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "__wenyuReferenceIntersections",
    )
    let v_points_valid : @bridge.V = @bridge.invoke(
      v_validate_wenyu_reference_intersection_points.val,
      [v_snapshot],
    )
    let v_graph_valid : @bridge.V = @bridge.and_then(v_points_valid, () => {
      @bridge.invoke(v_validate_preview_graph.val, [v_snapshot])
    })
    @bridge.put(
      @bridge.global("globalThis"),
      "__wenyuReferenceIntersectionsValidated",
      v_points_valid,
    )
    |> ignore
    @bridge.put(
      @bridge.global("globalThis"),
      "__wenyuReferenceIntersectionPreviewGraphValidated",
      v_graph_valid,
    )
    |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_points_valid))) {
      @bridge.put(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
        @bridge.null_value,
      )
      |> ignore
    }
    return v_graph_valid
  })
  v_load_wenyu_reference_intersections.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "loadJsonGlobal"), [
          @bridge.get(bindings, "WENYU_REFERENCE_INTERSECTIONS_SNAPSHOT"),
        ]),
      )
      |> ignore
      @bridge.checked_invoke(v_accept_wenyu_reference_intersections.val, [])
      |> ignore
      @bridge.missing
    })
  })
  v_load_wenyu_town_modules.val = @bridge.value(() => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "refreshTextSnapshot"), [
          @bridge.get(bindings, "WENYU_TOWN_MODULES_SNAPSHOT"),
        ]),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_load_knowledge_domain_catalog.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "refreshTextSnapshot"), [
          @bridge.get(bindings, "KNOWLEDGE_DOMAIN_CATALOG_SNAPSHOT"),
        ]),
      )
      |> ignore
      let v_text : @bridge.V = @bridge.alternative(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownKnowledgeDomainCatalogJson",
        ),
        () => @bridge.value(""),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_text))) {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownKnowledgeDomainCatalogDigest",
          @bridge.value(""),
        )
        |> ignore
        return @bridge.missing
      }
      let v_bytes : @bridge.V = @bridge.checked_call(
        @bridge.checked_construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_text],
      )
      v_digest.val = @bridge.resolve(
        @bridge.checked_call(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "crypto"),
            "subtle",
          ),
          "digest",
          [@bridge.value("SHA-256"), v_bytes],
        ),
      )
      let v_hex : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(@bridge.global("Array"), "from", [
          @bridge.checked_construct(@bridge.global("Uint8Array"), [v_digest.val]),
          @bridge.value((v_byte : @bridge.V) => {
            @bridge.call(
              @bridge.call(v_byte, "toString", [@bridge.value(16)]),
              "padStart",
              [@bridge.value(2), @bridge.value("0")],
            )
          }),
        ]),
        "join",
        [@bridge.value("")],
      )
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownKnowledgeDomainCatalogDigest",
        @bridge.value("sha256:" + @bridge.text(v_hex) + ""),
      )
      |> ignore
      @bridge.missing
    })
  })
  v_refresh_in_flight.val = @bridge.missing
  v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__m_e_t_r_i_c_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        ("intersections", @bridge.value(338)),
        ("routingNodes", @bridge.value(157)),
        ("totalNodes", @bridge.value(495)),
        ("edges", @bridge.value(775)),
        ("components", @bridge.value(11)),
        ("cycleRank", @bridge.value(291)),
        ("bridges", @bridge.value(22)),
        ("bridgeSpanVertices", @bridge.value(59)),
        ("t", @bridge.value(181)),
        ("cross", @bridge.value(57)),
        ("complex", @bridge.value(100)),
        ("high", @bridge.value(153)),
        ("medium", @bridge.value(121)),
        ("review", @bridge.value(64)),
      ]),
    ],
  )
  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__m_e_t_r_i_c_s.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        ("points", @bridge.value(145)),
        ("tJunctions", @bridge.value(84)),
        ("crossIntersections", @bridge.value(55)),
        ("complexIntersections", @bridge.value(6)),
        ("high", @bridge.value(31)),
        ("medium", @bridge.value(62)),
        ("review", @bridge.value(52)),
      ]),
    ],
  )
  v__w_e_n_y_u__i_n_t_e_r_s_e_c_t_i_o_n__p_r_e_v_i_e_w__g_r_a_p_h.val = @bridge.call(
    @bridge.global("Object"),
    "freeze",
    [
      @bridge.object([
        (
          "method",
          @bridge.value(
            "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression",
          ),
        ),
        ("nodes", @bridge.value(145)),
        ("routingNodes", @bridge.value(38)),
        ("totalGraphNodes", @bridge.value(183)),
        ("edges", @bridge.value(216)),
        ("components", @bridge.value(1)),
        ("cycleRank", @bridge.value(34)),
        ("terminalsOmitted", @bridge.value(160)),
        ("unrepresentedVerifiedArms", @bridge.value(193)),
        ("bridges", @bridge.value(5)),
        ("bridgeEvidenceVertices", @bridge.value(66)),
        ("bridgeSpanVertices", @bridge.value(68)),
        ("sourceSegments", @bridge.value(14141)),
        ("enclosedBlocks", @bridge.value(34)),
        ("waterConflicts", @bridge.value(0)),
      ]),
    ],
  )
  @bridge.put(
    @bridge.global("globalThis"),
    "__moontownRefreshRuntimeSnapshots",
    v_refresh_runtime_snapshots.val,
  )
  |> ignore
  @bridge.object([
    ("runtimeRefreshIntervalMs", v_runtime_refresh_interval_ms.val),
    ("refreshRuntimeSnapshots", v_refresh_runtime_snapshots.val),
    ("startRuntimeSnapshotRefresh", v_start_runtime_snapshot_refresh.val),
    ("loadWenyuReferenceLabels", v_load_wenyu_reference_labels.val),
    (
      "indexWenyuReferenceBuildingComponents",
      v_index_wenyu_reference_building_components.val,
    ),
    ("loadWenyuReferenceBuildings", v_load_wenyu_reference_buildings.val),
    ("loadWenyuReferenceRoads", v_load_wenyu_reference_roads.val),
    (
      "validateEnergyValleyOsmBlockGraph",
      v_validate_energy_valley_osm_block_graph.val,
    ),
    (
      "acceptEnergyValleyOsmBlockGraph",
      v_accept_energy_valley_osm_block_graph.val,
    ),
    ("loadEnergyValleyOsmBlockGraph", v_load_energy_valley_osm_block_graph.val),
    (
      "validateWenyuReferenceIntersectionPoints",
      v_validate_wenyu_reference_intersection_points.val,
    ),
    (
      "validateWenyuReferenceIntersections",
      v_validate_wenyu_reference_intersections.val,
    ),
    (
      "acceptWenyuReferenceIntersections",
      v_accept_wenyu_reference_intersections.val,
    ),
    (
      "loadWenyuReferenceIntersections",
      v_load_wenyu_reference_intersections.val,
    ),
    ("loadWenyuTownModules", v_load_wenyu_town_modules.val),
    ("loadKnowledgeDomainCatalog", v_load_knowledge_domain_catalog.val),
  ])
}
