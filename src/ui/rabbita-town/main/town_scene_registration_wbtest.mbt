///|
fn install_scene_registration_details() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_source : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
        )
        @bridge.put(
          v_source,
          "calibration",
          @bridge.object([("rotationDegrees", @bridge.value(22.924436871))]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.get(v_source, "graph"), "edges"),
            @bridge.text(@bridge.value(0)),
          ),
          "pathMillis",
          @bridge.list([
            @bridge.list([@bridge.value(10001), @bridge.value(10002)]),
            @bridge.list([@bridge.value(20000), @bridge.value(12000)]),
            @bridge.list([@bridge.value(30000), @bridge.value(10000)]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.get(v_source, "graph"), "edges"),
            @bridge.text(@bridge.value(0)),
          ),
          "bridgeSpans",
          @bridge.list([
            @bridge.object([
              ("fromIndex", @bridge.value(0)),
              ("toIndex", @bridge.value(2)),
            ]),
          ]),
        )
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(v_source, "graph"), "edges"),
          "push",
          [
            @bridge.object([
              ("id", @bridge.value("parallel-ab")),
              ("from", @bridge.value("a")),
              ("to", @bridge.value("b")),
              ("confidence", @bridge.value("review")),
              (
                "pathMillis",
                @bridge.list([
                  @bridge.list([@bridge.value(10000), @bridge.value(10000)]),
                  @bridge.list([@bridge.value(15000), @bridge.value(14000)]),
                  @bridge.list([@bridge.value(22000), @bridge.value(14500)]),
                  @bridge.list([@bridge.value(30000), @bridge.value(10000)]),
                ]),
              ),
              ("bridgeSpans", @bridge.list([])),
            ]),
          ],
        )
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(v_source, "graph"), "edges"),
          "push",
          [
            @bridge.object([
              ("id", @bridge.value("loop-a")),
              ("from", @bridge.value("a")),
              ("to", @bridge.value("a")),
              ("confidence", @bridge.value("medium")),
              (
                "pathMillis",
                @bridge.list([
                  @bridge.list([@bridge.value(10000), @bridge.value(10000)]),
                  @bridge.list([@bridge.value(8000), @bridge.value(10000)]),
                  @bridge.list([@bridge.value(8000), @bridge.value(8000)]),
                  @bridge.list([@bridge.value(10000), @bridge.value(10000)]),
                ]),
              ),
              ("bridgeSpans", @bridge.list([])),
            ]),
          ],
        )
        |> ignore
        @bridge.call(@bridge.get(v_source, "points"), "push", [
          @bridge.object([
            ("id", @bridge.value("isolated")),
            ("xMillis", @bridge.value(10000)),
            ("yMillis", @bridge.value(10000)),
          ]),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_source, "metrics"),
          "intersections",
          @bridge.value(5),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__sceneRegistrationTestSource",
          @bridge.call(@bridge.global("JSON"), "stringify", [v_source]),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn scene_registration_source_unchanged() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyOsmBlockGraph",
            ),
          ]),
          @bridge.get(
            @bridge.global("globalThis"),
            "__sceneRegistrationTestSource",
          ),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn clear_scene_registration_fixture() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.remove(
          @bridge.global("globalThis"),
          "__sceneRegistrationTestSource",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn corrupt_scene_registration_fixture(kind : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_kind : @bridge.V) => {
        let v_graph : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyCartoonRoadGraph",
        )
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("node"))),
          ) {
          @bridge.put(
            @bridge.get(
              @bridge.get(v_graph, "nodes"),
              @bridge.text(@bridge.value(0)),
            ),
            "xMillis",
            @bridge.add(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_graph, "nodes"),
                  @bridge.text(@bridge.value(0)),
                ),
                "xMillis",
              ),
              @bridge.value(1),
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("vertex"))),
          ) {
          @bridge.put(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_graph, "edges"),
                  @bridge.text(@bridge.value(0)),
                ),
                "pathMillis",
              ),
              @bridge.text(@bridge.value(1)),
            ),
            @bridge.text(@bridge.value(0)),
            @bridge.add(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_graph, "edges"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "pathMillis",
                  ),
                  @bridge.text(@bridge.value(1)),
                ),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.value(1),
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("bridge"))),
          ) {
          @bridge.put(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(v_graph, "edges"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "bridgePaths",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(1)),
            ),
            @bridge.text(@bridge.value(0)),
            @bridge.add(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_graph, "edges"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      "bridgePaths",
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                  @bridge.text(@bridge.value(1)),
                ),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.value(1),
            ),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("edge"))),
          ) {
          @bridge.call(@bridge.get(v_graph, "edges"), "pop", []) |> ignore
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_kind, @bridge.value("source"))),
          ) {
          @bridge.put(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_graph, "edges"),
                  @bridge.text(@bridge.value(0)),
                ),
                "sourcePathMillis",
              ),
              @bridge.text(@bridge.value(1)),
            ),
            @bridge.text(@bridge.value(0)),
            @bridge.add(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_graph, "edges"),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "sourcePathMillis",
                  ),
                  @bridge.text(@bridge.value(1)),
                ),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.value(1),
            ),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(kind)],
    ),
  )
}

///|
test "calibration metadata never moves registered geography or simplifies topology" {
  install_cartoon_road_graph_test_fixture()
  install_scene_registration_details()
  assert_true(reference_osm_cartoon_road_graph_prepare())
  assert_true(town_scene_registration_valid())
  assert_eq(reference_osm_cartoon_road_node_count(), 5)
  assert_eq(reference_osm_cartoon_road_junction_count(), 5)
  assert_eq(reference_osm_cartoon_road_edge_count(), 6)
  assert_eq(reference_osm_cartoon_road_cycle_count(), 3)
  assert_eq(reference_osm_cartoon_road_bridge_count(), 1)
  assert_true(reference_osm_cartoon_road_corridor_cell_at(20, 12))
  assert_true(reference_osm_cartoon_road_graph_prepare())
  assert_true(town_scene_registration_valid())
  assert_true(scene_registration_source_unchanged())
  clear_scene_registration_fixture()
  clear_cartoon_road_graph_test_fixture()
}

///|
test "source audit detects node drift vertex drift missing edges and bridge drift" {
  for kind in ["node", "vertex", "edge", "bridge", "source"] {
    install_cartoon_road_graph_test_fixture()
    install_scene_registration_details()
    assert_true(reference_osm_cartoon_road_graph_prepare())
    corrupt_scene_registration_fixture(kind)
    assert_false(town_scene_registration_valid())
    assert_true(scene_registration_source_unchanged())
    // A failed parity check invalidates the derived cache.
    assert_true(reference_osm_cartoon_road_graph_prepare())
    assert_true(town_scene_registration_valid())
    clear_scene_registration_fixture()
    clear_cartoon_road_graph_test_fixture()
  }
}

///|
fn install_actual_design_registration_fixture() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_fs : @bridge.V = @bridge.call(
          @bridge.global("process"),
          "getBuiltinModule",
          [@bridge.value("fs")],
        )
        let v_read : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.call(v_fs, "readFileSync", [
              @bridge.add(@bridge.value("../assets/tilemap/"), v_name),
              @bridge.value("utf8"),
            ]),
          ])
        })
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
          @bridge.invoke(v_read, [
            @bridge.value("energy-valley-osm-block-graph-v1.json"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceRoadGraph",
          @bridge.invoke(v_read, [@bridge.value("wenyu_reference_roads.json")]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceLabels",
          @bridge.invoke(v_read, [@bridge.value("wenyu_reference_labels.json")]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraphValidated",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__sceneRegistrationTestSource",
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyOsmBlockGraph",
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__sceneRegistrationTestDesign",
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.list([
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceRoadGraph",
              ),
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceLabels",
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyCartoonRoadGraph",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn actual_design_registration_consistent() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_nodes : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_graph : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyCartoonRoadGraph",
      )
      let v_fit : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownDesignRegistration",
      )
      v_nodes.val = @bridge.construct(@bridge.global("Map"), [
        @bridge.call(@bridge.get(v_graph, "nodes"), "map", [
          @bridge.value((v_node : @bridge.V) => {
            @bridge.list([@bridge.get(v_node, "id"), v_node])
          }),
        ]),
      ])
      let v_near : @bridge.V = @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("Math"), "abs", [
              @bridge.value(@bridge.number(v_a) - @bridge.number(v_b)),
            ]),
            @bridge.value(0.000001),
            "<",
          ),
        )
      })
      return @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_fit, "conflictsAfter"),
                  @bridge.get(v_fit, "conflictsBefore"),
                  "<",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_fit, "area"),
                    @bridge.value(0.4),
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_graph, "registration"),
                  @bridge.value("design-corridor-fit-v1"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.list([
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__wenyuReferenceRoadGraph",
                    ),
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__wenyuReferenceLabels",
                    ),
                  ]),
                ]),
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__sceneRegistrationTestDesign",
                ),
              ),
            )
          },
        ),
        () => {
          @bridge.call(@bridge.get(v_graph, "edges"), "every", [
            @bridge.value((v_edge : @bridge.V) => {
              let v_from : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_to : Ref[@bridge.V] = Ref(@bridge.missing)
              v_from.val = @bridge.call(v_nodes.val, "get", [
                @bridge.get(v_edge, "from"),
              ])
              v_to.val = @bridge.call(v_nodes.val, "get", [
                @bridge.get(v_edge, "to"),
              ])
              let v_a : @bridge.V = @bridge.get(
                @bridge.get(v_edge, "pathMillis"),
                @bridge.text(@bridge.value(0)),
              )
              let v_b : @bridge.V = @bridge.call(
                @bridge.get(v_edge, "pathMillis"),
                "at",
                [@bridge.value(-@bridge.number(@bridge.value(1)))],
              )
              return @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.invoke(v_near, [
                        @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                        @bridge.get(v_from.val, "xMillis"),
                      ]),
                      () => {
                        @bridge.invoke(v_near, [
                          @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                          @bridge.get(v_from.val, "yMillis"),
                        ])
                      },
                    ),
                    () => {
                      @bridge.invoke(v_near, [
                        @bridge.get(v_b, @bridge.text(@bridge.value(0))),
                        @bridge.get(v_to.val, "xMillis"),
                      ])
                    },
                  ),
                  () => {
                    @bridge.invoke(v_near, [
                      @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                      @bridge.get(v_to.val, "yMillis"),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_edge, "sourceVertexIndices"),
                        "length",
                      ),
                      @bridge.get(
                        @bridge.get(v_edge, "sourcePathMillis"),
                        "length",
                      ),
                    ),
                  )
                },
              )
            }),
          ])
        },
      )
    }),
    [],
  ).cast()
}

///|
fn clear_actual_design_registration_fixture() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceRoadGraph",
        )
        |> ignore
        @bridge.remove(@bridge.global("globalThis"), "__wenyuReferenceLabels")
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownDesignRegistration",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__sceneRegistrationTestDesign",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "actual OSM graph fits toward immutable design with every edge and shared endpoint retained" {
  install_actual_design_registration_fixture()
  assert_true(reference_osm_cartoon_road_graph_prepare())
  assert_true(town_scene_registration_valid())
  assert_true(actual_design_registration_consistent())
  assert_true(scene_registration_source_unchanged())
  assert_eq(reference_osm_cartoon_road_edge_count(), 775)
  assert_eq(reference_osm_cartoon_road_node_count(), 495)
  assert_eq(reference_osm_cartoon_road_cycle_count(), 291)
  assert_eq(reference_osm_cartoon_road_bridge_count(), 22)
  let revision = town_design_registration_revision()
  assert_true(reference_osm_cartoon_road_graph_prepare())
  assert_eq(town_design_registration_revision(), revision)
  clear_actual_design_registration_fixture()
  clear_scene_registration_fixture()
  clear_cartoon_road_graph_test_fixture()
}
