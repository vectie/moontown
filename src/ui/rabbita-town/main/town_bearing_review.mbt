///|
/// A read-only review cue; compass sampled at town center, not a claim of one
/// global compass angle over a projectively calibrated map.
fn town_bearing_review(
  context : @dom.CanvasRenderingContext2D,
  width : Int32,
  buildings : Map[Int32, Array[IntersectionRoadPreviewBuilding]],
) -> Unit {
  let histogram : Map[String, Int32] = Map([])
  let archetypes : Map[String, Int32] = Map([])
  let origins : Map[String, Int32] = Map([])
  let mut count = 0
  let mut infill_count = 0
  let mut infill_min_width = 256
  let mut infill_max_gap = 0.0
  for _, items in buildings {
    for building in items {
      histogram[building.style] = histogram.get(building.style).unwrap_or(0) + 1
      let name = town_bearing_archetype(
          building.style,
          town_bearing_variant(building.id),
        ).name
      archetypes[name] = archetypes.get(name).unwrap_or(0) + 1
      let origin = if building.id.has_prefix("procedural-grid-") {
        "grid"
      } else if building.id.has_prefix("procedural-source-") {
        "source"
      } else {
        "curated"
      }
      origins[origin] = origins.get(origin).unwrap_or(0) + 1
      count += 1
      if building.id.has_prefix("procedural-grid-density-") {
        infill_count += 1
        infill_min_width = infill_min_width.min(building.width)
        infill_max_gap = infill_max_gap.max(town_street_lot_gap(building))
      }
    }
  }
  town_bearing_record_mix(
    Json(histogram).stringify(),
    Json(origins).stringify(),
    Json(archetypes).stringify(),
  )
  town_street_record_review(
    town_street_segments.length(),
    infill_count,
    if infill_count > 0 {
      infill_min_width
    } else {
      0
    },
    infill_max_gap,
  )
  let b = town_bearing_at(128.0, 72.0)
  town_bearing_review_paint(
    context,
    width,
    count,
    32.0 * (b.north.x - b.north.y),
    16.0 * (b.north.x + b.north.y),
  )
}

///|
fn town_street_record_review(
  segments : Int32,
  count : Int32,
  width : Int32,
  gap : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_s : @bridge.V,
        v_n : @bridge.V,
        v_w : @bridge.V,
        v_g : @bridge.V,
      ) => {
        let v_d : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "dataset",
        )
        @bridge.put(
          v_d,
          "townStreetFrontageSegments",
          @bridge.invoke(@bridge.global("String"), [v_s]),
        )
        |> ignore
        @bridge.put(
          v_d,
          "townStreetInfillCount",
          @bridge.invoke(@bridge.global("String"), [v_n]),
        )
        |> ignore
        @bridge.put(
          v_d,
          "townStreetMinInfillWidth",
          @bridge.invoke(@bridge.global("String"), [v_w]),
        )
        |> ignore
        @bridge.put(
          v_d,
          "townStreetMaxInfillGap",
          @bridge.invoke(@bridge.global("String"), [v_g]),
        )
        |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(segments),
        @bridge.value(count),
        @bridge.value(width),
        @bridge.value(gap),
      ],
    ),
  )
}

///|
fn town_bearing_record_mix(
  styles : String,
  origins : String,
  archetypes : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_styles : @bridge.V,
        v_origins : @bridge.V,
        v_archetypes : @bridge.V,
      ) => {
        let v_d : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "dataset",
        )
        @bridge.put(v_d, "townBearingStyles", v_styles) |> ignore
        @bridge.put(v_d, "townBearingOrigins", v_origins) |> ignore
        @bridge.put(v_d, "townBearingArchetypes", v_archetypes) |> ignore
        @bridge.put(
          v_d,
          "townBearingArchetypeCount",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(
              @bridge.call(@bridge.global("Object"), "keys", [
                @bridge.call(@bridge.global("JSON"), "parse", [v_archetypes]),
              ]),
              "length",
            ),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(styles), @bridge.value(origins), @bridge.value(archetypes)],
    ),
  )
}

///|
fn town_bearing_review_paint(
  c : @dom.CanvasRenderingContext2D,
  width : Int32,
  count : Int32,
  nx : Double,
  ny : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_c : @bridge.V,
        v_width : @bridge.V,
        v_count : @bridge.V,
        v_nx : @bridge.V,
        v_ny : @bridge.V,
      ) => {
        let v_root : @bridge.V = @bridge.get(
          @bridge.global("document"),
          "documentElement",
        )
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townBuildingOrientation",
          @bridge.value("geographic-prefab-review"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townBearingBuildings",
          @bridge.invoke(@bridge.global("String"), [v_count]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townBearingNorthDegrees",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "atan2", [
                      v_nx,
                      @bridge.value(-@bridge.number(v_ny)),
                    ]),
                  ) *
                  @bridge.number(@bridge.value(180)),
                ),
              ) /
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "townBearingMaximumStreetDeviation",
          @bridge.value("45"),
        )
        |> ignore
        let v_len : @bridge.V = @bridge.call(@bridge.global("Math"), "hypot", [
          v_nx, v_ny,
        ])
        let v_dx : @bridge.V = @bridge.value(
          @bridge.number(v_nx) / @bridge.number(v_len),
        )
        let v_dy : @bridge.V = @bridge.value(
          @bridge.number(v_ny) / @bridge.number(v_len),
        )
        let v_x : @bridge.V = @bridge.value(
          @bridge.number(v_width) - @bridge.number(@bridge.value(106)),
        )
        let v_y : @bridge.V = @bridge.value(140)
        @bridge.call(v_c, "save", []) |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("rgba(246,246,230,0.92)"))
        |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "roundRect", [
          @bridge.value(@bridge.number(v_x) - @bridge.number(@bridge.value(50))),
          @bridge.value(@bridge.number(v_y) - @bridge.number(@bridge.value(35))),
          @bridge.value(132),
          @bridge.value(77),
          @bridge.value(12),
        ])
        |> ignore
        @bridge.call(v_c, "fill", []) |> ignore
        @bridge.put(v_c, "strokeStyle", @bridge.value("#3a5b4b")) |> ignore
        @bridge.put(v_c, "lineWidth", @bridge.value(2)) |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "moveTo", [
          @bridge.value(
            @bridge.number(v_x) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(22)) * @bridge.number(v_dx),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_y) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(22)) * @bridge.number(v_dy),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(@bridge.value(22)) * @bridge.number(v_dx),
            ),
          ),
          @bridge.add(
            v_y,
            @bridge.value(
              @bridge.number(@bridge.value(22)) * @bridge.number(v_dy),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "stroke", []) |> ignore
        @bridge.call(v_c, "beginPath", []) |> ignore
        @bridge.call(v_c, "moveTo", [
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(@bridge.value(22)) * @bridge.number(v_dx),
            ),
          ),
          @bridge.add(
            v_y,
            @bridge.value(
              @bridge.number(@bridge.value(22)) * @bridge.number(v_dy),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.value(
            @bridge.number(
              @bridge.add(
                v_x,
                @bridge.value(
                  @bridge.number(@bridge.value(12)) * @bridge.number(v_dx),
                ),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(5)) * @bridge.number(v_dy),
              ),
            ),
          ),
          @bridge.add(
            @bridge.add(
              v_y,
              @bridge.value(
                @bridge.number(@bridge.value(12)) * @bridge.number(v_dy),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v_dx),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "lineTo", [
          @bridge.add(
            @bridge.add(
              v_x,
              @bridge.value(
                @bridge.number(@bridge.value(12)) * @bridge.number(v_dx),
              ),
            ),
            @bridge.value(
              @bridge.number(@bridge.value(5)) * @bridge.number(v_dy),
            ),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.add(
                v_y,
                @bridge.value(
                  @bridge.number(@bridge.value(12)) * @bridge.number(v_dy),
                ),
              ),
            ) -
            @bridge.number(
              @bridge.value(
                @bridge.number(@bridge.value(5)) * @bridge.number(v_dx),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_c, "closePath", []) |> ignore
        @bridge.put(v_c, "fillStyle", @bridge.value("#3a5b4b")) |> ignore
        @bridge.call(v_c, "fill", []) |> ignore
        @bridge.put(v_c, "font", @bridge.value("600 13px system-ui")) |> ignore
        @bridge.call(v_c, "fillText", [
          @bridge.value("N"),
          @bridge.add(
            v_x,
            @bridge.value(
              @bridge.number(@bridge.value(32)) * @bridge.number(v_dx),
            ),
          ),
          @bridge.add(
            @bridge.add(
              v_y,
              @bridge.value(
                @bridge.number(@bridge.value(32)) * @bridge.number(v_dy),
              ),
            ),
            @bridge.value(4),
          ),
        ])
        |> ignore
        @bridge.put(v_c, "font", @bridge.value("11px system-ui")) |> ignore
        @bridge.call(v_c, "fillText", [
          @bridge.value("North · town center"),
          @bridge.value(@bridge.number(v_x) - @bridge.number(@bridge.value(40))),
          @bridge.add(v_y, @bridge.value(29)),
        ])
        |> ignore
        @bridge.call(v_c, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(c),
        @bridge.value(width),
        @bridge.value(count),
        @bridge.value(nx),
        @bridge.value(ny),
      ],
    ),
  )
}
