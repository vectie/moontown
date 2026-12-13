///|
/// src/ui/landmark-studio/web/town-camera.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_viewport : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_for_canvas : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_snapshots : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_new_id : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_entry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_restoring : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_save_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_push_map : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_restore_camera : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_after_gesture : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_is_town_spatial_route : Ref[@bridge.V] = Ref(@bridge.missing)
  // Use its projected coordinates directly for both display and picking.
  v_viewport.val = @bridge.value((v_width : @bridge.V, v_height : @bridge.V) => {
    return @bridge.object([
      ("w", v_width),
      ("h", v_height),
      ("height", v_height),
      ("shear", @bridge.value(0)),
      ("offset", @bridge.value(0)),
      (
        "screenY",
        @bridge.value((_v__x : @bridge.V, v_y : @bridge.V) => { return v_y }),
      ),
      (
        "localY",
        @bridge.value((_v__x : @bridge.V, v_y : @bridge.V) => { return v_y }),
      ),
    ])
  })
  v_for_canvas.val = @bridge.value((v_canvas : @bridge.V) => {
    let v_w : @bridge.V = @bridge.get(v_canvas, "clientWidth")
    let v_h : @bridge.V = @bridge.get(v_canvas, "clientHeight")
    let v_previous : @bridge.V = @bridge.get(v_canvas, "townProjection")
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(v_previous, () => {
            @bridge.value(@bridge.equal(@bridge.get(v_previous, "w"), v_w))
          }),
          () => {
            @bridge.value(@bridge.equal(@bridge.get(v_previous, "height"), v_h))
          },
        ),
      ) {
      return v_previous
    }
    return @bridge.put(
      v_canvas,
      "townProjection",
      @bridge.invoke(v_viewport.val, [v_w, v_h]),
    )
  })
  v_current_camera.val = @bridge.value(() => {
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyCamera",
    )
    return if @bridge.truth(
        @bridge.and_then(@bridge.invoke(v_valid.val, [v_c]), () => {
          @bridge.get(v_c, "livingRoom")
        }),
      ) {
      @bridge.object([
        ("x", @bridge.get(v_c, "x")),
        ("y", @bridge.get(v_c, "y")),
        ("z", @bridge.get(v_c, "z")),
        (
          "follow",
          @bridge.value(
            !@bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_c, "streetFollow"))),
            ),
          ),
        ),
        (
          "presetWidth",
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(@bridge.get(v_c, "streetFollow"), () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(v_c, "streetOverview")),
                  )
                }),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_c, "z"),
                      @bridge.get(v_c, "streetInitialZoom"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.get(v_c, "streetInitialWidth")
          } else {
            @bridge.missing
          },
        ),
      ])
    } else {
      @bridge.null_value
    }
  })
  v_save_camera.val = @bridge.value(() => {
    let v_c : @bridge.V = @bridge.invoke(v_current_camera.val, [])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_c)), () => {
            v_restoring.val
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                v_entry.val,
                @bridge.get(
                  @bridge.get(@bridge.global("history"), "state"),
                  "townEntry",
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    @bridge.call(v_snapshots.val, "set", [v_entry.val, v_c]) |> ignore
    @bridge.call(@bridge.global("history"), "replaceState", [
      {
        let object_2576 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_2576,
          @bridge.get(@bridge.global("history"), "state"),
        ])
        |> ignore
        @bridge.put(object_2576, "townCamera", v_c) |> ignore
        object_2576
      },
      @bridge.value(""),
    ])
    |> ignore
    @bridge.missing
  })
  v_push_map.val = @bridge.value((v_url : @bridge.V, arg_1 : @bridge.V) => {
    let v_same_view : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(false)
    })
    if @bridge.truth(
        @bridge.alternative(v_restoring.val, () => {
          @bridge.and_then(@bridge.value(!@bridge.truth(v_same_view)), () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.construct(@bridge.global("URL"), [
                    v_url,
                    @bridge.get(@bridge.global("location"), "href"),
                  ]),
                  "href",
                ),
                @bridge.get(@bridge.global("location"), "href"),
              ),
            )
          })
        }),
      ) {
      return @bridge.missing
    }
    @bridge.invoke(v_save_camera.val, []) |> ignore
    ({
      v_entry.val = @bridge.invoke(v_new_id.val, [])
      v_entry.val
    })
    |> ignore
    @bridge.call(@bridge.global("history"), "pushState", [
      {
        let object_2835 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [
          object_2835,
          @bridge.get(@bridge.global("history"), "state"),
        ])
        |> ignore
        @bridge.put(object_2835, "townEntry", v_entry.val) |> ignore
        @bridge.put(object_2835, "townCamera", @bridge.null_value) |> ignore
        @bridge.put(object_2835, "townViewerFrom", @bridge.value(false))
        |> ignore
        object_2835
      },
      @bridge.value(""),
      v_url,
    ])
    |> ignore
    @bridge.missing
  })
  v_restore_camera.val = @bridge.value(() => {
    let v_saved : @bridge.V = @bridge.alternative(
      @bridge.call(v_snapshots.val, "get", [v_entry.val]),
      () => {
        @bridge.get(
          @bridge.get(@bridge.global("history"), "state"),
          "townCamera",
        )
      },
    )
    let v_c : @bridge.V = @bridge.get(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyCamera",
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.invoke(v_valid.val, [v_saved]))),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_c, "livingRoom"))),
        ),
      ) {
      return @bridge.value(false)
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(@bridge.get(v_saved, "presetWidth"), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_saved, "presetWidth"),
                @bridge.get(v_c, "streetInitialWidth"),
              ),
            )
          }),
          () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_c, "streetOverview")))
          },
        ),
      ) {
      return @bridge.value(false)
    }
    @bridge.remove(v_c, "streetTransition") |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      v_c,
      @bridge.object([
        ("x", @bridge.get(v_saved, "x")),
        ("y", @bridge.get(v_saved, "y")),
        ("z", @bridge.get(v_saved, "z")),
        ("streetFollow", @bridge.get(v_saved, "follow")),
      ]),
    ])
    |> ignore
    @bridge.method_if(
      @bridge.global("globalThis"),
      "__moontownGoldenValleyRender",
      [@bridge.value("history")],
    )
    |> ignore
    return @bridge.value(true)
  })
  v_after_gesture.val = @bridge.value((v_event : @bridge.V) => {
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(@bridge.get(v_event, "target"), "id"),
              @bridge.value("energy-valley-canvas"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
                  @bridge.value(
                    ".street-world-entry, .street-art-preview, .town-landmark-pins button",
                  ),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    @bridge.invoke(@bridge.global("clearTimeout"), [v_pending.val]) |> ignore
    ({
      v_pending.val = @bridge.invoke(@bridge.global("setTimeout"), [
        v_save_camera.val,
        @bridge.value(120),
      ])
      v_pending.val
    })
    |> ignore
    @bridge.missing
  })
  v_is_town_spatial_route.val = @bridge.value((v_route : @bridge.V) => {
    let v_params : @bridge.V = @bridge.get(v_route, "searchParams")
    return @bridge.and_then(
      @bridge.value(
        !@bridge.equal(
          @bridge.call(v_params, "get", [@bridge.value("community")]),
          @bridge.value("1"),
        ),
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.list([
                @bridge.value("request"),
                @bridge.value("area"),
                @bridge.value("panel"),
                @bridge.value("edit"),
                @bridge.value("registration-review"),
              ]),
              "some",
              [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.call(v_params, "has", [v_key])
                }),
              ],
            ),
          ),
        )
      },
    )
  })
  let v_compact : @bridge.V = @bridge.alternative(
    @bridge.alternative(
      @bridge.and_then(
        @bridge.value(
          @bridge.compare(
            @bridge.get(@bridge.global("navigator"), "deviceMemory"),
            @bridge.value(0),
            ">",
          ),
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.global("navigator"), "deviceMemory"),
              @bridge.value(4),
              "<=",
            ),
          )
        },
      ),
      () => {
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("RK3588|rockchip"),
            @bridge.value("i"),
          ]),
          "test",
          [@bridge.get(@bridge.global("navigator"), "userAgent")],
        )
      },
    ),
    () => {
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.global("navigator"), "deviceMemory"),
            ),
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("linux.*(?:aarch64|armv8)"),
                @bridge.value("i"),
              ]),
              "test",
              [@bridge.get(@bridge.global("navigator"), "userAgent")],
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.global("navigator"), "hardwareConcurrency"),
              @bridge.value(8),
              "<=",
            ),
          )
        },
      )
    },
  )
  @bridge.put(
    @bridge.global("globalThis"),
    "__townDisplay",
    @bridge.object([("compact", v_compact), ("forCanvas", v_for_canvas.val)]),
  )
  |> ignore
  v_url.val = @bridge.construct(@bridge.global("URL"), [
    @bridge.get(@bridge.global("location"), "href"),
  ])
  let v_view : @bridge.V = @bridge.call(
    @bridge.get(v_url.val, "searchParams"),
    "get",
    [@bridge.value("view")],
  )
  if @bridge.truth(
      @bridge.alternative(
        @bridge.value(@bridge.equal(v_view, @bridge.value("region"))),
        () => {
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_view, @bridge.value("town"))),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("area"),
                      @bridge.value("panel"),
                      @bridge.value("layer"),
                      @bridge.value("edit"),
                      @bridge.value("request"),
                      @bridge.value("registration-review"),
                    ]),
                    "some",
                    [
                      @bridge.value((v_k : @bridge.V) => {
                        @bridge.call(
                          @bridge.get(v_url.val, "searchParams"),
                          "has",
                          [v_k],
                        )
                      }),
                    ],
                  ),
                ),
              )
            },
          )
        },
      ),
    ) {
    @bridge.call(@bridge.get(v_url.val, "searchParams"), "set", [
      @bridge.value("view"),
      @bridge.value("overview"),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(@bridge.equal(v_view, @bridge.value("region"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.get(v_url.val, "searchParams"), "has", [
                  @bridge.value("district"),
                ]),
              ),
            )
          },
        ),
      ) {
      @bridge.call(@bridge.get(v_url.val, "searchParams"), "set", [
        @bridge.value("projects"),
        @bridge.value("1"),
      ])
      |> ignore
    }
    @bridge.call(@bridge.global("history"), "replaceState", [
      @bridge.get(@bridge.global("history"), "state"),
      @bridge.value(""),
      v_url.val,
    ])
    |> ignore
  }
  v_valid.val = @bridge.value((v_c : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(v_c, () => {
        @bridge.call(
          @bridge.list([
            @bridge.get(v_c, "x"),
            @bridge.get(v_c, "y"),
            @bridge.get(v_c, "z"),
          ]),
          "every",
          [@bridge.get(@bridge.global("Number"), "isFinite")],
        )
      }),
      () => {
        @bridge.value(
          @bridge.compare(@bridge.get(v_c, "z"), @bridge.value(0), ">"),
        )
      },
    )
  })
  v_snapshots.val = @bridge.construct(@bridge.global("Map"), [])
  v_new_id.val = @bridge.value(() => {
    @bridge.alternative(
      @bridge.method_if(@bridge.global("crypto"), "randomUUID", []),
      () => {
        @bridge.invoke(@bridge.global("String"), [
          @bridge.add(
            @bridge.get(@bridge.global("performance"), "timeOrigin"),
            @bridge.call(@bridge.global("performance"), "now", []),
          ),
        ])
      },
    )
  })
  v_entry.val = @bridge.alternative(
    @bridge.get(@bridge.get(@bridge.global("history"), "state"), "townEntry"),
    () => @bridge.invoke(v_new_id.val, []),
  )
  v_restoring.val = @bridge.value(false)
  @bridge.call(@bridge.global("history"), "replaceState", [
    {
      let object_1871 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_1871,
        @bridge.get(@bridge.global("history"), "state"),
      ])
      |> ignore
      @bridge.put(object_1871, "townEntry", v_entry.val) |> ignore
      object_1871
    },
    @bridge.value(""),
  ])
  |> ignore
  let v_surface_key : @bridge.V = @bridge.value((v_target : @bridge.V) => {
    @bridge.call(
      @bridge.call(
        @bridge.list([
          @bridge.value("request"),
          @bridge.value("layer"),
          @bridge.value("area"),
          @bridge.value("building"),
        ]),
        "map",
        [
          @bridge.value((v_k : @bridge.V) => {
            @bridge.alternative(
              @bridge.call(@bridge.get(v_target, "searchParams"), "get", [v_k]),
              () => @bridge.value(""),
            )
          }),
        ],
      ),
      "join",
      [@bridge.value("|")],
    )
  })
  let mut v_active_route : @bridge.V = v_url.val
  let mut v_writing_surface : @bridge.V = @bridge.value(false)
  @bridge.put(
    @bridge.get(@bridge.global("globalThis"), "__townDisplay"),
    "writeRoute",
    @bridge.value((v_target : @bridge.V) => {
      if @bridge.truth(
          @bridge.alternative(v_restoring.val, () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_target, "href"),
                @bridge.get(@bridge.global("location"), "href"),
              ),
            )
          }),
        ) {
        return @bridge.missing
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                !@bridge.equal(
                  @bridge.invoke(v_surface_key, [v_target]),
                  @bridge.invoke(v_surface_key, [v_active_route]),
                ),
              ),
              () => @bridge.value(!@bridge.truth(v_writing_surface)),
            ),
            () => {
              @bridge.get(
                @bridge.call(@bridge.global("document"), "querySelector", [
                  @bridge.value("#app"),
                ]),
                "firstChild",
              )
            },
          ),
        ) {
        let v_camera : @bridge.V = @bridge.alternative(
          @bridge.invoke(v_current_camera.val, []),
          () => {
            @bridge.get(
              @bridge.get(@bridge.global("history"), "state"),
              "townCamera",
            )
          },
        )
        @bridge.invoke(v_push_map.val, [v_target]) |> ignore
        if @bridge.truth(v_camera) {
          @bridge.call(@bridge.global("history"), "replaceState", [
            {
              let object_3605 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_3605,
                @bridge.get(@bridge.global("history"), "state"),
              ])
              |> ignore
              @bridge.put(object_3605, "townCamera", v_camera) |> ignore
              object_3605
            },
            @bridge.value(""),
            v_target,
          ])
          |> ignore
        }
        ({
          v_writing_surface = @bridge.value(true)
          v_writing_surface
        })
        |> ignore
        @bridge.invoke(@bridge.global("queueMicrotask"), [
          @bridge.value(() => {
            ({
              v_writing_surface = @bridge.value(false)
              v_writing_surface
            })
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
      } else {
        @bridge.call(@bridge.global("history"), "replaceState", [
          @bridge.get(@bridge.global("history"), "state"),
          @bridge.value(""),
          v_target,
        ])
        |> ignore
      }
      ({
        v_active_route = v_target
        v_active_route
      })
      |> ignore
      @bridge.missing
    }),
  )
  |> ignore
  v_pending.val = @bridge.missing
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("wheel"),
    v_after_gesture.val,
    @bridge.object([
      ("passive", @bridge.value(true)),
      ("capture", @bridge.value(true)),
    ]),
  ])
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("pointerup"),
    v_after_gesture.val,
    @bridge.value(true),
  ])
  |> ignore
  @bridge.invoke(@bridge.global("addEventListener"), [
    @bridge.value("pagehide"),
    v_save_camera.val,
  ])
  |> ignore
  @bridge.call(@bridge.global("document"), "addEventListener", [
    @bridge.value("click"),
    @bridge.value((v_event : @bridge.V) => {
      let v_recenter : @bridge.V = @bridge.method_if(
        @bridge.get(v_event, "target"),
        "closest",
        [@bridge.value(".street-recenter")],
      )
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_recenter)), () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.method_if(@bridge.get(v_event, "target"), "closest", [
                  @bridge.value("#street-overview"),
                ]),
              ),
            )
          }),
        ) {
        return @bridge.missing
      }
      let v_u : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        @bridge.get(@bridge.global("location"), "href"),
      ])
      @bridge.call(@bridge.get(v_u, "searchParams"), "set", [
        @bridge.value("view"),
        if @bridge.truth(
            @bridge.alternative(v_recenter, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.call(
                    @bridge.call(@bridge.global("document"), "getElementById", [
                      @bridge.value("street-overview"),
                    ]),
                    "getAttribute",
                    [@bridge.value("aria-pressed")],
                  ),
                  @bridge.value("true"),
                ),
              )
            }),
          ) {
          @bridge.value("living-room")
        } else {
          @bridge.value("overview")
        },
      ])
      |> ignore
      for
        item_5258 in @bridge.entries(
          @bridge.list([
            @bridge.value("road"),
            @bridge.value("district"),
            @bridge.value("projects"),
            @bridge.value("landmarks"),
          ]),
        ) {
        let v_key : @bridge.V = item_5258
        @bridge.call(@bridge.get(v_u, "searchParams"), "delete", [v_key])
        |> ignore
      }
      @bridge.invoke(v_push_map.val, [
        v_u,
        @bridge.value(!@bridge.truth(@bridge.value(!@bridge.truth(v_recenter)))),
      ])
      |> ignore
      @bridge.missing
    }),
    @bridge.value(true),
  ])
  |> ignore
  let mut v_restore_generation : @bridge.V = @bridge.value(0)
  let mut v_requested_overview : @bridge.V = @bridge.value(false)
  @bridge.invoke(@bridge.global("addEventListener"), [
    @bridge.value("popstate"),
    @bridge.value(() => {
      let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_generation : @bridge.V = {
        v_restore_generation = @bridge.add(
          v_restore_generation,
          @bridge.value(1),
        )
        v_restore_generation
      }
      let v_button : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "getElementById",
        [@bridge.value("street-overview")],
      )
      let v_target : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        @bridge.get(@bridge.global("location"), "href"),
      ])
      @bridge.invoke(@bridge.global("clearTimeout"), [v_pending.val]) |> ignore
      let v_leaving : @bridge.V = @bridge.invoke(v_current_camera.val, [])
      if @bridge.truth(
          @bridge.and_then(v_leaving, () => {
            @bridge.value(!@bridge.truth(v_restoring.val))
          }),
        ) {
        @bridge.call(v_snapshots.val, "set", [v_entry.val, v_leaving]) |> ignore
      }
      v_state.val = @bridge.get(@bridge.global("history"), "state")
      ({
        v_entry.val = @bridge.alternative(
          @bridge.get(v_state.val, "townEntry"),
          () => @bridge.invoke(v_new_id.val, []),
        )
        v_entry.val
      })
      |> ignore
      let v_changed_surface : @bridge.V = @bridge.value(
        !@bridge.equal(
          @bridge.invoke(v_surface_key, [v_target]),
          @bridge.invoke(v_surface_key, [v_active_route]),
        ),
      )
      let v_deliver : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moonTownSpaceDeliver",
      )
      let v_restore_spatial : @bridge.V = @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(v_deliver)),
                @bridge.value("function"),
              ),
            ),
            () => @bridge.invoke(v_is_town_spatial_route.val, [v_active_route]),
          ),
          () => @bridge.invoke(v_is_town_spatial_route.val, [v_target]),
        ),
        () => {
          @bridge.alternative(
            @bridge.call(@bridge.get(v_active_route, "searchParams"), "has", [
              @bridge.value("layer"),
            ]),
            () => {
              @bridge.call(@bridge.get(v_target, "searchParams"), "has", [
                @bridge.value("layer"),
              ])
            },
          )
        },
      )
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_restore_spatial)), () => {
            @bridge.alternative(v_changed_surface, () => {
              @bridge.value(!@bridge.truth(v_button))
            })
          }),
        ) {
        @bridge.call(@bridge.global("location"), "reload", []) |> ignore
        return @bridge.missing
      }
      ({
        v_active_route = v_target
        v_active_route
      })
      |> ignore
      let v_overview : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.call(@bridge.get(v_target, "searchParams"), "get", [
            @bridge.value("view"),
          ]),
          @bridge.value("overview"),
        ),
      )
      let v_previous : @bridge.V = if @bridge.truth(v_restoring.val) {
        v_requested_overview
      } else {
        @bridge.value(
          @bridge.equal(
            @bridge.method_if(v_button, "getAttribute", [
              @bridge.value("aria-pressed"),
            ]),
            @bridge.value("true"),
          ),
        )
      }
      ({
        v_requested_overview = v_overview
        v_requested_overview
      })
      |> ignore
      ({
        v_restoring.val = @bridge.value(true)
        v_restoring.val
      })
      |> ignore
      if @bridge.truth(v_restore_spatial) {
        @bridge.invoke(v_deliver, [@bridge.value("restore-history")]) |> ignore
      } else if @bridge.truth(
          @bridge.value(!@bridge.equal(v_previous, v_overview)),
        ) {
        @bridge.call(v_button, "click", []) |> ignore
      }
      @bridge.invoke(@bridge.global("requestAnimationFrame"), [
        @bridge.value(() => {
          @bridge.invoke(@bridge.global("requestAnimationFrame"), [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(v_generation, v_restore_generation),
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.call(@bridge.global("history"), "replaceState", [
                v_state.val,
                @bridge.value(""),
                v_target,
              ])
              |> ignore
              if @bridge.truth(
                  @bridge.call(@bridge.global("document"), "getElementById", [
                    @bridge.value("energy-valley-canvas"),
                  ]),
                ) {
                @bridge.invoke(@bridge.global("dispatchEvent"), [
                  @bridge.construct(@bridge.global("Event"), [
                    @bridge.value("town-map-route"),
                  ]),
                ])
                |> ignore
                @bridge.invoke(v_restore_camera.val, []) |> ignore
              }
              ({
                v_restoring.val = @bridge.value(false)
                v_restoring.val
              })
              |> ignore
              @bridge.missing
            }),
          ])
        }),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([
    ("viewport", v_viewport.val),
    ("compact", v_compact),
    ("forCanvas", v_for_canvas.val),
    ("saveCamera", v_save_camera.val),
    ("pushMap", v_push_map.val),
    ("restoreCamera", v_restore_camera.val),
  ])
}
