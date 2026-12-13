///|
fn reference_tile_code_at(grid_x : Int32, grid_y : Int32) -> String {
  @bridge.invoke(
    @bridge.value((v_grid_x : @bridge.V, v_grid_y : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceLabels",
              ),
              "rows",
            ),
            @bridge.text(v_grid_y),
          ),
          @bridge.text(v_grid_x),
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(grid_x), @bridge.value(grid_y)],
  ).cast()
}

///|
fn reference_tile_snapshot_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.call(@bridge.global("Array"), "isArray", [
        @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "__wenyuReferenceLabels"),
          "rows",
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn reference_road_graph_code_at(grid_x : Int32, grid_y : Int32) -> String {
  @bridge.invoke(
    @bridge.value((v_grid_x : @bridge.V, v_grid_y : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceRoadGraph",
              ),
              "rows",
            ),
            @bridge.text(v_grid_y),
          ),
          @bridge.text(v_grid_x),
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(grid_x), @bridge.value(grid_y)],
  ).cast()
}

///|
fn reference_road_graph_snapshot_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceRoadGraph",
              ),
              "schema",
            ),
            @bridge.value("moontown.wenyu_road_graph.v1"),
          ),
        ),
        () => {
          @bridge.call(@bridge.global("Array"), "isArray", [
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceRoadGraph",
              ),
              "rows",
            ),
          ])
        },
      )
    }),
    [],
  ).cast()
}

///|
/// Presentation ranks curate the visual hierarchy without replacing the
/// semantic road rows consumed by world compilation and pathfinding.
fn reference_road_presentation_snapshot_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_graph : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceRoadGraph",
      )
      let v_rows : @bridge.V = @bridge.get(v_graph, "presentationRows")
      return @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_graph, "schema"),
                      @bridge.value("moontown.wenyu_road_graph.v1"),
                    ),
                  ),
                  () => {
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_graph, "rows"),
                    ])
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_graph, "rows"), "length"),
                      @bridge.value(144),
                    ),
                  )
                },
              ),
              () => {
                @bridge.call(@bridge.get(v_graph, "rows"), "every", [
                  @bridge.value((v_row : @bridge.V) => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(@bridge.kind(v_row)),
                          @bridge.value("string"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_row, "length"),
                            @bridge.value(256),
                          ),
                        )
                      },
                    )
                  }),
                ])
              },
            ),
            () => @bridge.call(@bridge.global("Array"), "isArray", [v_rows]),
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_rows, "length"), @bridge.value(144)),
            )
          },
        ),
        () => {
          @bridge.call(v_rows, "every", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(@bridge.kind(v_row)),
                      @bridge.value("string"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_row, "length"),
                        @bridge.value(256),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.call(
                    @bridge.construct(@bridge.global("RegExp"), [
                      @bridge.value("^[PSA.]+$"),
                      @bridge.value(""),
                    ]),
                    "test",
                    [v_row],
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
fn reference_road_presentation_code_at(
  grid_x : Int32,
  grid_y : Int32,
) -> String {
  @bridge.invoke(
    @bridge.value((v_grid_x : @bridge.V, v_grid_y : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceRoadGraph",
              ),
              "presentationRows",
            ),
            @bridge.text(v_grid_y),
          ),
          @bridge.text(v_grid_x),
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(grid_x), @bridge.value(grid_y)],
  ).cast()
}

///|
/// Line 17 is accepted only as part of the same native-coordinate road asset.
/// Millitile integers keep the JavaScript bridge deterministic.
fn reference_line17_snapshot_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_graph : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceRoadGraph",
      )
      let v_line : @bridge.V = @bridge.get(v_graph, "line17")
      let v_in_bounds : @bridge.V = @bridge.value((
        v_x : @bridge.V,
        v_y : @bridge.V,
      ) => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.call(@bridge.global("Number"), "isInteger", [v_x]),
                  () => {
                    @bridge.call(@bridge.global("Number"), "isInteger", [v_y])
                  },
                ),
                () => {
                  @bridge.value(@bridge.compare(v_x, @bridge.value(0), ">="))
                },
              ),
              () => {
                @bridge.value(@bridge.compare(v_x, @bridge.value(256000), "<"))
              },
            ),
            () => @bridge.value(@bridge.compare(v_y, @bridge.value(0), ">=")),
          ),
          () => @bridge.value(@bridge.compare(v_y, @bridge.value(144000), "<")),
        )
      })
      let v_valid_point : @bridge.V = @bridge.value((v_point : @bridge.V) => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.call(@bridge.global("Array"), "isArray", [v_point]),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_point, "length"), @bridge.value(2)),
              )
            },
          ),
          () => {
            @bridge.invoke(v_in_bounds, [
              @bridge.get(v_point, @bridge.text(@bridge.value(0))),
              @bridge.get(v_point, @bridge.text(@bridge.value(1))),
            ])
          },
        )
      })
      let v_valid_exit : @bridge.V = @bridge.value((v_exit : @bridge.V) => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(v_exit, () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(@bridge.get(v_exit, "label"))),
                    @bridge.value("string"),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_exit, "label"), "length"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.kind(@bridge.get(v_exit, "destination")),
                  ),
                  @bridge.value("string"),
                ),
              )
            },
          ),
          () => {
            @bridge.invoke(v_in_bounds, [
              @bridge.get(v_exit, "xMillis"),
              @bridge.get(v_exit, "yMillis"),
            ])
          },
        )
      })
      let v_valid_station : @bridge.V = @bridge.value((v_station : @bridge.V) => {
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(v_station, () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(
                            @bridge.kind(@bridge.get(v_station, "name")),
                          ),
                          @bridge.value("string"),
                        ),
                      )
                    }),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_station, "name"), "length"),
                          @bridge.value(0),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.invoke(v_in_bounds, [
                      @bridge.get(v_station, "xMillis"),
                      @bridge.get(v_station, "yMillis"),
                    ])
                  },
                ),
                () => {
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_station, "exits"),
                  ])
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_station, "exits"), "length"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.call(@bridge.get(v_station, "exits"), "every", [
                v_valid_exit,
              ])
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_line, "path"), "some", [
              @bridge.value((v_point : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                      @bridge.get(v_station, "xMillis"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                        @bridge.get(v_station, "yMillis"),
                      ),
                    )
                  },
                )
              }),
            ])
          },
        )
      })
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
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_graph, "schema"),
                              @bridge.value("moontown.wenyu_road_graph.v1"),
                            ),
                          ),
                          () => {
                            @bridge.call(@bridge.global("Array"), "isArray", [
                              @bridge.get(v_graph, "rows"),
                            ])
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(v_graph, "rows"),
                                "length",
                              ),
                              @bridge.value(144),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.call(@bridge.get(v_graph, "rows"), "every", [
                          @bridge.value((v_row : @bridge.V) => {
                            @bridge.and_then(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.value(@bridge.kind(v_row)),
                                  @bridge.value("string"),
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.equal(
                                    @bridge.get(v_row, "length"),
                                    @bridge.value(256),
                                  ),
                                )
                              },
                            )
                          }),
                        ])
                      },
                    ),
                    () => {
                      @bridge.call(@bridge.global("Array"), "isArray", [
                        @bridge.get(v_line, "path"),
                      ])
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_line, "path"), "length"),
                        @bridge.value(2),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.call(@bridge.get(v_line, "path"), "every", [
                    v_valid_point,
                  ])
                },
              ),
              () => {
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_line, "stations"),
                ])
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_line, "stations"), "length"),
                  @bridge.value(2),
                ),
              )
            },
          ),
          () => {
            @bridge.call(@bridge.get(v_line, "stations"), "every", [
              v_valid_station,
            ])
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.construct(@bridge.global("Set"), [
                  @bridge.call(@bridge.get(v_line, "stations"), "map", [
                    @bridge.value((v_station : @bridge.V) => {
                      @bridge.get(v_station, "name")
                    }),
                  ]),
                ]),
                "size",
              ),
              @bridge.value(2),
            ),
          )
        },
      )
    }),
    [],
  ).cast()
}

///|
fn reference_line17_path_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceRoadGraph",
              ),
              "line17",
            ),
            "path",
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
fn reference_line17_path_x_millis(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceRoadGraph",
                ),
                "line17",
              ),
              "path",
            ),
            @bridge.text(v_index),
          ),
          @bridge.text(@bridge.value(0)),
        ),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn reference_line17_path_y_millis(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceRoadGraph",
                ),
                "line17",
              ),
              "path",
            ),
            @bridge.text(v_index),
          ),
          @bridge.text(@bridge.value(1)),
        ),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn reference_line17_station_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceRoadGraph",
              ),
              "line17",
            ),
            "stations",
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
fn reference_line17_station_name(index : Int32) -> String {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceRoadGraph",
                ),
                "line17",
              ),
              "stations",
            ),
            @bridge.text(v_index),
          ),
          "name",
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn reference_line17_station_x_millis(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceRoadGraph",
                ),
                "line17",
              ),
              "stations",
            ),
            @bridge.text(v_index),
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
fn reference_line17_station_y_millis(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__wenyuReferenceRoadGraph",
                ),
                "line17",
              ),
              "stations",
            ),
            @bridge.text(v_index),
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
fn reference_line17_exit_count(station_index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V) => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__wenyuReferenceRoadGraph",
                  ),
                  "line17",
                ),
                "stations",
              ),
              @bridge.text(v_station_index),
            ),
            "exits",
          ),
          "length",
        ),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(station_index)],
  ).cast()
}

///|
fn reference_line17_exit_label(
  station_index : Int32,
  exit_index : Int32,
) -> String {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V, v_exit_index : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__wenyuReferenceRoadGraph",
                    ),
                    "line17",
                  ),
                  "stations",
                ),
                @bridge.text(v_station_index),
              ),
              "exits",
            ),
            @bridge.text(v_exit_index),
          ),
          "label",
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(station_index), @bridge.value(exit_index)],
  ).cast()
}

///|
fn reference_line17_exit_destination(
  station_index : Int32,
  exit_index : Int32,
) -> String {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V, v_exit_index : @bridge.V) => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__wenyuReferenceRoadGraph",
                    ),
                    "line17",
                  ),
                  "stations",
                ),
                @bridge.text(v_station_index),
              ),
              "exits",
            ),
            @bridge.text(v_exit_index),
          ),
          "destination",
        ),
        () => @bridge.value(""),
      )
    }),
    [@bridge.value(station_index), @bridge.value(exit_index)],
  ).cast()
}

///|
fn reference_line17_exit_x_millis(
  station_index : Int32,
  exit_index : Int32,
) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V, v_exit_index : @bridge.V) => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__wenyuReferenceRoadGraph",
                    ),
                    "line17",
                  ),
                  "stations",
                ),
                @bridge.text(v_station_index),
              ),
              "exits",
            ),
            @bridge.text(v_exit_index),
          ),
          "xMillis",
        ),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(station_index), @bridge.value(exit_index)],
  ).cast()
}

///|
fn reference_line17_exit_y_millis(
  station_index : Int32,
  exit_index : Int32,
) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V, v_exit_index : @bridge.V) => {
      @bridge.or_else(
        @bridge.get(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__wenyuReferenceRoadGraph",
                    ),
                    "line17",
                  ),
                  "stations",
                ),
                @bridge.text(v_station_index),
              ),
              "exits",
            ),
            @bridge.text(v_exit_index),
          ),
          "yMillis",
        ),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(station_index), @bridge.value(exit_index)],
  ).cast()
}
