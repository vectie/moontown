///|
/// src/ui/rabbita-town/scripts/bake-public-world.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_types : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_type_ids : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_seen : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_pending : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_encode : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_bytes : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
    v_encode.val = @bridge.value((v_value : @bridge.V) => {
      if @bridge.truth(@bridge.value(@bridge.equal(v_value, @bridge.missing))) {
        return @bridge.list([])
      }
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_value, @bridge.null_value)),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(v_value)),
                  @bridge.value("object"),
                ),
              )
            },
          ),
        ) {
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.alternative(
            @bridge.call(
              @bridge.list([
                @bridge.value("number"),
                @bridge.value("boolean"),
                @bridge.value("string"),
              ]),
              "includes",
              [@bridge.value(@bridge.kind(v_value))],
            ),
            () => @bridge.value(@bridge.equal(v_value, @bridge.null_value)),
          ),
        ])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.alternative(
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_value)),
                @bridge.value("number"),
              ),
            ),
            () => @bridge.call(@bridge.global("Number"), "isFinite", [v_value]),
          ),
        ])
        |> ignore
        return v_value
      }
      if @bridge.truth(@bridge.call(v_seen.val, "has", [v_value])) {
        return @bridge.list([@bridge.call(v_seen.val, "get", [v_value])])
      }
      @bridge.invoke(@bridge.get(bindings, "assert"), [
        @bridge.value(
          !@bridge.truth(@bridge.call(v_pending.val, "has", [v_value])),
        ),
        @bridge.value("Cycle in immutable spatial result"),
      ])
      |> ignore
      @bridge.call(v_pending.val, "add", [v_value]) |> ignore
      let mut v_row : @bridge.V = @bridge.missing
      if @bridge.truth(
          @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
        ) {
        ({
          v_row = @bridge.list([
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ])
          v_row
        })
        |> ignore
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_2150 = true
        while true {
          if first_2150 {
            first_2150 = false
          } else {
            ({
              let prior = v_i
              ({
                v_i = @bridge.add(v_i, @bridge.value(1))
                v_i
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(v_i, @bridge.get(v_value, "length"), "<"),
              ),
            ) {
            break
          }
          @bridge.call(v_row, "push", [
            if @bridge.truth(
                @bridge.call(@bridge.global("Reflect"), "has", [v_value, v_i]),
              ) {
              @bridge.invoke(v_encode.val, [
                @bridge.get(v_value, @bridge.text(v_i)),
              ])
            } else {
              @bridge.list([@bridge.null_value])
            },
          ])
          |> ignore
        }
      } else {
        let v_keys : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_ctor : @bridge.V = @bridge.get(v_value, "constructor")
        @bridge.invoke(@bridge.get(bindings, "assert"), [
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_ctor, @bridge.global("Object"))),
            () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^_M0\\w+$"),
                  @bridge.value(""),
                ]),
                "test",
                [@bridge.get(v_ctor, "name")],
              )
            },
          ),
          @bridge.add(
            @bridge.value("Unknown MoonBit structure "),
            @bridge.get(v_ctor, "name"),
          ),
        ])
        |> ignore
        v_keys.val = @bridge.call(@bridge.global("Object"), "keys", [v_value])
        let v_shape : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "stringify",
          [@bridge.list([@bridge.get(v_ctor, "name"), v_keys.val])],
        )
        let mut v_id : @bridge.V = @bridge.call(v_type_ids.val, "get", [v_shape])
        if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.missing))) {
          ({
            v_id = @bridge.get(v_types.val, "length")
            v_id
          })
          |> ignore
          @bridge.call(v_types.val, "push", [
            @bridge.object([("ctor", v_ctor), ("keys", v_keys.val)]),
          ])
          |> ignore
          @bridge.call(v_type_ids.val, "set", [v_shape, v_id]) |> ignore
        }
        ({
          v_row = @bridge.list(
            @bridge.spread([
              @bridge.list([v_id]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_keys.val, "map", [
                  @bridge.value((v_k : @bridge.V) => {
                    @bridge.invoke(v_encode.val, [
                      @bridge.get(v_value, @bridge.text(v_k)),
                    ])
                  }),
                ]),
              ]),
            ]),
          )
          v_row
        })
        |> ignore
      }
      @bridge.call(v_pending.val, "delete", [v_value]) |> ignore
      let v_index : @bridge.V = @bridge.value(
        @bridge.number(@bridge.call(v_rows.val, "push", [v_row])) -
        @bridge.number(@bridge.value(1)),
      )
      @bridge.call(v_seen.val, "set", [v_value, v_index]) |> ignore
      return @bridge.list([v_index])
    })
    let v_root : @bridge.V = @bridge.get(
      @bridge.get(@bridge.global("process"), "argv"),
      @bridge.text(@bridge.value(2)),
    )
    let v_hash : @bridge.V = @bridge.value((v_bytes : @bridge.V) => {
      @bridge.call(
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "createHash"), [
            @bridge.value("sha256"),
          ]),
          "update",
          [v_bytes],
        ),
        "digest",
        [@bridge.value("hex")],
      )
    })
    let v_source : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("main.js"),
        ]),
        @bridge.value("utf8"),
      ]),
    )
    @bridge.put(
      @bridge.global("globalThis"),
      "location",
      @bridge.checked_construct(@bridge.global("URL"), [
        @bridge.value("https://build.invalid/town/"),
      ]),
    )
    |> ignore
    @bridge.put(
      @bridge.global("globalThis"),
      "fetch",
      @bridge.value((v_input : @bridge.V) => {
        @bridge.promise(() => {
          let v_url : @bridge.V = @bridge.checked_construct(
            @bridge.global("URL"),
            [v_input, @bridge.global("location")],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_url, "origin"),
                    @bridge.get(@bridge.global("location"), "origin"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_call(
                        @bridge.get(v_url, "pathname"),
                        "startsWith",
                        [@bridge.value("/town/tilemap/")],
                      ),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_invoke(@bridge.global("Error"), [
                @bridge.value("Expected local public map input"),
              ]),
            )
          }
          return @bridge.checked_construct(@bridge.global("Response"), [
            @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
                  v_root,
                  @bridge.checked_call(
                    @bridge.get(v_url, "pathname"),
                    "slice",
                    [@bridge.value(6)],
                  ),
                ]),
              ]),
            ),
          ])
        })
      }),
    )
    |> ignore
    let v_loaders : @bridge.V = @bridge.resolve(
      @bridge.invoke(@bridge.get(bindings, "load:../runtime_snapshots.js"), []),
    )
    @bridge.resolve(
      @bridge.checked_call(@bridge.global("Promise"), "all", [
        @bridge.checked_call(
          @bridge.list([
            @bridge.get(v_loaders, "loadEnergyValleyOsmBlockGraph"),
            @bridge.get(v_loaders, "loadWenyuReferenceBuildings"),
            @bridge.get(v_loaders, "loadWenyuReferenceIntersections"),
            @bridge.get(v_loaders, "loadWenyuReferenceLabels"),
            @bridge.get(v_loaders, "loadWenyuReferenceRoads"),
            @bridge.get(v_loaders, "loadWenyuTownModules"),
          ]),
          "map",
          [@bridge.value((v_load : @bridge.V) => @bridge.invoke(v_load, []))],
        ),
      ]),
    )
    |> ignore
    let v_inputs : @bridge.V = @bridge.checked_invoke(v_hash, [
      @bridge.checked_invoke(@bridge.get(bindings, "referenceSignatureInput"), []),
    ])
    let mut v_frame : @bridge.V = @bridge.missing
    @bridge.put(
      @bridge.global("globalThis"),
      "__townBakePublicBaseline",
      @bridge.value((v_value : @bridge.V) => {
        ({
          v_frame = v_value
          v_frame
        })
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.resolve(
      @bridge.invoke(@bridge.get(bindings, "load"), [
        @bridge.checked_invoke(@bridge.get(bindings, "pathToFileURL"), [
          @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
            v_root,
            @bridge.value("main.js"),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
      @bridge.and_then(
        @bridge.get(@bridge.get(v_frame, "world"), "installations"),
        () => @bridge.get(@bridge.get(v_frame, "world"), "road_network"),
      ),
      @bridge.value("Missing validated world"),
    ])
    |> ignore
    v_rows.val = @bridge.list([])
    v_types.val = @bridge.list([])
    v_type_ids.val = @bridge.checked_construct(@bridge.global("Map"), [])
    v_seen.val = @bridge.checked_construct(@bridge.global("Map"), [])
    v_pending.val = @bridge.checked_construct(@bridge.global("Set"), [])
    @bridge.checked_invoke(v_encode.val, [v_frame]) |> ignore
    let v_json : @bridge.V = @bridge.checked_call(
      @bridge.global("JSON"),
      "stringify",
      [v_rows.val],
    )
    v_bytes.val = @bridge.checked_invoke(@bridge.get(bindings, "gzipSync"), [
      v_json,
      @bridge.object([("level", @bridge.value(9))]),
    ])
    v_digest.val = @bridge.checked_invoke(v_hash, [v_bytes.val])
    let v_file : @bridge.V = @bridge.add(
      @bridge.add(
        @bridge.value("landmark-studio/public-world-"),
        @bridge.checked_call(v_digest.val, "slice", [
          @bridge.value(0),
          @bridge.value(20),
        ]),
      ),
      @bridge.value(".bin"),
    )
    let v_descriptors : @bridge.V = @bridge.checked_call(v_types.val, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_2898 : @bridge.V = arg_0
        let v_ctor : @bridge.V = @bridge.get(group_2898, "ctor")
        let v_keys : @bridge.V = @bridge.get(group_2898, "keys")
        let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
        v_name.val = @bridge.get(v_ctor, "name")
        let v_singleton : @bridge.V = @bridge.add(
          v_name.val,
          @bridge.value("__"),
        )
        let v_use_singleton : @bridge.V = @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_keys, "length"), @bridge.value(0)),
            ),
            () => {
              @bridge.value(!@bridge.equal(v_name.val, @bridge.value("Object")))
            },
          ),
          () => {
            @bridge.call(v_source, "includes", [
              @bridge.add(
                @bridge.add(@bridge.value("const "), v_singleton),
                @bridge.value(" ="),
              ),
            ])
          },
        )
        return @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(@bridge.value("["), v_name.val),
                  @bridge.value(".prototype,"),
                ),
                @bridge.call(@bridge.global("JSON"), "stringify", [v_keys]),
              ),
              @bridge.value(","),
            ),
            if @bridge.truth(v_use_singleton) {
              v_singleton
            } else {
              @bridge.value("null")
            },
          ),
          @bridge.value("]"),
        )
      }),
    ])
    @bridge.checked_call(@bridge.get(bindings, "assert"), "deepStrictEqual", [
      @bridge.unpack_world(
        @bridge.checked_call(@bridge.global("JSON"), "parse", [v_json]),
        @bridge.checked_call(v_types.val, "map", [
          @bridge.value((v_t : @bridge.V) => {
            @bridge.list([
              @bridge.get(@bridge.get(v_t, "ctor"), "prototype"),
              @bridge.get(v_t, "keys"),
              @bridge.null_value,
            ])
          }),
        ]),
      ),
      v_frame,
    ])
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root, v_file,
        ]),
        v_bytes.val,
      ]),
    )
    |> ignore
    let schema = @bridge.value("\"__MOONTOWN_WORLD_SCHEMA_V1__\"")
    @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
      @bridge.checked_call(v_source, "includes", [schema]),
    ])
    |> ignore
    let descriptors = @bridge.text(
      @bridge.checked_call(v_descriptors, "join", [@bridge.value(",")]),
    )
    let linked = @bridge.value(
      "[\"" + @bridge.text(v_digest.val) + "\",[" + descriptors + "]]",
    )
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        @bridge.checked_call(@bridge.get(bindings, "path"), "join", [
          v_root,
          @bridge.value("main.js"),
        ]),
        @bridge.checked_call(v_source, "replace", [
          schema,
          @bridge.value(() => linked),
        ]),
      ]),
    )
    |> ignore
    let v_loader_file : @bridge.V = @bridge.checked_call(
      @bridge.get(bindings, "path"),
      "join",
      [v_root, @bridge.value("public-world.js")],
    )
    let v_loader : @bridge.V = @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
        v_loader_file,
        @bridge.value("utf8"),
      ]),
    )
    @bridge.checked_invoke(@bridge.get(bindings, "assert"), [
      @bridge.checked_call(v_loader, "includes", [
        @bridge.value("\"__MOONTOWN_WORLD_ASSET_V1__\""),
      ]),
    ])
    |> ignore
    @bridge.resolve(
      @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
        v_loader_file,
        @bridge.checked_call(v_loader, "replace", [
          @bridge.value("\"__MOONTOWN_WORLD_ASSET_V1__\""),
          @bridge.add(
            @bridge.value(""),
            @bridge.checked_call(@bridge.global("JSON"), "stringify", [
              @bridge.object([
                ("file", v_file),
                ("digest", v_digest.val),
                ("inputs", v_inputs),
              ]),
            ]),
          ),
        ]),
      ]),
    )
    |> ignore
    @bridge.checked_call(@bridge.global("console"), "log", [
      @bridge.value("Public world linked:"),
      @bridge.get(v_rows.val, "length"),
      @bridge.value("records,"),
      @bridge.get(v_bytes.val, "length"),
      @bridge.value("bytes,"),
      @bridge.get(@bridge.get(v_frame, "issues"), "length"),
      @bridge.value("validation issues"),
    ])
    |> ignore
    @bridge.object([])
  })
}
