///|
test "spring civic renderer binds all sixteen verified modular cutouts" {
  for
    module_key in [
      "resident-twins", "contest-express", "research-ai-agents", "social-square",
      "ai-garden", "physical-bridge", "town-shell", "policy-hall", "vitality-tower",
      "story-radar", "talent-avenue", "valley-market", "research-embodied-robotics",
      "research-opc", "research-llm-training", "research-ai-hardware",
    ] {
    let path = golden_spring_civic_building_asset_path(Some(module_key)).unwrap()
    assert_eq(
      path,
      "/tilemap/buildings/moontown-spring-civic-v1/\{module_key}.png",
    )
  }
  assert_eq(
    golden_spring_civic_building_asset_path(Some("book-town-shell")),
    Some("/tilemap/buildings/moontown-spring-civic-v1/town-shell.png"),
  )
  assert_eq(
    golden_spring_civic_building_asset_path(Some("wenyu-ai-garden")),
    Some("/tilemap/buildings/moontown-spring-civic-v1/ai-garden.png"),
  )
  assert_eq(
    golden_spring_civic_building_asset_path(Some("vitality-dashboard")),
    Some("/tilemap/buildings/moontown-spring-civic-v1/vitality-tower.png"),
  )
  assert_eq(
    golden_spring_civic_building_asset_path(Some("wenyu-broadcast-tower")),
    Some("/tilemap/buildings/moontown-spring-civic-v1/story-radar.png"),
  )
  assert_eq(
    golden_spring_civic_building_asset_path(Some("unknown-module")),
    None,
  )
  assert_eq(golden_spring_civic_building_asset_path(None), None)
  assert_true(
    (golden_spring_civic_building_top_y(400.0, 8.0, 6.0, 0.5) -
    186.66666666666666).abs() <
    0.000001,
  )
}

///|
test "spring authored sprite visibility uses square anchor and overscan bounds" {
  // (4 + 4) * 32 / 0.84 * 0.5 = 152.381 CSS px. With 32 px
  // overscan, the horizontal reach is 108.191 px; vertical reach is
  // 153.905 px up and 62.476 px down.
  assert_true(
    golden_spring_building_asset_visible(400.0, 300.0, 4.0, 4.0, 0.5, 800, 600),
  )
  assert_true(
    golden_spring_building_asset_visible(
      -108.19047619047619, 300.0, 4.0, 4.0, 0.5, 800, 600,
    ),
  )
  assert_true(
    !golden_spring_building_asset_visible(
      -108.191, 300.0, 4.0, 4.0, 0.5, 800, 600,
    ),
  )
  assert_true(
    golden_spring_building_asset_visible(
      908.1904761904761, 300.0, 4.0, 4.0, 0.5, 800, 600,
    ),
  )
  assert_true(
    !golden_spring_building_asset_visible(
      908.191, 300.0, 4.0, 4.0, 0.5, 800, 600,
    ),
  )
  assert_true(
    golden_spring_building_asset_visible(
      400.0, -62.476190476190474, 4.0, 4.0, 0.5, 800, 600,
    ),
  )
  assert_true(
    !golden_spring_building_asset_visible(
      400.0, -62.477, 4.0, 4.0, 0.5, 800, 600,
    ),
  )
  assert_true(
    golden_spring_building_asset_visible(
      400.0, 753.9047619047619, 4.0, 4.0, 0.5, 800, 600,
    ),
  )
  assert_true(
    !golden_spring_building_asset_visible(
      400.0, 753.905, 4.0, 4.0, 0.5, 800, 600,
    ),
  )
  assert_true(
    !golden_spring_building_asset_visible(400.0, 300.0, 4.0, 4.0, 0.0, 800, 600),
  )
  assert_true(
    !golden_spring_building_asset_visible(400.0, 300.0, 4.0, 4.0, 0.5, 0, 600),
  )
}

///|
test "live procedural map caps persistent work-status pins at three" {
  let selected = golden_status_pin_indices(
    [
      "running", "blocked", "assigned", "failed", "waiting_review", "completed",
      "blocked",
    ],
    ["0", "1", "2", "3", "4", "5", "6"],
  )
  assert_eq(selected, [1, 6, 3])
  assert_eq(
    golden_status_pin_indices(["running", "running", "running", "running"], [
      "5", "0", "3", "2",
    ]),
    [1, 3, 2],
  )
  assert_eq(golden_status_pin_indices(["", "completed"], ["0", "1"]), [1])
}

///|
fn install_spring_civic_asset_cache_fixture() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_loading : @bridge.V = {
          let object_26 = @bridge.object([])
          @bridge.put(object_26, "onload", @bridge.value(() => @bridge.missing))
          |> ignore
          @bridge.put(
            object_26,
            "onerror",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          @bridge.put(object_26, "removed", @bridge.value(false)) |> ignore
          @bridge.put(
            object_26,
            "removeAttribute",
            @bridge.value((v_name : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_name, @bridge.value("src"))),
                ) {
                @bridge.put(object_26, "removed", @bridge.value(true)) |> ignore
              }
              @bridge.missing
            }),
          )
          |> ignore
          object_26
        }
        let v_ready : @bridge.V = {
          let object_186 = @bridge.object([])
          @bridge.put(
            object_186,
            "onload",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          @bridge.put(
            object_186,
            "onerror",
            @bridge.value(() => @bridge.missing),
          )
          |> ignore
          @bridge.put(object_186, "removed", @bridge.value(false)) |> ignore
          @bridge.put(
            object_186,
            "removeAttribute",
            @bridge.value((v_name : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_name, @bridge.value("src"))),
                ) {
                @bridge.put(object_186, "removed", @bridge.value(true))
                |> ignore
              }
              @bridge.missing
            }),
          )
          |> ignore
          object_186
        }
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpringCivicAssetTestImages",
          @bridge.object([("loading", v_loading), ("ready", v_ready)]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssets",
          @bridge.construct(@bridge.global("Map"), [
            @bridge.list([
              @bridge.list([
                @bridge.value("loading.png"),
                @bridge.object([
                  ("image", v_loading),
                  ("state", @bridge.value("loading")),
                ]),
              ]),
              @bridge.list([
                @bridge.value("ready.png"),
                @bridge.object([
                  ("image", v_ready),
                  ("state", @bridge.value("ready")),
                ]),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssetClock",
          @bridge.value(7),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssetFrame",
          @bridge.object([
            ("id", @bridge.value(3)),
            ("active", @bridge.value(true)),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssetRepaint",
          @bridge.object([
            ("pending", @bridge.value(false)),
            ("raf", @bridge.value(0)),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn spring_civic_asset_cache_fixture_released() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicAssetTestImages",
      )
      let v_released : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.global("globalThis"),
                              "__moontownSpringCivicBuildingAssets",
                            ),
                          ),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.get(
                                  @bridge.get(
                                    @bridge.global("Object"),
                                    "prototype",
                                  ),
                                  "hasOwnProperty",
                                ),
                                "call",
                                [
                                  @bridge.global("globalThis"),
                                  @bridge.value(
                                    "__moontownSpringCivicBuildingAssetClock",
                                  ),
                                ],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.global("globalThis"),
                              "__moontownSpringCivicBuildingAssetFrame",
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.global("globalThis"),
                            "__moontownSpringCivicBuildingAssetRepaint",
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_fixture, "loading"), "onload"),
                        @bridge.null_value,
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_fixture, "loading"), "onerror"),
                      @bridge.null_value,
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_fixture, "loading"), "removed"),
                    @bridge.value(true),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_fixture, "ready"), "onload"),
                  @bridge.null_value,
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_fixture, "ready"), "onerror"),
                @bridge.null_value,
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_fixture, "ready"), "removed"),
              @bridge.value(false),
            ),
          )
        },
      )
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicAssetTestImages",
      )
      |> ignore
      return @bridge.invoke(@bridge.global("Boolean"), [v_released])
    }),
    [],
  ).cast()
}

///|
test "spring civic image cache releases listeners and loading requests" {
  install_spring_civic_asset_cache_fixture()
  golden_release_spring_civic_building_assets()
  assert_true(spring_civic_asset_cache_fixture_released())
}

///|
fn install_spring_asset_frame_overflow_fixture() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssetFrame",
          @bridge.object([
            ("id", @bridge.get(@bridge.global("Number"), "MAX_SAFE_INTEGER")),
            ("active", @bridge.value(false)),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn spring_asset_frame_overflow_fixture_reset() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_frame : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetFrame",
      )
      return @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(@bridge.get(v_frame, "id"), @bridge.value(1)),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_frame, "active"),
                @bridge.value(false),
              ),
            )
          },
        ),
      ])
    }),
    [],
  ).cast()
}

///|
test "spring asset frame id resets before unsafe integer overflow" {
  install_spring_asset_frame_overflow_fixture()
  golden_begin_spring_civic_building_asset_frame()
  golden_end_spring_civic_building_asset_frame()
  let reset = spring_asset_frame_overflow_fixture_reset()
  golden_release_spring_civic_building_assets()
  assert_true(reset)
}

///|
fn install_spring_building_asset_lru_fixture(
  oldest_state : String,
) -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value((v_oldest_state : @bridge.V) => {
      let v_make_image : @bridge.V = @bridge.value(() => {
        let object_46 = @bridge.object([])
        @bridge.put(object_46, "onload", @bridge.value(() => @bridge.missing))
        |> ignore
        @bridge.put(object_46, "onerror", @bridge.value(() => @bridge.missing))
        |> ignore
        @bridge.put(object_46, "removed", @bridge.value(false)) |> ignore
        @bridge.put(
          object_46,
          "removeAttribute",
          @bridge.value((v_name : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(@bridge.equal(v_name, @bridge.value("src"))),
              ) {
              @bridge.put(object_46, "removed", @bridge.value(true)) |> ignore
            }
            @bridge.missing
          }),
        )
        |> ignore
        object_46
      })
      let v_keep_alive_image : @bridge.V = @bridge.invoke(v_make_image, [])
      let v_victim_image : @bridge.V = @bridge.invoke(v_make_image, [])
      let v_keep_alive_record : @bridge.V = @bridge.object([
        ("image", v_keep_alive_image),
        ("state", @bridge.value("error")),
        ("lastUsed", @bridge.value(0)),
      ])
      let v_victim_record : @bridge.V = @bridge.object([
        ("image", v_victim_image),
        ("state", v_oldest_state),
        ("lastUsed", @bridge.value(1)),
      ])
      let v_records : @bridge.V = @bridge.list([
        @bridge.list([@bridge.value("keep-alive.png"), v_keep_alive_record]),
        @bridge.list([@bridge.value("victim.png"), v_victim_record]),
      ])
      {
        let mut v_index : @bridge.V = @bridge.value(2)
        let mut first_558 = true
        while true {
          if first_558 {
            first_558 = false
          } else {
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(48), "<")),
            ) {
            break
          }
          @bridge.call(v_records, "push", [
            @bridge.list([
              @bridge.value("known-" + @bridge.text(v_index) + ".png"),
              @bridge.object([
                ("image", @bridge.invoke(v_make_image, [])),
                ("state", @bridge.value("error")),
                ("lastUsed", v_index),
              ]),
            ]),
          ])
          |> ignore
        }
      }
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
        @bridge.construct(@bridge.global("Map"), [v_records]),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetClock",
        @bridge.value(48),
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetFrame",
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetRepaint",
      )
      |> ignore
      let v_had_image : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.global("Object"), "prototype"),
          "hasOwnProperty",
        ),
        "call",
        [@bridge.global("globalThis"), @bridge.value("Image")],
      )
      let v_previous_image : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "Image",
      )
      let mut v_constructed : @bridge.V = @bridge.value(0)
      @bridge.put(
        @bridge.global("globalThis"),
        "Image",
        image_stub(context_1142 => {
          @bridge.value(() => {
            ({
              v_constructed = @bridge.add(v_constructed, @bridge.value(1))
              v_constructed
            })
            |> ignore
            @bridge.put(context_1142, "naturalWidth", @bridge.value(0))
            |> ignore
            @bridge.put(context_1142, "naturalHeight", @bridge.value(0))
            |> ignore
            @bridge.put(context_1142, "removed", @bridge.value(false)) |> ignore
            @bridge.put(
              context_1142,
              "removeAttribute",
              @bridge.value((v_name : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_name, @bridge.value("src"))),
                  ) {
                  @bridge.put(context_1142, "removed", @bridge.value(true))
                  |> ignore
                }
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringAssetLruFixture",
        @bridge.object([
          ("constructed", @bridge.value(() => { return v_constructed })),
          ("hadImage", v_had_image),
          ("previousImage", v_previous_image),
          ("keepAliveRecord", v_keep_alive_record),
          ("victimImage", v_victim_image),
          ("victimRecord", v_victim_record),
        ]),
      )
      |> ignore
      return @bridge.object([])
    }),
    [@bridge.value(oldest_state)],
  ).cast()
}

///|
fn spring_building_asset_lru_fixture_evicted() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetLruFixture",
      )
      let v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
      )
      let v_replacement : @bridge.V = @bridge.method_if(v_cache, "get", [
        @bridge.value("replacement.png"),
      ])
      let v_evicted : @bridge.V = @bridge.and_then(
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
                              @bridge.get(v_cache, "size"),
                              @bridge.value(48),
                            ),
                          ),
                          () => {
                            @bridge.call(v_cache, "has", [
                              @bridge.value("keep-alive.png"),
                            ])
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(v_cache, "has", [
                                @bridge.value("victim.png"),
                              ]),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_replacement, "state"),
                            @bridge.value("loading"),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_replacement, "lastUsed"),
                          @bridge.value(50),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_fixture, "keepAliveRecord"),
                          "lastUsed",
                        ),
                        @bridge.value(49),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.method_if(v_fixture, "constructed", []),
                      @bridge.value(1),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_fixture, "victimRecord"), "image"),
                    @bridge.null_value,
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_fixture, "victimImage"), "onload"),
                  @bridge.null_value,
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_fixture, "victimImage"), "onerror"),
                @bridge.null_value,
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_fixture, "victimImage"), "removed"),
              @bridge.value(false),
            ),
          )
        },
      )
      if @bridge.truth(@bridge.get(v_fixture, "hadImage")) {
        @bridge.put(
          @bridge.global("globalThis"),
          "Image",
          @bridge.get(v_fixture, "previousImage"),
        )
        |> ignore
      } else {
        @bridge.remove(@bridge.global("globalThis"), "Image") |> ignore
      }
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringAssetLruFixture",
      )
      |> ignore
      return @bridge.invoke(@bridge.global("Boolean"), [v_evicted])
    }),
    [],
  ).cast()
}

///|
test "spring building image cache evicts the oldest ready or error record" {
  for oldest_state in ["ready", "error"] {
    let context = install_spring_building_asset_lru_fixture(oldest_state)
    let touched_falls_back = !golden_draw_spring_civic_building_asset(
      context, "keep-alive.png", 0.0, 0.0, 1.0, 1.0, 1.0, false,
    )
    let replacement_falls_back = !golden_draw_spring_civic_building_asset(
      context, "replacement.png", 0.0, 0.0, 1.0, 1.0, 1.0, false,
    )
    let evicted = spring_building_asset_lru_fixture_evicted()
    golden_release_spring_civic_building_assets()
    assert_true(touched_falls_back)
    assert_true(replacement_falls_back)
    assert_true(evicted)
  }
}

///|
fn install_all_loading_spring_building_asset_cache_fixture() -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value(() => {
      let v_records : @bridge.V = @bridge.list([])
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_32 = true
        while true {
          if first_32 {
            first_32 = false
          } else {
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(48), "<")),
            ) {
            break
          }
          let v_image : @bridge.V = @bridge.object([
            ("onload", @bridge.value(() => @bridge.missing)),
            ("onerror", @bridge.value(() => @bridge.missing)),
            ("removeAttribute", @bridge.value(() => @bridge.missing)),
          ])
          @bridge.call(v_records, "push", [
            @bridge.list([
              @bridge.value("loading-" + @bridge.text(v_index) + ".png"),
              @bridge.object([
                ("image", v_image),
                ("state", @bridge.value("loading")),
                ("lastUsed", v_index),
              ]),
            ]),
          ])
          |> ignore
        }
      }
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
        @bridge.construct(@bridge.global("Map"), [v_records]),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetClock",
        @bridge.value(48),
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetFrame",
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetRepaint",
      )
      |> ignore
      let v_had_image : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.global("Object"), "prototype"),
          "hasOwnProperty",
        ),
        "call",
        [@bridge.global("globalThis"), @bridge.value("Image")],
      )
      let v_previous_image : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "Image",
      )
      let mut v_constructed : @bridge.V = @bridge.value(0)
      @bridge.put(
        @bridge.global("globalThis"),
        "Image",
        @bridge.value(() => {
          ({
            v_constructed = @bridge.add(v_constructed, @bridge.value(1))
            v_constructed
          })
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringAssetAllLoadingFixture",
        @bridge.object([
          ("constructed", @bridge.value(() => { return v_constructed })),
          ("hadImage", v_had_image),
          ("previousImage", v_previous_image),
        ]),
      )
      |> ignore
      return @bridge.object([])
    }),
    [],
  ).cast()
}

///|
fn all_loading_spring_building_asset_cache_fixture_unchanged() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetAllLoadingFixture",
      )
      let v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
      )
      let v_unchanged : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_cache, "size"), @bridge.value(48)),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_cache, "has", [
                    @bridge.value("replacement.png"),
                  ]),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.method_if(v_fixture, "constructed", []),
                @bridge.value(0),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownSpringCivicBuildingAssetClock",
              ),
              @bridge.value(49),
            ),
          )
        },
      )
      if @bridge.truth(@bridge.get(v_fixture, "hadImage")) {
        @bridge.put(
          @bridge.global("globalThis"),
          "Image",
          @bridge.get(v_fixture, "previousImage"),
        )
        |> ignore
      } else {
        @bridge.remove(@bridge.global("globalThis"), "Image") |> ignore
      }
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringAssetAllLoadingFixture",
      )
      |> ignore
      return @bridge.invoke(@bridge.global("Boolean"), [v_unchanged])
    }),
    [],
  ).cast()
}

///|
test "spring building image cache refuses a forty-ninth all-loading path" {
  let context = install_all_loading_spring_building_asset_cache_fixture()
  let refused = !golden_draw_spring_civic_building_asset(
    context, "replacement.png", 0.0, 0.0, 1.0, 1.0, 1.0, false,
  )
  let unchanged = all_loading_spring_building_asset_cache_fixture_unchanged()
  golden_release_spring_civic_building_assets()
  assert_true(refused)
  assert_true(unchanged)
}

///|
fn install_protected_spring_building_asset_cache_fixture() -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value(() => {
      let v_records : @bridge.V = @bridge.list([])
      let mut v_draws : @bridge.V = @bridge.value(0)
      {
        let mut v_index : @bridge.V = @bridge.value(0)
        let mut first_49 = true
        while true {
          if first_49 {
            first_49 = false
          } else {
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(48), "<")),
            ) {
            break
          }
          let v_image : @bridge.V = @bridge.object([
            ("naturalWidth", @bridge.value(64)),
            ("naturalHeight", @bridge.value(64)),
            ("onload", @bridge.null_value),
            ("onerror", @bridge.null_value),
            ("removeAttribute", @bridge.value(() => @bridge.missing)),
          ])
          @bridge.call(v_records, "push", [
            @bridge.list([
              @bridge.value("protected-" + @bridge.text(v_index) + ".png"),
              @bridge.object([
                ("image", v_image),
                (
                  "state",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.value(
                            @bridge.number(v_index) %
                            @bridge.number(@bridge.value(2)),
                          ),
                          @bridge.value(0),
                        ),
                      ),
                    ) {
                    @bridge.value("ready")
                  } else {
                    @bridge.value("error")
                  },
                ),
                ("lastUsed", v_index),
                ("frameId", @bridge.value(0)),
              ]),
            ]),
          ])
          |> ignore
        }
      }
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
        @bridge.construct(@bridge.global("Map"), [v_records]),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetClock",
        @bridge.value(48),
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetFrame",
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetRepaint",
      )
      |> ignore
      let v_had_image : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.global("Object"), "prototype"),
          "hasOwnProperty",
        ),
        "call",
        [@bridge.global("globalThis"), @bridge.value("Image")],
      )
      let v_previous_image : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "Image",
      )
      let mut v_constructed : @bridge.V = @bridge.value(0)
      @bridge.put(
        @bridge.global("globalThis"),
        "Image",
        @bridge.value(() => {
          ({
            v_constructed = @bridge.add(v_constructed, @bridge.value(1))
            v_constructed
          })
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringAssetProtectedFixture",
        @bridge.object([
          ("constructed", @bridge.value(() => { return v_constructed })),
          ("draws", @bridge.value(() => { return v_draws })),
          ("hadImage", v_had_image),
          ("previousImage", v_previous_image),
        ]),
      )
      |> ignore
      return @bridge.object([
        ("save", @bridge.value(() => @bridge.missing)),
        ("restore", @bridge.value(() => @bridge.missing)),
        (
          "drawImage",
          @bridge.value(() => {
            ({
              v_draws = @bridge.add(v_draws, @bridge.value(1))
              v_draws
            })
            |> ignore
            @bridge.missing
          }),
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn protected_spring_building_asset_cache_fixture_unchanged() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetProtectedFixture",
      )
      let v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
      )
      let v_frame : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetFrame",
      )
      let v_unchanged : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_cache, "size"),
                          @bridge.value(48),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.call(v_cache, "has", [
                              @bridge.value("replacement.png"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.method_if(v_fixture, "constructed", []),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.method_if(v_fixture, "draws", []),
                        @bridge.value(24),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownSpringCivicBuildingAssetClock",
                      ),
                      @bridge.value(97),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_frame, "active"),
                    @bridge.value(false),
                  ),
                )
              },
            ),
            () => {
              @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                @bridge.get(v_frame, "id"),
              ])
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(@bridge.get(v_frame, "id"), @bridge.value(0), ">"),
            )
          },
        ),
        () => {
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_cache, "values", []),
                ]),
              ]),
            ),
            "every",
            [
              @bridge.value((v_record : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "frameId"),
                    @bridge.get(v_frame, "id"),
                  ),
                )
              }),
            ],
          )
        },
      )
      if @bridge.truth(@bridge.get(v_fixture, "hadImage")) {
        @bridge.put(
          @bridge.global("globalThis"),
          "Image",
          @bridge.get(v_fixture, "previousImage"),
        )
        |> ignore
      } else {
        @bridge.remove(@bridge.global("globalThis"), "Image") |> ignore
      }
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringAssetProtectedFixture",
      )
      |> ignore
      return @bridge.invoke(@bridge.global("Boolean"), [v_unchanged])
    }),
    [],
  ).cast()
}

///|
test "spring building image cache refuses a forty-ninth frame-protected path" {
  let context = install_protected_spring_building_asset_cache_fixture()
  golden_begin_spring_civic_building_asset_frame()
  let mut ready_draws = 0
  for index in 0..<48 {
    if golden_draw_spring_civic_building_asset(
        context,
        "protected-\{index}.png",
        0.0,
        0.0,
        1.0,
        1.0,
        1.0,
        false,
      ) {
      ready_draws += 1
    }
  }
  let refused = !golden_draw_spring_civic_building_asset(
    context, "replacement.png", 0.0, 0.0, 1.0, 1.0, 1.0, false,
  )
  golden_end_spring_civic_building_asset_frame()
  let unchanged = protected_spring_building_asset_cache_fixture_unchanged()
  golden_release_spring_civic_building_assets()
  assert_eq(ready_draws, 24)
  assert_true(refused)
  assert_true(unchanged)
}

///|
fn scan_spring_building_asset_world_fixture(
  context : @dom.CanvasRenderingContext2D,
  pan : Int32,
) -> (Int32, Int32) {
  let styles = ["lowrise", "row", "block", "tower", "courtyard", "campus"]
  let mut admitted = 0
  let mut drawn = 0
  golden_begin_spring_civic_building_asset_frame()
  for index in 0..<60 {
    let sx = if index >= pan && index < pan + 48 { 100.0 } else { -500.0 }
    if golden_spring_building_asset_visible(sx, 100.0, 2.0, 2.0, 0.5, 800, 600) {
      admitted += 1
      let style = styles[index / 10]
      let asset_path = golden_spring_ambient_asset_path_for_variant(
        style,
        index % 10,
      ).unwrap()
      if golden_draw_spring_civic_building_asset(
          context, asset_path, sx, 100.0, 2.0, 2.0, 0.5, false,
        ) {
        drawn += 1
      }
    }
  }
  golden_end_spring_civic_building_asset_frame()
  (admitted, drawn)
}

///|
fn install_spring_asset_world_scan_fixture() -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value(() => {
      let v_had_image : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.global("Object"), "prototype"),
          "hasOwnProperty",
        ),
        "call",
        [@bridge.global("globalThis"), @bridge.value("Image")],
      )
      let v_previous_image : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "Image",
      )
      let v_had_raf : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.global("Object"), "prototype"),
          "hasOwnProperty",
        ),
        "call",
        [@bridge.global("globalThis"), @bridge.value("requestAnimationFrame")],
      )
      let v_previous_raf : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "requestAnimationFrame",
      )
      let v_had_cancel : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.global("Object"), "prototype"),
          "hasOwnProperty",
        ),
        "call",
        [@bridge.global("globalThis"), @bridge.value("cancelAnimationFrame")],
      )
      let v_previous_cancel : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "cancelAnimationFrame",
      )
      let v_had_render : @bridge.V = @bridge.call(
        @bridge.get(
          @bridge.get(@bridge.global("Object"), "prototype"),
          "hasOwnProperty",
        ),
        "call",
        [
          @bridge.global("globalThis"),
          @bridge.value("__moontownGoldenValleyRender"),
        ],
      )
      let v_previous_render : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownGoldenValleyRender",
      )
      let v_fixture : @bridge.V = @bridge.object([
        ("images", @bridge.list([])),
        ("rafs", @bridge.construct(@bridge.global("Map"), [])),
        ("nextRaf", @bridge.value(1)),
        ("constructed", @bridge.value(0)),
        ("draws", @bridge.value(0)),
        ("renderCalls", @bridge.value(0)),
        ("canceled", @bridge.value(0)),
        ("hadImage", v_had_image),
        ("previousImage", v_previous_image),
        ("hadRaf", v_had_raf),
        ("previousRaf", v_previous_raf),
        ("hadCancel", v_had_cancel),
        ("previousCancel", v_previous_cancel),
        ("hadRender", v_had_render),
        ("previousRender", v_previous_render),
      ])
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringAssetWorldScanFixture",
        v_fixture,
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "Image",
        image_stub(context_999 => {
          @bridge.value(() => {
            @bridge.put(
              v_fixture,
              "constructed",
              @bridge.add(
                @bridge.get(v_fixture, "constructed"),
                @bridge.value(1),
              ),
            )
            |> ignore
            @bridge.call(@bridge.get(v_fixture, "images"), "push", [context_999])
            |> ignore
            @bridge.put(context_999, "naturalWidth", @bridge.value(64))
            |> ignore
            @bridge.put(context_999, "naturalHeight", @bridge.value(64))
            |> ignore
            @bridge.put(context_999, "complete", @bridge.value(true)) |> ignore
            @bridge.put(context_999, "removed", @bridge.value(false)) |> ignore
            @bridge.put(
              context_999,
              "removeAttribute",
              @bridge.value((v_name : @bridge.V) => {
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_name, @bridge.value("src"))),
                  ) {
                  @bridge.put(context_999, "removed", @bridge.value(true))
                  |> ignore
                }
                @bridge.missing
              }),
            )
            |> ignore
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "requestAnimationFrame",
        @bridge.value((v_callback : @bridge.V) => {
          let v_id : @bridge.V = {
            let prior = @bridge.get(v_fixture, "nextRaf")
            @bridge.put(
              v_fixture,
              "nextRaf",
              @bridge.add(@bridge.get(v_fixture, "nextRaf"), @bridge.value(1)),
            )
            |> ignore
            prior
          }
          @bridge.call(@bridge.get(v_fixture, "rafs"), "set", [v_id, v_callback])
          |> ignore
          return v_id
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "cancelAnimationFrame",
        @bridge.value((v_id : @bridge.V) => {
          @bridge.put(
            v_fixture,
            "canceled",
            @bridge.add(@bridge.get(v_fixture, "canceled"), @bridge.value(1)),
          )
          |> ignore
          @bridge.call(@bridge.get(v_fixture, "rafs"), "delete", [v_id])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetClock",
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetFrame",
      )
      |> ignore
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetRepaint",
      )
      |> ignore
      return @bridge.object([
        ("save", @bridge.value(() => @bridge.missing)),
        ("restore", @bridge.value(() => @bridge.missing)),
        (
          "drawImage",
          @bridge.value(() => {
            @bridge.put(
              v_fixture,
              "draws",
              @bridge.add(@bridge.get(v_fixture, "draws"), @bridge.value(1)),
            )
            |> ignore
            @bridge.missing
          }),
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn install_spring_asset_world_scan_render(callback : () -> Unit) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_callback : @bridge.V) => {
        let v_fixture : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringAssetWorldScanFixture",
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyRender",
          @bridge.value(() => {
            @bridge.put(
              v_fixture,
              "renderCalls",
              @bridge.add(
                @bridge.get(v_fixture, "renderCalls"),
                @bridge.value(1),
              ),
            )
            |> ignore
            @bridge.invoke(v_callback, []) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(callback)],
    ),
  )
}

///|
fn complete_spring_asset_world_scan_images() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_fixture : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringAssetWorldScanFixture",
        )
        for
          item_78 in @bridge.entries(
            @bridge.call(
              @bridge.call(@bridge.get(v_fixture, "images"), "slice", []),
              "entries",
              [],
            ),
          ) {
          let group_89 : @bridge.V = item_78
          let v_index : @bridge.V = @bridge.get(group_89, "0")
          let v_image : @bridge.V = @bridge.get(group_89, "1")
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_index, @bridge.value(0))),
            ) {
            @bridge.method_if(v_image, "onerror", []) |> ignore
          } else {
            @bridge.method_if(v_image, "onload", []) |> ignore
          }
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn spring_asset_world_scan_batch_coalesced() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetWorldScanFixture",
      )
      let v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
      )
      return @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_fixture, "constructed"),
                        @bridge.value(48),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_fixture, "draws"),
                          @bridge.value(0),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_fixture, "renderCalls"),
                        @bridge.value(0),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_fixture, "rafs"), "size"),
                      @bridge.value(1),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_cache, "size"), @bridge.value(48)),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.call(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(v_cache, "values", []),
                          ]),
                        ]),
                      ),
                      "filter",
                      [
                        @bridge.value((v_record : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_record, "state"),
                              @bridge.value("ready"),
                            ),
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(47),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.call(v_cache, "values", []),
                        ]),
                      ]),
                    ),
                    "filter",
                    [
                      @bridge.value((v_record : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_record, "state"),
                            @bridge.value("error"),
                          ),
                        )
                      }),
                    ],
                  ),
                  "length",
                ),
                @bridge.value(1),
              ),
            )
          },
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn flush_spring_asset_world_scan_repaint() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_next : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_fixture : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringAssetWorldScanFixture",
        )
        v_next.val = @bridge.get(
          @bridge.call(
            @bridge.call(@bridge.get(v_fixture, "rafs"), "entries", []),
            "next",
            [],
          ),
          "value",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_next.val))) {
          return @bridge.missing
        }
        @bridge.call(@bridge.get(v_fixture, "rafs"), "delete", [
          @bridge.get(v_next.val, @bridge.text(@bridge.value(0))),
        ])
        |> ignore
        @bridge.call(v_next.val, @bridge.text(@bridge.value(1)), [
          @bridge.value(16),
        ])
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn spring_asset_world_scan_settled() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetWorldScanFixture",
      )
      let v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
      )
      return @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_fixture, "constructed"),
                        @bridge.value(48),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_fixture, "draws"),
                          @bridge.value(47),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_fixture, "renderCalls"),
                        @bridge.value(1),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_fixture, "rafs"), "size"),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_cache, "size"), @bridge.value(48)),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.call(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(v_cache, "values", []),
                          ]),
                        ]),
                      ),
                      "filter",
                      [
                        @bridge.value((v_record : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_record, "state"),
                              @bridge.value("ready"),
                            ),
                          )
                        }),
                      ],
                    ),
                    "length",
                  ),
                  @bridge.value(47),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.call(
                    @bridge.list(
                      @bridge.spread([
                        @bridge.call(@bridge.global("Array"), "from", [
                          @bridge.call(v_cache, "values", []),
                        ]),
                      ]),
                    ),
                    "filter",
                    [
                      @bridge.value((v_record : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_record, "state"),
                            @bridge.value("error"),
                          ),
                        )
                      }),
                    ],
                  ),
                  "length",
                ),
                @bridge.value(1),
              ),
            )
          },
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn spring_asset_world_scan_panned() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetWorldScanFixture",
      )
      let v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
      )
      let mut v_protected_visible_remain : @bridge.V = @bridge.value(true)
      {
        let mut v_index : @bridge.V = @bridge.value(1)
        let mut first_179 = true
        while true {
          if first_179 {
            first_179 = false
          } else {
            ({
              v_index = @bridge.add(v_index, @bridge.value(1))
              v_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(48), "<")),
            ) {
            break
          }
          let v_style : @bridge.V = @bridge.get(
            @bridge.list([
              @bridge.value("lowrise"),
              @bridge.value("row"),
              @bridge.value("block"),
              @bridge.value("tower"),
              @bridge.value("courtyard"),
              @bridge.value("campus"),
            ]),
            @bridge.text(
              @bridge.call(@bridge.global("Math"), "floor", [
                @bridge.value(
                  @bridge.number(v_index) / @bridge.number(@bridge.value(10)),
                ),
              ]),
            ),
          )
          let v_path : @bridge.V = @bridge.value(
            "/tilemap/buildings/moontown-spring-ambient-v1/" +
            @bridge.text(v_style) +
            "-" +
            @bridge.text(
              @bridge.value(
                @bridge.number(v_index) % @bridge.number(@bridge.value(10)),
              ),
            ) +
            ".webp",
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.method_if(v_cache, "has", [v_path])),
              ),
            ) {
            ({
              v_protected_visible_remain = @bridge.value(false)
              v_protected_visible_remain
            })
            |> ignore
          }
        }
      }
      return @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_fixture, "constructed"),
                      @bridge.value(49),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_fixture, "draws"),
                        @bridge.value(94),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_cache, "size"),
                      @bridge.value(48),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(v_cache, "has", [
                      @bridge.value(
                        "/tilemap/buildings/moontown-spring-ambient-v1/lowrise-0.webp",
                      ),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.call(v_cache, "has", [
                @bridge.value(
                  "/tilemap/buildings/moontown-spring-ambient-v1/courtyard-8.webp",
                ),
              ])
            },
          ),
          () => v_protected_visible_remain,
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn complete_latest_spring_asset_world_scan_image() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_fixture : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringAssetWorldScanFixture",
        )
        let v_latest : @bridge.V = @bridge.get(
          @bridge.get(v_fixture, "images"),
          @bridge.text(
            @bridge.value(
              @bridge.number(
                @bridge.get(@bridge.get(v_fixture, "images"), "length"),
              ) -
              @bridge.number(@bridge.value(1)),
            ),
          ),
        )
        @bridge.method_if(v_latest, "onload", []) |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn spring_asset_world_scan_repaint_pending() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetWorldScanFixture",
      )
      let v_repaint : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetRepaint",
      )
      return @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_fixture, "rafs"), "size"),
                @bridge.value(1),
              ),
            ),
            () => @bridge.get(v_repaint, "pending"),
          ),
          () => @bridge.get(v_repaint, "raf"),
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn spring_asset_world_scan_repaint_absorbed() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetWorldScanFixture",
      )
      let v_repaint : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetRepaint",
      )
      return @bridge.invoke(@bridge.global("Boolean"), [
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_fixture, "rafs"), "size"),
                    @bridge.value(0),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_fixture, "canceled"),
                      @bridge.value(1),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_fixture, "renderCalls"),
                    @bridge.value(1),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_repaint, "pending"),
                  @bridge.value(false),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_repaint, "raf"), @bridge.value(0)),
            )
          },
        ),
      ])
    }),
    [],
  ).cast()
}

///|
fn cleanup_spring_asset_world_scan_fixture() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fixture : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringAssetWorldScanFixture",
      )
      let v_released : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownSpringCivicBuildingAssets",
                ),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownSpringCivicBuildingAssetClock",
                  ),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownSpringCivicBuildingAssetFrame",
                ),
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownSpringCivicBuildingAssetRepaint",
              ),
            ),
          )
        },
      )
      if @bridge.truth(@bridge.get(v_fixture, "hadImage")) {
        @bridge.put(
          @bridge.global("globalThis"),
          "Image",
          @bridge.get(v_fixture, "previousImage"),
        )
        |> ignore
      } else {
        @bridge.remove(@bridge.global("globalThis"), "Image") |> ignore
      }
      if @bridge.truth(@bridge.get(v_fixture, "hadRaf")) {
        @bridge.put(
          @bridge.global("globalThis"),
          "requestAnimationFrame",
          @bridge.get(v_fixture, "previousRaf"),
        )
        |> ignore
      } else {
        @bridge.remove(@bridge.global("globalThis"), "requestAnimationFrame")
        |> ignore
      }
      if @bridge.truth(@bridge.get(v_fixture, "hadCancel")) {
        @bridge.put(
          @bridge.global("globalThis"),
          "cancelAnimationFrame",
          @bridge.get(v_fixture, "previousCancel"),
        )
        |> ignore
      } else {
        @bridge.remove(@bridge.global("globalThis"), "cancelAnimationFrame")
        |> ignore
      }
      if @bridge.truth(@bridge.get(v_fixture, "hadRender")) {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyRender",
          @bridge.get(v_fixture, "previousRender"),
        )
        |> ignore
      } else {
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownGoldenValleyRender",
        )
        |> ignore
      }
      @bridge.remove(
        @bridge.global("globalThis"),
        "__moontownSpringAssetWorldScanFixture",
      )
      |> ignore
      return @bridge.invoke(@bridge.global("Boolean"), [v_released])
    }),
    [],
  ).cast()
}

///|
test "spring asset cache settles a viewport-limited world beyond capacity" {
  let context = install_spring_asset_world_scan_fixture()
  let first_frame = scan_spring_building_asset_world_fixture(context, 0)
  install_spring_asset_world_scan_render(() => {
    let _ = scan_spring_building_asset_world_fixture(context, 0)
  })
  complete_spring_asset_world_scan_images()
  let coalesced = spring_asset_world_scan_batch_coalesced()
  flush_spring_asset_world_scan_repaint()
  let settled = spring_asset_world_scan_settled()
  let panned_frame = scan_spring_building_asset_world_fixture(context, 1)
  let panned = spring_asset_world_scan_panned()
  complete_latest_spring_asset_world_scan_image()
  let repaint_pending = spring_asset_world_scan_repaint_pending()
  golden_begin_spring_civic_building_asset_frame()
  golden_end_spring_civic_building_asset_frame()
  let repaint_absorbed = spring_asset_world_scan_repaint_absorbed()
  golden_release_spring_civic_building_assets()
  let released = cleanup_spring_asset_world_scan_fixture()
  assert_eq(first_frame, (48, 0))
  assert_true(coalesced)
  assert_true(settled)
  assert_eq(panned_frame, (48, 47))
  assert_true(panned)
  assert_true(repaint_pending)
  assert_true(repaint_absorbed)
  assert_true(released)
}

///|
/// A callable MoonBit closure has no JS constructor. Give the image mock an
/// actual construct trap and invoke its initializer with each fresh instance.
fn image_stub(bind : (@bridge.V) -> @bridge.V) -> @bridge.V {
  @bridge.factory(args => {
    let instance = @bridge.object([])
    @bridge.invoke(bind(instance), args) |> ignore
    instance
  })
}
