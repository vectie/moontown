///|
/// The design is the target; OSM is immutable input. Cache by all three input
/// identities so an asset arriving late cannot leave a stale identity fit.
fn town_design_registration_input() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_source : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyOsmBlockGraph",
      )
      let v_design : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceRoadGraph",
      )
      let v_terrain : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__wenyuReferenceLabels",
      )
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_source)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_design, "rows"),
                  ]),
                ),
              )
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_terrain, "rows"),
                  ]),
                ),
              )
            },
          ),
        ) {
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownDesignRegistration",
        )
        |> ignore
        return @bridge.value("")
      }
      let v_previous : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownDesignRegistration",
      )
      if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(@bridge.get(v_previous, "source"), v_source),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(@bridge.get(v_previous, "design"), v_design),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_previous, "terrain"), v_terrain),
              )
            },
          ),
        ) {
        return @bridge.value("")
      }
      return @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.object([
          ("source", v_source),
          ("design", v_design),
          ("terrain", v_terrain),
        ]),
      ])
    }),
    [],
  ).cast()
}

///|
fn town_design_registration_publish(
  project : (Double, Double, Int32) -> Double,
  segment : (Double, Double, Double, Double) -> String,
  before : Double,
  after : Double,
  area : Double,
  displacement : Double,
  conflicts_before : Int32,
  conflicts_after : Int32,
) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((
        v_project : @bridge.V,
        v_segment : @bridge.V,
        v_before : @bridge.V,
        v_after : @bridge.V,
        v_area : @bridge.V,
        v_displacement : @bridge.V,
        v_conflicts_before : @bridge.V,
        v_conflicts_after : @bridge.V,
      ) => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownDesignRegistrationRevision",
          @bridge.add(
            @bridge.alternative(
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownDesignRegistrationRevision",
              ),
              () => @bridge.value(0),
            ),
            @bridge.value(1),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownDesignRegistration",
          @bridge.object([
            (
              "source",
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownEnergyValleyOsmBlockGraph",
              ),
            ),
            (
              "design",
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceRoadGraph",
              ),
            ),
            (
              "terrain",
              @bridge.get(
                @bridge.global("globalThis"),
                "__wenyuReferenceLabels",
              ),
            ),
            ("project", v_project),
            ("segment", v_segment),
            ("before", v_before),
            ("after", v_after),
            ("area", v_area),
            ("displacement", v_displacement),
            ("conflictsBefore", v_conflicts_before),
            ("conflictsAfter", v_conflicts_after),
            ("status", @bridge.value("candidate-needs-review")),
            (
              "revision",
              @bridge.get(
                @bridge.global("globalThis"),
                "__moontownDesignRegistrationRevision",
              ),
            ),
          ]),
        )
        |> ignore
        let v_root : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("globalThis"), "document"),
          "documentElement",
        )
        if @bridge.truth(v_root) {
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "townDesignFitStatus",
            @bridge.value("candidate-needs-review"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "townDesignFitBeforeRms",
            @bridge.call(v_before, "toFixed", [@bridge.value(3)]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "townDesignFitAfterRms",
            @bridge.call(v_after, "toFixed", [@bridge.value(3)]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "townDesignFitMinArea",
            @bridge.call(v_area, "toFixed", [@bridge.value(6)]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "townDesignFitMaxMovement",
            @bridge.call(v_displacement, "toFixed", [@bridge.value(3)]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "townDesignWaterConflictsBefore",
            @bridge.invoke(@bridge.global("String"), [v_conflicts_before]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_root, "dataset"),
            "townDesignWaterConflictsAfter",
            @bridge.invoke(@bridge.global("String"), [v_conflicts_after]),
          )
          |> ignore
        }
        @bridge.missing
      }),
      [
        @bridge.value(project),
        @bridge.value(segment),
        @bridge.value(before),
        @bridge.value(after),
        @bridge.value(area),
        @bridge.value(displacement),
        @bridge.value(conflicts_before),
        @bridge.value(conflicts_after),
      ],
    ),
  )
}

///|
fn town_design_registration_revision() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.global("globalThis"),
            "__moontownDesignRegistration",
          ),
          "revision",
        ),
        () => @bridge.value(0),
      )
    }),
    [],
  ).cast()
}

///|
/// Read-only road registration review; does not unlock operational Map Lab.
fn town_design_registration_review_requested() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.call(
            @bridge.construct(@bridge.global("URLSearchParams"), [
              @bridge.alternative(
                @bridge.get(
                  @bridge.get(@bridge.global("globalThis"), "location"),
                  "search",
                ),
                () => @bridge.value(""),
              ),
            ]),
            "get",
            [@bridge.value("registration-review")],
          ),
          @bridge.value("1"),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn town_design_registration_prepare() -> Unit {
  let input = town_design_registration_input()
  if input == "" {
    return
  }
  let parsed = @json.parse(input) catch { _ => Json::null() }
  match parsed {
    { "source": source, "design": design, "terrain": terrain, .. } => {
      let field = @design_registration.fit(source, design, terrain)
      town_design_registration_publish(
        (x, y, axis) => {
          let p = field.project({ x: x / 1000.0, y: y / 1000.0, })
          (if axis == 0 { p.x } else { p.y }) * 1000.0
        },
        (ax, ay, bx, by) => {
          let path = field.segment({ x: ax / 1000.0, y: ay / 1000.0, }, {
            x: bx / 1000.0,
            y: by / 1000.0,
          })
          Json::array(
            path.map(p => {
              Json::array([
                Json::number(p.x * 1000.0),
                Json::number(p.y * 1000.0),
              ])
            }),
          ).stringify()
        },
        field.before_rms,
        field.after_rms,
        field.minimum_area(),
        field.maximum_displacement(),
        @design_registration.identity().water_conflict_edges(source, terrain),
        field.water_conflict_edges(source, terrain),
      )
    }
    _ => ()
  }
}

///|
fn town_design_registration_summary() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      let v_fit : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownDesignRegistration",
      )
      return if @bridge.truth(v_fit) {
        @bridge.value(
          "设计优先 · 水域冲突 " +
          @bridge.text(@bridge.get(v_fit, "conflictsBefore")) +
          " → " +
          @bridge.text(@bridge.get(v_fit, "conflictsAfter")) +
          "（待复核）",
        )
      } else {
        @bridge.value("设计配准未加载")
      }
    }),
    [],
  ).cast()
}
