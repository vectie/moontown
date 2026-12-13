///|
/// src/ui/landmark-studio/web/town-bake.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_bridge : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_matrix : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_front_part : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bake : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_bake_tiles : Ref[@bridge.V] = Ref(@bridge.missing)
  v_matrix.val = @bridge.value((v_p : @bridge.V) => {
    let group_423 : @bridge.V = @bridge.get(v_p, "east")
    let v_ex : @bridge.V = @bridge.get(group_423, "0")
    let v_ey : @bridge.V = @bridge.get(group_423, "1")
    let group_439 : @bridge.V = @bridge.get(v_p, "south")
    let v_sx : @bridge.V = @bridge.get(group_439, "0")
    let v_sy : @bridge.V = @bridge.get(group_439, "1")
    let v_up : @bridge.V = @bridge.get(v_p, "elevation")
    return @bridge.call(
      @bridge.construct(@bridge.get(@bridge.get(bindings, "Rend"), "Matrix4"), []),
      "set",
      [
        @bridge.value(
          @bridge.number(@bridge.value(32)) *
          @bridge.number(
            @bridge.value(@bridge.number(v_ex) - @bridge.number(v_ey)),
          ),
        ),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(32)) *
          @bridge.number(
            @bridge.value(@bridge.number(v_sx) - @bridge.number(v_sy)),
          ),
        ),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(16)))) *
          @bridge.number(@bridge.add(v_ex, v_ey)),
        ),
        v_up,
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(@bridge.value(16)))) *
          @bridge.number(@bridge.add(v_sx, v_sy)),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(-@bridge.number(v_up))) *
          @bridge.number(
            if @bridge.truth(@bridge.invoke(v_bridge.val, [v_p])) {
              @bridge.value(10.2)
            } else {
              @bridge.value(2.3)
            },
          ),
        ),
        @bridge.value(
          @bridge.number(@bridge.value(16)) *
          @bridge.number(@bridge.add(v_ex, v_ey)),
        ),
        v_up,
        @bridge.value(
          @bridge.number(@bridge.value(16)) *
          @bridge.number(@bridge.add(v_sx, v_sy)),
        ),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(0),
        @bridge.value(1),
      ],
    )
  })
  v_front_part.val = @bridge.value((v_part : @bridge.V, v_p : @bridge.V) => {
    let v_ps : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_part, "kind"), @bridge.value("triangles")),
        ),
      ) {
      @bridge.get(v_part, "points")
    } else {
      @bridge.list(
        @bridge.spread([
          @bridge.list([@bridge.get(v_part, "position")]),
          @bridge.call(@bridge.global("Array"), "from", [
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_part, "kind"),
                      @bridge.value("beam"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_part, "kind"),
                        @bridge.value("girder"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.get(v_part, "points")
            } else {
              @bridge.list([])
            },
          ]),
        ]),
      )
    }
    let v_mean : @bridge.V = @bridge.call(v_ps, "reduce", [
      @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
        @bridge.call(v_a, "map", [
          @bridge.value((v_x : @bridge.V, v_i : @bridge.V) => {
            @bridge.add(
              v_x,
              @bridge.value(
                @bridge.number(@bridge.get(v_b, @bridge.text(v_i))) /
                @bridge.number(@bridge.get(v_ps, "length")),
              ),
            )
          }),
        ])
      }),
      @bridge.list([@bridge.value(0), @bridge.value(0), @bridge.value(0)]),
    ])
    return @bridge.and_then(
      @bridge.value(
        @bridge.compare(
          @bridge.get(v_mean, @bridge.text(@bridge.value(1))),
          @bridge.value(11),
          ">",
        ),
      ),
      () => {
        @bridge.value(
          @bridge.compare(
            @bridge.value(
              @bridge.number(
                @bridge.get(v_mean, @bridge.text(@bridge.value(2))),
              ) *
              @bridge.number(
                @bridge.add(
                  @bridge.get(
                    @bridge.get(v_p, "south"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  @bridge.get(
                    @bridge.get(v_p, "south"),
                    @bridge.text(@bridge.value(1)),
                  ),
                ),
              ),
            ),
            @bridge.value(0),
            ">",
          ),
        )
      },
    )
  })
  v_bake.val = @bridge.value((
    v_renderer : @bridge.V,
    v_materials : @bridge.V,
    v_study : @bridge.V,
    v_p : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_front_only : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(false)
    })
    let v_parts : Ref[@bridge.V] = Ref(@bridge.missing)
    v_parts.val = @bridge.call(@bridge.get(v_study, "parts"), "filter", [
      @bridge.value((v_part : @bridge.V) => {
        if @bridge.truth(v_front_only) {
          return @bridge.and_then(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_part, "layer"),
                @bridge.value("context"),
              ),
            ),
            () => @bridge.invoke(v_front_part.val, [v_part, v_p]),
          )
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_part, "layer"),
                @bridge.value("context"),
              ),
            ),
          ) {
          return @bridge.value(true)
        }
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(@bridge.get(v_p, "id"), @bridge.value("vision")),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_part, "kind"),
                    @bridge.value("profile"),
                  ),
                )
              },
            ),
          ) {
          return @bridge.value(false)
        }
        let v_courtyard : @bridge.V = @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_part, "kind"),
                  @bridge.value("round"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_part, "material"),
                    @bridge.value("paving"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.get(v_part, "scale"),
                    @bridge.text(@bridge.value(0)),
                  ),
                  @bridge.value(263),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.get(v_part, "scale"),
                  @bridge.text(@bridge.value(2)),
                ),
                @bridge.value(151),
              ),
            )
          },
        )
        return @bridge.and_then(
          @bridge.value(!@bridge.truth(@bridge.invoke(v_bridge.val, [v_p]))),
          () => {
            @bridge.alternative(v_courtyard, () => {
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.call(@bridge.global("Math"), "abs", [
                            @bridge.get(
                              @bridge.get(v_part, "position"),
                              @bridge.text(@bridge.value(0)),
                            ),
                          ]),
                          @bridge.value(128),
                          "<",
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.call(@bridge.global("Math"), "abs", [
                              @bridge.get(
                                @bridge.get(v_part, "position"),
                                @bridge.text(@bridge.value(2)),
                              ),
                            ]),
                            @bridge.value(73),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(
                            @bridge.get(v_part, "scale"),
                            @bridge.text(@bridge.value(0)),
                          ),
                          @bridge.value(140),
                          "<",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(
                          @bridge.get(v_part, "scale"),
                          @bridge.text(@bridge.value(2)),
                        ),
                        @bridge.value(140),
                        "<",
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_part, "material"),
                      @bridge.value("asphalt"),
                    ),
                  )
                },
              )
            })
          },
        )
      }),
    ])
    let v_model : @bridge.V = @bridge.invoke(
      @bridge.get(bindings, "buildStudy"),
      [
        {
          let object_1494 = @bridge.object([])
          @bridge.call(@bridge.global("Object"), "assign", [
            object_1494, v_study,
          ])
          |> ignore
          @bridge.put(object_1494, "parts", v_parts.val) |> ignore
          object_1494
        },
        v_materials,
      ],
    )
    {
      let outcome = @bridge.attempt(() => {
        let v_camera : Ref[@bridge.V] = Ref(@bridge.missing)
        @bridge.put(
          @bridge.get(v_model, "root"),
          "matrixAutoUpdate",
          @bridge.value(false),
        )
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(v_model, "root"), "matrix"),
          "copy",
          [@bridge.invoke(v_matrix.val, [v_p])],
        )
        |> ignore
        @bridge.call(@bridge.get(v_model, "root"), "updateMatrixWorld", [
          @bridge.value(true),
        ])
        |> ignore
        let v_box : @bridge.V = @bridge.call(
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Box3"),
            [],
          ),
          "setFromObject",
          [@bridge.get(v_model, "root")],
        )
        let v_sun_vector : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
          [
            @bridge.value(-@bridge.number(@bridge.value(350))),
            @bridge.value(600),
            @bridge.value(900),
          ],
        )
        let v_ground : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_p, "elevation")) *
          @bridge.number(
            if @bridge.truth(@bridge.invoke(v_bridge.val, [v_p])) {
              @bridge.value(10.2)
            } else {
              @bridge.value(2.3)
            },
          ),
        )
        let v_bounds : @bridge.V = @bridge.call(v_box, "clone", [])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_front_only))) {
          for
            item_1991 in @bridge.entries(
              @bridge.list([
                @bridge.get(@bridge.get(v_box, "min"), "x"),
                @bridge.get(@bridge.get(v_box, "max"), "x"),
              ]),
            ) {
            let v_x : @bridge.V = item_1991
            for
              item_2028 in @bridge.entries(
                @bridge.list([
                  @bridge.get(@bridge.get(v_box, "min"), "y"),
                  @bridge.get(@bridge.get(v_box, "max"), "y"),
                ]),
              ) {
              let v_y : @bridge.V = item_2028
              for
                item_2065 in @bridge.entries(
                  @bridge.list([
                    @bridge.get(@bridge.get(v_box, "min"), "z"),
                    @bridge.get(@bridge.get(v_box, "max"), "z"),
                  ]),
                ) {
                let v_z : @bridge.V = item_2065
                let v_amount : @bridge.V = @bridge.call(
                  @bridge.global("Math"),
                  "max",
                  [
                    @bridge.value(0),
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(@bridge.add(v_y, v_z)) -
                          @bridge.number(v_ground),
                        ),
                      ) /
                      @bridge.number(
                        @bridge.add(
                          @bridge.get(v_sun_vector, "y"),
                          @bridge.get(v_sun_vector, "z"),
                        ),
                      ),
                    ),
                  ],
                )
                @bridge.call(v_bounds, "expandByPoint", [
                  @bridge.call(
                    @bridge.construct(
                      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                      [v_x, v_y, v_z],
                    ),
                    "addScaledVector",
                    [v_sun_vector, @bridge.value(-@bridge.number(v_amount))],
                  ),
                ])
                |> ignore
              }
            }
          }
        }
        let v_pad : @bridge.V = @bridge.value(8)
        let v_left : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_bounds, "min"), "x")) -
          @bridge.number(v_pad),
        )
        let v_right : @bridge.V = @bridge.add(
          @bridge.get(@bridge.get(v_bounds, "max"), "x"),
          v_pad,
        )
        let v_bottom : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(@bridge.get(v_bounds, "min"), "y")) -
          @bridge.number(v_pad),
        )
        let v_top : @bridge.V = @bridge.add(
          @bridge.get(@bridge.get(v_bounds, "max"), "y"),
          v_pad,
        )
        let v_width : @bridge.V = @bridge.value(
          @bridge.number(v_right) - @bridge.number(v_left),
        )
        let v_height : @bridge.V = @bridge.value(
          @bridge.number(v_top) - @bridge.number(v_bottom),
        )
        let v_scene : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "Scene"),
          [],
        )
        @bridge.call(v_scene, "add", [@bridge.get(v_model, "root")]) |> ignore
        @bridge.call(v_scene, "add", [
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "AmbientLight"),
            [@bridge.value(15201518), @bridge.value(0.85)],
          ),
        ])
        |> ignore
        let v_sun : @bridge.V = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
          [@bridge.value(16773333), @bridge.value(2.1)],
        )
        @bridge.call(@bridge.get(v_sun, "position"), "copy", [v_sun_vector])
        |> ignore
        @bridge.call(v_scene, "add", [v_sun]) |> ignore
        let mut v_receiver : @bridge.V = @bridge.missing
        if @bridge.truth(@bridge.value(!@bridge.truth(v_front_only))) {
          @bridge.put(v_sun, "castShadow", @bridge.value(true)) |> ignore
          @bridge.call(
            @bridge.get(@bridge.get(v_sun, "shadow"), "mapSize"),
            "set",
            [@bridge.value(2048), @bridge.value(2048)],
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_sun, "shadow"), "camera"),
            "left",
            @bridge.value(-@bridge.number(@bridge.value(500))),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_sun, "shadow"), "camera"),
            "right",
            @bridge.value(500),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_sun, "shadow"), "camera"),
            "top",
            @bridge.value(500),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_sun, "shadow"), "camera"),
            "bottom",
            @bridge.value(-@bridge.number(@bridge.value(500))),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(v_sun, "shadow"), "camera"),
            "far",
            @bridge.value(2400),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_sun, "shadow"),
            "normalBias",
            @bridge.value(0.3),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_sun, "shadow"),
            "bias",
            @bridge.value(-@bridge.number(@bridge.value(0.0001))),
          )
          |> ignore
          ({
            v_receiver = @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Mesh"),
              [
                @bridge.construct(
                  @bridge.get(@bridge.get(bindings, "Rend"), "PlaneGeometry"),
                  [@bridge.value(3000), @bridge.value(3000)],
                ),
                @bridge.construct(
                  @bridge.get(@bridge.get(bindings, "Rend"), "ShadowMaterial"),
                  [
                    @bridge.object([
                      ("color", @bridge.value("#355d51")),
                      ("opacity", @bridge.value(0.28)),
                      ("depthWrite", @bridge.value(false)),
                    ]),
                  ],
                ),
              ],
            )
            v_receiver
          })
          |> ignore
          @bridge.put(
            @bridge.get(v_receiver, "rotation"),
            "x",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  -@bridge.number(@bridge.get(@bridge.global("Math"), "PI")),
                ),
              ) /
              @bridge.number(@bridge.value(4)),
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_receiver, "position"),
            "y",
            @bridge.value(
              @bridge.number(v_ground) - @bridge.number(@bridge.value(0.08)),
            ),
          )
          |> ignore
          @bridge.put(v_receiver, "receiveShadow", @bridge.value(true))
          |> ignore
          @bridge.call(v_scene, "add", [v_receiver]) |> ignore
        }
        v_camera.val = @bridge.construct(
          @bridge.get(@bridge.get(bindings, "Rend"), "OrthographicCamera"),
          [
            v_left,
            v_right,
            v_top,
            v_bottom,
            @bridge.value(1),
            @bridge.value(20000),
          ],
        )
        @bridge.put(
          @bridge.get(v_camera.val, "position"),
          "z",
          @bridge.value(10000),
        )
        |> ignore
        let v_ratio : @bridge.V = @bridge.call(@bridge.global("Math"), "min", [
          @bridge.value(4),
          @bridge.value(
            @bridge.number(@bridge.value(2048)) /
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "max", [v_width, v_height]),
            ),
          ),
        ])
        @bridge.call(v_renderer, "setSize", [
          @bridge.call(@bridge.global("Math"), "ceil", [
            @bridge.value(@bridge.number(v_width) * @bridge.number(v_ratio)),
          ]),
          @bridge.call(@bridge.global("Math"), "ceil", [
            @bridge.value(@bridge.number(v_height) * @bridge.number(v_ratio)),
          ]),
          @bridge.value(false),
        ])
        |> ignore
        @bridge.call(v_renderer, "render", [v_scene, v_camera.val]) |> ignore
        let v_image : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("canvas")],
        )
        @bridge.put(
          v_image,
          "width",
          @bridge.get(@bridge.get(v_renderer, "domElement"), "width"),
        )
        |> ignore
        @bridge.put(
          v_image,
          "height",
          @bridge.get(@bridge.get(v_renderer, "domElement"), "height"),
        )
        |> ignore
        @bridge.call(
          @bridge.call(v_image, "getContext", [@bridge.value("2d")]),
          "drawImage",
          [
            @bridge.get(v_renderer, "domElement"),
            @bridge.value(0),
            @bridge.value(0),
          ],
        )
        |> ignore
        let v_result : @bridge.V = @bridge.object([
          ("left", v_left),
          ("top", v_top),
          ("width", v_width),
          ("height", v_height),
          (
            "source",
            @bridge.call(v_image, "toDataURL", [@bridge.value("image/png")]),
          ),
        ])
        if @bridge.truth(v_receiver) {
          @bridge.call(@bridge.get(v_receiver, "geometry"), "dispose", [])
          |> ignore
          @bridge.call(@bridge.get(v_receiver, "material"), "dispose", [])
          |> ignore
        }
        @bridge.method_if(
          @bridge.get(@bridge.get(v_sun, "shadow"), "map"),
          "dispose",
          [],
        )
        |> ignore
        return Some(v_result)
      })
      @bridge.call(v_model, "dispose", []) |> ignore
      match outcome {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => return @bridge.throw_error(failure)
      }
    }
    @bridge.missing
  })
  v_bake_tiles.val = @bridge.value((v_places : @bridge.V) => {
    @bridge.promise(() => {
      @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./models.js"), []),
      )
      |> ignore
      let v_renderer : @bridge.V = @bridge.checked_construct(
        @bridge.get(@bridge.get(bindings, "Rend"), "WebGLRenderer"),
        [
          @bridge.object([
            ("alpha", @bridge.value(true)),
            ("antialias", @bridge.value(true)),
            ("preserveDrawingBuffer", @bridge.value(true)),
          ]),
        ],
      )
      let v_materials : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "createMaterials"),
        [],
      )
      let v_records : @bridge.V = @bridge.list([])
      let v_palette : @bridge.V = @bridge.object([
        ("ivory", @bridge.value("#fff2d7")),
        ("stone", @bridge.value("#c3d2bc")),
        ("concrete", @bridge.value("#d9dfc7")),
        ("paving", @bridge.value("#ede2c6")),
        ("paving2", @bridge.value("#d8d7b6")),
        ("glass", @bridge.value("#5296a5")),
        ("glassLight", @bridge.value("#83c4cb")),
        ("glassAmber", @bridge.value("#77a79a")),
        ("glassSmoke", @bridge.value("#49646a")),
        ("glassAzure", @bridge.value("#669ab0")),
        ("silver", @bridge.value("#a9c1b2")),
        ("roof", @bridge.value("#789f8d")),
        ("metal", @bridge.value("#467b84")),
        ("copper", @bridge.value("#d68d57")),
        ("amber", @bridge.value("#f0c270")),
        ("grass", @bridge.value("#abd85e")),
        ("earth", @bridge.value("#67894f")),
        ("sand", @bridge.value("#eeddb8")),
        ("leaf", @bridge.value("#347c4d")),
        ("lime", @bridge.value("#a6cf60")),
        ("sage", @bridge.value("#6fa052")),
        ("pine", @bridge.value("#286147")),
        ("shrub", @bridge.value("#70aa4f")),
        ("bark", @bridge.value("#967a55")),
        ("blossom", @bridge.value("#f2a7ae")),
        ("flower", @bridge.value("#c8ace5")),
        ("wood", @bridge.value("#c7a475")),
        ("asphalt", @bridge.value("#a2b299")),
        ("water", @bridge.value("#319fc8")),
      ])
      for
        item_4760 in @bridge.entries(
          @bridge.checked_call(@bridge.global("Object"), "entries", [
            v_materials,
          ]),
        ) {
        let group_4770 : @bridge.V = item_4760
        let v_key : @bridge.V = @bridge.get(group_4770, "0")
        let v_m : @bridge.V = @bridge.get(group_4770, "1")
        if @bridge.truth(@bridge.get(v_palette, @bridge.text(v_key))) {
          @bridge.checked_call(@bridge.get(v_m, "color"), "set", [
            @bridge.get(v_palette, @bridge.text(v_key)),
          ])
          |> ignore
        }
        @bridge.put(v_m, "metalness", @bridge.value(0)) |> ignore
        @bridge.put(v_m, "roughness", @bridge.value(0.92)) |> ignore
        if @bridge.truth(
            @bridge.checked_call(v_key, "startsWith", [@bridge.value("glass")]),
          ) {
          @bridge.checked_call(@bridge.get(v_m, "emissive"), "copy", [
            @bridge.get(v_m, "color"),
          ])
          |> ignore
          @bridge.put(v_m, "emissiveIntensity", @bridge.value(0.03)) |> ignore
        }
      }
      {
        let outcome = @bridge.attempt_async(() => {
          @bridge.checked_call(v_renderer, "setClearColor", [
            @bridge.value(0),
            @bridge.value(0),
          ])
          |> ignore
          @bridge.put(
            v_renderer,
            "outputColorSpace",
            @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
          )
          |> ignore
          @bridge.put(
            v_renderer,
            "toneMapping",
            @bridge.get(@bridge.get(bindings, "Rend"), "ACESFilmicToneMapping"),
          )
          |> ignore
          @bridge.put(v_renderer, "toneMappingExposure", @bridge.value(1.05))
          |> ignore
          @bridge.put(
            @bridge.get(v_renderer, "shadowMap"),
            "enabled",
            @bridge.value(true),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_renderer, "shadowMap"),
            "type",
            @bridge.get(@bridge.get(bindings, "Rend"), "PCFSoftShadowMap"),
          )
          |> ignore
          for item_5229 in @bridge.entries(v_places) {
            let v_p : @bridge.V = item_5229
            let v_study : @bridge.V = if @bridge.truth(
                @bridge.get(v_p, "component"),
              ) {
              @bridge.object([
                ("id", @bridge.get(v_p, "id")),
                (
                  "parts",
                  @bridge.checked_call(
                    @bridge.global("globalThis"),
                    "moonTownCenterBlock",
                    [@bridge.get(v_p, "component")],
                  ),
                ),
              ])
            } else {
              @bridge.checked_call(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "wenyuLandmarkStudies",
                ),
                "find",
                [
                  @bridge.value((v_s : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_s, "id"),
                        @bridge.get(v_p, "id"),
                      ),
                    )
                  }),
                ],
              )
            }
            @bridge.checked_call(v_records, "push", [
              {
                let object_5436 = @bridge.object([])
                @bridge.put(object_5436, "id", @bridge.get(v_p, "id")) |> ignore
                @bridge.call(@bridge.global("Object"), "assign", [
                  object_5436,
                  @bridge.checked_invoke(v_bake.val, [
                    v_renderer, v_materials, v_study, v_p,
                  ]),
                ])
                |> ignore
                @bridge.put(
                  object_5436,
                  "front",
                  if @bridge.truth(@bridge.checked_invoke(v_bridge.val, [v_p])) {
                    @bridge.checked_invoke(v_bake.val, [
                      v_renderer,
                      v_materials,
                      v_study,
                      v_p,
                      @bridge.value(true),
                    ])
                  } else {
                    @bridge.null_value
                  },
                )
                |> ignore
                object_5436
              },
            ])
            |> ignore
            @bridge.resolve(
              @bridge.checked_construct(@bridge.global("Promise"), [
                @bridge.value((v_resolve : @bridge.V) => {
                  @bridge.invoke(@bridge.global("requestAnimationFrame"), [
                    v_resolve,
                  ])
                }),
              ]),
            )
            |> ignore
          }
          return Some(v_records)
        })
        @bridge.checked_call(
          @bridge.checked_call(@bridge.global("Object"), "values", [v_materials]),
          "forEach",
          [@bridge.value((v_m : @bridge.V) => @bridge.call(v_m, "dispose", []))],
        )
        |> ignore
        @bridge.checked_call(v_renderer, "dispose", []) |> ignore
        @bridge.checked_call(v_renderer, "forceContextLoss", []) |> ignore
        match outcome {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.invalid(failure)
        }
      }
      @bridge.missing
    })
  })
  v_bridge.val = @bridge.value((v_p : @bridge.V) => {
    @bridge.call(@bridge.get(v_p, "id"), "endsWith", [@bridge.value("bridge")])
  })
  @bridge.object([("bakeTiles", v_bake_tiles.val)])
}
