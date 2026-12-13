///|
/// Draws one compiled pedestrian link beneath town life and building mass.
/// The two-stroke treatment reads as a small paved path at normal zoom while
/// remaining quiet enough not to compete with the authored Wenyu road network.
fn golden_draw_ecosystem_spur_segment(
  context : @dom.CanvasRenderingContext2D,
  from_x : Double,
  from_y : Double,
  to_x : Double,
  to_y : Double,
  zoom : Double,
  begins_at_door : Bool,
  joins_road : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_from_x : @bridge.V,
        v_from_y : @bridge.V,
        v_to_x : @bridge.V,
        v_to_y : @bridge.V,
        v_zoom : @bridge.V,
        v_begins_at_door : @bridge.V,
        v_joins_road : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_context)), () => {
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.13), "<"))
            }),
          ) {
          return @bridge.missing
        }
        let v_z : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0.32),
          v_zoom,
        ])
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(69, 55, 39, .45)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1.25),
            @bridge.value(
              @bridge.number(@bridge.value(4.4)) * @bridge.number(v_z),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [v_from_x, v_from_y]) |> ignore
        @bridge.call(v_context, "lineTo", [v_to_x, v_to_y]) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.put(
          v_context,
          "strokeStyle",
          @bridge.value("rgba(230, 208, 157, .92)"),
        )
        |> ignore
        @bridge.put(
          v_context,
          "lineWidth",
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(0.75),
            @bridge.value(
              @bridge.number(@bridge.value(2.5)) * @bridge.number(v_z),
            ),
          ]),
        )
        |> ignore
        @bridge.call(v_context, "setLineDash", [
          @bridge.list([
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1.6),
              @bridge.value(
                @bridge.number(@bridge.value(3.5)) * @bridge.number(v_z),
              ),
            ]),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1.1),
              @bridge.value(
                @bridge.number(@bridge.value(2.2)) * @bridge.number(v_z),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [v_from_x, v_from_y]) |> ignore
        @bridge.call(v_context, "lineTo", [v_to_x, v_to_y]) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        if @bridge.truth(
            @bridge.and_then(v_begins_at_door, () => {
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.25), ">="))
            }),
          ) {
          @bridge.put(
            v_context,
            "fillStyle",
            @bridge.value("rgba(255, 220, 143, .94)"),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_from_x,
            v_from_y,
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1.2),
              @bridge.value(
                @bridge.number(@bridge.value(2.1)) * @bridge.number(v_z),
              ),
            ]),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(v_joins_road, () => {
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.22), ">="))
            }),
          ) {
          @bridge.put(
            v_context,
            "strokeStyle",
            @bridge.value("rgba(250, 230, 180, .72)"),
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(0.7),
              @bridge.value(
                @bridge.number(@bridge.value(1.2)) * @bridge.number(v_z),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_to_x,
            v_to_y,
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1.8),
              @bridge.value(
                @bridge.number(@bridge.value(3.1)) * @bridge.number(v_z),
              ),
            ]),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
        }
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(from_x),
        @bridge.value(from_y),
        @bridge.value(to_x),
        @bridge.value(to_y),
        @bridge.value(zoom),
        @bridge.value(begins_at_door),
        @bridge.value(joins_road),
      ],
    ),
  )
}

///|
/// Renders only genuinely indirect links. A building already touching a road
/// retains its direct frontage and therefore receives no duplicate decoration.
fn golden_draw_ecosystem_pedestrian_spurs(
  context : @dom.CanvasRenderingContext2D,
  snapshot : @energy_valley_contract.TownSnapshot,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  let zoom = golden_valley_camera_zoom()
  if zoom < 0.13 {
    return
  }
  let portal_node_ids : Map[@energy_valley_contract.StableId, Bool] = Map([])
  for place in snapshot.world.places {
    for portal in place.entrances {
      match portal.road_node_id {
        Some(node_id) => portal_node_ids[node_id] = true
        None => ()
      }
    }
  }
  for segment in snapshot.world.road_network.segments {
    if !(segment.road_class is @energy_valley_contract.Footpath) ||
      segment.centerline.length() < 2 {
      continue
    }
    for index in 0..<(segment.centerline.length() - 1) {
      let from = segment.centerline[index]
      let to = segment.centerline[index + 1]
      golden_draw_ecosystem_spur_segment(
        context,
        golden_screen_x(from.x, from.y, viewport_width),
        golden_screen_y(from.x, from.y, viewport_height),
        golden_screen_x(to.x, to.y, viewport_width),
        golden_screen_y(to.x, to.y, viewport_height),
        zoom,
        index == 0 && portal_node_ids.contains(segment.from_node_id),
        index == segment.centerline.length() - 2 &&
        segment.to_node_id.scope() == "road-node",
      )
    }
  }
}
