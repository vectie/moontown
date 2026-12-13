///|
/// src/ui/landmark-studio/web/equipment-workshop-record.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_scalar_fields : @bridge.V = @bridge.value((v_data : @bridge.V) => {
    return @bridge.call(@bridge.global("Object"), "fromEntries", [
      @bridge.call(
        @bridge.call(@bridge.global("Object"), "entries", [v_data]),
        "filter",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_87 : @bridge.V = arg_0
            let v_value : @bridge.V = @bridge.get(group_87, "1")
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(@bridge.equal(v_value, @bridge.null_value)),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.value(@bridge.kind(v_value)),
                        @bridge.value("string"),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(@bridge.kind(v_value)),
                      @bridge.value("number"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(@bridge.kind(v_value)),
                    @bridge.value("boolean"),
                  ),
                )
              },
            )
          }),
        ],
      ),
    ])
  })
  // Capture only the changes made by a simulated fault, preserving model identity.
  let v_apply_fixture_fault : @bridge.V = @bridge.value((
    v_root : @bridge.V,
    v_apply : @bridge.V,
  ) => {
    let v_changes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_baseline : @bridge.V = @bridge.list([])
    @bridge.call(v_root, "traverse", [
      @bridge.value((v_node : @bridge.V) => {
        @bridge.call(v_baseline, "push", [
          @bridge.object([
            ("node", v_node),
            (
              "position",
              @bridge.call(@bridge.get(v_node, "position"), "clone", []),
            ),
            (
              "rotation",
              @bridge.call(@bridge.get(v_node, "quaternion"), "clone", []),
            ),
            ("scale", @bridge.call(@bridge.get(v_node, "scale"), "clone", [])),
            ("visible", @bridge.get(v_node, "visible")),
            (
              "data",
              @bridge.invoke(v_scalar_fields, [@bridge.get(v_node, "userData")]),
            ),
          ]),
        ])
      }),
    ])
    |> ignore
    let v_restore : @bridge.V = @bridge.value(() => {
      for item_570 in @bridge.entries(v_changes.val) {
        let v_state : @bridge.V = item_570
        let group_611 : @bridge.V = v_state
        let v_node : @bridge.V = @bridge.get(group_611, "node")
        let v_position : @bridge.V = @bridge.get(group_611, "position")
        let v_rotation : @bridge.V = @bridge.get(group_611, "rotation")
        let v_scale : @bridge.V = @bridge.get(group_611, "scale")
        let v_visible : @bridge.V = @bridge.get(group_611, "visible")
        let v_data : @bridge.V = @bridge.get(group_611, "data")
        let v_keys : @bridge.V = @bridge.get(group_611, "keys")
        if @bridge.truth(@bridge.get(v_state, "moved")) {
          @bridge.call(@bridge.get(v_node, "position"), "copy", [v_position])
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_state, "turned")) {
          @bridge.call(@bridge.get(v_node, "quaternion"), "copy", [v_rotation])
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_state, "resized")) {
          @bridge.call(@bridge.get(v_node, "scale"), "copy", [v_scale])
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_state, "toggled")) {
          @bridge.put(v_node, "visible", v_visible) |> ignore
        }
        for item_870 in @bridge.entries(v_keys) {
          let v_key : @bridge.V = item_870
          if @bridge.truth(
              @bridge.call(@bridge.global("Object"), "hasOwn", [v_data, v_key]),
            ) {
            @bridge.put(
              @bridge.get(v_node, "userData"),
              @bridge.text(v_key),
              @bridge.get(v_data, @bridge.text(v_key)),
            )
            |> ignore
          } else {
            @bridge.remove(@bridge.get(v_node, "userData"), @bridge.text(v_key))
            |> ignore
          }
        }
      }
      @bridge.missing
    })
    v_changes.val = @bridge.list([])
    let mut v_applied = @bridge.value(true)
    let mut v_failure = @bridge.missing
    {
      @equipment_support.protect(() => @bridge.invoke(v_apply, []) |> ignore, cause => {
        v_applied = @bridge.value(false)
        v_failure = cause
      })
      for item_1116 in @bridge.entries(v_baseline) {
        let v_state : @bridge.V = item_1116
        let v_keys : Ref[@bridge.V] = Ref(@bridge.missing)
        let group_1158 : @bridge.V = v_state
        let v_node : @bridge.V = @bridge.get(group_1158, "node")
        let v_position : @bridge.V = @bridge.get(group_1158, "position")
        let v_rotation : @bridge.V = @bridge.get(group_1158, "rotation")
        let v_scale : @bridge.V = @bridge.get(group_1158, "scale")
        let v_visible : @bridge.V = @bridge.get(group_1158, "visible")
        let v_data : @bridge.V = @bridge.get(group_1158, "data")
        let v_updated : @bridge.V = @bridge.invoke(v_scalar_fields, [
          @bridge.get(v_node, "userData"),
        ])
        v_keys.val = @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.construct(@bridge.global("Set"), [
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.call(@bridge.global("Object"), "keys", [v_data]),
                      ]),
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.call(@bridge.global("Object"), "keys", [
                          v_updated,
                        ]),
                      ]),
                    ]),
                  ),
                ]),
              ]),
            ]),
          ),
          "filter",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_data, @bridge.text(v_key)),
                  @bridge.get(v_updated, @bridge.text(v_key)),
                ),
              )
            }),
          ],
        )
        let v_moved : @bridge.V = @bridge.value(
          !@bridge.truth(
            @equipment_shapes.dispatch_equals(
              @bridge.get(v_node, "position"),
              "equals",
              [v_position],
            ),
          ),
        )
        let v_turned : @bridge.V = @bridge.value(
          !@bridge.truth(
            @equipment_shapes.dispatch_equals(
              @bridge.get(v_node, "quaternion"),
              "equals",
              [v_rotation],
            ),
          ),
        )
        let v_resized : @bridge.V = @bridge.value(
          !@bridge.truth(
            @equipment_shapes.dispatch_equals(
              @bridge.get(v_node, "scale"),
              "equals",
              [v_scale],
            ),
          ),
        )
        let v_toggled : @bridge.V = @bridge.value(
          !@bridge.equal(@bridge.get(v_node, "visible"), v_visible),
        )
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(v_moved, () => v_turned),
                  () => v_resized,
                ),
                () => v_toggled,
              ),
              () => @bridge.get(v_keys.val, "length"),
            ),
          ) {
          @bridge.call(v_changes.val, "push", [
            {
              let object_1614 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_1614, v_state,
              ])
              |> ignore
              @bridge.put(object_1614, "moved", v_moved) |> ignore
              @bridge.put(object_1614, "turned", v_turned) |> ignore
              @bridge.put(object_1614, "resized", v_resized) |> ignore
              @bridge.put(object_1614, "toggled", v_toggled) |> ignore
              @bridge.put(object_1614, "keys", v_keys.val) |> ignore
              object_1614
            },
          ])
          |> ignore
        }
      }
      if !@bridge.truth(v_applied) {
        @bridge.invoke(v_restore, []) |> ignore
        @bridge.throw_error(v_failure) |> ignore
      }
    }
    return v_restore
  })
  let v_open_equipment_record : @bridge.V = @bridge.value((v_serial : @bridge.V) => {
    let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_save : Ref[@bridge.V] = Ref(@bridge.missing)
    v_save.val = @bridge.value(() => {
      @equipment_support.protect(
        () => {
          @bridge.call(@bridge.global("localStorage"), "setItem", [
            v_key.val,
            @bridge.call(@bridge.global("JSON"), "stringify", [v_state.val]),
          ])
          |> ignore
        },
        _ => (),
      )
      @bridge.missing
    })
    v_key.val = @bridge.value(
      "moontown.equipment.rework.1." + @bridge.text(v_serial) + "",
    )
    let v_types : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.list([
        @bridge.value("failed"),
        @bridge.value("repair"),
        @bridge.value("retest"),
        @bridge.value("release"),
      ]),
    ])
    v_state.val = @bridge.object([
      ("pending", @bridge.null_value),
      ("entries", @bridge.list([])),
    ])
    @equipment_support.protect(
      () => {
        let v_saved : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [@bridge.call(@bridge.global("localStorage"), "getItem", [v_key.val])],
        )
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_saved, "entries"),
            ]),
          ) {
          ({
            v_state.val = @bridge.object([
              (
                "pending",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.value(
                          @bridge.kind(@bridge.get(v_saved, "pending")),
                        ),
                        @bridge.value("string"),
                      ),
                    ),
                  ) {
                  @bridge.get(v_saved, "pending")
                } else {
                  @bridge.null_value
                },
              ),
              (
                "entries",
                @bridge.call(
                  @bridge.call(@bridge.get(v_saved, "entries"), "filter", [
                    @bridge.value((v_entry : @bridge.V) => {
                      @bridge.and_then(
                        @bridge.and_then(v_entry, () => {
                          @bridge.call(v_types, "has", [
                            @bridge.get(v_entry, "type"),
                          ])
                        }),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.value(
                                @bridge.kind(@bridge.get(v_entry, "stage")),
                              ),
                              @bridge.value("string"),
                            ),
                          )
                        },
                      )
                    }),
                  ]),
                  "slice",
                  [@bridge.value(-@bridge.number(@bridge.value(32)))],
                ),
              ),
            ])
            v_state.val
          })
          |> ignore
        }
      },
      _ => (),
    )
    return {
      let object_2437 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_2437,
        @bridge.value("pending"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => { return @bridge.get(v_state.val, "pending") }),
          ),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_2437,
        @bridge.value("entries"),
        @bridge.object([
          (
            "get",
            @bridge.value(() => { return @bridge.get(v_state.val, "entries") }),
          ),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.put(
        object_2437,
        "arm",
        @bridge.value((v_stage : @bridge.V) => {
          @bridge.put(v_state.val, "pending", v_stage) |> ignore
          @bridge.invoke(v_save.val, []) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_2437,
        "clear",
        @bridge.value(() => {
          @bridge.put(v_state.val, "pending", @bridge.null_value) |> ignore
          @bridge.invoke(v_save.val, []) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_2437,
        "add",
        @bridge.value((
          v_type : @bridge.V,
          v_stage : @bridge.V,
          v_reading : @bridge.V,
        ) => {
          let v_last : @bridge.V = @bridge.call(
            @bridge.get(v_state.val, "entries"),
            "at",
            [@bridge.value(-@bridge.number(@bridge.value(1)))],
          )
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_last, "type"), v_type),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(@bridge.get(v_last, "stage"), v_stage),
                  )
                },
              ),
            ) {
            return @bridge.value(false)
          }
          @bridge.put(
            v_state.val,
            "entries",
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(@bridge.get(v_state.val, "entries"), "slice", [
                    @bridge.value(-@bridge.number(@bridge.value(31))),
                  ]),
                ]),
                @bridge.list([
                  @bridge.object([
                    ("type", v_type),
                    ("stage", v_stage),
                    (
                      "at",
                      @bridge.call(
                        @bridge.construct(@bridge.global("Date"), []),
                        "toISOString",
                        [],
                      ),
                    ),
                    (
                      "reading",
                      if @bridge.truth(v_reading) {
                        @bridge.object([
                          ("label", @bridge.get(v_reading, "label")),
                          (
                            "value",
                            if @bridge.truth(
                                @bridge.call(
                                  @bridge.global("Number"),
                                  "isFinite",
                                  [@bridge.get(v_reading, "value")],
                                ),
                              ) {
                              @bridge.get(v_reading, "value")
                            } else {
                              @bridge.null_value
                            },
                          ),
                          ("unit", @bridge.get(v_reading, "unit")),
                          ("limit", @bridge.get(v_reading, "limit")),
                          ("passed", @bridge.get(v_reading, "passed")),
                        ])
                      } else {
                        @bridge.missing
                      },
                    ),
                  ]),
                ]),
              ]),
            ),
          )
          |> ignore
          @bridge.invoke(v_save.val, []) |> ignore
          return @bridge.value(true)
        }),
      )
      |> ignore
      object_2437
    }
  })
  @bridge.object([
    ("applyFixtureFault", v_apply_fixture_fault),
    ("openEquipmentRecord", v_open_equipment_record),
  ])
}
