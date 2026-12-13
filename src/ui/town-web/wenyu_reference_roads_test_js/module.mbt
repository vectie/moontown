///|
/// src/ui/rabbita-town/wenyu_reference_roads.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_rows_sha256 : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_expand_vertices : Ref[@bridge.V] = Ref(@bridge.missing)
    v_rows_sha256.val = @bridge.value((
      v_rows : @bridge.V,
      v_trailing_newline : @bridge.V,
    ) => {
      return @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "createHash"), [
            @bridge.value("sha256"),
          ]),
          "update",
          [
            @bridge.add(
              @bridge.call(v_rows, "join", [@bridge.value("\n")]),
              if @bridge.truth(v_trailing_newline) {
                @bridge.value("\n")
              } else {
                @bridge.value("")
              },
            ),
          ],
        ),
        "digest",
        [@bridge.value("hex")],
      )
    })
    v_expand_vertices.val = @bridge.value((v_vertices : @bridge.V) => {
      let v_path : @bridge.V = @bridge.list([
        @bridge.get(v_vertices, @bridge.text(@bridge.value(0))),
      ])
      {
        let mut v_index : @bridge.V = @bridge.value(1)
        let mut first_727 = true
        while true {
          if first_727 {
            first_727 = false
          } else {
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(v_index, @bridge.get(v_vertices, "length"), "<"),
              ),
            ) {
            break
          }
          let group_796 : @bridge.V = @bridge.get(
            v_vertices,
            @bridge.text(
              @bridge.value(
                @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
              ),
            ),
          )
          let v_start_x : @bridge.V = @bridge.get(group_796, "0")
          let v_start_y : @bridge.V = @bridge.get(group_796, "1")
          let group_845 : @bridge.V = @bridge.get(
            v_vertices,
            @bridge.text(v_index),
          )
          let v_end_x : @bridge.V = @bridge.get(group_845, "0")
          let v_end_y : @bridge.V = @bridge.get(group_845, "1")
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.alternative(
              @bridge.value(@bridge.equal(v_start_x, v_end_x)),
              () => @bridge.value(@bridge.equal(v_start_y, v_end_y)),
            ),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "notDeepEqual", [
            @bridge.get(
              v_vertices,
              @bridge.text(
                @bridge.value(
                  @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
                ),
              ),
            ),
            @bridge.get(v_vertices, @bridge.text(v_index)),
          ])
          |> ignore
          let v_delta_x : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_start_x, v_end_x)),
            ) {
            @bridge.value(0)
          } else if @bridge.truth(
              @bridge.value(@bridge.compare(v_end_x, v_start_x, ">")),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          }
          let v_delta_y : @bridge.V = if @bridge.truth(
              @bridge.value(@bridge.equal(v_start_y, v_end_y)),
            ) {
            @bridge.value(0)
          } else if @bridge.truth(
              @bridge.value(@bridge.compare(v_end_y, v_start_y, ">")),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          }
          let mut v_x : @bridge.V = v_start_x
          let mut v_y : @bridge.V = v_start_y
          while @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(!@bridge.equal(v_x, v_end_x)),
                    () => @bridge.value(!@bridge.equal(v_y, v_end_y)),
                  ),
                ) {
            ({
              v_x = @bridge.add(v_x, v_delta_x)
              v_x
            })
            |> ignore
            ({
              v_y = @bridge.add(v_y, v_delta_y)
              v_y
            })
            |> ignore
            @bridge.call(v_path, "push", [@bridge.list([v_x, v_y])]) |> ignore
          }
        }
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.global("Set"), [
            @bridge.call(v_path, "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_1296 : @bridge.V = arg_0
                let v_x : @bridge.V = @bridge.get(group_1296, "0")
                let v_y : @bridge.V = @bridge.get(group_1296, "1")
                @bridge.value(
                  "" + @bridge.text(v_x) + ":" + @bridge.text(v_y) + "",
                )
              }),
            ]),
          ]),
          "size",
        ),
        @bridge.get(v_path, "length"),
      ])
      |> ignore
      return v_path
    })
    let v_graph : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../assets/tilemap/wenyu_reference_roads.json"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v_authoring : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "parse",
      [
        @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("../../../scripts/wenyu-native-schematic-v1.json"),
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            @bridge.value("utf8"),
          ]),
        ),
      ],
    )
    let v_semantic_road_codes : @bridge.V = @bridge.checked_construct(
      @bridge.global("Set"),
      [
        @bridge.list([
          @bridge.value("M"),
          @bridge.value("R"),
          @bridge.value("b"),
        ]),
      ],
    )
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "compiled Wenyu roads form one block-separating cardinal graph",
      ),
      @bridge.value(() => {
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_graph, "schema"),
          @bridge.value("moontown.wenyu_road_graph.v1"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_graph, "tileGrid"), "width"),
          @bridge.value(256),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_graph, "tileGrid"), "height"),
          @bridge.value(144),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_graph, "rows"), "length"),
          @bridge.get(@bridge.get(v_graph, "tileGrid"), "height"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_graph, "rows"), "every", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_row, "length"),
                  @bridge.get(@bridge.get(v_graph, "tileGrid"), "width"),
                ),
              )
            }),
          ]),
        ])
        |> ignore
        let v_roads : @bridge.V = @bridge.call(
          @bridge.get(v_graph, "rows"),
          "map",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_row]),
                  ]),
                ),
                "map",
                [
                  @bridge.value((v_code : @bridge.V) => {
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(@bridge.equal(v_code, @bridge.value("M"))),
                        () => {
                          @bridge.value(
                            @bridge.equal(v_code, @bridge.value("R")),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(@bridge.equal(v_code, @bridge.value("b")))
                      },
                    )
                  }),
                ],
              )
            }),
          ],
        )
        let v_start : @bridge.V = @bridge.list([])
        let mut v_road_count : @bridge.V = @bridge.value(0)
        {
          let mut v_y : @bridge.V = @bridge.value(0)
          let mut first_1864 = true
          while true {
            if first_1864 {
              first_1864 = false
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
                    @bridge.get(@bridge.get(v_graph, "tileGrid"), "height"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let mut v_x : @bridge.V = @bridge.value(0)
            let mut first_1921 = true
            while true {
              if first_1921 {
                first_1921 = false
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
                      @bridge.get(@bridge.get(v_graph, "tileGrid"), "width"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              if @bridge.truth(
                  @bridge.get(
                    @bridge.get(v_roads, @bridge.text(v_y)),
                    @bridge.text(v_x),
                  ),
                ) {
                ({
                  v_road_count = @bridge.add(v_road_count, @bridge.value(1))
                  v_road_count
                })
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_start, "length"),
                        @bridge.value(0),
                      ),
                    ),
                  ) {
                  @bridge.call(v_start, "push", [v_x, v_y]) |> ignore
                }
              }
            }
          }
        }
        let v_queue : @bridge.V = @bridge.list([v_start])
        let v_visited : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.list([@bridge.call(v_start, "join", [@bridge.value(":")])]),
        ])
        {
          let mut v_index : @bridge.V = @bridge.value(0)
          let mut first_2160 = true
          while true {
            if first_2160 {
              first_2160 = false
            } else {
              ({
                v_index = @bridge.add(v_index, @bridge.value(1))
                v_index
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(v_index, @bridge.get(v_queue, "length"), "<"),
                ),
              ) {
              break
            }
            let group_2226 : @bridge.V = @bridge.get(
              v_queue,
              @bridge.text(v_index),
            )
            let v_x : @bridge.V = @bridge.get(group_2226, "0")
            let v_y : @bridge.V = @bridge.get(group_2226, "1")
            for
              item_2252 in @bridge.entries(
                @bridge.list([
                  @bridge.list([
                    @bridge.value(0),
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                  ]),
                  @bridge.list([@bridge.value(1), @bridge.value(0)]),
                  @bridge.list([@bridge.value(0), @bridge.value(1)]),
                  @bridge.list([
                    @bridge.value(-@bridge.number(@bridge.value(1))),
                    @bridge.value(0),
                  ]),
                ]),
              ) {
              let group_2263 : @bridge.V = item_2252
              let v_dx : @bridge.V = @bridge.get(group_2263, "0")
              let v_dy : @bridge.V = @bridge.get(group_2263, "1")
              let v_next_x : @bridge.V = @bridge.add(v_x, v_dx)
              let v_next_y : @bridge.V = @bridge.add(v_y, v_dy)
              let v_key : @bridge.V = @bridge.value(
                "" + @bridge.text(v_next_x) + ":" + @bridge.text(v_next_y) + "",
              )
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.and_then(
                            @bridge.value(
                              @bridge.compare(v_next_x, @bridge.value(0), ">="),
                            ),
                            () => {
                              @bridge.value(
                                @bridge.compare(
                                  v_next_x,
                                  @bridge.get(
                                    @bridge.get(v_graph, "tileGrid"),
                                    "width",
                                  ),
                                  "<",
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(v_next_y, @bridge.value(0), ">="),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              v_next_y,
                              @bridge.get(
                                @bridge.get(v_graph, "tileGrid"),
                                "height",
                              ),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.get(
                          @bridge.get(v_roads, @bridge.text(v_next_y)),
                          @bridge.text(v_next_x),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(@bridge.call(v_visited, "has", [v_key])),
                      )
                    },
                  ),
                ) {
                @bridge.call(v_visited, "add", [v_key]) |> ignore
                @bridge.call(v_queue, "push", [
                  @bridge.list([v_next_x, v_next_y]),
                ])
                |> ignore
              }
            }
          }
        }
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_road_count,
          @bridge.get(@bridge.get(v_graph, "metrics"), "roadTiles"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_road_count,
          @bridge.value(4168),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_visited, "size"),
          v_road_count,
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_graph, "metrics"), "connectedComponents4"),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_graph, "metrics"), "enclosedLandBlocks"),
          @bridge.value(75),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_graph, "metrics"),
                "degreeTwoTurnPermille",
              ),
              @bridge.value(200),
              "<=",
            ),
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_graph, "metrics"),
                "degreeTwoStraightTiles",
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_graph, "metrics"),
                    "degreeTwoTurnTiles",
                  ),
                ) *
                @bridge.number(@bridge.value(4)),
              ),
              ">",
            ),
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(v_graph, "metrics"),
                "rawSemanticConnectedComponents4",
              ),
              @bridge.value(900),
              ">",
            ),
          ),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "curated schematic ranks rebuild exactly from compact native vertices",
      ),
      @bridge.value(() => {
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_authoring, "schema"),
          @bridge.value("moontown.wenyu_native_schematic_authoring.v2"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(@bridge.get(v_graph, "presentationRows"), "length"),
          @bridge.get(@bridge.get(v_graph, "tileGrid"), "height"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(@bridge.get(v_graph, "presentationRows"), "every", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_row, "length"),
                    @bridge.get(@bridge.get(v_graph, "tileGrid"), "width"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("[^.PSA]"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [v_row],
                      ),
                    ),
                  )
                },
              )
            }),
          ]),
        ])
        |> ignore
        let v_priority : @bridge.V = @bridge.object([
          (".", @bridge.value(0)),
          ("A", @bridge.value(1)),
          ("S", @bridge.value(2)),
          ("P", @bridge.value(3)),
        ])
        let v_rebuilt : @bridge.V = @bridge.call(
          @bridge.get(v_graph, "rows"),
          "map",
          [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.call(
                @bridge.list(
                  @bridge.spread([
                    @bridge.call(@bridge.global("Array"), "from", [v_row]),
                  ]),
                ),
                "map",
                [@bridge.value(() => @bridge.value("."))],
              )
            }),
          ],
        )
        let v_corridor_counts : @bridge.V = @bridge.object([
          ("P", @bridge.value(0)),
          ("S", @bridge.value(0)),
          ("A", @bridge.value(0)),
        ])
        for item_3688 in @bridge.entries(@bridge.get(v_authoring, "corridors")) {
          let v_corridor : @bridge.V = item_3688
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Object"), "hasOwn", [
              v_corridor_counts,
              @bridge.get(v_corridor, "rank"),
            ]),
          ])
          |> ignore
          @bridge.put(
            v_corridor_counts,
            @bridge.text(@bridge.get(v_corridor, "rank")),
            @bridge.add(
              @bridge.get(
                v_corridor_counts,
                @bridge.text(@bridge.get(v_corridor, "rank")),
              ),
              @bridge.value(1),
            ),
          )
          |> ignore
          for
            item_3837 in @bridge.entries(
              @bridge.invoke(v_expand_vertices.val, [
                @bridge.get(v_corridor, "vertices"),
              ]),
            ) {
            let group_3848 : @bridge.V = item_3837
            let v_x : @bridge.V = @bridge.get(group_3848, "0")
            let v_y : @bridge.V = @bridge.get(group_3848, "1")
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.call(v_semantic_road_codes, "has", [
                @bridge.get(
                  @bridge.get(@bridge.get(v_graph, "rows"), @bridge.text(v_y)),
                  @bridge.text(v_x),
                ),
              ]),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      v_priority,
                      @bridge.text(@bridge.get(v_corridor, "rank")),
                    ),
                    @bridge.get(
                      v_priority,
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_rebuilt, @bridge.text(v_y)),
                          @bridge.text(v_x),
                        ),
                      ),
                    ),
                    ">",
                  ),
                ),
              ) {
              @bridge.put(
                @bridge.get(v_rebuilt, @bridge.text(v_y)),
                @bridge.text(v_x),
                @bridge.get(v_corridor, "rank"),
              )
              |> ignore
            }
          }
        }
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_graph, "presentationRows"),
          @bridge.call(v_rebuilt, "map", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.call(v_row, "join", [@bridge.value("")])
            }),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_corridor_counts,
          @bridge.object([
            ("P", @bridge.value(3)),
            ("S", @bridge.value(6)),
            ("A", @bridge.value(0)),
          ]),
        ])
        |> ignore
        let v_counts : @bridge.V = @bridge.object([
          ("P", @bridge.value(0)),
          ("S", @bridge.value(0)),
          ("A", @bridge.value(0)),
          (".", @bridge.value(0)),
        ])
        let mut v_selected_semantic_roads : @bridge.V = @bridge.value(0)
        let mut v_hidden_semantic_roads : @bridge.V = @bridge.value(0)
        {
          let mut v_y : @bridge.V = @bridge.value(0)
          let mut first_4316 = true
          while true {
            if first_4316 {
              first_4316 = false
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
                    @bridge.get(@bridge.get(v_graph, "tileGrid"), "height"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let mut v_x : @bridge.V = @bridge.value(0)
            let mut first_4373 = true
            while true {
              if first_4373 {
                first_4373 = false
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
                      @bridge.get(@bridge.get(v_graph, "tileGrid"), "width"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_rank : @bridge.V = @bridge.get(
                @bridge.get(
                  @bridge.get(v_graph, "presentationRows"),
                  @bridge.text(v_y),
                ),
                @bridge.text(v_x),
              )
              let v_semantic_road : @bridge.V = @bridge.call(
                v_semantic_road_codes,
                "has",
                [
                  @bridge.get(
                    @bridge.get(@bridge.get(v_graph, "rows"), @bridge.text(v_y)),
                    @bridge.text(v_x),
                  ),
                ],
              )
              @bridge.put(
                v_counts,
                @bridge.text(v_rank),
                @bridge.add(
                  @bridge.get(v_counts, @bridge.text(v_rank)),
                  @bridge.value(1),
                ),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(!@bridge.equal(v_rank, @bridge.value("."))),
                ) {
                @bridge.call(@bridge.get(bindings, "assert"), "equal", [
                  v_semantic_road,
                  @bridge.value(true),
                ])
                |> ignore
                ({
                  v_selected_semantic_roads = @bridge.add(
                    v_selected_semantic_roads,
                    @bridge.value(1),
                  )
                  v_selected_semantic_roads
                })
                |> ignore
              } else if @bridge.truth(v_semantic_road) {
                ({
                  v_hidden_semantic_roads = @bridge.add(
                    v_hidden_semantic_roads,
                    @bridge.value(1),
                  )
                  v_hidden_semantic_roads
                })
                |> ignore
              }
            }
          }
        }
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_counts,
          @bridge.object([
            ("P", @bridge.value(131)),
            ("S", @bridge.value(135)),
            ("A", @bridge.value(0)),
            (".", @bridge.value(36598)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_selected_semantic_roads,
          @bridge.value(266),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_hidden_semantic_roads,
          @bridge.value(3902),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_authoring, "expectedPresentationCounts"),
          @bridge.object([
            ("primaryTiles", @bridge.value(131)),
            ("secondaryTiles", @bridge.value(135)),
            ("accessTiles", @bridge.value(0)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "primaryTiles",
          ),
          @bridge.get(v_counts, "P"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "secondaryTiles",
          ),
          @bridge.get(v_counts, "S"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "accessTiles",
          ),
          @bridge.get(v_counts, "A"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "presentationRoadTiles",
          ),
          @bridge.value(266),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "hiddenSemanticRoadTiles",
          ),
          @bridge.value(3902),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "connectedComponents4",
          ),
          @bridge.value(1),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "largestComponent4",
          ),
          @bridge.value(266),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "namedCorridors",
          ),
          @bridge.value(7),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "displayBounds",
          ),
          @bridge.list([
            @bridge.value(96),
            @bridge.value(49),
            @bridge.value(159),
            @bridge.value(102),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "displayCycleRank",
          ),
          @bridge.value(4),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "enclosedDisplayBlocks",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "largestEnclosedDisplayBlocks",
          ),
          @bridge.list([@bridge.value(670), @bridge.value(414)]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_graph, "presentationMetrics"), "lod"),
          @bridge.object([
            (
              "overview",
              @bridge.object([
                ("maxZoomMillis", @bridge.value(339)),
                ("visibleCodes", @bridge.list([@bridge.value("P")])),
                ("visibleRoadTiles", @bridge.value(131)),
                ("semanticFallback", @bridge.value(false)),
              ]),
            ),
            (
              "district",
              @bridge.object([
                ("minZoomMillis", @bridge.value(340)),
                ("maxZoomMillis", @bridge.value(579)),
                (
                  "visibleCodes",
                  @bridge.list([@bridge.value("P"), @bridge.value("S")]),
                ),
                ("visibleRoadTiles", @bridge.value(266)),
                ("semanticFallback", @bridge.value(false)),
              ]),
            ),
            (
              "access",
              @bridge.object([
                ("minZoomMillis", @bridge.value(580)),
                ("maxZoomMillis", @bridge.value(719)),
                (
                  "visibleCodes",
                  @bridge.list([
                    @bridge.value("P"),
                    @bridge.value("S"),
                    @bridge.value("A"),
                  ]),
                ),
                ("visibleRoadTiles", @bridge.value(266)),
                ("semanticFallback", @bridge.value(false)),
              ]),
            ),
            (
              "close",
              @bridge.object([
                ("minZoomMillis", @bridge.value(720)),
                (
                  "visibleCodes",
                  @bridge.list([
                    @bridge.value("P"),
                    @bridge.value("S"),
                    @bridge.value("A"),
                  ]),
                ),
                ("visibleRoadTiles", @bridge.value(266)),
                ("showStationExits", @bridge.value(true)),
                ("semanticFallback", @bridge.value(false)),
              ]),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_graph, "presentationLegend"),
              @bridge.text(@bridge.value(".")),
            ),
            "neverVisible",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_graph, "presentationLegend"), "P"),
            "minZoomMillis",
          ),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_graph, "presentationLegend"), "S"),
            "minZoomMillis",
          ),
          @bridge.value(340),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_graph, "presentationLegend"), "A"),
            "minZoomMillis",
          ),
          @bridge.value(580),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationProvenance"),
            "semanticCloseReveal",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(v_graph, "presentationMetrics"), "lod"),
              "close",
            ),
            "visibleRoadTiles",
          ),
          @bridge.get(@bridge.get(v_graph, "metrics"), "roadTiles"),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "semantic rows stay byte-identical while OSM runtime activation stays off",
      ),
      @bridge.value(() => {
        let v_semantic_digest : @bridge.V = @bridge.invoke(v_rows_sha256.val, [
          @bridge.get(v_graph, "rows"),
          @bridge.value(true),
        ])
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_semantic_digest,
          @bridge.value(
            "3ebc130c49b61969a7ee8620c792d9b6e51b48f565868af1ccdde85e0a3ba2b8",
          ),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(v_authoring, "expectedSemanticRowsSha256"),
          @bridge.value("sha256:" + @bridge.text(v_semantic_digest) + ""),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationProvenance"),
            "semanticRowsSha256",
          ),
          @bridge.value("sha256:" + @bridge.text(v_semantic_digest) + ""),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationProvenance"),
            "semanticRowsUnchanged",
          ),
          @bridge.value(true),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationProvenance"),
            "osmRuntimeActivated",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationProvenance"),
            "wholeMapTransformEligible",
          ),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(@bridge.global("Reflect"), "has", [
            v_graph,
            @bridge.value("presentation"),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.invoke(v_rows_sha256.val, [
            @bridge.get(v_graph, "presentationRows"),
            @bridge.value(false),
          ]),
          @bridge.value(
            "f3d51e63ee2caf7bc1b9059b0cae8724253c2103a5b0c5fbd4d8cc802d2ffc18",
          ),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value("curated bridge ranks never add a non-native crossing"),
      @bridge.value(() => {
        let v_bridge_counts : @bridge.V = @bridge.object([
          ("P", @bridge.value(0)),
          ("S", @bridge.value(0)),
          ("A", @bridge.value(0)),
          (".", @bridge.value(0)),
        ])
        let mut v_semantic_bridges : @bridge.V = @bridge.value(0)
        {
          let mut v_y : @bridge.V = @bridge.value(0)
          let mut first_8023 = true
          while true {
            if first_8023 {
              first_8023 = false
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
                    @bridge.get(@bridge.get(v_graph, "tileGrid"), "height"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let mut v_x : @bridge.V = @bridge.value(0)
            let mut first_8080 = true
            while true {
              if first_8080 {
                first_8080 = false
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
                      @bridge.get(@bridge.get(v_graph, "tileGrid"), "width"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_graph, "rows"),
                          @bridge.text(v_y),
                        ),
                        @bridge.text(v_x),
                      ),
                      @bridge.value("b"),
                    ),
                  ),
                ) {
                continue
              }
              ({
                v_semantic_bridges = @bridge.add(
                  v_semantic_bridges,
                  @bridge.value(1),
                )
                v_semantic_bridges
              })
              |> ignore
              @bridge.put(
                v_bridge_counts,
                @bridge.text(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(v_graph, "presentationRows"),
                      @bridge.text(v_y),
                    ),
                    @bridge.text(v_x),
                  ),
                ),
                @bridge.add(
                  @bridge.get(
                    v_bridge_counts,
                    @bridge.text(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(v_graph, "presentationRows"),
                          @bridge.text(v_y),
                        ),
                        @bridge.text(v_x),
                      ),
                    ),
                  ),
                  @bridge.value(1),
                ),
              )
              |> ignore
            }
          }
        }
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_semantic_bridges,
          @bridge.value(161),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          v_bridge_counts,
          @bridge.object([
            ("P", @bridge.value(0)),
            ("S", @bridge.value(0)),
            ("A", @bridge.value(0)),
            (".", @bridge.value(161)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "bridgeTilesByRank",
          ),
          @bridge.object([
            ("primary", @bridge.value(0)),
            ("secondary", @bridge.value(0)),
            ("access", @bridge.value(0)),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "test"), [
      @bridge.value(
        "Line 17 uses strict integer-millis native station and exit geometry",
      ),
      @bridge.value(() => {
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(v_graph, "line17"),
          @bridge.get(v_authoring, "line17"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_graph, "line17"), "path"),
            "length",
          ),
          @bridge.value(15),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_graph, "line17"), "path"),
          @bridge.list([
            @bridge.list([@bridge.value(125000), @bridge.value(52000)]),
            @bridge.list([@bridge.value(123480), @bridge.value(55258)]),
            @bridge.list([@bridge.value(121751), @bridge.value(58759)]),
            @bridge.list([@bridge.value(121221), @bridge.value(60626)]),
            @bridge.list([@bridge.value(121010), @bridge.value(62746)]),
            @bridge.list([@bridge.value(119400), @bridge.value(72889)]),
            @bridge.list([@bridge.value(116000), @bridge.value(87000)]),
            @bridge.list([@bridge.value(115600), @bridge.value(93272)]),
            @bridge.list([@bridge.value(115300), @bridge.value(96841)]),
            @bridge.list([@bridge.value(115000), @bridge.value(100824)]),
            @bridge.list([@bridge.value(114800), @bridge.value(103438)]),
            @bridge.list([@bridge.value(114500), @bridge.value(121152)]),
            @bridge.list([@bridge.value(114200), @bridge.value(135037)]),
            @bridge.list([@bridge.value(114000), @bridge.value(140434)]),
            @bridge.list([@bridge.value(113857), @bridge.value(143000)]),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.get(@bridge.get(v_graph, "line17"), "lod"),
          @bridge.object([
            ("pathMinZoomMillis", @bridge.value(0)),
            ("stationMinZoomMillis", @bridge.value(160)),
            ("exitMinZoomMillis", @bridge.value(720)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(@bridge.get(v_graph, "line17"), "stations"),
            "length",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.call(
            @bridge.get(@bridge.get(v_graph, "line17"), "stations"),
            "map",
            [
              @bridge.value((v_station : @bridge.V) => {
                @bridge.get(v_station, "name")
              }),
            ],
          ),
          @bridge.list([
            @bridge.value("未来科学城北站"),
            @bridge.value("未来科学城站"),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.call(
            @bridge.get(@bridge.get(v_graph, "line17"), "stations"),
            "map",
            [
              @bridge.value((v_station : @bridge.V) => {
                @bridge.list([
                  @bridge.get(v_station, "xMillis"),
                  @bridge.get(v_station, "yMillis"),
                ])
              }),
            ],
          ),
          @bridge.list([
            @bridge.list([@bridge.value(125000), @bridge.value(52000)]),
            @bridge.list([@bridge.value(116000), @bridge.value(87000)]),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
          @bridge.call(
            @bridge.get(@bridge.get(v_graph, "line17"), "stations"),
            "map",
            [
              @bridge.value((v_station : @bridge.V) => {
                @bridge.call(@bridge.get(v_station, "exits"), "map", [
                  @bridge.value((v_exit : @bridge.V) => {
                    @bridge.list([
                      @bridge.get(v_exit, "label"),
                      @bridge.get(v_exit, "destination"),
                      @bridge.get(v_exit, "xMillis"),
                      @bridge.get(v_exit, "yMillis"),
                    ])
                  }),
                ])
              }),
            ],
          ),
          @bridge.list([
            @bridge.list([
              @bridge.list([
                @bridge.value("B"),
                @bridge.value("英才北一街"),
                @bridge.value(125000),
                @bridge.value(51000),
              ]),
              @bridge.list([
                @bridge.value("C"),
                @bridge.value("英才北一街"),
                @bridge.value(125000),
                @bridge.value(53000),
              ]),
              @bridge.list([
                @bridge.value("D"),
                @bridge.value("英才北一街"),
                @bridge.value(124000),
                @bridge.value(49000),
              ]),
            ]),
            @bridge.list([
              @bridge.list([
                @bridge.value("A"),
                @bridge.value("能源谷核心区"),
                @bridge.value(116000),
                @bridge.value(87000),
              ]),
              @bridge.list([
                @bridge.value("B"),
                @bridge.value("能源谷核心区"),
                @bridge.value(116000),
                @bridge.value(86000),
              ]),
              @bridge.list([
                @bridge.value("C"),
                @bridge.value("能源谷核心区"),
                @bridge.value(115000),
                @bridge.value(87000),
              ]),
              @bridge.list([
                @bridge.value("D"),
                @bridge.value("能源谷核心区"),
                @bridge.value(120000),
                @bridge.value(80000),
              ]),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_graph, "line17"), "stations"),
                  @bridge.text(@bridge.value(0)),
                ),
                "yMillis",
              ),
              @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_graph, "line17"), "stations"),
                  @bridge.text(@bridge.value(1)),
                ),
                "yMillis",
              ),
              "<",
            ),
          ),
        ])
        |> ignore
        let mut v_exit_count : @bridge.V = @bridge.value(0)
        for
          item_10128 in @bridge.entries(
            @bridge.get(@bridge.get(v_graph, "line17"), "path"),
          ) {
          let v_point : @bridge.V = item_10128
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_point, "length"),
            @bridge.value(2),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(v_point, "every", [
              @bridge.get(@bridge.global("Number"), "isSafeInteger"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.and_then(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                  @bridge.value(0),
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(@bridge.get(v_graph, "tileGrid"), "width"),
                      ) *
                      @bridge.number(@bridge.value(1000)),
                    ),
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
                  @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                  @bridge.value(0),
                  ">=",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(@bridge.get(v_graph, "tileGrid"), "height"),
                      ) *
                      @bridge.number(@bridge.value(1000)),
                    ),
                    "<",
                  ),
                )
              },
            ),
          ])
          |> ignore
        }
        for
          item_10401 in @bridge.entries(
            @bridge.get(@bridge.get(v_graph, "line17"), "stations"),
          ) {
          let v_station : @bridge.V = item_10401
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_station, "xMillis"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_station, "yMillis"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "ok", [
            @bridge.call(
              @bridge.get(@bridge.get(v_graph, "line17"), "path"),
              "some",
              [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_10608 : @bridge.V = arg_0
                  let v_x : @bridge.V = @bridge.get(group_10608, "0")
                  let v_y : @bridge.V = @bridge.get(group_10608, "1")
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(v_x, @bridge.get(v_station, "xMillis")),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(v_y, @bridge.get(v_station, "yMillis")),
                      )
                    },
                  )
                }),
              ],
            ),
          ])
          |> ignore
          let v_points : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
          for item_10715 in @bridge.entries(@bridge.get(v_station, "exits")) {
            let v_exit : @bridge.V = item_10715
            ({
              v_exit_count = @bridge.add(v_exit_count, @bridge.value(1))
              v_exit_count
            })
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_exit, "label"), "length"),
                  @bridge.value(0),
                  ">",
                ),
              ),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_exit, "destination"), "length"),
                  @bridge.value(0),
                  ">",
                ),
              ),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                @bridge.get(v_exit, "xMillis"),
              ]),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                @bridge.get(v_exit, "yMillis"),
              ]),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "equal", [
              @bridge.get(v_exit, "minZoomMillis"),
              @bridge.value(720),
            ])
            |> ignore
            let v_x : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "floor",
              [
                @bridge.value(
                  @bridge.number(@bridge.get(v_exit, "xMillis")) /
                  @bridge.number(@bridge.value(1000)),
                ),
              ],
            )
            let v_y : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "floor",
              [
                @bridge.value(
                  @bridge.number(@bridge.get(v_exit, "yMillis")) /
                  @bridge.number(@bridge.value(1000)),
                ),
              ],
            )
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.call(v_semantic_road_codes, "has", [
                @bridge.get(
                  @bridge.get(@bridge.get(v_graph, "rows"), @bridge.text(v_y)),
                  @bridge.text(v_x),
                ),
              ]),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
              @bridge.get(
                @bridge.get(
                  @bridge.get(v_graph, "presentationRows"),
                  @bridge.text(v_y),
                ),
                @bridge.text(v_x),
              ),
              @bridge.value("."),
            ])
            |> ignore
            @bridge.call(v_points, "add", [
              @bridge.value(
                "" +
                @bridge.text(@bridge.get(v_exit, "xMillis")) +
                ":" +
                @bridge.text(@bridge.get(v_exit, "yMillis")) +
                "",
              ),
            ])
            |> ignore
          }
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.get(v_points, "size"),
            @bridge.get(@bridge.get(v_station, "exits"), "length"),
          ])
          |> ignore
        }
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.call(v_semantic_road_codes, "has", [
            @bridge.get(
              @bridge.get(
                @bridge.get(v_graph, "rows"),
                @bridge.text(@bridge.value(52)),
              ),
              @bridge.text(@bridge.value(125)),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_graph, "presentationRows"),
              @bridge.text(@bridge.value(52)),
            ),
            @bridge.text(@bridge.value(125)),
          ),
          @bridge.value("P"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_graph, "rows"),
              @bridge.text(@bridge.value(87)),
            ),
            @bridge.text(@bridge.value(116)),
          ),
          @bridge.value("M"),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(
              @bridge.get(v_graph, "presentationRows"),
              @bridge.text(@bridge.value(87)),
            ),
            @bridge.text(@bridge.value(116)),
          ),
          @bridge.value("S"),
        ])
        |> ignore
        let v_south_station_path_index : @bridge.V = @bridge.call(
          @bridge.get(@bridge.get(v_graph, "line17"), "path"),
          "findIndex",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_11597 : @bridge.V = arg_0
              let v_x : @bridge.V = @bridge.get(group_11597, "0")
              let v_y : @bridge.V = @bridge.get(group_11597, "1")
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_x, @bridge.value(116000))),
                () => @bridge.value(@bridge.equal(v_y, @bridge.value(87000))),
              )
            }),
          ],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "ok", [
          @bridge.value(
            @bridge.compare(v_south_station_path_index, @bridge.value(0), ">="),
          ),
        ])
        |> ignore
        let v_post_station_tail : @bridge.V = @bridge.call(
          @bridge.get(@bridge.get(v_graph, "line17"), "path"),
          "slice",
          [v_south_station_path_index],
        )
        {
          let mut v_index : @bridge.V = @bridge.value(1)
          let mut first_11756 = true
          while true {
            if first_11756 {
              first_11756 = false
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
                    @bridge.get(v_post_station_tail, "length"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(v_post_station_tail, @bridge.text(v_index)),
                    @bridge.text(@bridge.value(0)),
                  ),
                  @bridge.get(
                    @bridge.get(
                      v_post_station_tail,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_index) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                  "<",
                ),
              ),
            ])
            |> ignore
            @bridge.call(@bridge.get(bindings, "assert"), "ok", [
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(v_post_station_tail, @bridge.text(v_index)),
                    @bridge.text(@bridge.value(1)),
                  ),
                  @bridge.get(
                    @bridge.get(
                      v_post_station_tail,
                      @bridge.text(
                        @bridge.value(
                          @bridge.number(v_index) -
                          @bridge.number(@bridge.value(1)),
                        ),
                      ),
                    ),
                    @bridge.text(@bridge.value(1)),
                  ),
                  ">",
                ),
              ),
            ])
            |> ignore
          }
        }
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          v_exit_count,
          @bridge.value(7),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "line17PathPoints",
          ),
          @bridge.value(15),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "line17Stations",
          ),
          @bridge.value(2),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.get(
            @bridge.get(v_graph, "presentationMetrics"),
            "line17Exits",
          ),
          @bridge.value(7),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.object([])
  })
}
