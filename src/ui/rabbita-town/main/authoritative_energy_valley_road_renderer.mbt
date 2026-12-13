///|
/// Conservative screen-space culling for one digest-validated transport
/// polyline. Bounds use the transport envelope's fixed one-thousandth-tile
/// units and are projected with the same isometric camera as the town canvas.
fn authoritative_energy_valley_transport_record_visible(
  minimum_x_millis : Int32,
  minimum_y_millis : Int32,
  maximum_x_millis : Int32,
  maximum_y_millis : Int32,
  camera_x : Double,
  camera_y : Double,
  zoom : Double,
  viewport_width : Int32,
  viewport_height : Int32,
  margin : Double,
) -> Bool {
  let minimum_x = minimum_x_millis.to_double() / 1000.0
  let minimum_y = minimum_y_millis.to_double() / 1000.0
  let maximum_x = maximum_x_millis.to_double() / 1000.0
  let maximum_y = maximum_y_millis.to_double() / 1000.0
  let screen_minimum_x = ((minimum_x - maximum_y) * 32.0 - camera_x) * zoom +
    viewport_width.to_double() / 2.0
  let screen_maximum_x = ((maximum_x - minimum_y) * 32.0 - camera_x) * zoom +
    viewport_width.to_double() / 2.0
  let screen_minimum_y = ((minimum_x + minimum_y) * 16.0 - camera_y) * zoom +
    viewport_height.to_double() / 2.0
  let screen_maximum_y = ((maximum_x + maximum_y) * 16.0 - camera_y) * zoom +
    viewport_height.to_double() / 2.0
  screen_maximum_x >= -margin &&
  screen_minimum_x <= viewport_width.to_double() + margin &&
  screen_maximum_y >= -margin &&
  screen_minimum_y <= viewport_height.to_double() + margin
}

///|
fn authoritative_energy_valley_transport_visible_indices_json(
  bridge : Bool,
  camera_x : Double,
  camera_y : Double,
  zoom : Double,
  viewport_width : Int32,
  viewport_height : Int32,
) -> String {
  let visible : Array[String] = []
  for index in 0..<authoritative_energy_valley_transport_record_count(bridge) {
    if authoritative_energy_valley_transport_record_visible(
        authoritative_energy_valley_transport_record_bound(bridge, index, 0),
        authoritative_energy_valley_transport_record_bound(bridge, index, 1),
        authoritative_energy_valley_transport_record_bound(bridge, index, 2),
        authoritative_energy_valley_transport_record_bound(bridge, index, 3),
        camera_x,
        camera_y,
        zoom,
        viewport_width,
        viewport_height,
        56.0,
      ) {
      visible.push(index.to_string())
    }
  }
  "[\{visible.join(",")}]"
}

///|
fn authoritative_energy_valley_transport_building_masks_json(
  buildings : Array[TownCanvasBuilding],
) -> String {
  let masks = buildings.map(building => {
    "[\{building.x},\{building.y},\{building.width},\{building.depth}]"
  })
  "[\{masks.join(",")}]"
}

///|
/// Draws casing, asphalt, and restrained markings in class passes so named
/// arterial spines remain legible over local streets. A broad overview
/// corridor bed visually joins divided carriageways without deleting their
/// exact OSM geometry. Link ramps arrive only at close zoom. Bridge ways use
/// a pale grounded deck without any floating shadow or elevation transform.
fn golden_draw_authoritative_energy_valley_transport(
  context : @dom.CanvasRenderingContext2D,
  road_indices_json : String,
  bridge_indices_json : String,
  building_masks_json : String,
  camera_x : Double,
  camera_y : Double,
  zoom : Double,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_road_indices_json : @bridge.V,
        v_bridge_indices_json : @bridge.V,
        v_building_masks_json : @bridge.V,
        v_camera_x : @bridge.V,
        v_camera_y : @bridge.V,
        v_zoom : @bridge.V,
        v_viewport_width : @bridge.V,
        v_viewport_height : @bridge.V,
      ) => {
        let v_transport : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyTransport",
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_transport, "schema"),
                @bridge.value("moontown.energy-valley.transport.v1"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let mut v_road_indices : @bridge.V = @bridge.missing
        let mut v_bridge_indices : @bridge.V = @bridge.missing
        let mut v_building_masks : @bridge.V = @bridge.missing
        match
          @bridge.attempt(() => {
            ({
              v_road_indices = @bridge.call(@bridge.global("JSON"), "parse", [
                v_road_indices_json,
              ])
              v_road_indices
            })
            |> ignore
            ({
              v_bridge_indices = @bridge.call(@bridge.global("JSON"), "parse", [
                v_bridge_indices_json,
              ])
              v_bridge_indices
            })
            |> ignore
            ({
              v_building_masks = @bridge.call(@bridge.global("JSON"), "parse", [
                v_building_masks_json,
              ])
              v_building_masks
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => return @bridge.missing
        }
        let v_to_screen : @bridge.V = @bridge.value((v_point : @bridge.V) => {
          let v_x : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_point, @bridge.text(@bridge.value(0)))) /
            @bridge.number(@bridge.value(1000)),
          )
          let v_y : @bridge.V = @bridge.value(
            @bridge.number(@bridge.get(v_point, @bridge.text(@bridge.value(1)))) /
            @bridge.number(@bridge.value(1000)),
          )
          return @bridge.list([
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_x) - @bridge.number(v_y),
                          ),
                        ) *
                        @bridge.number(@bridge.value(32)),
                      ),
                    ) -
                    @bridge.number(v_camera_x),
                  ),
                ) *
                @bridge.number(v_zoom),
              ),
              @bridge.value(
                @bridge.number(v_viewport_width) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.add(
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.add(v_x, v_y)) *
                        @bridge.number(@bridge.value(16)),
                      ),
                    ) -
                    @bridge.number(v_camera_y),
                  ),
                ) *
                @bridge.number(v_zoom),
              ),
              @bridge.value(
                @bridge.number(v_viewport_height) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
          ])
        })
        let v_trace : @bridge.V = @bridge.value((v_record : @bridge.V) => {
          let v_points : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_last : Ref[@bridge.V] = Ref(@bridge.missing)
          v_points.val = @bridge.get(v_record, "points")
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      v_points.val,
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_points.val, "length"),
                      @bridge.value(2),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          let v_first : @bridge.V = @bridge.invoke(v_to_screen, [
            @bridge.get(v_points.val, @bridge.text(@bridge.value(0))),
          ])
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(v_first, @bridge.text(@bridge.value(0))),
            @bridge.get(v_first, @bridge.text(@bridge.value(1))),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_points.val, "length"),
                  @bridge.value(2),
                ),
              ),
            ) {
            let v_last : @bridge.V = @bridge.invoke(v_to_screen, [
              @bridge.get(v_points.val, @bridge.text(@bridge.value(1))),
            ])
            @bridge.call(v_context, "lineTo", [
              @bridge.get(v_last, @bridge.text(@bridge.value(0))),
              @bridge.get(v_last, @bridge.text(@bridge.value(1))),
            ])
            |> ignore
            return @bridge.value(true)
          }
          {
            let mut v_index : @bridge.V = @bridge.value(1)
            let mut first_1131 = true
            while true {
              if first_1131 {
                first_1131 = false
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
                      @bridge.value(
                        @bridge.number(@bridge.get(v_points.val, "length")) -
                        @bridge.number(@bridge.value(1)),
                      ),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let v_current : @bridge.V = @bridge.invoke(v_to_screen, [
                @bridge.get(v_points.val, @bridge.text(v_index)),
              ])
              let v_next : @bridge.V = @bridge.invoke(v_to_screen, [
                @bridge.get(
                  v_points.val,
                  @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                ),
              ])
              @bridge.call(v_context, "quadraticCurveTo", [
                @bridge.get(v_current, @bridge.text(@bridge.value(0))),
                @bridge.get(v_current, @bridge.text(@bridge.value(1))),
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.get(v_current, @bridge.text(@bridge.value(0))),
                      @bridge.get(v_next, @bridge.text(@bridge.value(0))),
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.get(v_current, @bridge.text(@bridge.value(1))),
                      @bridge.get(v_next, @bridge.text(@bridge.value(1))),
                    ),
                  ) /
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
            }
          }
          v_last.val = @bridge.invoke(v_to_screen, [
            @bridge.get(
              v_points.val,
              @bridge.text(
                @bridge.value(
                  @bridge.number(@bridge.get(v_points.val, "length")) -
                  @bridge.number(@bridge.value(1)),
                ),
              ),
            ),
          ])
          @bridge.call(v_context, "lineTo", [
            @bridge.get(v_last.val, @bridge.text(@bridge.value(0))),
            @bridge.get(v_last.val, @bridge.text(@bridge.value(1))),
          ])
          |> ignore
          return @bridge.value(true)
        })
        let v_visible_at_zoom : @bridge.V = @bridge.value((v_record : @bridge.V) => {
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "detail"),
                    @bridge.value("ramp"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_zoom, @bridge.value(0.72), "<"),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          return @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_record, "class"),
                  @bridge.value("arterial"),
                ),
              ),
              () => {
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_record, "class"),
                      @bridge.value("collector"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_zoom, @bridge.value(0.6), ">="),
                    )
                  },
                )
              },
            ),
            () => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "class"),
                    @bridge.value("local"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_zoom, @bridge.value(0.78), ">="),
                  )
                },
              )
            },
          )
        })
        let v_styles : @bridge.V = @bridge.object([
          (
            "local",
            @bridge.object([
              ("casing", @bridge.value("rgba(242,240,232,0.88)")),
              ("asphalt", @bridge.value("#879198")),
              (
                "casingWidth",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(1.8),
                  @bridge.value(
                    @bridge.number(@bridge.value(3.8)) * @bridge.number(v_zoom),
                  ),
                ]),
              ),
              (
                "asphaltWidth",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(1.2),
                  @bridge.value(
                    @bridge.number(@bridge.value(2.4)) * @bridge.number(v_zoom),
                  ),
                ]),
              ),
            ]),
          ),
          (
            "collector",
            @bridge.object([
              ("casing", @bridge.value("rgba(246,243,234,0.94)")),
              ("asphalt", @bridge.value("#77848d")),
              (
                "casingWidth",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(2.4),
                  @bridge.value(
                    @bridge.number(@bridge.value(5)) * @bridge.number(v_zoom),
                  ),
                ]),
              ),
              (
                "asphaltWidth",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(1.6),
                  @bridge.value(
                    @bridge.number(@bridge.value(3.4)) * @bridge.number(v_zoom),
                  ),
                ]),
              ),
            ]),
          ),
          (
            "arterial",
            @bridge.object([
              ("casing", @bridge.value("#f5f1e7")),
              ("asphalt", @bridge.value("#5d6f7a")),
              (
                "casingWidth",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(4.4),
                  @bridge.value(
                    @bridge.number(@bridge.value(8.2)) * @bridge.number(v_zoom),
                  ),
                ]),
              ),
              (
                "asphaltWidth",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(2.5),
                  @bridge.value(
                    @bridge.number(@bridge.value(5.2)) * @bridge.number(v_zoom),
                  ),
                ]),
              ),
            ]),
          ),
        ])
        let v_regular_roads : @bridge.V = @bridge.call(
          @bridge.call(v_road_indices, "map", [
            @bridge.value((v_index : @bridge.V) => {
              @bridge.get(
                @bridge.get(v_transport, "displayRoads"),
                @bridge.text(v_index),
              )
            }),
          ]),
          "filter",
          [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.and_then(v_record, () => {
                @bridge.invoke(v_visible_at_zoom, [v_record])
              })
            }),
          ],
        )
        let v_bridge_roads : @bridge.V = @bridge.call(
          @bridge.call(v_bridge_indices, "map", [
            @bridge.value((v_index : @bridge.V) => {
              @bridge.get(
                @bridge.get(v_transport, "bridges"),
                @bridge.text(v_index),
              )
            }),
          ]),
          "filter",
          [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.and_then(v_record, () => {
                @bridge.invoke(v_visible_at_zoom, [v_record])
              })
            }),
          ],
        )
        let v_roads : @bridge.V = @bridge.call(
          @bridge.call(v_regular_roads, "concat", [v_bridge_roads]),
          "filter",
          [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.and_then(v_record, () => {
                @bridge.invoke(v_visible_at_zoom, [v_record])
              })
            }),
          ],
        )
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "rect", [
          @bridge.value(0),
          @bridge.value(0),
          v_viewport_width,
          v_viewport_height,
        ])
        |> ignore
        for item_3093 in @bridge.entries(v_building_masks) {
          let v_mask : @bridge.V = item_3093
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [v_mask]),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_mask, "length"),
                      @bridge.value(4),
                    ),
                  )
                },
              ),
            ) {
            continue
          }
          let group_3200 : @bridge.V = v_mask
          let v_x : @bridge.V = @bridge.get(group_3200, "0")
          let v_y : @bridge.V = @bridge.get(group_3200, "1")
          let v_width : @bridge.V = @bridge.get(group_3200, "2")
          let v_depth : @bridge.V = @bridge.get(group_3200, "3")
          let v_corners : @bridge.V = @bridge.list([
            @bridge.invoke(v_to_screen, [
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_x) * @bridge.number(@bridge.value(1000)),
                ),
                @bridge.value(
                  @bridge.number(v_y) * @bridge.number(@bridge.value(1000)),
                ),
              ]),
            ]),
            @bridge.invoke(v_to_screen, [
              @bridge.list([
                @bridge.value(
                  @bridge.number(@bridge.add(v_x, v_width)) *
                  @bridge.number(@bridge.value(1000)),
                ),
                @bridge.value(
                  @bridge.number(v_y) * @bridge.number(@bridge.value(1000)),
                ),
              ]),
            ]),
            @bridge.invoke(v_to_screen, [
              @bridge.list([
                @bridge.value(
                  @bridge.number(@bridge.add(v_x, v_width)) *
                  @bridge.number(@bridge.value(1000)),
                ),
                @bridge.value(
                  @bridge.number(@bridge.add(v_y, v_depth)) *
                  @bridge.number(@bridge.value(1000)),
                ),
              ]),
            ]),
            @bridge.invoke(v_to_screen, [
              @bridge.list([
                @bridge.value(
                  @bridge.number(v_x) * @bridge.number(@bridge.value(1000)),
                ),
                @bridge.value(
                  @bridge.number(@bridge.add(v_y, v_depth)) *
                  @bridge.number(@bridge.value(1000)),
                ),
              ]),
            ]),
          ])
          @bridge.call(v_context, "moveTo", [
            @bridge.get(
              @bridge.get(v_corners, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.get(
              @bridge.get(v_corners, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(1)),
            ),
          ])
          |> ignore
          {
            let mut v_index : @bridge.V = @bridge.value(1)
            let mut first_3504 = true
            while true {
              if first_3504 {
                first_3504 = false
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
                      @bridge.get(v_corners, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              @bridge.call(v_context, "lineTo", [
                @bridge.get(
                  @bridge.get(v_corners, @bridge.text(v_index)),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.get(
                  @bridge.get(v_corners, @bridge.text(v_index)),
                  @bridge.text(@bridge.value(1)),
                ),
              ])
              |> ignore
            }
          }
          @bridge.call(v_context, "closePath", []) |> ignore
        }
        @bridge.call(v_context, "clip", [@bridge.value("evenodd")]) |> ignore
        let v_overview_mainlines : @bridge.V = @bridge.call(
          v_regular_roads,
          "filter",
          [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "class"),
                    @bridge.value("arterial"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_record, "detail"),
                      @bridge.value("mainline"),
                    ),
                  )
                },
              )
            }),
          ],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.65), "<")),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_overview_mainlines, "length"),
                    @bridge.value(0),
                    ">",
                  ),
                )
              },
            ),
          ) {
          @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(247,244,235,0.96)"),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(7),
              @bridge.value(
                @bridge.number(@bridge.value(13.5)) * @bridge.number(v_zoom),
              ),
            ]),
          )
          |> ignore
          for item_4205 in @bridge.entries(v_overview_mainlines) {
            let v_record : @bridge.V = item_4205
            if @bridge.truth(@bridge.invoke(v_trace, [v_record])) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
        }
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(252,249,240,0.98)"),
        )
        |> ignore
        for item_4524 in @bridge.entries(v_bridge_roads) {
          let v_record : @bridge.V = item_4524
          let v_style : @bridge.V = @bridge.alternative(
            @bridge.get(v_styles, @bridge.text(@bridge.get(v_record, "class"))),
            () => @bridge.get(v_styles, "collector"),
          )
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.add(
              @bridge.get(v_style, "casingWidth"),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1.4),
                @bridge.value(
                  @bridge.number(@bridge.value(2.5)) * @bridge.number(v_zoom),
                ),
              ]),
            ),
          )
          |> ignore
          if @bridge.truth(@bridge.invoke(v_trace, [v_record])) {
            @bridge.call(v_context, "stroke", []) |> ignore
          }
        }
        for
          item_4738 in @bridge.entries(
            @bridge.list([
              @bridge.value("local"),
              @bridge.value("collector"),
              @bridge.value("arterial"),
            ]),
          ) {
          let v_road_class : @bridge.V = item_4738
          let v_style : @bridge.V = @bridge.get(
            v_styles,
            @bridge.text(v_road_class),
          )
          let v_records : @bridge.V = @bridge.call(v_roads, "filter", [
            @bridge.value((v_record : @bridge.V) => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_record, "class"), v_road_class),
              )
            }),
          ])
          @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
          @bridge.put(v_context, "strokeStyle", @bridge.get(v_style, "casing"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.get(v_style, "casingWidth"),
          )
          |> ignore
          for item_5025 in @bridge.entries(v_records) {
            let v_record : @bridge.V = item_5025
            if @bridge.truth(@bridge.invoke(v_trace, [v_record])) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
          @bridge.put(v_context, "strokeStyle", @bridge.get(v_style, "asphalt"))
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.get(v_style, "asphaltWidth"),
          )
          |> ignore
          for item_5181 in @bridge.entries(v_records) {
            let v_record : @bridge.V = item_5181
            if @bridge.truth(@bridge.invoke(v_trace, [v_record])) {
              @bridge.call(v_context, "stroke", []) |> ignore
            }
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  !@bridge.equal(v_road_class, @bridge.value("local")),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_zoom, @bridge.value(0.65), ">="),
                  )
                },
              ),
            ) {
            @bridge.put(
              v_context,
              "strokeStyle",
              @bridge.value("rgba(248,245,233,0.72)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.55),
                @bridge.value(
                  @bridge.number(@bridge.value(0.9)) * @bridge.number(v_zoom),
                ),
              ]),
            )
            |> ignore
            @bridge.call(v_context, "setLineDash", [
              @bridge.list([
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(3),
                  @bridge.value(
                    @bridge.number(@bridge.value(7)) * @bridge.number(v_zoom),
                  ),
                ]),
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(3),
                  @bridge.value(
                    @bridge.number(@bridge.value(7)) * @bridge.number(v_zoom),
                  ),
                ]),
              ]),
            ])
            |> ignore
            for item_5486 in @bridge.entries(v_records) {
              let v_record : @bridge.V = item_5486
              if @bridge.truth(@bridge.invoke(v_trace, [v_record])) {
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
          }
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(road_indices_json),
        @bridge.value(bridge_indices_json),
        @bridge.value(building_masks_json),
        @bridge.value(camera_x),
        @bridge.value(camera_y),
        @bridge.value(zoom),
        @bridge.value(viewport_width),
        @bridge.value(viewport_height),
      ],
    ),
  )
}

///|
fn golden_draw_authoritative_energy_valley_transport_overlay(
  context : @dom.CanvasRenderingContext2D,
  buildings : Array[TownCanvasBuilding],
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  if !authoritative_energy_valley_transport_ready() {
    return
  }
  let camera_x = golden_valley_camera_x()
  let camera_y = golden_valley_camera_y()
  let zoom = golden_valley_camera_zoom()
  golden_draw_authoritative_energy_valley_transport(
    context,
    authoritative_energy_valley_transport_visible_indices_json(
      false, camera_x, camera_y, zoom, viewport_width, viewport_height,
    ),
    authoritative_energy_valley_transport_visible_indices_json(
      true, camera_x, camera_y, zoom, viewport_width, viewport_height,
    ),
    authoritative_energy_valley_transport_building_masks_json(buildings),
    camera_x,
    camera_y,
    zoom,
    viewport_width,
    viewport_height,
  )
}
