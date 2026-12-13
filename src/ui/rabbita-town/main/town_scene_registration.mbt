///|
/// Audit retained source evidence AND the design-space mapping independently.
/// A design fit intentionally changes visible coordinates, never source values
/// or connectivity. Extra vertices may only split at mesh boundaries.
fn town_scene_registration_valid() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_graph : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyCartoonRoadGraph",
      )
      let v_source : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyOsmBlockGraph",
      )
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_graph)), () => {
            @bridge.value(!@bridge.truth(v_source))
          }),
        ) {
        return @bridge.value(false)
      }
      let v_source_nodes : @bridge.V = @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.get(v_source, "points"),
          ]),
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.get(@bridge.get(v_source, "graph"), "routingNodes"),
          ]),
        ]),
      )
      let v_source_edges : @bridge.V = @bridge.get(
        @bridge.get(v_source, "graph"),
        "edges",
      )
      v_nodes.val = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(@bridge.get(v_graph, "nodes"), "flatMap", [
          @bridge.value((v_node : @bridge.V) => {
            @bridge.call(@bridge.get(v_node, "members"), "map", [
              @bridge.value((v_id : @bridge.V) => @bridge.list([v_id, v_node])),
            ])
          }),
        ]),
      ])
      let v_same_path : @bridge.V = @bridge.value((
        v_left : @bridge.V,
        v_right : @bridge.V,
      ) => {
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_left, "length"),
              @bridge.get(v_right, "length"),
            ),
          ),
          () => {
            @bridge.call(v_left, "every", [
              @bridge.value((v_point : @bridge.V, v_index : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(
                            @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                          ) -
                          @bridge.number(
                            @bridge.get(
                              @bridge.get(v_right, @bridge.text(v_index)),
                              @bridge.text(@bridge.value(0)),
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.000001),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "abs", [
                          @bridge.value(
                            @bridge.number(
                              @bridge.get(
                                v_point,
                                @bridge.text(@bridge.value(1)),
                              ),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                @bridge.get(v_right, @bridge.text(v_index)),
                                @bridge.text(@bridge.value(1)),
                              ),
                            ),
                          ),
                        ]),
                        @bridge.value(0.000001),
                        "<",
                      ),
                    )
                  },
                )
              }),
            ])
          },
        )
      })
      let v_node_errors : @bridge.V = @bridge.get(
        @bridge.call(v_source_nodes, "filter", [
          @bridge.value((v_node : @bridge.V) => {
            let v_displayed : @bridge.V = @bridge.call(v_nodes.val, "get", [
              @bridge.get(v_node, "id"),
            ])
            let v_expected : @bridge.V = @bridge.call(v_graph, "projectPoint", [
              @bridge.list([
                @bridge.get(v_node, "xMillis"),
                @bridge.get(v_node, "yMillis"),
              ]),
            ])
            return @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_displayed)),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(
                              @bridge.get(v_displayed, "members"),
                              "length",
                            ),
                            @bridge.value(1),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_displayed, "sourceXMillis"),
                          @bridge.get(v_node, "xMillis"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_displayed, "sourceYMillis"),
                        @bridge.get(v_node, "yMillis"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(@bridge.get(v_displayed, "xMillis")) -
                          @bridge.number(
                            @bridge.get(
                              v_expected,
                              @bridge.text(@bridge.value(0)),
                            ),
                          ),
                        ),
                      ]),
                      @bridge.value(0.000001),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_displayed, "yMillis")) -
                        @bridge.number(
                          @bridge.get(
                            v_expected,
                            @bridge.text(@bridge.value(1)),
                          ),
                        ),
                      ),
                    ]),
                    @bridge.value(0.000001),
                    ">",
                  ),
                )
              },
            )
          }),
        ]),
        "length",
      )
      let v_edge_errors : @bridge.V = @bridge.get(
        @bridge.call(v_source_edges, "filter", [
          @bridge.value((v_edge : @bridge.V, v_index : @bridge.V) => {
            let v_displayed : @bridge.V = @bridge.get(
              @bridge.get(v_graph, "edges"),
              @bridge.text(v_index),
            )
            let v_expected : @bridge.V = @bridge.call(v_graph, "projectPath", [
              @bridge.get(v_edge, "pathMillis"),
            ])
            let v_bridges : @bridge.V = @bridge.call(
              @bridge.alternative(@bridge.get(v_edge, "bridgeSpans"), () => {
                @bridge.list([])
              }),
              "map",
              [
                @bridge.value((v_span : @bridge.V) => {
                  @bridge.call(@bridge.get(v_expected, "points"), "slice", [
                    @bridge.get(
                      @bridge.get(v_expected, "indices"),
                      @bridge.text(@bridge.get(v_span, "fromIndex")),
                    ),
                    @bridge.add(
                      @bridge.get(
                        @bridge.get(v_expected, "indices"),
                        @bridge.text(@bridge.get(v_span, "toIndex")),
                      ),
                      @bridge.value(1),
                    ),
                  ])
                }),
              ],
            )
            return @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(
                            @bridge.alternative(
                              @bridge.alternative(
                                @bridge.value(!@bridge.truth(v_displayed)),
                                () => {
                                  @bridge.value(
                                    !@bridge.equal(
                                      @bridge.get(v_displayed, "sourceEdgeId"),
                                      @bridge.get(v_edge, "id"),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(v_displayed, "sourceFrom"),
                                    @bridge.get(v_edge, "from"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(v_displayed, "sourceTo"),
                                  @bridge.get(v_edge, "to"),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(v_displayed, "from"),
                                @bridge.get(
                                  @bridge.call(v_nodes.val, "get", [
                                    @bridge.get(v_edge, "from"),
                                  ]),
                                  "id",
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_displayed, "to"),
                              @bridge.get(
                                @bridge.call(v_nodes.val, "get", [
                                  @bridge.get(v_edge, "to"),
                                ]),
                                "id",
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.call(@bridge.global("JSON"), "stringify", [
                              @bridge.get(v_displayed, "sourcePathMillis"),
                            ]),
                            @bridge.call(@bridge.global("JSON"), "stringify", [
                              @bridge.get(v_edge, "pathMillis"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(v_same_path, [
                            @bridge.get(v_displayed, "pathMillis"),
                            @bridge.get(v_expected, "points"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          @bridge.get(v_displayed, "sourceVertexIndices"),
                        ]),
                        @bridge.call(@bridge.global("JSON"), "stringify", [
                          @bridge.get(v_expected, "indices"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_displayed, "bridgePaths"),
                        "length",
                      ),
                      @bridge.get(v_bridges, "length"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.call(v_bridges, "some", [
                  @bridge.value((v_path : @bridge.V, v_i : @bridge.V) => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.invoke(v_same_path, [
                          @bridge.get(
                            @bridge.get(v_displayed, "bridgePaths"),
                            @bridge.text(v_i),
                          ),
                          v_path,
                        ]),
                      ),
                    )
                  }),
                ])
              },
            )
          }),
        ]),
        "length",
      )
      let v_exact : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_node_errors, @bridge.value(0))),
            () => @bridge.value(@bridge.equal(v_edge_errors, @bridge.value(0))),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_graph, "nodes"), "length"),
                @bridge.get(v_source_nodes, "length"),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_graph, "edges"), "length"),
              @bridge.get(v_source_edges, "length"),
            ),
          )
        },
      )
      @bridge.put(v_graph, "registrationValid", v_exact) |> ignore
      @bridge.put(
        v_graph,
        "sourceGeometryExact",
        @bridge.and_then(v_exact, () => {
          @bridge.value(
            !@bridge.truth(@bridge.get(v_graph, "designRegistration")),
          )
        }),
      )
      |> ignore
      let v_root : @bridge.V = @bridge.get(
        @bridge.get(@bridge.global("globalThis"), "document"),
        "documentElement",
      )
      if @bridge.truth(v_root) {
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townSourceGeometryExact",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_graph, "sourceGeometryExact"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townSourceEvidencePreserved",
          @bridge.invoke(@bridge.global("String"), [v_exact]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townDesignRegistrationValid",
          @bridge.invoke(@bridge.global("String"), [v_exact]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townRoadNodeMismatches",
          @bridge.invoke(@bridge.global("String"), [v_node_errors]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townRoadEdgeMismatches",
          @bridge.invoke(@bridge.global("String"), [v_edge_errors]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townRoadSourceNodes",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_source_nodes, "length"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townRoadSourceEdges",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_source_edges, "length"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townRoadDisplayNodes",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(@bridge.get(v_graph, "nodes"), "length"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townRoadDisplayEdges",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(@bridge.get(v_graph, "edges"), "length"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townRoadPathVertices",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.call(v_source_edges, "reduce", [
              @bridge.value((v_n : @bridge.V, v_edge : @bridge.V) => {
                @bridge.add(
                  v_n,
                  @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                )
              }),
              @bridge.value(0),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townRoadBridgeSpans",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(@bridge.get(v_graph, "metrics"), "bridges"),
          ]),
        )
        |> ignore
      }
      return v_exact
    }),
    [],
  ).cast()
}
