///|
/// src/ui/rabbita-town/runtime_intersections.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_canonical_intersection_asset : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_intersection_fixture : Ref[@bridge.V] = Ref(@bridge.missing)
    v_intersection_fixture.val = @bridge.value(() => {
      return @bridge.invoke(@bridge.global("structuredClone"), [
        v_canonical_intersection_asset.val,
      ])
    })
    v_canonical_intersection_asset.val = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value(
                "../assets/tilemap/wenyu_reference_intersections.json",
              ),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "strict v2 fixture is accepted only as authoring preview evidence",
      ),
      @bridge.value(() => {
        let v_fixture : @bridge.V = @bridge.invoke(v_intersection_fixture.val, [])
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_fixture, "schema"),
          @bridge.value("moontown.wenyu_reference_intersections.v2"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(@bridge.global("Reflect"), "has", [
            v_fixture,
            @bridge.value("previewBuildings"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_fixture, "previewGraph"), "method"),
          @bridge.value(
            "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression",
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_fixture, "previewGraph"), "metrics"),
          @bridge.object([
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
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersectionPoints"),
            [@bridge.invoke(v_intersection_fixture.val, [])],
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [@bridge.invoke(v_intersection_fixture.val, [])],
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [
              {
                let object_1585 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_1585,
                  @bridge.invoke(v_intersection_fixture.val, []),
                ])
                |> ignore
                @bridge.put(
                  object_1585,
                  "authoringCalibration",
                  {
                    let object_1647 = @bridge.object([])
                    @bridge.call(@bridge.global("Object"), "assign", [
                      object_1647,
                      @bridge.get(
                        @bridge.invoke(v_intersection_fixture.val, []),
                        "authoringCalibration",
                      ),
                    ])
                    |> ignore
                    @bridge.put(
                      object_1647,
                      "runtimeEligible",
                      @bridge.value(true),
                    )
                    |> ignore
                    object_1647
                  },
                )
                |> ignore
                object_1585
              },
            ],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "intersection validator rejects duplicate ids and coordinates",
      ),
      @bridge.value(() => {
        let v_duplicate_id : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(v_duplicate_id, "points"),
            @bridge.text(@bridge.value(1)),
          ),
          "id",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_duplicate_id, "points"),
              @bridge.text(@bridge.value(0)),
            ),
            "id",
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_duplicate_id],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_duplicate_coordinate : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(v_duplicate_coordinate, "points"),
            @bridge.text(@bridge.value(1)),
          ),
          "xMillis",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_duplicate_coordinate, "points"),
              @bridge.text(@bridge.value(0)),
            ),
            "xMillis",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(v_duplicate_coordinate, "points"),
            @bridge.text(@bridge.value(1)),
          ),
          "yMillis",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_duplicate_coordinate, "points"),
              @bridge.text(@bridge.value(0)),
            ),
            "yMillis",
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_duplicate_coordinate],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "intersection validator rejects kind, arm, and metric drift",
      ),
      @bridge.value(() => {
        let v_wrong_arms : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(v_wrong_arms, "points"),
            @bridge.text(@bridge.value(0)),
          ),
          "externalArms",
          @bridge.value(4),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_wrong_arms],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_wrong_metrics : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(v_wrong_metrics, "metrics"),
            "semanticConfidence",
          ),
          "high",
          @bridge.value(32),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_wrong_metrics],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "intersection confidence is derived from the locked distance thresholds",
      ),
      @bridge.value(() => {
        let v_wrong_confidence : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_wrong_confidence, "points"),
              @bridge.text(@bridge.value(0)),
            ),
            "semanticEvidence",
          ),
          "confidence",
          @bridge.value("review"),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_wrong_confidence],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_applied_calibration : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(v_applied_calibration, "authoringCalibration"),
          "appliedToPoints",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_applied_calibration],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value("acceptance clears invalid points instead of exposing them"),
      @bridge.value(() => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersections",
          {
            let object_3313 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_3313,
              @bridge.invoke(v_intersection_fixture.val, []),
            ])
            |> ignore
            @bridge.put(object_3313, "schema", @bridge.value("wrong-schema"))
            |> ignore
            object_3313
          },
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "acceptWenyuReferenceIntersections"),
            [],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersectionsValidated",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersectionPreviewGraphValidated",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersections",
          ),
          @bridge.null_value,
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersections",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersectionsValidated",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersectionPreviewGraphValidated",
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "rejected v2 graph keeps valid points available for old-map fallback",
      ),
      @bridge.value(() => {
        let v_invalid_graph : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(@bridge.get(v_invalid_graph, "previewGraph"), "metrics"),
          "waterConflicts",
          @bridge.value(1),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersections",
          v_invalid_graph,
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "acceptWenyuReferenceIntersections"),
            [],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersectionsValidated",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersectionPreviewGraphValidated",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersections",
          ),
          v_invalid_graph,
        ])
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersections",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersectionsValidated",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersectionPreviewGraphValidated",
        )
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "preview graph rejects topology, endpoint, bridge, and metric drift",
      ),
      @bridge.value(() => {
        let v_unknown_endpoint : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_unknown_endpoint, "previewGraph"),
              "edges",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "from",
          @bridge.value("junction-999"),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_unknown_endpoint],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_endpoint_drift : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_endpoint_drift, "previewGraph"),
                  "edges",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "pathMillis",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.text(@bridge.value(0)),
          @bridge.add(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_endpoint_drift, "previewGraph"),
                      "edges",
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "pathMillis",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_endpoint_drift],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_duplicate_edge : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.get(v_duplicate_edge, "previewGraph"), "edges"),
            @bridge.text(@bridge.value(1)),
          ),
          "id",
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_duplicate_edge, "previewGraph"),
                "edges",
              ),
              @bridge.text(@bridge.value(0)),
            ),
            "id",
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_duplicate_edge],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_invalid_bridge : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(@bridge.get(v_invalid_bridge, "previewGraph"), "edges"),
            @bridge.text(@bridge.value(0)),
          ),
          "bridgeSpans",
          @bridge.list([
            @bridge.object([
              ("fromIndex", @bridge.value(0)),
              (
                "toIndex",
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_invalid_bridge, "previewGraph"),
                        "edges",
                      ),
                      @bridge.text(@bridge.value(0)),
                    ),
                    "pathMillis",
                  ),
                  "length",
                ),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_invalid_bridge],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_overlapping_bridge : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        let v_bridge_edge : @bridge.V = @bridge.call(
          @bridge.get(
            @bridge.get(v_overlapping_bridge, "previewGraph"),
            "edges",
          ),
          "find",
          [
            @bridge.value((v_edge : @bridge.V) => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                  @bridge.value(4),
                  ">=",
                ),
              )
            }),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_bridge_edge])
        |> ignore
        @bridge.put(
          v_bridge_edge,
          "bridgeSpans",
          @bridge.list([
            @bridge.object([
              ("fromIndex", @bridge.value(0)),
              ("toIndex", @bridge.value(2)),
            ]),
            @bridge.object([
              ("fromIndex", @bridge.value(2)),
              ("toIndex", @bridge.value(3)),
            ]),
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_overlapping_bridge],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_metric_drift : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(@bridge.get(v_metric_drift, "previewGraph"), "metrics"),
          "cycleRank",
          @bridge.add(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_metric_drift, "previewGraph"),
                "metrics",
              ),
              "cycleRank",
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_metric_drift],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_simplified_chord : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        let v_chord : @bridge.V = @bridge.call(
          @bridge.get(@bridge.get(v_simplified_chord, "previewGraph"), "edges"),
          "find",
          [
            @bridge.value((v_edge : @bridge.V) => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                  @bridge.value(2),
                  ">",
                ),
              )
            }),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_chord]) |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(v_chord, "pathMillis"),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.text(@bridge.value(0)),
          @bridge.add(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_chord, "pathMillis"),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value(155),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_simplified_chord],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_invented_microstep : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        let v_microstep : @bridge.V = @bridge.call(
          @bridge.get(
            @bridge.get(v_invented_microstep, "previewGraph"),
            "edges",
          ),
          "find",
          [
            @bridge.value((v_edge : @bridge.V) => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                  @bridge.value(2),
                  ">",
                ),
              )
            }),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [v_microstep])
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(v_microstep, "pathMillis"),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.text(@bridge.value(0)),
          @bridge.add(
            @bridge.get(
              @bridge.get(
                @bridge.get(v_microstep, "pathMillis"),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(v_microstep, "pathMillis"),
            @bridge.text(@bridge.value(1)),
          ),
          @bridge.text(@bridge.value(1)),
          @bridge.get(
            @bridge.get(
              @bridge.get(v_microstep, "pathMillis"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.text(@bridge.value(1)),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_invented_microstep],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_source_length_drift : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_source_length_drift, "previewGraph"),
              "edges",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "sourceLengthPixels",
          @bridge.add(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_source_length_drift, "previewGraph"),
                  "edges",
                ),
                @bridge.text(@bridge.value(0)),
              ),
              "sourceLengthPixels",
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_source_length_drift],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_overstated_confidence : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        let v_confidence_by_point : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(
              @bridge.get(v_overstated_confidence, "points"),
              "map",
              [
                @bridge.value((v_point : @bridge.V) => {
                  @bridge.list([
                    @bridge.get(v_point, "id"),
                    @bridge.get(
                      @bridge.get(v_point, "semanticEvidence"),
                      "confidence",
                    ),
                  ])
                }),
              ],
            ),
          ],
        )
        let v_lower_confidence_edge : @bridge.V = @bridge.call(
          @bridge.get(
            @bridge.get(v_overstated_confidence, "previewGraph"),
            "edges",
          ),
          "find",
          [
            @bridge.value((v_edge : @bridge.V) => {
              @bridge.alternative(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("medium"),
                    @bridge.value("review"),
                  ]),
                  "includes",
                  [
                    @bridge.call(v_confidence_by_point, "get", [
                      @bridge.get(v_edge, "from"),
                    ]),
                  ],
                ),
                () => {
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("medium"),
                      @bridge.value("review"),
                    ]),
                    "includes",
                    [
                      @bridge.call(v_confidence_by_point, "get", [
                        @bridge.get(v_edge, "to"),
                      ]),
                    ],
                  )
                },
              )
            }),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          v_lower_confidence_edge,
        ])
        |> ignore
        @bridge.put(
          v_lower_confidence_edge,
          "confidence",
          @bridge.value("high"),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_overstated_confidence],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "routing nodes are strict, unique, in bounds, and used by the graph",
      ),
      @bridge.value(() => {
        let v_fixture : @bridge.V = @bridge.invoke(v_intersection_fixture.val, [])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(
                      @bridge.get(v_fixture, "previewGraph"),
                      "routingNodes",
                    ),
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(v_fixture, "previewGraph"),
                        "routingNodes",
                      ),
                      "length",
                    ),
                    @bridge.value(0),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(true),
          ])
          |> ignore
          return @bridge.missing
        }
        let v_wrong_reason : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_wrong_reason, "previewGraph"),
              "routingNodes",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "reason",
          @bridge.value("runtime-shortcut"),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_wrong_reason],
          ),
          @bridge.value(false),
        ])
        |> ignore
        let v_duplicate_coordinate : @bridge.V = @bridge.invoke(
          v_intersection_fixture.val,
          [],
        )
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_duplicate_coordinate, "previewGraph"),
              "routingNodes",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "xMillis",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_duplicate_coordinate, "points"),
              @bridge.text(@bridge.value(0)),
            ),
            "xMillis",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.get(
              @bridge.get(v_duplicate_coordinate, "previewGraph"),
              "routingNodes",
            ),
            @bridge.text(@bridge.value(0)),
          ),
          "yMillis",
          @bridge.get(
            @bridge.get(
              @bridge.get(v_duplicate_coordinate, "points"),
              @bridge.text(@bridge.value(0)),
            ),
            "yMillis",
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(
            @bridge.get(bindings, "validateWenyuReferenceIntersections"),
            [v_duplicate_coordinate],
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "all source-skeleton branch intersections extend the visible set",
      ),
      @bridge.value(() => {
        let v_fixture : @bridge.V = @bridge.invoke(v_intersection_fixture.val, [])
        let v_degree_by_id : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(
              @bridge.get(
                @bridge.get(v_fixture, "previewGraph"),
                "routingNodes",
              ),
              "map",
              [
                @bridge.value((v_node : @bridge.V) => {
                  @bridge.list([@bridge.get(v_node, "id"), @bridge.value(0)])
                }),
              ],
            ),
          ],
        )
        for
          item_8508 in @bridge.entries(
            @bridge.get(@bridge.get(v_fixture, "previewGraph"), "edges"),
          ) {
          let v_edge : @bridge.V = item_8508
          if @bridge.truth(
              @bridge.call(v_degree_by_id, "has", [@bridge.get(v_edge, "from")]),
            ) {
            @bridge.call(v_degree_by_id, "set", [
              @bridge.get(v_edge, "from"),
              @bridge.add(
                @bridge.call(v_degree_by_id, "get", [
                  @bridge.get(v_edge, "from"),
                ]),
                @bridge.value(1),
              ),
            ])
            |> ignore
          }
          if @bridge.truth(
              @bridge.call(v_degree_by_id, "has", [@bridge.get(v_edge, "to")]),
            ) {
            @bridge.call(v_degree_by_id, "set", [
              @bridge.get(v_edge, "to"),
              @bridge.add(
                @bridge.call(v_degree_by_id, "get", [@bridge.get(v_edge, "to")]),
                @bridge.value(1),
              ),
            ])
            |> ignore
          }
        }
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.add(
            @bridge.get(@bridge.get(v_fixture, "points"), "length"),
            @bridge.get(v_degree_by_id, "size"),
          ),
          @bridge.value(183),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_degree_by_id, "values", []),
                ]),
              ]),
            ),
            "sort",
            [
              @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
                @bridge.value(@bridge.number(v_left) - @bridge.number(v_right))
              }),
            ],
          ),
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(
                  @bridge.invoke(@bridge.global("Array"), [@bridge.value(36)]),
                  "fill",
                  [@bridge.value(3)],
                ),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(
                  @bridge.invoke(@bridge.global("Array"), [@bridge.value(2)]),
                  "fill",
                  [@bridge.value(4)],
                ),
              ]),
            ]),
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.construct(@bridge.global("Set"), [
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(@bridge.get(v_fixture, "points"), "map", [
                      @bridge.value((v_point : @bridge.V) => {
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_point, "xMillis")) +
                          "," +
                          @bridge.text(@bridge.get(v_point, "yMillis")) +
                          "",
                        )
                      }),
                    ]),
                  ]),
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(
                      @bridge.get(
                        @bridge.get(v_fixture, "previewGraph"),
                        "routingNodes",
                      ),
                      "map",
                      [
                        @bridge.value((v_point : @bridge.V) => {
                          @bridge.value(
                            "" +
                            @bridge.text(@bridge.get(v_point, "xMillis")) +
                            "," +
                            @bridge.text(@bridge.get(v_point, "yMillis")) +
                            "",
                          )
                        }),
                      ],
                    ),
                  ]),
                ]),
              ),
            ]),
            "size",
          ),
          @bridge.value(183),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "thirty curated lots keep a one-tile graph frontage and apron",
      ),
      @bridge.value(() => {
        let v_placements : @bridge.V = @bridge.list([
          @bridge.list([@bridge.value(201), @bridge.value(5)]),
          @bridge.list([@bridge.value(10), @bridge.value(119)]),
          @bridge.list([@bridge.value(130), @bridge.value(130)]),
          @bridge.list([@bridge.value(93), @bridge.value(22)]),
          @bridge.list([@bridge.value(213), @bridge.value(98)]),
          @bridge.list([@bridge.value(11), @bridge.value(50)]),
          @bridge.list([@bridge.value(121), @bridge.value(74)]),
          @bridge.list([@bridge.value(67), @bridge.value(119)]),
          @bridge.list([@bridge.value(164), @bridge.value(43)]),
          @bridge.list([@bridge.value(70), @bridge.value(68)]),
          @bridge.list([@bridge.value(45), @bridge.value(19)]),
          @bridge.list([@bridge.value(249), @bridge.value(70)]),
          @bridge.list([@bridge.value(127), @bridge.value(37)]),
          @bridge.list([@bridge.value(38), @bridge.value(84)]),
          @bridge.list([@bridge.value(188), @bridge.value(86)]),
          @bridge.list([@bridge.value(102), @bridge.value(133)]),
          @bridge.list([@bridge.value(6), @bridge.value(77)]),
          @bridge.list([@bridge.value(57), @bridge.value(41)]),
          @bridge.list([@bridge.value(93), @bridge.value(63)]),
          @bridge.list([@bridge.value(37), @bridge.value(61)]),
          @bridge.list([@bridge.value(91), @bridge.value(43)]),
          @bridge.list([@bridge.value(136), @bridge.value(54)]),
          @bridge.list([@bridge.value(218), @bridge.value(16)]),
          @bridge.list([@bridge.value(111), @bridge.value(13)]),
          @bridge.list([@bridge.value(9), @bridge.value(97)]),
          @bridge.list([@bridge.value(82), @bridge.value(133)]),
          @bridge.list([@bridge.value(127), @bridge.value(114)]),
          @bridge.list([@bridge.value(24), @bridge.value(70)]),
          @bridge.list([@bridge.value(201), @bridge.value(91)]),
          @bridge.list([@bridge.value(45), @bridge.value(73)]),
        ])
        let v_graph_vertices : @bridge.V = @bridge.call(
          @bridge.get(
            @bridge.get(v_canonical_intersection_asset.val, "previewGraph"),
            "edges",
          ),
          "flatMap",
          [
            @bridge.value((v_edge : @bridge.V) => {
              @bridge.get(v_edge, "pathMillis")
            }),
          ],
        )
        let v_graph_cells : @bridge.V = @bridge.construct(
          @bridge.global("Set"),
          [
            @bridge.call(v_graph_vertices, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_9823 : @bridge.V = arg_0
                let v_x : @bridge.V = @bridge.get(group_9823, "0")
                let v_y : @bridge.V = @bridge.get(group_9823, "1")
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(v_x) /
                        @bridge.number(@bridge.value(1000)),
                      ),
                    ]),
                  ) +
                  "," +
                  @bridge.text(
                    @bridge.call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(v_y) /
                        @bridge.number(@bridge.value(1000)),
                      ),
                    ]),
                  ) +
                  "",
                )
              }),
            ]),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_placements, "length"),
          @bridge.value(30),
        ])
        |> ignore
        for item_9930 in @bridge.entries(v_placements) {
          let group_9941 : @bridge.V = item_9930
          let v_x : @bridge.V = @bridge.get(group_9941, "0")
          let v_y : @bridge.V = @bridge.get(group_9941, "1")
          let mut v_frontage : @bridge.V = @bridge.value(false)
          {
            let mut v_yy : @bridge.V = @bridge.value(
              @bridge.number(v_y) - @bridge.number(@bridge.value(1)),
            )
            let mut first_9994 = true
            while true {
              if first_9994 {
                first_9994 = false
              } else {
                ({
                  v_yy = @bridge.add(v_yy, @bridge.value(1))
                  v_yy
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_yy,
                      @bridge.add(v_y, @bridge.value(5)),
                      "<=",
                    ),
                  ),
                ) {
                break
              }
              let mut v_xx : @bridge.V = @bridge.value(
                @bridge.number(v_x) - @bridge.number(@bridge.value(1)),
              )
              let mut first_10045 = true
              while true {
                if first_10045 {
                  first_10045 = false
                } else {
                  ({
                    v_xx = @bridge.add(v_xx, @bridge.value(1))
                    v_xx
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(
                        v_xx,
                        @bridge.add(v_x, @bridge.value(5)),
                        "<=",
                      ),
                    ),
                  ) {
                  break
                }
                let v_on_apron : @bridge.V = @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.equal(
                          v_xx,
                          @bridge.value(
                            @bridge.number(v_x) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            v_xx,
                            @bridge.add(v_x, @bridge.value(5)),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          v_yy,
                          @bridge.value(
                            @bridge.number(v_y) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(v_yy, @bridge.add(v_y, @bridge.value(5))),
                    )
                  },
                )
                let v_on_graph : @bridge.V = @bridge.call(
                  v_graph_cells,
                  "has",
                  [
                    @bridge.value(
                      "" + @bridge.text(v_xx) + "," + @bridge.text(v_yy) + "",
                    ),
                  ],
                )
                if @bridge.truth(@bridge.value(!@bridge.truth(v_on_apron))) {
                  @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                    v_on_graph,
                    @bridge.value(false),
                    @bridge.value(
                      "graph crosses " +
                      @bridge.text(v_x) +
                      "," +
                      @bridge.text(v_y) +
                      "",
                    ),
                  ])
                  |> ignore
                }
                if @bridge.truth(@bridge.and_then(v_on_apron, () => v_on_graph)) {
                  ({
                    v_frontage = @bridge.value(true)
                    v_frontage
                  })
                  |> ignore
                }
              }
            }
          }
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            v_frontage,
            @bridge.value(true),
            @bridge.value(
              "lot " +
              @bridge.text(v_x) +
              "," +
              @bridge.text(v_y) +
              " is not road-fronted",
            ),
          ])
          |> ignore
        }
        {
          let mut v_left_index : @bridge.V = @bridge.value(0)
          let mut first_10445 = true
          while true {
            if first_10445 {
              first_10445 = false
            } else {
              ({
                v_left_index = @bridge.add(v_left_index, @bridge.value(1))
                v_left_index
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_left_index,
                    @bridge.get(v_placements, "length"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let mut v_right_index : @bridge.V = @bridge.add(
              v_left_index,
              @bridge.value(1),
            )
            let mut first_10522 = true
            while true {
              if first_10522 {
                first_10522 = false
              } else {
                ({
                  v_right_index = @bridge.add(v_right_index, @bridge.value(1))
                  v_right_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_right_index,
                      @bridge.get(v_placements, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let group_10628 : @bridge.V = @bridge.get(
                v_placements,
                @bridge.text(v_left_index),
              )
              let v_left_x : @bridge.V = @bridge.get(group_10628, "0")
              let v_left_y : @bridge.V = @bridge.get(group_10628, "1")
              let group_10679 : @bridge.V = @bridge.get(
                v_placements,
                @bridge.text(v_right_index),
              )
              let v_right_x : @bridge.V = @bridge.get(group_10679, "0")
              let v_right_y : @bridge.V = @bridge.get(group_10679, "1")
              @bridge.call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.add(v_left_x, @bridge.value(6)),
                          v_right_x,
                          "<",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.add(v_right_x, @bridge.value(6)),
                            v_left_x,
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.add(v_left_y, @bridge.value(6)),
                          v_right_y,
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.add(v_right_y, @bridge.value(6)),
                        v_left_y,
                        "<",
                      ),
                    )
                  },
                ),
                @bridge.value(
                  "lots " +
                  @bridge.text(v_left_x) +
                  "," +
                  @bridge.text(v_left_y) +
                  " and " +
                  @bridge.text(v_right_x) +
                  "," +
                  @bridge.text(v_right_y) +
                  " overlap",
                ),
              ])
              |> ignore
            }
          }
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "the single map view replaces stale presentation after graph validation",
      ),
      @bridge.value(() => {
        @bridge.promise(() => {
          let group_11045 : @bridge.V = @bridge.resolve(
            @bridge.checked_call(@bridge.global("Promise"), "all", [
              @bridge.list([
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.value("./main/energy_valley_page.mbt"),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                  @bridge.value("utf8"),
                ]),
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.value("./main/energy_valley_canvas.mbt"),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                  @bridge.value("utf8"),
                ]),
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.value(
                      "./main/energy_valley_intersection_reference.mbt",
                    ),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                  @bridge.value("utf8"),
                ]),
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.value(
                      "./main/wenyu_reference_intersection_bridge.mbt",
                    ),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                  @bridge.value("utf8"),
                ]),
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.value(
                      "./main/energy_valley_intersection_road_preview.mbt",
                    ),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                  @bridge.value("utf8"),
                ]),
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.value(
                      "./main/town_snapshot_installation_canvas.mbt",
                    ),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                  @bridge.value("utf8"),
                ]),
                @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                  @bridge.checked_construct(@bridge.global("URL"), [
                    @bridge.value("./styles/energy-valley-life-hud.css"),
                    @bridge.get(@bridge.get(bindings, "meta"), "url"),
                  ]),
                  @bridge.value("utf8"),
                ]),
              ]),
            ]),
          )
          let v_page : @bridge.V = @bridge.get(group_11045, "0")
          let v_canvas : @bridge.V = @bridge.get(group_11045, "1")
          let v_surface : @bridge.V = @bridge.get(group_11045, "2")
          let v_bridge : @bridge.V = @bridge.get(group_11045, "3")
          let v_preview : @bridge.V = @bridge.get(group_11045, "4")
          let v_installations : @bridge.V = @bridge.get(group_11045, "5")
          let v_hud_css : @bridge.V = @bridge.get(group_11045, "6")
          let v_compile : @bridge.V = @bridge.checked_call(v_page, "indexOf", [
            @bridge.value("ecosystem_contract_town_snapshot("),
          ])
          let v_preview_branch : @bridge.V = @bridge.checked_call(
            v_canvas,
            "indexOf",
            [@bridge.value("return draw_intersection_road_preview_frame(")],
          )
          let v_normal_layers : @bridge.V = @bridge.checked_call(
            v_canvas,
            "indexOf",
            [
              @bridge.value(
                "golden_draw_day_night(context, width, height, hour)",
              ),
            ],
          )
          let v_overlay : @bridge.V = @bridge.checked_call(
            v_canvas,
            "indexOf",
            [
              @bridge.value(
                "intersection_reference_draw_points(context, width, height)",
              ),
            ],
          )
          let v_accepted_frame : @bridge.V = @bridge.checked_call(
            v_canvas,
            "indexOf",
            [
              @bridge.value(
                "golden_valley_accept_canvas_frame_with_runtime_eligibility(",
              ),
            ],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(@bridge.compare(v_compile, @bridge.value(0), ">=")),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_page,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value(
                  "return render_energy_valley_intersection_reference_page",
                ),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_page,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "render_golden_valley_canvas\\(\\s*dispatch,\\s*snapshot,\\s*town_canvas_view,\\s*tool=model\\.energy_tool,?\\s*\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_page,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "render_energy_valley_tool_dock\\(dispatch, model\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_page,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "follow_enabled:\\s*model\\.player_follow\\s*&&\\s*!intersection_preview\\s*&&\\s*!model\\.map_lab_open",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_page,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "if intersection_preview \\{\\s+@html\\.nothing\\s+\\} else \\{\\s+render_metro_legend",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_page,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "if intersection_preview \\{\\s+@html\\.nothing\\s+\\} else \\{\\s+render_player_walk_buttons",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_page,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("render_intersection_reference_legend\\(\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_page,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "if onboarding && !model\\.energy_intro_open \\{\\s+render_policy_hall_map_entry\\(dispatch, model\\)\\s+\\} else \\{\\s+@html\\.nothing",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(v_preview_branch, @bridge.value(0), ">="),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_preview_branch, v_normal_layers, "<"),
                )
              },
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(v_normal_layers, @bridge.value(0), ">="),
              ),
              () => {
                @bridge.value(@bridge.compare(v_normal_layers, v_overlay, "<"))
              },
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(@bridge.compare(v_overlay, v_accepted_frame, "<")),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "energy_valley_intersection_reference_requested\\(\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("cameraOnly"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "alternative\\(@bridge.get\\(v_lifecycle.val, \"cameraOnly\"\\), \\(\\) =>\\s+v_moved",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "let v_update_coordinate_readout [\\s\\S]{0,70}v_event",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "let v_world_x[\\s\\S]{0,120}@bridge.add\\([\\s\\S]{0,90}number\\(v_projected_difference\\) \\/\\s+@bridge.number\\(@bridge.value\\(32\\)\\)[\\s\\S]{0,120}number\\(v_projected_sum\\) \\/\\s+@bridge.number\\(@bridge.value\\(16\\)\\)[\\s\\S]{0,96}\\/\\s+@bridge.number\\(@bridge.value\\(2\\)\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "let v_world_y[\\s\\S]{0,220}number\\(v_projected_sum\\) \\/\\s+@bridge.number\\(@bridge.value\\(16\\)\\)[\\s\\S]{0,98}\\) -[\\s\\S]{0,125}number\\(v_projected_difference\\) \\/\\s+@bridge.number\\(@bridge.value\\(32\\)\\)[\\s\\S]{0,150}\\/\\s+@bridge.number\\(@bridge.value\\(2\\)\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("energy-valley-coordinate-readout"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "if !view\\.intersection_preview \\{\\s+install_player_walk_keys\\(\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "let canvas_attrs = @html\\.Attrs::build\\(\\)\\s+\\.aria_label\\(\\s+if view\\.intersection_preview",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("EnergyCanvasClick"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "remove\\(\\s+@bridge.global\\(\"globalThis\"\\),\\s+\"__moontownIntersectionStaticCanvas\"",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "remove\\(\\s+@bridge.global\\(\"globalThis\"\\),\\s+\"__moontownIntersectionWalkerEdges\"",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_surface,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("reference_intersection_preview_graph_ready\\(\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_surface,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("reference_intersection_source_branch_count\\(\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_bridge,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "\"totalGraphNodes\",\\s+\\),\\s+\\(\\) => @bridge.value\\(0\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_bridge,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "return @bridge.add\\(\\s+v_verified,\\s+@bridge.or_else\\([\\s\\S]{0,100}\"previewGraph\"\\), \"routingNodes\"",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_bridge,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "equal\\(v_degree.val, @bridge.value\\(3\\)\\)[\\s\\S]{0,65}value\\(\"t\"\\)[\\s\\S]{0,92}equal\\(v_degree.val, @bridge.value\\(4\\)\\)[\\s\\S]{0,65}value\\(\"cross\"\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_surface,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_screen_x\\(x, y, viewport_width\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_surface,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_screen_y\\(x, y, viewport_height\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_surface,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("reference_tile_kind_at"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_surface,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("draw_intersection_reference_canvas"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_surface,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("render_intersection_reference_canvas"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_surface,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value(
                  "render_energy_valley_intersection_reference_page",
                ),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_surface,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("golden_valley_clear_canvas_frame"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_surface,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("\\.on_click\\("),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_surface,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("class=\"metro-legend"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("reference_intersection_preview_graph_ready\\(\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_intersection_road_preview_graph"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_view_draw_static_cache"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_view_commit_static_cache"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_preview_water_cache"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("Water retains its original animation"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_preview_installation_cache"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_preview_depth_cache"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_preview,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("benchmark-skip"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_installations,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("town_snapshot_installation_on_screen"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_installations,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("let margin = 240\\.0"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("get\\(v_edge, \"bridgeSpans\"\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_tile\\("),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("presentation_ready,\\s+false,\\s+terrain_override"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_preview,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("town_snapshot_canvas_transport_base_terrain"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("fn golden_canonical_old_map_terrain"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("fn golden_draw_canonical_old_map_terrain"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("else if terrain == \"road\""),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_canvas,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("presentation_ready,\\s+true,\\s+None,\\s+x,\\s+y"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_view_stale_ground_cells"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_view_stale_ground_terrain"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("terrain_override"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_preview_installation_visible"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_town_snapshot_installations"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_preview_graph_walkers"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "reference_intersection_preview_graph_walker_coordinate",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_preview,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("town_snapshot_canvas_agents"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_preview_buildings_by_depth"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_preview_curated_buildings"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("intersection_road_preview_building_land_cells"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("building_land_cells"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          let v_lot_land_override : @bridge.V = @bridge.checked_call(
            v_preview,
            "indexOf",
            [@bridge.value("match building_land_cells.get(key)")],
          )
          let v_stale_road_fallback : @bridge.V = @bridge.checked_call(
            v_preview,
            "indexOf",
            [@bridge.value("None if road is Some(_)")],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(v_lot_land_override, @bridge.value(0), ">="),
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(v_stale_road_fallback, v_lot_land_override, ">"),
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("land_type"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "golden_draw_intersection_road_preview_building_lot",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_preview,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("previewBuildings|PreviewBuildingsValidated"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "buildings\\.sort_by\\(\\(left, right\\) => left\\.id\\.compare\\(right\\.id\\)\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_spring_civic_building_asset"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "golden_draw_intersection_road_preview_building_shadow",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("call\\(v_context, \"clip\", \\[\\]\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_preview,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("golden_draw_reference_building_shadow"),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("town_snapshot_canvas_buildings"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_building\\("),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("Some\\(road\\) if road\\.custom"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_road_overlay_tile\\("),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_ecosystem_place_layer\\("),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_weather"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_day_night"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_draw_energy_valley_coordinate_grid"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("golden_valley_clear_canvas_frame\\(\\)"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(bindings, "assert"),
            "doesNotMatch",
            [
              v_preview,
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value(
                  "golden_draw_(?:bridge_detail|town_snapshot_metro|selected_town_snapshot_relations|active_ecosystem_exchanges|ecosystem_pedestrian_spurs)",
                ),
                @bridge.value(""),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_preview,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "golden_valley_accept_canvas_frame_with_runtime_eligibility\\(snapshot, false\\)",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_hud_css,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("\\.intersection-reference-legend \\{"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_hud_css,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("\\.intersection-reference-coordinate \\{"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_hud_css,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "right: calc\\(12px \\+ var\\(--town-safe-right\\)\\);",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
            v_hud_css,
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value(
                "\\.intersection-reference-badge,\\n\\s+\\.intersection-reference-detail \\{\\n\\s+display: none;",
              ),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.object([])
  })
}
