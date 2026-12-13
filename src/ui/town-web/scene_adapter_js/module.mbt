///|
/// src/ui/landmark-studio/web/scene-adapter.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_create_materials : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rounded_shape : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_extrude : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_study : Ref[@bridge.V] = Ref(@bridge.missing)
  // the compiled MoonBit module; no landmark-specific geometry is authored here.
  v_create_materials.val = @bridge.value(() => {
    let v_colors : @bridge.V = @bridge.object([
      ("ivory", @bridge.value("#e8e9dd")),
      ("stone", @bridge.value("#b6baad")),
      ("concrete", @bridge.value("#c6cbbc")),
      ("paving", @bridge.value("#c8c7b5")),
      ("paving2", @bridge.value("#aeb5aa")),
      ("glass", @bridge.value("#3d626b")),
      ("glassLight", @bridge.value("#65929b")),
      ("glassAmber", @bridge.value("#556c68")),
      ("glassSmoke", @bridge.value("#384f59")),
      ("glassAzure", @bridge.value("#457f9f")),
      ("silver", @bridge.value("#aebfbb")),
      ("copper", @bridge.value("#be642d")),
      ("amber", @bridge.value("#e09340")),
      ("roof", @bridge.value("#7a8a86")),
      ("metal", @bridge.value("#506567")),
      ("grass", @bridge.value("#8caa74")),
      ("earth", @bridge.value("#6b7963")),
      ("sand", @bridge.value("#b7b794")),
      ("leaf", @bridge.value("#527e57")),
      ("lime", @bridge.value("#99b36a")),
      ("sage", @bridge.value("#7f9a68")),
      ("pine", @bridge.value("#3e6857")),
      ("shrub", @bridge.value("#789354")),
      ("bark", @bridge.value("#746651")),
      ("blossom", @bridge.value("#deafa9")),
      ("flower", @bridge.value("#ad96b8")),
      ("wood", @bridge.value("#a68c64")),
      ("asphalt", @bridge.value("#687575")),
      ("mark", @bridge.value("#e7dfb9")),
      ("water", @bridge.value("#659994")),
      ("ripple", @bridge.value("#a4c2b4")),
      ("coral", @bridge.value("#ad6551")),
      ("navy", @bridge.value("#405b62")),
      ("skin", @bridge.value("#d4b99b")),
      ("rubber", @bridge.value("#394748")),
      ("cable", @bridge.value("#a5b8b6")),
      ("lamp", @bridge.value("#e4d9a8")),
      ("trimLight", @bridge.value("#e4d9b3")),
      ("plaster", @bridge.value("#eeeae0")),
      ("oak", @bridge.value("#c39d6b")),
      ("fabric", @bridge.value("#647a72")),
      ("linen", @bridge.value("#c5c3ab")),
      ("carpetSage", @bridge.value("#b8c4af")),
      ("carpetRose", @bridge.value("#c9b4a8")),
      ("carpetSand", @bridge.value("#d5cbb3")),
      ("terracotta", @bridge.value("#b47a5e")),
      ("screen", @bridge.value("#79a3ad")),
      ("partitionGlass", @bridge.value("#b1d0cc")),
    ])
    let v_materials : @bridge.V = @bridge.object([])
    for
      item_1303 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [v_colors]),
      ) {
      let group_1314 : @bridge.V = item_1303
      let v_key : @bridge.V = @bridge.get(group_1314, "0")
      let v_color : @bridge.V = @bridge.get(group_1314, "1")
      let v_glass : @bridge.V = @bridge.call(v_key, "startsWith", [
        @bridge.value("glass"),
      ])
      @bridge.put(
        v_materials,
        @bridge.text(v_key),
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
          [
            @bridge.object([
              ("color", v_color),
              (
                "roughness",
                if @bridge.truth(v_glass) {
                  @bridge.value(0.22)
                } else if @bridge.truth(
                    @bridge.value(@bridge.equal(v_key, @bridge.value("water"))),
                  ) {
                  @bridge.value(0.16)
                } else {
                  @bridge.value(0.8)
                },
              ),
              (
                "metalness",
                if @bridge.truth(v_glass) {
                  @bridge.value(0.42)
                } else if @bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("silver"),
                        @bridge.value("metal"),
                        @bridge.value("copper"),
                        @bridge.value("cable"),
                      ]),
                      "includes",
                      [v_key],
                    ),
                  ) {
                  @bridge.value(0.48)
                } else {
                  @bridge.value(0)
                },
              ),
              ("side", @bridge.get(@bridge.get(bindings, "Rend"), "DoubleSide")),
            ]),
          ],
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_key, @bridge.value("lamp"))),
            () => {
              @bridge.value(@bridge.equal(v_key, @bridge.value("trimLight")))
            },
          ),
        ) {
        @bridge.call(
          @bridge.get(@bridge.get(v_materials, @bridge.text(v_key)), "emissive"),
          "set",
          [@bridge.value("#ffe1a0")],
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_materials, @bridge.text(v_key)),
          "emissiveIntensity",
          @bridge.value(0.1),
        )
        |> ignore
      }
    }
    @bridge.put(
      @bridge.get(v_materials, "partitionGlass"),
      "transparent",
      @bridge.value(true),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_materials, "partitionGlass"),
      "opacity",
      @bridge.value(0.23),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_materials, "partitionGlass"),
      "depthWrite",
      @bridge.value(false),
    )
    |> ignore
    @bridge.put(
      @bridge.get(v_materials, "partitionGlass"),
      "roughness",
      @bridge.value(0.18),
    )
    |> ignore
    return v_materials
  })
  v_rounded_shape.val = @bridge.value((
    v_w : @bridge.V,
    v_d : @bridge.V,
    v_radius : @bridge.V,
  ) => {
    let v_s : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Shape"),
      [],
    )
    let v_x : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(-@bridge.number(v_w))) /
      @bridge.number(@bridge.value(2)),
    )
    let v_z : @bridge.V = @bridge.value(
      @bridge.number(@bridge.value(-@bridge.number(v_d))) /
      @bridge.number(@bridge.value(2)),
    )
    let v_r : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
      v_radius,
      @bridge.value(@bridge.number(v_w) / @bridge.number(@bridge.value(2))),
      @bridge.value(@bridge.number(v_d) / @bridge.number(@bridge.value(2))),
    ])
    @bridge.call(v_s, "moveTo", [@bridge.add(v_x, v_r), v_z]) |> ignore
    @bridge.call(v_s, "lineTo", [
      @bridge.value(@bridge.number(@bridge.add(v_x, v_w)) - @bridge.number(v_r)),
      v_z,
    ])
    |> ignore
    @bridge.call(v_s, "quadraticCurveTo", [
      @bridge.add(v_x, v_w),
      v_z,
      @bridge.add(v_x, v_w),
      @bridge.add(v_z, v_r),
    ])
    |> ignore
    @bridge.call(v_s, "lineTo", [
      @bridge.add(v_x, v_w),
      @bridge.value(@bridge.number(@bridge.add(v_z, v_d)) - @bridge.number(v_r)),
    ])
    |> ignore
    @bridge.call(v_s, "quadraticCurveTo", [
      @bridge.add(v_x, v_w),
      @bridge.add(v_z, v_d),
      @bridge.value(@bridge.number(@bridge.add(v_x, v_w)) - @bridge.number(v_r)),
      @bridge.add(v_z, v_d),
    ])
    |> ignore
    @bridge.call(v_s, "lineTo", [@bridge.add(v_x, v_r), @bridge.add(v_z, v_d)])
    |> ignore
    @bridge.call(v_s, "quadraticCurveTo", [
      v_x,
      @bridge.add(v_z, v_d),
      v_x,
      @bridge.value(@bridge.number(@bridge.add(v_z, v_d)) - @bridge.number(v_r)),
    ])
    |> ignore
    @bridge.call(v_s, "lineTo", [v_x, @bridge.add(v_z, v_r)]) |> ignore
    @bridge.call(v_s, "quadraticCurveTo", [v_x, v_z, @bridge.add(v_x, v_r), v_z])
    |> ignore
    return v_s
  })
  v_extrude.val = @bridge.value((v_shape : @bridge.V, v_height : @bridge.V) => {
    let v_g : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "ExtrudeGeometry"),
      [
        v_shape,
        @bridge.object([
          ("depth", v_height),
          ("bevelEnabled", @bridge.value(false)),
          ("curveSegments", @bridge.value(8)),
          ("steps", @bridge.value(1)),
        ]),
      ],
    )
    let v_a : @bridge.V = @bridge.get(
      @bridge.get(v_g, "attributes"),
      "position",
    )
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_2620 = true
      while true {
        if first_2620 {
          first_2620 = false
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
            @bridge.value(@bridge.compare(v_i, @bridge.get(v_a, "count"), "<")),
          ) {
          break
        }
        let v_y : @bridge.V = @bridge.call(v_a, "getY", [v_i])
        let v_z : @bridge.V = @bridge.call(v_a, "getZ", [v_i])
        @bridge.call(v_a, "setXYZ", [
          v_i,
          @bridge.call(v_a, "getX", [v_i]),
          v_z,
          v_y,
        ])
        |> ignore
      }
    }
    let v_faces : @bridge.V = @bridge.get(@bridge.get(v_g, "index"), "array")
    {
      let mut v_i : @bridge.V = @bridge.value(0)
      let mut first_2820 = true
      while true {
        if first_2820 {
          first_2820 = false
        } else {
          ({
            v_i = @bridge.add(v_i, @bridge.value(3))
            v_i
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(v_i, @bridge.get(v_faces, "length"), "<"),
            ),
          ) {
          break
        }
        let v_b : @bridge.V = @bridge.get(
          v_faces,
          @bridge.text(@bridge.add(v_i, @bridge.value(1))),
        )
        @bridge.put(
          v_faces,
          @bridge.text(@bridge.add(v_i, @bridge.value(1))),
          @bridge.get(v_faces, @bridge.text(@bridge.add(v_i, @bridge.value(2)))),
        )
        |> ignore
        @bridge.put(
          v_faces,
          @bridge.text(@bridge.add(v_i, @bridge.value(2))),
          v_b,
        )
        |> ignore
      }
    }
    @bridge.call(v_g, "computeVertexNormals", []) |> ignore
    @bridge.call(v_g, "computeBoundingSphere", []) |> ignore
    return v_g
  })
  v_build_study.val = @bridge.value((
    v_data : @bridge.V,
    v_materials : @bridge.V,
  ) => {
    let v_root : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    let v_context : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    let v_landmark : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
      [],
    )
    @bridge.call(v_root, "add", [v_context, v_landmark]) |> ignore
    @bridge.put(v_root, "name", @bridge.get(v_data, "id")) |> ignore
    let v_layers : @bridge.V = @bridge.construct(@bridge.global("Map"), [
      @bridge.list([
        @bridge.list([@bridge.value("context"), v_context]),
        @bridge.list([@bridge.value("landmark"), v_landmark]),
      ]),
    ])
    let v_geometry_cache : @bridge.V = @bridge.construct(
      @bridge.global("Map"),
      [],
    )
    let v_batches : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    let v_owned : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_owned_materials : @bridge.V = @bridge.list([])
    let v_owned_textures : @bridge.V = @bridge.list([])
    let v_primitive_geometry : @bridge.V = @bridge.object([
      (
        "box",
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "BoxGeometry"),
          [@bridge.value(1), @bridge.value(1), @bridge.value(1)],
        ),
      ),
      (
        "sphere",
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "SphereGeometry"),
          [@bridge.value(0.5), @bridge.value(10), @bridge.value(8)],
        ),
      ),
      (
        "crown",
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "IcosahedronGeometry"),
          [@bridge.value(0.5), @bridge.value(1)],
        ),
      ),
      (
        "cone",
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "ConeGeometry"),
          [@bridge.value(0.5), @bridge.value(1), @bridge.value(8)],
        ),
      ),
      (
        "cylinder",
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "CylinderGeometry"),
          [
            @bridge.value(0.5),
            @bridge.value(0.5),
            @bridge.value(1),
            @bridge.value(8),
          ],
        ),
      ),
      (
        "beam",
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "CylinderGeometry"),
          [
            @bridge.value(1),
            @bridge.value(1),
            @bridge.value(1),
            @bridge.value(6),
          ],
        ),
      ),
      (
        "girder",
        @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "BoxGeometry"),
          [@bridge.value(1), @bridge.value(1), @bridge.value(1)],
        ),
      ),
    ])
    @bridge.call(
      @bridge.call(@bridge.global("Object"), "values", [v_primitive_geometry]),
      "forEach",
      [@bridge.value((v_g : @bridge.V) => @bridge.call(v_owned, "add", [v_g]))],
    )
    |> ignore
    let v_dummy : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Object3D"),
      [],
    )
    let v_up : @bridge.V = @bridge.construct(
      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
      [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
    )
    let mut v_reflector : @bridge.V = @bridge.missing
    for item_3879 in @bridge.entries(@bridge.get(v_data, "parts")) {
      let v_p : @bridge.V = item_3879
      let v_geometry : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                v_materials,
                @bridge.text(@bridge.get(v_p, "material")),
              ),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.add(
              @bridge.value("Unknown material "),
              @bridge.get(v_p, "material"),
            ),
          ]),
        )
      }
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_layers, "has", [@bridge.get(v_p, "layer")]),
            ),
          ),
        ) {
        let v_layer : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
          [],
        )
        @bridge.put(v_layer, "name", @bridge.get(v_p, "layer")) |> ignore
        @bridge.call(v_landmark, "add", [v_layer]) |> ignore
        @bridge.call(v_layers, "set", [@bridge.get(v_p, "layer"), v_layer])
        |> ignore
      }
      let v_group : @bridge.V = @bridge.call(v_layers, "get", [
        @bridge.get(v_p, "layer"),
      ])
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("sign")),
          ),
        ) {
        let v_canvas : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("canvas")],
        )
        @bridge.put(v_canvas, "width", @bridge.value(1024)) |> ignore
        @bridge.put(v_canvas, "height", @bridge.value(256)) |> ignore
        let v_ctx : @bridge.V = @bridge.call(v_canvas, "getContext", [
          @bridge.value("2d"),
        ])
        @bridge.put(v_ctx, "fillStyle", @bridge.value("#334643")) |> ignore
        @bridge.put(v_ctx, "textAlign", @bridge.value("center")) |> ignore
        @bridge.put(v_ctx, "textBaseline", @bridge.value("middle")) |> ignore
        @bridge.put(
          v_ctx,
          "font",
          @bridge.value(
            "500 150px \"PingFang SC\", \"Microsoft YaHei\", sans-serif",
          ),
        )
        |> ignore
        @bridge.call(v_ctx, "fillText", [
          @bridge.get(v_p, "caption"),
          @bridge.value(512),
          @bridge.value(128),
          @bridge.value(980),
        ])
        |> ignore
        let v_texture : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "CanvasTexture"),
          [v_canvas],
        )
        @bridge.put(
          v_texture,
          "colorSpace",
          @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
        )
        |> ignore
        @bridge.call(v_owned_textures, "push", [v_texture]) |> ignore
        let v_material : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "MeshStandardMaterial"),
          [
            @bridge.object([
              ("map", v_texture),
              ("transparent", @bridge.value(true)),
              ("roughness", @bridge.value(0.7)),
              ("depthWrite", @bridge.value(false)),
              ("side", @bridge.get(@bridge.get(bindings, "Rend"), "DoubleSide")),
            ]),
          ],
        )
        @bridge.call(v_owned_materials, "push", [v_material]) |> ignore
        let v_geometry : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
          [
            @bridge.get(
              @bridge.get(v_p, "scale"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.get(
              @bridge.get(v_p, "scale"),
              @bridge.text(@bridge.value(1)),
            ),
          ],
        )
        @bridge.call(v_owned, "add", [v_geometry]) |> ignore
        let v_mesh : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
          [v_geometry, v_material],
        )
        @bridge.call(@bridge.get(v_mesh, "position"), "fromArray", [
          @bridge.get(v_p, "position"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_mesh, "rotation"),
          "y",
          @bridge.get(v_p, "rotation"),
        )
        |> ignore
        @bridge.put(
          @bridge.get(v_mesh, "userData"),
          "originalMaterial",
          v_material,
        )
        |> ignore
        @bridge.call(v_group, "add", [v_mesh]) |> ignore
        continue
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("triangles")),
          ),
        ) {
        let v_g : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "BufferGeometry"),
          [],
        )
        @bridge.call(v_g, "setAttribute", [
          @bridge.value("position"),
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Float32BufferAttribute"),
            [
              @bridge.call(@bridge.get(v_p, "points"), "flat", []),
              @bridge.value(3),
            ],
          ),
        ])
        |> ignore
        @bridge.call(v_g, "computeVertexNormals", []) |> ignore
        @bridge.call(v_g, "computeBoundingSphere", []) |> ignore
        @bridge.call(v_owned, "add", [v_g]) |> ignore
        let v_m : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
          [
            v_g,
            @bridge.get(v_materials, @bridge.text(@bridge.get(v_p, "material"))),
          ],
        )
        @bridge.put(v_m, "castShadow", @bridge.value(true)) |> ignore
        @bridge.put(v_m, "receiveShadow", @bridge.value(true)) |> ignore
        @bridge.put(
          @bridge.get(v_m, "userData"),
          "originalMaterial",
          @bridge.get(v_m, "material"),
        )
        |> ignore
        @bridge.call(v_group, "add", [v_m]) |> ignore
        continue
      }
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_p, "material"),
                @bridge.value("water"),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.get(v_p, "scale"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  @bridge.value(200),
                  ">",
                ),
              )
            },
          ),
        ) {
        let v_g : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
          [
            @bridge.get(
              @bridge.get(v_p, "scale"),
              @bridge.text(@bridge.value(0)),
            ),
            @bridge.get(
              @bridge.get(v_p, "scale"),
              @bridge.text(@bridge.value(2)),
            ),
          ],
        )
        @bridge.call(v_owned, "add", [v_g]) |> ignore
        ({
          v_reflector = @bridge.construct(@bridge.get(bindings, "Reflector"), [
            v_g,
            @bridge.object([
              ("color", @bridge.value(7643807)),
              ("textureWidth", @bridge.value(768)),
              ("textureHeight", @bridge.value(768)),
              ("clipBias", @bridge.value(0.003)),
            ]),
          ])
          v_reflector
        })
        |> ignore
        @bridge.put(
          @bridge.get(v_reflector, "rotation"),
          "x",
          @bridge.value(
            @bridge.number(
              @bridge.value(
                -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
              ),
            ) /
            @bridge.number(@bridge.value(2)),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(v_reflector, "position"), "set", [
          @bridge.get(
            @bridge.get(v_p, "position"),
            @bridge.text(@bridge.value(0)),
          ),
          @bridge.add(
            @bridge.add(
              @bridge.get(
                @bridge.get(v_p, "position"),
                @bridge.text(@bridge.value(1)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.get(
                    @bridge.get(v_p, "scale"),
                    @bridge.text(@bridge.value(1)),
                  ),
                ) /
                @bridge.number(@bridge.value(2)),
              ),
            ),
            @bridge.value(0.01),
          ),
          @bridge.get(
            @bridge.get(v_p, "position"),
            @bridge.text(@bridge.value(2)),
          ),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(v_reflector, "userData"),
          "originalMaterial",
          @bridge.get(v_reflector, "material"),
        )
        |> ignore
        @bridge.call(v_group, "add", [v_reflector]) |> ignore
        continue
      }
      let mut v_key : @bridge.V = @bridge.get(v_p, "kind")
      v_geometry.val = @bridge.get(
        v_primitive_geometry,
        @bridge.text(@bridge.get(v_p, "kind")),
      )
      @bridge.call(@bridge.get(v_dummy, "position"), "fromArray", [
        @bridge.get(v_p, "position"),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_dummy, "rotation"), "set", [
        @bridge.value(0),
        @bridge.get(v_p, "rotation"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_dummy, "scale"), "fromArray", [
        @bridge.get(v_p, "scale"),
      ])
      |> ignore
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("profile")),
          ),
        ) {
        ({
          v_key = @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.value("profile:"),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_p, "points"),
                ]),
              ),
              @bridge.value(":"),
            ),
            @bridge.get(
              @bridge.get(v_p, "scale"),
              @bridge.text(@bridge.value(1)),
            ),
          )
          v_key
        })
        |> ignore
        ({
          v_geometry.val = @bridge.call(v_geometry_cache, "get", [v_key])
          v_geometry.val
        })
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_geometry.val))) {
          let v_shape : @bridge.V = @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Shape"),
            [
              @bridge.call(@bridge.get(v_p, "points"), "map", [
                @bridge.value((v_v : @bridge.V) => {
                  @bridge.construct(
                    @bridge.get(@bridge.get(bindings, "Rend"), "Vector2"),
                    [
                      @bridge.get(v_v, @bridge.text(@bridge.value(0))),
                      @bridge.get(v_v, @bridge.text(@bridge.value(1))),
                    ],
                  )
                }),
              ]),
            ],
          )
          @bridge.call(v_shape, "closePath", []) |> ignore
          ({
            v_geometry.val = @bridge.invoke(v_extrude.val, [
              v_shape,
              @bridge.get(
                @bridge.get(v_p, "scale"),
                @bridge.text(@bridge.value(1)),
              ),
            ])
            v_geometry.val
          })
          |> ignore
          @bridge.call(v_geometry_cache, "set", [v_key, v_geometry.val])
          |> ignore
          @bridge.call(v_owned, "add", [v_geometry.val]) |> ignore
        }
        @bridge.call(@bridge.get(v_dummy, "scale"), "set", [
          @bridge.value(1),
          @bridge.value(1),
          @bridge.value(1),
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("round")),
          ),
        ) {
        ({
          v_key = @bridge.add(
            @bridge.value("round:"),
            @bridge.call(@bridge.get(v_p, "scale"), "join", [@bridge.value(",")]),
          )
          v_key
        })
        |> ignore
        ({
          v_geometry.val = @bridge.call(v_geometry_cache, "get", [v_key])
          v_geometry.val
        })
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_geometry.val))) {
          ({
            v_geometry.val = @bridge.invoke(v_extrude.val, [
              @bridge.invoke(v_rounded_shape.val, [
                @bridge.get(
                  @bridge.get(v_p, "scale"),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.get(
                  @bridge.get(v_p, "scale"),
                  @bridge.text(@bridge.value(2)),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "min", [
                      @bridge.get(
                        @bridge.get(v_p, "scale"),
                        @bridge.text(@bridge.value(0)),
                      ),
                      @bridge.get(
                        @bridge.get(v_p, "scale"),
                        @bridge.text(@bridge.value(2)),
                      ),
                    ]),
                  ) *
                  @bridge.number(@bridge.value(0.05)),
                ),
              ]),
              @bridge.get(
                @bridge.get(v_p, "scale"),
                @bridge.text(@bridge.value(1)),
              ),
            ])
            v_geometry.val
          })
          |> ignore
          @bridge.call(v_geometry.val, "translate", [
            @bridge.value(0),
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  -@bridge.number(
                    @bridge.get(
                      @bridge.get(v_p, "scale"),
                      @bridge.text(@bridge.value(1)),
                    ),
                  ),
                ),
              ) /
              @bridge.number(@bridge.value(2)),
            ),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.call(v_geometry_cache, "set", [v_key, v_geometry.val])
          |> ignore
          @bridge.call(v_owned, "add", [v_geometry.val]) |> ignore
        }
        @bridge.call(@bridge.get(v_dummy, "scale"), "set", [
          @bridge.value(1),
          @bridge.value(1),
          @bridge.value(1),
        ])
        |> ignore
      } else if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("beam")),
            ),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("girder")),
              )
            },
          ),
        ) {
        let v_length : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_a : @bridge.V = @bridge.call(
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [],
          ),
          "fromArray",
          [@bridge.get(v_p, "position")],
        )
        let v_b : @bridge.V = @bridge.call(
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [],
          ),
          "fromArray",
          [
            @bridge.get(
              @bridge.get(v_p, "points"),
              @bridge.text(@bridge.value(0)),
            ),
          ],
        )
        let v_direction : @bridge.V = @bridge.call(
          @bridge.call(v_b, "clone", []),
          "sub",
          [v_a],
        )
        v_length.val = @bridge.call(v_direction, "length", [])
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_length.val, @bridge.value(1.0e-7), "<"),
            ),
          ) {
          continue
        }
        @bridge.call(
          @bridge.call(
            @bridge.call(@bridge.get(v_dummy, "position"), "copy", [v_a]),
            "add",
            [v_b],
          ),
          "multiplyScalar",
          [@bridge.value(0.5)],
        )
        |> ignore
        @bridge.call(@bridge.get(v_dummy, "quaternion"), "setFromUnitVectors", [
          v_up,
          @bridge.call(v_direction, "normalize", []),
        ])
        |> ignore
        @bridge.call(@bridge.get(v_dummy, "scale"), "set", [
          @bridge.get(@bridge.get(v_p, "scale"), @bridge.text(@bridge.value(0))),
          v_length.val,
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(@bridge.get(v_p, "kind"), @bridge.value("girder")),
              ),
            ) {
            @bridge.get(
              @bridge.get(v_p, "scale"),
              @bridge.text(@bridge.value(2)),
            )
          } else {
            @bridge.get(
              @bridge.get(v_p, "scale"),
              @bridge.text(@bridge.value(0)),
            )
          },
        ])
        |> ignore
      }
      if @bridge.truth(@bridge.value(!@bridge.truth(v_geometry.val))) {
        return @bridge.throw_error(
          @bridge.construct(@bridge.global("Error"), [
            @bridge.add(
              @bridge.value("Unsupported primitive "),
              @bridge.get(v_p, "kind"),
            ),
          ]),
        )
      }
      @bridge.call(v_dummy, "updateMatrix", []) |> ignore
      let v_batch_key : @bridge.V = @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.add(@bridge.get(v_p, "layer"), @bridge.value("|")),
            @bridge.get(v_p, "material"),
          ),
          @bridge.value("|"),
        ),
        v_key,
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_batches, "has", [v_batch_key])),
          ),
        ) {
        @bridge.call(v_batches, "set", [
          v_batch_key,
          @bridge.object([
            ("geometry", v_geometry.val),
            (
              "material",
              @bridge.get(
                v_materials,
                @bridge.text(@bridge.get(v_p, "material")),
              ),
            ),
            ("group", v_group),
            ("matrices", @bridge.list([])),
            ("entities", @bridge.list([])),
          ]),
        ])
        |> ignore
      }
      @bridge.call(
        @bridge.get(@bridge.call(v_batches, "get", [v_batch_key]), "matrices"),
        "push",
        [@bridge.call(@bridge.get(v_dummy, "matrix"), "clone", [])],
      )
      |> ignore
      @bridge.call(
        @bridge.get(@bridge.call(v_batches, "get", [v_batch_key]), "entities"),
        "push",
        [
          @bridge.alternative(@bridge.get(v_p, "caption"), () => {
            @bridge.value("")
          }),
        ],
      )
      |> ignore
    }
    for item_7662 in @bridge.entries(@bridge.call(v_batches, "values", [])) {
      let v_b : @bridge.V = item_7662
      let v_mesh : @bridge.V = @bridge.construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "InstancedMesh"),
        [
          @bridge.get(v_b, "geometry"),
          @bridge.get(v_b, "material"),
          @bridge.get(@bridge.get(v_b, "matrices"), "length"),
        ],
      )
      @bridge.call(@bridge.get(v_b, "matrices"), "forEach", [
        @bridge.value((v_m : @bridge.V, v_i : @bridge.V) => {
          @bridge.call(v_mesh, "setMatrixAt", [v_i, v_m])
        }),
      ])
      |> ignore
      @bridge.put(
        @bridge.get(v_mesh, "instanceMatrix"),
        "needsUpdate",
        @bridge.value(true),
      )
      |> ignore
      @bridge.call(v_mesh, "computeBoundingSphere", []) |> ignore
      @bridge.put(
        v_mesh,
        "castShadow",
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_b, "material"), "transparent"),
          ),
        ),
      )
      |> ignore
      @bridge.put(v_mesh, "receiveShadow", @bridge.value(true)) |> ignore
      @bridge.put(
        @bridge.get(v_mesh, "userData"),
        "originalMaterial",
        @bridge.get(v_b, "material"),
      )
      |> ignore
      @bridge.put(
        @bridge.get(v_mesh, "userData"),
        "entities",
        @bridge.get(v_b, "entities"),
      )
      |> ignore
      @bridge.call(@bridge.get(v_b, "group"), "add", [v_mesh]) |> ignore
    }
    return @bridge.object([
      ("root", v_root),
      ("context", v_context),
      ("landmark", v_landmark),
      ("layers", v_layers),
      ("reflector", v_reflector),
      (
        "dispose",
        @bridge.value(() => {
          if @bridge.truth(v_reflector) {
            @bridge.call(
              @bridge.call(v_reflector, "getRenderTarget", []),
              "dispose",
              [],
            )
            |> ignore
          }
          if @bridge.truth(v_reflector) {
            @bridge.call(@bridge.get(v_reflector, "material"), "dispose", [])
            |> ignore
          }
          @bridge.call(v_root, "traverse", [
            @bridge.value((v_o : @bridge.V) => {
              if @bridge.truth(@bridge.get(v_o, "isInstancedMesh")) {
                @bridge.call(v_o, "dispose", []) |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.call(v_owned, "forEach", [
            @bridge.value((v_g : @bridge.V) => @bridge.call(v_g, "dispose", [])),
          ])
          |> ignore
          @bridge.call(v_owned_materials, "forEach", [
            @bridge.value((v_m : @bridge.V) => @bridge.call(v_m, "dispose", [])),
          ])
          |> ignore
          @bridge.call(v_owned_textures, "forEach", [
            @bridge.value((v_t : @bridge.V) => @bridge.call(v_t, "dispose", [])),
          ])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  @bridge.object([
    ("createMaterials", v_create_materials.val),
    ("buildStudy", v_build_study.val),
  ])
}
