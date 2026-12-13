///|
/// src/ui/landmark-studio/web/fab-moonmold.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_collect_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_make_glb : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fab_reference_files : Ref[@bridge.V] = Ref(@bridge.missing)
  // MoonMold derives editable placements from mesh nodes, not from render meshes.
  v_collect_geometry.val = @bridge.value((
    v_roots : @bridge.V,
    v_coarse : @bridge.V,
    v_slab : @bridge.V,
  ) => {
    let v_positions : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_indices : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_welded : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_matrix : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ab : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_ac : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_a : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_b : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_c : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_min : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_max : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_index_of : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_triangles : Ref[@bridge.V] = Ref(@bridge.missing)
    v_index_of.val = @bridge.value((v_p : @bridge.V) => {
      let v_values : @bridge.V = @bridge.list([
        @bridge.call(@bridge.global("Math"), "fround", [@bridge.get(v_p, "x")]),
        @bridge.call(@bridge.global("Math"), "fround", [@bridge.get(v_p, "y")]),
        @bridge.call(@bridge.global("Math"), "fround", [@bridge.get(v_p, "z")]),
      ])
      let v_key : @bridge.V = @bridge.call(v_values, "join", [
        @bridge.value(","),
      ])
      if @bridge.truth(@bridge.call(v_welded.val, "has", [v_key])) {
        return @bridge.call(v_welded.val, "get", [v_key])
      }
      let v_index : @bridge.V = @bridge.value(
        @bridge.number(@bridge.get(v_positions.val, "length")) /
        @bridge.number(@bridge.value(3)),
      )
      @bridge.call(
        v_positions.val,
        "push",
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_values]),
        ]),
      )
      |> ignore
      @bridge.call(v_welded.val, "set", [v_key, v_index]) |> ignore
      @bridge.call(v_values, "forEach", [
        @bridge.value((v_v : @bridge.V, v_i : @bridge.V) => {
          @bridge.put(
            v_min.val,
            @bridge.text(v_i),
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.get(v_min.val, @bridge.text(v_i)),
              v_v,
            ]),
          )
          |> ignore
          @bridge.put(
            v_max.val,
            @bridge.text(v_i),
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.get(v_max.val, @bridge.text(v_i)),
              v_v,
            ]),
          )
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      return v_index
    })
    v_triangles.val = @bridge.value((v_geometry : @bridge.V) => {
      let v_count : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_attribute : @bridge.V = @bridge.call(v_geometry, "getAttribute", [
        @bridge.value("position"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_attribute))) {
        return @bridge.missing
      }
      let v_index : @bridge.V = @bridge.call(v_geometry, "getIndex", [])
      v_count.val = @bridge.or_else(@bridge.get(v_index, "count"), () => {
        @bridge.get(v_attribute, "count")
      })
      {
        let mut v_i : @bridge.V = @bridge.value(0)
        let mut first_1236 = true
        while true {
          if first_1236 {
            first_1236 = false
          } else {
            ({
              v_i = @bridge.add(v_i, @bridge.value(3))
              v_i
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_i, v_count.val, "<")),
            ) {
            break
          }
          @bridge.call(@bridge.list([v_a.val, v_b.val, v_c.val]), "forEach", [
            @bridge.value((v_v : @bridge.V, v_j : @bridge.V) => {
              @bridge.call(
                @bridge.call(v_v, "fromBufferAttribute", [
                  v_attribute,
                  if @bridge.truth(v_index) {
                    @bridge.call(v_index, "getX", [@bridge.add(v_i, v_j)])
                  } else {
                    @bridge.add(v_i, v_j)
                  },
                ]),
                "applyMatrix4",
                [v_matrix.val],
              )
            }),
          ])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.call(
                    @bridge.call(
                      @bridge.call(v_ab.val, "subVectors", [v_b.val, v_a.val]),
                      "cross",
                      [@bridge.call(v_ac.val, "subVectors", [v_c.val, v_a.val])],
                    ),
                    "lengthSq",
                    [],
                  ),
                  @bridge.value(1.0e-15),
                  "<",
                ),
              ),
            ) {
            continue
          }
          let v_face : @bridge.V = @bridge.list([
            @bridge.invoke(v_index_of.val, [v_a.val]),
            @bridge.invoke(v_index_of.val, [v_b.val]),
            @bridge.invoke(v_index_of.val, [v_c.val]),
          ])
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.construct(@bridge.global("Set"), [v_face]),
                    "size",
                  ),
                  @bridge.value(3),
                ),
              ),
            ) {
            @bridge.call(
              v_indices.val,
              "push",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_face]),
              ]),
            )
            |> ignore
          }
        }
      }
      @bridge.missing
    })
    v_positions.val = @bridge.list([])
    v_indices.val = @bridge.list([])
    v_welded.val = @bridge.construct(@bridge.global("Map"), [])
    let v_instances : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Matrix4"),
      [],
    )
    v_matrix.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Matrix4"),
      [],
    )
    let v_point : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    v_ab.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    v_ac.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    v_a.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    v_b.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    v_c.val = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [],
    )
    v_min.val = @bridge.list([
      @bridge.global("Infinity"),
      @bridge.global("Infinity"),
      @bridge.global("Infinity"),
    ])
    v_max.val = @bridge.list([
      @bridge.value(-@bridge.number(@bridge.global("Infinity"))),
      @bridge.value(-@bridge.number(@bridge.global("Infinity"))),
      @bridge.value(-@bridge.number(@bridge.global("Infinity"))),
    ])
    let v_proxy : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "BoxGeometry"),
      [],
    )
    if @bridge.truth(v_coarse) {
      let v_bounds : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "Box3"),
        [],
      )
      for item_1663 in @bridge.entries(v_roots) {
        let v_root : @bridge.V = item_1663
        @bridge.call(v_bounds, "expandByObject", [v_root]) |> ignore
      }
      let v_size : @bridge.V = @bridge.call(v_bounds, "getSize", [v_point])
      @bridge.call(v_matrix.val, "makeScale", [
        @bridge.get(v_size, "x"),
        if @bridge.truth(v_slab) {
          @bridge.value(0.32)
        } else {
          @bridge.get(v_size, "y")
        },
        @bridge.get(v_size, "z"),
      ])
      |> ignore
      let v_center : @bridge.V = @bridge.call(v_bounds, "getCenter", [v_point])
      if @bridge.truth(v_slab) {
        @bridge.put(
          v_center,
          "y",
          @bridge.add(
            @bridge.get(@bridge.get(v_bounds, "min"), "y"),
            @bridge.value(0.16),
          ),
        )
        |> ignore
      }
      @bridge.call(v_matrix.val, "setPosition", [v_center]) |> ignore
      @bridge.invoke(v_triangles.val, [v_proxy]) |> ignore
    }
    for
      item_1948 in @bridge.entries(
        if @bridge.truth(v_coarse) {
          @bridge.list([])
        } else {
          v_roots
        },
      ) {
      let v_root : @bridge.V = item_1948
      @bridge.call(v_root, "traverseVisible", [
        @bridge.value((v_mesh : @bridge.V) => {
          let v_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_count : Ref[@bridge.V] = Ref(@bridge.missing)
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_mesh, "isMesh"))),
                  () => {
                    @bridge.get(@bridge.get(v_mesh, "material"), "transparent")
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_mesh, "geometry"), "type"),
                      @bridge.value("PlaneGeometry"),
                    ),
                  )
                },
              ),
            ) {
            return @bridge.missing
          }
          v_geometry.val = @bridge.get(v_mesh, "geometry")
          v_count.val = if @bridge.truth(@bridge.get(v_mesh, "isInstancedMesh")) {
            @bridge.get(v_mesh, "count")
          } else {
            @bridge.value(1)
          }
          {
            let mut v_i : @bridge.V = @bridge.value(0)
            let mut first_2207 = true
            while true {
              if first_2207 {
                first_2207 = false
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
                  @bridge.value(@bridge.compare(v_i, v_count.val, "<")),
                ) {
                break
              }
              @bridge.call(v_matrix.val, "copy", [
                @bridge.get(v_mesh, "matrixWorld"),
              ])
              |> ignore
              if @bridge.truth(@bridge.get(v_mesh, "isInstancedMesh")) {
                @bridge.call(v_mesh, "getMatrixAt", [v_i, v_instances])
                |> ignore
                @bridge.call(v_matrix.val, "multiply", [v_instances]) |> ignore
              }
              @bridge.invoke(v_triangles.val, [v_geometry.val]) |> ignore
            }
          }
          @bridge.missing
        }),
      ])
      |> ignore
    }
    @bridge.call(v_proxy, "dispose", []) |> ignore
    return @bridge.object([
      (
        "positions",
        @bridge.construct(@bridge.global("Float32Array"), [v_positions.val]),
      ),
      (
        "indices",
        @bridge.construct(@bridge.global("Uint32Array"), [v_indices.val]),
      ),
      ("min", v_min.val),
      ("max", v_max.val),
    ])
  })
  v_make_glb.val = @bridge.value((v_groups : @bridge.V, v_coarse : @bridge.V) => {
    let v_json : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_binary : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_offset : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_accessor : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_view : Ref[@bridge.V] = Ref(@bridge.missing)
    v_accessor.val = @bridge.value((
      v_array : @bridge.V,
      v_component_type : @bridge.V,
      v_type : @bridge.V,
      v_target : @bridge.V,
      v_min : @bridge.V,
      v_max : @bridge.V,
    ) => {
      let v_view : @bridge.V = @bridge.get(
        @bridge.get(v_json.val, "bufferViews"),
        "length",
      )
      let v_bytes : @bridge.V = @bridge.construct(
        @bridge.global("Uint8Array"),
        [
          @bridge.get(v_array, "buffer"),
          @bridge.get(v_array, "byteOffset"),
          @bridge.get(v_array, "byteLength"),
        ],
      )
      @bridge.call(@bridge.get(v_json.val, "bufferViews"), "push", [
        @bridge.object([
          ("buffer", @bridge.value(0)),
          ("byteOffset", v_offset.val),
          ("byteLength", @bridge.get(v_bytes, "byteLength")),
          ("target", v_target),
        ]),
      ])
      |> ignore
      @bridge.call(v_binary.val, "push", [v_bytes]) |> ignore
      ({
        v_offset.val = @bridge.add(
          v_offset.val,
          @bridge.get(v_bytes, "byteLength"),
        )
        v_offset.val
      })
      |> ignore
      let v_result : @bridge.V = @bridge.get(
        @bridge.get(v_json.val, "accessors"),
        "length",
      )
      let v_access : @bridge.V = @bridge.object([
        ("bufferView", v_view),
        ("componentType", v_component_type),
        ("type", v_type),
        (
          "count",
          @bridge.value(
            @bridge.number(@bridge.get(v_array, "length")) /
            @bridge.number(
              if @bridge.truth(
                  @bridge.value(@bridge.equal(v_type, @bridge.value("VEC3"))),
                ) {
                @bridge.value(3)
              } else {
                @bridge.value(1)
              },
            ),
          ),
        ),
      ])
      if @bridge.truth(v_min) {
        @bridge.put(v_access, "min", v_min) |> ignore
        @bridge.put(v_access, "max", v_max) |> ignore
      }
      @bridge.call(@bridge.get(v_json.val, "accessors"), "push", [v_access])
      |> ignore
      return v_result
    })
    v_json.val = @bridge.object([
      (
        "asset",
        @bridge.object([
          ("version", @bridge.value("2.0")),
          ("generator", @bridge.value("MoonTown Fab reference")),
        ]),
      ),
      ("scene", @bridge.value(0)),
      ("scenes", @bridge.list([@bridge.object([("nodes", @bridge.list([]))])])),
      ("nodes", @bridge.list([])),
      ("meshes", @bridge.list([])),
      ("bufferViews", @bridge.list([])),
      ("accessors", @bridge.list([])),
      ("buffers", @bridge.list([])),
    ])
    v_binary.val = @bridge.list([])
    v_offset.val = @bridge.value(0)
    let mut v_vertices : @bridge.V = @bridge.value(0)
    let mut v_triangles : @bridge.V = @bridge.value(0)
    for item_3353 in @bridge.entries(v_groups) {
      let group_3363 : @bridge.V = item_3353
      let v_name : @bridge.V = @bridge.get(group_3363, "name")
      let v_roots : @bridge.V = @bridge.get(group_3363, "roots")
      let v_slab : @bridge.V = @bridge.get(group_3363, "slab")
      let v_m : @bridge.V = @bridge.invoke(v_collect_geometry.val, [
        v_roots, v_coarse, v_slab,
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.get(@bridge.get(v_m, "indices"), "length")),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.add(@bridge.value("Empty fab reference: "), v_name),
          ]),
        )
      }
      let v_position : @bridge.V = @bridge.invoke(v_accessor.val, [
        @bridge.get(v_m, "positions"),
        @bridge.value(5126),
        @bridge.value("VEC3"),
        @bridge.value(34962),
        @bridge.get(v_m, "min"),
        @bridge.get(v_m, "max"),
      ])
      let v_index : @bridge.V = @bridge.invoke(v_accessor.val, [
        @bridge.get(v_m, "indices"),
        @bridge.value(5125),
        @bridge.value("SCALAR"),
        @bridge.value(34963),
      ])
      let v_mesh : @bridge.V = @bridge.get(
        @bridge.get(v_json.val, "meshes"),
        "length",
      )
      @bridge.call(@bridge.get(v_json.val, "meshes"), "push", [
        @bridge.object([
          ("name", v_name),
          (
            "primitives",
            @bridge.list([
              @bridge.object([
                ("attributes", @bridge.object([("POSITION", v_position)])),
                ("indices", v_index),
                ("mode", @bridge.value(4)),
              ]),
            ]),
          ),
        ]),
      ])
      |> ignore
      @bridge.call(
        @bridge.get(
          @bridge.get(
            @bridge.get(v_json.val, "scenes"),
            @bridge.text(@bridge.value(0)),
          ),
          "nodes",
        ),
        "push",
        [@bridge.get(@bridge.get(v_json.val, "nodes"), "length")],
      )
      |> ignore
      @bridge.call(@bridge.get(v_json.val, "nodes"), "push", [
        @bridge.object([("name", v_name), ("mesh", v_mesh)]),
      ])
      |> ignore
      ({
        v_vertices = @bridge.add(
          v_vertices,
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.get(v_m, "positions"), "length")) /
            @bridge.number(@bridge.value(3)),
          ),
        )
        v_vertices
      })
      |> ignore
      ({
        v_triangles = @bridge.add(
          v_triangles,
          @bridge.value(
            @bridge.number(@bridge.get(@bridge.get(v_m, "indices"), "length")) /
            @bridge.number(@bridge.value(3)),
          ),
        )
        v_triangles
      })
      |> ignore
    }
    @bridge.call(@bridge.get(v_json.val, "buffers"), "push", [
      @bridge.object([("byteLength", v_offset.val)]),
    ])
    |> ignore
    let v_metadata : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.global("TextEncoder"), []),
      "encode",
      [@bridge.call(@bridge.global("JSON"), "stringify", [v_json.val])],
    )
    let v_json_size : @bridge.V = @bridge.bit_and(
      @bridge.add(@bridge.get(v_metadata, "byteLength"), @bridge.value(3)),
      @bridge.bit_xor(@bridge.value(3), @bridge.value(-1)),
    )
    let v_header_size : @bridge.V = @bridge.add(
      @bridge.add(@bridge.add(@bridge.value(12), @bridge.value(8)), v_json_size),
      @bridge.value(8),
    )
    let v_glb : @bridge.V = @bridge.construct(@bridge.global("Uint8Array"), [
      @bridge.add(v_header_size, v_offset.val),
    ])
    v_view.val = @bridge.construct(@bridge.global("DataView"), [
      @bridge.get(v_glb, "buffer"),
    ])
    let v_u32 : @bridge.V = @bridge.value((
      v_at : @bridge.V,
      v_value : @bridge.V,
    ) => {
      @bridge.call(v_view.val, "setUint32", [v_at, v_value, @bridge.value(true)])
    })
    @bridge.invoke(v_u32, [@bridge.value(0), @bridge.value(1179937895)])
    |> ignore
    @bridge.invoke(v_u32, [@bridge.value(4), @bridge.value(2)]) |> ignore
    @bridge.invoke(v_u32, [@bridge.value(8), @bridge.get(v_glb, "byteLength")])
    |> ignore
    @bridge.invoke(v_u32, [@bridge.value(12), v_json_size]) |> ignore
    @bridge.invoke(v_u32, [@bridge.value(16), @bridge.value(1313821514)])
    |> ignore
    @bridge.call(v_glb, "fill", [
      @bridge.value(32),
      @bridge.value(20),
      @bridge.add(@bridge.value(20), v_json_size),
    ])
    |> ignore
    @bridge.call(v_glb, "set", [v_metadata, @bridge.value(20)]) |> ignore
    @bridge.invoke(v_u32, [
      @bridge.value(
        @bridge.number(v_header_size) - @bridge.number(@bridge.value(8)),
      ),
      v_offset.val,
    ])
    |> ignore
    @bridge.invoke(v_u32, [
      @bridge.value(
        @bridge.number(v_header_size) - @bridge.number(@bridge.value(4)),
      ),
      @bridge.value(5130562),
    ])
    |> ignore
    let mut v_next : @bridge.V = v_header_size
    for item_4492 in @bridge.entries(v_binary.val) {
      let v_bytes : @bridge.V = item_4492
      @bridge.call(v_glb, "set", [v_bytes, v_next]) |> ignore
      ({
        v_next = @bridge.add(v_next, @bridge.get(v_bytes, "length"))
        v_next
      })
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_glb, "byteLength"),
                  @bridge.value(400000),
                  ">",
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.compare(v_vertices, @bridge.value(40000), ">"),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(v_triangles, @bridge.value(40000), ">"),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_groups, "length"),
                @bridge.value(16),
                ">",
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.add(
            @bridge.value("MoonMold reference limit: "),
            @bridge.call(
              @bridge.list([
                @bridge.get(v_glb, "byteLength"),
                v_vertices,
                v_triangles,
                @bridge.get(v_groups, "length"),
              ]),
              "join",
              [@bridge.value("/")],
            ),
          ),
        ]),
      )
    }
    return @bridge.object([
      ("glb", v_glb),
      ("vertices", v_vertices),
      ("triangles", v_triangles),
      (
        "nodes",
        @bridge.call(@bridge.get(v_json.val, "nodes"), "map", [
          @bridge.value((v_node : @bridge.V) => @bridge.get(v_node, "name")),
        ]),
      ),
    ])
  })
  v_fab_reference_files.val = @bridge.value(() => {
    let v_levels : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_groups : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_model : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "buildFab"),
      [],
    )
    @bridge.put(
      @bridge.get(@bridge.get(v_model, "facilities"), "root"),
      "visible",
      @bridge.value(true),
    )
    |> ignore
    @bridge.call(@bridge.get(v_model, "facilities"), "show", [
      @bridge.value("stack"),
      @bridge.value(""),
    ])
    |> ignore
    let v_shell : @bridge.V = @bridge.object([
      ("name", @bridge.value("Cleanroom / ceiling structure")),
      (
        "roots",
        @bridge.list([
          @bridge.get(v_model, "structure"),
          @bridge.get(v_model, "ceiling"),
        ]),
      ),
      ("slab", @bridge.value(true)),
    ])
    v_levels.val = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.get(@bridge.get(v_model, "facilities"), "levels"),
          ]),
        ]),
      ),
      "map",
      [
        @bridge.value((arg_0 : @bridge.V) => {
          let group_5115 : @bridge.V = arg_0
          let v_id : @bridge.V = @bridge.get(group_5115, "0")
          let v_root : @bridge.V = @bridge.get(group_5115, "1")
          @bridge.object([
            ("name", @bridge.add(v_id, @bridge.value(" deck"))),
            ("roots", @bridge.list([v_root])),
            ("slab", @bridge.value(true)),
          ])
        }),
      ],
    )
    let v_tools : @bridge.V = @bridge.call(
      @bridge.get(v_model, "machines"),
      "map",
      [
        @bridge.value((v_machine : @bridge.V, v_i : @bridge.V) => {
          @bridge.invoke(@bridge.get(bindings, "poseTool"), [
            v_machine,
            @bridge.value(1),
            @bridge.value(0.65),
            @bridge.value(true),
            @bridge.value(true),
          ])
          |> ignore
          for item_5263 in @bridge.entries(@bridge.get(v_machine, "assemblies")) {
            let group_5273 : @bridge.V = item_5263
            let v_groups : @bridge.V = @bridge.get(group_5273, "groups")
            for item_5304 in @bridge.entries(v_groups) {
              let v_group : @bridge.V = item_5304
              @bridge.put(v_group, "visible", @bridge.value(false)) |> ignore
            }
          }
          return @bridge.object([
            (
              "name",
              @bridge.add(
                @bridge.add(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(bindings, "stations"),
                      @bridge.text(v_i),
                    ),
                    "id",
                  ),
                  @bridge.value(" "),
                ),
                @bridge.get(
                  @bridge.get(
                    @bridge.get(bindings, "stations"),
                    @bridge.text(v_i),
                  ),
                  "name",
                ),
              ),
            ),
            ("roots", @bridge.list([@bridge.get(v_machine, "root")])),
          ])
        }),
      ],
    )
    @bridge.call(@bridge.get(v_model, "root"), "updateMatrixWorld", [
      @bridge.value(true),
    ])
    |> ignore
    v_groups.val = @bridge.list([
      @bridge.list([
        @bridge.value("factory-overview"),
        @bridge.list(
          @bridge.spread([
            @bridge.list([v_shell]),
            @bridge.call(@bridge.global("Array"), "from", [v_levels.val]),
            @bridge.call(@bridge.global("Array"), "from", [v_tools]),
          ]),
        ),
        @bridge.value(true),
      ]),
      @bridge.list([
        @bridge.value("building-and-utilities"),
        @bridge.list(
          @bridge.spread([
            @bridge.list([v_shell]),
            @bridge.call(@bridge.global("Array"), "from", [v_levels.val]),
          ]),
        ),
        @bridge.value(false),
      ]),
      @bridge.list([
        @bridge.value("euv-scanner"),
        @bridge.list([@bridge.get(v_tools, @bridge.text(@bridge.value(2)))]),
        @bridge.value(false),
      ]),
      @bridge.list([
        @bridge.value("receiving-and-patterning"),
        @bridge.call(
          @bridge.list([
            @bridge.value(0),
            @bridge.value(1),
            @bridge.value(6),
            @bridge.value(7),
          ]),
          "map",
          [
            @bridge.value((v_i : @bridge.V) => {
              @bridge.get(v_tools, @bridge.text(v_i))
            }),
          ],
        ),
        @bridge.value(false),
      ]),
      @bridge.list([
        @bridge.value("etch-implant-cmp-and-metrology"),
        @bridge.call(
          @bridge.list([
            @bridge.value(3),
            @bridge.value(4),
            @bridge.value(8),
            @bridge.value(9),
          ]),
          "map",
          [
            @bridge.value((v_i : @bridge.V) => {
              @bridge.get(v_tools, @bridge.text(v_i))
            }),
          ],
        ),
        @bridge.value(false),
      ]),
      @bridge.list([
        @bridge.value("wafer-sort-and-packaging"),
        @bridge.call(
          @bridge.list([@bridge.value(5), @bridge.value(10), @bridge.value(11)]),
          "map",
          [
            @bridge.value((v_i : @bridge.V) => {
              @bridge.get(v_tools, @bridge.text(v_i))
            }),
          ],
        ),
        @bridge.value(false),
      ]),
    ])
    let v_files : @bridge.V = @bridge.call(v_groups.val, "map", [
      @bridge.value((arg_0 : @bridge.V) => {
        let group_5878 : @bridge.V = arg_0
        let v_name : @bridge.V = @bridge.get(group_5878, "0")
        let v_items : @bridge.V = @bridge.get(group_5878, "1")
        let v_coarse : @bridge.V = @bridge.get(group_5878, "2")
        let object_5901 = @bridge.object([])
        @bridge.put(object_5901, "name", v_name) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          object_5901,
          @bridge.invoke(v_make_glb.val, [v_items, v_coarse]),
        ])
        |> ignore
        object_5901
      }),
    ])
    for item_5938 in @bridge.entries(@bridge.get(v_model, "machines")) {
      let v_machine : @bridge.V = item_5938
      let v_items : @bridge.V = @bridge.call(
        @bridge.get(v_machine, "assemblies"),
        "map",
        [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_6016 : @bridge.V = arg_0
            let v_label : @bridge.V = @bridge.get(group_6016, "label")
            let v_groups : @bridge.V = @bridge.get(group_6016, "groups")
            for item_6041 in @bridge.entries(v_groups) {
              let v_group : @bridge.V = item_6041
              @bridge.put(v_group, "visible", @bridge.value(true)) |> ignore
            }
            return @bridge.object([("name", v_label), ("roots", v_groups)])
          }),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.get(bindings, "stations"),
                  @bridge.text(@bridge.get(v_machine, "index")),
                ),
                "id",
              ),
              @bridge.value("LI-03"),
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_machine, "assemblies"), "forEach", [
          @bridge.value((arg_0 : @bridge.V, v_i : @bridge.V) => {
            let group_6293 : @bridge.V = arg_0
            let v_id : @bridge.V = @bridge.get(group_6293, "id")
            @bridge.call(v_files, "push", [
              {
                let object_6323 = @bridge.object([])
                @bridge.put(
                  object_6323,
                  "name",
                  @bridge.add(@bridge.value("nxe-"), v_id),
                )
                |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_6323,
                  @bridge.invoke(v_make_glb.val, [
                    @bridge.list([@bridge.get(v_items, @bridge.text(v_i))]),
                    @bridge.value(false),
                  ]),
                ])
                |> ignore
                object_6323
              },
            ])
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
      } else {
        @bridge.call(v_files, "push", [
          {
            let object_6409 = @bridge.object([])
            @bridge.put(
              object_6409,
              "name",
              @bridge.add(
                @bridge.call(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(bindings, "stations"),
                      @bridge.text(@bridge.get(v_machine, "index")),
                    ),
                    "id",
                  ),
                  "toLowerCase",
                  [],
                ),
                @bridge.value("-assemblies"),
              ),
            )
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_6409,
              @bridge.invoke(v_make_glb.val, [v_items, @bridge.value(false)]),
            ])
            |> ignore
            object_6409
          },
        ])
        |> ignore
      }
    }
    return v_files
  })
  @bridge.object([("fabReferenceFiles", v_fab_reference_files.val)])
}
