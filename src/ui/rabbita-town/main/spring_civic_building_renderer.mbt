///|
/// Optional authored skins for the sixteen canonical civic modules. These paths
/// never replace semantic geometry: the live TownCanvasBuilding remains the
/// sole source of placement, depth, selection, and hit authority.
fn golden_spring_civic_building_asset_path(module_key : String?) -> String? {
  match module_key {
    Some(raw_key) =>
      match normalize_module_binding_key(raw_key) {
        "resident-twins" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/resident-twins.png")
        "contest-express" =>
          Some(
            "/tilemap/buildings/moontown-spring-civic-v1/contest-express.png",
          )
        "research-ai-agents" =>
          Some(
            "/tilemap/buildings/moontown-spring-civic-v1/research-ai-agents.png",
          )
        "social-square" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/social-square.png")
        "ai-garden" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/ai-garden.png")
        "physical-bridge" =>
          Some(
            "/tilemap/buildings/moontown-spring-civic-v1/physical-bridge.png",
          )
        "town-shell" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/town-shell.png")
        "policy-hall" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/policy-hall.png")
        "vitality-tower" | "vitality-dashboard" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/vitality-tower.png")
        "story-radar" | "broadcast-tower" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/story-radar.png")
        "talent-avenue" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/talent-avenue.png")
        "valley-market" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/valley-market.png")
        "research-embodied-robotics" =>
          Some(
            "/tilemap/buildings/moontown-spring-civic-v1/research-embodied-robotics.png",
          )
        "research-opc" =>
          Some("/tilemap/buildings/moontown-spring-civic-v1/research-opc.png")
        "research-llm-training" =>
          Some(
            "/tilemap/buildings/moontown-spring-civic-v1/research-llm-training.png",
          )
        "research-ai-hardware" =>
          Some(
            "/tilemap/buildings/moontown-spring-civic-v1/research-ai-hardware.png",
          )
        _ => None
      }
    None => None
  }
}

///|
/// Both normalized spring packs use y=0.80 as their semantic ground anchor.
/// Their widest verified opaque silhouettes occupy at most 0.84 of the square,
/// so the complete visible building—not only its narrower semantic base—fits
/// the projected footprint diamond. This prevents adjacent legal lots from
/// visually merging while preserving their world geometry and depth order.
fn golden_spring_building_sprite_size(
  width : Double,
  depth : Double,
  zoom : Double,
) -> Double {
  (width + depth) * 32.0 * zoom / 0.84
}

///|
fn golden_spring_civic_building_top_y(
  ground_y : Double,
  width : Double,
  depth : Double,
  zoom : Double,
) -> Double {
  ground_y - golden_spring_building_sprite_size(width, depth, zoom) * 0.8
}

///|
/// Conservatively admit an authored square cutout only when its projected
/// bounds can affect this viewport. Runtime skins are normalized to a square,
/// anchored at (0.50, 0.80), and sized from the same verified 0.84 opaque-span
/// contract used by the draw path. A fixed overscan prevents edge popping
/// without admitting the whole offscreen world into the decoded-image cache.
fn golden_spring_building_asset_visible(
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  zoom : Double,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Bool {
  if width <= 0.0 ||
    depth <= 0.0 ||
    zoom <= 0.0 ||
    viewport_width <= 0 ||
    viewport_height <= 0 {
    return false
  }
  let sprite_size = golden_spring_building_sprite_size(width, depth, zoom)
  let overscan = 32.0
  let left = sx - sprite_size * 0.5 - overscan
  let right = sx + sprite_size * 0.5 + overscan
  let top = sy - sprite_size * 0.8 - overscan
  let bottom = sy + sprite_size * 0.2 + overscan
  right >= 0.0 &&
  left <= viewport_width.to_double() &&
  bottom >= 0.0 &&
  top <= viewport_height.to_double()
}

///|
/// Begin one synchronous Canvas paint. Records touched during this frame are
/// protected from LRU eviction until the matching end call. A normal animation
/// paint also absorbs any pending asset-ready repaint batch.
fn golden_begin_spring_civic_building_asset_frame() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let mut v_frame : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssetFrame",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_frame))) {
          ({
            v_frame = @bridge.object([
              ("id", @bridge.value(0)),
              ("active", @bridge.value(false)),
            ])
            v_frame
          })
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownSpringCivicBuildingAssetFrame",
            v_frame,
          )
          |> ignore
        }
        @bridge.put(
          v_frame,
          "id",
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                    @bridge.get(v_frame, "id"),
                  ]),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_frame, "id"),
                        @bridge.value(0),
                        ">=",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_frame, "id"),
                      @bridge.get(@bridge.global("Number"), "MAX_SAFE_INTEGER"),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            @bridge.add(@bridge.get(v_frame, "id"), @bridge.value(1))
          } else {
            @bridge.value(1)
          },
        )
        |> ignore
        @bridge.put(v_frame, "active", @bridge.value(true)) |> ignore
        let v_repaint : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssetRepaint",
        )
        if @bridge.truth(@bridge.get(v_repaint, "pending")) {
          if @bridge.truth(@bridge.get(v_repaint, "raf")) {
            match
              @bridge.attempt(() => {
                @bridge.method_if(
                  @bridge.global("globalThis"),
                  "cancelAnimationFrame",
                  [@bridge.get(v_repaint, "raf")],
                )
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => ()
            }
          }
          @bridge.put(v_repaint, "pending", @bridge.value(false)) |> ignore
          @bridge.put(v_repaint, "raf", @bridge.value(0)) |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn golden_end_spring_civic_building_asset_frame() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_frame : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssetFrame",
        )
        if @bridge.truth(v_frame) {
          @bridge.put(v_frame, "active", @bridge.value(false)) |> ignore
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
/// Paint one ready modular cutout at its real projected footprint. Assets use
/// the pack contract's normalized ground-center anchor (0.50, 0.80) and a
/// canonical 0.84-wide visible-silhouette envelope. Returning false asks the caller to
/// render its complete procedural fallback for this frame.
fn golden_draw_spring_civic_building_asset(
  context : @dom.CanvasRenderingContext2D,
  asset_path : String,
  sx : Double,
  sy : Double,
  width : Double,
  depth : Double,
  zoom : Double,
  selected : Bool,
) -> Bool {
  @bridge.invoke(
    @bridge.value((
      v_context : @bridge.V,
      v_asset_path : @bridge.V,
      v_sx : @bridge.V,
      v_sy : @bridge.V,
      v_width : @bridge.V,
      v_depth : @bridge.V,
      v_zoom : @bridge.V,
      v_selected : @bridge.V,
    ) => {
      let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(
                @bridge.kind(@bridge.get(@bridge.global("globalThis"), "Image")),
              ),
              @bridge.value("function"),
            ),
          ),
        ) {
        return @bridge.value(false)
      }
      let mut v_cache : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssets",
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_cache))) {
        ({
          v_cache = @bridge.construct(@bridge.global("Map"), [])
          v_cache
        })
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssets",
          v_cache,
        )
        |> ignore
      }
      let mut v_clock : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetClock",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                  v_clock,
                ]),
              ),
            ),
            () => @bridge.value(@bridge.compare(v_clock, @bridge.value(0), "<")),
          ),
        ) {
        ({
          v_clock = @bridge.value(0)
          v_clock
        })
        |> ignore
      }
      ({
        v_clock = @bridge.add(v_clock, @bridge.value(1))
        v_clock
      })
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetClock",
        v_clock,
      )
      |> ignore
      let v_frame : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownSpringCivicBuildingAssetFrame",
      )
      let v_active_frame_id : @bridge.V = if @bridge.truth(
          @bridge.and_then(@bridge.get(v_frame, "active"), () => {
            @bridge.call(@bridge.global("Number"), "isSafeInteger", [
              @bridge.get(v_frame, "id"),
            ])
          }),
        ) {
        @bridge.get(v_frame, "id")
      } else {
        @bridge.value(0)
      }
      let mut v_record : @bridge.V = @bridge.call(v_cache, "get", [v_asset_path])
      if @bridge.truth(v_record) {
        @bridge.put(v_record, "lastUsed", v_clock) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_active_frame_id, @bridge.value(0), ">"),
            ),
          ) {
          @bridge.put(v_record, "frameId", v_active_frame_id) |> ignore
        }
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_record))) {
        let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
        while @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_cache, "size"),
                    @bridge.value(48),
                    ">=",
                  ),
                ),
              ) {
          let mut v_oldest_path : @bridge.V = @bridge.null_value
          let mut v_oldest_record : @bridge.V = @bridge.null_value
          let mut v_oldest_last_used : @bridge.V = @bridge.global("Infinity")
          for item_1168 in @bridge.entries(v_cache) {
            let group_1179 : @bridge.V = item_1168
            let v_cached_path : @bridge.V = @bridge.get(group_1179, "0")
            let v_candidate : @bridge.V = @bridge.get(group_1179, "1")
            let v_last_used : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_candidate, "state"),
                      @bridge.value("loading"),
                    ),
                  ),
                  () => {
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(
                          v_active_frame_id,
                          @bridge.value(0),
                          ">",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_candidate, "frameId"),
                            v_active_frame_id,
                          ),
                        )
                      },
                    )
                  },
                ),
              ) {
              continue
            }
            v_last_used.val = if @bridge.truth(
                @bridge.call(@bridge.global("Number"), "isFinite", [
                  @bridge.get(v_candidate, "lastUsed"),
                ]),
              ) {
              @bridge.get(v_candidate, "lastUsed")
            } else {
              @bridge.value(-@bridge.number(@bridge.global("Infinity")))
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(v_oldest_path, @bridge.null_value),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_last_used.val, v_oldest_last_used, "<"),
                    )
                  },
                ),
              ) {
              ({
                v_oldest_path = v_cached_path
                v_oldest_path
              })
              |> ignore
              ({
                v_oldest_record = v_candidate
                v_oldest_record
              })
              |> ignore
              ({
                v_oldest_last_used = v_last_used.val
                v_oldest_last_used
              })
              |> ignore
            }
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_oldest_path, @bridge.null_value)),
            ) {
            return @bridge.value(false)
          }
          let v_oldest_image : @bridge.V = @bridge.get(v_oldest_record, "image")
          if @bridge.truth(v_oldest_image) {
            @bridge.put(v_oldest_image, "onload", @bridge.null_value) |> ignore
            @bridge.put(v_oldest_image, "onerror", @bridge.null_value) |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_oldest_record, "state"),
                    @bridge.value("loading"),
                  ),
                ),
              ) {
              match
                @bridge.attempt(() => {
                  @bridge.method_if(v_oldest_image, "removeAttribute", [
                    @bridge.value("src"),
                  ])
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) => ()
              }
            }
          }
          if @bridge.truth(v_oldest_record) {
            @bridge.put(v_oldest_record, "image", @bridge.null_value) |> ignore
          }
          @bridge.call(v_cache, "delete", [v_oldest_path]) |> ignore
        }
        v_image.val = @bridge.construct(
          @bridge.get(@bridge.global("globalThis"), "Image"),
          [],
        )
        ({
          v_record = @bridge.object([
            ("image", v_image.val),
            ("state", @bridge.value("loading")),
            ("lastUsed", v_clock),
            ("frameId", v_active_frame_id),
          ])
          v_record
        })
        |> ignore
        @bridge.call(v_cache, "set", [v_asset_path, v_record]) |> ignore
        let v_schedule_repaint : @bridge.V = @bridge.value(() => {
          let mut v_repaint : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "__moontownSpringCivicBuildingAssetRepaint",
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_repaint))) {
            ({
              v_repaint = @bridge.object([
                ("pending", @bridge.value(false)),
                ("raf", @bridge.value(0)),
              ])
              v_repaint
            })
            |> ignore
            @bridge.put(
              @bridge.global("globalThis"),
              "__moontownSpringCivicBuildingAssetRepaint",
              v_repaint,
            )
            |> ignore
          }
          if @bridge.truth(@bridge.get(v_repaint, "pending")) {
            return @bridge.missing
          }
          @bridge.put(v_repaint, "pending", @bridge.value(true)) |> ignore
          let v_run : @bridge.V = @bridge.value(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownSpringCivicBuildingAssetRepaint",
                      ),
                      v_repaint,
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_repaint, "pending")),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(v_repaint, "pending", @bridge.value(false)) |> ignore
            @bridge.put(v_repaint, "raf", @bridge.value(0)) |> ignore
            @bridge.method_if(
              @bridge.global("globalThis"),
              "__moontownGoldenValleyRender",
              [],
            )
            |> ignore
            @bridge.missing
          })
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.kind(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "requestAnimationFrame",
                      ),
                    ),
                  ),
                  @bridge.value("function"),
                ),
              ),
            ) {
            @bridge.put(
              v_repaint,
              "raf",
              @bridge.call(
                @bridge.global("globalThis"),
                "requestAnimationFrame",
                [v_run],
              ),
            )
            |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.value(
                    @bridge.kind(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "queueMicrotask",
                      ),
                    ),
                  ),
                  @bridge.value("function"),
                ),
              ),
            ) {
            @bridge.call(@bridge.global("globalThis"), "queueMicrotask", [v_run])
            |> ignore
          } else {
            @bridge.put(v_repaint, "pending", @bridge.value(false)) |> ignore
            @bridge.put(v_repaint, "raf", @bridge.value(0)) |> ignore
          }
          @bridge.missing
        })
        @bridge.put(v_image.val, "decoding", @bridge.value("async")) |> ignore
        @bridge.put(
          v_image.val,
          "onload",
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownSpringCivicBuildingAssets",
                      ),
                      v_cache,
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(v_cache, "get", [v_asset_path]),
                        v_record,
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(v_image.val, "onload", @bridge.null_value) |> ignore
            @bridge.put(v_image.val, "onerror", @bridge.null_value) |> ignore
            @bridge.put(
              v_record,
              "state",
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_image.val, "naturalWidth"),
                        @bridge.value(0),
                        ">",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_image.val, "naturalHeight"),
                          @bridge.value(0),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.value("ready")
              } else {
                @bridge.value("error")
              },
            )
            |> ignore
            @bridge.invoke(v_schedule_repaint, []) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(
          v_image.val,
          "onerror",
          @bridge.value(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownSpringCivicBuildingAssets",
                      ),
                      v_cache,
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.call(v_cache, "get", [v_asset_path]),
                        v_record,
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            @bridge.put(v_image.val, "onload", @bridge.null_value) |> ignore
            @bridge.put(v_image.val, "onerror", @bridge.null_value) |> ignore
            @bridge.put(v_record, "state", @bridge.value("error")) |> ignore
            @bridge.invoke(v_schedule_repaint, []) |> ignore
            @bridge.missing
          }),
        )
        |> ignore
        @bridge.put(v_image.val, "src", v_asset_path) |> ignore
        return @bridge.value(false)
      }
      v_image.val = @bridge.get(v_record, "image")
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_record, "state"),
                  @bridge.value("ready"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_image.val, "naturalWidth")),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_image.val, "naturalHeight")),
              )
            },
          ),
        ) {
        return @bridge.value(false)
      }
      let v_projected_footprint_width : @bridge.V = @bridge.value(
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.add(v_width, v_depth)) *
            @bridge.number(@bridge.value(32)),
          ),
        ) *
        @bridge.number(v_zoom),
      )
      let v_scale : @bridge.V = @bridge.value(
        @bridge.number(v_projected_footprint_width) /
        @bridge.number(
          @bridge.value(
            @bridge.number(@bridge.get(v_image.val, "naturalWidth")) *
            @bridge.number(@bridge.value(0.84)),
          ),
        ),
      )
      let v_draw_width : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_image.val, "naturalWidth")) *
        @bridge.number(v_scale),
      )
      let v_draw_height : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_image.val, "naturalHeight")) *
        @bridge.number(v_scale),
      )
      let v_draw_x : @bridge.V = @bridge.value(
        @bridge.number(v_sx) -
        @bridge.number(
          @bridge.value(
            @bridge.number(v_draw_width) * @bridge.number(@bridge.value(0.5)),
          ),
        ),
      )
      let v_draw_y : @bridge.V = @bridge.value(
        @bridge.number(v_sy) -
        @bridge.number(
          @bridge.value(
            @bridge.number(v_draw_height) * @bridge.number(@bridge.value(0.8)),
          ),
        ),
      )
      match
        @bridge.attempt(() => {
          @bridge.call(v_context, "save", []) |> ignore
          @bridge.put(v_context, "imageSmoothingEnabled", @bridge.value(true))
          |> ignore
          @bridge.put(v_context, "imageSmoothingQuality", @bridge.value("high"))
          |> ignore
          @bridge.call(v_context, "drawImage", [
            v_image.val,
            v_draw_x,
            v_draw_y,
            v_draw_width,
            v_draw_height,
          ])
          |> ignore
          @bridge.call(v_context, "restore", []) |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => {
          @bridge.put(v_record, "state", @bridge.value("error")) |> ignore
          match
            @bridge.attempt(() => {
              @bridge.call(v_context, "restore", []) |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
          return @bridge.value(false)
        }
      }
      if @bridge.truth(v_selected) {
        let v_half_width : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(16)) * @bridge.number(v_zoom),
        )
        let v_half_height : @bridge.V = @bridge.value(
          @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
        )
        let v_footprint : @bridge.V = @bridge.list([
          @bridge.list([
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_depth) - @bridge.number(v_width),
                  ),
                ) *
                @bridge.number(v_half_width),
              ),
            ),
            @bridge.value(
              @bridge.number(v_sy) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_width, v_depth)) *
                  @bridge.number(v_half_height),
                ),
              ),
            ),
          ]),
          @bridge.list([
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(v_half_width),
              ),
            ),
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) - @bridge.number(v_depth),
                  ),
                ) *
                @bridge.number(v_half_height),
              ),
            ),
          ]),
          @bridge.list([
            @bridge.add(
              v_sx,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width) - @bridge.number(v_depth),
                  ),
                ) *
                @bridge.number(v_half_width),
              ),
            ),
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(@bridge.add(v_width, v_depth)) *
                @bridge.number(v_half_height),
              ),
            ),
          ]),
          @bridge.list([
            @bridge.value(
              @bridge.number(v_sx) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_width, v_depth)) *
                  @bridge.number(v_half_width),
                ),
              ),
            ),
            @bridge.add(
              v_sy,
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_depth) - @bridge.number(v_width),
                  ),
                ) *
                @bridge.number(v_half_height),
              ),
            ),
          ]),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(32,169,208,0.96)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1.5),
            @bridge.value(
              @bridge.number(@bridge.value(2.4)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.put(
          v_context,
          "shadowColor",
          @bridge.value("rgba(32,169,208,0.34)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "shadowBlur",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(2),
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [
          @bridge.get(
            @bridge.get(v_footprint, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.get(
            @bridge.get(v_footprint, @bridge.text(@bridge.value(0))),
            @bridge.text(@bridge.value(1)),
          ),
        ])
        |> ignore
        {
          let mut v_index : @bridge.V = @bridge.value(1)
          let mut first_5635 = true
          while true {
            if first_5635 {
              first_5635 = false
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
                    @bridge.get(v_footprint, "length"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            @bridge.call(v_context, "lineTo", [
              @bridge.get(
                @bridge.get(v_footprint, @bridge.text(v_index)),
                @bridge.text(@bridge.value(0)),
              ),
              @bridge.get(
                @bridge.get(v_footprint, @bridge.text(v_index)),
                @bridge.text(@bridge.value(1)),
              ),
            ])
            |> ignore
          }
        }
        @bridge.call(v_context, "closePath", []) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
      }
      return @bridge.value(true)
    }),
    [
      @bridge.value(context),
      @bridge.value(asset_path),
      @bridge.value(sx),
      @bridge.value(sy),
      @bridge.value(width),
      @bridge.value(depth),
      @bridge.value(zoom),
      @bridge.value(selected),
    ],
  ).cast()
}

///|
/// Drop every image callback and cache reference when the Canvas owner stops.
/// The shared cache retains at most forty-eight of the sixteen landmark plus
/// eighty ambient paths while mounted; dynamic world content cannot grow the
/// decoded image set without bound.
fn golden_release_spring_civic_building_assets() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_repaint : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssetRepaint",
        )
        if @bridge.truth(@bridge.get(v_repaint, "raf")) {
          match
            @bridge.attempt(() => {
              @bridge.method_if(
                @bridge.global("globalThis"),
                "cancelAnimationFrame",
                [@bridge.get(v_repaint, "raf")],
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
        }
        let v_cache : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSpringCivicBuildingAssets",
        )
        if @bridge.truth(v_cache) {
          for item_262 in @bridge.entries(@bridge.call(v_cache, "values", [])) {
            let v_record : @bridge.V = item_262
            let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
            v_image.val = @bridge.get(v_record, "image")
            if @bridge.truth(@bridge.value(!@bridge.truth(v_image.val))) {
              continue
            }
            @bridge.put(v_image.val, "onload", @bridge.null_value) |> ignore
            @bridge.put(v_image.val, "onerror", @bridge.null_value) |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "state"),
                    @bridge.value("loading"),
                  ),
                ),
              ) {
              match
                @bridge.attempt(() => {
                  @bridge.method_if(v_image.val, "removeAttribute", [
                    @bridge.value("src"),
                  ])
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) => ()
              }
            }
            @bridge.put(v_record, "image", @bridge.null_value) |> ignore
          }
          @bridge.call(v_cache, "clear", []) |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownSpringCivicBuildingAssets",
                  ),
                  v_cache,
                ),
              ),
            ) {
            @bridge.remove(
              @bridge.global("globalThis"),
              "__moontownSpringCivicBuildingAssets",
            )
            |> ignore
          }
        }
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
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
priv struct GoldenStatusPinCandidate {
  index : Int32
  status : String
  tie_break : String
}

///|
/// Deterministically cap persistent building status pins at three. Runtime
/// severity wins; authored civic-role order (encoded by the caller) then gives
/// equal-severity candidates a stable tie break.
fn golden_status_pin_indices(
  statuses : ArrayView[String],
  tie_breaks : ArrayView[String],
) -> Array[Int32] {
  let candidates : Array[GoldenStatusPinCandidate] = []
  for index, status in statuses {
    if !status.is_empty() {
      let tie_break = if index < tie_breaks.length() {
        tie_breaks[index]
      } else {
        "z:\{index}"
      }
      candidates.push({ index, status, tie_break, })
    }
  }
  candidates.sort_by((left, right) => {
    let left_urgency = ecosystem_runtime_status_urgency(left.status)
    let right_urgency = ecosystem_runtime_status_urgency(right.status)
    if left_urgency != right_urgency {
      right_urgency - left_urgency
    } else {
      let by_tie_break = left.tie_break.compare(right.tie_break)
      if by_tie_break != 0 {
        by_tie_break
      } else {
        left.index.compare(right.index)
      }
    }
  })
  let shown = if candidates.length() < 3 { candidates.length() } else { 3 }
  let result : Array[Int32] = []
  for index in 0..<shown {
    result.push(candidates[index].index)
  }
  result
}

///|
fn golden_status_pin_tie_break(
  module_key : String?,
  place_id : @energy_valley_contract.StableId,
) -> String {
  let role_rank = match module_key {
    Some(raw_key) =>
      match normalize_module_binding_key(raw_key) {
        "resident-twins" => "0"
        "contest-express" => "1"
        "research-ai-agents" => "2"
        "social-square" => "3"
        "ai-garden" => "4"
        "physical-bridge" => "5"
        "town-shell" => "6"
        _ => "7"
      }
    None => "7"
  }
  "\{role_rank}:\{place_id.to_string()}"
}
