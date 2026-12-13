///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field")
priv struct MetroExit {
  /// Beijing Subway Line 17 overlay: the real northern terminus of Line 17
  /// sits inside the Energy Valley (未来科学城北站 opened 2023-12-30, with
  /// 未来科学城站 one stop south), so the town map draws the line as a
  /// stylized teal alignment through the eastern campus — the single most
  /// recognizable modern landmark of the real district.
  label : String
  destination : String
  x : Double
  y : Double
}

///|
priv struct MetroStation {
  name : String
  x : Double
  y : Double
  exits : Array[MetroExit]
}

///|
fn metro_line17_path() -> Array[(Double, Double)] {
  if authoritative_energy_valley_transport_ready() {
    let result : Array[(Double, Double)] = []
    for index in 0..<authoritative_energy_valley_metro_path_count() {
      result.push(
        (
          authoritative_energy_valley_metro_path_x(index).to_double() / 1000.0,
          authoritative_energy_valley_metro_path_y(index).to_double() / 1000.0,
        ),
      )
    }
    return result
  }
  if reference_line17_snapshot_ready() {
    let result : Array[(Double, Double)] = []
    for index in 0..<reference_line17_path_count() {
      result.push(
        (
          reference_line17_path_x_millis(index).to_double() / 1000.0,
          reference_line17_path_y_millis(index).to_double() / 1000.0,
        ),
      )
    }
    return result
  }
  [
    (139.5, 143.5),
    (136.0, 128.0),
    (131.5, 112.0),
    (128.0, 99.0),
    (126.5, 88.0), // 未来科学城站
    (125.5, 76.0),
    (125.0, 64.0),
    (125.0, 52.0), // 未来科学城北站
    (124.0, 38.0),
    (122.5, 20.0),
    // The alignment continues north off-map, but its semantic geometry ends
    // at the compiled world boundary. The visible stroke still reaches the
    // edge without publishing an out-of-bounds installation position.
    (121.5, 0.0),
  ]
}

///|
fn metro_line17_stations() -> Array[MetroStation] {
  if authoritative_energy_valley_transport_ready() {
    let result : Array[MetroStation] = []
    for station_index in 0..<authoritative_energy_valley_metro_station_count() {
      let exits : Array[MetroExit] = []
      for
        exit_index in 0..<authoritative_energy_valley_metro_exit_count(
          station_index,
        ) {
        exits.push({
          label: authoritative_energy_valley_metro_exit_label(
            station_index, exit_index,
          ),
          destination: authoritative_energy_valley_metro_exit_destination(
            station_index, exit_index,
          ),
          x: authoritative_energy_valley_metro_exit_x(station_index, exit_index).to_double() /
          1000.0,
          y: authoritative_energy_valley_metro_exit_y(station_index, exit_index).to_double() /
          1000.0,
        })
      }
      result.push({
        name: authoritative_energy_valley_metro_station_name(station_index),
        x: authoritative_energy_valley_metro_station_x(station_index).to_double() /
        1000.0,
        y: authoritative_energy_valley_metro_station_y(station_index).to_double() /
        1000.0,
        exits,
      })
    }
    return result
  }
  if reference_line17_snapshot_ready() {
    let result : Array[MetroStation] = []
    for station_index in 0..<reference_line17_station_count() {
      let exits : Array[MetroExit] = []
      for exit_index in 0..<reference_line17_exit_count(station_index) {
        exits.push({
          label: reference_line17_exit_label(station_index, exit_index),
          destination: reference_line17_exit_destination(
            station_index, exit_index,
          ),
          x: reference_line17_exit_x_millis(station_index, exit_index).to_double() /
          1000.0,
          y: reference_line17_exit_y_millis(station_index, exit_index).to_double() /
          1000.0,
        })
      }
      result.push({
        name: reference_line17_station_name(station_index),
        x: reference_line17_station_x_millis(station_index).to_double() / 1000.0,
        y: reference_line17_station_y_millis(station_index).to_double() / 1000.0,
        exits,
      })
    }
    return result
  }
  [
    {
      name: "未来科学城站",
      x: 126.5,
      y: 88.0,
      exits: [
        { label: "A", destination: "能源谷核心区", x: 124.8, y: 87.0, },
        { label: "B", destination: "能源谷核心区", x: 128.2, y: 89.0, },
      ],
    },
    {
      name: "未来科学城北站",
      x: 125.0,
      y: 52.0,
      exits: [
        { label: "C", destination: "英才北一街", x: 123.4, y: 51.0, },
        { label: "D", destination: "英才北一街", x: 126.7, y: 53.0, },
      ],
    },
  ]
}

///|
/// Resolve the exact display/installation point independently from the
/// integer portal threshold used by the legacy pathfinding seam.
fn metro_line17_station_exit_position(
  station_name : String,
  exit_label : String,
) -> (Double, Double)? {
  for station in metro_line17_stations() {
    if station.name != station_name {
      continue
    }
    for exit in station.exits {
      if exit.label == exit_label {
        return Some((exit.x, exit.y))
      }
    }
  }
  None
}

///|
fn metro_line17_close_detail_visible(zoom : Double) -> Bool {
  zoom >= 0.72
}

///|
/// One JS crossing draws the whole alignment: casing, teal body, and the
/// sleeper ticks, from screen-space points serialized by MoonBit.
fn golden_draw_metro_line(
  context : @dom.CanvasRenderingContext2D,
  points_json : String,
  zoom : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_points_json : @bridge.V,
        v_zoom : @bridge.V,
      ) => {
        let v_points : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [v_points_json],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [v_points]),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_points, "length"),
                    @bridge.value(2),
                    "<",
                  ),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_trace : @bridge.V = @bridge.value(() => {
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "moveTo", [
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.get(
              @bridge.get(v_points, @bridge.text(@bridge.value(0))),
              @bridge.text(@bridge.value(1)),
            ),
          ])
          |> ignore
          {
            let mut v_index : @bridge.V = @bridge.value(1)
            let mut first_234 = true
            while true {
              if first_234 {
                first_234 = false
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
                      @bridge.get(v_points, "length"),
                      "<",
                    ),
                  ),
                ) {
                break
              }
              let group_303 : @bridge.V = @bridge.get(
                v_points,
                @bridge.text(v_index),
              )
              let v_px : @bridge.V = @bridge.get(group_303, "0")
              let v_py : @bridge.V = @bridge.get(group_303, "1")
              let group_341 : @bridge.V = @bridge.get(
                v_points,
                @bridge.text(
                  @bridge.value(
                    @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
                  ),
                ),
              )
              let v_qx : @bridge.V = @bridge.get(group_341, "0")
              let v_qy : @bridge.V = @bridge.get(group_341, "1")
              @bridge.call(v_context, "quadraticCurveTo", [
                v_qx,
                v_qy,
                @bridge.value(
                  @bridge.number(@bridge.add(v_px, v_qx)) /
                  @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(
                  @bridge.number(@bridge.add(v_py, v_qy)) /
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
            }
          }
          let v_last : @bridge.V = @bridge.get(
            v_points,
            @bridge.text(
              @bridge.value(
                @bridge.number(@bridge.get(v_points, "length")) -
                @bridge.number(@bridge.value(1)),
              ),
            ),
          )
          @bridge.call(v_context, "lineTo", [
            @bridge.get(v_last, @bridge.text(@bridge.value(0))),
            @bridge.get(v_last, @bridge.text(@bridge.value(1))),
          ])
          |> ignore
          @bridge.missing
        })
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(245,253,255,0.85)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(2.4),
            @bridge.value(
              @bridge.number(@bridge.value(10)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.invoke(v_trace, []) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#00a3a8"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1.6),
            @bridge.value(
              @bridge.number(@bridge.value(6)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.invoke(v_trace, []) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [@bridge.value(context), @bridge.value(points_json), @bridge.value(zoom)],
    ),
  )
}

///|
fn golden_draw_metro_station(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  name : String,
  exit_summary : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_name : @bridge.V,
        v_exit_summary : @bridge.V,
      ) => {
        let v_radius : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(4),
          @bridge.value(
            @bridge.number(@bridge.value(13)) * @bridge.number(v_zoom),
          ),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          v_sx,
          v_sy,
          @bridge.add(
            v_radius,
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1.5),
              @bridge.value(
                @bridge.number(@bridge.value(3)) * @bridge.number(v_zoom),
              ),
            ]),
          ),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(255,255,255,0.92)"),
        )
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          v_sx,
          v_sy,
          v_radius,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#00a3a8")) |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#ffffff")) |> ignore
        let v_badge : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(7),
          @bridge.value(
            @bridge.number(@bridge.value(11)) * @bridge.number(v_zoom),
          ),
        ])
        @bridge.put(
          v_context,
          "font",
          @bridge.value("700 " + @bridge.text(v_badge) + "px sans-serif"),
        )
        |> ignore
        @bridge.put(v_context, "textAlign", @bridge.value("center")) |> ignore
        @bridge.put(v_context, "textBaseline", @bridge.value("middle"))
        |> ignore
        @bridge.call(v_context, "fillText", [
          @bridge.value("17"),
          v_sx,
          @bridge.add(
            v_sy,
            @bridge.value(
              @bridge.number(v_badge) * @bridge.number(@bridge.value(0.06)),
            ),
          ),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.16), ">=")),
          ) {
          let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_font_size : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(9),
              @bridge.value(
                @bridge.number(@bridge.value(22)) * @bridge.number(v_zoom),
              ),
            ],
          )
          @bridge.put(
            v_context,
            "font",
            @bridge.value("600 " + @bridge.text(v_font_size) + "px sans-serif"),
          )
          |> ignore
          let v_padding : @bridge.V = @bridge.value(
            @bridge.number(v_font_size) * @bridge.number(@bridge.value(0.45)),
          )
          v_width.val = @bridge.add(
            @bridge.get(
              @bridge.call(v_context, "measureText", [v_name]),
              "width",
            ),
            @bridge.value(
              @bridge.number(v_padding) * @bridge.number(@bridge.value(2)),
            ),
          )
          let v_lx : @bridge.V = @bridge.add(
            @bridge.add(v_sx, v_radius),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(4),
              @bridge.value(
                @bridge.number(@bridge.value(8)) * @bridge.number(v_zoom),
              ),
            ]),
          )
          let v_show_exit : @bridge.V = @bridge.and_then(
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.72), ">=")),
            () => v_exit_summary,
          )
          let v_ly : @bridge.V = @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_font_size) *
                @bridge.number(@bridge.value(0.75)),
              ),
            ),
          )
          let v_label_height : @bridge.V = if @bridge.truth(v_show_exit) {
            @bridge.value(
              @bridge.number(v_font_size) * @bridge.number(@bridge.value(2.45)),
            )
          } else {
            @bridge.value(
              @bridge.number(v_font_size) * @bridge.number(@bridge.value(1.5)),
            )
          }
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.value("rgba(8,25,32,0.72)"),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "roundRect", [
            v_lx,
            v_ly,
            @bridge.call(@bridge.global("Math"), "max", [
              v_width.val,
              if @bridge.truth(v_show_exit) {
                @bridge.add(
                  @bridge.get(
                    @bridge.call(v_context, "measureText", [v_exit_summary]),
                    "width",
                  ),
                  @bridge.value(
                    @bridge.number(v_padding) * @bridge.number(@bridge.value(2)),
                  ),
                )
              } else {
                v_width.val
              },
            ]),
            v_label_height,
            @bridge.value(
              @bridge.number(v_font_size) * @bridge.number(@bridge.value(0.4)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.put(v_context, "fillStyle", @bridge.value("#ecfeff"))
          |> ignore
          @bridge.put(v_context, "textAlign", @bridge.value("left")) |> ignore
          @bridge.call(v_context, "fillText", [
            v_name,
            @bridge.add(v_lx, v_padding),
            @bridge.add(
              v_ly,
              @bridge.value(
                @bridge.number(v_font_size) *
                @bridge.number(@bridge.value(0.78)),
              ),
            ),
          ])
          |> ignore
          if @bridge.truth(v_show_exit) {
            @bridge.put(
              v_context,
              "fillStyle",
              @bridge.value("rgba(207,250,254,0.82)"),
            )
            |> ignore
            @bridge.put(
              v_context,
              "font",
              @bridge.value(
                "500 " +
                @bridge.text(
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(8),
                    @bridge.value(
                      @bridge.number(v_font_size) *
                      @bridge.number(@bridge.value(0.78)),
                    ),
                  ]),
                ) +
                "px sans-serif",
              ),
            )
            |> ignore
            @bridge.call(v_context, "fillText", [
              v_exit_summary,
              @bridge.add(v_lx, v_padding),
              @bridge.add(
                v_ly,
                @bridge.value(
                  @bridge.number(v_font_size) *
                  @bridge.number(@bridge.value(1.72)),
                ),
              ),
            ])
            |> ignore
          }
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(name),
        @bridge.value(exit_summary),
      ],
    ),
  )
}

///|
/// A small glass-and-teal pavilion gives each typed exit a physical landmark,
/// rather than leaving the exit copy stranded in an unseen data field.
fn golden_draw_metro_station_exit(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  zoom : Double,
  label : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_zoom : @bridge.V,
        v_label : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.72), "<")),
          ) {
          return @bridge.missing
        }
        let v_width : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(5),
          @bridge.value(
            @bridge.number(@bridge.value(12)) * @bridge.number(v_zoom),
          ),
        ])
        let v_height : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(4),
          @bridge.value(
            @bridge.number(@bridge.value(10)) * @bridge.number(v_zoom),
          ),
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("rgba(5,30,35,0.28)"))
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          @bridge.add(v_sx, @bridge.value(2)),
          @bridge.add(v_sy, @bridge.value(2)),
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.72)),
          ),
          @bridge.value(
            @bridge.number(v_height) * @bridge.number(@bridge.value(0.36)),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(190,238,240,0.88)"),
        )
        |> ignore
        @bridge.put(v_context, "strokeStyle", @bridge.value("#007f84"))
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.8),
            @bridge.value(
              @bridge.number(@bridge.value(1.4)) * @bridge.number(v_zoom),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
              ),
            ),
          ),
          v_sy,
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) * @bridge.number(@bridge.value(0.34)),
              ),
            ),
          ),
          @bridge.value(@bridge.number(v_sy) - @bridge.number(v_height)),
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(v_width) * @bridge.number(@bridge.value(0.5)),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_height) * @bridge.number(@bridge.value(0.64)),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.add(
            v_sx,
            @bridge.value(
              @bridge.number(v_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
          v_sy,
        ])
        |> ignore
        @bridge.call(v_context, "closePath", []) |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#006c70")) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "roundRect", [
          @bridge.value(
            @bridge.number(v_sx) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_width) * @bridge.number(@bridge.value(0.24)),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_height) * @bridge.number(@bridge.value(1.35)),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_width) * @bridge.number(@bridge.value(0.48)),
          ),
          @bridge.value(
            @bridge.number(v_height) * @bridge.number(@bridge.value(0.58)),
          ),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_zoom),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#ffffff")) |> ignore
        @bridge.put(
          v_context,
          "font",
          @bridge.value(
            "700 " +
            @bridge.text(
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(6),
                @bridge.value(
                  @bridge.number(@bridge.value(9)) * @bridge.number(v_zoom),
                ),
              ]),
            ) +
            "px sans-serif",
          ),
        )
        |> ignore
        @bridge.put(v_context, "textAlign", @bridge.value("center")) |> ignore
        @bridge.put(v_context, "textBaseline", @bridge.value("middle"))
        |> ignore
        @bridge.call(v_context, "fillText", [
          v_label,
          v_sx,
          @bridge.value(
            @bridge.number(v_sy) -
            @bridge.number(
              @bridge.value(
                @bridge.number(v_height) * @bridge.number(@bridge.value(1.06)),
              ),
            ),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(zoom),
        @bridge.value(label),
      ],
    ),
  )
}

///|
/// Small floating legend so a first-time player understands the teal line.
fn render_metro_legend(
  _dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  if !model.metro_visible {
    return @html.nothing
  }
  div(class="metro-legend pointer-events-auto", [
    span(class="metro-legend-badge", "17"),
    span(class="metro-legend-copy", [
      div(class="metro-legend-title", "地铁 17 号线 · 贯穿能源谷"),
      div(
        class="metro-legend-sub",
        "未来科学城北 → 未来科学城 → 望京西 · 4 站到望京",
      ),
    ]),
  ])
}
