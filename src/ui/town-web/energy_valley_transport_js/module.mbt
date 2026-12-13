///|
/// src/ui/rabbita-town/energy_valley_transport.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_c_h_e_m_a : Ref[
    @bridge.V,
  ] = Ref(@bridge.missing)
  let v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__m_a_x__b_y_t_e_s : Ref[
    @bridge.V,
  ] = Ref(@bridge.missing)
  let v__g_r_i_d__w_i_d_t_h : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__g_r_i_d__h_e_i_g_h_t : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__c_o_o_r_d_i_n_a_t_e__s_c_a_l_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__f_e_t_c_h__t_i_m_e_o_u_t__m_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__r_o_a_d__c_l_a_s_s_e_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__r_o_a_d__d_e_t_a_i_l_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__d_i_g_e_s_t__k_e_y_s : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__f_o_r_b_i_d_d_e_n__m_a_p__f_i_e_l_d_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__e_x_p_e_c_t_e_d__p_r_e_s_e_n_t_a_t_i_o_n__a_n_c_h_o_r_s : Ref[
    @bridge.V,
  ] = Ref(@bridge.missing)
  let v_invalid : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_object : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_safe_integer : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_finite_number : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_require_string : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_grid : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_presentation_transform : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_millis_point : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_polyline_records : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_metro : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stable_json : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_digest_payload : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_validate_energy_valley_transport_structure : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_energy_valley_transport_payload_sha256 : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_validate_energy_valley_transport : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_energy_valley_transport : Ref[@bridge.V] = Ref(@bridge.missing)
  v_invalid.val = @bridge.value((v_message : @bridge.V) => {
    return @bridge.throw_error(
      @bridge.construct(@bridge.global("TypeError"), [
        @bridge.value(
          "Invalid Energy Valley transport: " + @bridge.text(v_message) + "",
        ),
      ]),
    )
  })
  v_require_object.val = @bridge.value((v_value : @bridge.V, v_name : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_value)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.value(@bridge.kind(v_value)),
                @bridge.value("object"),
              ),
            )
          }),
          () => @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value("" + @bridge.text(v_name) + " must be an object"),
      ])
      |> ignore
    }
    return v_value
  })
  v_require_safe_integer.val = @bridge.value((
    v_value : @bridge.V,
    v_name : @bridge.V,
    v_minimum : @bridge.V,
    v_maximum : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                  v_value,
                ]),
              ),
            ),
            () => @bridge.value(@bridge.compare(v_value, v_minimum, "<")),
          ),
          () => @bridge.value(@bridge.compare(v_value, v_maximum, ">")),
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value("" + @bridge.text(v_name) + " is out of bounds"),
      ])
      |> ignore
    }
    return v_value
  })
  v_require_finite_number.val = @bridge.value((
    v_value : @bridge.V,
    v_name : @bridge.V,
    v_minimum : @bridge.V,
    v_maximum : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(v_value)),
                  @bridge.value("number"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Number"), "isFinite", [v_value]),
                  ),
                )
              },
            ),
            () => @bridge.value(@bridge.compare(v_value, v_minimum, "<")),
          ),
          () => @bridge.value(@bridge.compare(v_value, v_maximum, ">")),
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value("" + @bridge.text(v_name) + " is out of bounds"),
      ])
      |> ignore
    }
    return v_value
  })
  v_require_string.val = @bridge.value((
    v_value : @bridge.V,
    v_name : @bridge.V,
    v_maximum : @bridge.V,
    arg_3 : @bridge.V,
    arg_4 : @bridge.V,
  ) => {
    let v_pattern : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.null_value
    })
    let v_allow_empty : @bridge.V = @bridge.defaulted(arg_4, () => {
      @bridge.value(false)
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.value(@bridge.kind(v_value)),
                  @bridge.value("string"),
                ),
              ),
              () => {
                @bridge.and_then(@bridge.value(!@bridge.truth(v_allow_empty)), () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_value, "length"),
                      @bridge.value(0),
                    ),
                  )
                })
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(@bridge.get(v_value, "length"), v_maximum, ">"),
              )
            },
          ),
          () => {
            @bridge.and_then(v_pattern, () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_pattern, "test", [v_value])),
              )
            })
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value("" + @bridge.text(v_name) + " is invalid"),
      ])
      |> ignore
    }
    return v_value
  })
  v_validate_grid.val = @bridge.value((v_grid : @bridge.V) => {
    let v_west : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_east : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_south : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_north : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.invoke(v_require_object.val, [v_grid, @bridge.value("grid")])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_grid, "width"),
              v__g_r_i_d__w_i_d_t_h.val,
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_grid, "height"),
                v__g_r_i_d__h_e_i_g_h_t.val,
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "grid must be " +
          @bridge.text(v__g_r_i_d__w_i_d_t_h.val) +
          "x" +
          @bridge.text(v__g_r_i_d__h_e_i_g_h_t.val) +
          "",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_grid, "coordinateScale"),
            v__c_o_o_r_d_i_n_a_t_e__s_c_a_l_e.val,
          ),
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "grid.coordinateScale must be " +
          @bridge.text(v__c_o_o_r_d_i_n_a_t_e__s_c_a_l_e.val) +
          "",
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_require_string.val, [
      @bridge.get(v_grid, "sourceCrs"),
      @bridge.value("grid.sourceCrs"),
      @bridge.value(64),
    ])
    |> ignore
    let v_bbox : @bridge.V = @bridge.invoke(v_require_object.val, [
      @bridge.get(v_grid, "bboxWgs84"),
      @bridge.value("grid.bboxWgs84"),
    ])
    v_west.val = @bridge.invoke(v_require_finite_number.val, [
      @bridge.get(v_bbox, "west"),
      @bridge.value("grid.bboxWgs84.west"),
      @bridge.value(-@bridge.number(@bridge.value(180))),
      @bridge.value(180),
    ])
    v_east.val = @bridge.invoke(v_require_finite_number.val, [
      @bridge.get(v_bbox, "east"),
      @bridge.value("grid.bboxWgs84.east"),
      @bridge.value(-@bridge.number(@bridge.value(180))),
      @bridge.value(180),
    ])
    v_south.val = @bridge.invoke(v_require_finite_number.val, [
      @bridge.get(v_bbox, "south"),
      @bridge.value("grid.bboxWgs84.south"),
      @bridge.value(-@bridge.number(@bridge.value(90))),
      @bridge.value(90),
    ])
    v_north.val = @bridge.invoke(v_require_finite_number.val, [
      @bridge.get(v_bbox, "north"),
      @bridge.value("grid.bboxWgs84.north"),
      @bridge.value(-@bridge.number(@bridge.value(90))),
      @bridge.value(90),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.compare(v_west.val, v_east.val, ">=")),
          () => @bridge.value(@bridge.compare(v_south.val, v_north.val, ">=")),
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value("grid.bboxWgs84 must have positive area"),
      ])
      |> ignore
    }
    @bridge.invoke(v_validate_presentation_transform.val, [
      @bridge.get(v_grid, "presentationTransform"),
      v_grid,
    ])
    |> ignore
    @bridge.missing
  })
  v_validate_presentation_transform.val = @bridge.value((
    v_transform : @bridge.V,
    v_grid : @bridge.V,
  ) => {
    let v_coefficient : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_real : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_imaginary : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_translation : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scale : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.invoke(v_require_object.val, [
      v_transform,
      @bridge.value("grid.presentationTransform"),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_transform, "type"),
              @bridge.value("similarity"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_transform, "sourceProjection"),
                @bridge.value("wide-bbox-linear"),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "grid.presentationTransform must identify the accepted similarity fit",
        ),
      ])
      |> ignore
    }
    v_coefficient.val = @bridge.invoke(v_require_object.val, [
      @bridge.get(v_transform, "coefficient"),
      @bridge.value("grid.presentationTransform.coefficient"),
    ])
    v_real.val = @bridge.invoke(v_require_finite_number.val, [
      @bridge.get(v_coefficient.val, "real"),
      @bridge.value("grid.presentationTransform.coefficient.real"),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(2),
    ])
    v_imaginary.val = @bridge.invoke(v_require_finite_number.val, [
      @bridge.get(v_coefficient.val, "imaginary"),
      @bridge.value("grid.presentationTransform.coefficient.imaginary"),
      @bridge.value(-@bridge.number(@bridge.value(2))),
      @bridge.value(2),
    ])
    v_translation.val = @bridge.invoke(v_require_object.val, [
      @bridge.get(v_transform, "translation"),
      @bridge.value("grid.presentationTransform.translation"),
    ])
    let v_translate_x : @bridge.V = @bridge.invoke(
      v_require_finite_number.val,
      [
        @bridge.get(v_translation.val, "x"),
        @bridge.value("grid.presentationTransform.translation.x"),
        @bridge.value(-@bridge.number(@bridge.get(v_grid, "width"))),
        @bridge.get(v_grid, "width"),
      ],
    )
    let v_translate_y : @bridge.V = @bridge.invoke(
      v_require_finite_number.val,
      [
        @bridge.get(v_translation.val, "y"),
        @bridge.value("grid.presentationTransform.translation.y"),
        @bridge.value(-@bridge.number(@bridge.get(v_grid, "height"))),
        @bridge.get(v_grid, "height"),
      ],
    )
    v_scale.val = @bridge.invoke(v_require_finite_number.val, [
      @bridge.get(v_transform, "scale"),
      @bridge.value("grid.presentationTransform.scale"),
      @bridge.value(0.5),
      @bridge.value(2),
    ])
    let v_rotation : @bridge.V = @bridge.invoke(v_require_finite_number.val, [
      @bridge.get(v_transform, "rotationDegrees"),
      @bridge.value("grid.presentationTransform.rotationDegrees"),
      @bridge.value(-@bridge.number(@bridge.value(180))),
      @bridge.value(180),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.call(@bridge.global("Math"), "abs", [
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "hypot", [
                      v_real.val,
                      v_imaginary.val,
                    ]),
                  ) -
                  @bridge.number(v_scale.val),
                ),
              ]),
              @bridge.value(1.0e-8),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.call(@bridge.global("Math"), "abs", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.call(@bridge.global("Math"), "atan2", [
                                v_imaginary.val,
                                v_real.val,
                              ]),
                            ) *
                            @bridge.number(@bridge.value(180)),
                          ),
                        ) /
                        @bridge.number(
                          @bridge.get(@bridge.global("Math"), "PI"),
                        ),
                      ),
                    ) -
                    @bridge.number(v_rotation),
                  ),
                ]),
                @bridge.value(0.00001),
                ">",
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "grid.presentationTransform coefficients are inconsistent",
        ),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [
                @bridge.get(v_transform, "anchors"),
              ]),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_transform, "anchors"), "length"),
                @bridge.value(2),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "grid.presentationTransform.anchors must contain two control points",
        ),
      ])
      |> ignore
    }
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_4439 = true
      while true {
        if first_4439 {
          first_4439 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_index,
                @bridge.get(
                  v__e_x_p_e_c_t_e_d__p_r_e_s_e_n_t_a_t_i_o_n__a_n_c_h_o_r_s.val,
                  "length",
                ),
                "<",
              ),
            ),
          ) {
          break
        }
        let v_anchor : @bridge.V = @bridge.invoke(v_require_object.val, [
          @bridge.get(
            @bridge.get(v_transform, "anchors"),
            @bridge.text(v_index),
          ),
          @bridge.value(
            "grid.presentationTransform.anchors[" + @bridge.text(v_index) + "]",
          ),
        ])
        let group_4655 : @bridge.V = @bridge.get(
          v__e_x_p_e_c_t_e_d__p_r_e_s_e_n_t_a_t_i_o_n__a_n_c_h_o_r_s.val,
          @bridge.text(v_index),
        )
        let v_expected_name : @bridge.V = @bridge.get(group_4655, "0")
        let v_expected_source : @bridge.V = @bridge.get(group_4655, "1")
        let v_expected_target : @bridge.V = @bridge.get(group_4655, "2")
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(@bridge.get(v_anchor, "name"), v_expected_name),
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "grid.presentationTransform.anchors[" +
              @bridge.text(v_index) +
              "].name is invalid",
            ),
          ])
          |> ignore
        }
        let v_source : @bridge.V = @bridge.invoke(v_validate_millis_point.val, [
          @bridge.get(v_anchor, "sourceMillis"),
          @bridge.value(
            "grid.presentationTransform.anchors[" +
            @bridge.text(v_index) +
            "].sourceMillis",
          ),
          v_grid,
        ])
        let v_target : @bridge.V = @bridge.invoke(v_validate_millis_point.val, [
          @bridge.get(v_anchor, "targetMillis"),
          @bridge.value(
            "grid.presentationTransform.anchors[" +
            @bridge.text(v_index) +
            "].targetMillis",
          ),
          v_grid,
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_source, @bridge.text(@bridge.value(0))),
                      @bridge.get(
                        v_expected_source,
                        @bridge.text(@bridge.value(0)),
                      ),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_source, @bridge.text(@bridge.value(1))),
                        @bridge.get(
                          v_expected_source,
                          @bridge.text(@bridge.value(1)),
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_target, @bridge.text(@bridge.value(0))),
                      @bridge.get(
                        v_expected_target,
                        @bridge.text(@bridge.value(0)),
                      ),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_target, @bridge.text(@bridge.value(1))),
                    @bridge.get(
                      v_expected_target,
                      @bridge.text(@bridge.value(1)),
                    ),
                  ),
                )
              },
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "grid.presentationTransform.anchors[" +
              @bridge.text(v_index) +
              "] is not accepted",
            ),
          ])
          |> ignore
        }
        let v_source_x : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_source, @bridge.text(@bridge.value(0)))) /
          @bridge.number(@bridge.get(v_grid, "coordinateScale")),
        )
        let v_source_y : @bridge.V = @bridge.value(
          @bridge.number(@bridge.get(v_source, @bridge.text(@bridge.value(1)))) /
          @bridge.number(@bridge.get(v_grid, "coordinateScale")),
        )
        let v_transformed : @bridge.V = @bridge.list([
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_real.val) * @bridge.number(v_source_x),
                      ),
                    ) -
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_imaginary.val) *
                        @bridge.number(v_source_y),
                      ),
                    ),
                  ),
                  v_translate_x,
                ),
              ) *
              @bridge.number(@bridge.get(v_grid, "coordinateScale")),
            ),
          ]),
          @bridge.call(@bridge.global("Math"), "round", [
            @bridge.value(
              @bridge.number(
                @bridge.add(
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(v_imaginary.val) *
                      @bridge.number(v_source_x),
                    ),
                    @bridge.value(
                      @bridge.number(v_real.val) * @bridge.number(v_source_y),
                    ),
                  ),
                  v_translate_y,
                ),
              ) *
              @bridge.number(@bridge.get(v_grid, "coordinateScale")),
            ),
          ]),
        ])
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_transformed, @bridge.text(@bridge.value(0))),
                  @bridge.get(v_target, @bridge.text(@bridge.value(0))),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_transformed, @bridge.text(@bridge.value(1))),
                    @bridge.get(v_target, @bridge.text(@bridge.value(1))),
                  ),
                )
              },
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "grid.presentationTransform.anchors[" +
              @bridge.text(v_index) +
              "] does not fit",
            ),
          ])
          |> ignore
        }
      }
    }
    @bridge.missing
  })
  v_validate_millis_point.val = @bridge.value((
    v_point : @bridge.V,
    v_name : @bridge.V,
    v_grid : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [v_point]),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(@bridge.get(v_point, "length"), @bridge.value(2)),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "" + @bridge.text(v_name) + " must be an [xMillis, yMillis] pair",
        ),
      ])
      |> ignore
    }
    return @bridge.list([
      @bridge.invoke(v_require_safe_integer.val, [
        @bridge.get(v_point, @bridge.text(@bridge.value(0))),
        @bridge.value("" + @bridge.text(v_name) + "[0]"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_grid, "width")) *
              @bridge.number(@bridge.get(v_grid, "coordinateScale")),
            ),
          ) -
          @bridge.number(@bridge.value(1)),
        ),
      ]),
      @bridge.invoke(v_require_safe_integer.val, [
        @bridge.get(v_point, @bridge.text(@bridge.value(1))),
        @bridge.value("" + @bridge.text(v_name) + "[1]"),
        @bridge.value(0),
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_grid, "height")) *
              @bridge.number(@bridge.get(v_grid, "coordinateScale")),
            ),
          ) -
          @bridge.number(@bridge.value(1)),
        ),
      ]),
    ])
  })
  v_validate_polyline_records.val = @bridge.value((
    v_records : @bridge.V,
    v_name : @bridge.V,
    v_minimum : @bridge.V,
    v_maximum : @bridge.V,
    v_grid : @bridge.V,
    v_ids : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [v_records]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_records, "length"),
                  v_minimum,
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(@bridge.get(v_records, "length"), v_maximum, ">"),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "" +
          @bridge.text(v_name) +
          " must contain between " +
          @bridge.text(v_minimum) +
          " and " +
          @bridge.text(v_maximum) +
          " records",
        ),
      ])
      |> ignore
    }
    let mut v_point_count : @bridge.V = @bridge.value(0)
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_6676 = true
      while true {
        if first_6676 {
          first_6676 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(v_index, @bridge.get(v_records, "length"), "<"),
            ),
          ) {
          break
        }
        let v_id : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_record_name : @bridge.V = @bridge.value(
          "" + @bridge.text(v_name) + "[" + @bridge.text(v_index) + "]",
        )
        let v_record : @bridge.V = @bridge.invoke(v_require_object.val, [
          @bridge.get(v_records, @bridge.text(v_index)),
          v_record_name,
        ])
        v_id.val = @bridge.invoke(v_require_string.val, [
          @bridge.get(v_record, "id"),
          @bridge.value("" + @bridge.text(v_record_name) + ".id"),
          @bridge.value(64),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^(road|bridge)-[0-9]{4}$"),
            @bridge.value(""),
          ]),
        ])
        if @bridge.truth(@bridge.call(v_ids, "has", [v_id.val])) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "duplicate transport id " + @bridge.text(v_id.val) + "",
            ),
          ])
          |> ignore
        }
        @bridge.call(v_ids, "add", [v_id.val]) |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v__r_o_a_d__c_l_a_s_s_e_s.val, "has", [
                  @bridge.get(v_record, "class"),
                ]),
              ),
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "" + @bridge.text(v_record_name) + ".class is unsupported",
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v__r_o_a_d__d_e_t_a_i_l_s.val, "has", [
                  @bridge.get(v_record, "detail"),
                ]),
              ),
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "" + @bridge.text(v_record_name) + ".detail is unsupported",
            ),
          ])
          |> ignore
        }
        @bridge.invoke(v_require_string.val, [
          @bridge.get(v_record, "name"),
          @bridge.value("" + @bridge.text(v_record_name) + ".name"),
          @bridge.value(128),
          @bridge.null_value,
          @bridge.value(true),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_record, "points"),
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_record, "points"), "length"),
                      @bridge.value(2),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_record, "points"), "length"),
                    @bridge.value(2048),
                    ">",
                  ),
                )
              },
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "" +
              @bridge.text(v_record_name) +
              ".points must contain between 2 and 2048 points",
            ),
          ])
          |> ignore
        }
        ({
          v_point_count = @bridge.add(
            v_point_count,
            @bridge.get(@bridge.get(v_record, "points"), "length"),
          )
          v_point_count
        })
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(v_point_count, @bridge.value(32768), ">"),
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value("transport contains too many polyline points"),
          ])
          |> ignore
        }
        let mut v_minimum_x : @bridge.V = @bridge.get(
          @bridge.global("Number"),
          "MAX_SAFE_INTEGER",
        )
        let mut v_minimum_y : @bridge.V = @bridge.get(
          @bridge.global("Number"),
          "MAX_SAFE_INTEGER",
        )
        let mut v_maximum_x : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(1)),
        )
        let mut v_maximum_y : @bridge.V = @bridge.value(
          -@bridge.number(@bridge.value(1)),
        )
        let mut v_previous : @bridge.V = @bridge.null_value
        {
          let mut v_point_index : @bridge.V = @bridge.value(0)
          let mut first_7803 = true
          while true {
            if first_7803 {
              first_7803 = false
            } else {
              ({
                v_point_index = @bridge.add(v_point_index, @bridge.value(1))
                v_point_index
              })
              |> ignore
            }
            if !@bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    v_point_index,
                    @bridge.get(@bridge.get(v_record, "points"), "length"),
                    "<",
                  ),
                ),
              ) {
              break
            }
            let v_point : @bridge.V = @bridge.invoke(
              v_validate_millis_point.val,
              [
                @bridge.get(
                  @bridge.get(v_record, "points"),
                  @bridge.text(v_point_index),
                ),
                @bridge.value(
                  "" +
                  @bridge.text(v_record_name) +
                  ".points[" +
                  @bridge.text(v_point_index) +
                  "]",
                ),
                v_grid,
              ],
            )
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.and_then(v_previous, () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_point, @bridge.text(@bridge.value(0))),
                        @bridge.get(v_previous, @bridge.text(@bridge.value(0))),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_point, @bridge.text(@bridge.value(1))),
                        @bridge.get(v_previous, @bridge.text(@bridge.value(1))),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.invoke(v_invalid.val, [
                @bridge.value(
                  "" +
                  @bridge.text(v_record_name) +
                  ".points contains a duplicate neighbour",
                ),
              ])
              |> ignore
            }
            ({
              v_previous = v_point
              v_previous
            })
            |> ignore
            ({
              v_minimum_x = @bridge.call(@bridge.global("Math"), "min", [
                v_minimum_x,
                @bridge.get(v_point, @bridge.text(@bridge.value(0))),
              ])
              v_minimum_x
            })
            |> ignore
            ({
              v_minimum_y = @bridge.call(@bridge.global("Math"), "min", [
                v_minimum_y,
                @bridge.get(v_point, @bridge.text(@bridge.value(1))),
              ])
              v_minimum_y
            })
            |> ignore
            ({
              v_maximum_x = @bridge.call(@bridge.global("Math"), "max", [
                v_maximum_x,
                @bridge.get(v_point, @bridge.text(@bridge.value(0))),
              ])
              v_maximum_x
            })
            |> ignore
            ({
              v_maximum_y = @bridge.call(@bridge.global("Math"), "max", [
                v_maximum_y,
                @bridge.get(v_point, @bridge.text(@bridge.value(1))),
              ])
              v_maximum_y
            })
            |> ignore
          }
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.global("Array"), "isArray", [
                    @bridge.get(v_record, "bounds"),
                  ]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(@bridge.get(v_record, "bounds"), "length"),
                    @bridge.value(4),
                  ),
                )
              },
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "" +
              @bridge.text(v_record_name) +
              ".bounds must contain four integers",
            ),
          ])
          |> ignore
        }
        let v_expected_bounds : @bridge.V = @bridge.list([
          v_minimum_x, v_minimum_y, v_maximum_x, v_maximum_y,
        ])
        let mut v_bound_index : @bridge.V = @bridge.value(0)
        let mut first_8611 = true
        while true {
          if first_8611 {
            first_8611 = false
          } else {
            ({
              v_bound_index = @bridge.add(v_bound_index, @bridge.value(1))
              v_bound_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(v_bound_index, @bridge.value(4), "<"),
              ),
            ) {
            break
          }
          let v_bound : @bridge.V = @bridge.invoke(v_require_safe_integer.val, [
            @bridge.get(
              @bridge.get(v_record, "bounds"),
              @bridge.text(v_bound_index),
            ),
            @bridge.value(
              "" +
              @bridge.text(v_record_name) +
              ".bounds[" +
              @bridge.text(v_bound_index) +
              "]",
            ),
            @bridge.value(0),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.value(
                      @bridge.number(v_bound_index) %
                      @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(0),
                  ),
                ),
              ) {
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_grid, "width")) *
                    @bridge.number(@bridge.get(v_grid, "coordinateScale")),
                  ),
                ) -
                @bridge.number(@bridge.value(1)),
              )
            } else {
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(@bridge.get(v_grid, "height")) *
                    @bridge.number(@bridge.get(v_grid, "coordinateScale")),
                  ),
                ) -
                @bridge.number(@bridge.value(1)),
              )
            },
          ])
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  v_bound,
                  @bridge.get(v_expected_bounds, @bridge.text(v_bound_index)),
                ),
              ),
            ) {
            @bridge.invoke(v_invalid.val, [
              @bridge.value(
                "" +
                @bridge.text(v_record_name) +
                ".bounds does not enclose its points exactly",
              ),
            ])
            |> ignore
          }
        }
      }
    }
    @bridge.missing
  })
  v_validate_metro.val = @bridge.value((v_metro : @bridge.V, v_grid : @bridge.V) => {
    @bridge.invoke(v_require_object.val, [v_metro, @bridge.value("metro")])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_metro, "lineId"),
            @bridge.value("beijing-metro-line-17"),
          ),
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value("metro.lineId must identify Beijing Subway Line 17"),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Array"), "isArray", [
                  @bridge.get(v_metro, "path"),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(@bridge.get(v_metro, "path"), "length"),
                  @bridge.value(2),
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_metro, "path"), "length"),
                @bridge.value(512),
                ">",
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value("metro.path must contain between 2 and 512 points"),
      ])
      |> ignore
    }
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_9437 = true
      while true {
        if first_9437 {
          first_9437 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_index,
                @bridge.get(@bridge.get(v_metro, "path"), "length"),
                "<",
              ),
            ),
          ) {
          break
        }
        @bridge.invoke(v_validate_millis_point.val, [
          @bridge.get(@bridge.get(v_metro, "path"), @bridge.text(v_index)),
          @bridge.value("metro.path[" + @bridge.text(v_index) + "]"),
          v_grid,
        ])
        |> ignore
      }
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Array"), "isArray", [
                @bridge.get(v_metro, "stations"),
              ]),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_metro, "stations"), "length"),
                @bridge.value(2),
              ),
            )
          },
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "metro.stations must contain the two Energy Valley stations",
        ),
      ])
      |> ignore
    }
    let v_station_names : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    let v_exit_node_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_9791 = true
      while true {
        if first_9791 {
          first_9791 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(
              @bridge.compare(
                v_index,
                @bridge.get(@bridge.get(v_metro, "stations"), "length"),
                "<",
              ),
            ),
          ) {
          break
        }
        let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_station : @bridge.V = @bridge.invoke(v_require_object.val, [
          @bridge.get(@bridge.get(v_metro, "stations"), @bridge.text(v_index)),
          @bridge.value("metro.stations[" + @bridge.text(v_index) + "]"),
        ])
        v_name.val = @bridge.invoke(v_require_string.val, [
          @bridge.get(v_station, "name"),
          @bridge.value("metro.stations[" + @bridge.text(v_index) + "].name"),
          @bridge.value(128),
        ])
        if @bridge.truth(@bridge.call(v_station_names, "has", [v_name.val])) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "duplicate metro station name " + @bridge.text(v_name.val) + "",
            ),
          ])
          |> ignore
        }
        @bridge.call(v_station_names, "add", [v_name.val]) |> ignore
        @bridge.invoke(v_validate_millis_point.val, [
          @bridge.list([
            @bridge.get(v_station, "xMillis"),
            @bridge.get(v_station, "yMillis"),
          ]),
          @bridge.value("metro.stations[" + @bridge.text(v_index) + "]"),
          v_grid,
        ])
        |> ignore
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(@bridge.global("Array"), "isArray", [
                      @bridge.get(v_station, "exits"),
                    ]),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(@bridge.get(v_station, "exits"), "length"),
                      @bridge.value(1),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(@bridge.get(v_station, "exits"), "length"),
                    @bridge.value(8),
                    ">",
                  ),
                )
              },
            ),
          ) {
          @bridge.invoke(v_invalid.val, [
            @bridge.value(
              "metro.stations[" +
              @bridge.text(v_index) +
              "].exits must contain between 1 and 8 records",
            ),
          ])
          |> ignore
        }
        let v_labels : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
        let mut v_exit_index : @bridge.V = @bridge.value(0)
        let mut first_10485 = true
        while true {
          if first_10485 {
            first_10485 = false
          } else {
            ({
              v_exit_index = @bridge.add(v_exit_index, @bridge.value(1))
              v_exit_index
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(
                @bridge.compare(
                  v_exit_index,
                  @bridge.get(@bridge.get(v_station, "exits"), "length"),
                  "<",
                ),
              ),
            ) {
            break
          }
          let v_label : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_source_node_id : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_exit : @bridge.V = @bridge.invoke(v_require_object.val, [
            @bridge.get(
              @bridge.get(v_station, "exits"),
              @bridge.text(v_exit_index),
            ),
            @bridge.value(
              "metro.stations[" +
              @bridge.text(v_index) +
              "].exits[" +
              @bridge.text(v_exit_index) +
              "]",
            ),
          ])
          v_label.val = @bridge.invoke(v_require_string.val, [
            @bridge.get(v_exit, "label"),
            @bridge.value(
              "metro.stations[" +
              @bridge.text(v_index) +
              "].exits[" +
              @bridge.text(v_exit_index) +
              "].label",
            ),
            @bridge.value(32),
          ])
          if @bridge.truth(@bridge.call(v_labels, "has", [v_label.val])) {
            @bridge.invoke(v_invalid.val, [
              @bridge.value(
                "duplicate metro exit label " +
                @bridge.text(v_name.val) +
                "/" +
                @bridge.text(v_label.val) +
                "",
              ),
            ])
            |> ignore
          }
          @bridge.call(v_labels, "add", [v_label.val]) |> ignore
          v_source_node_id.val = @bridge.invoke(v_require_safe_integer.val, [
            @bridge.get(v_exit, "sourceNodeId"),
            @bridge.value(
              "metro.stations[" +
              @bridge.text(v_index) +
              "].exits[" +
              @bridge.text(v_exit_index) +
              "].sourceNodeId",
            ),
            @bridge.value(1),
            @bridge.get(@bridge.global("Number"), "MAX_SAFE_INTEGER"),
          ])
          if @bridge.truth(
              @bridge.call(v_exit_node_ids, "has", [v_source_node_id.val]),
            ) {
            @bridge.invoke(v_invalid.val, [
              @bridge.value(
                "duplicate metro entrance source node " +
                @bridge.text(v_source_node_id.val) +
                "",
              ),
            ])
            |> ignore
          }
          @bridge.call(v_exit_node_ids, "add", [v_source_node_id.val]) |> ignore
          @bridge.invoke(v_require_string.val, [
            @bridge.get(v_exit, "destination"),
            @bridge.value(
              "metro.stations[" +
              @bridge.text(v_index) +
              "].exits[" +
              @bridge.text(v_exit_index) +
              "].destination",
            ),
            @bridge.value(256),
          ])
          |> ignore
          let v_exit_point : @bridge.V = @bridge.invoke(
            v_validate_millis_point.val,
            [
              @bridge.list([
                @bridge.get(v_exit, "xMillis"),
                @bridge.get(v_exit, "yMillis"),
              ]),
              @bridge.value(
                "metro.stations[" +
                @bridge.text(v_index) +
                "].exits[" +
                @bridge.text(v_exit_index) +
                "]",
              ),
              v_grid,
            ],
          )
          let v_distance : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "hypot",
            [
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_exit_point, @bridge.text(@bridge.value(0))),
                ) -
                @bridge.number(@bridge.get(v_station, "xMillis")),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.get(v_exit_point, @bridge.text(@bridge.value(1))),
                ) -
                @bridge.number(@bridge.get(v_station, "yMillis")),
              ),
            ],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(v_distance, @bridge.value(100), "<"),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_distance, @bridge.value(8000), ">"),
                  )
                },
              ),
            ) {
            @bridge.invoke(v_invalid.val, [
              @bridge.value(
                "metro entrance " +
                @bridge.text(v_name.val) +
                "/" +
                @bridge.text(v_label.val) +
                " is implausibly placed",
              ),
            ])
            |> ignore
          }
        }
      }
    }
    for
      item_11870 in @bridge.entries(
        @bridge.list([
          @bridge.value("未来科学城北站"),
          @bridge.value("未来科学城站"),
        ]),
      ) {
      let v_expected : @bridge.V = item_11870
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_station_names, "has", [v_expected])),
          ),
        ) {
        @bridge.invoke(v_invalid.val, [
          @bridge.value(
            "missing metro station " + @bridge.text(v_expected) + "",
          ),
        ])
        |> ignore
      }
    }
    @bridge.missing
  })
  v_stable_json.val = @bridge.value((v_value : @bridge.V) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_value, @bridge.null_value)),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.value(@bridge.kind(v_value)),
                  @bridge.value("boolean"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.value(@bridge.kind(v_value)),
                @bridge.value("string"),
              ),
            )
          },
        ),
      ) {
      return @bridge.call(@bridge.global("JSON"), "stringify", [v_value])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(v_value)),
            @bridge.value("number"),
          ),
        ),
      ) {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [v_value]),
            ),
          ),
        ) {
        @bridge.invoke(v_invalid.val, [
          @bridge.value("digest payload contains a non-finite number"),
        ])
        |> ignore
      }
      return @bridge.call(@bridge.global("JSON"), "stringify", [v_value])
    }
    if @bridge.truth(
        @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
      ) {
      return @bridge.value(
        "[" +
        @bridge.text(
          @bridge.call(
            @bridge.call(v_value, "map", [v_stable_json.val]),
            "join",
            [@bridge.value(",")],
          ),
        ) +
        "]",
      )
    }
    if @bridge.truth(
        @bridge.and_then(v_value, () => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(v_value)),
              @bridge.value("object"),
            ),
          )
        }),
      ) {
      return @bridge.value(
        "{" +
        @bridge.text(
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.call(@bridge.global("Object"), "keys", [v_value]),
                "sort",
                [],
              ),
              "map",
              [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.call(@bridge.global("JSON"), "stringify", [v_key]),
                    ) +
                    ":" +
                    @bridge.text(
                      @bridge.invoke(v_stable_json.val, [
                        @bridge.get(v_value, @bridge.text(v_key)),
                      ]),
                    ) +
                    "",
                  )
                }),
              ],
            ),
            "join",
            [@bridge.value(",")],
          ),
        ) +
        "}",
      )
    }
    @bridge.invoke(v_invalid.val, [
      @bridge.value("digest payload contains an unsupported value"),
    ])
    |> ignore
    @bridge.missing
  })
  v_digest_payload.val = @bridge.value((v_transport : @bridge.V) => {
    return @bridge.call(@bridge.global("Object"), "fromEntries", [
      @bridge.call(v__d_i_g_e_s_t__k_e_y_s.val, "map", [
        @bridge.value((v_key : @bridge.V) => {
          @bridge.list([v_key, @bridge.get(v_transport, @bridge.text(v_key))])
        }),
      ]),
    ])
  })
  v_validate_energy_valley_transport_structure.val = @bridge.value((
    v_transport : @bridge.V,
  ) => {
    @bridge.invoke(v_require_object.val, [v_transport, @bridge.value("root")])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_transport, "schema"),
            v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_c_h_e_m_a.val,
          ),
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value(
          "schema must be " +
          @bridge.text(
            v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_c_h_e_m_a.val,
          ) +
          "",
        ),
      ])
      |> ignore
    }
    @bridge.invoke(v_validate_grid.val, [@bridge.get(v_transport, "grid")])
    |> ignore
    @bridge.invoke(v_require_object.val, [
      @bridge.get(v_transport, "provenance"),
      @bridge.value("provenance"),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^sha256:[0-9a-f]{64}$"),
                @bridge.value(""),
              ]),
              "test",
              [
                @bridge.alternative(@bridge.get(v_transport, "payloadSha256"), () => {
                  @bridge.value("")
                }),
              ],
            ),
          ),
        ),
      ) {
      @bridge.invoke(v_invalid.val, [
        @bridge.value("payloadSha256 must be a lowercase SHA-256 digest"),
      ])
      |> ignore
    }
    for
      item_13244 in @bridge.entries(
        v__f_o_r_b_i_d_d_e_n__m_a_p__f_i_e_l_d_s.val,
      ) {
      let v_field : @bridge.V = item_13244
      if @bridge.truth(
          @bridge.call(@bridge.global("Object"), "hasOwn", [
            v_transport, v_field,
          ]),
        ) {
        @bridge.invoke(v_invalid.val, [
          @bridge.value(
            "" +
            @bridge.text(v_field) +
            " is forbidden in the transport-only envelope",
          ),
        ])
        |> ignore
      }
    }
    let v_ids : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    @bridge.invoke(v_validate_polyline_records.val, [
      @bridge.get(v_transport, "displayRoads"),
      @bridge.value("displayRoads"),
      @bridge.value(1),
      @bridge.value(1024),
      @bridge.get(v_transport, "grid"),
      v_ids,
    ])
    |> ignore
    @bridge.invoke(v_validate_polyline_records.val, [
      @bridge.get(v_transport, "bridges"),
      @bridge.value("bridges"),
      @bridge.value(0),
      @bridge.value(256),
      @bridge.get(v_transport, "grid"),
      v_ids,
    ])
    |> ignore
    @bridge.invoke(v_validate_metro.val, [
      @bridge.get(v_transport, "metro"),
      @bridge.get(v_transport, "grid"),
    ])
    |> ignore
    return v_transport
  })
  v_energy_valley_transport_payload_sha256.val = @bridge.value((
    v_transport : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_crypto_impl : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.get(@bridge.global("globalThis"), "crypto")
      })
      let v_digest : Ref[@bridge.V] = Ref(@bridge.missing)
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_crypto_impl, "subtle"))),
        ) {
        @bridge.checked_invoke(v_invalid.val, [
          @bridge.value("Web Crypto SHA-256 is unavailable"),
        ])
        |> ignore
      }
      let v_text : @bridge.V = @bridge.checked_invoke(v_stable_json.val, [
        @bridge.checked_invoke(v_digest_payload.val, [v_transport]),
      ])
      let v_bytes : @bridge.V = @bridge.checked_call(
        @bridge.checked_construct(@bridge.global("TextEncoder"), []),
        "encode",
        [v_text],
      )
      v_digest.val = @bridge.resolve(
        @bridge.checked_call(@bridge.get(v_crypto_impl, "subtle"), "digest", [
          @bridge.value("SHA-256"),
          v_bytes,
        ]),
      )
      let v_hex : @bridge.V = @bridge.checked_call(
        @bridge.checked_call(@bridge.global("Array"), "from", [
          @bridge.checked_construct(@bridge.global("Uint8Array"), [v_digest.val]),
          @bridge.value((v_byte : @bridge.V) => {
            @bridge.call(
              @bridge.call(v_byte, "toString", [@bridge.value(16)]),
              "padStart",
              [@bridge.value(2), @bridge.value("0")],
            )
          }),
        ]),
        "join",
        [@bridge.value("")],
      )
      return @bridge.value("sha256:" + @bridge.text(v_hex) + "")
    })
  })
  v_validate_energy_valley_transport.val = @bridge.value((
    v_transport : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_crypto_impl : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.get(@bridge.global("globalThis"), "crypto")
      })
      @bridge.checked_invoke(v_validate_energy_valley_transport_structure.val, [
        v_transport,
      ])
      |> ignore
      let v_actual_digest : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(v_energy_valley_transport_payload_sha256.val, [
          v_transport, v_crypto_impl,
        ]),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              v_actual_digest,
              @bridge.get(v_transport, "payloadSha256"),
            ),
          ),
        ) {
        @bridge.checked_invoke(v_invalid.val, [
          @bridge.value("payloadSha256 does not match the canonical payload"),
        ])
        |> ignore
      }
      return v_transport
    })
  })
  v_load_energy_valley_transport.val = @bridge.value((arg_0 : @bridge.V) => {
    @bridge.promise(() => {
      let v_options : @bridge.V = @bridge.defaulted(arg_0, () => {
        @bridge.object([])
      })
      let v_fetch_impl : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_crypto_impl : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_timeout_ms : Ref[@bridge.V] = Ref(@bridge.missing)
      v_fetch_impl.val = @bridge.alternative(
        @bridge.get(v_options, "fetchImpl"),
        () => @bridge.get(@bridge.global("globalThis"), "fetch"),
      )
      v_crypto_impl.val = @bridge.alternative(
        @bridge.get(v_options, "cryptoImpl"),
        () => @bridge.get(@bridge.global("globalThis"), "crypto"),
      )
      v_now.val = @bridge.alternative(@bridge.get(v_options, "now"), () => {
        @bridge.get(@bridge.global("Date"), "now")
      })
      v_timeout_ms.val = @bridge.or_else(@bridge.get(v_options, "timeoutMs"), () => {
        v__f_e_t_c_h__t_i_m_e_o_u_t__m_s.val
      })
      let mut v_accepted : @bridge.V = @bridge.null_value
      let mut v_timeout : @bridge.V = @bridge.null_value
      {
        defer (if @bridge.truth(
            @bridge.value(!@bridge.equal(v_timeout, @bridge.null_value)),
          ) {
          @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timeout])
          |> ignore
        })
        match
          @bridge.attempt_async(() => {
            let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.value(@bridge.kind(v_fetch_impl.val)),
                    @bridge.value("function"),
                  ),
                ),
              ) {
              @bridge.checked_invoke(v_invalid.val, [
                @bridge.value("fetch is unavailable"),
              ])
              |> ignore
            }
            let v_controller : @bridge.V = @bridge.checked_construct(
              @bridge.global("AbortController"),
              [],
            )
            ({
              v_timeout = @bridge.checked_invoke(@bridge.global("setTimeout"), [
                @bridge.value(() => @bridge.call(v_controller, "abort", [])),
                v_timeout_ms.val,
              ])
              v_timeout
            })
            |> ignore
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_fetch_impl.val, [
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(bindings, "ENERGY_VALLEY_TRANSPORT_SNAPSHOT"),
                      "url",
                    ),
                  ) +
                  "?ts=" +
                  @bridge.text(@bridge.checked_invoke(v_now.val, [])) +
                  "",
                ),
                @bridge.object([
                  ("cache", @bridge.value("no-store")),
                  ("signal", @bridge.get(v_controller, "signal")),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.value(
                          @bridge.kind(@bridge.get(v_response, "text")),
                        ),
                        @bridge.value("function"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.checked_invoke(v_invalid.val, [
                @bridge.value("transport fetch failed"),
              ])
              |> ignore
            }
            v_text.val = @bridge.resolve(
              @bridge.checked_call(v_response, "text", []),
            )
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(
                      @bridge.checked_call(
                        @bridge.checked_construct(
                          @bridge.global("TextEncoder"),
                          [],
                        ),
                        "encode",
                        [v_text.val],
                      ),
                      "byteLength",
                    ),
                    v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__m_a_x__b_y_t_e_s.val,
                    ">",
                  ),
                ),
              ) {
              @bridge.checked_invoke(v_invalid.val, [
                @bridge.value("transport exceeds the 512 KiB runtime limit"),
              ])
              |> ignore
            }
            ({
              v_accepted = @bridge.resolve(
                @bridge.checked_invoke(v_validate_energy_valley_transport.val, [
                  @bridge.checked_call(@bridge.global("JSON"), "parse", [
                    v_text.val,
                  ]),
                  v_crypto_impl.val,
                ]),
              )
              v_accepted
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            ({
              v_accepted = @bridge.null_value
              v_accepted
            })
            |> ignore
        }
      }
      @bridge.put(
        @bridge.global("globalThis"),
        @bridge.text(
          @bridge.get(
            @bridge.get(bindings, "ENERGY_VALLEY_TRANSPORT_SNAPSHOT"),
            "jsonGlobal",
          ),
        ),
        v_accepted,
      )
      |> ignore
      return v_accepted
    })
  })
  v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_c_h_e_m_a.val = @bridge.value(
    "moontown.energy-valley.transport.v1",
  )
  v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__m_a_x__b_y_t_e_s.val = @bridge.value(
    @bridge.number(@bridge.value(512)) * @bridge.number(@bridge.value(1024)),
  )
  v__g_r_i_d__w_i_d_t_h.val = @bridge.value(256)
  v__g_r_i_d__h_e_i_g_h_t.val = @bridge.value(144)
  v__c_o_o_r_d_i_n_a_t_e__s_c_a_l_e.val = @bridge.value(1000)
  v__f_e_t_c_h__t_i_m_e_o_u_t__m_s.val = @bridge.value(1600)
  v__r_o_a_d__c_l_a_s_s_e_s.val = @bridge.construct(@bridge.global("Set"), [
    @bridge.list([
      @bridge.value("arterial"),
      @bridge.value("collector"),
      @bridge.value("local"),
    ]),
  ])
  v__r_o_a_d__d_e_t_a_i_l_s.val = @bridge.construct(@bridge.global("Set"), [
    @bridge.list([@bridge.value("mainline"), @bridge.value("ramp")]),
  ])
  v__d_i_g_e_s_t__k_e_y_s.val = @bridge.list([
    @bridge.value("grid"),
    @bridge.value("displayRoads"),
    @bridge.value("bridges"),
    @bridge.value("metro"),
  ])
  v__f_o_r_b_i_d_d_e_n__m_a_p__f_i_e_l_d_s.val = @bridge.list([
    @bridge.value("terrainRows"),
    @bridge.value("roadRows"),
    @bridge.value("structures"),
    @bridge.value("modules"),
    @bridge.value("landmarks"),
  ])
  v__e_x_p_e_c_t_e_d__p_r_e_s_e_n_t_a_t_i_o_n__a_n_c_h_o_r_s.val = @bridge.list([
      @bridge.list([
        @bridge.value("未来科学城北站"),
        @bridge.list([@bridge.value(143529), @bridge.value(40259)]),
        @bridge.list([@bridge.value(125000), @bridge.value(52000)]),
      ]),
      @bridge.list([
        @bridge.value("未来科学城站"),
        @bridge.list([@bridge.value(138320), @bridge.value(80186)]),
        @bridge.list([@bridge.value(126500), @bridge.value(88000)]),
      ]),
    ],
  )
  @bridge.object([
    (
      "ENERGY_VALLEY_TRANSPORT_SCHEMA",
      v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_c_h_e_m_a.val,
    ),
    (
      "ENERGY_VALLEY_TRANSPORT_MAX_BYTES",
      v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__m_a_x__b_y_t_e_s.val,
    ),
    (
      "validateEnergyValleyTransportStructure",
      v_validate_energy_valley_transport_structure.val,
    ),
    (
      "energyValleyTransportPayloadSha256",
      v_energy_valley_transport_payload_sha256.val,
    ),
    ("validateEnergyValleyTransport", v_validate_energy_valley_transport.val),
    ("loadEnergyValleyTransport", v_load_energy_valley_transport.val),
  ])
}
