///|
/// Build the one display graph used by the MoonTown map from the validated OSM
/// reference. OSM remains immutable evidence: the display preserves all 338
/// reviewed intersections and every routed edge. Exact source coordinates are
/// retained alongside the derived design-space geometry. Terrain is the target,
/// never warped to accommodate OSM. Cached by source and design registration
/// identity and never becomes semantic/pathfinding authority.
fn reference_osm_cartoon_road_graph_prepare() -> Bool {
  town_design_registration_prepare()
  reference_osm_cartoon_road_graph_prepare_with_widths(
    town_scene_road_width("primary"),
    town_scene_road_width("secondary"),
    town_scene_road_width("local"),
    town_scene_registration_valid,
  )
}

///|
fn reference_osm_cartoon_road_graph_prepare_with_widths(
  primary : Double,
  secondary : Double,
  local_point : Double,
  audit : () -> Bool,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_primary : @bridge.V,
      v_secondary : @bridge.V,
      v_local : @bridge.V,
      v_audit : @bridge.V,
    ) => {
      let v_edges : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_adjacency : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_source : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyOsmBlockGraph",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownEnergyValleyOsmBlockGraphValidated",
                      ),
                      @bridge.value(true),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_source, "schema"),
                        @bridge.value(
                          "moontown.energy-valley.osm_block_graph.v1",
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_source, "points"),
                      ]),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(
                        @bridge.get(v_source, "graph"),
                        "routingNodes",
                      ),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(@bridge.get(v_source, "graph"), "edges"),
                  ]),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_existing : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyCartoonRoadGraph",
      )
      let v_registration : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownDesignRegistration",
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_existing, "source"), v_source),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_existing, "version"),
                      @bridge.value(6),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_existing, "designRegistration"),
                    v_registration,
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_existing, "registrationValid"),
                  @bridge.value(true),
                ),
              )
            },
          ),
        ) {
        return @bridge.value(true)
      }
      let v_copy_point : @bridge.V = @bridge.value((v_point : @bridge.V) => {
        @bridge.list([
          @bridge.get(v_point, @bridge.text(@bridge.value(0))),
          @bridge.get(v_point, @bridge.text(@bridge.value(1))),
        ])
      })
      let v_project_point : @bridge.V = @bridge.value((v_point : @bridge.V) => {
        if @bridge.truth(v_registration) {
          @bridge.list([
            @bridge.call(v_registration, "project", [
              @bridge.get(v_point, @bridge.text(@bridge.value(0))),
              @bridge.get(v_point, @bridge.text(@bridge.value(1))),
              @bridge.value(0),
            ]),
            @bridge.call(v_registration, "project", [
              @bridge.get(v_point, @bridge.text(@bridge.value(0))),
              @bridge.get(v_point, @bridge.text(@bridge.value(1))),
              @bridge.value(1),
            ]),
          ])
        } else {
          @bridge.invoke(v_copy_point, [v_point])
        }
      })
      let v_project_path : @bridge.V = @bridge.value((v_path : @bridge.V) => {
        let v_points : @bridge.V = @bridge.list([
          @bridge.invoke(v_project_point, [
            @bridge.get(v_path, @bridge.text(@bridge.value(0))),
          ]),
        ])
        let v_indices : @bridge.V = @bridge.list([@bridge.value(0)])
        {
          let mut v_i : @bridge.V = @bridge.value(1)
          let mut first_1007 = true
          while true {
            if first_1007 {
              first_1007 = false
            } else {
              ({
                let prior = v_i
                ({
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_i, @bridge.get(v_path, "length"), "<"),
                ),
              ) {
              break
            }
            let v_segment : Ref[@bridge.V] = Ref(@bridge.missing)
            v_segment.val = if @bridge.truth(v_registration) {
              @bridge.call(@bridge.global("JSON"), "parse", [
                @bridge.call(
                  v_registration,
                  "segment",
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.get(
                        v_path,
                        @bridge.text(
                          @bridge.value(
                            @bridge.number(v_i) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                    ]),
                    @bridge.call(@bridge.global("Array"), "from", [
                      @bridge.get(v_path, @bridge.text(v_i)),
                    ]),
                  ]),
                ),
              ])
            } else {
              @bridge.list([
                @bridge.invoke(v_copy_point, [
                  @bridge.get(
                    v_path,
                    @bridge.text(
                      @bridge.value(
                        @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  ),
                ]),
                @bridge.invoke(v_copy_point, [
                  @bridge.get(v_path, @bridge.text(v_i)),
                ]),
              ])
            }
            @bridge.call(
              v_points,
              "push",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_segment.val, "slice", [@bridge.value(1)]),
                ]),
              ]),
            )
            |> ignore
            @bridge.call(v_indices, "push", [
              @bridge.value(
                @bridge.number(@bridge.get(v_points, "length")) -
                @bridge.number(@bridge.value(1)),
              ),
            ])
            |> ignore
          }
        }
        return @bridge.object([("points", v_points), ("indices", v_indices)])
      })
      let v_endpoints : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
      for
        item_1359 in @bridge.entries(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(v_source, "points"),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(@bridge.get(v_source, "graph"), "routingNodes"),
              ]),
            ]),
          ),
        ) {
        let v_node : @bridge.V = item_1359
        let group_1440 : @bridge.V = @bridge.invoke(v_project_point, [
          @bridge.list([
            @bridge.get(v_node, "xMillis"),
            @bridge.get(v_node, "yMillis"),
          ]),
        ])
        let v_x : @bridge.V = @bridge.get(group_1440, "0")
        let v_y : @bridge.V = @bridge.get(group_1440, "1")
        @bridge.call(v_endpoints, "set", [
          @bridge.get(v_node, "id"),
          @bridge.object([
            ("id", @bridge.get(v_node, "id")),
            ("x", v_x),
            ("y", v_y),
            ("sourceXMillis", @bridge.get(v_node, "xMillis")),
            ("sourceYMillis", @bridge.get(v_node, "yMillis")),
            (
              "boundary",
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_node, "reason"),
                  @bridge.value("map-boundary"),
                ),
              ),
            ),
          ]),
        ])
        |> ignore
      }
      let v_source_edges : @bridge.V = @bridge.call(
        @bridge.get(@bridge.get(v_source, "graph"), "edges"),
        "filter",
        [
          @bridge.value((v_edge : @bridge.V) => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_edge, "confidence"),
                            @bridge.value("high"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_edge, "confidence"),
                              @bridge.value("medium"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_edge, "confidence"),
                            @bridge.value("review"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_edge, "pathMillis"),
                      ])
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                        @bridge.value(2),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.call(v_endpoints, "has", [@bridge.get(v_edge, "from")])
                },
              ),
              () => {
                @bridge.call(v_endpoints, "has", [@bridge.get(v_edge, "to")])
              },
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_source_edges, "length"),
              @bridge.get(
                @bridge.get(@bridge.get(v_source, "graph"), "edges"),
                "length",
              ),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
      let v_endpoint_ids : @bridge.V = @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_endpoints, "keys", []),
            ]),
          ]),
        ),
        "sort",
        [],
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_endpoint_ids, "length"))),
        ) {
        return @bridge.value(false)
      }
      let v_groups : @bridge.V = @bridge.call(
        @bridge.call(v_endpoint_ids, "map", [
          @bridge.value((v_id : @bridge.V) => {
            let object_2473 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_2473,
              @bridge.call(v_endpoints, "get", [v_id]),
            ])
            |> ignore
            @bridge.put(object_2473, "members", @bridge.list([v_id])) |> ignore
            object_2473
          }),
        ]),
        "sort",
        [
          @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.number(@bridge.get(v_left, "y")) -
                  @bridge.number(@bridge.get(v_right, "y")),
                ),
                () => {
                  @bridge.value(
                    @bridge.number(@bridge.get(v_left, "x")) -
                    @bridge.number(@bridge.get(v_right, "x")),
                  )
                },
              ),
              () => {
                @bridge.call(
                  @bridge.get(
                    @bridge.get(v_left, "members"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "localeCompare",
                  [
                    @bridge.get(
                      @bridge.get(v_right, "members"),
                      @bridge.text(@bridge.value(0)),
                    ),
                  ],
                )
              },
            )
          }),
        ],
      )
      let v_cluster_by_endpoint : @bridge.V = @bridge.construct(
        @bridge.global("Map"),
        [],
      )
      let v_clustered_nodes : @bridge.V = @bridge.call(v_groups, "map", [
        @bridge.value((v_group : @bridge.V, v_index : @bridge.V) => {
          let v_id : @bridge.V = @bridge.value(
            "cartoon-node-" +
            @bridge.text(
              @bridge.call(
                @bridge.invoke(@bridge.global("String"), [v_index]),
                "padStart",
                [@bridge.value(3), @bridge.value("0")],
              ),
            ) +
            "",
          )
          for item_2802 in @bridge.entries(@bridge.get(v_group, "members")) {
            let v_member : @bridge.V = item_2802
            @bridge.call(v_cluster_by_endpoint, "set", [v_member, v_id])
            |> ignore
          }
          return @bridge.object([
            ("id", v_id),
            ("xMillis", @bridge.get(v_group, "x")),
            ("yMillis", @bridge.get(v_group, "y")),
            ("sourceXMillis", @bridge.get(v_group, "sourceXMillis")),
            ("sourceYMillis", @bridge.get(v_group, "sourceYMillis")),
            ("boundary", @bridge.get(v_group, "boundary")),
            ("members", @bridge.get(v_group, "members")),
          ])
        }),
      ])
      let v_node_by_id : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(v_clustered_nodes, "map", [
          @bridge.value((v_node : @bridge.V) => {
            @bridge.list([@bridge.get(v_node, "id"), v_node])
          }),
        ]),
      ])
      let v_path_length : @bridge.V = @bridge.value((v_path : @bridge.V) => {
        let mut v_total : @bridge.V = @bridge.value(0)
        {
          let mut v_index : @bridge.V = @bridge.value(1)
          let mut first_3196 = true
          while true {
            if first_3196 {
              first_3196 = false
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
            ({
              v_total = @bridge.add(
                v_total,
                @bridge.call(@bridge.global("Math"), "hypot", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(v_path, @bridge.text(v_index)),
                        @bridge.text(@bridge.value(0)),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(
                          v_path,
                          @bridge.text(
                            @bridge.value(
                              @bridge.number(v_index) -
                              @bridge.number(@bridge.value(1)),
                            ),
                          ),
                        ),
                        @bridge.text(@bridge.value(0)),
                      ),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(v_path, @bridge.text(v_index)),
                        @bridge.text(@bridge.value(1)),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(
                          v_path,
                          @bridge.text(
                            @bridge.value(
                              @bridge.number(v_index) -
                              @bridge.number(@bridge.value(1)),
                            ),
                          ),
                        ),
                        @bridge.text(@bridge.value(1)),
                      ),
                    ),
                  ),
                ]),
              )
              v_total
            })
            |> ignore
          }
        }
        return v_total
      })
      v_edges.val = @bridge.call(v_source_edges, "map", [
        @bridge.value((v_edge : @bridge.V) => {
          let v_from : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_to : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_path_millis : Ref[@bridge.V] = Ref(@bridge.missing)
          v_from.val = @bridge.call(v_cluster_by_endpoint, "get", [
            @bridge.get(v_edge, "from"),
          ])
          v_to.val = @bridge.call(v_cluster_by_endpoint, "get", [
            @bridge.get(v_edge, "to"),
          ])
          let v_mapped : @bridge.V = @bridge.invoke(v_project_path, [
            @bridge.get(v_edge, "pathMillis"),
          ])
          v_path_millis.val = @bridge.get(v_mapped, "points")
          let v_bridge_paths : @bridge.V = @bridge.call(
            @bridge.call(
              @bridge.alternative(@bridge.get(v_edge, "bridgeSpans"), () => {
                @bridge.list([])
              }),
              "map",
              [
                @bridge.value((v_span : @bridge.V) => {
                  let v_slice : Ref[@bridge.V] = Ref(@bridge.missing)
                  v_slice.val = @bridge.call(
                    @bridge.call(v_path_millis.val, "slice", [
                      @bridge.get(
                        @bridge.get(v_mapped, "indices"),
                        @bridge.text(@bridge.get(v_span, "fromIndex")),
                      ),
                      @bridge.add(
                        @bridge.get(
                          @bridge.get(v_mapped, "indices"),
                          @bridge.text(@bridge.get(v_span, "toIndex")),
                        ),
                        @bridge.value(1),
                      ),
                    ]),
                    "map",
                    [v_copy_point],
                  )
                  return v_slice.val
                }),
              ],
            ),
            "filter",
            [
              @bridge.value((v_path : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_path, "length"),
                    @bridge.value(2),
                    ">=",
                  ),
                )
              }),
            ],
          )
          let v_design_conflicts : @bridge.V = @bridge.list([])
          let v_terrain_rows : @bridge.V = @bridge.get(
            @bridge.get(v_registration, "terrain"),
            "rows",
          )
          if @bridge.truth(v_terrain_rows) {
            let v_protected_segments : @bridge.V = @bridge.construct(
              @bridge.global("Set"),
              [],
            )
            for
              item_4031 in @bridge.entries(
                @bridge.alternative(@bridge.get(v_edge, "bridgeSpans"), () => {
                  @bridge.list([])
                }),
              ) {
              let v_span : @bridge.V = item_4031
              let mut v_i : @bridge.V = @bridge.add(
                @bridge.get(
                  @bridge.get(v_mapped, "indices"),
                  @bridge.text(@bridge.get(v_span, "fromIndex")),
                ),
                @bridge.value(1),
              )
              let mut first_4084 = true
              while true {
                if first_4084 {
                  first_4084 = false
                } else {
                  ({
                    let prior = v_i
                    ({
                      v_i = @bridge.add(v_i, @bridge.value(1))
                      v_i
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        v_i,
                        @bridge.get(
                          @bridge.get(v_mapped, "indices"),
                          @bridge.text(@bridge.get(v_span, "toIndex")),
                        ),
                        "<=",
                      ),
                    ),
                  ) {
                  break
                }
                @bridge.call(v_protected_segments, "add", [v_i]) |> ignore
              }
            }
            let mut v_i : @bridge.V = @bridge.value(1)
            let mut first_4213 = true
            while true {
              if first_4213 {
                first_4213 = false
              } else {
                ({
                  let prior = v_i
                  ({
                    v_i = @bridge.add(v_i, @bridge.value(1))
                    v_i
                  })
                  |> ignore
                  prior
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_i,
                      @bridge.get(v_path_millis.val, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              if @bridge.truth(@bridge.call(v_protected_segments, "has", [v_i])) {
                continue
              }
              let v_a : @bridge.V = @bridge.get(
                v_path_millis.val,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
                  ),
                ),
              )
              let v_b : @bridge.V = @bridge.get(
                v_path_millis.val,
                @bridge.text(v_i),
              )
              let v_steps : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "max",
                [
                  @bridge.value(1),
                  @bridge.call(@bridge.global("Math"), "ceil", [
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "max", [
                          @bridge.call(@bridge.global("Math"), "abs", [
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                              ) -
                              @bridge.number(
                                @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                              ),
                            ),
                          ]),
                          @bridge.call(@bridge.global("Math"), "abs", [
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                              ) -
                              @bridge.number(
                                @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                              ),
                            ),
                          ]),
                        ]),
                      ) /
                      @bridge.number(@bridge.value(100)),
                    ),
                  ]),
                ],
              )
              let mut v_step : @bridge.V = @bridge.value(0)
              let mut first_4473 = true
              while true {
                if first_4473 {
                  first_4473 = false
                } else {
                  ({
                    let prior = v_step
                    ({
                      v_step = @bridge.add(v_step, @bridge.value(1))
                      v_step
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(@bridge.compare(v_step, v_steps, "<")),
                  ) {
                  break
                }
                let v_t : @bridge.V = @bridge.value(
                  @bridge.number(@bridge.add(v_step, @bridge.value(0.5))) /
                  @bridge.number(v_steps),
                )
                let v_x : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "round",
                  [
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    v_b,
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                ) -
                                @bridge.number(
                                  @bridge.get(
                                    v_a,
                                    @bridge.text(@bridge.value(0)),
                                  ),
                                ),
                              ),
                            ) *
                            @bridge.number(v_t),
                          ),
                        ),
                      ) /
                      @bridge.number(@bridge.value(1000)),
                    ),
                  ],
                )
                let v_y : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "round",
                  [
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.get(
                                    v_b,
                                    @bridge.text(@bridge.value(1)),
                                  ),
                                ) -
                                @bridge.number(
                                  @bridge.get(
                                    v_a,
                                    @bridge.text(@bridge.value(1)),
                                  ),
                                ),
                              ),
                            ) *
                            @bridge.number(v_t),
                          ),
                        ),
                      ) /
                      @bridge.number(@bridge.value(1000)),
                    ),
                  ],
                )
                if @bridge.truth(
                    @bridge.call(@bridge.value("rlb"), "includes", [
                      @bridge.alternative(
                        @bridge.get(
                          @bridge.get(v_terrain_rows, @bridge.text(v_y)),
                          @bridge.text(v_x),
                        ),
                        () => @bridge.value(" "),
                      ),
                    ]),
                  ) {
                  @bridge.call(v_design_conflicts, "push", [
                    @bridge.list([v_a, v_b]),
                  ])
                  |> ignore
                  break
                }
              }
            }
          }
          return @bridge.object([
            ("sourceEdgeId", @bridge.get(v_edge, "id")),
            ("sourceFrom", @bridge.get(v_edge, "from")),
            ("sourceTo", @bridge.get(v_edge, "to")),
            (
              "sourcePathMillis",
              @bridge.call(@bridge.get(v_edge, "pathMillis"), "map", [
                v_copy_point,
              ]),
            ),
            ("sourceVertexIndices", @bridge.get(v_mapped, "indices")),
            ("designConflicts", v_design_conflicts),
            ("from", v_from.val),
            ("to", v_to.val),
            ("pathMillis", v_path_millis.val),
            ("bridgePaths", v_bridge_paths),
            ("confidence", @bridge.get(v_edge, "confidence")),
            ("length", @bridge.invoke(v_path_length, [v_path_millis.val])),
          ])
        }),
      ])
      let v_component_sets : @bridge.V = @bridge.value((v_edge_list : @bridge.V) => {
        let v_used : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.call(v_clustered_nodes, "map", [
            @bridge.value((v_node : @bridge.V) => @bridge.get(v_node, "id")),
          ]),
        ])
        let v_adjacency : @bridge.V = @bridge.construct(@bridge.global("Map"), [
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_used]),
              ]),
            ),
            "map",
            [
              @bridge.value((v_id : @bridge.V) => {
                @bridge.list([v_id, @bridge.list([])])
              }),
            ],
          ),
        ])
        for item_5367 in @bridge.entries(v_edge_list) {
          let v_edge : @bridge.V = item_5367
          @bridge.call(
            @bridge.call(v_adjacency, "get", [@bridge.get(v_edge, "from")]),
            "push",
            [@bridge.get(v_edge, "to")],
          )
          |> ignore
          @bridge.call(
            @bridge.call(v_adjacency, "get", [@bridge.get(v_edge, "to")]),
            "push",
            [@bridge.get(v_edge, "from")],
          )
          |> ignore
        }
        let v_seen : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
        let v_components : @bridge.V = @bridge.list([])
        for
          item_5555 in @bridge.entries(
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_used]),
                ]),
              ),
              "sort",
              [],
            ),
          ) {
          let v_start : @bridge.V = item_5555
          if @bridge.truth(@bridge.call(v_seen, "has", [v_start])) {
            continue
          }
          let v_queue : @bridge.V = @bridge.list([v_start])
          @bridge.call(v_seen, "add", [v_start]) |> ignore
          {
            let mut v_cursor : @bridge.V = @bridge.value(0)
            let mut first_5690 = true
            while true {
              if first_5690 {
                first_5690 = false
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
                      @bridge.get(v_queue, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              for
                item_5757 in @bridge.entries(
                  @bridge.alternative(
                    @bridge.call(v_adjacency, "get", [
                      @bridge.get(v_queue, @bridge.text(v_cursor)),
                    ]),
                    () => @bridge.list([]),
                  ),
                ) {
                let v_neighbor : @bridge.V = item_5757
                if @bridge.truth(
                    @bridge.value(
                      !@bridge.truth(@bridge.call(v_seen, "has", [v_neighbor])),
                    ),
                  ) {
                  @bridge.call(v_seen, "add", [v_neighbor]) |> ignore
                  @bridge.call(v_queue, "push", [v_neighbor]) |> ignore
                }
              }
            }
          }
          @bridge.call(v_components, "push", [
            @bridge.construct(@bridge.global("Set"), [v_queue]),
          ])
          |> ignore
        }
        return @bridge.call(v_components, "sort", [
          @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
            @bridge.alternative(
              @bridge.value(
                @bridge.number(@bridge.get(v_right, "size")) -
                @bridge.number(@bridge.get(v_left, "size")),
              ),
              () => {
                @bridge.call(
                  @bridge.get(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [v_left]),
                      ]),
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "localeCompare",
                  [
                    @bridge.get(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            v_right,
                          ]),
                        ]),
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                  ],
                )
              },
            )
          }),
        ])
      })
      let v_active : @bridge.V = @bridge.construct(@bridge.global("Set"), [
        @bridge.call(v_clustered_nodes, "map", [
          @bridge.value((v_node : @bridge.V) => @bridge.get(v_node, "id")),
        ]),
      ])
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_edges.val, "length"))),
        ) {
        return @bridge.value(false)
      }
      v_adjacency.val = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_active]),
            ]),
          ),
          "map",
          [
            @bridge.value((v_id : @bridge.V) => {
              @bridge.list([v_id, @bridge.list([])])
            }),
          ],
        ),
      ])
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_6284 = true
        while true {
          if first_6284 {
            first_6284 = false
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
                  @bridge.get(v_edges.val, "length"),
                  "<",
                ),
              ),
            ) {
            break
          }
          let v_edge : @bridge.V = @bridge.get(
            v_edges.val,
            @bridge.text(v_index),
          )
          @bridge.call(
            @bridge.call(v_adjacency.val, "get", [@bridge.get(v_edge, "from")]),
            "push",
            [
              @bridge.object([
                ("node", @bridge.get(v_edge, "to")),
                ("edge", v_index),
              ]),
            ],
          )
          |> ignore
          @bridge.call(
            @bridge.call(v_adjacency.val, "get", [@bridge.get(v_edge, "to")]),
            "push",
            [
              @bridge.object([
                ("node", @bridge.get(v_edge, "from")),
                ("edge", v_index),
              ]),
            ],
          )
          |> ignore
        }
      }
      let v_centrality : @bridge.V = @bridge.call(v_edges.val, "map", [
        @bridge.value(() => @bridge.value(0)),
      ])
      for
        item_6761 in @bridge.entries(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_active]),
            ]),
          ),
        ) {
        let v_start : @bridge.V = item_6761
        let v_stack : @bridge.V = @bridge.list([])
        let v_predecessors : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_active]),
                ]),
              ),
              "map",
              [
                @bridge.value((v_id : @bridge.V) => {
                  @bridge.list([v_id, @bridge.list([])])
                }),
              ],
            ),
          ],
        )
        let v_paths : @bridge.V = @bridge.construct(@bridge.global("Map"), [
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_active]),
              ]),
            ),
            "map",
            [
              @bridge.value((v_id : @bridge.V) => {
                @bridge.list([v_id, @bridge.value(0)])
              }),
            ],
          ),
        ])
        let v_distance : @bridge.V = @bridge.construct(@bridge.global("Map"), [
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_active]),
              ]),
            ),
            "map",
            [
              @bridge.value((v_id : @bridge.V) => {
                @bridge.list([
                  v_id,
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ])
              }),
            ],
          ),
        ])
        @bridge.call(v_paths, "set", [v_start, @bridge.value(1)]) |> ignore
        @bridge.call(v_distance, "set", [v_start, @bridge.value(0)]) |> ignore
        let v_queue : @bridge.V = @bridge.list([v_start])
        {
          let mut v_cursor : @bridge.V = @bridge.value(0)
          let mut first_7091 = true
          while true {
            if first_7091 {
              first_7091 = false
            } else {
              ({
                v_cursor = @bridge.add(v_cursor, @bridge.value(1))
                v_cursor
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_cursor, @bridge.get(v_queue, "length"), "<"),
                ),
              ) {
              break
            }
            let v_node : @bridge.V = @bridge.get(
              v_queue,
              @bridge.text(v_cursor),
            )
            @bridge.call(v_stack, "push", [v_node]) |> ignore
            for
              item_7214 in @bridge.entries(
                @bridge.call(v_adjacency.val, "get", [v_node]),
              ) {
              let v_next : @bridge.V = item_7214
              if @bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(v_distance, "get", [
                        @bridge.get(v_next, "node"),
                      ]),
                      @bridge.value(0),
                      "<",
                    ),
                  ),
                ) {
                @bridge.call(v_distance, "set", [
                  @bridge.get(v_next, "node"),
                  @bridge.add(
                    @bridge.call(v_distance, "get", [v_node]),
                    @bridge.value(1),
                  ),
                ])
                |> ignore
                @bridge.call(v_queue, "push", [@bridge.get(v_next, "node")])
                |> ignore
              }
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(v_distance, "get", [
                        @bridge.get(v_next, "node"),
                      ]),
                      @bridge.add(
                        @bridge.call(v_distance, "get", [v_node]),
                        @bridge.value(1),
                      ),
                    ),
                  ),
                ) {
                @bridge.call(v_paths, "set", [
                  @bridge.get(v_next, "node"),
                  @bridge.add(
                    @bridge.call(v_paths, "get", [@bridge.get(v_next, "node")]),
                    @bridge.call(v_paths, "get", [v_node]),
                  ),
                ])
                |> ignore
                @bridge.call(
                  @bridge.call(v_predecessors, "get", [
                    @bridge.get(v_next, "node"),
                  ]),
                  "push",
                  [
                    @bridge.object([
                      ("node", v_node),
                      ("edge", @bridge.get(v_next, "edge")),
                    ]),
                  ],
                )
                |> ignore
              }
            }
          }
        }
        let v_dependency : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [v_active]),
                ]),
              ),
              "map",
              [
                @bridge.value((v_id : @bridge.V) => {
                  @bridge.list([v_id, @bridge.value(0)])
                }),
              ],
            ),
          ],
        )
        while @bridge.truth(@bridge.get(v_stack, "length")) {
          let v_node : @bridge.V = @bridge.call(v_stack, "pop", [])
          for
            item_7763 in @bridge.entries(
              @bridge.call(v_predecessors, "get", [v_node]),
            ) {
            let v_previous : @bridge.V = item_7763
            let v_share : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_paths, "get", [v_node]),
                    @bridge.value(0),
                  ),
                ),
              ) {
              @bridge.value(0)
            } else {
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(v_paths, "get", [
                        @bridge.get(v_previous, "node"),
                      ]),
                    ) /
                    @bridge.number(@bridge.call(v_paths, "get", [v_node])),
                  ),
                ) *
                @bridge.number(
                  @bridge.add(
                    @bridge.value(1),
                    @bridge.call(v_dependency, "get", [v_node]),
                  ),
                ),
              )
            }
            @bridge.put(
              v_centrality,
              @bridge.text(@bridge.get(v_previous, "edge")),
              @bridge.add(
                @bridge.get(
                  v_centrality,
                  @bridge.text(@bridge.get(v_previous, "edge")),
                ),
                v_share,
              ),
            )
            |> ignore
            @bridge.call(v_dependency, "set", [
              @bridge.get(v_previous, "node"),
              @bridge.add(
                @bridge.call(v_dependency, "get", [
                  @bridge.get(v_previous, "node"),
                ]),
                v_share,
              ),
            ])
            |> ignore
          }
        }
      }
      let v_ordered_centrality : @bridge.V = @bridge.call(
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_centrality]),
          ]),
        ),
        "sort",
        [
          @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
            @bridge.value(@bridge.number(v_left) - @bridge.number(v_right))
          }),
        ],
      )
      let v_primary_threshold : @bridge.V = @bridge.get(
        v_ordered_centrality,
        @bridge.text(
          @bridge.call(@bridge.global("Math"), "floor", [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_ordered_centrality, "length")) -
                  @bridge.number(@bridge.value(1)),
                ),
              ) *
              @bridge.number(@bridge.value(0.68)),
            ),
          ]),
        ),
      )
      ({
        v_edges.val = @bridge.call(v_edges.val, "map", [
          @bridge.value((v_edge : @bridge.V, v_index : @bridge.V) => {
            let object_8335 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_8335, v_edge,
            ])
            |> ignore
            @bridge.put(
              object_8335,
              "id",
              @bridge.value(
                "cartoon-edge-" +
                @bridge.text(
                  @bridge.call(
                    @bridge.invoke(@bridge.global("String"), [v_index]),
                    "padStart",
                    [@bridge.value(3), @bridge.value("0")],
                  ),
                ) +
                "",
              ),
            )
            |> ignore
            @bridge.put(
              object_8335,
              "rank",
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_edge, "bridgePaths"), "length"),
                    () => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_edge, "confidence"),
                            @bridge.value("high"),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_centrality, @bridge.text(v_index)),
                              v_primary_threshold,
                              ">=",
                            ),
                          )
                        },
                      )
                    },
                  ),
                ) {
                @bridge.value("primary")
              } else if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_edge, "confidence"),
                        @bridge.value("high"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_centrality, @bridge.text(v_index)),
                          v_primary_threshold,
                          ">=",
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.value("secondary")
              } else {
                @bridge.value("local")
              },
            )
            |> ignore
            object_8335
          }),
        ])
        v_edges.val
      })
      |> ignore
      let v_degree : @bridge.V = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_active]),
            ]),
          ),
          "map",
          [
            @bridge.value((v_id : @bridge.V) => {
              @bridge.list([v_id, @bridge.value(0)])
            }),
          ],
        ),
      ])
      for item_8723 in @bridge.entries(v_edges.val) {
        let v_edge : @bridge.V = item_8723
        @bridge.call(v_degree, "set", [
          @bridge.get(v_edge, "from"),
          @bridge.add(
            @bridge.call(v_degree, "get", [@bridge.get(v_edge, "from")]),
            @bridge.value(1),
          ),
        ])
        |> ignore
        @bridge.call(v_degree, "set", [
          @bridge.get(v_edge, "to"),
          @bridge.add(
            @bridge.call(v_degree, "get", [@bridge.get(v_edge, "to")]),
            @bridge.value(1),
          ),
        ])
        |> ignore
      }
      let v_nodes : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_active]),
            ]),
          ),
          "sort",
          [],
        ),
        "map",
        [
          @bridge.value((v_id : @bridge.V) => {
            let object_8905 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_8905,
              @bridge.call(v_node_by_id, "get", [v_id]),
            ])
            |> ignore
            @bridge.put(
              object_8905,
              "degree",
              @bridge.call(v_degree, "get", [v_id]),
            )
            |> ignore
            object_8905
          }),
        ],
      )
      let v_reviewed_point_ids : @bridge.V = @bridge.construct(
        @bridge.global("Set"),
        [
          @bridge.call(@bridge.get(v_source, "points"), "map", [
            @bridge.value((v_point : @bridge.V) => @bridge.get(v_point, "id")),
          ]),
        ],
      )
      let v_junctions : @bridge.V = @bridge.call(v_nodes, "filter", [
        @bridge.value((v_node : @bridge.V) => {
          @bridge.call(@bridge.get(v_node, "members"), "some", [
            @bridge.value((v_member : @bridge.V) => {
              @bridge.call(v_reviewed_point_ids, "has", [v_member])
            }),
          ])
        }),
      ])
      let v_cells : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
      let v_corridor_cells : @bridge.V = @bridge.construct(
        @bridge.global("Set"),
        [],
      )
      let v_widths : @bridge.V = @bridge.object([
        ("primary", v_primary),
        ("secondary", v_secondary),
        ("local", v_local),
      ])
      for item_9258 in @bridge.entries(v_edges.val) {
        let v_edge : @bridge.V = item_9258
        let v_radius : @bridge.V = @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.get(v_widths, @bridge.text(@bridge.get(v_edge, "rank"))),
                @bridge.value(0.1),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(0.18),
        )
        let mut v_index : @bridge.V = @bridge.value(1)
        let mut first_9574 = true
        while true {
          if first_9574 {
            first_9574 = false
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
                  @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                  "<",
                ),
              ),
            ) {
            break
          }
          let v_start : @bridge.V = @bridge.get(
            @bridge.get(v_edge, "pathMillis"),
            @bridge.text(
              @bridge.value(
                @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
              ),
            ),
          )
          let v_end : @bridge.V = @bridge.get(
            @bridge.get(v_edge, "pathMillis"),
            @bridge.text(v_index),
          )
          let v_steps : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(1),
              @bridge.call(@bridge.global("Math"), "ceil", [
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(v_end, @bridge.text(@bridge.value(0))),
                          ) -
                          @bridge.number(
                            @bridge.get(v_start, @bridge.text(@bridge.value(0))),
                          ),
                        ),
                      ]),
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(v_end, @bridge.text(@bridge.value(1))),
                          ) -
                          @bridge.number(
                            @bridge.get(v_start, @bridge.text(@bridge.value(1))),
                          ),
                        ),
                      ]),
                    ]),
                  ) /
                  @bridge.number(@bridge.value(250)),
                ),
              ]),
            ],
          )
          let mut v_step : @bridge.V = @bridge.value(0)
          let mut first_9879 = true
          while true {
            if first_9879 {
              first_9879 = false
            } else {
              ({
                v_step = @bridge.add(v_step, @bridge.value(1))
                v_step
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_step, v_steps, "<=")),
              ) {
              break
            }
            let v_ratio : @bridge.V = @bridge.value(
              @bridge.number(v_step) / @bridge.number(v_steps),
            )
            let v_px : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.get(v_start, @bridge.text(@bridge.value(0))),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_end, @bridge.text(@bridge.value(0))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_start, @bridge.text(@bridge.value(0))),
                        ),
                      ),
                    ) *
                    @bridge.number(v_ratio),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(1000)),
            )
            let v_py : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.get(v_start, @bridge.text(@bridge.value(1))),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_end, @bridge.text(@bridge.value(1))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_start, @bridge.text(@bridge.value(1))),
                        ),
                      ),
                    ) *
                    @bridge.number(v_ratio),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(1000)),
            )
            {
              let mut v_cy : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "floor",
                [@bridge.value(@bridge.number(v_py) - @bridge.number(v_radius))],
              )
              let mut first_10106 = true
              while true {
                if first_10106 {
                  first_10106 = false
                } else {
                  ({
                    v_cy = @bridge.add(v_cy, @bridge.value(1))
                    v_cy
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        v_cy,
                        @bridge.call(@bridge.global("Math"), "floor", [
                          @bridge.add(v_py, v_radius),
                        ]),
                        "<=",
                      ),
                    ),
                  ) {
                  break
                }
                let mut v_cx : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "floor",
                  [
                    @bridge.value(
                      @bridge.number(v_px) - @bridge.number(v_radius),
                    ),
                  ],
                )
                let mut first_10197 = true
                while true {
                  if first_10197 {
                    first_10197 = false
                  } else {
                    ({
                      v_cx = @bridge.add(v_cx, @bridge.value(1))
                      v_cx
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          v_cx,
                          @bridge.call(@bridge.global("Math"), "floor", [
                            @bridge.add(v_px, v_radius),
                          ]),
                          "<=",
                        ),
                      ),
                    ) {
                    break
                  }
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.compare(v_cx, @bridge.value(0), ">="),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(v_cx, @bridge.value(256), "<"),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(v_cy, @bridge.value(0), ">="),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(v_cy, @bridge.value(144), "<"),
                          )
                        },
                      ),
                    ) {
                    @bridge.call(v_corridor_cells, "add", [
                      @bridge.value(
                        "" + @bridge.text(v_cx) + "," + @bridge.text(v_cy) + "",
                      ),
                    ])
                    |> ignore
                  }
                }
              }
            }
            let v_x : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "floor",
              [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.get(v_start, @bridge.text(@bridge.value(0))),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(v_end, @bridge.text(@bridge.value(0))),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                v_start,
                                @bridge.text(@bridge.value(0)),
                              ),
                            ),
                          ),
                        ) *
                        @bridge.number(v_ratio),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.value(1000)),
                ),
              ],
            )
            let v_y : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "floor",
              [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.get(v_start, @bridge.text(@bridge.value(1))),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(v_end, @bridge.text(@bridge.value(1))),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                v_start,
                                @bridge.text(@bridge.value(1)),
                              ),
                            ),
                          ),
                        ) *
                        @bridge.number(v_ratio),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.value(1000)),
                ),
              ],
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(v_x, @bridge.value(0), ">="),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(v_x, @bridge.value(256), "<"),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_y, @bridge.value(0), ">="),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(@bridge.compare(v_y, @bridge.value(144), "<"))
                  },
                ),
              ) {
              @bridge.call(v_cells, "add", [
                @bridge.value(
                  "" + @bridge.text(v_x) + "," + @bridge.text(v_y) + "",
                ),
              ])
              |> ignore
            }
          }
        }
      }
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyCartoonRoadGraph",
        @bridge.object([
          ("source", v_source),
          ("version", @bridge.value(6)),
          (
            "registration",
            if @bridge.truth(v_registration) {
              @bridge.value("design-corridor-fit-v1")
            } else {
              @bridge.value("source-geography-v1")
            },
          ),
          ("designRegistration", v_registration),
          ("projectPoint", v_project_point),
          ("projectPath", v_project_path),
          ("nodes", v_nodes),
          ("junctions", v_junctions),
          ("edges", v_edges.val),
          ("cells", v_cells),
          ("corridorCells", v_corridor_cells),
          (
            "metrics",
            @bridge.object([
              (
                "sourceIntersections",
                @bridge.get(@bridge.get(v_source, "metrics"), "intersections"),
              ),
              ("nodes", @bridge.get(v_nodes, "length")),
              ("junctions", @bridge.get(v_junctions, "length")),
              ("edges", @bridge.get(v_edges.val, "length")),
              (
                "components",
                @bridge.get(
                  @bridge.invoke(v_component_sets, [v_edges.val]),
                  "length",
                ),
              ),
              (
                "cycleRank",
                @bridge.add(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_edges.val, "length")) -
                    @bridge.number(@bridge.get(v_nodes, "length")),
                  ),
                  @bridge.get(
                    @bridge.invoke(v_component_sets, [v_edges.val]),
                    "length",
                  ),
                ),
              ),
              (
                "bridges",
                @bridge.call(v_edges.val, "reduce", [
                  @bridge.value((v_sum : @bridge.V, v_edge : @bridge.V) => {
                    @bridge.add(
                      v_sum,
                      @bridge.get(@bridge.get(v_edge, "bridgePaths"), "length"),
                    )
                  }),
                  @bridge.value(0),
                ]),
              ),
              (
                "primary",
                @bridge.get(
                  @bridge.call(v_edges.val, "filter", [
                    @bridge.value((v_edge : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_edge, "rank"),
                          @bridge.value("primary"),
                        ),
                      )
                    }),
                  ]),
                  "length",
                ),
              ),
              (
                "secondary",
                @bridge.get(
                  @bridge.call(v_edges.val, "filter", [
                    @bridge.value((v_edge : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_edge, "rank"),
                          @bridge.value("secondary"),
                        ),
                      )
                    }),
                  ]),
                  "length",
                ),
              ),
              (
                "local",
                @bridge.get(
                  @bridge.call(v_edges.val, "filter", [
                    @bridge.value((v_edge : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_edge, "rank"),
                          @bridge.value("local"),
                        ),
                      )
                    }),
                  ]),
                  "length",
                ),
              ),
            ]),
          ),
        ]),
      )
      |> ignore
      let v_root : @bridge.V = @bridge.get(
        @bridge.get(@bridge.global("globalThis"), "document"),
        "documentElement",
      )
      if @bridge.truth(v_root) {
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townGroundRegistration",
          if @bridge.truth(v_registration) {
            @bridge.value("design-corridor-fit-v1")
          } else {
            @bridge.value("source-geography-v1")
          },
        )
        |> ignore
        @bridge.remove(@bridge.get(v_root, "dataset"), "townSourceYawDegrees")
        |> ignore
      }
      return @bridge.invoke(v_audit, [])
    }),
    [
      @bridge.value(primary),
      @bridge.value(secondary),
      @bridge.value(local_point),
      @bridge.value(audit),
    ],
  ).cast()
}

///|
fn reference_osm_cartoon_road_junction_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyCartoonRoadGraph",
            ),
            "junctions",
          ),
          "length",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn reference_osm_cartoon_road_node_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyCartoonRoadGraph",
            ),
            "nodes",
          ),
          "length",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn reference_osm_cartoon_road_edge_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyCartoonRoadGraph",
            ),
            "edges",
          ),
          "length",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
fn reference_osm_cartoon_road_cycle_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyCartoonRoadGraph",
            ),
            "metrics",
          ),
          "cycleRank",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
/// Validate the displayed-road portion of one complete building lot in a
/// single graph query. Land, water, and inter-building checks stay in MoonBit.
fn reference_osm_cartoon_road_lot_valid(
  x : Int32,
  y : Int32,
  width : Int32,
  depth : Int32,
  apron : Int32,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
      v_width : @bridge.V,
      v_depth : @bridge.V,
      v_apron : @bridge.V,
    ) => {
      let v_cartoon : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyCartoonRoadGraph",
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.get(@bridge.global("Set"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_cartoon, "corridorCells")],
              ),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
      let v_cells : @bridge.V = @bridge.get(v_cartoon, "corridorCells")
      let v_lot_min_x : @bridge.V = @bridge.value(
        @bridge.number(v_x) - @bridge.number(v_apron),
      )
      let v_lot_max_x : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.add(v_x, v_width)) -
          @bridge.number(@bridge.value(1)),
        ),
        v_apron,
      )
      let v_lot_min_y : @bridge.V = @bridge.value(
        @bridge.number(v_y) - @bridge.number(v_apron),
      )
      let v_lot_max_y : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.add(v_y, v_depth)) -
          @bridge.number(@bridge.value(1)),
        ),
        v_apron,
      )
      {
        let mut v_row : @bridge.V = v_lot_min_y
        let mut first_345 = true
        while true {
          if first_345 {
            first_345 = false
          } else {
            ({
              v_row = @bridge.add(v_row, @bridge.value(1))
              v_row
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_row, v_lot_max_y, "<=")),
            ) {
            break
          }
          let mut v_col : @bridge.V = v_lot_min_x
          let mut first_401 = true
          while true {
            if first_401 {
              first_401 = false
            } else {
              ({
                v_col = @bridge.add(v_col, @bridge.value(1))
                v_col
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_col, v_lot_max_x, "<=")),
              ) {
              break
            }
            if @bridge.truth(
                @bridge.call(v_cells, "has", [
                  @bridge.value(
                    "" + @bridge.text(v_col) + "," + @bridge.text(v_row) + "",
                  ),
                ]),
              ) {
              return @bridge.value(false)
            }
          }
        }
      }
      let v_frontage_min_x : @bridge.V = @bridge.value(
        @bridge.number(v_lot_min_x) - @bridge.number(@bridge.value(1)),
      )
      let v_frontage_max_x : @bridge.V = @bridge.add(
        v_lot_max_x,
        @bridge.value(1),
      )
      let v_frontage_min_y : @bridge.V = @bridge.value(
        @bridge.number(v_lot_min_y) - @bridge.number(@bridge.value(1)),
      )
      let v_frontage_max_y : @bridge.V = @bridge.add(
        v_lot_max_y,
        @bridge.value(1),
      )
      {
        let mut v_row : @bridge.V = v_frontage_min_y
        let mut first_661 = true
        while true {
          if first_661 {
            first_661 = false
          } else {
            ({
              v_row = @bridge.add(v_row, @bridge.value(1))
              v_row
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_row, v_frontage_max_y, "<=")),
            ) {
            break
          }
          let mut v_col : @bridge.V = v_frontage_min_x
          let mut first_727 = true
          while true {
            if first_727 {
              first_727 = false
            } else {
              ({
                v_col = @bridge.add(v_col, @bridge.value(1))
                v_col
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(@bridge.compare(v_col, v_frontage_max_x, "<=")),
              ) {
              break
            }
            let v_on_ring : @bridge.V = @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_col, v_frontage_min_x)),
                  () => @bridge.value(@bridge.equal(v_col, v_frontage_max_x)),
                ),
                () => @bridge.value(@bridge.equal(v_row, v_frontage_min_y)),
              ),
              () => @bridge.value(@bridge.equal(v_row, v_frontage_max_y)),
            )
            if @bridge.truth(
                @bridge.and_then(v_on_ring, () => {
                  @bridge.call(v_cells, "has", [
                    @bridge.value(
                      "" + @bridge.text(v_col) + "," + @bridge.text(v_row) + "",
                    ),
                  ])
                }),
              ) {
              return @bridge.value(true)
            }
          }
        }
      }
      return @bridge.value(false)
    }),
    [
      @bridge.value(x),
      @bridge.value(y),
      @bridge.value(width),
      @bridge.value(depth),
      @bridge.value(apron),
    ],
  ).cast()
}

///|
fn reference_osm_cartoon_road_corridor_cell_at(x : Int32, y : Int32) -> Bool {
  @bridge.invoke(
    @bridge.value((v_x : @bridge.V, v_y : @bridge.V) => {
      @bridge.value(
        @bridge.equal(
          @bridge.method_if(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyCartoonRoadGraph",
              ),
              "corridorCells",
            ),
            "has",
            [
              @bridge.value(
                "" + @bridge.text(v_x) + "," + @bridge.text(v_y) + "",
              ),
            ],
          ),
          @bridge.value(true),
        ),
      )
    }),
    [@bridge.value(x), @bridge.value(y)],
  ).cast()
}
