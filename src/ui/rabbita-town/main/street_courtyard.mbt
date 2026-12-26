///|
let street_factory : @energy_valley_contract.Place = @factory.controller_line().place(
  -55, 177,
)

///|
/// Local, illustrative street furniture; not a merchant, account or runtime agent.
/// The terrace shares the registered center's geographic basis and touches only
/// its south forecourt. The accepted OSM graph is copied, never mutated.
fn street_courtyard_point(place : String) -> (Double, Double)? {
  guard town_landmark_find("center") is Some(center) else { return None }
  let (x, z) = match place {
    "cafe" => (-75.0, 125.0)
    "seat" => (-15.0, 140.0)
    "stories" => (55.0, 125.0)
    "events" => (100.0, 125.0)
    "interior" => (20.0, 96.0)
    name if name == street_factory.name => {
      let origin = street_factory.footprint.vertices[0]
      (origin.x, origin.y)
    }
    _ => return None
  }
  let p = town_landmark_at(center, x, z)
  Some((p.x, p.y))
}

///|
fn street_courtyard_graph(
  graph : @landmark_routes.Graph,
) -> @landmark_routes.Graph {
  if graph.nodes.any(n => n.id == "courtyard-gate") {
    return graph
  }
  guard street_spawn() is Some(spawn) &&
    street_road_point(graph, spawn, 0.05) is Some(gate) else {
    return graph
  }
  let nodes = graph.nodes.copy()
  let edges : Array[@landmark_routes.Edge] = []
  nodes.push({ id: "courtyard-gate", x: gate.point.0, y: gate.point.1, })
  for i, edge in graph.edges {
    if i == gate.edge {
      edges.push({ a: edge.a, b: "courtyard-gate", bridge: edge.bridge, })
      edges.push({ a: "courtyard-gate", b: edge.b, bridge: edge.bridge, })
    } else {
      edges.push(edge)
    }
  }
  for
    place in [
      "cafe",
      "seat",
      "stories",
      "events",
      "interior",
      street_factory.name,
    ] {
    if street_courtyard_point(place) is Some(p) {
      nodes.push({ id: "courtyard-" + place, x: p.0, y: p.1, })
    }
  }
  for
    (a, b) in [
      ("gate", "seat"),
      ("seat", "cafe"),
      ("seat", street_factory.name),
      ("seat", "stories"),
      ("stories", "events"),
      ("stories", "interior"),
    ] {
    edges.push({ a: "courtyard-" + a, b: "courtyard-" + b, bridge: false, })
  }
  { nodes, edges, }
}

///|
fn street_visit_allowed(model : Model) -> Bool {
  model.street_living_room &&
  model.town_spatial_layer is Outdoor &&
  !model.neighborhood.open &&
  !model.factory_panel.open &&
  !model.energy_request_open &&
  !model.energy_intro_open &&
  model.dashboard_section is None &&
  !model.imported_outputs.open
}

///|
fn street_visit_begin(
  dispatch : Dispatch[Msg],
  model : Model,
  place : String,
  target~ : String = "",
) -> (Cmd, Model) {
  guard street_visit_allowed(model) else { return model_only_update(model) }
  // Keep exactly the advertised target, even across a live reordering.
  let model = { ..model, street_target_id: target, }
  if place == "seat" && model.street_seated {
    return model_only_update({
      ..model,
      street_seated: false,
      street_visit: "",
      street_visit_generation: model.street_visit_generation + 1,
    })
  }
  guard street_courtyard_point(place) is Some(goal) &&
    street_position(model) is Some(start) else {
    // The place list works before the first road graph arrives. Open
    // content without recording a walk or a visit that did not take place.
    return street_open_destination(dispatch, model, place)
  }
  let near = (start.0 - goal.0).abs() + (start.1 - goal.1).abs() < 0.08
  let next = if near { model } else { street_walk_to(model, goal) }
  if !near && !next.life_toast.is_empty() {
    return model_only_update(next)
  }
  let generation = next.street_visit_generation + 1
  let next = {
    ..next,
    street_visit: place,
    street_visit_generation: generation,
    street_seated: false,
    street_overview: false,
  }
  let seconds = if near || golden_prefers_reduced_motion() {
    0.0
  } else {
    next.street_motion
    .map(m => player_path_length(m.path) / player_walk_speed)
    .unwrap_or(0.0)
  }
  let command = @cmd.custom_cmd(scheduler => {
    street_after_walk((seconds * 1000.0 + 40.0).to_int(), () => {
      scheduler.add(dispatch(StreetVisitArrived(generation)))
    })
  })
  (command, next)
}

///|
fn street_visit_arrive(
  dispatch : Dispatch[Msg],
  model : Model,
  generation : Int32,
) -> (Cmd, Model) {
  guard generation == model.street_visit_generation &&
    street_visit_allowed(model) &&
    !model.street_visit.is_empty() else {
    return model_only_update(model)
  }
  let place = model.street_visit
  guard street_courtyard_point(place) is Some(goal) &&
    street_position(model) is Some(p) &&
    (p.0 - goal.0).abs() + (p.1 - goal.1).abs() < 0.1 else {
    return model_only_update(model)
  }
  let memories = model.street_memories.copy()
  if !memories.contains(place) {
    memories.push(place)
  }
  let next = {
    ..model,
    street_visit: "",
    street_seated: place == "seat",
    street_memories: memories,
  }
  street_open_destination(dispatch, next, place)
}

///|
fn street_open_destination(
  dispatch : Dispatch[Msg],
  next : Model,
  place : String,
) -> (Cmd, Model) {
  if place == street_factory.name {
    update(dispatch, FactoryEvent(OpenFloor), next)
  } else if place == "stories" || place == "events" {
    update(dispatch, OpenStreetContent(place, next.street_target_id), {
      ..next,
      street_target_id: "",
    })
  } else if place == "cafe" {
    (@cmd.custom_cmd(_ => street_cafe_open(), kind=@cmd.after_render), next)
  } else if place == "interior" {
    update(dispatch, OpenReferenceInterior, next)
  } else {
    model_only_update(next)
  }
}

///|
fn street_after_walk(ms : Int32, callback : () -> Unit) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_ms : @bridge.V, v_callback : @bridge.V) => {
        @bridge.invoke(@bridge.global("setTimeout"), [
          v_callback,
          @bridge.call(@bridge.global("Math"), "max", [@bridge.value(0), v_ms]),
        ])
      }),
      [@bridge.value(ms), @bridge.value(callback)],
    ),
  )
}

///|
fn street_courtyard_state(
  seated : Bool,
  visit : String,
  memories : String,
  archive : Bool,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_seated : @bridge.V,
        v_visit : @bridge.V,
        v_memories : @bridge.V,
        v_archive : @bridge.V,
      ) => {
        let v_root : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "documentElement",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_root))) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_root, "dataset"), "streetMenus"),
              ),
            ),
          ) {
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "streetMenus",
            @bridge.value("1"),
          )
          |> ignore
          let v_dismiss : @bridge.V = @bridge.value((v_e : @bridge.V) => {
            let v_menu : @bridge.V = @bridge.call(
              @bridge.global("document"),
              "querySelector",
              [@bridge.value(".street-menu[open]")],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_menu))) {
              return @bridge.missing
            }
            let v_escape : @bridge.V = @bridge.value(
              @bridge.equal(@bridge.get(v_e, "key"), @bridge.value("Escape")),
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "type"),
                      @bridge.value("keydown"),
                    ),
                  ),
                  () => @bridge.value(!@bridge.truth(v_escape)),
                ),
              ) {
              return @bridge.missing
            }
            let v_select : @bridge.V = @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_e, "type"),
                    @bridge.value("click"),
                  ),
                ),
                () => {
                  @bridge.method_if(@bridge.get(v_e, "target"), "closest", [
                    @bridge.value("button,a"),
                  ])
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.method_if(@bridge.get(v_e, "target"), "closest", [
                      @bridge.value(".street-dpad,#street-project-distribution"),
                    ]),
                  ),
                )
              },
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(v_escape, () => v_select),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_menu, "contains", [
                          @bridge.get(v_e, "target"),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.put(v_menu, "open", @bridge.value(false)) |> ignore
              if @bridge.truth(
                  @bridge.alternative(v_escape, () => {
                    @bridge.and_then(v_select, () => {
                      @bridge.call(v_menu, "contains", [
                        @bridge.get(@bridge.global("document"), "activeElement"),
                      ])
                    })
                  }),
                ) {
                @bridge.call(
                  @bridge.call(v_menu, "querySelector", [
                    @bridge.value("summary"),
                  ]),
                  "focus",
                  [@bridge.object([("preventScroll", @bridge.value(true))])],
                )
                |> ignore
              }
            }
            @bridge.missing
          })
          @bridge.call(@bridge.global("document"), "addEventListener", [
            @bridge.value("click"),
            v_dismiss,
          ])
          |> ignore
          @bridge.call(@bridge.global("document"), "addEventListener", [
            @bridge.value("keydown"),
            v_dismiss,
          ])
          |> ignore
          @bridge.call(@bridge.global("document"), "addEventListener", [
            @bridge.value("focusin"),
            v_dismiss,
          ])
          |> ignore
        }
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "streetSeated",
          @bridge.invoke(@bridge.global("String"), [v_seated]),
        )
        |> ignore
        @bridge.put(@bridge.get(v_root, "dataset"), "streetVisit", v_visit)
        |> ignore
        @bridge.put(
          @bridge.get(v_root, "dataset"),
          "streetMemories",
          v_memories,
        )
        |> ignore
        if @bridge.truth(v_archive) {
          @bridge.invoke(@bridge.global("queueMicrotask"), [
            @bridge.value(() => {
              let v_frame : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "getElementById",
                [@bridge.value("street-window")],
              )
              if @bridge.truth(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_frame)), () => {
                    @bridge.get(@bridge.get(v_frame, "dataset"), "loaded")
                  }),
                ) {
                return @bridge.missing
              }
              @bridge.put(
                @bridge.get(v_frame, "dataset"),
                "loaded",
                @bridge.value("1"),
              )
              |> ignore
              @bridge.call(
                @bridge.call(
                  @bridge.invoke(@bridge.global("__moonTownLoadCoffee"), []),
                  "then",
                  [
                    @bridge.value((v_m : @bridge.V) => {
                      @bridge.call(v_m, "streetWindow", [v_frame])
                    }),
                  ],
                ),
                "catch",
                [
                  @bridge.value(() => {
                    @bridge.remove(@bridge.get(v_frame, "dataset"), "loaded")
                    |> ignore
                    @bridge.missing
                  }),
                ],
              )
              |> ignore
              @bridge.missing
            }),
          ])
          |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(seated),
        @bridge.value(visit),
        @bridge.value(memories),
        @bridge.value(archive),
      ],
    ),
  )
}
