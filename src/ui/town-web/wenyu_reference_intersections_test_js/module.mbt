///|
/// src/ui/rabbita-town/wenyu_reference_intersections.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_count_by : Ref[@bridge.V] = Ref(@bridge.missing)
    v_count_by.val = @bridge.value((v_values : @bridge.V) => {
      let v_counts : @bridge.V = @bridge.object([])
      for item_479 in @bridge.entries(v_values) {
        let v_value : @bridge.V = item_479
        @bridge.put(
          v_counts,
          @bridge.text(v_value),
          @bridge.add(
            @bridge.or_else(@bridge.get(v_counts, @bridge.text(v_value)), () => {
              @bridge.value(0)
            }),
            @bridge.value(1),
          ),
        )
        |> ignore
      }
      return v_counts
    })
    let v_asset_url : @bridge.V = @bridge.checked_construct(
      @bridge.global("URL"),
      [
        @bridge.value("../assets/tilemap/wenyu_reference_intersections.json"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ],
    )
    let v_source_url : @bridge.V = @bridge.checked_construct(
      @bridge.global("URL"),
      [
        @bridge.value("../assets/tilemap/wenyu_topdown_semantic.png"),
        @bridge.get(@bridge.get(bindings, "meta"), "url"),
      ],
    )
    let v_intersections : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            v_asset_url,
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "Wenyu intersections retain every source-verified branch complex",
      ),
      @bridge.value(() => {
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_intersections, "schema"),
          @bridge.value("moontown.wenyu_reference_intersections.v2"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_intersections, "runtimeEligible"),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_intersections, "tileGrid"),
          @bridge.object([
            ("width", @bridge.value(256)),
            ("height", @bridge.value(144)),
            ("coordinateUnit", @bridge.value("millitile")),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_intersections, "points"), "length"),
          @bridge.value(145),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.invoke(v_count_by.val, [
            @bridge.call(@bridge.get(v_intersections, "points"), "map", [
              @bridge.value((v_point : @bridge.V) => {
                @bridge.get(v_point, "kind")
              }),
            ]),
          ]),
          @bridge.object([
            ("t", @bridge.value(84)),
            ("cross", @bridge.value(55)),
            ("complex", @bridge.value(6)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.invoke(v_count_by.val, [
            @bridge.call(@bridge.get(v_intersections, "points"), "map", [
              @bridge.value((v_point : @bridge.V) => {
                @bridge.get(v_point, "externalArms")
              }),
            ]),
          ]),
          @bridge.object([
            ("3", @bridge.value(84)),
            ("4", @bridge.value(55)),
            ("5", @bridge.value(3)),
            ("6", @bridge.value(1)),
            ("8", @bridge.value(2)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_intersections, "metrics"),
            "roofBlobsDiscarded",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_intersections, "metrics"), "points"),
          @bridge.value(145),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value("all native coordinates are unique safe integer millitiles"),
      @bridge.value(() => {
        let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
        let v_source_pixels : @bridge.V = @bridge.construct(
          @bridge.global("Set"),
          [],
        )
        let v_native_points : @bridge.V = @bridge.construct(
          @bridge.global("Set"),
          [],
        )
        for
          item_1494 in @bridge.entries(
            @bridge.call(@bridge.get(v_intersections, "points"), "entries", []),
          ) {
          let group_1505 : @bridge.V = item_1494
          let v_index : @bridge.V = @bridge.get(group_1505, "0")
          let v_point : @bridge.V = @bridge.get(group_1505, "1")
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_point, "id"),
            @bridge.value(
              "junction-" +
              @bridge.text(
                @bridge.call(
                  @bridge.invoke(@bridge.global("String"), [v_index]),
                  "padStart",
                  [@bridge.value(3), @bridge.value("0")],
                ),
              ) +
              "",
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_point, "xMillis"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_point, "yMillis"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_point, "xMillis"),
                  @bridge.value(0),
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_point, "xMillis"),
                    @bridge.value(256000),
                    "<",
                  ),
                )
              },
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_point, "yMillis"),
                  @bridge.value(0),
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_point, "yMillis"),
                    @bridge.value(144000),
                    "<",
                  ),
                )
              },
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(@bridge.get(v_point, "sourcePixel"), "x"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(@bridge.get(v_point, "sourcePixel"), "y"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_point, "sourceHalfWidthPixels"),
                @bridge.value(1),
                ">=",
              ),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_point, "sourceHalfWidthPixels"),
                @bridge.value(12),
                "<",
              ),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_point, "junctionCorePixels"),
                @bridge.value(1),
                ">=",
              ),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_point, "kind"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_point, "externalArms"),
                    @bridge.value(3),
                  ),
                ),
              ) {
              @bridge.value("t")
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_point, "externalArms"),
                    @bridge.value(4),
                  ),
                ),
              ) {
              @bridge.value("cross")
            } else {
              @bridge.value("complex")
            },
          ])
          |> ignore
          @bridge.call(v_ids, "add", [@bridge.get(v_point, "id")]) |> ignore
          @bridge.call(v_source_pixels, "add", [
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.get(@bridge.get(v_point, "sourcePixel"), "x"),
              ) +
              ":" +
              @bridge.text(
                @bridge.get(@bridge.get(v_point, "sourcePixel"), "y"),
              ) +
              "",
            ),
          ])
          |> ignore
          @bridge.call(v_native_points, "add", [
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_point, "xMillis")) +
              ":" +
              @bridge.text(@bridge.get(v_point, "yMillis")) +
              "",
            ),
          ])
          |> ignore
        }
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_ids, "size"),
          @bridge.get(@bridge.get(v_intersections, "points"), "length"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_source_pixels, "size"),
          @bridge.get(@bridge.get(v_intersections, "points"), "length"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_native_points, "size"),
          @bridge.get(@bridge.get(v_intersections, "points"), "length"),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "semantic labels grade confidence but never filter review points",
      ),
      @bridge.value(() => {
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_intersections, "source"),
              "semanticLabels",
            ),
            "role",
          ),
          @bridge.value("independent confidence only; never a point filter"),
        ])
        |> ignore
        let v_confidence_counts : @bridge.V = @bridge.invoke(v_count_by.val, [
          @bridge.call(@bridge.get(v_intersections, "points"), "map", [
            @bridge.value((v_point : @bridge.V) => {
              @bridge.get(
                @bridge.get(v_point, "semanticEvidence"),
                "confidence",
              )
            }),
          ]),
        ])
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_confidence_counts,
          @bridge.object([
            ("high", @bridge.value(31)),
            ("medium", @bridge.value(62)),
            ("review", @bridge.value(52)),
          ]),
        ])
        |> ignore
        for item_2977 in @bridge.entries(@bridge.get(v_intersections, "points")) {
          let v_point : @bridge.V = item_2977
          let v_evidence : @bridge.V = @bridge.get(v_point, "semanticEvidence")
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_evidence, "nearestDistanceMillis"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(
              @bridge.list([
                @bridge.value("M"),
                @bridge.value("R"),
                @bridge.value("b"),
              ]),
              "includes",
              [@bridge.get(@bridge.get(v_evidence, "nearestCell"), "code")],
            ),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_evidence, "confidence"),
                  @bridge.value("high"),
                ),
              ),
            ) {
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_evidence, "nearestDistanceMillis"),
                  @bridge.value(750),
                  "<=",
                ),
              ),
            ])
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_evidence, "confidence"),
                  @bridge.value("medium"),
                ),
              ),
            ) {
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_evidence, "nearestDistanceMillis"),
                  @bridge.value(750),
                  ">",
                ),
              ),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_evidence, "nearestDistanceMillis"),
                  @bridge.value(2000),
                  "<=",
                ),
              ),
            ])
            |> ignore
          } else {
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_evidence, "nearestDistanceMillis"),
                  @bridge.value(2000),
                  ">",
                ),
              ),
            ])
            |> ignore
          }
        }
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "source digest and georeference stay pinned as authoring-only evidence",
      ),
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_source_digest : @bridge.V = @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(@bridge.get(bindings, "createHash"), [
                @bridge.value("sha256"),
              ]),
              "update",
              [
                @bridge.resolve(
                  @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                    v_source_url,
                  ]),
                ),
              ],
            ),
            "digest",
            [@bridge.value("hex")],
          )
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            v_source_digest,
            @bridge.value(
              "10d09f3fb45da0e6dbcfb89dee19051df23d8be4b6b5e28aafbd51817c64d93b",
            ),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(
              @bridge.get(@bridge.get(v_intersections, "source"), "image"),
              "sha256",
            ),
            @bridge.value("sha256:" + @bridge.text(v_source_digest) + ""),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(v_intersections, "authoringCalibration"),
            @bridge.object([
              (
                "source",
                @bridge.value(
                  "asset://tilemap/georeference/wenyu-town-georef-v1.json",
                ),
              ),
              ("model", @bridge.value("similarity")),
              ("rotationDegrees", @bridge.value(22.924436871)),
              ("metersPerTile", @bridge.value(37.86186326908114)),
              ("fitRmsTiles", @bridge.value(0.476397)),
              ("runtimeEligible", @bridge.value(false)),
              ("appliedToPoints", @bridge.value(false)),
              (
                "scope",
                @bridge.value(
                  "authoring calibration only; no point transform or transport activation",
                ),
              ),
            ]),
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "preview graph is a connected non-overlapping exact-source union",
      ),
      @bridge.value(() => {
        let v_bridge_span_vertices : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_graph : @bridge.V = @bridge.get(v_intersections, "previewGraph")
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_graph, "method"),
          @bridge.value(
            "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression",
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_graph, "metrics"),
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
            ("waterConflicts", @bridge.value(0)),
            ("sourceSegments", @bridge.value(14141)),
            ("enclosedBlocks", @bridge.value(34)),
          ]),
        ])
        |> ignore
        let v_point_by_id : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(@bridge.get(v_intersections, "points"), "map", [
              @bridge.value((v_point : @bridge.V) => {
                @bridge.list([@bridge.get(v_point, "id"), v_point])
              }),
            ]),
          ],
        )
        let v_coordinate_by_id : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(@bridge.get(v_intersections, "points"), "map", [
              @bridge.value((v_point : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_point, "id"),
                  @bridge.list([
                    @bridge.get(v_point, "xMillis"),
                    @bridge.get(v_point, "yMillis"),
                  ]),
                ])
              }),
            ]),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_graph, "routingNodes"), "length"),
          @bridge.value(38),
        ])
        |> ignore
        for
          item_5225 in @bridge.entries(
            @bridge.call(@bridge.get(v_graph, "routingNodes"), "entries", []),
          ) {
          let group_5236 : @bridge.V = item_5225
          let v_index : @bridge.V = @bridge.get(group_5236, "0")
          let v_node : @bridge.V = @bridge.get(group_5236, "1")
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_node, "id"),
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
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_node, "reason"),
            @bridge.value("source-branch"),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_node, "xMillis"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_node, "yMillis"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_node, "xMillis"),
                  @bridge.value(0),
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_node, "xMillis"),
                    @bridge.value(256000),
                    "<",
                  ),
                )
              },
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_node, "yMillis"),
                  @bridge.value(0),
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_node, "yMillis"),
                    @bridge.value(144000),
                    "<",
                  ),
                )
              },
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_coordinate_by_id, "has", [@bridge.get(v_node, "id")]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(v_coordinate_by_id, "set", [
            @bridge.get(v_node, "id"),
            @bridge.list([
              @bridge.get(v_node, "xMillis"),
              @bridge.get(v_node, "yMillis"),
            ]),
          ])
          |> ignore
        }
        let v_degrees : @bridge.V = @bridge.construct(@bridge.global("Map"), [
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_coordinate_by_id, "keys", []),
                ]),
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
        let v_endpoint_pairs : @bridge.V = @bridge.construct(
          @bridge.global("Set"),
          [],
        )
        let v_physical_segments : @bridge.V = @bridge.construct(
          @bridge.global("Set"),
          [],
        )
        let v_confidence_counts : @bridge.V = @bridge.object([])
        let mut v_bridge_spans : @bridge.V = @bridge.value(0)
        v_bridge_span_vertices.val = @bridge.value(0)
        for
          item_5966 in @bridge.entries(
            @bridge.call(@bridge.get(v_graph, "edges"), "entries", []),
          ) {
          let group_5977 : @bridge.V = item_5966
          let v_index : @bridge.V = @bridge.get(group_5977, "0")
          let v_edge : @bridge.V = @bridge.get(group_5977, "1")
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_edge, "id"),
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
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(v_coordinate_by_id, "has", [
              @bridge.get(v_edge, "from"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(v_coordinate_by_id, "has", [@bridge.get(v_edge, "to")]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_edge, "from"),
                @bridge.get(v_edge, "to"),
                "<",
              ),
            ),
          ])
          |> ignore
          let v_endpoint_pair : @bridge.V = @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_edge, "from")) +
            ":" +
            @bridge.text(@bridge.get(v_edge, "to")) +
            "",
          )
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_endpoint_pairs, "has", [v_endpoint_pair]),
            @bridge.value(false),
          ])
          |> ignore
          @bridge.call(v_endpoint_pairs, "add", [v_endpoint_pair]) |> ignore
          @bridge.call(v_degrees, "set", [
            @bridge.get(v_edge, "from"),
            @bridge.add(
              @bridge.call(v_degrees, "get", [@bridge.get(v_edge, "from")]),
              @bridge.value(1),
            ),
          ])
          |> ignore
          @bridge.call(v_degrees, "set", [
            @bridge.get(v_edge, "to"),
            @bridge.add(
              @bridge.call(v_degrees, "get", [@bridge.get(v_edge, "to")]),
              @bridge.value(1),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.get(
              @bridge.get(v_edge, "pathMillis"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.call(v_coordinate_by_id, "get", [
              @bridge.get(v_edge, "from"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
            @bridge.call(@bridge.get(v_edge, "pathMillis"), "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ]),
            @bridge.call(v_coordinate_by_id, "get", [@bridge.get(v_edge, "to")]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_edge, "sourceLengthPixels"),
            @bridge.value(
              @bridge.number(
                @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(
              @bridge.list([
                @bridge.value("high"),
                @bridge.value("medium"),
                @bridge.value("review"),
              ]),
              "includes",
              [@bridge.get(v_edge, "confidence")],
            ),
          ])
          |> ignore
          @bridge.put(
            v_confidence_counts,
            @bridge.text(@bridge.get(v_edge, "confidence")),
            @bridge.add(
              @bridge.or_else(
                @bridge.get(
                  v_confidence_counts,
                  @bridge.text(@bridge.get(v_edge, "confidence")),
                ),
                () => @bridge.value(0),
              ),
              @bridge.value(1),
            ),
          )
          |> ignore
          {
            let mut v_path_index : @bridge.V = @bridge.value(1)
            let mut first_6841 = true
            while true {
              if first_6841 {
                first_6841 = false
              } else {
                ({
                  v_path_index = @bridge.add(v_path_index, @bridge.value(1))
                  v_path_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_path_index,
                      @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_first : @bridge.V = @bridge.get(
                @bridge.get(v_edge, "pathMillis"),
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_path_index) -
                    @bridge.number(@bridge.value(1)),
                  ),
                ),
              )
              let v_second : @bridge.V = @bridge.get(
                @bridge.get(v_edge, "pathMillis"),
                @bridge.text(v_path_index),
              )
              let v_delta_x : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "abs",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_first, @bridge.text(@bridge.value(0))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_second, @bridge.text(@bridge.value(0))),
                    ),
                  ),
                ],
              )
              let v_delta_y : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "abs",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(v_first, @bridge.text(@bridge.value(1))),
                    ) -
                    @bridge.number(
                      @bridge.get(v_second, @bridge.text(@bridge.value(1))),
                    ),
                  ),
                ],
              )
              @bridge.call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.call(
                  @bridge.list([
                    @bridge.value(0),
                    @bridge.value(153),
                    @bridge.value(154),
                  ]),
                  "includes",
                  [v_delta_x],
                ),
              ])
              |> ignore
              @bridge.call(@bridge.get(bindings, "assert"), "ok", [
                @bridge.call(
                  @bridge.list([
                    @bridge.value(0),
                    @bridge.value(153),
                    @bridge.value(154),
                  ]),
                  "includes",
                  [v_delta_y],
                ),
              ])
              |> ignore
              @bridge.call(@bridge.get(bindings, "assert"), "notDeepEqual", [
                @bridge.list([v_delta_x, v_delta_y]),
                @bridge.list([@bridge.value(0), @bridge.value(0)]),
              ])
              |> ignore
              let v_first_key : @bridge.V = @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(v_first, @bridge.text(@bridge.value(0))),
                ) +
                "," +
                @bridge.text(
                  @bridge.get(v_first, @bridge.text(@bridge.value(1))),
                ) +
                "",
              )
              let v_second_key : @bridge.V = @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(v_second, @bridge.text(@bridge.value(0))),
                ) +
                "," +
                @bridge.text(
                  @bridge.get(v_second, @bridge.text(@bridge.value(1))),
                ) +
                "",
              )
              let v_segment : @bridge.V = if @bridge.truth(
                  @bridge.value(@bridge.compare(v_first_key, v_second_key, "<")),
                ) {
                @bridge.value(
                  "" +
                  @bridge.text(v_first_key) +
                  ":" +
                  @bridge.text(v_second_key) +
                  "",
                )
              } else {
                @bridge.value(
                  "" +
                  @bridge.text(v_second_key) +
                  ":" +
                  @bridge.text(v_first_key) +
                  "",
                )
              }
              @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                @bridge.call(v_physical_segments, "has", [v_segment]),
                @bridge.value(false),
              ])
              |> ignore
              @bridge.call(v_physical_segments, "add", [v_segment]) |> ignore
            }
          }
          let mut v_previous_end : @bridge.V = @bridge.value(
            -@bridge.number(@bridge.value(1)),
          )
          for item_7616 in @bridge.entries(@bridge.get(v_edge, "bridgeSpans")) {
            let v_span : @bridge.V = item_7616
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_span, "fromIndex"),
                  v_previous_end,
                  ">",
                ),
              ),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_span, "fromIndex"),
                  @bridge.get(v_span, "toIndex"),
                  "<",
                ),
              ),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_span, "toIndex"),
                  @bridge.get(@bridge.get(v_edge, "pathMillis"), "length"),
                  "<",
                ),
              ),
            ])
            |> ignore
            ({
              v_previous_end = @bridge.get(v_span, "toIndex")
              v_previous_end
            })
            |> ignore
            ({
              v_bridge_spans = @bridge.add(v_bridge_spans, @bridge.value(1))
              v_bridge_spans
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
        }
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_graph, "edges"), "length"),
          @bridge.value(216),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_physical_segments, "size"),
          @bridge.value(14141),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_bridge_spans,
          @bridge.value(5),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_bridge_span_vertices.val,
          @bridge.value(68),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_confidence_counts,
          @bridge.object([
            ("medium", @bridge.value(79)),
            ("high", @bridge.value(11)),
            ("review", @bridge.value(126)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_degrees, "values", []),
                ]),
              ]),
            ),
            "every",
            [
              @bridge.value((v_degree : @bridge.V) => {
                @bridge.value(@bridge.compare(v_degree, @bridge.value(0), ">"))
              }),
            ],
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.add(
            @bridge.value(
              @bridge.number(
                @bridge.get(@bridge.get(v_graph, "edges"), "length"),
              ) -
              @bridge.number(@bridge.get(v_coordinate_by_id, "size")),
            ),
            @bridge.get(@bridge.get(v_graph, "metrics"), "components"),
          ),
          @bridge.get(@bridge.get(v_graph, "metrics"), "cycleRank"),
        ])
        |> ignore
        for item_8350 in @bridge.entries(v_point_by_id) {
          let group_8361 : @bridge.V = item_8350
          let v_point_id : @bridge.V = @bridge.get(group_8361, "0")
          let v_point : @bridge.V = @bridge.get(group_8361, "1")
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.value(
              @bridge.compare(
                @bridge.call(v_degrees, "get", [v_point_id]),
                @bridge.get(v_point, "externalArms"),
                "<=",
              ),
            ),
          ])
          |> ignore
        }
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(@bridge.get(v_intersections, "points"), "reduce", [
            @bridge.value((v_total : @bridge.V, v_point : @bridge.V) => {
              @bridge.value(
                @bridge.number(
                  @bridge.add(v_total, @bridge.get(v_point, "externalArms")),
                ) -
                @bridge.number(
                  @bridge.call(v_degrees, "get", [@bridge.get(v_point, "id")]),
                ),
              )
            }),
            @bridge.value(0),
          ]),
          @bridge.get(
            @bridge.get(v_graph, "metrics"),
            "unrepresentedVerifiedArms",
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.call(
            @bridge.call(@bridge.get(v_graph, "edges"), "filter", [
              @bridge.value((v_edge : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_edge, "bridgeSpans"), "length"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              }),
            ]),
            "map",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_8745 : @bridge.V = arg_0
                let v_id : @bridge.V = @bridge.get(group_8745, "id")
                let v_from : @bridge.V = @bridge.get(group_8745, "from")
                let v_to : @bridge.V = @bridge.get(group_8745, "to")
                let v_spans : @bridge.V = @bridge.get(group_8745, "bridgeSpans")
                @bridge.object([
                  ("id", v_id),
                  ("from", v_from),
                  ("to", v_to),
                  ("bridgeSpans", v_spans),
                ])
              }),
            ],
          ),
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("edge-004")),
              ("from", @bridge.value("junction-002")),
              ("to", @bridge.value("junction-008")),
              (
                "bridgeSpans",
                @bridge.list([
                  @bridge.object([
                    ("fromIndex", @bridge.value(148)),
                    ("toIndex", @bridge.value(160)),
                  ]),
                ]),
              ),
            ]),
            @bridge.object([
              ("id", @bridge.value("edge-036")),
              ("from", @bridge.value("junction-025")),
              ("to", @bridge.value("junction-030")),
              (
                "bridgeSpans",
                @bridge.list([
                  @bridge.object([
                    ("fromIndex", @bridge.value(27)),
                    ("toIndex", @bridge.value(29)),
                  ]),
                ]),
              ),
            ]),
            @bridge.object([
              ("id", @bridge.value("edge-046")),
              ("from", @bridge.value("junction-036")),
              ("to", @bridge.value("junction-042")),
              (
                "bridgeSpans",
                @bridge.list([
                  @bridge.object([
                    ("fromIndex", @bridge.value(33)),
                    ("toIndex", @bridge.value(65)),
                  ]),
                ]),
              ),
            ]),
            @bridge.object([
              ("id", @bridge.value("edge-093")),
              ("from", @bridge.value("junction-072")),
              ("to", @bridge.value("routing-007")),
              (
                "bridgeSpans",
                @bridge.list([
                  @bridge.object([
                    ("fromIndex", @bridge.value(63)),
                    ("toIndex", @bridge.value(68)),
                  ]),
                ]),
              ),
            ]),
            @bridge.object([
              ("id", @bridge.value("edge-132")),
              ("from", @bridge.value("junction-098")),
              ("to", @bridge.value("junction-103")),
              (
                "bridgeSpans",
                @bridge.list([
                  @bridge.object([
                    ("fromIndex", @bridge.value(42)),
                    ("toIndex", @bridge.value(54)),
                  ]),
                ]),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.object([])
  })
}
