///|
/// src/ui/rabbita-town/coffee-drafts.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_draft_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draft_store : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_nickname_key : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_scoped_draft_store : Ref[@bridge.V] = Ref(@bridge.missing)
  // keep an optional upload Blob in IndexedDB without filling localStorage.
  v_draft_key.val = @bridge.value((v_scope : @bridge.V, v_creator : @bridge.V) => {
    return @bridge.value(
      "future-community.draft.v1:" +
      @bridge.text(v_scope) +
      ":" +
      @bridge.text(
        @bridge.alternative(v_creator, () => @bridge.value("visitor")),
      ) +
      "",
    )
  })
  v_draft_store.val = @bridge.value((v_scope : @bridge.V, arg_1 : @bridge.V) => {
    let v_report : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(() => @bridge.missing)
    })
    let v_database : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_db : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
    v_db.val = @bridge.value(() => {
      if @bridge.truth(@bridge.value(!@bridge.truth(v_database.val))) {
        ({
          v_database.val = @bridge.construct(@bridge.global("Promise"), [
            @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(@bridge.global("globalThis"), "indexedDB"),
                    ),
                  ),
                ) {
                return @bridge.invoke(v_reject, [
                  @bridge.construct(@bridge.global("Error"), [
                    @bridge.value("本机图片暂存不可用"),
                  ]),
                ])
              }
              let v_request : @bridge.V = @bridge.call(
                @bridge.global("indexedDB"),
                "open",
                [@bridge.value("future-community-creative"), @bridge.value(1)],
              )
              let v_timeout : @bridge.V = @bridge.invoke(
                @bridge.global("setTimeout"),
                [
                  @bridge.value(() => {
                    @bridge.invoke(v_reject, [
                      @bridge.construct(@bridge.global("Error"), [
                        @bridge.value("本机存储暂时不可用"),
                      ]),
                    ])
                  }),
                  @bridge.value(2000),
                ],
              )
              @bridge.put(
                v_request,
                "onupgradeneeded",
                @bridge.value(() => {
                  @bridge.call(
                    @bridge.get(v_request, "result"),
                    "createObjectStore",
                    [@bridge.value("drafts")],
                  )
                }),
              )
              |> ignore
              @bridge.put(
                v_request,
                "onsuccess",
                @bridge.value(() => {
                  @bridge.invoke(@bridge.global("clearTimeout"), [v_timeout])
                  |> ignore
                  @bridge.invoke(v_resolve, [@bridge.get(v_request, "result")])
                  |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                v_request,
                "onerror",
                @bridge.value(() => {
                  @bridge.invoke(@bridge.global("clearTimeout"), [v_timeout])
                  |> ignore
                  @bridge.invoke(v_reject, [@bridge.get(v_request, "error")])
                  |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.put(
                v_request,
                "onblocked",
                @bridge.value(() => {
                  @bridge.invoke(@bridge.global("clearTimeout"), [v_timeout])
                  |> ignore
                  @bridge.invoke(v_reject, [
                    @bridge.construct(@bridge.global("Error"), [
                      @bridge.value("本机存储被其他页面占用"),
                    ]),
                  ])
                  |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.missing
            }),
          ])
          v_database.val
        })
        |> ignore
      }
      return v_database.val
    })
    v_image.val = @bridge.value((
      v_creator : @bridge.V,
      v_value : @bridge.V,
      v_write : @bridge.V,
      arg_3 : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_kind : @bridge.V = @bridge.defaulted(arg_3, () => {
          @bridge.value("file")
        })
        let v_database : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(v_db.val, []),
        )
        return @bridge.checked_construct(@bridge.global("Promise"), [
          @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
            let v_transaction : Ref[@bridge.V] = Ref(@bridge.missing)
            v_transaction.val = @bridge.call(v_database, "transaction", [
              @bridge.value("drafts"),
              if @bridge.truth(v_write) {
                @bridge.value("readwrite")
              } else {
                @bridge.value("readonly")
              },
            ])
            let v_store : @bridge.V = @bridge.call(
              v_transaction.val,
              "objectStore",
              [@bridge.value("drafts")],
            )
            let v_key : @bridge.V = if @bridge.truth(
                @bridge.value(@bridge.equal(v_kind, @bridge.value("nickname"))),
              ) {
              @bridge.invoke(v_nickname_key.val, [v_creator])
            } else {
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.invoke(v_draft_key.val, [v_scope, v_creator]),
                ) +
                ":" +
                @bridge.text(v_kind) +
                "",
              )
            }
            let v_request : @bridge.V = if @bridge.truth(v_write) {
              @bridge.call(v_store, "put", [v_value, v_key])
            } else {
              @bridge.call(v_store, "get", [v_key])
            }
            @bridge.put(
              v_transaction.val,
              "oncomplete",
              @bridge.value(() => {
                @bridge.invoke(v_resolve, [
                  if @bridge.truth(v_write) {
                    v_value
                  } else {
                    @bridge.get(v_request, "result")
                  },
                ])
              }),
            )
            |> ignore
            @bridge.put(
              v_transaction.val,
              "onerror",
              @bridge.put(
                v_transaction.val,
                "onabort",
                @bridge.value(() => {
                  @bridge.invoke(v_reject, [
                    @bridge.alternative(
                      @bridge.get(v_transaction.val, "error"),
                      () => {
                        @bridge.construct(@bridge.global("Error"), [
                          @bridge.value("草稿未能保存"),
                        ])
                      },
                    ),
                  ])
                }),
              ),
            )
            |> ignore
            @bridge.missing
          }),
        ])
      })
    })
    v_database.val = @bridge.missing
    return @bridge.object([
      (
        "readNickname",
        @bridge.value((v_creator : @bridge.V) => {
          @bridge.promise(() => {
            if @bridge.truth(@bridge.value(!@bridge.truth(v_creator))) {
              return @bridge.value("")
            }
            let mut v_backup : @bridge.V = @bridge.missing
            match
              @bridge.attempt(() => {
                ({
                  v_backup = @bridge.call(@bridge.global("JSON"), "parse", [
                    @bridge.alternative(
                      @bridge.call(@bridge.global("localStorage"), "getItem", [
                        @bridge.invoke(v_nickname_key.val, [v_creator]),
                      ]),
                      () => @bridge.value("null"),
                    ),
                  ])
                  v_backup
                })
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => ()
            }
            match
              @bridge.attempt_async(() => {
                let v_durable : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_image.val, [
                    v_creator,
                    @bridge.missing,
                    @bridge.value(false),
                    @bridge.value("nickname"),
                  ]),
                )
                return Some(
                  @bridge.alternative(
                    @bridge.get(
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.compare(
                              @bridge.alternative(
                                @bridge.get(v_backup, "updated"),
                                () => @bridge.value(0),
                              ),
                              @bridge.alternative(
                                @bridge.get(v_durable, "updated"),
                                () => @bridge.value(0),
                              ),
                              ">",
                            ),
                          ),
                        ) {
                        v_backup
                      } else {
                        @bridge.alternative(v_durable, () => v_backup)
                      },
                      "name",
                    ),
                    () => @bridge.value(""),
                  ),
                )
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) =>
                return @bridge.alternative(@bridge.get(v_backup, "name"), () => {
                  @bridge.value("")
                })
            }
            @bridge.missing
          })
        }),
      ),
      (
        "writeNickname",
        @bridge.value((v_creator : @bridge.V, v_name : @bridge.V) => {
          if @bridge.truth(@bridge.value(!@bridge.truth(v_creator))) {
            return @bridge.missing
          }
          let v_record : @bridge.V = @bridge.object([
            (
              "name",
              @bridge.call(@bridge.call(v_name, "trim", []), "slice", [
                @bridge.value(0),
                @bridge.value(40),
              ]),
            ),
            ("updated", @bridge.call(@bridge.global("Date"), "now", [])),
          ])
          @bridge.call(
            @bridge.invoke(v_image.val, [
              v_creator,
              v_record,
              @bridge.value(true),
              @bridge.value("nickname"),
            ]),
            "catch",
            [@bridge.value(() => @bridge.missing)],
          )
          |> ignore
          match
            @bridge.attempt(() => {
              @bridge.call(@bridge.global("localStorage"), "setItem", [
                @bridge.invoke(v_nickname_key.val, [v_creator]),
                @bridge.call(@bridge.global("JSON"), "stringify", [v_record]),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
          @bridge.missing
        }),
      ),
      (
        "read",
        @bridge.value((v_creator : @bridge.V) => {
          @bridge.promise(() => {
            let mut v_backup : @bridge.V = @bridge.missing
            match
              @bridge.attempt(() => {
                ({
                  v_backup = @bridge.call(@bridge.global("JSON"), "parse", [
                    @bridge.alternative(
                      @bridge.call(@bridge.global("localStorage"), "getItem", [
                        @bridge.invoke(v_draft_key.val, [v_scope, v_creator]),
                      ]),
                      () => @bridge.value("null"),
                    ),
                  ])
                  v_backup
                })
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => ()
            }
            match
              @bridge.attempt_async(() => {
                let v_durable : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_image.val, [
                    v_creator,
                    @bridge.missing,
                    @bridge.value(false),
                    @bridge.value("text"),
                  ]),
                )
                return Some(
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.alternative(
                            @bridge.get(v_backup, "updated"),
                            () => @bridge.value(0),
                          ),
                          @bridge.alternative(
                            @bridge.get(v_durable, "updated"),
                            () => @bridge.value(0),
                          ),
                          ">",
                        ),
                      ),
                    ) {
                    v_backup
                  } else {
                    @bridge.alternative(v_durable, () => v_backup)
                  },
                )
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) =>
                return @bridge.alternative(v_backup, () => @bridge.null_value)
            }
            @bridge.missing
          })
        }),
      ),
      (
        "write",
        @bridge.value((v_creator : @bridge.V, v_value : @bridge.V) => {
          let v_record : @bridge.V = {
            let object_2818 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_2818, v_value,
            ])
            |> ignore
            @bridge.put(
              object_2818,
              "updated",
              @bridge.call(@bridge.global("Date"), "now", []),
            )
            |> ignore
            object_2818
          }
          @bridge.call(
            @bridge.invoke(v_image.val, [
              v_creator,
              v_record,
              @bridge.value(true),
              @bridge.value("text"),
            ]),
            "catch",
            [
              @bridge.value(() => {
                @bridge.invoke(v_report, [
                  @bridge.value(
                    "本机草稿暂存失败，请先保存喜欢的图片。",
                  ),
                ])
              }),
            ],
          )
          |> ignore
          match
            @bridge.attempt(() => {
              @bridge.call(@bridge.global("localStorage"), "setItem", [
                @bridge.invoke(v_draft_key.val, [v_scope, v_creator]),
                @bridge.call(@bridge.global("JSON"), "stringify", [v_record]),
              ])
              |> ignore
              return Some(@bridge.value(true))
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => {
              @bridge.invoke(v_report, [
                @bridge.value(
                  "本机存储空间不足，草稿暂未保存。请先保存喜欢的图片。",
                ),
              ])
              |> ignore
              return @bridge.value(false)
            }
          }
          @bridge.missing
        }),
      ),
      (
        "readFile",
        @bridge.value((v_creator : @bridge.V) => {
          @bridge.promise(() => {
            match
              @bridge.attempt_async(() => {
                return Some(
                  @bridge.resolve(
                    @bridge.checked_invoke(v_image.val, [v_creator]),
                  ),
                )
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => return @bridge.null_value
            }
            @bridge.missing
          })
        }),
      ),
      (
        "writeFile",
        @bridge.value((v_creator : @bridge.V, v_value : @bridge.V) => {
          @bridge.promise(() => {
            match
              @bridge.attempt_async(() => {
                @bridge.resolve(
                  @bridge.checked_invoke(v_image.val, [
                    v_creator,
                    v_value,
                    @bridge.value(true),
                  ]),
                )
                |> ignore
                return Some(@bridge.value(true))
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => {
                @bridge.checked_invoke(v_report, [
                  @bridge.value(
                    "图片未能暂存，刷新后需要重新选择；提示词仍会保留。",
                  ),
                ])
                |> ignore
                return @bridge.value(false)
              }
            }
            @bridge.missing
          })
        }),
      ),
    ])
  })
  v_nickname_key.val = @bridge.value((v_creator : @bridge.V) => {
    return @bridge.value(
      "future-community.nickname.v1:" + @bridge.text(v_creator) + "",
    )
  })
  // legacy first-round data only into that same round without deleting sources.
  v_scoped_draft_store.val = @bridge.value((
    v_scope : @bridge.V,
    v_event_id : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_report : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(() => @bridge.missing)
    })
    let v_current : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_migrations : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_legacy : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_migrate : Ref[@bridge.V] = Ref(@bridge.missing)
    v_migrate.val = @bridge.value((v_creator : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(@bridge.call(v_migrations.val, "has", [v_creator])),
          ),
        ) {
        @bridge.call(v_migrations.val, "set", [
          v_creator,
          @bridge.invoke(
            @bridge.value(() => {
              @bridge.promise(() => {
                if @bridge.truth(
                    @bridge.resolve(
                      @bridge.checked_call(v_current.val, "read", [v_creator]),
                    ),
                  ) {
                  return @bridge.missing
                }
                for item_4692 in @bridge.entries(v_legacy.val) {
                  let v_old : @bridge.V = item_4692
                  let v_value : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_old, "read", [v_creator]),
                  )
                  if @bridge.truth(@bridge.value(!@bridge.truth(v_value))) {
                    continue
                  }
                  let v_file : @bridge.V = @bridge.resolve(
                    @bridge.checked_call(v_old, "readFile", [v_creator]),
                  )
                  if @bridge.truth(
                      @bridge.resolve(
                        @bridge.checked_call(v_current.val, "read", [v_creator]),
                      ),
                    ) {
                    return @bridge.missing
                  }
                  @bridge.checked_call(v_current.val, "write", [
                    v_creator, v_value,
                  ])
                  |> ignore
                  if @bridge.truth(v_file) {
                    @bridge.resolve(
                      @bridge.checked_call(v_current.val, "writeFile", [
                        v_creator, v_file,
                      ]),
                    )
                    |> ignore
                  }
                  return @bridge.missing
                }
                @bridge.missing
              })
            }),
            [],
          ),
        ])
        |> ignore
      }
      return @bridge.call(v_migrations.val, "get", [v_creator])
    })
    if @bridge.truth(@bridge.value(!@bridge.truth(v_event_id))) {
      return @bridge.invoke(v_draft_store.val, [v_scope, v_report])
    }
    v_current.val = @bridge.invoke(v_draft_store.val, [
      @bridge.value(
        "" + @bridge.text(v_scope) + "|event=" + @bridge.text(v_event_id) + "",
      ),
      v_report,
    ])
    v_migrations.val = @bridge.construct(@bridge.global("Map"), [])
    let v_page : @bridge.V = @bridge.construct(@bridge.global("URL"), [v_scope])
    let v_legacy_scopes : @bridge.V = @bridge.construct(@bridge.global("Set"), [])
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(v_event_id, @bridge.value("banxing-coffee-20261106")),
        ),
      ) {
      @bridge.call(v_legacy_scopes, "add", [v_scope]) |> ignore
      for
        item_3952 in @bridge.entries(
          @bridge.list([@bridge.value("town"), @bridge.value("moontown")]),
        ) {
        let v_prefix : @bridge.V = item_3952
        @bridge.call(v_legacy_scopes, "add", [
          @bridge.get(
            @bridge.construct(@bridge.global("URL"), [
              @bridge.value("/" + @bridge.text(v_prefix) + "/api/creative/"),
              @bridge.get(v_page, "origin"),
            ]),
            "href",
          ),
        ])
        |> ignore
      }
    } else if @bridge.truth(
        @bridge.call(@bridge.get(v_page, "pathname"), "includes", [
          @bridge.value("/api/activities/"),
        ]),
      ) {
      @bridge.call(v_legacy_scopes, "add", [v_scope]) |> ignore
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(
            @bridge.list([
              @bridge.value("banxing-coffee-20261106"),
              @bridge.value("banxing-coffee-20261116"),
              @bridge.value("banxing-coffee-20261123"),
              @bridge.value("banxing-coffee-20261130"),
            ]),
            "includes",
            [v_event_id],
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^\\/coffee-week0[1234]\\/api\\/creative\\/$"),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.get(v_page, "pathname")],
            )
          },
        ),
      ) {
      for
        item_4343 in @bridge.entries(
          @bridge.list([@bridge.value("town"), @bridge.value("moontown")]),
        ) {
        let v_prefix : @bridge.V = item_4343
        @bridge.call(v_legacy_scopes, "add", [
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.get(
                @bridge.construct(@bridge.global("URL"), [
                  @bridge.value("/" + @bridge.text(v_prefix) + "/api/creative/"),
                  @bridge.get(v_page, "origin"),
                ]),
                "href",
              ),
            ) +
            "|event=" +
            @bridge.text(v_event_id) +
            "",
          ),
        ])
        |> ignore
      }
    }
    v_legacy.val = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [v_legacy_scopes]),
        ]),
      ),
      "map",
      [
        @bridge.value((v_value : @bridge.V) => {
          @bridge.invoke(v_draft_store.val, [v_value])
        }),
      ],
    )
    return {
      let object_5054 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "assign", [
        object_5054,
        v_current.val,
      ])
      |> ignore
      @bridge.put(
        object_5054,
        "read",
        @bridge.value((v_creator : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.resolve(@bridge.checked_invoke(v_migrate.val, [v_creator]))
            |> ignore
            return @bridge.checked_call(v_current.val, "read", [v_creator])
          })
        }),
      )
      |> ignore
      @bridge.put(
        object_5054,
        "readFile",
        @bridge.value((v_creator : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.resolve(@bridge.checked_invoke(v_migrate.val, [v_creator]))
            |> ignore
            return @bridge.checked_call(v_current.val, "readFile", [v_creator])
          })
        }),
      )
      |> ignore
      object_5054
    }
  })
  @bridge.object([
    ("draftKey", v_draft_key.val),
    ("draftStore", v_draft_store.val),
    ("nicknameKey", v_nickname_key.val),
    ("scopedDraftStore", v_scoped_draft_store.val),
  ])
}
