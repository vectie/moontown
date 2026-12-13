///|
fn reference_osm_block_graph_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyOsmBlockGraph",
                  ),
                  "schema",
                ),
                @bridge.value("moontown.energy-valley.osm_block_graph.v1"),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyOsmBlockGraph",
                  ),
                  "metrics",
                ),
                "intersections",
              ),
              @bridge.value(338),
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
/// Candidate intersections are authoring evidence only. The JavaScript loader
/// validates the complete immutable payload before exposing this bridge; this
/// guard deliberately also requires `runtimeEligible: false` so the points can
/// never masquerade as the accepted semantic road graph.
fn reference_intersection_snapshot_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_osm : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyOsmBlockGraph",
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        return @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_osm, "schema"),
                      @bridge.value("moontown.energy-valley.osm_block_graph.v1"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_osm, "tileGrid"), "width"),
                        @bridge.value(256),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_osm, "tileGrid"), "height"),
                      @bridge.value(144),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_osm, "metrics"), "intersections"),
                    @bridge.value(338),
                  ),
                )
              },
            ),
            () => {
              @bridge.call(@bridge.global("Array"), "isArray", [
                @bridge.get(v_osm, "points"),
              ])
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_osm, "points"), "length"),
                @bridge.value(338),
              ),
            )
          },
        )
      }
      let v_value : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
      )
      return @bridge.and_then(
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
                            @bridge.get(
                              @bridge.global("globalThis"),
                              "__wenyuReferenceIntersectionsValidated",
                            ),
                            @bridge.value(true),
                          ),
                        ),
                        () => {
                          @bridge.alternative(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_value, "schema"),
                                @bridge.value(
                                  "moontown.wenyu_reference_intersections.v1",
                                ),
                              ),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_value, "schema"),
                                  @bridge.value(
                                    "moontown.wenyu_reference_intersections.v2",
                                  ),
                                ),
                              )
                            },
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_value, "tileGrid"),
                              "width",
                            ),
                            @bridge.value(256),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_value, "tileGrid"),
                            "height",
                          ),
                          @bridge.value(144),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_value, "runtimeEligible"),
                        @bridge.value(false),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_value, "authoringCalibration"),
                        "runtimeEligible",
                      ),
                      @bridge.value(false),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(
                      @bridge.get(v_value, "authoringCalibration"),
                      "appliedToPoints",
                    ),
                    @bridge.value(false),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_value, "metrics"), "points"),
                  @bridge.value(145),
                ),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_value, "points"),
            ])
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_value, "points"), "length"),
              @bridge.value(145),
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
/// A graph becomes drawable only after the JavaScript loader validates the
/// complete v2 topology. Point readiness remains independent so a rejected
/// graph can fall back to the canonical map plus calibration markers.
fn reference_intersection_preview_graph_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_osm : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyOsmBlockGraph",
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        return @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_osm, "schema"),
                    @bridge.value("moontown.energy-valley.osm_block_graph.v1"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_osm, "metrics"),
                        "intersections",
                      ),
                      @bridge.value(338),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_osm, "metrics"), "edges"),
                    @bridge.value(775),
                  ),
                )
              },
            ),
            () => {
              @bridge.call(@bridge.global("Array"), "isArray", [
                @bridge.get(@bridge.get(v_osm, "graph"), "edges"),
              ])
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(@bridge.get(v_osm, "graph"), "edges"),
                  "length",
                ),
                @bridge.value(775),
              ),
            )
          },
        )
      }
      let v_value : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
      )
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
                                        @bridge.and_then(
                                          @bridge.and_then(
                                            @bridge.and_then(
                                              @bridge.and_then(
                                                @bridge.value(
                                                  @bridge.equal(
                                                    @bridge.get(
                                                      @bridge.global(
                                                        "globalThis",
                                                      ),
                                                      "__wenyuReferenceIntersectionPreviewGraphValidated",
                                                    ),
                                                    @bridge.value(true),
                                                  ),
                                                ),
                                                () => {
                                                  @bridge.value(
                                                    @bridge.equal(
                                                      @bridge.get(
                                                        v_value, "schema",
                                                      ),
                                                      @bridge.value(
                                                        "moontown.wenyu_reference_intersections.v2",
                                                      ),
                                                    ),
                                                  )
                                                },
                                              ),
                                              () => {
                                                @bridge.value(
                                                  @bridge.equal(
                                                    @bridge.get(
                                                      v_value, "runtimeEligible",
                                                    ),
                                                    @bridge.value(false),
                                                  ),
                                                )
                                              },
                                            ),
                                            () => {
                                              @bridge.value(
                                                @bridge.equal(
                                                  @bridge.get(
                                                    @bridge.get(
                                                      v_value, "previewGraph",
                                                    ),
                                                    "method",
                                                  ),
                                                  @bridge.value(
                                                    "exact-seed 8-neighbor source-skeleton geodesics, unique-segment union, degree-not-two routing-node compression",
                                                  ),
                                                ),
                                              )
                                            },
                                          ),
                                          () => {
                                            @bridge.value(
                                              @bridge.equal(
                                                @bridge.get(
                                                  @bridge.get(
                                                    @bridge.get(
                                                      v_value, "previewGraph",
                                                    ),
                                                    "metrics",
                                                  ),
                                                  "nodes",
                                                ),
                                                @bridge.value(145),
                                              ),
                                            )
                                          },
                                        ),
                                        () => {
                                          @bridge.value(
                                            @bridge.equal(
                                              @bridge.get(
                                                @bridge.get(
                                                  @bridge.get(
                                                    v_value, "previewGraph",
                                                  ),
                                                  "metrics",
                                                ),
                                                "routingNodes",
                                              ),
                                              @bridge.value(38),
                                            ),
                                          )
                                        },
                                      ),
                                      () => {
                                        @bridge.value(
                                          @bridge.equal(
                                            @bridge.get(
                                              @bridge.get(
                                                @bridge.get(
                                                  v_value, "previewGraph",
                                                ),
                                                "metrics",
                                              ),
                                              "totalGraphNodes",
                                            ),
                                            @bridge.value(183),
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        @bridge.equal(
                                          @bridge.get(
                                            @bridge.get(
                                              @bridge.get(
                                                v_value, "previewGraph",
                                              ),
                                              "metrics",
                                            ),
                                            "edges",
                                          ),
                                          @bridge.value(216),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      @bridge.equal(
                                        @bridge.get(
                                          @bridge.get(
                                            @bridge.get(v_value, "previewGraph"),
                                            "metrics",
                                          ),
                                          "components",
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
                                        @bridge.get(
                                          @bridge.get(v_value, "previewGraph"),
                                          "metrics",
                                        ),
                                        "cycleRank",
                                      ),
                                      @bridge.value(34),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(
                                      @bridge.get(
                                        @bridge.get(v_value, "previewGraph"),
                                        "metrics",
                                      ),
                                      "terminalsOmitted",
                                    ),
                                    @bridge.value(160),
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(
                                    @bridge.get(
                                      @bridge.get(v_value, "previewGraph"),
                                      "metrics",
                                    ),
                                    "unrepresentedVerifiedArms",
                                  ),
                                  @bridge.value(193),
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.get(v_value, "previewGraph"),
                                    "metrics",
                                  ),
                                  "bridges",
                                ),
                                @bridge.value(5),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(
                                  @bridge.get(v_value, "previewGraph"),
                                  "metrics",
                                ),
                                "bridgeEvidenceVertices",
                              ),
                              @bridge.value(66),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(
                                @bridge.get(v_value, "previewGraph"),
                                "metrics",
                              ),
                              "bridgeSpanVertices",
                            ),
                            @bridge.value(68),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(
                              @bridge.get(v_value, "previewGraph"),
                              "metrics",
                            ),
                            "sourceSegments",
                          ),
                          @bridge.value(14141),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_value, "previewGraph"),
                            "metrics",
                          ),
                          "enclosedBlocks",
                        ),
                        @bridge.value(34),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_value, "previewGraph"),
                          "metrics",
                        ),
                        "waterConflicts",
                      ),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
              () => {
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(
                    @bridge.get(v_value, "previewGraph"),
                    "routingNodes",
                  ),
                ])
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_value, "previewGraph"),
                      "routingNodes",
                    ),
                    "length",
                  ),
                  @bridge.value(38),
                ),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(@bridge.get(v_value, "previewGraph"), "edges"),
            ])
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(@bridge.get(v_value, "previewGraph"), "edges"),
                "length",
              ),
              @bridge.value(216),
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
fn reference_intersection_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        return @bridge.or_else(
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
      }
      let v_value : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
      )
      let v_verified : @bridge.V = @bridge.or_else(
        @bridge.get(@bridge.get(v_value, "points"), "length"),
        () => @bridge.value(0),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceIntersectionPreviewGraphValidated",
              ),
            ),
          ),
        ) {
        return v_verified
      }
      return @bridge.add(
        v_verified,
        @bridge.or_else(
          @bridge.get(
            @bridge.get(@bridge.get(v_value, "previewGraph"), "routingNodes"),
            "length",
          ),
          () => @bridge.value(0),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn reference_intersection_x_millis(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        return @bridge.call(@bridge.global("Math"), "round", [
          @bridge.or_else(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyCartoonRoadGraph",
                  ),
                  "junctions",
                ),
                @bridge.text(v_index),
              ),
              "xMillis",
            ),
            () => @bridge.value(0),
          ),
        ])
      }
      let v_value : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
      )
      let v_verified : @bridge.V = @bridge.or_else(
        @bridge.get(@bridge.get(v_value, "points"), "length"),
        () => @bridge.value(0),
      )
      if @bridge.truth(@bridge.value(@bridge.compare(v_index, v_verified, "<"))) {
        return @bridge.or_else(
          @bridge.get(
            @bridge.get(@bridge.get(v_value, "points"), @bridge.text(v_index)),
            "xMillis",
          ),
          () => @bridge.value(0),
        )
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceIntersectionPreviewGraphValidated",
              ),
            ),
          ),
        ) {
        return @bridge.value(0)
      }
      return @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_value, "previewGraph"), "routingNodes"),
            @bridge.text(
              @bridge.value(
                @bridge.number(v_index) - @bridge.number(v_verified),
              ),
            ),
          ),
          "xMillis",
        ),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn reference_intersection_y_millis(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        return @bridge.call(@bridge.global("Math"), "round", [
          @bridge.or_else(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyCartoonRoadGraph",
                  ),
                  "junctions",
                ),
                @bridge.text(v_index),
              ),
              "yMillis",
            ),
            () => @bridge.value(0),
          ),
        ])
      }
      let v_value : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
      )
      let v_verified : @bridge.V = @bridge.or_else(
        @bridge.get(@bridge.get(v_value, "points"), "length"),
        () => @bridge.value(0),
      )
      if @bridge.truth(@bridge.value(@bridge.compare(v_index, v_verified, "<"))) {
        return @bridge.or_else(
          @bridge.get(
            @bridge.get(@bridge.get(v_value, "points"), @bridge.text(v_index)),
            "yMillis",
          ),
          () => @bridge.value(0),
        )
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceIntersectionPreviewGraphValidated",
              ),
            ),
          ),
        ) {
        return @bridge.value(0)
      }
      return @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.get(v_value, "previewGraph"), "routingNodes"),
            @bridge.text(
              @bridge.value(
                @bridge.number(v_index) - @bridge.number(v_verified),
              ),
            ),
          ),
          "yMillis",
        ),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn reference_intersection_kind(index : Int32) -> String {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      let v_degree : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        let v_degree : Ref[@bridge.V] = Ref(@bridge.missing)
        v_degree.val = @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyCartoonRoadGraph",
                ),
                "junctions",
              ),
              @bridge.text(v_index),
            ),
            "degree",
          ),
          () => @bridge.value(0),
        )
        return if @bridge.truth(
            @bridge.value(@bridge.equal(v_degree.val, @bridge.value(3))),
          ) {
          @bridge.value("t")
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_degree.val, @bridge.value(4))),
          ) {
          @bridge.value("cross")
        } else {
          @bridge.value("complex")
        }
      }
      let v_value : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
      )
      let v_verified : @bridge.V = @bridge.or_else(
        @bridge.get(@bridge.get(v_value, "points"), "length"),
        () => @bridge.value(0),
      )
      if @bridge.truth(@bridge.value(@bridge.compare(v_index, v_verified, "<"))) {
        return @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(v_value, "points"), @bridge.text(v_index)),
            "kind",
          ),
          () => @bridge.value(""),
        )
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceIntersectionPreviewGraphValidated",
              ),
            ),
          ),
        ) {
        return @bridge.value("")
      }
      let v_routing : @bridge.V = @bridge.get(
        @bridge.get(@bridge.get(v_value, "previewGraph"), "routingNodes"),
        @bridge.text(
          @bridge.value(@bridge.number(v_index) - @bridge.number(v_verified)),
        ),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_routing))) {
        return @bridge.value("")
      }
      let mut v_cached : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownWenyuIntersectionRoutingDegrees",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_cached, "source"), v_value),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("Map"), "prototype"),
                    "isPrototypeOf",
                    [@bridge.get(v_cached, "values")],
                  ),
                ),
              )
            },
          ),
        ) {
        let v_degrees : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        for
          item_803 in @bridge.entries(
            @bridge.or_else(
              @bridge.get(@bridge.get(v_value, "previewGraph"), "edges"),
              () => @bridge.list([]),
            ),
          ) {
          let v_edge : @bridge.V = item_803
          @bridge.call(v_degrees, "set", [
            @bridge.get(v_edge, "from"),
            @bridge.add(
              @bridge.or_else(
                @bridge.call(v_degrees, "get", [@bridge.get(v_edge, "from")]),
                () => @bridge.value(0),
              ),
              @bridge.value(1),
            ),
          ])
          |> ignore
          @bridge.call(v_degrees, "set", [
            @bridge.get(v_edge, "to"),
            @bridge.add(
              @bridge.or_else(
                @bridge.call(v_degrees, "get", [@bridge.get(v_edge, "to")]),
                () => @bridge.value(0),
              ),
              @bridge.value(1),
            ),
          ])
          |> ignore
        }
        ({
          v_cached = @bridge.object([("source", v_value), ("values", v_degrees)])
          v_cached
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownWenyuIntersectionRoutingDegrees",
          v_cached,
        )
        |> ignore
      }
      v_degree.val = @bridge.or_else(
        @bridge.call(@bridge.get(v_cached, "values"), "get", [
          @bridge.get(v_routing, "id"),
        ]),
        () => @bridge.value(0),
      )
      return if @bridge.truth(
          @bridge.value(@bridge.equal(v_degree.val, @bridge.value(3))),
        ) {
        @bridge.value("t")
      } else if @bridge.truth(
          @bridge.value(@bridge.equal(v_degree.val, @bridge.value(4))),
        ) {
        @bridge.value("cross")
      } else {
        @bridge.value("complex")
      }
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn reference_intersection_confidence(index : Int32) -> String {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        return if @bridge.truth(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyCartoonRoadGraph",
                ),
                "junctions",
              ),
              @bridge.text(v_index),
            ),
          ) {
          @bridge.value("cartoon")
        } else {
          @bridge.value("")
        }
      }
      let v_value : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
      )
      let v_verified : @bridge.V = @bridge.or_else(
        @bridge.get(@bridge.get(v_value, "points"), "length"),
        () => @bridge.value(0),
      )
      if @bridge.truth(@bridge.value(@bridge.compare(v_index, v_verified, "<"))) {
        return @bridge.alternative(
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_value, "points"), @bridge.text(v_index)),
              "semanticEvidence",
            ),
            "confidence",
          ),
          () => @bridge.value(""),
        )
      }
      return if @bridge.truth(
          @bridge.and_then(
            @bridge.get(
              @bridge.global("globalThis"),
              "__wenyuReferenceIntersectionPreviewGraphValidated",
            ),
            () => {
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_value, "previewGraph"),
                  "routingNodes",
                ),
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_index) - @bridge.number(v_verified),
                  ),
                ),
              )
            },
          ),
        ) {
        @bridge.value("review")
      } else {
        @bridge.value("")
      }
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn reference_intersection_high_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyOsmBlockGraph",
                ),
                "metrics",
              ),
              "confidence",
            ),
            "high",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceIntersections",
                ),
                "metrics",
              ),
              "semanticConfidence",
            ),
            "high",
          ),
          () => @bridge.value(0),
        )
      }
    }),
    [],
  ).cast()
}

///|
fn reference_intersection_medium_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyOsmBlockGraph",
                ),
                "metrics",
              ),
              "confidence",
            ),
            "medium",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceIntersections",
                ),
                "metrics",
              ),
              "semanticConfidence",
            ),
            "medium",
          ),
          () => @bridge.value(0),
        )
      }
    }),
    [],
  ).cast()
}

///|
fn reference_intersection_review_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        return @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyOsmBlockGraph",
                ),
                "metrics",
              ),
              "confidence",
            ),
            "review",
          ),
          () => @bridge.value(0),
        )
      }
      let v_value : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceIntersections",
      )
      let v_verified : @bridge.V = @bridge.or_else(
        @bridge.get(
          @bridge.get(@bridge.get(v_value, "metrics"), "semanticConfidence"),
          "review",
        ),
        () => @bridge.value(0),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceIntersectionPreviewGraphValidated",
              ),
            ),
          ),
        ) {
        return v_verified
      }
      return @bridge.add(
        v_verified,
        @bridge.or_else(
          @bridge.get(
            @bridge.get(@bridge.get(v_value, "previewGraph"), "routingNodes"),
            "length",
          ),
          () => @bridge.value(0),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn reference_intersection_source_branch_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraph",
              ),
              "metrics",
            ),
            "routingNodes",
          ),
          () => @bridge.value(0),
        )
      } else if @bridge.truth(
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersectionPreviewGraphValidated",
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceIntersections",
                ),
                "previewGraph",
              ),
              "routingNodes",
            ),
            "length",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [],
  ).cast()
}

///|
fn reference_intersection_preview_node_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyCartoonRoadGraph",
              ),
              "metrics",
            ),
            "junctions",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceIntersections",
                ),
                "previewGraph",
              ),
              "metrics",
            ),
            "totalGraphNodes",
          ),
          () => @bridge.value(0),
        )
      }
    }),
    [],
  ).cast()
}

///|
fn reference_intersection_preview_edge_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyCartoonRoadGraph",
              ),
              "metrics",
            ),
            "edges",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceIntersections",
                ),
                "previewGraph",
              ),
              "metrics",
            ),
            "edges",
          ),
          () => @bridge.value(0),
        )
      }
    }),
    [],
  ).cast()
}

///|
fn reference_intersection_preview_bridge_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraphValidated",
              ),
              @bridge.value(true),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyCartoonRoadGraph",
              ),
              "metrics",
            ),
            "bridges",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceIntersections",
                ),
                "previewGraph",
              ),
              "metrics",
            ),
            "bridges",
          ),
          () => @bridge.value(0),
        )
      }
    }),
    [],
  ).cast()
}

///|
/// Presentation-only cell lookup for deterministic building frontage checks.
/// The checked-in graph remains immutable; this cached set only answers
/// whether a candidate footprint or one-tile apron touches its reviewed path.
fn reference_intersection_preview_graph_cell_at(x : Int32, y : Int32) -> Bool {
  @bridge.invoke(
    @bridge.value((v_x : @bridge.V, v_y : @bridge.V) => {
      let v_edges : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_osm_ready : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownEnergyValleyOsmBlockGraphValidated",
          ),
          @bridge.value(true),
        ),
      )
      let v_legacy_ready : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.global("globalThis"),
            "__wenyuReferenceIntersectionPreviewGraphValidated",
          ),
          @bridge.value(true),
        ),
      )
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_osm_ready)), () => {
            @bridge.value(!@bridge.truth(v_legacy_ready))
          }),
        ) {
        return @bridge.value(false)
      }
      let v_value : @bridge.V = if @bridge.truth(v_osm_ready) {
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyOsmBlockGraph",
        )
      } else {
        @bridge.get(
          @bridge.global("globalThis"),
          "__wenyuReferenceIntersections",
        )
      }
      if @bridge.truth(v_osm_ready) {
        let v_cartoon : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyCartoonRoadGraph",
        )
        return @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_cartoon, "source"), v_value),
            ),
            () => {
              @bridge.call(
                @bridge.get(@bridge.global("Set"), "prototype"),
                "isPrototypeOf",
                [@bridge.get(v_cartoon, "cells")],
              )
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_cartoon, "cells"), "has", [
              @bridge.value(
                "" + @bridge.text(v_x) + "," + @bridge.text(v_y) + "",
              ),
            ])
          },
        )
      }
      v_edges.val = @bridge.get(@bridge.get(v_value, "previewGraph"), "edges")
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [v_edges.val]),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
      let mut v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownWenyuIntersectionGraphCells",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_cache, "source"), v_value),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(@bridge.global("Set"), "prototype"),
                    "isPrototypeOf",
                    [@bridge.get(v_cache, "cells")],
                  ),
                ),
              )
            },
          ),
        ) {
        let v_cells : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
        for item_836 in @bridge.entries(v_edges.val) {
          let v_edge : @bridge.V = item_836
          let v_path : @bridge.V = @bridge.or_else(
            @bridge.get(v_edge, "pathMillis"),
            () => @bridge.list([]),
          )
          let mut v_index : @bridge.V = @bridge.value(0)
          let mut first_912 = true
          while true {
            if first_912 {
              first_912 = false
            } else {
              ({
                let prior = v_index
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
                prior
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
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(@bridge.global("Array"), "isArray", [v_point]),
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
              ) {
              continue
            }
            let v_previous : @bridge.V = @bridge.or_else(
              @bridge.get(
                v_path,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
                  ),
                ),
              ),
              () => v_point,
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
                              @bridge.get(
                                v_point,
                                @bridge.text(@bridge.value(0)),
                              ),
                            ) -
                            @bridge.number(
                              @bridge.get(
                                v_previous,
                                @bridge.text(@bridge.value(0)),
                              ),
                            ),
                          ),
                        ]),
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
                                v_previous,
                                @bridge.text(@bridge.value(1)),
                              ),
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
            let mut first_1323 = true
            while true {
              if first_1323 {
                first_1323 = false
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
                  @bridge.value(@bridge.compare(v_step, v_steps, "<=")),
                ) {
                break
              }
              let v_ratio : @bridge.V = @bridge.value(
                @bridge.number(v_step) / @bridge.number(v_steps),
              )
              let v_cell_x : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "floor",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.get(v_previous, @bridge.text(@bridge.value(0))),
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(
                                  v_point,
                                  @bridge.text(@bridge.value(0)),
                                ),
                              ) -
                              @bridge.number(
                                @bridge.get(
                                  v_previous,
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
              let v_cell_y : @bridge.V = @bridge.call(
                @bridge.global("Math"),
                "floor",
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.get(v_previous, @bridge.text(@bridge.value(1))),
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              @bridge.number(
                                @bridge.get(
                                  v_point,
                                  @bridge.text(@bridge.value(1)),
                                ),
                              ) -
                              @bridge.number(
                                @bridge.get(
                                  v_previous,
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
                          @bridge.compare(v_cell_x, @bridge.value(0), ">="),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(v_cell_x, @bridge.value(256), "<"),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(v_cell_y, @bridge.value(0), ">="),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(v_cell_y, @bridge.value(144), "<"),
                      )
                    },
                  ),
                ) {
                @bridge.call(v_cells, "add", [
                  @bridge.value(
                    "" +
                    @bridge.text(v_cell_x) +
                    "," +
                    @bridge.text(v_cell_y) +
                    "",
                  ),
                ])
                |> ignore
              }
            }
          }
        }
        ({
          v_cache = @bridge.object([("source", v_value), ("cells", v_cells)])
          v_cache
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownWenyuIntersectionGraphCells",
          v_cache,
        )
        |> ignore
      }
      return @bridge.call(@bridge.get(v_cache, "cells"), "has", [
        @bridge.value("" + @bridge.text(v_x) + "," + @bridge.text(v_y) + ""),
      ])
    }),
    [@bridge.value(x), @bridge.value(y)],
  ).cast()
}
