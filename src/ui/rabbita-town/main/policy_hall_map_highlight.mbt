///|
/// Policy Hall is carrying the current Changping youth-entrepreneurship
/// publication. Keep this identity separate from transient runtime work and
/// selection state so the landmark remains discoverable on an idle map.
fn golden_policy_hall_publication_highlight(module_key : String?) -> Bool {
  match module_key {
    Some(value) => normalize_module_binding_key(value) == "policy-hall"
    None => false
  }
}

///|
fn golden_policy_hall_publication_badge() -> String {
  "昌平青创政策"
}

///|
/// Draw a persistent, non-color-only publication marker after the building.
/// The halo is deliberately quieter than selection and runtime-alert rings;
/// reduced-motion users receive the same shape and text without pulsing.
fn golden_draw_policy_hall_publication_highlight(
  context : @dom.CanvasRenderingContext2D,
  ground_x : Double,
  ground_y : Double,
  top_y : Double,
  width : Double,
  depth : Double,
  zoom : Double,
  label : String,
  selected : Bool,
  reduced_motion : Bool,
  seconds : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_ground_x : @bridge.V,
        v_ground_y : @bridge.V,
        v_top_y : @bridge.V,
        v_width : @bridge.V,
        v_depth : @bridge.V,
        v_zoom : @bridge.V,
        v_label : @bridge.V,
        v_selected : @bridge.V,
        v_reduced_motion : @bridge.V,
        v_seconds : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_context)), () => {
                @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.09), "<"))
              }),
              () => @bridge.value(!@bridge.truth(v_label)),
            ),
          ) {
          return @bridge.missing
        }
        let v_z : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0.32),
          v_zoom,
        ])
        let v_pulse : @bridge.V = if @bridge.truth(v_reduced_motion) {
          @bridge.value(0.5)
        } else {
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(v_seconds) *
                    @bridge.number(@bridge.value(1.8)),
                  ),
                ]),
                @bridge.value(1),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          )
        }
        let v_ring_width : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(22),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_width, v_depth)) *
                  @bridge.number(@bridge.value(10.5)),
                ),
              ) *
              @bridge.number(v_z),
            ),
          ],
        )
        let v_ring_height : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(8),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.add(v_width, v_depth)) *
                  @bridge.number(@bridge.value(3.8)),
                ),
              ) *
              @bridge.number(v_z),
            ),
          ],
        )
        let v_badge_font : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(10),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(13),
              @bridge.value(
                @bridge.number(@bridge.value(11)) * @bridge.number(v_z),
              ),
            ]),
          ],
        )
        let v_badge_y : @bridge.V = @bridge.value(
          @bridge.number(v_top_y) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(30),
              @bridge.value(
                @bridge.number(@bridge.value(50)) * @bridge.number(v_z),
              ),
            ]),
          ),
        )
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          if @bridge.truth(v_selected) {
            @bridge.value("rgba(255,246,174,.94)")
          } else {
            @bridge.value("rgba(94,234,212,.86)")
          },
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1.4),
            @bridge.value(
              @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "setLineDash", [
          @bridge.list([
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(3),
              @bridge.value(
                @bridge.number(@bridge.value(5)) * @bridge.number(v_z),
              ),
            ]),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(2),
              @bridge.value(
                @bridge.number(@bridge.value(3)) * @bridge.number(v_z),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.put(
          v_context,
          "globalAlpha",
          if @bridge.truth(v_selected) {
            @bridge.value(0.94)
          } else {
            @bridge.add(
              @bridge.value(0.72),
              @bridge.value(
                @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.18)),
              ),
            )
          },
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "ellipse", [
          v_ground_x,
          @bridge.add(
            v_ground_y,
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
              ),
            ]),
          ),
          @bridge.value(
            @bridge.number(v_ring_width) *
            @bridge.number(
              @bridge.add(
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.035)),
                ),
              ),
            ),
          ),
          @bridge.value(
            @bridge.number(v_ring_height) *
            @bridge.number(
              @bridge.add(
                @bridge.value(1),
                @bridge.value(
                  @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.035)),
                ),
              ),
            ),
          ),
          @bridge.value(0),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        @bridge.put(v_context, "globalAlpha", @bridge.value(1)) |> ignore
        @bridge.put(
          v_context,
          "font",
          @bridge.value(
            "800 " +
            @bridge.text(v_badge_font) +
            "px \"PingFang SC\", \"Microsoft YaHei\", sans-serif",
          ),
        )
        |> ignore
        @bridge.put(v_context, "textAlign", @bridge.value("center")) |> ignore
        @bridge.put(v_context, "textBaseline", @bridge.value("middle"))
        |> ignore
        let v_text_width : @bridge.V = @bridge.get(
          @bridge.call(v_context, "measureText", [v_label]),
          "width",
        )
        let v_dot_size : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(3),
            @bridge.value(
              @bridge.number(@bridge.value(3.6)) * @bridge.number(v_z),
            ),
          ],
        )
        let v_gap : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(5),
          @bridge.value(@bridge.number(@bridge.value(6)) * @bridge.number(v_z)),
        ])
        let v_padding_x : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(8),
            @bridge.value(
              @bridge.number(@bridge.value(9)) * @bridge.number(v_z),
            ),
          ],
        )
        let v_badge_width : @bridge.V = @bridge.add(
          @bridge.add(
            @bridge.add(
              v_text_width,
              @bridge.value(
                @bridge.number(v_dot_size) * @bridge.number(@bridge.value(2)),
              ),
            ),
            v_gap,
          ),
          @bridge.value(
            @bridge.number(v_padding_x) * @bridge.number(@bridge.value(2)),
          ),
        )
        let v_badge_height : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [
            @bridge.value(21),
            @bridge.value(
              @bridge.number(v_badge_font) * @bridge.number(@bridge.value(1.75)),
            ),
          ],
        )
        let v_badge_left : @bridge.V = @bridge.value(
          @bridge.number(v_ground_x) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_badge_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        let v_badge_top : @bridge.V = @bridge.value(
          @bridge.number(v_badge_y) -
          @bridge.number(
            @bridge.value(
              @bridge.number(v_badge_height) / @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        @bridge.put(
          v_context,
          "shadowColor",
          @bridge.value("rgba(7,40,43,.25)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "shadowBlur",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(4),
            @bridge.value(
              @bridge.number(@bridge.value(8)) * @bridge.number(v_z),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          v_context,
          "shadowOffsetY",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(2),
            @bridge.value(
              @bridge.number(@bridge.value(3)) * @bridge.number(v_z),
            ),
          ]),
        )
        |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(240,253,250,.97)"),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "roundRect", [
          v_badge_left,
          v_badge_top,
          v_badge_width,
          v_badge_height,
          @bridge.value(
            @bridge.number(v_badge_height) / @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "shadowColor", @bridge.value("transparent"))
        |> ignore
        @bridge.put(v_context, "shadowBlur", @bridge.value(0)) |> ignore
        @bridge.put(v_context, "shadowOffsetY", @bridge.value(0)) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(13,148,136,.88)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(1.25)) * @bridge.number(v_z),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        let v_content_left : @bridge.V = @bridge.value(
          @bridge.number(v_ground_x) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.add(
                    v_text_width,
                    @bridge.value(
                      @bridge.number(v_dot_size) *
                      @bridge.number(@bridge.value(2)),
                    ),
                  ),
                  v_gap,
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
          ),
        )
        @bridge.put(
          v_context,
          "fillStyle",
          if @bridge.truth(v_selected) {
            @bridge.value("#d97706")
          } else {
            @bridge.value("#0d9488")
          },
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          @bridge.add(v_content_left, v_dot_size),
          v_badge_y,
          v_dot_size,
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(v_context, "fillStyle", @bridge.value("#134e4a")) |> ignore
        @bridge.call(v_context, "fillText", [
          v_label,
          @bridge.add(
            @bridge.add(
              @bridge.add(
                v_content_left,
                @bridge.value(
                  @bridge.number(v_dot_size) * @bridge.number(@bridge.value(2)),
                ),
              ),
              v_gap,
            ),
            @bridge.value(
              @bridge.number(v_text_width) / @bridge.number(@bridge.value(2)),
            ),
          ),
          @bridge.add(v_badge_y, @bridge.value(0.25)),
        ])
        |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          @bridge.value("rgba(240,253,250,.97)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(13,148,136,.88)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(@bridge.value(1.2)) * @bridge.number(v_z),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [
          @bridge.value(
            @bridge.number(v_ground_x) - @bridge.number(@bridge.value(4)),
          ),
          @bridge.value(
            @bridge.number(@bridge.add(v_badge_top, v_badge_height)) -
            @bridge.number(@bridge.value(0.5)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          @bridge.add(v_ground_x, @bridge.value(4)),
          @bridge.value(
            @bridge.number(@bridge.add(v_badge_top, v_badge_height)) -
            @bridge.number(@bridge.value(0.5)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "lineTo", [
          v_ground_x,
          @bridge.add(
            @bridge.add(v_badge_top, v_badge_height),
            @bridge.value(5),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "closePath", []) |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(ground_x),
        @bridge.value(ground_y),
        @bridge.value(top_y),
        @bridge.value(width),
        @bridge.value(depth),
        @bridge.value(zoom),
        @bridge.value(label),
        @bridge.value(selected),
        @bridge.value(reduced_motion),
        @bridge.value(seconds),
      ],
    ),
  )
}
