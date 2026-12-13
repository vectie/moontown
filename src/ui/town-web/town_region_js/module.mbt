///|
/// src/ui/landmark-studio/web/town-region.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_iso : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_colours : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_widths : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_order : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_motor_roads : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_grid : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_loading : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_catalog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_catalog_request : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_to_town : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_retry_after : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_buildings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sites : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_get : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_register_town : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_directory : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_locate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bucket : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request_ground : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_warm_ground : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ground : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_buildings : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_hit : Ref[@bridge.V] = Ref(@bridge.missing)
  v_get.val = @bridge.value((v_name : @bridge.V) => {
    @bridge.promise(() => {
      let v_r : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            v_name,
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
        ]),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(@bridge.get(v_r, "ok")))) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.add(
              @bridge.add(v_name, @bridge.value(" ")),
              @bridge.get(v_r, "status"),
            ),
          ]),
        )
      }
      return if @bridge.truth(
          @bridge.checked_call(v_name, "endsWith", [@bridge.value(".bin")]),
        ) {
        @bridge.checked_call(
          @bridge.checked_construct(@bridge.global("Response"), [
            @bridge.checked_call(@bridge.get(v_r, "body"), "pipeThrough", [
              @bridge.checked_construct(@bridge.global("DecompressionStream"), [
                @bridge.value("gzip"),
              ]),
            ]),
          ]),
          "json",
          [],
        )
      } else {
        @bridge.checked_call(v_r, "json", [])
      }
    })
  })
  v_register_town.val = @bridge.value((v_vision : @bridge.V) => {
    let group_1677 : @bridge.V = @bridge.invoke(@bridge.get(bindings, "geo"), [
      @bridge.list([@bridge.value(116.47495692), @bridge.value(40.12507434)]),
    ])
    let v_east : @bridge.V = @bridge.get(group_1677, "0")
    let v_south : @bridge.V = @bridge.get(group_1677, "1")
    ({
      v_to_town.val = @bridge.value((arg_0 : @bridge.V) => {
        let group_1738 : @bridge.V = arg_0
        let v_e : @bridge.V = @bridge.get(group_1738, "0")
        let v_s : @bridge.V = @bridge.get(group_1738, "1")
        @bridge.invoke(v_iso.val, [
          @bridge.list([
            @bridge.add(
              @bridge.add(
                @bridge.get(v_vision, "x"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(@bridge.number(v_e) - @bridge.number(v_east)),
                  ) *
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(v_vision, "east"),
                      @bridge.text(@bridge.value(0)),
                    ),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(@bridge.number(v_s) - @bridge.number(v_south)),
                ) *
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_vision, "south"),
                    @bridge.text(@bridge.value(0)),
                  ),
                ),
              ),
            ),
            @bridge.add(
              @bridge.add(
                @bridge.get(v_vision, "y"),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(@bridge.number(v_e) - @bridge.number(v_east)),
                  ) *
                  @bridge.number(
                    @bridge.get(
                      @bridge.get(v_vision, "east"),
                      @bridge.text(@bridge.value(1)),
                    ),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(@bridge.number(v_s) - @bridge.number(v_south)),
                ) *
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_vision, "south"),
                    @bridge.text(@bridge.value(1)),
                  ),
                ),
              ),
            ),
          ]),
        ])
      })
      v_to_town.val
    })
    |> ignore
    @bridge.missing
  })
  v_directory.val = @bridge.value(() => {
    return {
      v_catalog_request.val = @bridge.or_else(v_catalog_request.val, () => {
        @bridge.call(
          @bridge.call(
            @bridge.call(@bridge.global("Promise"), "all", [
              @bridge.list([
                @bridge.invoke(v_get.val, [
                  @bridge.value("district-studies.json"),
                ]),
                @bridge.invoke(v_get.val, [@bridge.value("region-anchors.json")]),
              ]),
            ]),
            "then",
            [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_2079 : @bridge.V = arg_0
                let v_db : @bridge.V = @bridge.get(group_2079, "0")
                let v_anchors : @bridge.V = @bridge.get(group_2079, "1")
                ({
                  v_catalog.val = @bridge.get(
                    @bridge.get(v_db, "catalog"),
                    "projects",
                  )
                  v_catalog.val
                })
                |> ignore
                for item_2141 in @bridge.entries(@bridge.get(v_db, "blocks")) {
                  let v_block : @bridge.V = item_2141
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_block, "key"),
                          @bridge.value("vision"),
                        ),
                      ),
                    ) {
                    continue
                  }
                  let v_to : @bridge.V = @bridge.invoke(
                    @bridge.get(bindings, "register"),
                    [v_block, v_anchors],
                  )
                  for
                    item_2271 in @bridge.entries(@bridge.get(v_block, "units")) {
                    let group_2282 : @bridge.V = item_2271
                    let v_kind : @bridge.V = @bridge.get(group_2282, "0")
                    let v_height : @bridge.V = @bridge.get(group_2282, "1")
                    let v_encoded : @bridge.V = @bridge.get(group_2282, "2")
                    let v_id : @bridge.V = @bridge.get(group_2282, "3")
                    let v_b : Ref[@bridge.V] = Ref(@bridge.missing)
                    if @bridge.truth(
                        @bridge.invoke(@bridge.get(bindings, "hasUnit"), [v_id]),
                      ) {
                      continue
                    }
                    let v_metric : @bridge.V = @bridge.call(
                      @bridge.invoke(@bridge.get(bindings, "decodeStudyRing"), [
                        v_encoded,
                      ]),
                      "map",
                      [v_to],
                    )
                    let v_ring : @bridge.V = @bridge.call(v_metric, "map", [
                      v_to_town.val,
                    ])
                    if @bridge.truth(
                        @bridge.and_then(
                          @bridge.invoke(@bridge.get(bindings, "hasProject"), [
                            @bridge.get(v_block, "key"),
                          ]),
                          () => {
                            @bridge.call(v_ring, "some", [
                              @bridge.value((arg_0 : @bridge.V) => {
                                let group_2536 : @bridge.V = arg_0
                                let v_a : @bridge.V = @bridge.get(
                                  group_2536, "0",
                                )
                                let v_b : @bridge.V = @bridge.get(
                                  group_2536, "1",
                                )
                                let v_x : @bridge.V = @bridge.value(
                                  @bridge.number(
                                    @bridge.add(
                                      @bridge.value(
                                        @bridge.number(v_a) /
                                        @bridge.number(@bridge.value(32)),
                                      ),
                                      @bridge.value(
                                        @bridge.number(v_b) /
                                        @bridge.number(@bridge.value(16)),
                                      ),
                                    ),
                                  ) /
                                  @bridge.number(@bridge.value(2)),
                                )
                                let v_y : @bridge.V = @bridge.value(
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(
                                        @bridge.value(
                                          @bridge.number(v_b) /
                                          @bridge.number(@bridge.value(16)),
                                        ),
                                      ) -
                                      @bridge.number(
                                        @bridge.value(
                                          @bridge.number(v_a) /
                                          @bridge.number(@bridge.value(32)),
                                        ),
                                      ),
                                    ),
                                  ) /
                                  @bridge.number(@bridge.value(2)),
                                )
                                return @bridge.and_then(
                                  @bridge.and_then(
                                    @bridge.and_then(
                                      @bridge.value(
                                        @bridge.compare(
                                          v_x,
                                          @bridge.value(0),
                                          ">=",
                                        ),
                                      ),
                                      () => {
                                        @bridge.value(
                                          @bridge.compare(
                                            v_x,
                                            @bridge.value(256),
                                            "<=",
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      @bridge.value(
                                        @bridge.compare(
                                          v_y,
                                          @bridge.value(0),
                                          ">=",
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    @bridge.value(
                                      @bridge.compare(
                                        v_y,
                                        @bridge.value(144),
                                        "<=",
                                      ),
                                    )
                                  },
                                )
                              }),
                            ])
                          },
                        ),
                      ) {
                      continue
                    }
                    let v_court : @bridge.V = if @bridge.truth(
                        @bridge.get(
                          @bridge.get(v_block, "courts"),
                          @bridge.text(v_id),
                        ),
                      ) {
                      @bridge.call(
                        @bridge.call(
                          @bridge.invoke(
                            @bridge.get(bindings, "decodeStudyRing"),
                            [
                              @bridge.get(
                                @bridge.get(v_block, "courts"),
                                @bridge.text(v_id),
                              ),
                            ],
                          ),
                          "map",
                          [v_to],
                        ),
                        "map",
                        [v_to_town.val],
                      )
                    } else {
                      @bridge.list([])
                    }
                    v_b.val = @bridge.invoke(@bridge.get(bindings, "bounds"), [
                      v_ring,
                    ])
                    let v_item : @bridge.V = @bridge.object([
                      ("id", v_id),
                      ("key", @bridge.get(v_block, "key")),
                      ("kind", v_kind),
                      ("h", v_height),
                      ("ring", v_ring),
                      ("court", v_court),
                      ("b", v_b.val),
                      ("textures", @bridge.list([])),
                      ("metric", v_metric),
                    ])
                    @bridge.call(v_buildings.val, "push", [v_item]) |> ignore
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_sites.val, "has", [
                              @bridge.get(v_block, "key"),
                            ]),
                          ),
                        ),
                      ) {
                      @bridge.call(v_sites.val, "set", [
                        @bridge.get(v_block, "key"),
                        @bridge.list([]),
                      ])
                      |> ignore
                    }
                    @bridge.call(
                      @bridge.call(v_sites.val, "get", [
                        @bridge.get(v_block, "key"),
                      ]),
                      "push",
                      [v_item],
                    )
                    |> ignore
                  }
                }
                @bridge.call(v_buildings.val, "sort", [
                  @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
                    @bridge.value(
                      @bridge.number(@bridge.get(@bridge.get(v_a, "b"), "y")) -
                      @bridge.number(@bridge.get(@bridge.get(v_b, "b"), "y")),
                    )
                  }),
                ])
                |> ignore
                return v_catalog.val
              }),
            ],
          ),
          "catch",
          [
            @bridge.value((v_e : @bridge.V) => {
              ({
                v_catalog_request.val = @bridge.null_value
                v_catalog_request.val
              })
              |> ignore
              return @bridge.throw_error(v_e)
            }),
          ],
        )
      })
      v_catalog_request.val
    }
  })
  v_locate.val = @bridge.value((
    v_key : @bridge.V,
    v_canvas : @bridge.V,
    v_camera : @bridge.V,
  ) => {
    let v_left : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_right : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_top : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_project : @bridge.V = @bridge.method_if(v_catalog.val, "find", [
      @bridge.value((v_p : @bridge.V) => {
        @bridge.value(@bridge.equal(@bridge.get(v_p, "id"), v_key))
      }),
    ])
    let v_members : @bridge.V = @bridge.call(v_sites.val, "get", [
      @bridge.alternative(@bridge.get(v_project, "host"), () => v_key),
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_members, "length"))),
      ) {
      return @bridge.value(false)
    }
    let group_3639 : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "bounds"),
      [
        @bridge.call(v_members, "flatMap", [
          @bridge.value((v_v : @bridge.V) => {
            @bridge.list([
              @bridge.list([
                @bridge.get(@bridge.get(v_v, "b"), "left"),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.get(v_v, "b"), "top")) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_v, "h")) *
                      @bridge.number(@bridge.value(0.68)),
                    ),
                  ),
                ),
              ]),
              @bridge.list([
                @bridge.get(@bridge.get(v_v, "b"), "right"),
                @bridge.get(@bridge.get(v_v, "b"), "bottom"),
              ]),
            ])
          }),
        ]),
      ],
    )
    v_left.val = @bridge.get(group_3639, "left")
    v_right.val = @bridge.get(group_3639, "right")
    v_top.val = @bridge.get(group_3639, "top")
    v_bottom.val = @bridge.get(group_3639, "bottom")
    let v_x : @bridge.V = @bridge.get(group_3639, "x")
    let v_y : @bridge.V = @bridge.get(group_3639, "y")
    @bridge.remove(v_camera, "streetTransition") |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      v_camera,
      @bridge.object([
        ("x", v_x),
        ("y", v_y),
        (
          "z",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.035),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(2),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_canvas, "clientWidth")) -
                    @bridge.number(@bridge.value(40)),
                  ),
                ) /
                @bridge.number(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_right.val) - @bridge.number(v_left.val),
                    ),
                    @bridge.value(70),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_canvas, "clientHeight")) -
                    @bridge.number(@bridge.value(110)),
                  ),
                ) /
                @bridge.number(
                  @bridge.add(
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(v_bottom.val) - @bridge.number(v_top.val),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_right.val) -
                            @bridge.number(v_left.val),
                          ),
                        ) *
                        @bridge.number(@bridge.value(0.4)),
                      ),
                    ),
                    @bridge.value(70),
                  ),
                ),
              ),
            ]),
          ]),
        ),
        ("streetFollow", @bridge.value(false)),
      ]),
    ])
    |> ignore
    return @bridge.value(true)
  })
  v_prepare.val = @bridge.value((v_rows : @bridge.V) => {
    @bridge.promise(() => {
      let v_index : @bridge.V = @bridge.checked_construct(
        @bridge.global("Map"),
        [],
      )
      let v_features : @bridge.V = @bridge.list([])
      let mut v_slice : @bridge.V = @bridge.checked_call(
        @bridge.global("performance"),
        "now",
        [],
      )
      for item_4264 in @bridge.entries(v_rows) {
        let v_row : @bridge.V = item_4264
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.value(
                  @bridge.number(
                    @bridge.checked_call(@bridge.global("performance"), "now", []),
                  ) -
                  @bridge.number(v_slice),
                ),
                @bridge.value(5),
                ">",
              ),
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_construct(@bridge.global("Promise"), [
              @bridge.value((v_resolve : @bridge.V) => {
                @bridge.invoke(@bridge.global("setTimeout"), [
                  v_resolve,
                  @bridge.value(0),
                ])
              }),
            ]),
          )
          |> ignore
          ({
            v_slice = @bridge.checked_call(
              @bridge.global("performance"),
              "now",
              [],
            )
            v_slice
          })
          |> ignore
        }
        let v_rank : @bridge.V = @bridge.checked_call(v_order.val, "indexOf", [
          @bridge.get(v_row, "k"),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(@bridge.compare(v_rank, @bridge.value(0), "<")),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(@bridge.get(v_row, "p"), "length")),
                )
              },
            ),
          ) {
          continue
        }
        let v_points : @bridge.V = @bridge.checked_call(
          @bridge.get(v_row, "p"),
          "map",
          [v_to_town.val],
        )
        let v_b : @bridge.V = @bridge.checked_invoke(
          @bridge.get(bindings, "bounds"),
          [v_points],
        )
        let v_path : @bridge.V = @bridge.checked_construct(
          @bridge.global("Path2D"),
          [],
        )
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_4593 = true
          while true {
            if first_4593 {
              first_4593 = false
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
                  @bridge.compare(v_i, @bridge.get(v_points, "length"), "<"),
                ),
              ) {
              break
            }
            (if @bridge.truth(v_i) {
              @bridge.checked_call(
                v_path,
                "lineTo",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(v_points, @bridge.text(v_i)),
                  ]),
                ]),
              )
            } else {
              @bridge.checked_call(
                v_path,
                "moveTo",
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.get(v_points, @bridge.text(v_i)),
                  ]),
                ]),
              )
            })
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.call(@bridge.global("Reflect"), "has", [
              v_colours.val,
              @bridge.get(v_row, "k"),
            ]),
          ) {
          @bridge.checked_call(v_path, "closePath", []) |> ignore
        }
        let v_id : @bridge.V = @bridge.get(v_features, "length")
        let v_motor : @bridge.V = @bridge.checked_call(
          @bridge.list([
            @bridge.value("street"),
            @bridge.value("artery"),
            @bridge.value("street-bridge"),
            @bridge.value("artery-bridge"),
          ]),
          "includes",
          [@bridge.get(v_row, "k")],
        )
        @bridge.checked_call(v_features, "push", [
          @bridge.object([
            ("k", @bridge.get(v_row, "k")),
            ("rank", v_rank),
            ("b", v_b),
            ("path", v_path),
            (
              "points",
              if @bridge.truth(v_motor) {
                v_points
              } else {
                @bridge.null_value
              },
            ),
            ("id", v_id),
            (
              "dir",
              @bridge.alternative(@bridge.get(v_row, "dir"), () => {
                @bridge.value(0)
              }),
            ),
          ]),
        ])
        |> ignore
        let mut v_x : @bridge.V = @bridge.checked_call(
          @bridge.global("Math"),
          "floor",
          [
            @bridge.value(
              @bridge.number(@bridge.get(v_b, "left")) /
              @bridge.number(v_bucket.val),
            ),
          ],
        )
        let mut first_5043 = true
        while true {
          if first_5043 {
            first_5043 = false
          } else {
            ({
              let prior = v_x
              ({
                v_x = @bridge.add(v_x, @bridge.value(1))
                v_x
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_x,
                  @bridge.checked_call(@bridge.global("Math"), "floor", [
                    @bridge.value(
                      @bridge.number(@bridge.get(v_b, "right")) /
                      @bridge.number(v_bucket.val),
                    ),
                  ]),
                  "<=",
                ),
              ),
            ) {
            break
          }
          let mut v_y : @bridge.V = @bridge.checked_call(
            @bridge.global("Math"),
            "floor",
            [
              @bridge.value(
                @bridge.number(@bridge.get(v_b, "top")) /
                @bridge.number(v_bucket.val),
              ),
            ],
          )
          let mut first_5155 = true
          while true {
            if first_5155 {
              first_5155 = false
            } else {
              ({
                let prior = v_y
                ({
                  v_y = @bridge.add(v_y, @bridge.value(1))
                  v_y
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_y,
                    @bridge.checked_call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_b, "bottom")) /
                        @bridge.number(v_bucket.val),
                      ),
                    ]),
                    "<=",
                  ),
                ),
              ) {
              break
            }
            let v_k : @bridge.V = @bridge.add(
              @bridge.add(v_x, @bridge.value(",")),
              v_y,
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(@bridge.checked_call(v_index, "has", [v_k])),
                ),
              ) {
              @bridge.checked_call(v_index, "set", [v_k, @bridge.list([])])
              |> ignore
            }
            @bridge.checked_call(
              @bridge.checked_call(v_index, "get", [v_k]),
              "push",
              [v_id],
            )
            |> ignore
          }
        }
      }
      ({
        v_grid.val = v_index
        v_grid.val
      })
      |> ignore
      ({
        v_geometry.val = v_features
        v_geometry.val
      })
      |> ignore
      @bridge.missing
    })
  })
  v_request_ground.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(v_loading.val, () => {
            @bridge.value(!@bridge.truth(v_to_town.val))
          }),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("performance"), "now", []),
                v_retry_after.val,
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    ({
      v_loading.val = @bridge.call(
        @bridge.call(
          @bridge.call(@bridge.global("Promise"), "all", [
            @bridge.list([
              @bridge.call(
                @bridge.invoke(v_get.val, [@bridge.value("region-context.bin")]),
                "then",
                [v_prepare.val],
              ),
              @bridge.invoke(v_directory.val, []),
            ]),
          ]),
          "then",
          [
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(
                  @bridge.get(@bridge.global("document"), "documentElement"),
                  "dataset",
                ),
                "regionGround",
                @bridge.value("ready"),
              )
              |> ignore
              @bridge.method_if(
                @bridge.global("globalThis"),
                "__moontownGoldenValleyRender",
                [@bridge.value("region-ground")],
              )
              |> ignore
              @bridge.missing
            }),
          ],
        ),
        "catch",
        [
          @bridge.value(() => {
            ({
              v_loading.val = @bridge.null_value
              v_loading.val
            })
            |> ignore
            ({
              v_retry_after.val = @bridge.add(
                @bridge.call(@bridge.global("performance"), "now", []),
                @bridge.value(10000),
              )
              v_retry_after.val
            })
            |> ignore
            @bridge.put(
              @bridge.get(
                @bridge.get(@bridge.global("document"), "documentElement"),
                "dataset",
              ),
              "regionGround",
              @bridge.value("unavailable"),
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      v_loading.val
    })
    |> ignore
    @bridge.missing
  })
  v_warm_ground.val = @bridge.value((
    v_cx : @bridge.V,
    v_cy : @bridge.V,
    v_z : @bridge.V,
    v_w : @bridge.V,
    v_h : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(v_loading.val, () => {
          @bridge.value(!@bridge.truth(v_z))
        }),
      ) {
      return @bridge.missing
    }
    for
      item_5984 in @bridge.entries(
        @bridge.list([
          @bridge.value(
            @bridge.number(@bridge.value(-@bridge.number(v_w))) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
        ]),
      ) {
      let v_dx : @bridge.V = item_5984
      for
        item_6011 in @bridge.entries(
          @bridge.list([
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_h))) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(
              @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
            ),
          ]),
        ) {
        let v_dy : @bridge.V = item_6011
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              v_cx,
              @bridge.value(@bridge.number(v_dx) / @bridge.number(v_z)),
            ),
          ) /
          @bridge.number(@bridge.value(32)),
        )
        let v_y : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.add(
              v_cy,
              @bridge.value(@bridge.number(v_dy) / @bridge.number(v_z)),
            ),
          ) /
          @bridge.number(@bridge.value(16)),
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(@bridge.add(v_x, v_y)) /
                        @bridge.number(@bridge.value(2)),
                      ),
                      @bridge.value(0),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.value(
                          @bridge.number(@bridge.add(v_x, v_y)) /
                          @bridge.number(@bridge.value(2)),
                        ),
                        @bridge.value(256),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_y) - @bridge.number(v_x),
                          ),
                        ) /
                        @bridge.number(@bridge.value(2)),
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
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(@bridge.number(v_y) - @bridge.number(v_x)),
                      ) /
                      @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(144),
                    ">",
                  ),
                )
              },
            ),
          ) {
          @bridge.invoke(v_request_ground.val, []) |> ignore
          return @bridge.missing
        }
      }
    }
    @bridge.missing
  })
  v_ground.val = @bridge.value((v_c : @bridge.V, v_f : @bridge.V) => {
    let group_6222 : @bridge.V = v_f
    let v_cx : @bridge.V = @bridge.get(group_6222, "cx")
    let v_cy : @bridge.V = @bridge.get(group_6222, "cy")
    let v_z : @bridge.V = @bridge.get(group_6222, "z")
    let v_w : @bridge.V = @bridge.get(group_6222, "w")
    let v_h : @bridge.V = @bridge.get(group_6222, "h")
    let v_ground_at : @bridge.V = @bridge.value((
      v_x : @bridge.V,
      v_y : @bridge.V,
    ) => {
      @bridge.list([
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(v_x) / @bridge.number(@bridge.value(32)),
              ),
              @bridge.value(
                @bridge.number(v_y) / @bridge.number(@bridge.value(16)),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_y) / @bridge.number(@bridge.value(16)),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_x) / @bridge.number(@bridge.value(32)),
                ),
              ),
            ),
          ) /
          @bridge.number(@bridge.value(2)),
        ),
      ])
    })
    let v_left : @bridge.V = @bridge.value(
      @bridge.number(v_cx) -
      @bridge.number(
        @bridge.value(
          @bridge.number(v_w) /
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
            ),
          ),
        ),
      ),
    )
    let v_top : @bridge.V = @bridge.value(
      @bridge.number(v_cy) -
      @bridge.number(
        @bridge.value(
          @bridge.number(v_h) /
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
            ),
          ),
        ),
      ),
    )
    let v_right : @bridge.V = @bridge.add(
      v_cx,
      @bridge.value(
        @bridge.number(v_w) /
        @bridge.number(
          @bridge.value(@bridge.number(@bridge.value(2)) * @bridge.number(v_z)),
        ),
      ),
    )
    let v_bottom : @bridge.V = @bridge.add(
      v_cy,
      @bridge.value(
        @bridge.number(v_h) /
        @bridge.number(
          @bridge.value(@bridge.number(@bridge.value(2)) * @bridge.number(v_z)),
        ),
      ),
    )
    let v_corners : @bridge.V = @bridge.list([
      @bridge.list([v_left, v_top]),
      @bridge.list([v_right, v_top]),
      @bridge.list([v_left, v_bottom]),
      @bridge.list([v_right, v_bottom]),
    ])
    ({
      v_motor_roads.val = @bridge.list([])
      v_motor_roads.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.call(v_corners, "every", [
          @bridge.value((v_p : @bridge.V) => {
            let group_6607 : @bridge.V = @bridge.invoke(
              v_ground_at,
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_p]),
              ]),
            )
            let v_x : @bridge.V = @bridge.get(group_6607, "0")
            let v_y : @bridge.V = @bridge.get(group_6607, "1")
            return @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_x, @bridge.value(0), ">=")),
                  () => {
                    @bridge.value(@bridge.compare(v_y, @bridge.value(0), ">="))
                  },
                ),
                () => {
                  @bridge.value(@bridge.compare(v_x, @bridge.value(256), "<="))
                },
              ),
              () => {
                @bridge.value(@bridge.compare(v_y, @bridge.value(144), "<="))
              },
            )
          }),
        ]),
      ) {
      return @bridge.missing
    }
    @bridge.invoke(v_request_ground.val, []) |> ignore
    @bridge.call(v_c, "save", []) |> ignore
    @bridge.call(v_c, "translate", [
      @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
        ) -
        @bridge.number(
          @bridge.value(@bridge.number(v_cx) * @bridge.number(v_z)),
        ),
      ),
      @bridge.value(
        @bridge.number(
          @bridge.value(@bridge.number(v_h) / @bridge.number(@bridge.value(2))),
        ) -
        @bridge.number(
          @bridge.value(@bridge.number(v_cy) * @bridge.number(v_z)),
        ),
      ),
    ])
    |> ignore
    @bridge.call(v_c, "scale", [v_z, v_z]) |> ignore
    @bridge.call(v_c, "beginPath", []) |> ignore
    @bridge.call(v_c, "rect", [
      @bridge.value(@bridge.number(v_left) - @bridge.number(@bridge.value(1))),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(1))),
      @bridge.add(
        @bridge.value(@bridge.number(v_right) - @bridge.number(v_left)),
        @bridge.value(2),
      ),
      @bridge.add(
        @bridge.value(@bridge.number(v_bottom) - @bridge.number(v_top)),
        @bridge.value(2),
      ),
    ])
    |> ignore
    for
      item_6880 in @bridge.entries(
        @bridge.call(
          @bridge.list([
            @bridge.list([@bridge.value(0), @bridge.value(0)]),
            @bridge.list([@bridge.value(256), @bridge.value(0)]),
            @bridge.list([@bridge.value(256), @bridge.value(144)]),
            @bridge.list([@bridge.value(0), @bridge.value(144)]),
          ]),
          "entries",
          [],
        ),
      ) {
      let group_6891 : @bridge.V = item_6880
      let v_i : @bridge.V = @bridge.get(group_6891, "0")
      let v_p : @bridge.V = @bridge.get(group_6891, "1")
      let v_q : @bridge.V = @bridge.invoke(v_iso.val, [v_p])
      (if @bridge.truth(v_i) {
        @bridge.call(
          v_c,
          "lineTo",
          @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_q])]),
        )
      } else {
        @bridge.call(
          v_c,
          "moveTo",
          @bridge.spread([@bridge.call(@bridge.global("Array"), "from", [v_q])]),
        )
      })
      |> ignore
    }
    @bridge.call(v_c, "closePath", []) |> ignore
    @bridge.call(v_c, "clip", [@bridge.value("evenodd")]) |> ignore
    @bridge.put(v_c, "fillStyle", @bridge.value("#aed180")) |> ignore
    @bridge.call(v_c, "fillRect", [
      @bridge.value(@bridge.number(v_left) - @bridge.number(@bridge.value(1))),
      @bridge.value(@bridge.number(v_top) - @bridge.number(@bridge.value(1))),
      @bridge.add(
        @bridge.value(@bridge.number(v_right) - @bridge.number(v_left)),
        @bridge.value(2),
      ),
      @bridge.add(
        @bridge.value(@bridge.number(v_bottom) - @bridge.number(v_top)),
        @bridge.value(2),
      ),
    ])
    |> ignore
    if @bridge.truth(v_grid.val) {
      let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
      {
        let mut v_x : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "floor",
          [@bridge.value(@bridge.number(v_left) / @bridge.number(v_bucket.val))],
        )
        let mut first_7215 = true
        while true {
          if first_7215 {
            first_7215 = false
          } else {
            ({
              let prior = v_x
              ({
                v_x = @bridge.add(v_x, @bridge.value(1))
                v_x
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_x,
                  @bridge.call(@bridge.global("Math"), "floor", [
                    @bridge.value(
                      @bridge.number(v_right) / @bridge.number(v_bucket.val),
                    ),
                  ]),
                  "<=",
                ),
              ),
            ) {
            break
          }
          let mut v_y : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "floor",
            [
              @bridge.value(
                @bridge.number(v_top) / @bridge.number(v_bucket.val),
              ),
            ],
          )
          let mut first_7323 = true
          while true {
            if first_7323 {
              first_7323 = false
            } else {
              ({
                let prior = v_y
                ({
                  v_y = @bridge.add(v_y, @bridge.value(1))
                  v_y
                })
                |> ignore
                prior
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_y,
                    @bridge.call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(v_bottom) / @bridge.number(v_bucket.val),
                      ),
                    ]),
                    "<=",
                  ),
                ),
              ) {
              break
            }
            for
              item_7441 in @bridge.entries(
                @bridge.alternative(
                  @bridge.call(v_grid.val, "get", [
                    @bridge.add(@bridge.add(v_x, @bridge.value(",")), v_y),
                  ]),
                  () => @bridge.list([]),
                ),
              ) {
              let v_id : @bridge.V = item_7441
              @bridge.call(v_ids, "add", [v_id]) |> ignore
            }
          }
        }
      }
      let v_visible : @bridge.V = @bridge.call(
        @bridge.call(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_ids]),
              ]),
            ),
            "map",
            [
              @bridge.value((v_i : @bridge.V) => {
                @bridge.get(v_geometry.val, @bridge.text(v_i))
              }),
            ],
          ),
          "filter",
          [
            @bridge.value((v_o : @bridge.V) => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_o, "b"), "right"),
                        v_left,
                        ">=",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(@bridge.get(v_o, "b"), "left"),
                          v_right,
                          "<=",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(@bridge.get(v_o, "b"), "top"),
                        v_bottom,
                        "<=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_o, "b"), "bottom"),
                      v_top,
                      ">=",
                    ),
                  )
                },
              )
            }),
          ],
        ),
        "sort",
        [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            @bridge.value(
              @bridge.number(@bridge.get(v_a, "rank")) -
              @bridge.number(@bridge.get(v_b, "rank")),
            )
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(@bridge.compare(v_z, @bridge.value(0.22), ">")),
        ) {
        ({
          v_motor_roads.val = @bridge.call(v_visible, "filter", [
            @bridge.value((v_v : @bridge.V) => @bridge.get(v_v, "points")),
          ])
          v_motor_roads.val
        })
        |> ignore
      }
      @bridge.put(
        v_c,
        "lineJoin",
        @bridge.put(v_c, "lineCap", @bridge.value("round")),
      )
      |> ignore
      for item_7862 in @bridge.entries(v_visible) {
        let group_7873 : @bridge.V = item_7862
        let v_k : @bridge.V = @bridge.get(group_7873, "k")
        let v_b : @bridge.V = @bridge.get(group_7873, "b")
        let v_path : @bridge.V = @bridge.get(group_7873, "path")
        if @bridge.truth(
            @bridge.call(@bridge.global("Reflect"), "has", [v_colours.val, v_k]),
          ) {
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.get(v_b, "right")) -
                                @bridge.number(@bridge.get(v_b, "left")),
                              ),
                            ) *
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.get(v_b, "bottom")) -
                                @bridge.number(@bridge.get(v_b, "top")),
                              ),
                            ),
                          ),
                        ) *
                        @bridge.number(v_z),
                      ),
                    ) *
                    @bridge.number(v_z),
                  ),
                  @bridge.value(2),
                  "<",
                ),
              ),
            ) {
            continue
          }
          @bridge.put(
            v_c,
            "fillStyle",
            @bridge.get(v_colours.val, @bridge.text(v_k)),
          )
          |> ignore
          @bridge.call(v_c, "fill", [v_path]) |> ignore
        } else {
          let v_kind : @bridge.V = @bridge.call(v_k, "replace", [
            @bridge.value("-bridge"),
            @bridge.value(""),
          ])
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_kind, @bridge.value("lane"))),
                () => {
                  @bridge.value(@bridge.compare(v_z, @bridge.value(0.075), "<"))
                },
              ),
            ) {
            continue
          }
          @bridge.put(
            v_c,
            "strokeStyle",
            if @bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("river"),
                    @bridge.value("stream"),
                    @bridge.value("canal"),
                  ]),
                  "includes",
                  [v_kind],
                ),
              ) {
              @bridge.value("#72c2cc")
            } else {
              @bridge.value("#efdfbb")
            },
          )
          |> ignore
          @bridge.put(
            v_c,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(
                @bridge.number(@bridge.value(0.65)) / @bridge.number(v_z),
              ),
              @bridge.get(v_widths.val, @bridge.text(v_kind)),
            ]),
          )
          |> ignore
          @bridge.call(v_c, "stroke", [v_path]) |> ignore
        }
      }
    }
    @bridge.call(v_c, "restore", []) |> ignore
    @bridge.missing
  })
  v_draw_buildings.val = @bridge.value((v_c : @bridge.V, arg_1 : @bridge.V) => {
    let group_8425 : @bridge.V = arg_1
    let v_cx : @bridge.V = @bridge.get(group_8425, "cx")
    let v_cy : @bridge.V = @bridge.get(group_8425, "cy")
    let v_z : @bridge.V = @bridge.get(group_8425, "z")
    let v_w : @bridge.V = @bridge.get(group_8425, "w")
    let v_h : @bridge.V = @bridge.get(group_8425, "h")
    let v_screen : @bridge.V = @bridge.value((arg_0 : @bridge.V) => {
      let group_8466 : @bridge.V = arg_0
      let v_x : @bridge.V = @bridge.get(group_8466, "0")
      let v_y : @bridge.V = @bridge.get(group_8466, "1")
      @bridge.list([
        @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_x) - @bridge.number(v_cx)),
            ) *
            @bridge.number(v_z),
          ),
          @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
        ),
        @bridge.add(
          @bridge.value(
            @bridge.number(
              @bridge.value(@bridge.number(v_y) - @bridge.number(v_cy)),
            ) *
            @bridge.number(v_z),
          ),
          @bridge.value(@bridge.number(v_h) / @bridge.number(@bridge.value(2))),
        ),
      ])
    })
    for item_8524 in @bridge.entries(v_buildings.val) {
      let v_u : @bridge.V = item_8524
      let group_8563 : @bridge.V = @bridge.get(v_u, "b")
      let v_left : @bridge.V = @bridge.get(group_8563, "left")
      let v_right : @bridge.V = @bridge.get(group_8563, "right")
      let v_top : @bridge.V = @bridge.get(group_8563, "top")
      let v_bottom : @bridge.V = @bridge.get(group_8563, "bottom")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_right) - @bridge.number(v_cx),
                        ),
                      ) *
                      @bridge.number(v_z),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(-@bridge.number(v_w))) /
                          @bridge.number(@bridge.value(2)),
                        ),
                      ) -
                      @bridge.number(@bridge.value(4)),
                    ),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_left) - @bridge.number(v_cx),
                          ),
                        ) *
                        @bridge.number(v_z),
                      ),
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_w) / @bridge.number(@bridge.value(2)),
                        ),
                        @bridge.value(4),
                      ),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_bottom) - @bridge.number(v_cy),
                        ),
                      ) *
                      @bridge.number(v_z),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.value(-@bridge.number(v_h))) /
                          @bridge.number(@bridge.value(2)),
                        ),
                      ) -
                      @bridge.number(@bridge.value(4)),
                    ),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_top) - @bridge.number(v_cy),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.get(v_u, "h")) *
                            @bridge.number(@bridge.value(0.68)),
                          ),
                        ),
                      ),
                    ) *
                    @bridge.number(v_z),
                  ),
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(4),
                  ),
                  ">",
                ),
              )
            },
          ),
        ) {
        continue
      }
      @bridge.put(
        v_u,
        "plan",
        @bridge.or_else(@bridge.get(v_u, "plan"), () => {
          @bridge.invoke(@bridge.get(bindings, "facadePlan"), [
            @bridge.get(v_u, "key"),
            @bridge.get(v_u, "kind"),
            @bridge.get(v_u, "h"),
            @bridge.get(v_u, "metric"),
            @bridge.get(v_u, "id"),
          ])
        }),
      )
      |> ignore
      @bridge.invoke(@bridge.get(bindings, "drawVolume"), [
        v_c,
        v_u,
        @bridge.call(@bridge.get(v_u, "ring"), "map", [v_screen]),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_u, "h")) *
              @bridge.number(@bridge.value(0.68)),
            ),
          ) *
          @bridge.number(v_z),
        ),
        @bridge.object([("w", v_w), ("h", v_h), ("z", v_z)]),
        @bridge.call(@bridge.get(v_u, "court"), "map", [v_screen]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_hit.val = @bridge.value((
    v_sx : @bridge.V,
    v_sy : @bridge.V,
    v_f : @bridge.V,
  ) => {
    let v_x : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_f, "w")) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        ) /
        @bridge.number(@bridge.get(v_f, "z")),
      ),
      @bridge.get(v_f, "cx"),
    )
    let v_y : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_f, "h")) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
        ) /
        @bridge.number(@bridge.get(v_f, "z")),
      ),
      @bridge.get(v_f, "cy"),
    )
    {
      let mut v_i : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_buildings.val, "length")) -
        @bridge.number(@bridge.value(1)),
      )
      let mut first_9105 = true
      while true {
        if first_9105 {
          first_9105 = false
        } else {
          ({
            let prior = v_i
            ({
              v_i = @bridge.value(
                @bridge.number(v_i) - @bridge.number(@bridge.value(1)),
              )
              v_i
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_i, @bridge.value(0), ">=")),
          ) {
          break
        }
        let v_h : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_u : @bridge.V = @bridge.get(v_buildings.val, @bridge.text(v_i))
        v_h.val = @bridge.value(
          @bridge.number(@bridge.get(v_u, "h")) *
          @bridge.number(@bridge.value(0.68)),
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(
                      v_x,
                      @bridge.get(@bridge.get(v_u, "b"), "left"),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        v_x,
                        @bridge.get(@bridge.get(v_u, "b"), "right"),
                        ">",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_y,
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(@bridge.get(v_u, "b"), "top"),
                        ) -
                        @bridge.number(v_h.val),
                      ),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_y,
                    @bridge.get(@bridge.get(v_u, "b"), "bottom"),
                    ">",
                  ),
                )
              },
            ),
          ) {
          continue
        }
        let v_inside : @bridge.V = @bridge.value((v_dy : @bridge.V) => {
          let mut v_yes : @bridge.V = @bridge.value(false)
          {
            let mut v_j : @bridge.V = @bridge.value(0)
            let mut v_k : @bridge.V = @bridge.value(
              @bridge.number(@bridge.get(@bridge.get(v_u, "ring"), "length")) -
              @bridge.number(@bridge.value(1)),
            )
            let mut first_9352 = true
            while true {
              if first_9352 {
                first_9352 = false
              } else {
                ({
                  v_k = {
                    let prior = v_j
                    ({
                      v_j = @bridge.add(v_j, @bridge.value(1))
                      v_j
                    })
                    |> ignore
                    prior
                  }
                  v_k
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(
                    @bridge.compare(
                      v_j,
                      @bridge.get(@bridge.get(v_u, "ring"), "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_a : @bridge.V = @bridge.get(
                @bridge.get(v_u, "ring"),
                @bridge.text(v_j),
              )
              let v_b : @bridge.V = @bridge.get(
                @bridge.get(v_u, "ring"),
                @bridge.text(v_k),
              )
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_a, @bridge.text(@bridge.value(1))),
                            v_dy,
                            ">",
                          ),
                        ),
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_b, @bridge.text(@bridge.value(1))),
                            v_dy,
                            ">",
                          ),
                        ),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          v_x,
                          @bridge.add(
                            @bridge.value(
                              @bridge.number(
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
                                  @bridge.number(
                                    @bridge.value(
                                      @bridge.number(v_dy) -
                                      @bridge.number(
                                        @bridge.get(
                                          v_a,
                                          @bridge.text(@bridge.value(1)),
                                        ),
                                      ),
                                    ),
                                  ),
                                ),
                              ) /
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
                              ),
                            ),
                            @bridge.get(v_a, @bridge.text(@bridge.value(0))),
                          ),
                          "<",
                        ),
                      )
                    },
                  ),
                ) {
                ({
                  v_yes = @bridge.value(!@bridge.truth(v_yes))
                  v_yes
                })
                |> ignore
              }
            }
          }
          return v_yes
        })
        if @bridge.truth(
            @bridge.alternative(@bridge.invoke(v_inside, [v_y]), () => {
              @bridge.invoke(v_inside, [@bridge.add(v_y, v_h.val)])
            }),
          ) {
          return @bridge.get(v_u, "key")
        }
      }
    }
    return @bridge.null_value
  })
  v_iso.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_458 : @bridge.V = arg_0
    let v_x : @bridge.V = @bridge.get(group_458, "0")
    let v_y : @bridge.V = @bridge.get(group_458, "1")
    @bridge.list([
      @bridge.value(
        @bridge.number(@bridge.value(@bridge.number(v_x) - @bridge.number(v_y))) *
        @bridge.number(@bridge.value(32)),
      ),
      @bridge.value(
        @bridge.number(@bridge.add(v_x, v_y)) *
        @bridge.number(@bridge.value(16)),
      ),
    ])
  })
  v_colours.val = @bridge.object([
    ("farmland", @bridge.value("#bfce88")),
    ("grass", @bridge.value("#acd574")),
    ("meadow", @bridge.value("#aad47c")),
    ("forest", @bridge.value("#8bb967")),
    ("park", @bridge.value("#9aca73")),
    ("orchard", @bridge.value("#9fc77a")),
    ("residential", @bridge.value("#cfdbad")),
    ("industrial", @bridge.value("#cbd4b3")),
    ("commercial", @bridge.value("#d8d7b2")),
    ("retail", @bridge.value("#ddd6b4")),
    ("roof", @bridge.value("#bbbfab")),
    ("water", @bridge.value("#72c2cc")),
  ])
  v_widths.val = @bridge.object([
    ("river", @bridge.value(19)),
    ("canal", @bridge.value(7)),
    ("stream", @bridge.value(3)),
    ("lane", @bridge.value(2.5)),
    ("street", @bridge.value(5)),
    ("artery", @bridge.value(8)),
  ])
  v_order.val = @bridge.list([
    @bridge.value("farmland"),
    @bridge.value("grass"),
    @bridge.value("meadow"),
    @bridge.value("park"),
    @bridge.value("orchard"),
    @bridge.value("forest"),
    @bridge.value("residential"),
    @bridge.value("industrial"),
    @bridge.value("commercial"),
    @bridge.value("retail"),
    @bridge.value("roof"),
    @bridge.value("stream"),
    @bridge.value("canal"),
    @bridge.value("river"),
    @bridge.value("water"),
    @bridge.value("lane"),
    @bridge.value("street"),
    @bridge.value("artery"),
    @bridge.value("lane-bridge"),
    @bridge.value("street-bridge"),
    @bridge.value("artery-bridge"),
  ])
  v_motor_roads.val = @bridge.list([])
  let v_visible_motor_roads : @bridge.V = @bridge.value(() => v_motor_roads.val)
  v_grid.val = @bridge.missing
  v_geometry.val = @bridge.missing
  v_loading.val = @bridge.missing
  v_catalog.val = @bridge.missing
  v_catalog_request.val = @bridge.missing
  v_to_town.val = @bridge.missing
  v_retry_after.val = @bridge.value(0)
  v_buildings.val = @bridge.list([])
  v_sites.val = @bridge.construct(@bridge.global("Map"), [])
  v_bucket.val = @bridge.value(640)
  @bridge.object([
    ("visibleMotorRoads", v_visible_motor_roads),
    ("registerTown", v_register_town.val),
    ("directory", v_directory.val),
    ("locate", v_locate.val),
    ("warmGround", v_warm_ground.val),
    ("ground", v_ground.val),
    ("drawBuildings", v_draw_buildings.val),
    ("hit", v_hit.val),
  ])
}
