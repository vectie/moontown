///|
/// The ecosystem overlay is deliberately downstream of the semantic world
/// snapshot. It never invents a second coordinate system: every vignette,
/// attention beacon, and relationship line is anchored to an existing place,
/// entrance, or runtime binding from the compiled Energy Valley world.
fn ecosystem_canvas_place_for_building(
  snapshot : EcosystemWorldSnapshot,
  building : GoldenValleyBuilding,
) -> EcosystemPlace? {
  let runtime_key = golden_valley_building_module_key(building)
  if !runtime_key.is_empty() {
    for place in snapshot.places {
      match place.runtime.runtime_key {
        Some(key) if ecosystem_runtime_key_matches(key, runtime_key) =>
          return Some(place)
        _ => ()
      }
    }
  }
  let custom_id = ecosystem_custom_place_id(building)
  match ecosystem_place_by_id(snapshot, custom_id) {
    Some(place) => Some(place)
    None => {
      for place in snapshot.places {
        if place.footprint.x == building.x &&
          place.footprint.y == building.y &&
          place.footprint.width == building.width &&
          place.footprint.depth == building.depth {
          return Some(place)
        }
      }
      None
    }
  }
}

///|
fn ecosystem_canvas_profile_scene_kind(
  profile : EcosystemPlaceProfile,
) -> String {
  match profile.id {
    "town-shell" | "policy-hall" | "vitality-dashboard" => "civic"
    "social-square" | "talent-avenue" => "social"
    "valley-market" | "contest-express" => "market"
    "ai-garden" => "garden"
    "resident-twins" => "home"
    "physical-bridge" => "infrastructure"
    id if id.has_prefix("research-") => "research"
    _ =>
      match profile.style {
        "custom-home" | "home" | "row" | "courtyard" => "home"
        "custom-hall" | "hall" | "plaza" => "social"
        "garden" | "campus" => "garden"
        "market" => "market"
        "custom-lab" | "lab" | "custom-tower" | "tower" => "research"
        _ => "civic"
      }
  }
}

///|
/// The parcel program is the bounded procedural DNA for a place. It selects
/// the street-level vignette while the authored Wenyu footprint remains
/// authoritative. Legacy profile styling is used only for unprogrammed
/// landmarks and migration-edge places.
fn ecosystem_canvas_scene_kind(
  profile : EcosystemPlaceProfile,
  place : @energy_valley_contract.Place?,
) -> String {
  match place {
    Some(semantic_place) =>
      match semantic_place.program_id {
        Some(program_id) =>
          match program_id.local_key() {
            "research-lab" => "research"
            "research-garden"
            | "park-pavilion"
            | "park-commons"
            | "waterfront-walk" => "garden"
            "street-homes" | "residential-court" => "home"
            "valley-market" | "waterfront-pavilion" => "market"
            "civic-court" | "mixed-court" => "social"
            "transit-hall" | "transit-court" => "infrastructure"
            "civic-hall" => "civic"
            _ => ecosystem_canvas_profile_scene_kind(profile)
          }
        None => ecosystem_canvas_profile_scene_kind(profile)
      }
    None => ecosystem_canvas_profile_scene_kind(profile)
  }
}

///|
fn ecosystem_canvas_behavior_color(behavior : EcosystemBehavior) -> String {
  match behavior {
    Coordinate => "#f6c85f"
    Research | Learn => "#a5b4fc"
    Review => "#fcd34d"
    Exchange | Celebrate => "#f9a8d4"
    Observe | Browse => "#67e8f9"
    Walk | Deliver => "#7dd3fc"
    Rest => "#fdba74"
  }
}

///|
fn ecosystem_canvas_attention_total(
  attention : EcosystemAttentionProfile,
) -> Int32 {
  (
    attention.urgency * 3 +
    attention.activity * 2 +
    attention.social +
    attention.novelty +
    attention.visual
  ) /
  8
}

///|
fn ecosystem_canvas_semantic_attention(
  snapshot : @energy_valley_contract.TownSnapshot,
  place : @energy_valley_contract.Place,
) -> Int32 {
  let target_ids : Map[@energy_valley_contract.StableId, Bool] = Map([])
  let mut score = 0
  for target in snapshot.world.attention_targets {
    if target.owner_id == Some(place.id) {
      target_ids[target.id] = true
      score += target.base_salience_per_mille / 10
    }
  }
  for signal in snapshot.active_signals() {
    if target_ids.contains(signal.target_id) {
      score += signal.intensity_per_mille / 10
    }
  }
  score.min(100)
}

///|
fn ecosystem_canvas_semantic_attention_tone(
  snapshot : @energy_valley_contract.TownSnapshot,
  place : @energy_valley_contract.Place,
  presence : EcosystemPlacePresenceView,
) -> String {
  if presence.runtime_inside_count > 0 || presence.runtime_arriving_count > 0 {
    return "live"
  }
  let target_ids : Map[@energy_valley_contract.StableId, Bool] = Map([])
  for target in snapshot.world.attention_targets {
    if target.owner_id == Some(place.id) {
      target_ids[target.id] = true
    }
  }
  for signal in snapshot.active_signals() {
    if target_ids.contains(signal.target_id) {
      if signal.kind is @energy_valley_contract.Need &&
        signal.intensity_per_mille >= 800 {
        return "urgent"
      }
      if signal.kind is @energy_valley_contract.Social {
        return "social"
      }
    }
  }
  "ambient"
}

///|
fn ecosystem_canvas_attention_label(
  profile : EcosystemPlaceProfile,
  presence : EcosystemPlacePresenceView,
) -> String {
  if presence.runtime_inside_count > 0 {
    "真实工作 · 在场"
  } else if presence.runtime_arriving_count > 0 {
    "真实工作 · 在途"
  } else {
    profile.characteristic
  }
}

///|
fn golden_draw_ecosystem_place_vignette(
  context : @dom.CanvasRenderingContext2D,
  ground_x : Double,
  ground_y : Double,
  entrance_x : Double,
  entrance_y : Double,
  zoom : Double,
  floors : Int32,
  scene_kind : String,
  accent : String,
  glyph : String,
  label : String,
  tone : String,
  attention : Int32,
  occupancy : Int32,
  arrivals : Int32,
  departures : Int32,
  activity_glyph : String,
  activity_label : String,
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
        v_entrance_x : @bridge.V,
        v_entrance_y : @bridge.V,
        v_zoom : @bridge.V,
        v_floors : @bridge.V,
        v_scene_kind : @bridge.V,
        v_accent : @bridge.V,
        v_glyph : @bridge.V,
        v_label : @bridge.V,
        v_tone : @bridge.V,
        v_attention : @bridge.V,
        v_occupancy : @bridge.V,
        v_arrivals : @bridge.V,
        v_departures : @bridge.V,
        v_activity_glyph : @bridge.V,
        v_activity_label : @bridge.V,
        v_selected : @bridge.V,
        v_reduced_motion : @bridge.V,
        v_seconds : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_context)), () => {
              @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.09), "<"))
            }),
          ) {
          return @bridge.missing
        }
        let v_z : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0.32),
          v_zoom,
        ])
        let v_phase : @bridge.V = if @bridge.truth(v_reduced_motion) {
          @bridge.value(0)
        } else {
          v_seconds
        }
        let v_roof_y : @bridge.V = @bridge.value(
          @bridge.number(v_ground_y) -
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(18),
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(18),
                    @bridge.value(
                      @bridge.number(v_floors) *
                      @bridge.number(@bridge.value(7)),
                    ),
                  ),
                ) *
                @bridge.number(v_z),
              ),
            ]),
          ),
        )
        let v_pulse : @bridge.V = if @bridge.truth(v_reduced_motion) {
          @bridge.value(0.5)
        } else {
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.call(@bridge.global("Math"), "sin", [
                  @bridge.value(
                    @bridge.number(v_phase) * @bridge.number(@bridge.value(2.1)),
                  ),
                ]),
                @bridge.value(1),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          )
        }
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "lineCap", @bridge.value("round")) |> ignore
        @bridge.put(v_context, "lineJoin", @bridge.value("round")) |> ignore
        let v_active_people : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "max",
          [@bridge.value(0), @bridge.add(v_occupancy, v_arrivals)],
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(v_active_people, @bridge.value(0), ">"),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_departures, @bridge.value(0), ">"),
                )
              },
            ),
          ) {
          let v_activity_radius : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(3.2),
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(4.5),
                    @bridge.value(
                      @bridge.number(v_active_people) *
                      @bridge.number(@bridge.value(1.15)),
                    ),
                  ),
                ) *
                @bridge.number(v_z),
              ),
            ],
          )
          let v_activity_glow : @bridge.V = @bridge.call(
            v_context,
            "createRadialGradient",
            [
              v_entrance_x,
              @bridge.value(
                @bridge.number(v_entrance_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
                  ),
                ),
              ),
              @bridge.value(0),
              v_entrance_x,
              @bridge.value(
                @bridge.number(v_entrance_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_activity_radius) *
                @bridge.number(@bridge.value(3.2)),
              ),
            ],
          )
          @bridge.call(v_activity_glow, "addColorStop", [
            @bridge.value(0),
            @bridge.value("rgba(255,219,143,.62)"),
          ])
          |> ignore
          @bridge.call(v_activity_glow, "addColorStop", [
            @bridge.value(1),
            @bridge.value("rgba(255,208,118,0)"),
          ])
          |> ignore
          @bridge.put(
            v_context,
            "globalAlpha",
            @bridge.add(
              @bridge.value(0.22),
              @bridge.value(
                @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.14)),
              ),
            ),
          )
          |> ignore
          @bridge.put(v_context, "fillStyle", v_activity_glow) |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_entrance_x,
            @bridge.value(
              @bridge.number(v_entrance_y) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(@bridge.value(2)) * @bridge.number(v_z),
                ),
              ),
            ),
            @bridge.value(
              @bridge.number(v_activity_radius) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(2.4),
                  @bridge.value(
                    @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.3)),
                  ),
                ),
              ),
            ),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "fill", []) |> ignore
          @bridge.put(v_context, "globalAlpha", @bridge.value(1)) |> ignore
          let v_shown : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "min",
            [
              @bridge.value(3),
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(1),
                v_active_people,
              ]),
            ],
          )
          {
            let mut v_index : @bridge.V = @bridge.value(0)
            let mut first_1490 = true
            while true {
              if first_1490 {
                first_1490 = false
              } else {
                ({
                  v_index = @bridge.add(v_index, @bridge.value(1))
                  v_index
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_index, v_shown, "<")),
                ) {
                break
              }
              let v_offset : @bridge.V = @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_index) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_shown) -
                            @bridge.number(@bridge.value(1)),
                          ),
                        ) /
                        @bridge.number(@bridge.value(2)),
                      ),
                    ),
                  ),
                ) *
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "max", [
                    @bridge.value(3),
                    @bridge.value(
                      @bridge.number(@bridge.value(4.6)) * @bridge.number(v_z),
                    ),
                  ]),
                ),
              )
              @bridge.put(
                v_context,
                "fillStyle",
                if @bridge.truth(
                    @bridge.value(@bridge.compare(v_index, v_occupancy, "<")),
                  ) {
                  @bridge.value("#f8e1a5")
                } else {
                  v_accent
                },
              )
              |> ignore
              @bridge.call(v_context, "beginPath", []) |> ignore
              @bridge.call(v_context, "arc", [
                @bridge.add(v_entrance_x, v_offset),
                @bridge.value(
                  @bridge.number(v_entrance_y) -
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "max", [
                      @bridge.value(2),
                      @bridge.value(
                        @bridge.number(@bridge.value(4)) * @bridge.number(v_z),
                      ),
                    ]),
                  ),
                ),
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(1.5),
                  @bridge.value(
                    @bridge.number(@bridge.value(2.35)) * @bridge.number(v_z),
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
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(v_zoom, @bridge.value(0.42), ">="),
                ),
                () => v_selected,
              ),
            ) {
            let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_activity_text : @bridge.V = if @bridge.truth(
                @bridge.and_then(v_selected, () => v_activity_label),
              ) {
              @bridge.value(
                "" +
                @bridge.text(v_activity_glyph) +
                " " +
                @bridge.text(v_activity_label) +
                "",
              )
            } else {
              @bridge.value(
                "" +
                @bridge.text(v_activity_glyph) +
                " " +
                @bridge.text(v_occupancy) +
                " 在内" +
                @bridge.text(
                  if @bridge.truth(v_arrivals) {
                    @bridge.value(" · " + @bridge.text(v_arrivals) + " 将到")
                  } else {
                    @bridge.value("")
                  },
                ) +
                "",
              )
            }
            let v_font_size : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "max",
              [
                @bridge.value(8),
                @bridge.value(
                  @bridge.number(@bridge.value(10)) * @bridge.number(v_z),
                ),
              ],
            )
            @bridge.put(
              v_context,
              "font",
              @bridge.value(
                "650 " +
                @bridge.text(v_font_size) +
                "px ui-sans-serif, system-ui, sans-serif",
              ),
            )
            |> ignore
            let v_padding : @bridge.V = @bridge.value(
              @bridge.number(v_font_size) * @bridge.number(@bridge.value(0.52)),
            )
            v_width.val = @bridge.call(@bridge.global("Math"), "min", [
              @bridge.value(190),
              @bridge.add(
                @bridge.get(
                  @bridge.call(v_context, "measureText", [v_activity_text]),
                  "width",
                ),
                @bridge.value(
                  @bridge.number(v_padding) * @bridge.number(@bridge.value(2)),
                ),
              ),
            ])
            let v_top : @bridge.V = @bridge.add(
              v_entrance_y,
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(5),
                @bridge.value(
                  @bridge.number(@bridge.value(8)) * @bridge.number(v_z),
                ),
              ]),
            )
            @bridge.put(
              v_context,
              "fillStyle",
              @bridge.value("rgba(16,24,32,.82)"),
            )
            |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "roundRect", [
              @bridge.value(
                @bridge.number(v_entrance_x) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_width.val) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
              ),
              v_top,
              v_width.val,
              @bridge.value(
                @bridge.number(v_font_size) * @bridge.number(@bridge.value(1.5)),
              ),
              @bridge.value(
                @bridge.number(v_font_size) *
                @bridge.number(@bridge.value(0.55)),
              ),
            ])
            |> ignore
            @bridge.call(v_context, "fill", []) |> ignore
            @bridge.put(v_context, "fillStyle", @bridge.value("#fff3cf"))
            |> ignore
            @bridge.put(v_context, "textAlign", @bridge.value("center"))
            |> ignore
            @bridge.put(v_context, "textBaseline", @bridge.value("middle"))
            |> ignore
            @bridge.call(v_context, "fillText", [
              v_activity_text,
              v_entrance_x,
              @bridge.add(
                v_top,
                @bridge.value(
                  @bridge.number(v_font_size) *
                  @bridge.number(@bridge.value(0.75)),
                ),
              ),
              @bridge.value(
                @bridge.number(v_width.val) - @bridge.number(v_padding),
              ),
            ])
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_zoom, @bridge.value(0.24), ">=")),
          ) {
          let v_unit : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(1.2),
            @bridge.value(
              @bridge.number(@bridge.value(3.5)) * @bridge.number(v_z),
            ),
          ])
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_scene_kind, @bridge.value("social")),
              ),
            ) {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_3137 = true
            while true {
              if first_3137 {
                first_3137 = false
              } else {
                ({
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(3), "<")),
                ) {
                break
              }
              let v_angle : @bridge.V = @bridge.add(
                @bridge.value(
                  @bridge.number(v_phase) * @bridge.number(@bridge.value(0.18)),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(
                            @bridge.get(@bridge.global("Math"), "PI"),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                  ) /
                  @bridge.number(@bridge.value(3)),
                ),
              )
              let v_px : @bridge.V = @bridge.add(
                v_entrance_x,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                      ) *
                      @bridge.number(v_unit),
                    ),
                  ) *
                  @bridge.number(@bridge.value(2.2)),
                ),
              )
              let v_py : @bridge.V = @bridge.add(
                v_entrance_y,
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                      ) *
                      @bridge.number(v_unit),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.9)),
                ),
              )
              @bridge.put(
                v_context,
                "fillStyle",
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                  ) {
                  v_accent
                } else {
                  @bridge.value("rgba(255,239,198,.86)")
                },
              )
              |> ignore
              @bridge.call(v_context, "beginPath", []) |> ignore
              @bridge.call(v_context, "arc", [
                v_px,
                @bridge.value(@bridge.number(v_py) - @bridge.number(v_unit)),
                @bridge.value(
                  @bridge.number(v_unit) * @bridge.number(@bridge.value(0.62)),
                ),
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
              @bridge.call(v_context, "fill", []) |> ignore
            }
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_scene_kind, @bridge.value("market")),
              ),
            ) {
            let mut v_i : @bridge.V = @bridge.value(
              -@bridge.number(@bridge.value(1)),
            )
            let mut first_3595 = true
            while true {
              if first_3595 {
                first_3595 = false
              } else {
                ({
                  v_i = @bridge.add(v_i, @bridge.value(2))
                  v_i
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(1), "<=")),
                ) {
                break
              }
              @bridge.put(
                v_context,
                "fillStyle",
                if @bridge.truth(
                    @bridge.value(@bridge.compare(v_i, @bridge.value(0), "<")),
                  ) {
                  v_accent
                } else {
                  @bridge.value("#f8cf76")
                },
              )
              |> ignore
              @bridge.call(v_context, "fillRect", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      v_entrance_x,
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_i) * @bridge.number(v_unit),
                          ),
                        ) *
                        @bridge.number(@bridge.value(2.1)),
                      ),
                    ),
                  ) -
                  @bridge.number(v_unit),
                ),
                @bridge.value(
                  @bridge.number(v_entrance_y) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_unit) *
                      @bridge.number(@bridge.value(2.6)),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(v_unit) * @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(
                  @bridge.number(v_unit) * @bridge.number(@bridge.value(1.15)),
                ),
              ])
              |> ignore
              @bridge.put(
                v_context,
                "strokeStyle",
                @bridge.value("rgba(58,36,26,.72)"),
              )
              |> ignore
              @bridge.put(
                v_context,
                "lineWidth",
                @bridge.call(@bridge.global("Math"), "max", [
                  @bridge.value(0.7),
                  v_z,
                ]),
              )
              |> ignore
              @bridge.call(v_context, "strokeRect", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      v_entrance_x,
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_i) * @bridge.number(v_unit),
                          ),
                        ) *
                        @bridge.number(@bridge.value(2.1)),
                      ),
                    ),
                  ) -
                  @bridge.number(v_unit),
                ),
                @bridge.value(
                  @bridge.number(v_entrance_y) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_unit) *
                      @bridge.number(@bridge.value(2.6)),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(v_unit) * @bridge.number(@bridge.value(2)),
                ),
                @bridge.value(
                  @bridge.number(v_unit) * @bridge.number(@bridge.value(1.15)),
                ),
              ])
              |> ignore
            }
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_scene_kind, @bridge.value("garden")),
              ),
            ) {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_4158 = true
            while true {
              if first_4158 {
                first_4158 = false
              } else {
                ({
                  v_i = @bridge.add(v_i, @bridge.value(1))
                  v_i
                })
                |> ignore
              }
              if !@bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(5), "<")),
                ) {
                break
              }
              let v_angle : @bridge.V = @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(
                            @bridge.get(@bridge.global("Math"), "PI"),
                          ),
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                  ) /
                  @bridge.number(@bridge.value(5)),
                ),
                @bridge.value(
                  @bridge.number(v_phase) * @bridge.number(@bridge.value(0.08)),
                ),
              )
              @bridge.put(
                v_context,
                "fillStyle",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.number(v_i) % @bridge.number(@bridge.value(2)),
                    ),
                  ) {
                  v_accent
                } else {
                  @bridge.value("#fde68a")
                },
              )
              |> ignore
              @bridge.call(v_context, "beginPath", []) |> ignore
              @bridge.call(v_context, "arc", [
                @bridge.add(
                  v_entrance_x,
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.call(@bridge.global("Math"), "cos", [v_angle]),
                        ) *
                        @bridge.number(v_unit),
                      ),
                    ) *
                    @bridge.number(@bridge.value(2.5)),
                  ),
                ),
                @bridge.add(
                  v_entrance_y,
                  @bridge.value(
                    @bridge.number(
                      @bridge.call(@bridge.global("Math"), "sin", [v_angle]),
                    ) *
                    @bridge.number(v_unit),
                  ),
                ),
                @bridge.value(
                  @bridge.number(v_unit) * @bridge.number(@bridge.value(0.48)),
                ),
                @bridge.value(0),
                @bridge.value(
                  @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                  @bridge.number(@bridge.value(2)),
                ),
              ])
              |> ignore
              @bridge.call(v_context, "fill", []) |> ignore
            }
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_scene_kind, @bridge.value("research")),
              ),
            ) {
            @bridge.put(v_context, "strokeStyle", v_accent) |> ignore
            @bridge.put(
              v_context,
              "globalAlpha",
              @bridge.add(
                @bridge.value(0.42),
                @bridge.value(
                  @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.4)),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.8),
                @bridge.value(
                  @bridge.number(@bridge.value(1.5)) * @bridge.number(v_z),
                ),
              ]),
            )
            |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "moveTo", [
              @bridge.value(
                @bridge.number(v_entrance_x) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_unit) * @bridge.number(@bridge.value(2.4)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_entrance_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_unit) * @bridge.number(@bridge.value(0.3)),
                  ),
                ),
              ),
            ])
            |> ignore
            @bridge.call(v_context, "quadraticCurveTo", [
              v_entrance_x,
              @bridge.value(
                @bridge.number(v_entrance_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_unit) *
                    @bridge.number(@bridge.add(@bridge.value(2.2), v_pulse)),
                  ),
                ),
              ),
              @bridge.add(
                v_entrance_x,
                @bridge.value(
                  @bridge.number(v_unit) * @bridge.number(@bridge.value(2.4)),
                ),
              ),
              @bridge.value(
                @bridge.number(v_entrance_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_unit) * @bridge.number(@bridge.value(0.3)),
                  ),
                ),
              ),
            ])
            |> ignore
            @bridge.call(v_context, "stroke", []) |> ignore
            @bridge.put(v_context, "globalAlpha", @bridge.value(1)) |> ignore
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_scene_kind, @bridge.value("home"))),
            ) {
            let v_glow : @bridge.V = @bridge.call(
              v_context,
              "createRadialGradient",
              [
                v_entrance_x,
                @bridge.value(
                  @bridge.number(v_entrance_y) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_unit) *
                      @bridge.number(@bridge.value(1.8)),
                    ),
                  ),
                ),
                @bridge.value(0),
                v_entrance_x,
                @bridge.value(
                  @bridge.number(v_entrance_y) -
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(v_unit) *
                      @bridge.number(@bridge.value(1.8)),
                    ),
                  ),
                ),
                @bridge.value(
                  @bridge.number(v_unit) * @bridge.number(@bridge.value(3.2)),
                ),
              ],
            )
            @bridge.call(v_glow, "addColorStop", [
              @bridge.value(0),
              @bridge.value("rgba(255,208,118,.64)"),
            ])
            |> ignore
            @bridge.call(v_glow, "addColorStop", [
              @bridge.value(1),
              @bridge.value("rgba(255,208,118,0)"),
            ])
            |> ignore
            @bridge.put(v_context, "fillStyle", v_glow) |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "arc", [
              v_entrance_x,
              @bridge.value(
                @bridge.number(v_entrance_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_unit) * @bridge.number(@bridge.value(1.8)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_unit) * @bridge.number(@bridge.value(3.2)),
              ),
              @bridge.value(0),
              @bridge.value(
                @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                @bridge.number(@bridge.value(2)),
              ),
            ])
            |> ignore
            @bridge.call(v_context, "fill", []) |> ignore
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(v_scene_kind, @bridge.value("infrastructure")),
              ),
            ) {
            @bridge.put(v_context, "strokeStyle", v_accent) |> ignore
            @bridge.put(
              v_context,
              "globalAlpha",
              @bridge.add(
                @bridge.value(0.5),
                @bridge.value(
                  @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.35)),
                ),
              ),
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.8),
                @bridge.value(
                  @bridge.number(@bridge.value(1.3)) * @bridge.number(v_z),
                ),
              ]),
            )
            |> ignore
            {
              let mut v_ring : @bridge.V = @bridge.value(1)
              let mut first_5744 = true
              while true {
                if first_5744 {
                  first_5744 = false
                } else {
                  ({
                    v_ring = @bridge.add(v_ring, @bridge.value(1))
                    v_ring
                  })
                  |> ignore
                }
                if !@bridge.truth(
                    @bridge.value(
                      @bridge.compare(v_ring, @bridge.value(2), "<="),
                    ),
                  ) {
                  break
                }
                @bridge.call(v_context, "beginPath", []) |> ignore
                @bridge.call(v_context, "arc", [
                  v_entrance_x,
                  @bridge.value(
                    @bridge.number(v_entrance_y) - @bridge.number(v_unit),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_unit) * @bridge.number(v_ring),
                      ),
                    ) *
                    @bridge.number(
                      @bridge.add(
                        @bridge.value(1.6),
                        @bridge.value(
                          @bridge.number(v_pulse) *
                          @bridge.number(@bridge.value(0.15)),
                        ),
                      ),
                    ),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                    @bridge.number(@bridge.value(1.08)),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
                    @bridge.number(@bridge.value(1.92)),
                  ),
                ])
                |> ignore
                @bridge.call(v_context, "stroke", []) |> ignore
              }
            }
            @bridge.put(v_context, "globalAlpha", @bridge.value(1)) |> ignore
          } else {
            @bridge.put(v_context, "fillStyle", v_accent) |> ignore
            @bridge.put(v_context, "globalAlpha", @bridge.value(0.72)) |> ignore
            @bridge.call(v_context, "fillRect", [
              @bridge.value(
                @bridge.number(v_entrance_x) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_unit) * @bridge.number(@bridge.value(0.55)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_entrance_y) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_unit) * @bridge.number(@bridge.value(3.5)),
                  ),
                ),
              ),
              @bridge.value(
                @bridge.number(v_unit) * @bridge.number(@bridge.value(1.1)),
              ),
              @bridge.value(
                @bridge.number(v_unit) * @bridge.number(@bridge.value(3.2)),
              ),
            ])
            |> ignore
            @bridge.put(v_context, "globalAlpha", @bridge.value(1)) |> ignore
          }
        }
        let v_show_beacon : @bridge.V = @bridge.alternative(
          @bridge.alternative(v_selected, () => {
            @bridge.value(@bridge.equal(v_tone, @bridge.value("urgent")))
          }),
          () => @bridge.value(@bridge.equal(v_tone, @bridge.value("live"))),
        )
        if @bridge.truth(v_show_beacon) {
          let v_urgent : @bridge.V = @bridge.value(
            @bridge.equal(v_tone, @bridge.value("urgent")),
          )
          let v_radius : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(5),
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(8),
                    @bridge.value(
                      @bridge.number(v_attention) *
                      @bridge.number(@bridge.value(0.035)),
                    ),
                  ),
                ) *
                @bridge.number(v_z),
              ),
            ],
          )
          @bridge.put(
            v_context,
            "strokeStyle",
            if @bridge.truth(v_urgent) {
              @bridge.value("#fb7185")
            } else {
              v_accent
            },
          )
          |> ignore
          @bridge.put(
            v_context,
            "globalAlpha",
            if @bridge.truth(v_selected) {
              @bridge.value(0.95)
            } else {
              @bridge.add(
                @bridge.value(0.48),
                @bridge.value(
                  @bridge.number(v_pulse) * @bridge.number(@bridge.value(0.34)),
                ),
              )
            },
          )
          |> ignore
          @bridge.put(
            v_context,
            "lineWidth",
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(@bridge.value(1.8)) * @bridge.number(v_z),
              ),
            ]),
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_ground_x,
            v_roof_y,
            @bridge.value(
              @bridge.number(v_radius) *
              @bridge.number(
                @bridge.add(
                  @bridge.value(1),
                  @bridge.value(
                    @bridge.number(v_pulse) *
                    @bridge.number(@bridge.value(0.14)),
                  ),
                ),
              ),
            ),
            @bridge.value(0),
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
              @bridge.number(@bridge.value(2)),
            ),
          ])
          |> ignore
          @bridge.call(v_context, "stroke", []) |> ignore
          @bridge.put(v_context, "globalAlpha", @bridge.value(1)) |> ignore
          @bridge.put(
            v_context,
            "fillStyle",
            if @bridge.truth(v_urgent) {
              @bridge.value("#fb7185")
            } else {
              v_accent
            },
          )
          |> ignore
          @bridge.call(v_context, "beginPath", []) |> ignore
          @bridge.call(v_context, "arc", [
            v_ground_x,
            v_roof_y,
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(2.3),
              @bridge.value(
                @bridge.number(@bridge.value(3.8)) * @bridge.number(v_z),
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
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.compare(v_zoom, @bridge.value(0.42), ">="),
                  ),
                  () => v_selected,
                ),
                () => v_urgent,
              ),
            ) {
            let v_width : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_font_size : @bridge.V = @bridge.call(
              @bridge.global("Math"),
              "max",
              [
                @bridge.value(8),
                @bridge.value(
                  @bridge.number(@bridge.value(11)) * @bridge.number(v_z),
                ),
              ],
            )
            let v_text : @bridge.V = @bridge.value(
              "" + @bridge.text(v_glyph) + " " + @bridge.text(v_label) + "",
            )
            @bridge.put(
              v_context,
              "font",
              @bridge.value(
                "600 " +
                @bridge.text(v_font_size) +
                "px ui-sans-serif, system-ui, sans-serif",
              ),
            )
            |> ignore
            let v_padding : @bridge.V = @bridge.value(
              @bridge.number(v_font_size) * @bridge.number(@bridge.value(0.55)),
            )
            v_width.val = @bridge.add(
              @bridge.get(
                @bridge.call(v_context, "measureText", [v_text]),
                "width",
              ),
              @bridge.value(
                @bridge.number(v_padding) * @bridge.number(@bridge.value(2)),
              ),
            )
            let v_left : @bridge.V = @bridge.value(
              @bridge.number(v_ground_x) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_width.val) / @bridge.number(@bridge.value(2)),
                ),
              ),
            )
            let v_top : @bridge.V = @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_roof_y) - @bridge.number(v_radius),
                ),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(v_font_size) *
                  @bridge.number(@bridge.value(1.65)),
                ),
              ),
            )
            @bridge.put(
              v_context,
              "fillStyle",
              @bridge.value("rgba(7,18,26,.84)"),
            )
            |> ignore
            @bridge.call(v_context, "beginPath", []) |> ignore
            @bridge.call(v_context, "roundRect", [
              v_left,
              v_top,
              v_width.val,
              @bridge.value(
                @bridge.number(v_font_size) *
                @bridge.number(@bridge.value(1.55)),
              ),
              @bridge.value(
                @bridge.number(v_font_size) *
                @bridge.number(@bridge.value(0.55)),
              ),
            ])
            |> ignore
            @bridge.call(v_context, "fill", []) |> ignore
            @bridge.put(
              v_context,
              "strokeStyle",
              if @bridge.truth(v_urgent) {
                @bridge.value("rgba(251,113,133,.7)")
              } else {
                @bridge.value("" + @bridge.text(v_accent) + "aa")
              },
            )
            |> ignore
            @bridge.put(
              v_context,
              "lineWidth",
              @bridge.call(@bridge.global("Math"), "max", [
                @bridge.value(0.7),
                v_z,
              ]),
            )
            |> ignore
            @bridge.call(v_context, "stroke", []) |> ignore
            @bridge.put(v_context, "fillStyle", @bridge.value("#f8fafc"))
            |> ignore
            @bridge.put(v_context, "textAlign", @bridge.value("center"))
            |> ignore
            @bridge.put(v_context, "textBaseline", @bridge.value("middle"))
            |> ignore
            @bridge.call(v_context, "fillText", [
              v_text,
              v_ground_x,
              @bridge.add(
                v_top,
                @bridge.value(
                  @bridge.number(v_font_size) *
                  @bridge.number(@bridge.value(0.78)),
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
        @bridge.value(ground_x),
        @bridge.value(ground_y),
        @bridge.value(entrance_x),
        @bridge.value(entrance_y),
        @bridge.value(zoom),
        @bridge.value(floors),
        @bridge.value(scene_kind),
        @bridge.value(accent),
        @bridge.value(glyph),
        @bridge.value(label),
        @bridge.value(tone),
        @bridge.value(attention),
        @bridge.value(occupancy),
        @bridge.value(arrivals),
        @bridge.value(departures),
        @bridge.value(activity_glyph),
        @bridge.value(activity_label),
        @bridge.value(selected),
        @bridge.value(reduced_motion),
        @bridge.value(seconds),
      ],
    ),
  )
}

///|
fn golden_draw_ecosystem_place_layer(
  context : @dom.CanvasRenderingContext2D,
  town_snapshot : @energy_valley_contract.TownSnapshot,
  semantic_building : TownCanvasBuilding,
  selected : Bool,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  let building = semantic_building.visual()
  match town_snapshot.world.find_place(semantic_building.place_id) {
    None => ()
    Some(semantic_place) => {
      let profile = ecosystem_place_profile_for_building(building)
      let presence = ecosystem_place_presence_view_from_snapshot(
        town_snapshot,
        semantic_place.id,
      )
      let center_x = building.x.to_double() + building.width.to_double() / 2.0
      let center_y = building.y.to_double() + building.depth.to_double() / 2.0
      let entrance = semantic_place.primary_entrance()
      let entrance_x = entrance
        .map(portal => portal.position.x)
        .unwrap_or(center_x)
      let entrance_y = entrance
        .map(portal => portal.position.y)
        .unwrap_or(center_y)
      golden_draw_ecosystem_place_vignette(
        context,
        golden_screen_x(center_x, center_y, viewport_width),
        golden_screen_y(center_x, center_y, viewport_height),
        golden_screen_x(entrance_x, entrance_y, viewport_width),
        golden_screen_y(entrance_x, entrance_y, viewport_height),
        golden_valley_camera_zoom(),
        building.floors,
        ecosystem_canvas_scene_kind(profile, Some(semantic_place)),
        profile.accent,
        profile.glyph,
        ecosystem_canvas_attention_label(profile, presence),
        ecosystem_canvas_semantic_attention_tone(
          town_snapshot, semantic_place, presence,
        ),
        (ecosystem_canvas_semantic_attention(town_snapshot, semantic_place) +
        presence.attention_boost / 3).min(100),
        presence.occupant_names.length(),
        presence.arriving_names.length(),
        presence.departing_names.length(),
        presence.activity_glyph,
        presence.activity_label,
        selected,
        golden_prefers_reduced_motion(),
        golden_animation_seconds(),
      )
    }
  }
}

///|
fn golden_draw_ecosystem_relation(
  context : @dom.CanvasRenderingContext2D,
  from_x : Double,
  from_y : Double,
  to_x : Double,
  to_y : Double,
  accent : String,
  reduced_motion : Bool,
  seconds : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_from_x : @bridge.V,
        v_from_y : @bridge.V,
        v_to_x : @bridge.V,
        v_to_y : @bridge.V,
        v_accent : @bridge.V,
        v_reduced_motion : @bridge.V,
        v_seconds : @bridge.V,
      ) => {
        let v_dx : @bridge.V = @bridge.value(
          @bridge.number(v_to_x) - @bridge.number(v_from_x),
        )
        let v_dy : @bridge.V = @bridge.value(
          @bridge.number(v_to_y) - @bridge.number(v_from_y),
        )
        let v_bend : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(90),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(24),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "hypot", [v_dx, v_dy]),
              ) *
              @bridge.number(@bridge.value(0.14)),
            ),
          ]),
        ])
        let v_control_x : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.add(v_from_x, v_to_x)) /
              @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sign", [
                  @bridge.alternative(v_dy, () => @bridge.value(1)),
                ]),
              ) *
              @bridge.number(v_bend),
            ),
          ),
        )
        let v_control_y : @bridge.V = @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.add(v_from_y, v_to_y)) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sign", [
                    @bridge.alternative(v_dx, () => @bridge.value(1)),
                  ]),
                ) *
                @bridge.number(v_bend),
              ),
            ) *
            @bridge.number(@bridge.value(0.45)),
          ),
        )
        @bridge.call(v_context, "save", []) |> ignore
        @bridge.put(v_context, "strokeStyle", v_accent) |> ignore
        @bridge.put(v_context, "globalAlpha", @bridge.value(0.34)) |> ignore
        @bridge.put(v_context, "lineWidth", @bridge.value(1.5)) |> ignore
        @bridge.call(v_context, "setLineDash", [
          @bridge.list([@bridge.value(5), @bridge.value(7)]),
        ])
        |> ignore
        @bridge.put(
          v_context,
          "lineDashOffset",
          if @bridge.truth(v_reduced_motion) {
            @bridge.value(0)
          } else {
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  -@bridge.number(
                    @bridge.value(
                      @bridge.number(v_seconds) *
                      @bridge.number(@bridge.value(8)),
                    ),
                  ),
                ),
              ) %
              @bridge.number(@bridge.value(12)),
            )
          },
        )
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [v_from_x, v_from_y]) |> ignore
        @bridge.call(v_context, "quadraticCurveTo", [
          v_control_x, v_control_y, v_to_x, v_to_y,
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        @bridge.put(v_context, "globalAlpha", @bridge.value(0.75)) |> ignore
        @bridge.put(v_context, "fillStyle", v_accent) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          v_to_x,
          v_to_y,
          @bridge.value(2.6),
          @bridge.value(0),
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) *
            @bridge.number(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.call(v_context, "fill", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(from_x),
        @bridge.value(from_y),
        @bridge.value(to_x),
        @bridge.value(to_y),
        @bridge.value(accent),
        @bridge.value(reduced_motion),
        @bridge.value(seconds),
      ],
    ),
  )
}

///|
fn golden_draw_ecosystem_exchange(
  context : @dom.CanvasRenderingContext2D,
  from_x : Double,
  from_y : Double,
  to_x : Double,
  to_y : Double,
  accent : String,
  progress_per_mille : Int32,
  reduced_motion : Bool,
  seconds : Double,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_context : @bridge.V,
        v_from_x : @bridge.V,
        v_from_y : @bridge.V,
        v_to_x : @bridge.V,
        v_to_y : @bridge.V,
        v_accent : @bridge.V,
        v_progress_per_mille : @bridge.V,
        v_reduced_motion : @bridge.V,
        v_seconds : @bridge.V,
      ) => {
        let v_t : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(@bridge.value(!@bridge.truth(v_context))) {
          return @bridge.missing
        }
        let v_dx : @bridge.V = @bridge.value(
          @bridge.number(v_to_x) - @bridge.number(v_from_x),
        )
        let v_dy : @bridge.V = @bridge.value(
          @bridge.number(v_to_y) - @bridge.number(v_from_y),
        )
        let v_length : @bridge.V = @bridge.call(
          @bridge.global("Math"),
          "hypot",
          [v_dx, v_dy],
        )
        if @bridge.truth(
            @bridge.value(@bridge.compare(v_length, @bridge.value(8), "<")),
          ) {
          return @bridge.missing
        }
        let v_bend : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(62),
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(16),
            @bridge.value(
              @bridge.number(v_length) * @bridge.number(@bridge.value(0.11)),
            ),
          ]),
        ])
        let v_control_x : @bridge.V = @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.add(v_from_x, v_to_x)) /
              @bridge.number(@bridge.value(2)),
            ),
          ) -
          @bridge.number(
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "sign", [
                  @bridge.alternative(v_dy, () => @bridge.value(1)),
                ]),
              ) *
              @bridge.number(v_bend),
            ),
          ),
        )
        let v_control_y : @bridge.V = @bridge.add(
          @bridge.value(
            @bridge.number(@bridge.add(v_from_y, v_to_y)) /
            @bridge.number(@bridge.value(2)),
          ),
          @bridge.value(
            @bridge.number(
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "sign", [
                    @bridge.alternative(v_dx, () => @bridge.value(1)),
                  ]),
                ) *
                @bridge.number(v_bend),
              ),
            ) *
            @bridge.number(@bridge.value(0.42)),
          ),
        )
        let v_point_at : @bridge.V = @bridge.value((v_t : @bridge.V) => {
          let v_u : @bridge.V = @bridge.value(
            @bridge.number(@bridge.value(1)) - @bridge.number(v_t),
          )
          return @bridge.object([
            (
              "x",
              @bridge.add(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(@bridge.number(v_u) * @bridge.number(v_u)),
                    ) *
                    @bridge.number(v_from_x),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(2)) *
                            @bridge.number(v_u),
                          ),
                        ) *
                        @bridge.number(v_t),
                      ),
                    ) *
                    @bridge.number(v_control_x),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(@bridge.number(v_t) * @bridge.number(v_t)),
                  ) *
                  @bridge.number(v_to_x),
                ),
              ),
            ),
            (
              "y",
              @bridge.add(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(@bridge.number(v_u) * @bridge.number(v_u)),
                    ) *
                    @bridge.number(v_from_y),
                  ),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(@bridge.value(2)) *
                            @bridge.number(v_u),
                          ),
                        ) *
                        @bridge.number(v_t),
                      ),
                    ) *
                    @bridge.number(v_control_y),
                  ),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(@bridge.number(v_t) * @bridge.number(v_t)),
                  ) *
                  @bridge.number(v_to_y),
                ),
              ),
            ),
          ])
        })
        @bridge.call(v_context, "save", []) |> ignore
        let v_gradient : @bridge.V = @bridge.call(
          v_context,
          "createLinearGradient",
          [v_from_x, v_from_y, v_to_x, v_to_y],
        )
        @bridge.call(v_gradient, "addColorStop", [
          @bridge.value(0),
          @bridge.value("rgba(255,255,255,.04)"),
        ])
        |> ignore
        @bridge.call(v_gradient, "addColorStop", [@bridge.value(0.48), v_accent])
        |> ignore
        @bridge.call(v_gradient, "addColorStop", [
          @bridge.value(1),
          @bridge.value("rgba(255,225,164,.14)"),
        ])
        |> ignore
        @bridge.put(v_context, "strokeStyle", v_gradient) |> ignore
        @bridge.put(v_context, "globalAlpha", @bridge.value(0.28)) |> ignore
        @bridge.put(v_context, "lineWidth", @bridge.value(1.15)) |> ignore
        @bridge.call(v_context, "setLineDash", [
          @bridge.list([@bridge.value(2), @bridge.value(5)]),
        ])
        |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "moveTo", [v_from_x, v_from_y]) |> ignore
        @bridge.call(v_context, "quadraticCurveTo", [
          v_control_x, v_control_y, v_to_x, v_to_y,
        ])
        |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "setLineDash", [@bridge.list([])]) |> ignore
        let v_base : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.value(0),
          @bridge.call(@bridge.global("Math"), "min", [
            @bridge.value(1),
            @bridge.value(
              @bridge.number(v_progress_per_mille) /
              @bridge.number(@bridge.value(1000)),
            ),
          ]),
        ])
        v_t.val = if @bridge.truth(v_reduced_motion) {
          v_base
        } else {
          @bridge.value(
            @bridge.number(
              @bridge.add(
                v_base,
                @bridge.value(
                  @bridge.number(v_seconds) *
                  @bridge.number(@bridge.value(0.035)),
                ),
              ),
            ) %
            @bridge.number(@bridge.value(1)),
          )
        }
        let v_packet : @bridge.V = @bridge.invoke(v_point_at, [v_t.val])
        @bridge.put(v_context, "globalAlpha", @bridge.value(0.88)) |> ignore
        @bridge.put(v_context, "fillStyle", v_accent) |> ignore
        @bridge.call(v_context, "beginPath", []) |> ignore
        @bridge.call(v_context, "arc", [
          @bridge.get(v_packet, "x"),
          @bridge.get(v_packet, "y"),
          @bridge.value(2.6),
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
          "strokeStyle",
          @bridge.value("rgba(255,255,255,.72)"),
        )
        |> ignore
        @bridge.put(v_context, "lineWidth", @bridge.value(0.8)) |> ignore
        @bridge.call(v_context, "stroke", []) |> ignore
        @bridge.call(v_context, "restore", []) |> ignore
        @bridge.missing
      }),
      [
        @bridge.value(context),
        @bridge.value(from_x),
        @bridge.value(from_y),
        @bridge.value(to_x),
        @bridge.value(to_y),
        @bridge.value(accent),
        @bridge.value(progress_per_mille),
        @bridge.value(reduced_motion),
        @bridge.value(seconds),
      ],
    ),
  )
}

///|
priv struct EcosystemExchangeCanvasSpec {
  source_position : (Double, Double)
  target_position : (Double, Double)
  accent : String
  progress_per_mille : Int32
}

///|
fn ecosystem_canvas_slot_supports_exchange(
  exchange_kind : @energy_valley_contract.ExchangeKind,
  slot_kind : @energy_valley_contract.InteractionKind,
) -> Bool {
  match (exchange_kind, slot_kind) {
    (
      @energy_valley_contract.Knowledge,
      @energy_valley_contract.Workstation
      | @energy_valley_contract.Exhibit
      | @energy_valley_contract.ExchangeDesk,
    ) => true
    (
      @energy_valley_contract.Social,
      @energy_valley_contract.MeetingPoint
      | @energy_valley_contract.ExchangeDesk
      | @energy_valley_contract.Stage,
    ) => true
    (
      @energy_valley_contract.Delivery,
      @energy_valley_contract.ExchangeDesk
      | @energy_valley_contract.ServicePoint,
    ) => true
    (@energy_valley_contract.Mobility, @energy_valley_contract.TransitGate) =>
      true
    (
      @energy_valley_contract.Care,
      @energy_valley_contract.Bench
      | @energy_valley_contract.ServicePoint,
    ) => true
    (
      @energy_valley_contract.Service,
      @energy_valley_contract.ServicePoint
      | @energy_valley_contract.Exhibit,
    ) => true
    (@energy_valley_contract.Custom(_), _) => true
    _ => false
  }
}

///|
fn ecosystem_canvas_place_center(
  place : @energy_valley_contract.Place,
) -> (Double, Double) {
  if place.footprint.vertices.is_empty() {
    return (0.0, 0.0)
  }
  let mut total_x = 0.0
  let mut total_y = 0.0
  for vertex in place.footprint.vertices {
    total_x += vertex.x
    total_y += vertex.y
  }
  let count = place.footprint.vertices.length().to_double()
  (total_x / count, total_y / count)
}

///|
/// Exchange arcs attach to the semantic interaction surface that can actually
/// host the exchange. The primary entrance is the stable fallback for places
/// without a compatible slot; footprint centers are used only for incomplete
/// third-party worlds with neither semantic anchor.
fn ecosystem_canvas_exchange_anchor(
  place : @energy_valley_contract.Place,
  exchange_kind : @energy_valley_contract.ExchangeKind,
) -> (Double, Double) {
  for slot in place.interaction_slots {
    if ecosystem_canvas_slot_supports_exchange(exchange_kind, slot.kind) {
      return (slot.position.x, slot.position.y)
    }
  }
  match place.primary_entrance() {
    Some(portal) => (portal.position.x, portal.position.y)
    None => ecosystem_canvas_place_center(place)
  }
}

///|
fn ecosystem_canvas_exchange_accent(
  kind : @energy_valley_contract.ExchangeKind,
) -> String {
  match kind {
    @energy_valley_contract.Knowledge =>
      ecosystem_canvas_behavior_color(Research)
    @energy_valley_contract.Social => ecosystem_canvas_behavior_color(Exchange)
    @energy_valley_contract.Delivery => ecosystem_canvas_behavior_color(Deliver)
    @energy_valley_contract.Mobility => ecosystem_canvas_behavior_color(Walk)
    @energy_valley_contract.Care => ecosystem_canvas_behavior_color(Rest)
    @energy_valley_contract.Service => ecosystem_canvas_behavior_color(Observe)
    @energy_valley_contract.Custom(_) =>
      ecosystem_canvas_behavior_color(Coordinate)
  }
}

///|
/// Packet progress is derived from the exchange ledger's own lifetime. An
/// open-ended exchange uses its intensity as a stable visual phase instead of
/// consulting resident animation state.
fn ecosystem_canvas_exchange_progress(
  tick : Int32,
  exchange : @energy_valley_contract.PlaceExchange,
) -> Int32 {
  match exchange.expires_tick {
    Some(expires_tick) if expires_tick > exchange.started_tick =>
      ((tick - exchange.started_tick).max(0) *
      1000 /
      (expires_tick - exchange.started_tick)).clamp(min=0, max=1000)
    _ => exchange.intensity_per_mille.clamp(min=0, max=1000)
  }
}

///|
/// This is the only adapter between the authoritative exchange ledger and the
/// canvas. Missing endpoints are ignored rather than reconstructed from the
/// animation or legacy building arrays.
fn ecosystem_canvas_active_exchange_specs(
  snapshot : @energy_valley_contract.TownSnapshot,
) -> Array[EcosystemExchangeCanvasSpec] {
  let specs : Array[EcosystemExchangeCanvasSpec] = []
  for exchange in snapshot.active_exchanges() {
    match
      (
        snapshot.world.find_place(exchange.source_place_id),
        snapshot.world.find_place(exchange.target_place_id),
      ) {
      (Some(source), Some(target)) =>
        specs.push({
          source_position: ecosystem_canvas_exchange_anchor(
            source,
            exchange.kind,
          ),
          target_position: ecosystem_canvas_exchange_anchor(
            target,
            exchange.kind,
          ),
          accent: ecosystem_canvas_exchange_accent(exchange.kind),
          progress_per_mille: ecosystem_canvas_exchange_progress(
            snapshot.tick,
            exchange,
          ),
        })
      _ => ()
    }
  }
  specs
}

///|
fn golden_draw_active_ecosystem_exchanges(
  context : @dom.CanvasRenderingContext2D,
  snapshot : @energy_valley_contract.TownSnapshot,
  viewport_width : Int32,
  viewport_height : Int32,
) -> Unit {
  if golden_valley_camera_zoom() < 0.1 {
    return
  }
  for spec in ecosystem_canvas_active_exchange_specs(snapshot) {
    golden_draw_ecosystem_exchange(
      context,
      golden_screen_x(
        spec.source_position.0,
        spec.source_position.1,
        viewport_width,
      ),
      golden_screen_y(
        spec.source_position.0,
        spec.source_position.1,
        viewport_height,
      ),
      golden_screen_x(
        spec.target_position.0,
        spec.target_position.1,
        viewport_width,
      ),
      golden_screen_y(
        spec.target_position.0,
        spec.target_position.1,
        viewport_height,
      ),
      spec.accent,
      spec.progress_per_mille,
      golden_prefers_reduced_motion(),
      golden_animation_seconds(),
    )
  }
}
