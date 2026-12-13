///|
/// The checked-in road graph is the single map presentation once it validates.
/// The URL no longer selects a separate preview surface.
fn energy_valley_intersection_reference_requested() -> Bool {
  if reference_osm_block_graph_ready() {
    reference_osm_cartoon_road_graph_prepare()
  } else {
    reference_intersection_preview_graph_ready()
  }
}

///|
fn intersection_reference_kind_glyph(kind : String) -> String {
  match kind {
    "t" => "T"
    "cross" => "+"
    "complex" => "*"
    _ => ""
  }
}

///|
fn intersection_reference_draw_marker(
  context : @dom.CanvasRenderingContext2D,
  sx : Double,
  sy : Double,
  glyph : String,
  confidence : String,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_sx : @bridge.V,
        v_sy : @bridge.V,
        v_glyph : @bridge.V,
        v_confidence : @bridge.V,
      ) => {
        let v_cartoon : @bridge.V = @bridge.value(
          @bridge.equal(v_confidence, @bridge.value("cartoon")),
        )
        let v_color : @bridge.V = if @bridge.truth(v_cartoon) {
          @bridge.value("#596b74")
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_confidence, @bridge.value("high"))),
          ) {
          @bridge.value("#4f7cff")
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_confidence, @bridge.value("medium"))),
          ) {
          @bridge.value("#f59e0b")
        } else {
          @bridge.value("#d946ef")
        }
        let v_review : @bridge.V = @bridge.value(
          @bridge.equal(v_confidence, @bridge.value("review")),
        )
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          v_sx,
          v_sy,
          if @bridge.truth(v_cartoon) {
            @bridge.value(4.5)
          } else {
            @bridge.value(5.2)
          },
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
          @bridge.value("rgba(255,255,255,0.94)"),
        )
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          v_sx,
          v_sy,
          if @bridge.truth(v_cartoon) {
            @bridge.value(3.2)
          } else {
            @bridge.value(3.9)
          },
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
          if @bridge.truth(v_review) {
            @bridge.value("rgba(29,23,36,0.88)")
          } else {
            v_color
          },
        )
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          if @bridge.truth(v_cartoon) {
            @bridge.value("rgba(44,55,60,0.88)")
          } else if @bridge.truth(v_review) {
            v_color
          } else {
            @bridge.value("rgba(20,28,42,0.88)")
          },
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          if @bridge.truth(v_review) {
            @bridge.value(1.5)
          } else {
            @bridge.value(1)
          },
        )
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(
          v_context,
          "fillStyle",
          if @bridge.truth(v_review) {
            v_color
          } else {
            @bridge.value("#101827")
          },
        )
        |> ignore
        @bridge.put(
          v_context,
          "font",
          @bridge.value(
            "800 " +
            @bridge.text(
              if @bridge.truth(v_cartoon) {
                @bridge.value(6.1)
              } else {
                @bridge.value(6.6)
              },
            ) +
            "px ui-monospace, SFMono-Regular, monospace",
          ),
        )
        |> ignore
        @bridge.put(v_context, "textAlign", @bridge.value("center")) |> ignore
        @bridge.put(v_context, "textBaseline", @bridge.value("middle"))
        |> ignore
        @bridge.call(v_context, "fillText", [
          v_glyph,
          v_sx,
          @bridge.add(v_sy, @bridge.value(0.2)),
        ])
        |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(sx),
        @bridge.value(sy),
        @bridge.value(glyph),
        @bridge.value(confidence),
      ],
    ),
  )
}

///|
/// Projects immutable authoring points through the same camera as the normal
/// map. The overlay has no hit targets and never participates in world state.
fn intersection_reference_draw_points(
  context : @dom.CanvasRenderingContext2D,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  if !reference_intersection_snapshot_ready() {
    return
  }
  for index in 0..<reference_intersection_count() {
    let x = reference_intersection_x_millis(index).to_double() / 1000.0
    let y = reference_intersection_y_millis(index).to_double() / 1000.0
    let sx = golden_screen_x(x, y, viewport_width)
    let sy = golden_screen_y(x, y, viewport_height)
    if sx < -12.0 ||
      sx > viewport_width.to_double() + 12.0 ||
      sy < -12.0 ||
      sy > viewport_height.to_double() + 12.0 {
      continue
    }
    intersection_reference_draw_marker(
      context,
      sx,
      sy,
      intersection_reference_kind_glyph(reference_intersection_kind(index)),
      reference_intersection_confidence(index),
    )
  }
}

///|
/// Compact calibration cue over the existing HUD. Detailed provenance stays
/// in the authoring asset instead of displacing normal map controls.
fn render_intersection_reference_legend() -> @rabbita.Html {
  if !reference_intersection_snapshot_ready() {
    return div(class="intersection-reference-legend pointer-events-none", [
      span(class="intersection-reference-badge", "!"),
      span(class="intersection-reference-summary", "路口校准未加载"),
      span(class="intersection-reference-cue", "原地图不变"),
    ])
  }
  if reference_intersection_preview_graph_ready() {
    if reference_osm_block_graph_ready() {
      return div(class="intersection-reference-legend pointer-events-none", [
        span(class="intersection-reference-badge", "路"),
        span(
          class="intersection-reference-summary",
          "完整路网 · \{reference_osm_cartoon_road_junction_count()} 路口 / \{reference_osm_cartoon_road_edge_count()} 路段",
        ),
        span(
          class="intersection-reference-detail",
          "· 保留路网连接 · \{reference_osm_cartoon_road_cycle_count()} 个环路",
        ),
        span(
          class="intersection-reference-cue",
          town_design_registration_summary(),
        ),
        span(
          class="intersection-reference-detail",
          "橙虚线：原始 OSM · 玫红：水域冲突",
        ),
        span(
          id="energy-valley-coordinate-readout",
          class="intersection-reference-coordinate",
          "X — · Y —",
        ),
      ])
    }
    return div(class="intersection-reference-legend pointer-events-none", [
      span(class="intersection-reference-badge", "+"),
      span(
        class="intersection-reference-summary",
        "路口路网 · \{reference_intersection_preview_node_count()} 点 / \{reference_intersection_preview_edge_count()} 段",
      ),
      span(
        class="intersection-reference-detail",
        "· 桥段 \{reference_intersection_preview_bridge_count()} · 高 \{reference_intersection_high_count()} · 中 \{reference_intersection_medium_count()} · 复核 \{reference_intersection_review_count()}（端点 \{reference_intersection_source_branch_count()}）",
      ),
      span(
        class="intersection-reference-cue",
        if reference_osm_block_graph_ready() {
          "OSM 街区路网"
        } else {
          "当前路网"
        },
      ),
      span(
        id="energy-valley-coordinate-readout",
        class="intersection-reference-coordinate",
        "X — · Y —",
      ),
    ])
  }
  div(class="intersection-reference-legend pointer-events-none", [
    span(class="intersection-reference-badge", "!"),
    span(
      class="intersection-reference-summary",
      "路网未通过校验 · 原地图 + \{reference_intersection_count()} 路口",
    ),
    span(
      class="intersection-reference-detail",
      "· 高 \{reference_intersection_high_count()} · 中 \{reference_intersection_medium_count()} · 复核 \{reference_intersection_review_count()}",
    ),
    span(class="intersection-reference-cue", "仅校准"),
    span(
      id="energy-valley-coordinate-readout",
      class="intersection-reference-coordinate",
      "X — · Y —",
    ),
  ])
}
