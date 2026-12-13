///|
/// src/ui/landmark-studio/web/town-traffic.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_network : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_last : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_time : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visible_count : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_first_car : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_traffic : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prepare : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_coats : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_record : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_composite : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_release_street_pages : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pack_street_pages : Ref[@bridge.V] = Ref(@bridge.missing)
  v_load_traffic.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_r : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.value("./town-motor-streets.json"),
            @bridge.get(@bridge.get(bindings, "meta"), "url"),
          ]),
        ]),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(@bridge.get(v_r, "ok")))) {
        return @bridge.invalid(
          @bridge.checked_invoke(@bridge.global("Error"), [
            @bridge.add(
              @bridge.value("motor streets "),
              @bridge.get(v_r, "status"),
            ),
          ]),
        )
      }
      ({
        v_network.val = @bridge.checked_call(
          @bridge.resolve(@bridge.checked_call(v_r, "json", [])),
          "map",
          [
            @bridge.value((arg_0 : @bridge.V) => {
              let group_551 : @bridge.V = arg_0
              let v_id : @bridge.V = @bridge.get(group_551, "0")
              let v_dir : @bridge.V = @bridge.get(group_551, "1")
              let v_pts : @bridge.V = @bridge.get(group_551, "2")
              let v_path : @bridge.V = @bridge.invoke(
                @bridge.get(bindings, "lane"),
                [v_pts],
              )
              let v_xs : @bridge.V = @bridge.call(v_pts, "map", [
                @bridge.value((v_p : @bridge.V) => {
                  @bridge.value(
                    @bridge.number(@bridge.value(32)) *
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                        ) -
                        @bridge.number(
                          @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                        ),
                      ),
                    ),
                  )
                }),
              ])
              let v_ys : @bridge.V = @bridge.call(v_pts, "map", [
                @bridge.value((v_p : @bridge.V) => {
                  @bridge.value(
                    @bridge.number(@bridge.value(16)) *
                    @bridge.number(
                      @bridge.add(
                        @bridge.get(v_p, @bridge.text(@bridge.value(0))),
                        @bridge.get(v_p, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  )
                }),
              ])
              return @bridge.object([
                ("id", v_id),
                ("dir", v_dir),
                ("path", v_path),
                (
                  "l",
                  @bridge.call(
                    @bridge.global("Math"),
                    "min",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                    ]),
                  ),
                ),
                (
                  "r",
                  @bridge.call(
                    @bridge.global("Math"),
                    "max",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_xs]),
                    ]),
                  ),
                ),
                (
                  "t",
                  @bridge.call(
                    @bridge.global("Math"),
                    "min",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                    ]),
                  ),
                ),
                (
                  "b",
                  @bridge.call(
                    @bridge.global("Math"),
                    "max",
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [v_ys]),
                    ]),
                  ),
                ),
              ])
            }),
          ],
        )
        v_network.val
      })
      |> ignore
      @bridge.missing
    })
  })
  v_prepare.val = @bridge.value((
    v_f : @bridge.V,
    v_sec : @bridge.V,
    v_reduced : @bridge.V,
    v_hour : @bridge.V,
  ) => {
    let v_night : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_place : Ref[@bridge.V] = Ref(@bridge.missing)
    v_place.val = @bridge.value((
      v_k : @bridge.V,
      v_p : @bridge.V,
      v_dir : @bridge.V,
      v_col : @bridge.V,
      v_fade : @bridge.V,
    ) => {
      let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
      v_x.val = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.get(v_f, "w")) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(32)) *
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(@bridge.get(v_p, "x")) -
                      @bridge.number(@bridge.get(v_p, "z")),
                    ),
                  ),
                ),
              ) -
              @bridge.number(@bridge.get(v_f, "cx")),
            ),
          ) *
          @bridge.number(@bridge.get(v_f, "z")),
        ),
      )
      let v_y : @bridge.V = @bridge.add(
        @bridge.value(
          @bridge.number(@bridge.get(v_f, "h")) /
          @bridge.number(@bridge.value(2)),
        ),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(16)) *
                  @bridge.number(
                    @bridge.add(@bridge.get(v_p, "x"), @bridge.get(v_p, "z")),
                  ),
                ),
              ) -
              @bridge.number(@bridge.get(v_f, "cy")),
            ),
          ) *
          @bridge.number(@bridge.get(v_f, "z")),
        ),
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    v_x.val,
                    @bridge.value(-@bridge.number(@bridge.value(12))),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_x.val,
                      @bridge.add(@bridge.get(v_f, "w"), @bridge.value(12)),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_y,
                    @bridge.value(-@bridge.number(@bridge.value(12))),
                    "<",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_y,
                  @bridge.add(@bridge.get(v_f, "h"), @bridge.value(12)),
                  ">",
                ),
              )
            },
          ),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.value(!@bridge.equal(v_k, @bridge.value("lamp"))),
        ) {
        if @bridge.truth(
            @bridge.get(@bridge.global("globalThis"), "__townBakeZoomArt"),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.get(
                @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
                "compact",
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_visible_count.val, @bridge.value(60), ">="),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        ({
          let prior = v_visible_count.val
          ({
            v_visible_count.val = @bridge.add(
              v_visible_count.val,
              @bridge.value(1),
            )
            v_visible_count.val
          })
          |> ignore
          prior
        })
        |> ignore
        ({
          v_first_car.val = @bridge.or_else(v_first_car.val, () => {
            @bridge.list([v_x.val, v_y])
          })
          v_first_car.val
        })
        |> ignore
      }
      v_z.val = if @bridge.truth(
          @bridge.value(@bridge.equal(v_k, @bridge.value("outside"))),
        ) {
        @bridge.value(-@bridge.number(@bridge.value(1)))
      } else {
        @bridge.call(@bridge.global("Math"), "floor", [
          @bridge.add(@bridge.get(v_p, "x"), @bridge.get(v_p, "z")),
        ])
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_rows.val, "has", [v_z.val])),
          ),
        ) {
        @bridge.call(v_rows.val, "set", [v_z.val, @bridge.list([])]) |> ignore
      }
      @bridge.call(@bridge.call(v_rows.val, "get", [v_z.val]), "push", [
        @bridge.object([
          ("k", v_k),
          ("x", v_x.val),
          ("y", v_y),
          (
            "dx",
            @bridge.value(
              @bridge.number(v_dir) *
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.get(v_p, "dx")) -
                  @bridge.number(@bridge.get(v_p, "dz")),
                ),
              ),
            ),
          ),
          (
            "dy",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_dir) *
                  @bridge.number(
                    @bridge.add(@bridge.get(v_p, "dx"), @bridge.get(v_p, "dz")),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
          (
            "adjacent",
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_k, @bridge.value("outside"))),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(1)))
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_p, "x"),
                          @bridge.get(v_p, "z"),
                        ),
                      ) -
                      @bridge.number(v_z.val),
                    ),
                    @bridge.value(0.22),
                    "<",
                  ),
                ),
              ) {
              @bridge.value(
                @bridge.number(v_z.val) - @bridge.number(@bridge.value(1)),
              )
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_p, "x"),
                          @bridge.get(v_p, "z"),
                        ),
                      ) -
                      @bridge.number(v_z.val),
                    ),
                    @bridge.value(0.78),
                    ">",
                  ),
                ),
              ) {
              @bridge.add(v_z.val, @bridge.value(1))
            } else {
              v_z.val
            },
          ),
          ("col", v_col),
          ("fade", v_fade),
          ("night", v_night.val),
        ]),
      ])
      |> ignore
      @bridge.missing
    })
    @bridge.call(v_rows.val, "clear", []) |> ignore
    ({
      v_visible_count.val = @bridge.value(0)
      v_visible_count.val
    })
    |> ignore
    ({
      v_first_car.val = @bridge.null_value
      v_first_car.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_reduced)), () => {
            @bridge.value(!@bridge.equal(v_last.val, @bridge.null_value))
          }),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.value(
                  @bridge.number(v_sec) - @bridge.number(v_last.val),
                ),
                @bridge.value(3),
                "<",
              ),
            )
          },
        ),
      ) {
      ({
        v_time.val = @bridge.add(
          v_time.val,
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0),
            @bridge.value(@bridge.number(v_sec) - @bridge.number(v_last.val)),
          ]),
        )
        v_time.val
      })
      |> ignore
    }
    ({
      v_last.val = v_sec
      v_last.val
    })
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_f, "z"), @bridge.value(0.17), "<"),
        ),
      ) {
      return @bridge.missing
    }
    v_night.val = @bridge.alternative(
      @bridge.value(@bridge.compare(v_hour, @bridge.value(7), "<")),
      () => @bridge.value(@bridge.compare(v_hour, @bridge.value(18), ">=")),
    )
    let v_hw : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(@bridge.get(v_f, "w")) /
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(2)) *
            @bridge.number(@bridge.get(v_f, "z")),
          ),
        ),
      ),
      @bridge.value(12),
    )
    let v_hh : @bridge.V = @bridge.add(
      @bridge.value(
        @bridge.number(@bridge.get(v_f, "h")) /
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.value(2)) *
            @bridge.number(@bridge.get(v_f, "z")),
          ),
        ),
      ),
      @bridge.value(12),
    )
    for item_2098 in @bridge.entries(v_network.val) {
      let group_2109 : @bridge.V = item_2098
      let v_id : @bridge.V = @bridge.get(group_2109, "id")
      let v_dir : @bridge.V = @bridge.get(group_2109, "dir")
      let v_path : @bridge.V = @bridge.get(group_2109, "path")
      let v_l : @bridge.V = @bridge.get(group_2109, "l")
      let v_r : @bridge.V = @bridge.get(group_2109, "r")
      let v_t : @bridge.V = @bridge.get(group_2109, "t")
      let v_b : @bridge.V = @bridge.get(group_2109, "b")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    v_l,
                    @bridge.add(@bridge.get(v_f, "cx"), v_hw),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_r,
                      @bridge.value(
                        @bridge.number(@bridge.get(v_f, "cx")) -
                        @bridge.number(v_hw),
                      ),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    v_t,
                    @bridge.add(@bridge.get(v_f, "cy"), v_hh),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  v_b,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_f, "cy")) -
                    @bridge.number(v_hh),
                  ),
                  "<",
                ),
              )
            },
          ),
        ) {
        continue
      }
      let v_n : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(8),
        @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(1),
          @bridge.call(@bridge.global("Math"), "floor", [
            @bridge.value(
              @bridge.number(@bridge.get(v_path, "length")) /
              @bridge.number(@bridge.value(3.3)),
            ),
          ]),
        ]),
      ])
      let v_seed : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(v_id) % @bridge.number(@bridge.value(251)),
          ),
        ) /
        @bridge.number(@bridge.value(251)),
      )
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_2347 = true
        while true {
          if first_2347 {
            first_2347 = false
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
          if !@bridge.truth(@bridge.value(@bridge.compare(v_i, v_n, "<"))) {
            break
          }
          let v_sign : @bridge.V = @bridge.alternative(v_dir, () => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.number(@bridge.add(v_i, v_id)) %
                  @bridge.number(@bridge.value(2)),
                ),
              ) {
              @bridge.value(1)
            } else {
              @bridge.value(-@bridge.number(@bridge.value(1)))
            }
          })
          let v_s : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_time.val) *
                            @bridge.number(
                              @bridge.add(
                                @bridge.value(0.19),
                                @bridge.value(
                                  @bridge.number(v_seed) *
                                  @bridge.number(@bridge.value(0.09)),
                                ),
                              ),
                            ),
                          ),
                        ) /
                        @bridge.number(@bridge.get(v_path, "length")),
                      ),
                      v_seed,
                    ),
                    @bridge.value(@bridge.number(v_i) / @bridge.number(v_n)),
                  ),
                ) %
                @bridge.number(@bridge.value(1)),
              ),
            ) *
            @bridge.number(@bridge.get(v_path, "length")),
          )
          let v_p : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "sample"),
            [
              v_path,
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_sign, @bridge.value(0), ">")),
                ) {
                v_s
              } else {
                @bridge.value(
                  @bridge.number(@bridge.get(v_path, "length")) -
                  @bridge.number(v_s),
                )
              },
              if @bridge.truth(v_dir) {
                @bridge.value(0)
              } else {
                @bridge.value(
                  @bridge.number(v_sign) * @bridge.number(@bridge.value(0.1)),
                )
              },
            ],
          )
          @bridge.invoke(v_place.val, [
            @bridge.value("car"),
            v_p,
            v_sign,
            @bridge.value(
              @bridge.number(@bridge.add(v_id, v_i)) %
              @bridge.number(@bridge.value(6)),
            ),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(v_s) / @bridge.number(@bridge.value(0.24)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_path, "length")) -
                    @bridge.number(v_s),
                  ),
                ) /
                @bridge.number(@bridge.value(0.24)),
              ),
            ]),
          ])
          |> ignore
        }
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_f, "z"),
              if @bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
                    "compact",
                  ),
                ) {
                @bridge.value(0.85)
              } else {
                @bridge.value(0.46)
              },
              ">",
            ),
          ),
        ) {
        let mut v_d : @bridge.V = @bridge.add(@bridge.value(1.8), v_seed)
        let mut first_2874 = true
        while true {
          if first_2874 {
            first_2874 = false
          } else {
            ({
              v_d = @bridge.add(v_d, @bridge.value(3.7))
              v_d
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_d,
                  @bridge.value(
                    @bridge.number(@bridge.get(v_path, "length")) -
                    @bridge.number(@bridge.value(0.5)),
                  ),
                  "<",
                ),
              ),
            ) {
            break
          }
          @bridge.invoke(v_place.val, [
            @bridge.value("lamp"),
            @bridge.invoke(@bridge.get(bindings, "sample"), [
              v_path,
              v_d,
              @bridge.value(0.49),
            ]),
            @bridge.value(1),
            @bridge.value(0),
            @bridge.value(1),
          ])
          |> ignore
        }
      }
    }
    for
      item_3002 in @bridge.entries(
        @bridge.invoke(@bridge.get(bindings, "visibleMotorRoads"), []),
      ) {
      let v_road : @bridge.V = item_3002
      let v_p : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              v_visible_count.val,
              if @bridge.truth(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
                    "compact",
                  ),
                ) {
                @bridge.value(60)
              } else {
                @bridge.value(140)
              },
              ">=",
            ),
          ),
        ) {
        break
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_road, "b"), "left"),
                    @bridge.add(@bridge.get(v_f, "cx"), v_hw),
                    ">",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_road, "b"), "right"),
                      @bridge.value(
                        @bridge.number(@bridge.get(v_f, "cx")) -
                        @bridge.number(v_hw),
                      ),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_road, "b"), "top"),
                    @bridge.add(@bridge.get(v_f, "cy"), v_hh),
                    ">",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_road, "b"), "bottom"),
                  @bridge.value(
                    @bridge.number(@bridge.get(v_f, "cy")) -
                    @bridge.number(v_hh),
                  ),
                  "<",
                ),
              )
            },
          ),
        ) {
        continue
      }
      @bridge.put(
        v_road,
        "route",
        @bridge.or_else(@bridge.get(v_road, "route"), () => {
          @bridge.invoke(@bridge.get(bindings, "lane"), [
            @bridge.call(@bridge.get(v_road, "points"), "map", [
              @bridge.value((arg_0 : @bridge.V) => {
                let group_3331 : @bridge.V = arg_0
                let v_x : @bridge.V = @bridge.get(group_3331, "0")
                let v_y : @bridge.V = @bridge.get(group_3331, "1")
                @bridge.list([
                  @bridge.value(
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(
                          @bridge.number(v_x) /
                          @bridge.number(@bridge.value(32)),
                        ),
                        @bridge.value(
                          @bridge.number(v_y) /
                          @bridge.number(@bridge.value(16)),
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
                            @bridge.number(v_y) /
                            @bridge.number(@bridge.value(16)),
                          ),
                        ) -
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_x) /
                            @bridge.number(@bridge.value(32)),
                          ),
                        ),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ])
              }),
            ]),
          ])
        }),
      )
      |> ignore
      let v_path : @bridge.V = @bridge.get(v_road, "route")
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.get(v_path, "p"), "length"),
              @bridge.value(2),
              "<",
            ),
          ),
        ) {
        continue
      }
      let v_sign : @bridge.V = @bridge.alternative(@bridge.get(v_road, "dir"), () => {
        @bridge.value(1)
      })
      let v_d : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.add(
            @bridge.value(
              @bridge.number(v_time.val) * @bridge.number(@bridge.value(0.25)),
            ),
            @bridge.value(
              @bridge.number(@bridge.get(v_road, "id")) *
              @bridge.number(@bridge.value(0.17)),
            ),
          ),
        ) %
        @bridge.number(@bridge.get(v_path, "length")),
      )
      v_p.val = @bridge.invoke(@bridge.get(bindings, "sample"), [
        v_path,
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_sign, @bridge.value(0), ">")),
          ) {
          v_d
        } else {
          @bridge.value(
            @bridge.number(@bridge.get(v_path, "length")) - @bridge.number(v_d),
          )
        },
        @bridge.value(
          @bridge.number(v_sign) * @bridge.number(@bridge.value(0.1)),
        ),
      ])
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_p.val, "x"),
                    @bridge.value(0),
                    ">=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_p.val, "x"),
                      @bridge.value(256),
                      "<=",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_p.val, "z"),
                    @bridge.value(0),
                    ">=",
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_p.val, "z"),
                  @bridge.value(144),
                  "<=",
                ),
              )
            },
          ),
        ) {
        continue
      }
      @bridge.invoke(v_place.val, [
        @bridge.value("outside"),
        v_p.val,
        v_sign,
        @bridge.value(
          @bridge.number(@bridge.get(v_road, "id")) %
          @bridge.number(@bridge.value(6)),
        ),
        @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(1),
          @bridge.value(
            @bridge.number(v_d) / @bridge.number(@bridge.value(0.2)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.get(v_path, "length")) -
                @bridge.number(v_d),
              ),
            ) /
            @bridge.number(@bridge.value(0.2)),
          ),
        ]),
      ])
      |> ignore
    }
    @bridge.missing
  })
  v_draw.val = @bridge.value((
    v_c : @bridge.V,
    v_depth : @bridge.V,
    v_f : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_vehicles_only : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let v_items : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.call(v_rows.val, "get", [v_depth])
    })
    if @bridge.truth(@bridge.value(!@bridge.truth(v_items))) {
      return @bridge.missing
    }
    for item_4024 in @bridge.entries(v_items) {
      let group_4035 : @bridge.V = item_4024
      let v_k : @bridge.V = @bridge.get(group_4035, "k")
      let v_x : @bridge.V = @bridge.get(group_4035, "x")
      let v_y : @bridge.V = @bridge.get(group_4035, "y")
      let v_dx : @bridge.V = @bridge.get(group_4035, "dx")
      let v_dy : @bridge.V = @bridge.get(group_4035, "dy")
      let v_col : @bridge.V = @bridge.get(group_4035, "col")
      let v_fade : @bridge.V = @bridge.get(group_4035, "fade")
      let v_night : @bridge.V = @bridge.get(group_4035, "night")
      if @bridge.truth(
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_k, @bridge.value("lamp"))),
            ) {
            v_vehicles_only
          } else {
            @bridge.and_then(v_record.val, () => {
              @bridge.value(!@bridge.truth(v_vehicles_only))
            })
          },
        ) {
        continue
      }
      @bridge.call(v_c, "save", []) |> ignore
      @bridge.call(v_c, "translate", [v_x, v_y]) |> ignore
      @bridge.call(v_c, "scale", [@bridge.get(v_f, "z"), @bridge.get(v_f, "z")])
      |> ignore
      if @bridge.truth(@bridge.value(@bridge.equal(v_k, @bridge.value("lamp")))) {
        if @bridge.truth(v_night) {
          let v_g : @bridge.V = @bridge.call(v_c, "createRadialGradient", [
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(8),
          ])
          @bridge.call(v_g, "addColorStop", [
            @bridge.value(0),
            @bridge.value("rgba(255,222,144,.48)"),
          ])
          |> ignore
          @bridge.call(v_g, "addColorStop", [
            @bridge.value(1),
            @bridge.value("rgba(255,213,130,0)"),
          ])
          |> ignore
          @bridge.call(v_c, "save", []) |> ignore
          @bridge.call(v_c, "scale", [@bridge.value(1), @bridge.value(0.54)])
          |> ignore
          @bridge.put(v_c, "fillStyle", v_g) |> ignore
          @bridge.call(v_c, "fillRect", [
            @bridge.value(-@bridge.number(@bridge.value(8))),
            @bridge.value(-@bridge.number(@bridge.value(8))),
            @bridge.value(16),
            @bridge.value(16),
          ])
          |> ignore
          @bridge.call(v_c, "restore", []) |> ignore
        }
        @bridge.put(v_c, "strokeStyle", @bridge.value("#657566")) |> ignore
        @bridge.put(v_c, "lineWidth", @bridge.value(0.75)) |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "moveTo", [@bridge.value(0), @bridge.value(0)])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.value(0),
          @bridge.value(-@bridge.number(@bridge.value(5.6))),
        ])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.value(-@bridge.number(@bridge.value(1.5))),
          @bridge.value(-@bridge.number(@bridge.value(5.6))),
        ])
        |> ignore
        @bridge.call(v_c, "stroke", []) |> ignore
        @bridge.put(
          v_c,
          "fillStyle",
          if @bridge.truth(v_night) {
            @bridge.value("#ffe7a5")
          } else {
            @bridge.value("#dad9c0")
          },
        )
        |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(2))),
          @bridge.value(-@bridge.number(@bridge.value(5.7))),
          @bridge.value(1.6),
          @bridge.value(0.68),
        ])
        |> ignore
      } else {
        @bridge.call(v_c, "rotate", [
          @bridge.call(@bridge.global("Math"), "atan2", [v_dy, v_dx]),
        ])
        |> ignore
        @bridge.put(v_c, "globalAlpha", v_fade) |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("rgba(62,71,57,.25)"))
        |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(3))),
          @bridge.value(-@bridge.number(@bridge.value(1.1))),
          @bridge.value(6.7),
          @bridge.value(3.3),
        ])
        |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("#485c59")) |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(2.6))),
          @bridge.value(-@bridge.number(@bridge.value(1.72))),
          @bridge.value(5.1),
          @bridge.value(3.48),
        ])
        |> ignore
        @bridge.put(
          v_c,
          "fillStyle",
          @bridge.get(v_coats.val, @bridge.text(v_col)),
        )
        |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(3.23))),
          @bridge.value(-@bridge.number(@bridge.value(1.45))),
          @bridge.value(6.46),
          @bridge.value(2.9),
        ])
        |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("#517077")) |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(1.9))),
          @bridge.value(-@bridge.number(@bridge.value(1.16))),
          @bridge.value(3.55),
          @bridge.value(2.29),
        ])
        |> ignore
        @bridge.put(
          v_c,
          "fillStyle",
          @bridge.get(v_coats.val, @bridge.text(v_col)),
        )
        |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(1.26))),
          @bridge.value(-@bridge.number(@bridge.value(1.12))),
          @bridge.value(1.82),
          @bridge.value(2.2),
        ])
        |> ignore
        @bridge.put(
          v_c,
          "fillStyle",
          if @bridge.truth(v_night) {
            @bridge.value("#fff4bb")
          } else {
            @bridge.value("#eae5c8")
          },
        )
        |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(2.85),
          @bridge.value(-@bridge.number(@bridge.value(1.27))),
          @bridge.value(0.45),
          @bridge.value(0.64),
        ])
        |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(2.85),
          @bridge.value(0.6),
          @bridge.value(0.45),
          @bridge.value(0.64),
        ])
        |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("#bd6954")) |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(3.23))),
          @bridge.value(-@bridge.number(@bridge.value(1.25))),
          @bridge.value(0.38),
          @bridge.value(0.6),
        ])
        |> ignore
        @bridge.call(v_c, "fillRect", [
          @bridge.value(-@bridge.number(@bridge.value(3.23))),
          @bridge.value(0.64),
          @bridge.value(0.38),
          @bridge.value(0.6),
        ])
        |> ignore
      }
      @bridge.call(v_c, "restore", []) |> ignore
    }
    @bridge.missing
  })
  // painter's order. No pixels are read back from the display surface.
  v_composite.val = @bridge.value((v_state : @bridge.V) => {
    let group_5811 : @bridge.V = v_state
    let v_target : @bridge.V = @bridge.get(group_5811, "target")
    let v_f : @bridge.V = @bridge.get(group_5811, "f")
    let v_ratio : @bridge.V = @bridge.get(group_5811, "ratio")
    for item_5838 in @bridge.entries(@bridge.get(v_state, "strips")) {
      let v_strip : @bridge.V = item_5838
      @bridge.invoke(v_draw.val, [
        v_target,
        @bridge.get(v_strip, "depth"),
        v_f,
        @bridge.value(true),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_strip, "bottom"),
              @bridge.get(v_strip, "top"),
              ">",
            ),
          ),
        ) {
        let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_height : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_strip, "bottom")) -
          @bridge.number(@bridge.get(v_strip, "top")),
        )
        v_width.val = @bridge.get(@bridge.get(v_target, "canvas"), "width")
        @bridge.call(v_target, "drawImage", [
          @bridge.get(@bridge.get(v_strip, "g"), "canvas"),
          @bridge.value(0),
          @bridge.get(v_strip, "offset"),
          v_width.val,
          v_height,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(v_strip, "top")) /
            @bridge.number(v_ratio),
          ),
          @bridge.value(@bridge.number(v_width.val) / @bridge.number(v_ratio)),
          @bridge.value(@bridge.number(v_height) / @bridge.number(v_ratio)),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_release_street_pages.val = @bridge.value((v_owner : @bridge.V) => {
    @bridge.invoke(@bridge.global("clearTimeout"), [
      @bridge.get(v_owner, "streetPageExpiry"),
    ])
    |> ignore
    @bridge.put(v_owner, "streetPageExpiry", @bridge.value(0)) |> ignore
    for
      item_6242 in @bridge.entries(
        @bridge.alternative(@bridge.get(v_owner, "streetPages"), () => {
          @bridge.list([])
        }),
      ) {
      let v_page : @bridge.V = item_6242
      @bridge.put(v_page, "width", @bridge.value(0)) |> ignore
      @bridge.put(v_page, "height", @bridge.value(0)) |> ignore
    }
    @bridge.put(v_owner, "streetPages", @bridge.null_value) |> ignore
    @bridge.put(v_owner, "trafficCache", @bridge.null_value) |> ignore
    for
      item_6370 in @bridge.entries(
        @bridge.list([
          @bridge.value("trafficGround"),
          @bridge.value("trafficScratch"),
          @bridge.value("trafficPatchAtlas"),
        ]),
      ) {
      let v_key : @bridge.V = item_6370
      if @bridge.truth(@bridge.get(v_owner, @bridge.text(v_key))) {
        @bridge.put(
          @bridge.get(v_owner, @bridge.text(v_key)),
          "width",
          @bridge.value(0),
        )
        |> ignore
        @bridge.put(v_owner, @bridge.text(v_key), @bridge.null_value) |> ignore
      }
    }
    @bridge.missing
  })
  // and translation. Keeping an atlas per depth exhausted graphics memory on Mali.
  v_pack_street_pages.val = @bridge.value((
    v_owner : @bridge.V,
    v_strips : @bridge.V,
    v_width : @bridge.V,
  ) => {
    @bridge.invoke(@bridge.global("clearTimeout"), [
      @bridge.get(v_owner, "streetPageExpiry"),
    ])
    |> ignore
    @bridge.put(v_owner, "streetPageExpiry", @bridge.value(0)) |> ignore
    let v_limit : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(1024),
      @bridge.call(@bridge.global("Math"), "min", [
        @bridge.value(4096),
        @bridge.call(@bridge.global("Math"), "floor", [
          @bridge.value(
            @bridge.number(@bridge.value(2097152)) / @bridge.number(v_width),
          ),
        ]),
      ]),
    ])
    let v_heights : @bridge.V = @bridge.list([@bridge.value(0)])
    for item_6861 in @bridge.entries(v_strips) {
      let v_strip : @bridge.V = item_6861
      let v_height : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
        @bridge.value(1),
        @bridge.value(
          @bridge.number(@bridge.get(v_strip, "bottom")) -
          @bridge.number(@bridge.get(v_strip, "top")),
        ),
      ])
      let mut v_page : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_heights, "length")) -
        @bridge.number(@bridge.value(1)),
      )
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_heights, @bridge.text(v_page)), () => {
            @bridge.value(
              @bridge.compare(
                @bridge.add(
                  @bridge.get(v_heights, @bridge.text(v_page)),
                  v_height,
                ),
                v_limit,
                ">",
              ),
            )
          }),
        ) {
        ({
          let prior = v_page
          ({
            v_page = @bridge.add(v_page, @bridge.value(1))
            v_page
          })
          |> ignore
          prior
        })
        |> ignore
        @bridge.call(v_heights, "push", [@bridge.value(0)]) |> ignore
      }
      @bridge.put(v_strip, "page", v_page) |> ignore
      @bridge.put(
        v_strip,
        "offset",
        @bridge.get(v_heights, @bridge.text(v_page)),
      )
      |> ignore
      @bridge.put(
        v_heights,
        @bridge.text(v_page),
        @bridge.add(@bridge.get(v_heights, @bridge.text(v_page)), v_height),
      )
      |> ignore
    }
    let v_pages : @bridge.V = @bridge.put(
      v_owner,
      "streetPages",
      @bridge.or_else(@bridge.get(v_owner, "streetPages"), () => {
        @bridge.list([])
      }),
    )
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_7170 = true
      while true {
        if first_7170 {
          first_7170 = false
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
              @bridge.compare(v_i, @bridge.get(v_heights, "length"), "<"),
            ),
          ) {
          break
        }
        let v_atlas : @bridge.V = @bridge.put(
          v_pages,
          @bridge.text(v_i),
          @bridge.or_else(@bridge.get(v_pages, @bridge.text(v_i)), () => {
            @bridge.call(@bridge.global("document"), "createElement", [
              @bridge.value("canvas"),
            ])
          }),
        )
        let v_capacity : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "ceil", [
              @bridge.value(
                @bridge.number(@bridge.get(v_heights, @bridge.text(v_i))) /
                @bridge.number(@bridge.value(128)),
              ),
            ]),
          ) *
          @bridge.number(@bridge.value(128)),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_atlas, "width"), v_width),
            ),
          ) {
          @bridge.put(v_atlas, "width", v_width) |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(@bridge.get(v_atlas, "height"), v_capacity, "<"),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_atlas, "height"),
                    @bridge.add(v_capacity, @bridge.value(256)),
                    ">",
                  ),
                )
              },
            ),
          ) {
          @bridge.put(v_atlas, "height", v_capacity) |> ignore
        }
        let v_g : @bridge.V = @bridge.call(v_atlas, "getContext", [
          @bridge.value("2d"),
        ])
        @bridge.call(v_g, "setTransform", [
          @bridge.value(1),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(1),
          @bridge.value(0),
          @bridge.value(0),
        ])
        |> ignore
        @bridge.call(v_g, "clearRect", [
          @bridge.value(0),
          @bridge.value(0),
          v_width,
          @bridge.get(v_atlas, "height"),
        ])
        |> ignore
      }
    }
    while @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_pages, "length"),
                @bridge.get(v_heights, "length"),
                ">",
              ),
            ),
          ) {
      let v_old : @bridge.V = @bridge.call(v_pages, "pop", [])
      @bridge.put(v_old, "width", @bridge.value(0)) |> ignore
      @bridge.put(v_old, "height", @bridge.value(0)) |> ignore
    }
    for item_7636 in @bridge.entries(v_strips) {
      let v_strip : @bridge.V = item_7636
      @bridge.put(
        v_strip,
        "g",
        @bridge.call(
          @bridge.get(v_pages, @bridge.text(@bridge.get(v_strip, "page"))),
          "getContext",
          [@bridge.value("2d")],
        ),
      )
      |> ignore
    }
    @bridge.missing
  })
  v_network.val = @bridge.list([])
  v_rows.val = @bridge.construct(@bridge.global("Map"), [])
  v_last.val = @bridge.null_value
  v_time.val = @bridge.value(0)
  v_visible_count.val = @bridge.value(0)
  v_first_car.val = @bridge.null_value
  v_coats.val = @bridge.list([
    @bridge.value("#ba7259"),
    @bridge.value("#f5ebcb"),
    @bridge.value("#72929b"),
    @bridge.value("#8da38d"),
    @bridge.value("#cfac72"),
    @bridge.value("#9bafba"),
  ])
  let v_stats : @bridge.V = @bridge.value(() => {
    @bridge.object([
      ("visible", v_visible_count.val),
      ("position", v_first_car.val),
      ("seconds", v_time.val),
    ])
  })
  v_record.val = @bridge.null_value
  let v_layers : @bridge.V = @bridge.object([
    ("release", v_release_street_pages.val),
    (
      "recording",
      @bridge.value(() => {
        @bridge.value(
          !@bridge.truth(@bridge.value(!@bridge.truth(v_record.val))),
        )
      }),
    ),
    (
      "begin",
      @bridge.value((
        v_ctx : @bridge.V,
        v_world : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_sec : @bridge.V,
        v_reduced : @bridge.V,
        v_hour : @bridge.V,
      ) => {
        ({
          v_record.val = @bridge.null_value
          v_record.val
        })
        |> ignore
        let v_owner : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_owner))) {
          return @bridge.missing
        }
        @bridge.put(v_owner, "trafficCache", @bridge.null_value) |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(@bridge.get(v_owner, "streetPages"), () => {
                @bridge.get(v_owner, "trafficScratch")
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_owner, "streetPageExpiry")),
                )
              },
            ),
          ) {
          @bridge.put(
            v_owner,
            "streetPageExpiry",
            @bridge.invoke(@bridge.global("setTimeout"), [
              @bridge.value(() => {
                @bridge.invoke(v_release_street_pages.val, [v_owner])
              }),
              @bridge.value(900),
            ]),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.alternative(v_reduced, () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.global("globalThis"),
                                    "__townDisplay",
                                  ),
                                  "compact",
                                ),
                              ),
                            )
                          }),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.global("globalThis"),
                                    "__townLandmarkPainter",
                                  ),
                                  "ready",
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_cam, "z"),
                              @bridge.value(0.17),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_cam, "z"),
                            @bridge.value(1.65),
                            ">",
                          ),
                        )
                      },
                    ),
                    () => @bridge.get(v_cam, "streetTransition"),
                  ),
                  () => @bridge.get(v_owner, "zoomPreview"),
                ),
                () => @bridge.get(v_owner, "cameraDragging"),
              ),
              () => {
                @bridge.and_then(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__townPublicBaseline",
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__townPublicBaseline",
                          ),
                          "world",
                        ),
                        v_world,
                      ),
                    )
                  },
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_f : @bridge.V = @bridge.object([
          ("w", v_w),
          ("h", v_h),
          ("z", @bridge.get(v_cam, "z")),
          ("cx", @bridge.get(v_cam, "x")),
          ("cy", @bridge.get(v_cam, "y")),
        ])
        let v_m : @bridge.V = @bridge.call(v_ctx, "getTransform", [])
        let v_ratio : @bridge.V = @bridge.get(v_m, "a")
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(@bridge.get(v_m, "b"), () => {
                    @bridge.get(v_m, "c")
                  }),
                  () => @bridge.get(v_m, "e"),
                ),
                () => @bridge.get(v_m, "f"),
              ),
              () => {
                @bridge.value(!@bridge.equal(v_ratio, @bridge.get(v_m, "d")))
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.invoke(v_prepare.val, [v_f, v_sec, v_reduced, v_hour]) |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(!@bridge.truth(v_visible_count.val)),
              () => @bridge.call(v_rows.val, "has", [@bridge.value(0)]),
            ),
          ) {
          return @bridge.missing
        }
        let v_depths : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.list([@bridge.value(-@bridge.number(@bridge.value(1)))]),
        ])
        for item_8720 in @bridge.entries(v_rows.val) {
          let group_8731 : @bridge.V = item_8720
          let v_d : @bridge.V = @bridge.get(group_8731, "0")
          let v_items : @bridge.V = @bridge.get(group_8731, "1")
          for item_8750 in @bridge.entries(v_items) {
            let v_car : @bridge.V = item_8750
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_car, "k"), @bridge.value("lamp")),
                ),
              ) {
              continue
            }
            @bridge.call(v_depths, "add", [v_d]) |> ignore
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_car, "adjacent"),
                      @bridge.value(0),
                      ">",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_car, "adjacent"),
                        @bridge.value(431),
                        "<",
                      ),
                    )
                  },
                ),
              ) {
              @bridge.call(v_depths, "add", [@bridge.get(v_car, "adjacent")])
              |> ignore
            }
          }
        }
        let v_cuts : @bridge.V = @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [v_depths]),
            ]),
          ),
          "sort",
          [
            @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
              @bridge.value(@bridge.number(v_a) - @bridge.number(v_b))
            }),
          ],
        )
        let v_strips : @bridge.V = @bridge.list([])
        let mut v_pixels : @bridge.V = @bridge.value(0)
        {
          let mut v_i : @bridge.V = @bridge.value(0)
          let mut first_8985 = true
          while true {
            if first_8985 {
              first_8985 = false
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
                  @bridge.compare(v_i, @bridge.get(v_cuts, "length"), "<"),
                ),
              ) {
              break
            }
            let v_top : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_bottom : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_first : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "max",
              [@bridge.value(0), @bridge.get(v_cuts, @bridge.text(v_i))],
            )
            let v_last : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.or_else(
                  @bridge.get(
                    v_cuts,
                    @bridge.text(@bridge.add(v_i, @bridge.value(1))),
                  ),
                  () => @bridge.value(433),
                ),
              ) -
              @bridge.number(@bridge.value(1)),
            )
            let v_bounds : @bridge.V = @bridge.object([
              (
                "top",
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.value(
                        @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
                      ),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.value(
                                    @bridge.number(v_first) *
                                    @bridge.number(@bridge.value(16)),
                                  ),
                                ) -
                                @bridge.number(@bridge.get(v_f, "cy")),
                              ),
                            ) -
                            @bridge.number(@bridge.value(800)),
                          ),
                        ) *
                        @bridge.number(@bridge.get(v_f, "z")),
                      ),
                    ),
                  ) -
                  @bridge.number(@bridge.value(16)),
                ),
              ),
              (
                "bottom",
                @bridge.add(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_h) / @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(
                      @bridge.number(
                        @bridge.add(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(v_last) *
                                @bridge.number(@bridge.value(16)),
                              ),
                            ) -
                            @bridge.number(@bridge.get(v_f, "cy")),
                          ),
                          @bridge.value(320),
                        ),
                      ) *
                      @bridge.number(@bridge.get(v_f, "z")),
                    ),
                  ),
                  @bridge.value(16),
                ),
              ),
            ])
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_i)), () => {
                  @bridge.value(
                    @bridge.equal(
                      v_i,
                      @bridge.value(
                        @bridge.number(@bridge.get(v_cuts, "length")) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                  )
                }),
              ) {
              @bridge.put(v_bounds, "top", @bridge.value(0)) |> ignore
              @bridge.put(v_bounds, "bottom", v_h) |> ignore
            } else {
              @bridge.method_if(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__townLandmarkPainter",
                ),
                "expandTrafficBand",
                [v_bounds, v_first, v_last, v_f],
              )
              |> ignore
            }
            v_top.val = @bridge.call(@bridge.global("Math"), "min", [
              @bridge.get(@bridge.get(v_ctx, "canvas"), "height"),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0),
                @bridge.call(@bridge.global("Math"), "floor", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_bounds, "top")) *
                    @bridge.number(v_ratio),
                  ),
                ]),
              ]),
            ])
            v_bottom.val = @bridge.call(@bridge.global("Math"), "max", [
              v_top.val,
              @bridge.call(@bridge.global("Math"), "min", [
                @bridge.get(@bridge.get(v_ctx, "canvas"), "height"),
                @bridge.call(@bridge.global("Math"), "ceil", [
                  @bridge.value(
                    @bridge.number(@bridge.get(v_bounds, "bottom")) *
                    @bridge.number(v_ratio),
                  ),
                ]),
              ]),
            ])
            ({
              v_pixels = @bridge.add(
                v_pixels,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_bottom.val) - @bridge.number(v_top.val),
                    ),
                  ) *
                  @bridge.number(
                    @bridge.get(@bridge.get(v_ctx, "canvas"), "width"),
                  ),
                ),
              )
              v_pixels
            })
            |> ignore
            @bridge.call(v_strips, "push", [
              @bridge.object([
                ("depth", @bridge.get(v_cuts, @bridge.text(v_i))),
                ("first", v_first),
                ("top", v_top.val),
                ("bottom", v_bottom.val),
              ]),
            ])
            |> ignore
          }
        }
        let mut v_patches : @bridge.V = @bridge.null_value
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_pixels, @bridge.value(10000000), ">"),
            ),
          ) {
          ({
            v_patches = @bridge.invoke(
              @bridge.get(bindings, "makeTrafficPatches"),
              [v_ctx, v_rows.val, v_f, v_ratio, v_strips],
            )
            v_patches
          })
          |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_patches))) {
            return @bridge.missing
          }
          @bridge.invoke(@bridge.global("clearTimeout"), [
            @bridge.get(v_owner, "streetPageExpiry"),
          ])
          |> ignore
          @bridge.put(v_owner, "streetPageExpiry", @bridge.value(0)) |> ignore
          if @bridge.truth(@bridge.get(v_owner, "streetPages")) {
            for
              item_9995 in @bridge.entries(@bridge.get(v_owner, "streetPages")) {
              let v_page : @bridge.V = item_9995
              @bridge.put(v_page, "width", @bridge.value(0)) |> ignore
            }
            @bridge.put(v_owner, "streetPages", @bridge.null_value) |> ignore
          }
        }
        let v_ground : @bridge.V = @bridge.put(
          v_owner,
          "trafficGround",
          @bridge.or_else(@bridge.get(v_owner, "trafficGround"), () => {
            @bridge.call(@bridge.global("document"), "createElement", [
              @bridge.value("canvas"),
            ])
          }),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_ground, "width"),
                @bridge.get(@bridge.get(v_ctx, "canvas"), "width"),
              ),
            ),
          ) {
          @bridge.put(
            v_ground,
            "width",
            @bridge.get(@bridge.get(v_ctx, "canvas"), "width"),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_ground, "height"),
                @bridge.get(@bridge.get(v_ctx, "canvas"), "height"),
              ),
            ),
          ) {
          @bridge.put(
            v_ground,
            "height",
            @bridge.get(@bridge.get(v_ctx, "canvas"), "height"),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_patches))) {
          @bridge.call(
            @bridge.call(v_ground, "getContext", [@bridge.value("2d")]),
            "drawImage",
            [@bridge.get(v_ctx, "canvas"), @bridge.value(0), @bridge.value(0)],
          )
          |> ignore
          @bridge.invoke(v_pack_street_pages.val, [
            v_owner,
            v_strips,
            @bridge.get(@bridge.get(v_ctx, "canvas"), "width"),
          ])
          |> ignore
        }
        ({
          v_record.val = @bridge.object([
            ("patches", v_patches),
            ("ground", v_ground),
            ("world", v_world),
            ("target", v_ctx),
            ("f", v_f),
            ("ratio", v_ratio),
            ("strips", v_strips),
            ("depths", v_depths),
            ("hour", v_hour),
            ("index", @bridge.value(0)),
            ("active", @bridge.null_value),
          ])
          v_record.val
        })
        |> ignore
        @bridge.missing
      }),
    ),
    (
      "depth",
      @bridge.value((v_ctx : @bridge.V, v_depth : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_record.val, "target"), v_ctx),
            ),
          ) {
          return v_ctx
        }
        if @bridge.truth(@bridge.get(v_record.val, "patches")) {
          return @bridge.call(@bridge.get(v_record.val, "patches"), "depth", [
            v_depth,
          ])
        }
        while @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.compare(
                      @bridge.add(
                        @bridge.get(v_record.val, "index"),
                        @bridge.value(1),
                      ),
                      @bridge.get(@bridge.get(v_record.val, "strips"), "length"),
                      "<",
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(
                            @bridge.get(v_record.val, "strips"),
                            @bridge.text(
                              @bridge.add(
                                @bridge.get(v_record.val, "index"),
                                @bridge.value(1),
                              ),
                            ),
                          ),
                          "first",
                        ),
                        v_depth,
                        "<=",
                      ),
                    )
                  },
                ),
              ) {
          ({
            let prior = @bridge.get(v_record.val, "index")
            @bridge.put(
              v_record.val,
              "index",
              @bridge.add(@bridge.get(v_record.val, "index"), @bridge.value(1)),
            )
            |> ignore
            prior
          })
          |> ignore
        }
        let v_strip : @bridge.V = @bridge.get(
          @bridge.get(v_record.val, "strips"),
          @bridge.text(@bridge.get(v_record.val, "index")),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_record.val, "active"), v_strip),
            ),
          ) {
          let v_g : Ref[@bridge.V] = Ref(@bridge.missing)
          @bridge.method_if(
            @bridge.get(@bridge.get(v_record.val, "active"), "g"),
            "restore",
            [],
          )
          |> ignore
          v_g.val = @bridge.get(v_strip, "g")
          @bridge.call(v_g.val, "save", []) |> ignore
          @bridge.call(v_g.val, "setTransform", [
            @bridge.value(1),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.value(1),
            @bridge.value(0),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(v_g.val, "beginPath", []) |> ignore
          @bridge.call(v_g.val, "rect", [
            @bridge.value(0),
            @bridge.get(v_strip, "offset"),
            @bridge.get(@bridge.get(v_ctx, "canvas"), "width"),
            @bridge.value(
              @bridge.number(@bridge.get(v_strip, "bottom")) -
              @bridge.number(@bridge.get(v_strip, "top")),
            ),
          ])
          |> ignore
          @bridge.call(v_g.val, "clip", []) |> ignore
          @bridge.call(v_g.val, "setTransform", [
            @bridge.get(v_record.val, "ratio"),
            @bridge.value(0),
            @bridge.value(0),
            @bridge.get(v_record.val, "ratio"),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(v_strip, "offset")) -
              @bridge.number(@bridge.get(v_strip, "top")),
            ),
          ])
          |> ignore
          @bridge.put(v_record.val, "active", v_strip) |> ignore
        }
        return @bridge.get(v_strip, "g")
      }),
    ),
    (
      "finish",
      @bridge.value((v_ctx : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_record.val, "target"), v_ctx),
            ),
          ) {
          return @bridge.missing
        }
        let v_state : @bridge.V = v_record.val
        @bridge.method_if(
          @bridge.get(@bridge.get(v_state, "active"), "g"),
          "restore",
          [],
        )
        |> ignore
        ({
          v_record.val = @bridge.null_value
          v_record.val
        })
        |> ignore
        if @bridge.truth(@bridge.get(v_state, "patches")) {
          @bridge.call(@bridge.get(v_state, "patches"), "finish", []) |> ignore
          @bridge.call(
            @bridge.call(@bridge.get(v_state, "ground"), "getContext", [
              @bridge.value("2d"),
            ]),
            "drawImage",
            [@bridge.get(v_ctx, "canvas"), @bridge.value(0), @bridge.value(0)],
          )
          |> ignore
          @bridge.call(@bridge.get(v_state, "patches"), "present", [
            v_rows.val,
            @bridge.value((v_d : @bridge.V, v_cars : @bridge.V) => {
              @bridge.invoke(v_draw.val, [
                v_ctx,
                v_d,
                @bridge.get(v_state, "f"),
                @bridge.value(true),
                v_cars,
              ])
            }),
          ])
          |> ignore
        } else {
          @bridge.invoke(v_composite.val, [v_state]) |> ignore
        }
        @bridge.put(
          v_state,
          "at",
          @bridge.call(@bridge.global("performance"), "now", []),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownGoldenValleyCanvasLifecycle",
          ),
          "trafficCache",
          v_state,
        )
        |> ignore
        @bridge.missing
      }),
    ),
    (
      "replay",
      @bridge.value((
        v_ctx : @bridge.V,
        v_world : @bridge.V,
        v_w : @bridge.V,
        v_h : @bridge.V,
        v_hour : @bridge.V,
      ) => {
        ({
          v_record.val = @bridge.null_value
          v_record.val
        })
        |> ignore
        let v_owner : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCanvasLifecycle",
        )
        let v_state : @bridge.V = @bridge.get(v_owner, "trafficCache")
        let v_cam : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyCamera",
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
                                        @bridge.value(!@bridge.truth(v_state)),
                                        () => {
                                          @bridge.method_if(
                                            @bridge.get(
                                              @bridge.global("globalThis"),
                                              "__townLandmarkPainter",
                                            ),
                                            "wheelArtBlocked",
                                            [],
                                          )
                                        },
                                      ),
                                      () => {
                                        @bridge.value(
                                          !@bridge.equal(
                                            @bridge.get(v_owner, "paintReason"),
                                            @bridge.value("animation"),
                                          ),
                                        )
                                      },
                                    ),
                                    () => @bridge.get(v_owner, "cameraDragging"),
                                  ),
                                  () => @bridge.get(v_cam, "streetTransition"),
                                ),
                                () => {
                                  @bridge.value(
                                    !@bridge.equal(
                                      @bridge.get(v_state, "target"),
                                      v_ctx,
                                    ),
                                  )
                                },
                              ),
                              () => {
                                @bridge.value(
                                  !@bridge.equal(
                                    @bridge.get(v_state, "world"),
                                    v_world,
                                  ),
                                )
                              },
                            ),
                            () => {
                              @bridge.value(
                                !@bridge.equal(
                                  @bridge.get(@bridge.get(v_state, "f"), "w"),
                                  v_w,
                                ),
                              )
                            },
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                @bridge.get(@bridge.get(v_state, "f"), "h"),
                                v_h,
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_cam, "x"),
                              @bridge.get(@bridge.get(v_state, "f"), "cx"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_cam, "y"),
                            @bridge.get(@bridge.get(v_state, "f"), "cy"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_cam, "z"),
                          @bridge.get(@bridge.get(v_state, "f"), "z"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(v_hour, @bridge.get(v_state, "hour")),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(@bridge.global("performance"), "now", []),
                        ) -
                        @bridge.number(@bridge.get(v_state, "at")),
                      ),
                      @bridge.value(500),
                      ">",
                    ),
                  )
                },
              ),
              () => @bridge.get(@bridge.global("document"), "hidden"),
            ),
          ) {
          return @bridge.value(false)
        }
        @bridge.invoke(v_prepare.val, [
          @bridge.get(v_state, "f"),
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("performance"), "now", []),
            ) /
            @bridge.number(@bridge.value(1000)),
          ),
          @bridge.value(false),
          v_hour,
        ])
        |> ignore
        for item_12244 in @bridge.entries(v_rows.val) {
          let group_12255 : @bridge.V = item_12244
          let v_depth : @bridge.V = @bridge.get(group_12255, "0")
          let v_items : @bridge.V = @bridge.get(group_12255, "1")
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.get(v_state, "depths"), "has", [
                      v_depth,
                    ]),
                  ),
                ),
                () => {
                  @bridge.call(v_items, "some", [
                    @bridge.value((v_item : @bridge.V) => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_item, "k"),
                          @bridge.value("lamp"),
                        ),
                      )
                    }),
                  ])
                },
              ),
            ) {
            return @bridge.value(false)
          }
        }
        @bridge.call(v_ctx, "drawImage", [
          @bridge.get(v_state, "ground"),
          @bridge.value(0),
          @bridge.value(0),
          v_w,
          v_h,
        ])
        |> ignore
        if @bridge.truth(@bridge.get(v_state, "patches")) {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_state, "patches"), "present", [
                    v_rows.val,
                    @bridge.value((v_d : @bridge.V, v_cars : @bridge.V) => {
                      @bridge.invoke(v_draw.val, [
                        v_ctx,
                        v_d,
                        @bridge.get(v_state, "f"),
                        @bridge.value(true),
                        v_cars,
                      ])
                    }),
                  ]),
                ),
              ),
            ) {
            return @bridge.value(false)
          }
        } else {
          @bridge.invoke(v_composite.val, [v_state]) |> ignore
        }
        @bridge.put(
          v_owner,
          "vehicleOnlyFrames",
          @bridge.add(
            @bridge.alternative(@bridge.get(v_owner, "vehicleOnlyFrames"), () => {
              @bridge.value(0)
            }),
            @bridge.value(1),
          ),
        )
        |> ignore
        return @bridge.value(true)
      }),
    ),
  ])
  @bridge.object([
    ("loadTraffic", v_load_traffic.val),
    ("prepare", v_prepare.val),
    ("draw", v_draw.val),
    ("stats", v_stats),
    ("layers", v_layers),
  ])
}
