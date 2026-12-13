///|
/// scripts/miniapp-building-profile.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_fields : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_editable : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_response : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_failure : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_object : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_profile_edit_action : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_valid_profile : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_building_profile : Ref[@bridge.V] = Ref(@bridge.missing)
  v_profile_edit_action.val = @bridge.value((
    v_building : @bridge.V,
    v_user_id : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.invoke(v_editable.val, [v_building, v_user_id]),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    return @bridge.object([
      ("buildingId", @bridge.get(v_building, "id")),
      ("expectedVersion", @bridge.get(v_building, "version")),
      (
        "fields",
        @bridge.list(
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_fields.val]),
          ]),
        ),
      ),
      ("previewPath", @bridge.value("/miniapp/buildings/profile/preview")),
      ("applyPath", @bridge.value("/miniapp/buildings/profile/apply")),
    ])
  })
  v_valid_profile.val = @bridge.value((v_profile : @bridge.V) => {
    return @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.invoke(v_valid_text.val, [
                @bridge.get(v_profile, "title"),
                @bridge.value(160),
              ]),
              () => {
                @bridge.invoke(v_valid_text.val, [
                  @bridge.get(v_profile, "summary"),
                  @bridge.value(4096),
                  @bridge.value(false),
                ])
              },
            ),
            () => {
              @bridge.call(@bridge.global("Array"), "isArray", [
                @bridge.get(v_profile, "tags"),
              ])
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(@bridge.get(v_profile, "tags"), "length"),
                @bridge.value(32),
                "<=",
              ),
            )
          },
        ),
        () => {
          @bridge.call(@bridge.get(v_profile, "tags"), "every", [
            @bridge.value((v_tag : @bridge.V) => {
              @bridge.invoke(v_valid_text.val, [v_tag, @bridge.value(64)])
            }),
          ])
        },
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.construct(@bridge.global("Set"), [
                @bridge.get(v_profile, "tags"),
              ]),
              "size",
            ),
            @bridge.get(@bridge.get(v_profile, "tags"), "length"),
          ),
        )
      },
    )
  })
  v_building_profile.val = @bridge.value((
    v_state : @bridge.V,
    v_user_id : @bridge.V,
    v_body : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_apply : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let v_building : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_allowed : @bridge.V = @bridge.construct(@bridge.global("Set"), [
      @bridge.list(
        @bridge.spread([
          @bridge.list([@bridge.value("buildingId")]),
          @bridge.list([@bridge.value("expectedVersion")]),
          @bridge.list([@bridge.value("changes")]),
          @bridge.list([@bridge.value("userId")]),
          @bridge.list([@bridge.value("sessionId")]),
          @bridge.call(@bridge.global("Array"), "from", [
            if @bridge.truth(v_apply) {
              @bridge.list([@bridge.value("previewDigest")])
            } else {
              @bridge.list([])
            },
          ]),
        ]),
      ),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(
                        !@bridge.truth(@bridge.invoke(v_object.val, [v_body])),
                      ),
                      () => {
                        @bridge.call(
                          @bridge.call(@bridge.global("Object"), "keys", [
                            v_body,
                          ]),
                          "some",
                          [
                            @bridge.value((v_key : @bridge.V) => {
                              @bridge.value(
                                !@bridge.truth(
                                  @bridge.call(v_allowed, "has", [v_key]),
                                ),
                              )
                            }),
                          ],
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.invoke(v_valid_text.val, [
                            @bridge.get(v_body, "buildingId"),
                            @bridge.value(4096),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(
                          @bridge.global("Number"),
                          "isSafeInteger",
                          [@bridge.get(v_body, "expectedVersion")],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_body, "expectedVersion"),
                      @bridge.value(1),
                      "<",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_object.val, [
                      @bridge.get(v_body, "changes"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.call(@bridge.global("Object"), "keys", [
                      @bridge.get(v_body, "changes"),
                    ]),
                    "length",
                  ),
                  @bridge.value(0),
                ),
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.call(@bridge.global("Object"), "keys", [
                @bridge.get(v_body, "changes"),
              ]),
              "some",
              [
                @bridge.value((v_key : @bridge.V) => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.call(v_fields.val, "includes", [v_key]),
                    ),
                  )
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("building-id-version-and-profile-changes-required"),
      ])
    }
    let v_matches : @bridge.V = @bridge.call(
      @bridge.get(v_state, "buildings"),
      "filter",
      [
        @bridge.value((v_building : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_building, "id"),
              @bridge.get(v_body, "buildingId"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_matches, "length"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.invoke(v_editable.val, [
                  @bridge.get(v_matches, @bridge.text(@bridge.value(0))),
                  v_user_id,
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(404),
        @bridge.value("building-not-editable"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_matches, "length"), @bridge.value(1)),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(409),
        @bridge.value("ambiguous-building-identity"),
      ])
    }
    v_building.val = @bridge.get(v_matches, @bridge.text(@bridge.value(0)))
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isSafeInteger", [
                  @bridge.get(v_building.val, "version"),
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.get(v_building.val, "version"),
                  @bridge.value(1),
                  "<",
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_building.val, "version"),
                @bridge.get(@bridge.global("Number"), "MAX_SAFE_INTEGER"),
                ">=",
              ),
            )
          },
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(409),
        @bridge.value("invalid-building-version"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.get(v_body, "expectedVersion"),
            @bridge.get(v_building.val, "version"),
          ),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(409),
        @bridge.value("building-version-changed"),
      ])
    }
    let v_before : @bridge.V = @bridge.call(
      @bridge.global("Object"),
      "fromEntries",
      [
        @bridge.call(v_fields.val, "map", [
          @bridge.value((v_field : @bridge.V) => {
            @bridge.list([
              v_field,
              @bridge.invoke(@bridge.global("structuredClone"), [
                @bridge.get(v_building.val, @bridge.text(v_field)),
              ]),
            ])
          }),
        ]),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.invoke(v_valid_profile.val, [v_before])),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(409),
        @bridge.value("current-profile-invalid"),
      ])
    }
    let v_after : @bridge.V = {
      let object_2802 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [object_2802, v_before])
      |> ignore
      @bridge.call(@bridge.global("Object"), "assign", [
        object_2802,
        @bridge.invoke(@bridge.global("structuredClone"), [
          @bridge.get(v_body, "changes"),
        ]),
      ])
      |> ignore
      object_2802
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(@bridge.invoke(v_valid_profile.val, [v_after])),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("invalid-profile-values"),
      ])
    }
    let v_changed_fields : @bridge.V = @bridge.call(v_fields.val, "filter", [
      @bridge.value((v_field : @bridge.V) => {
        @bridge.value(
          !@bridge.equal(
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.get(v_before, @bridge.text(v_field)),
            ]),
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.get(v_after, @bridge.text(v_field)),
            ]),
          ),
        )
      }),
    ])
    let v_source : @bridge.V = @bridge.object([
      ("userId", v_user_id),
      ("buildingId", @bridge.get(v_building.val, "id")),
      ("expectedVersion", @bridge.get(v_building.val, "version")),
      ("ownerId", @bridge.get(v_building.val, "ownerId")),
      ("visibility", @bridge.get(v_building.val, "visibility")),
      ("primaryBookId", @bridge.get(v_building.val, "primaryBookId")),
      ("kind", @bridge.get(v_building.val, "kind")),
      ("capabilities", @bridge.get(v_building.val, "capabilities")),
      ("updatedAtMs", @bridge.get(v_building.val, "updatedAtMs")),
      ("before", v_before),
      ("after", v_after),
    ])
    let v_serialized : @bridge.V = @bridge.call(
      @bridge.global("JSON"),
      "stringify",
      [v_source],
    )
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.call(@bridge.global("Buffer"), "byteLength", [v_serialized]),
            @bridge.value(
              @bridge.number(@bridge.value(1024)) *
              @bridge.number(@bridge.value(1024)),
            ),
            ">",
          ),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(413),
        @bridge.value("profile-source-limit"),
      ])
    }
    let v_preview_digest : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.invoke(@bridge.get(bindings, "createHash"), [
          @bridge.value("sha256"),
        ]),
        "update",
        [v_serialized],
      ),
      "digest",
      [@bridge.value("hex")],
    )
    let v_preview : @bridge.V = @bridge.object([
      ("buildingId", @bridge.get(v_building.val, "id")),
      ("expectedVersion", @bridge.get(v_building.val, "version")),
      ("before", v_before),
      ("after", v_after),
      ("changedFields", v_changed_fields),
      ("previewDigest", v_preview_digest),
    ])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_apply))) {
      return @bridge.invoke(v_response.val, [
        @bridge.value(200),
        {
          let object_3726 = @bridge.object([])
          @bridge.put(object_3726, "ok", @bridge.value(true)) |> ignore
          @bridge.put(
            object_3726,
            "kind",
            @bridge.value("building-profile-preview"),
          )
          |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_3726, v_preview,
          ])
          |> ignore
          object_3726
        },
      ])
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(
              @bridge.value(@bridge.kind(@bridge.get(v_body, "previewDigest"))),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[a-f0-9]{64}$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [@bridge.get(v_body, "previewDigest")],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(400),
        @bridge.value("preview-digest-required"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(@bridge.get(v_body, "previewDigest"), v_preview_digest),
        ),
      ) {
      return @bridge.invoke(v_failure.val, [
        @bridge.value(409),
        @bridge.value("profile-preview-changed"),
      ])
    }
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_changed_fields, "length"))),
      ) {
      return @bridge.invoke(v_response.val, [
        @bridge.value(200),
        {
          let object_4085 = @bridge.object([])
          @bridge.put(object_4085, "ok", @bridge.value(true)) |> ignore
          @bridge.put(
            object_4085,
            "kind",
            @bridge.value("building-profile-applied"),
          )
          |> ignore
          @bridge.put(object_4085, "changed", @bridge.value(false)) |> ignore
          @bridge.call(@bridge.global("Object"), "assign", [
            object_4085, v_preview,
          ])
          |> ignore
          @bridge.put(
            object_4085,
            "building",
            @bridge.invoke(@bridge.global("structuredClone"), [v_building.val]),
          )
          |> ignore
          @bridge.put(object_4085, "auditEventId", @bridge.null_value) |> ignore
          object_4085
        },
      ])
    }
    let v_timestamp : @bridge.V = @bridge.call(@bridge.global("Date"), "now", [])
    let v_event : @bridge.V = @bridge.object([
      (
        "id",
        @bridge.value(
          "audit-profile-" +
          @bridge.text(@bridge.invoke(@bridge.get(bindings, "randomUUID"), [])) +
          "",
        ),
      ),
      ("actorUserId", v_user_id),
      ("objectKind", @bridge.value("building")),
      ("objectId", @bridge.get(v_building.val, "id")),
      ("action", @bridge.value("building.profile.updated")),
      (
        "summary",
        @bridge.value(
          "Building profile updated: " +
          @bridge.text(
            @bridge.call(v_changed_fields, "join", [@bridge.value(", ")]),
          ) +
          ".",
        ),
      ),
      ("createdAtMs", v_timestamp),
    ])
    @bridge.call(@bridge.global("Object"), "assign", [
      v_building.val,
      v_after,
      @bridge.object([
        (
          "version",
          @bridge.add(@bridge.get(v_building.val, "version"), @bridge.value(1)),
        ),
        ("updatedAtMs", v_timestamp),
      ]),
    ])
    |> ignore
    @bridge.call(@bridge.get(v_state, "auditEvents"), "push", [v_event])
    |> ignore
    return @bridge.invoke(v_response.val, [
      @bridge.value(200),
      {
        let object_4670 = @bridge.object([])
        @bridge.put(object_4670, "ok", @bridge.value(true)) |> ignore
        @bridge.put(
          object_4670,
          "kind",
          @bridge.value("building-profile-applied"),
        )
        |> ignore
        @bridge.put(object_4670, "changed", @bridge.value(true)) |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          object_4670, v_preview,
        ])
        |> ignore
        @bridge.put(
          object_4670,
          "building",
          @bridge.invoke(@bridge.global("structuredClone"), [v_building.val]),
        )
        |> ignore
        @bridge.put(object_4670, "auditEventId", @bridge.get(v_event, "id"))
        |> ignore
        object_4670
      },
    ])
  })
  v_fields.val = @bridge.list([
    @bridge.value("title"),
    @bridge.value("summary"),
    @bridge.value("tags"),
  ])
  v_editable.val = @bridge.value((v_building : @bridge.V, v_user_id : @bridge.V) => {
    @bridge.alternative(
      @bridge.value(
        @bridge.equal(@bridge.get(v_building, "ownerId"), v_user_id),
      ),
      () => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_building, "ownerId"),
            @bridge.value("org-a"),
          ),
        )
      },
    )
  })
  v_response.val = @bridge.value((v_status : @bridge.V, v_body : @bridge.V) => {
    @bridge.object([
      ("status", v_status),
      (
        "headers",
        @bridge.object([("cache-control", @bridge.value("no-store"))]),
      ),
      ("body", v_body),
    ])
  })
  v_failure.val = @bridge.value((v_status : @bridge.V, v_reason : @bridge.V) => {
    @bridge.invoke(v_response.val, [
      v_status,
      @bridge.object([
        ("ok", @bridge.value(false)),
        ("kind", @bridge.value("building-profile")),
        ("reason", v_reason),
      ]),
    ])
  })
  v_object.val = @bridge.value((v_value : @bridge.V) => {
    @bridge.and_then(
      @bridge.and_then(
        @bridge.value(!@bridge.equal(v_value, @bridge.null_value)),
        () => {
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(v_value)),
              @bridge.value("object"),
            ),
          )
        },
      ),
      () => {
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [v_value]),
          ),
        )
      },
    )
  })
  v_valid_text.val = @bridge.value((
    v_value : @bridge.V,
    v_max : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_nonempty : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(true)
    })
    @bridge.and_then(
      @bridge.and_then(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(v_value)),
              @bridge.value("string"),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(@bridge.get(v_value, "length"), v_max, "<="),
            )
          },
        ),
        () => {
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_value, "includes", [@bridge.value("\u{0000}")]),
            ),
          )
        },
      ),
      () => {
        @bridge.alternative(@bridge.value(!@bridge.truth(v_nonempty)), () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(@bridge.call(v_value, "trim", []), "length"),
              @bridge.value(0),
              ">",
            ),
          )
        })
      },
    )
  })
  @bridge.object([
    ("profileEditAction", v_profile_edit_action.val),
    ("buildingProfile", v_building_profile.val),
  ])
}
