///|
/// src/site_publisher/web/services.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_choose : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_labels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_errors : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_select : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_error : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_recovery : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sites_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_form : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_new_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_sites : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_updating : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_busy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_ready : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_clear_error : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_error : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_api : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_busy : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_work : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_open_upload : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_preview : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_confirm_publish : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_upsert : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_release : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_listing : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
  v_message.val = @bridge.value((v_text : @bridge.V) => {
    @bridge.put(v_status.val, "textContent", v_text) |> ignore
    @bridge.put(v_status.val, "hidden", @bridge.value(!@bridge.truth(v_text)))
    |> ignore
    @bridge.missing
  })
  v_clear_error.val = @bridge.value(() => {
    @bridge.put(v_error.val, "hidden", @bridge.value(true)) |> ignore
    @bridge.put(v_recovery.val, "hidden", @bridge.value(true)) |> ignore
    @bridge.call(v_recovery.val, "replaceChildren", []) |> ignore
    @bridge.missing
  })
  v_show_error.val = @bridge.value((v_code : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_code, @bridge.value("sign_in"))),
      ) {
      ({
        v_ready.val = @bridge.value(false)
        v_ready.val
      })
      |> ignore
      ({
        v_sites.val = @bridge.list([])
        v_sites.val
      })
      |> ignore
      @bridge.invoke(v_render.val, []) |> ignore
      @bridge.put(v_form.val, "hidden", @bridge.value(true)) |> ignore
      @bridge.invoke(v_message.val, [@bridge.get(v_labels.val, "signIn")])
      |> ignore
      let v_link : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("a")],
      )
      @bridge.put(v_link, "href", @bridge.value("/user/")) |> ignore
      @bridge.put(
        v_link,
        "textContent",
        @bridge.get(v_labels.val, "openSignIn"),
      )
      |> ignore
      @bridge.call(v_recovery.val, "replaceChildren", [v_link]) |> ignore
    } else {
      @bridge.put(
        v_error.val,
        "textContent",
        @bridge.alternative(@bridge.get(v_errors.val, @bridge.text(v_code)), () => {
          @bridge.get(v_errors.val, "unavailable")
        }),
      )
      |> ignore
      @bridge.put(v_error.val, "hidden", @bridge.value(false)) |> ignore
      if @bridge.truth(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_ready.val)), () => {
              @bridge.value(
                @bridge.equal(v_code, @bridge.value("version_changed")),
              )
            }),
            () => {
              @bridge.value(@bridge.equal(v_code, @bridge.value("not_found")))
            },
          ),
        ) {
        @bridge.call(v_recovery.val, "replaceChildren", [
          @bridge.invoke(v_button.val, [
            @bridge.get(v_labels.val, "retry"),
            @bridge.value(() => {
              @bridge.invoke(v_refresh.val, [
                @bridge.get(v_labels.val, "refreshed"),
              ])
            }),
          ]),
        ])
        |> ignore
      }
    }
    @bridge.put(
      v_recovery.val,
      "hidden",
      @bridge.value(
        !@bridge.truth(@bridge.call(v_recovery.val, "hasChildNodes", [])),
      ),
    )
    |> ignore
    @bridge.missing
  })
  v_api.val = @bridge.value((v_path : @bridge.V, v_options : @bridge.V) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.add(@bridge.value("./api/sites"), v_path),
          {
            let object_4325 = @bridge.object([])
            @bridge.put(object_4325, "cache", @bridge.value("no-store"))
            |> ignore
            @bridge.call(@bridge.global("Object"), "assign", [
              object_4325, v_options,
            ])
            |> ignore
            object_4325
          },
        ]),
      )
      let v_data : @bridge.V = @bridge.resolve(
        @bridge.checked_call(v_response, "json", []),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.get(v_data, "error"),
          ]),
        )
      }
      return v_data
    })
  })
  v_set_busy.val = @bridge.value((v_value : @bridge.V) => {
    ({
      v_busy.val = v_value
      v_busy.val
    })
    |> ignore
    for
      item_4510 in @bridge.entries(
        @bridge.call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("main button, main input"),
        ]),
      ) {
      let v_control : @bridge.V = item_4510
      @bridge.put(v_control, "disabled", v_value) |> ignore
    }
    @bridge.missing
  })
  v_work.val = @bridge.value((v_action : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(v_busy.val) {
        return @bridge.missing
      }
      @bridge.checked_invoke(v_clear_error.val, []) |> ignore
      @bridge.checked_invoke(v_set_busy.val, [@bridge.value(true)]) |> ignore
      {
        defer @bridge.checked_invoke(v_set_busy.val, [@bridge.value(false)])
          |> ignore
        match
          @bridge.attempt_async(() => {
            @bridge.resolve(@bridge.checked_invoke(v_action, [])) |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_failure : @bridge.V = failure
            @bridge.checked_invoke(v_message.val, [@bridge.value("")]) |> ignore
            @bridge.checked_invoke(v_show_error.val, [
              @bridge.get(v_failure, "message"),
            ])
            |> ignore
          }
        }
      }
      @bridge.missing
    })
  })
  v_refresh.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_done : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.value(""))
    return @bridge.invoke(v_work.val, [
      @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.checked_invoke(v_message.val, [
            @bridge.get(v_labels.val, "loading"),
          ])
          |> ignore
          let v_data : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_api.val, [@bridge.value("")]),
          )
          ({
            v_sites.val = @bridge.get(v_data, "sites")
            v_sites.val
          })
          |> ignore
          ({
            v_ready.val = @bridge.value(true)
            v_ready.val
          })
          |> ignore
          @bridge.checked_invoke(v_render.val, []) |> ignore
          @bridge.checked_invoke(v_message.val, [
            if @bridge.truth(@bridge.get(v_sites.val, "length")) {
              v_done
            } else {
              @bridge.get(v_labels.val, "empty")
            },
          ])
          |> ignore
          @bridge.missing
        })
      }),
    ])
  })
  v_button.val = @bridge.value((
    v_text : @bridge.V,
    v_callback : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_primary : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.value(false)
    })
    let v_element : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    @bridge.put(v_element, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_element, "textContent", v_text) |> ignore
    if @bridge.truth(v_primary) {
      @bridge.put(v_element, "className", @bridge.value("primary")) |> ignore
    }
    @bridge.call(v_element, "addEventListener", [
      @bridge.value("click"),
      v_callback,
    ])
    |> ignore
    return v_element
  })
  v_open_upload.val = @bridge.value((v_id : @bridge.V) => {
    ({
      v_updating.val = v_id
      v_updating.val
    })
    |> ignore
    @bridge.call(v_form.val, "reset", []) |> ignore
    let v_named : @bridge.V = @bridge.get(
      @bridge.get(v_form.val, "elements"),
      "siteName",
    )
    @bridge.put(
      v_named,
      "disabled",
      @bridge.invoke(@bridge.global("Boolean"), [v_id]),
    )
    |> ignore
    @bridge.put(v_named, "required", @bridge.value(!@bridge.truth(v_id)))
    |> ignore
    @bridge.put(
      @bridge.invoke(v_select.val, [@bridge.value("name-field")]),
      "hidden",
      @bridge.invoke(@bridge.global("Boolean"), [v_id]),
    )
    |> ignore
    @bridge.put(v_form.val, "hidden", @bridge.value(false)) |> ignore
    @bridge.call(v_form.val, "scrollIntoView", [
      @bridge.object([("block", @bridge.value("nearest"))]),
    ])
    |> ignore
    @bridge.call(
      if @bridge.truth(v_id) {
        @bridge.get(@bridge.get(v_form.val, "elements"), "siteZip")
      } else {
        v_named
      },
      "focus",
      [],
    )
    |> ignore
    @bridge.missing
  })
  v_preview.val = @bridge.value((v_site : @bridge.V, v_revision : @bridge.V) => {
    return @bridge.invoke(v_work.val, [
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_grant : @bridge.V = @bridge.resolve(
            @bridge.checked_invoke(v_api.val, [
              @bridge.add(
                @bridge.add(@bridge.value("/"), @bridge.get(v_site, "id")),
                @bridge.value("/preview"),
              ),
              @bridge.object([
                ("method", @bridge.value("POST")),
                ("body", @bridge.get(v_revision, "id")),
              ]),
            ]),
          )
          let v_handoff : @bridge.V = @bridge.checked_call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("form")],
          )
          @bridge.put(v_handoff, "method", @bridge.value("POST")) |> ignore
          @bridge.put(v_handoff, "action", @bridge.get(v_grant, "action"))
          |> ignore
          @bridge.put(v_handoff, "hidden", @bridge.value(true)) |> ignore
          let v_ticket : @bridge.V = @bridge.checked_call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("input")],
          )
          @bridge.put(v_ticket, "name", @bridge.value("ticket")) |> ignore
          @bridge.put(v_ticket, "value", @bridge.get(v_grant, "ticket"))
          |> ignore
          @bridge.checked_call(v_handoff, "append", [v_ticket]) |> ignore
          @bridge.checked_call(
            @bridge.get(@bridge.global("document"), "body"),
            "append",
            [v_handoff],
          )
          |> ignore
          @bridge.checked_call(v_handoff, "submit", []) |> ignore
          @bridge.missing
        })
      }),
    ])
  })
  v_confirm_publish.val = @bridge.value((
    v_site : @bridge.V,
    v_revision : @bridge.V,
    v_rollback : @bridge.V,
  ) => {
    let v_action : @bridge.V = if @bridge.truth(v_rollback) {
      @bridge.get(v_labels.val, "rollback")
    } else {
      @bridge.get(v_labels.val, "publish")
    }
    @bridge.put(
      @bridge.invoke(v_select.val, [@bridge.value("confirm-title")]),
      "textContent",
      v_action,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_select.val, [@bridge.value("confirm-button")]),
      "textContent",
      v_action,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v_select.val, [@bridge.value("confirm-message")]),
      "textContent",
      if @bridge.truth(v_rollback) {
        @bridge.invoke(v_choose.val, [
          @bridge.value("公网链接将切回这个版本。"),
          @bridge.value("The public URL will serve this earlier version."),
        ])
      } else {
        @bridge.invoke(v_choose.val, [
          @bridge.value(
            "发布后，知道网址的人都能打开这个版本。",
          ),
          @bridge.value("Anyone with the public URL can open this version."),
        ])
      },
    )
    |> ignore
    @bridge.put(v_dialog.val, "returnValue", @bridge.value("")) |> ignore
    @bridge.call(v_dialog.val, "addEventListener", [
      @bridge.value("close"),
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_dialog.val, "returnValue"),
                @bridge.value("confirm"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        ({
          @bridge.invoke(v_work.val, [
            @bridge.value(() => {
              @bridge.promise(() => {
                let v_saved : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_api.val, [
                    @bridge.add(
                      @bridge.add(@bridge.value("/"), @bridge.get(v_site, "id")),
                      @bridge.value("/publish"),
                    ),
                    @bridge.object([
                      ("method", @bridge.value("POST")),
                      (
                        "headers",
                        @bridge.object([
                          ("Content-Type", @bridge.value("application/json")),
                        ]),
                      ),
                      (
                        "body",
                        @bridge.checked_call(
                          @bridge.global("JSON"),
                          "stringify",
                          [
                            @bridge.object([
                              ("revision", @bridge.get(v_revision, "id")),
                              ("expected", @bridge.get(v_site, "published")),
                            ]),
                          ],
                        ),
                      ),
                    ]),
                  ]),
                )
                @bridge.checked_invoke(v_upsert.val, [v_saved]) |> ignore
                @bridge.checked_invoke(v_message.val, [
                  if @bridge.truth(v_rollback) {
                    @bridge.get(v_labels.val, "restored")
                  } else {
                    @bridge.get(v_labels.val, "live")
                  },
                ])
                |> ignore
                @bridge.checked_method_if(
                  @bridge.checked_call(
                    @bridge.global("document"),
                    "getElementById",
                    [
                      @bridge.add(
                        @bridge.value("site-"),
                        @bridge.get(v_saved, "id"),
                      ),
                    ],
                  ),
                  "focus",
                  [],
                )
                |> ignore
                @bridge.missing
              })
            }),
          ])
          |> ignore
          @bridge.missing
        })
        |> ignore
        @bridge.missing
      }),
      @bridge.object([("once", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.call(v_dialog.val, "showModal", []) |> ignore
    @bridge.missing
  })
  v_upsert.val = @bridge.value((v_site : @bridge.V) => {
    let v_index : @bridge.V = @bridge.call(v_sites.val, "findIndex", [
      @bridge.value((v_record : @bridge.V) => {
        @bridge.value(
          @bridge.equal(@bridge.get(v_record, "id"), @bridge.get(v_site, "id")),
        )
      }),
    ])
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_index, @bridge.value(0), "<")),
      ) {
      @bridge.call(v_sites.val, "unshift", [v_site]) |> ignore
    } else {
      @bridge.put(v_sites.val, @bridge.text(v_index), v_site) |> ignore
    }
    @bridge.invoke(v_render.val, []) |> ignore
    @bridge.missing
  })
  v_release.val = @bridge.value((
    v_site : @bridge.V,
    v_revision : @bridge.V,
    v_number : @bridge.V,
    v_latest : @bridge.V,
  ) => {
    let v_item : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("li")],
    )
    @bridge.put(v_item, "className", @bridge.value("release")) |> ignore
    let v_metadata : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_metadata, "className", @bridge.value("release-label"))
    |> ignore
    @bridge.put(
      v_metadata,
      "textContent",
      @bridge.add(@bridge.value("v"), v_number),
    )
    |> ignore
    let v_is_live : @bridge.V = @bridge.value(
      @bridge.equal(
        @bridge.get(v_site, "published"),
        @bridge.get(v_revision, "id"),
      ),
    )
    if @bridge.truth(v_is_live) {
      let v_badge : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("small")],
      )
      @bridge.put(v_badge, "className", @bridge.value("current")) |> ignore
      @bridge.put(
        v_badge,
        "textContent",
        @bridge.get(v_labels.val, "published"),
      )
      |> ignore
      @bridge.call(v_metadata, "append", [v_badge]) |> ignore
    }
    let v_actions : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_actions, "className", @bridge.value("actions")) |> ignore
    @bridge.call(v_actions, "append", [
      @bridge.invoke(v_button.val, [
        @bridge.get(v_labels.val, "preview"),
        @bridge.value(() => @bridge.invoke(v_preview.val, [v_site, v_revision])),
      ]),
    ])
    |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_is_live))) {
      let v_rollback : @bridge.V = @bridge.value(
        @bridge.compare(
          @bridge.call(@bridge.get(v_site, "revisions"), "findIndex", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(v_site, "published"),
                ),
              )
            }),
          ]),
          v_number,
          ">=",
        ),
      )
      @bridge.call(v_actions, "append", [
        @bridge.invoke(v_button.val, [
          if @bridge.truth(v_rollback) {
            @bridge.get(v_labels.val, "rollback")
          } else {
            @bridge.get(v_labels.val, "publish")
          },
          @bridge.value(() => {
            @bridge.invoke(v_confirm_publish.val, [
              v_site, v_revision, v_rollback,
            ])
          }),
          v_latest,
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_item, "append", [v_metadata, v_actions]) |> ignore
    return v_item
  })
  v_listing.val = @bridge.value((v_site : @bridge.V) => {
    let v_article : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("article")],
    )
    @bridge.put(v_article, "className", @bridge.value("site")) |> ignore
    let v_head : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    @bridge.put(v_head, "className", @bridge.value("site-head")) |> ignore
    let v_identity : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("div")],
    )
    let v_name : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("h2")],
    )
    @bridge.put(
      v_name,
      "id",
      @bridge.add(@bridge.value("site-"), @bridge.get(v_site, "id")),
    )
    |> ignore
    @bridge.put(
      v_name,
      "tabIndex",
      @bridge.value(-@bridge.number(@bridge.value(1))),
    )
    |> ignore
    @bridge.put(v_name, "textContent", @bridge.get(v_site, "name")) |> ignore
    @bridge.call(v_identity, "append", [v_name]) |> ignore
    if @bridge.truth(@bridge.get(v_site, "url")) {
      let v_live : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("div")],
      )
      @bridge.put(v_live, "className", @bridge.value("site-public")) |> ignore
      let v_version : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("span")],
      )
      @bridge.put(v_version, "className", @bridge.value("current")) |> ignore
      @bridge.put(
        v_version,
        "textContent",
        @bridge.add(
          @bridge.add(
            @bridge.get(v_labels.val, "published"),
            @bridge.value(" v"),
          ),
          @bridge.add(
            @bridge.call(@bridge.get(v_site, "revisions"), "findIndex", [
              @bridge.value((v_item : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "id"),
                    @bridge.get(v_site, "published"),
                  ),
                )
              }),
            ]),
            @bridge.value(1),
          ),
        ),
      )
      |> ignore
      let v_link : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("a")],
      )
      @bridge.put(v_link, "className", @bridge.value("site-link")) |> ignore
      @bridge.put(v_link, "href", @bridge.get(v_site, "url")) |> ignore
      @bridge.put(v_link, "target", @bridge.value("_blank")) |> ignore
      @bridge.put(v_link, "rel", @bridge.value("noopener noreferrer")) |> ignore
      @bridge.put(v_link, "textContent", @bridge.get(v_labels.val, "openSite"))
      |> ignore
      let v_copy : @bridge.V = @bridge.invoke(v_button.val, [
        @bridge.get(v_labels.val, "copyLink"),
        @bridge.value(() => {
          ({
            @bridge.invoke(v_work.val, [
              @bridge.value(() => {
                @bridge.promise(() => {
                  @bridge.resolve(
                    @bridge.checked_call(
                      @bridge.get(@bridge.global("navigator"), "clipboard"),
                      "writeText",
                      [@bridge.get(v_site, "url")],
                    ),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_message.val, [
                    @bridge.get(v_labels.val, "copied"),
                  ])
                  |> ignore
                  @bridge.missing
                })
              }),
            ])
            |> ignore
            @bridge.missing
          })
          |> ignore
          @bridge.missing
        }),
      ])
      @bridge.put(v_copy, "className", @bridge.value("copy-link")) |> ignore
      @bridge.put(v_copy, "title", @bridge.get(v_labels.val, "copyLink"))
      |> ignore
      @bridge.call(v_copy, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.get(v_labels.val, "copyLink"),
      ])
      |> ignore
      @bridge.put(
        v_copy,
        "innerHTML",
        @bridge.value(
          "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2\"/></svg>",
        ),
      )
      |> ignore
      @bridge.call(v_live, "append", [v_version, v_link, v_copy]) |> ignore
      @bridge.call(v_identity, "append", [v_live]) |> ignore
    }
    @bridge.call(v_head, "append", [
      v_identity,
      @bridge.invoke(v_button.val, [
        @bridge.get(v_labels.val, "update"),
        @bridge.value(() => {
          @bridge.invoke(v_open_upload.val, [@bridge.get(v_site, "id")])
        }),
      ]),
    ])
    |> ignore
    let v_latest : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("ol")],
    )
    @bridge.put(v_latest, "className", @bridge.value("releases")) |> ignore
    let v_count : @bridge.V = @bridge.get(
      @bridge.get(v_site, "revisions"),
      "length",
    )
    @bridge.call(v_latest, "append", [
      @bridge.invoke(v_release.val, [
        v_site,
        @bridge.get(
          @bridge.get(v_site, "revisions"),
          @bridge.text(
            @bridge.value(
              @bridge.number(v_count) - @bridge.number(@bridge.value(1)),
            ),
          ),
        ),
        v_count,
        @bridge.value(true),
      ]),
    ])
    |> ignore
    @bridge.call(v_article, "append", [v_head, v_latest]) |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_count, @bridge.value(1), ">")),
      ) {
      let v_details : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("details")],
      )
      let v_label : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("summary")],
      )
      @bridge.put(v_label, "textContent", @bridge.get(v_labels.val, "versions"))
      |> ignore
      let v_history : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("ol")],
      )
      @bridge.put(v_history, "className", @bridge.value("releases")) |> ignore
      {
        let mut v_index : @bridge.V = @bridge.value(
          @bridge.number(v_count) - @bridge.number(@bridge.value(2)),
        )
        let mut first_10436 = true
        while true {
          if first_10436 {
            first_10436 = false
          } else {
            ({
              let prior = v_index
              ({
                v_index = @bridge.value(
                  @bridge.number(v_index) - @bridge.number(@bridge.value(1)),
                )
                v_index
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_index, @bridge.value(0), ">=")),
            ) {
            break
          }
          @bridge.call(v_history, "append", [
            @bridge.invoke(v_release.val, [
              v_site,
              @bridge.get(
                @bridge.get(v_site, "revisions"),
                @bridge.text(v_index),
              ),
              @bridge.add(v_index, @bridge.value(1)),
              @bridge.value(false),
            ]),
          ])
          |> ignore
        }
      }
      @bridge.call(v_details, "append", [v_label, v_history]) |> ignore
      @bridge.call(v_article, "append", [v_details]) |> ignore
    }
    return v_article
  })
  v_render.val = @bridge.value(() => {
    @bridge.put(
      v_new_button.val,
      "hidden",
      @bridge.value(!@bridge.truth(v_ready.val)),
    )
    |> ignore
    @bridge.put(
      v_sites_panel.val,
      "hidden",
      @bridge.value(!@bridge.truth(@bridge.get(v_sites.val, "length"))),
    )
    |> ignore
    @bridge.call(
      v_sites_panel.val,
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(v_sites.val, "map", [v_listing.val]),
        ]),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  let mut v_locale : @bridge.V = @bridge.value("zh-CN")
  match
    @bridge.attempt(() => {
      ({
        v_locale = @bridge.alternative(
          @bridge.call(@bridge.global("localStorage"), "getItem", [
            @bridge.value("lunanexa.locale"),
          ]),
          () => v_locale,
        )
        v_locale
      })
      |> ignore
      None
    }) {
    Ok(Some(result)) => return result
    Ok(None) => ()
    Err(_) => ()
  }
  let v_english : @bridge.V = @bridge.call(v_locale, "startsWith", [
    @bridge.value("en"),
  ])
  v_choose.val = @bridge.value((v_zh : @bridge.V, v_en : @bridge.V) => {
    if @bridge.truth(v_english) {
      v_en
    } else {
      v_zh
    }
  })
  v_labels.val = @bridge.object([
    (
      "portal",
      @bridge.invoke(v_choose.val, [
        @bridge.value("算力门户"),
        @bridge.value("Compute portal"),
      ]),
    ),
    (
      "title",
      @bridge.invoke(v_choose.val, [
        @bridge.value("我的服务"),
        @bridge.value("My services"),
      ]),
    ),
    (
      "new",
      @bridge.invoke(v_choose.val, [
        @bridge.value("新建网站"),
        @bridge.value("New website"),
      ]),
    ),
    (
      "name",
      @bridge.invoke(v_choose.val, [
        @bridge.value("网站名称"),
        @bridge.value("Website name"),
      ]),
    ),
    (
      "zip",
      @bridge.invoke(v_choose.val, [
        @bridge.value("网站 ZIP"),
        @bridge.value("Website ZIP"),
      ]),
    ),
    (
      "zipHelp",
      @bridge.invoke(v_choose.val, [
        @bridge.value("上限 12 MB，ZIP 根目录需包含 index.html。"),
        @bridge.value("Up to 12 MB. Include an index.html at the root."),
      ]),
    ),
    (
      "cancel",
      @bridge.invoke(v_choose.val, [
        @bridge.value("取消"),
        @bridge.value("Cancel"),
      ]),
    ),
    (
      "upload",
      @bridge.invoke(v_choose.val, [
        @bridge.value("上传"),
        @bridge.value("Upload"),
      ]),
    ),
    (
      "update",
      @bridge.invoke(v_choose.val, [
        @bridge.value("上传新版"),
        @bridge.value("Upload new version"),
      ]),
    ),
    (
      "preview",
      @bridge.invoke(v_choose.val, [
        @bridge.value("预览"),
        @bridge.value("Preview"),
      ]),
    ),
    (
      "published",
      @bridge.invoke(v_choose.val, [
        @bridge.value("线上版本"),
        @bridge.value("Live"),
      ]),
    ),
    (
      "openSite",
      @bridge.invoke(v_choose.val, [
        @bridge.value("打开公网网站"),
        @bridge.value("Open public site"),
      ]),
    ),
    (
      "copyLink",
      @bridge.invoke(v_choose.val, [
        @bridge.value("复制公网链接"),
        @bridge.value("Copy public link"),
      ]),
    ),
    (
      "copied",
      @bridge.invoke(v_choose.val, [
        @bridge.value("已复制公网链接。"),
        @bridge.value("Public link copied."),
      ]),
    ),
    (
      "publish",
      @bridge.invoke(v_choose.val, [
        @bridge.value("发布"),
        @bridge.value("Publish"),
      ]),
    ),
    (
      "rollback",
      @bridge.invoke(v_choose.val, [
        @bridge.value("回滚"),
        @bridge.value("Roll back"),
      ]),
    ),
    (
      "versions",
      @bridge.invoke(v_choose.val, [
        @bridge.value("历史版本"),
        @bridge.value("Version history"),
      ]),
    ),
    (
      "loading",
      @bridge.invoke(v_choose.val, [
        @bridge.value("正在加载…"),
        @bridge.value("Loading…"),
      ]),
    ),
    (
      "uploading",
      @bridge.invoke(v_choose.val, [
        @bridge.value("正在上传并检查 ZIP…"),
        @bridge.value("Uploading and checking ZIP…"),
      ]),
    ),
    (
      "empty",
      @bridge.invoke(v_choose.val, [
        @bridge.value("还没有网站。"),
        @bridge.value("No websites yet."),
      ]),
    ),
    (
      "signIn",
      @bridge.invoke(v_choose.val, [
        @bridge.value("登录后管理你的网站。"),
        @bridge.value("Sign in to manage your websites."),
      ]),
    ),
    (
      "openSignIn",
      @bridge.invoke(v_choose.val, [
        @bridge.value("登录"),
        @bridge.value("Sign in"),
      ]),
    ),
    (
      "retry",
      @bridge.invoke(v_choose.val, [
        @bridge.value("重试"),
        @bridge.value("Retry"),
      ]),
    ),
    (
      "refreshed",
      @bridge.invoke(v_choose.val, [
        @bridge.value("已更新网站列表。"),
        @bridge.value("Website list updated."),
      ]),
    ),
    (
      "saved",
      @bridge.invoke(v_choose.val, [
        @bridge.value("版本已上传，可以预览。"),
        @bridge.value("Version uploaded and ready to preview."),
      ]),
    ),
    (
      "live",
      @bridge.invoke(v_choose.val, [
        @bridge.value("网站已发布。"),
        @bridge.value("Website published."),
      ]),
    ),
    (
      "restored",
      @bridge.invoke(v_choose.val, [
        @bridge.value("已回滚。"),
        @bridge.value("Version restored."),
      ]),
    ),
    (
      "sites",
      @bridge.invoke(v_choose.val, [
        @bridge.value("网站"),
        @bridge.value("Websites"),
      ]),
    ),
  ])
  v_errors.val = @bridge.object([
    (
      "invalid_zip",
      @bridge.invoke(v_choose.val, [
        @bridge.value("无法读取这个 ZIP。请重新压缩网站文件。"),
        @bridge.value("This ZIP could not be read. Recreate the archive."),
      ]),
    ),
    (
      "invalid_zip_path",
      @bridge.invoke(v_choose.val, [
        @bridge.value("ZIP 内有重复或不支持的文件路径。"),
        @bridge.value("The ZIP has duplicate or unsupported file paths."),
      ]),
    ),
    (
      "missing_index",
      @bridge.invoke(v_choose.val, [
        @bridge.value(
          "ZIP 根目录缺少 index.html。请压缩网站文件本身。",
        ),
        @bridge.value("Add index.html at the ZIP root and try again."),
      ]),
    ),
    (
      "invalid_body_size",
      @bridge.invoke(v_choose.val, [
        @bridge.value("请选择不超过 12 MB 的 ZIP。"),
        @bridge.value("Choose a ZIP up to 12 MB."),
      ]),
    ),
    (
      "invalid_name",
      @bridge.invoke(v_choose.val, [
        @bridge.value("请输入 1–64 字的网站名称。"),
        @bridge.value("Enter a website name of 1–64 characters."),
      ]),
    ),
    (
      "version_changed",
      @bridge.invoke(v_choose.val, [
        @bridge.value("线上版本已变更。请刷新后再发布。"),
        @bridge.value("The live version changed. Refresh before publishing."),
      ]),
    ),
    (
      "site_name_exists",
      @bridge.invoke(v_choose.val, [
        @bridge.value("已有同名网站。请在该网站上传新版。"),
        @bridge.value(
          "A website already uses this name. Upload a new version there.",
        ),
      ]),
    ),
    (
      "not_found",
      @bridge.invoke(v_choose.val, [
        @bridge.value("找不到这个版本。请刷新网站列表。"),
        @bridge.value("This version is unavailable. Refresh the website list."),
      ]),
    ),
    (
      "site_limit",
      @bridge.invoke(v_choose.val, [
        @bridge.value("网站数已达上限（8 个）。"),
        @bridge.value("You have reached the 8-website limit."),
      ]),
    ),
    (
      "version_limit",
      @bridge.invoke(v_choose.val, [
        @bridge.value("此网站已达到 10 个版本的上限。"),
        @bridge.value("This website has reached its 10-version limit."),
      ]),
    ),
    (
      "storage_limit",
      @bridge.invoke(v_choose.val, [
        @bridge.value("公共网站存储已满。"),
        @bridge.value("Website storage is full."),
      ]),
    ),
    (
      "busy",
      @bridge.invoke(v_choose.val, [
        @bridge.value("发布服务正忙，请稍后重试。"),
        @bridge.value("The publisher is busy. Try again shortly."),
      ]),
    ),
    (
      "unavailable",
      @bridge.invoke(v_choose.val, [
        @bridge.value("发布服务暂时不可用，请重试。"),
        @bridge.value("The publisher is temporarily unavailable. Try again."),
      ]),
    ),
  ])
  v_select.val = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "getElementById", [v_id])
  })
  v_status.val = @bridge.invoke(v_select.val, [@bridge.value("status")])
  v_error.val = @bridge.invoke(v_select.val, [@bridge.value("error")])
  v_recovery.val = @bridge.invoke(v_select.val, [@bridge.value("recovery")])
  v_sites_panel.val = @bridge.invoke(v_select.val, [@bridge.value("sites")])
  v_form.val = @bridge.invoke(v_select.val, [@bridge.value("upload")])
  v_new_button.val = @bridge.invoke(v_select.val, [@bridge.value("new")])
  v_dialog.val = @bridge.invoke(v_select.val, [@bridge.value("confirmation")])
  v_sites.val = @bridge.list([])
  v_updating.val = @bridge.value("")
  v_busy.val = @bridge.value(false)
  v_ready.val = @bridge.value(false)
  @bridge.put(
    @bridge.get(@bridge.global("document"), "documentElement"),
    "lang",
    if @bridge.truth(v_english) {
      @bridge.value("en")
    } else {
      @bridge.value("zh-CN")
    },
  )
  |> ignore
  @bridge.put(
    @bridge.global("document"),
    "title",
    @bridge.get(v_labels.val, "title"),
  )
  |> ignore
  @bridge.call(v_sites_panel.val, "setAttribute", [
    @bridge.value("aria-label"),
    @bridge.get(v_labels.val, "sites"),
  ])
  |> ignore
  for
    item_3301 in @bridge.entries(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-label]"),
      ]),
    ) {
    let v_element : @bridge.V = item_3301
    @bridge.put(
      v_element,
      "textContent",
      @bridge.get(
        v_labels.val,
        @bridge.text(@bridge.get(@bridge.get(v_element, "dataset"), "label")),
      ),
    )
    |> ignore
  }
  @bridge.call(v_new_button.val, "addEventListener", [
    @bridge.value("click"),
    @bridge.value(() => @bridge.invoke(v_open_upload.val, [@bridge.value("")])),
  ])
  |> ignore
  @bridge.call(
    @bridge.invoke(v_select.val, [@bridge.value("cancel")]),
    "addEventListener",
    [
      @bridge.value("click"),
      @bridge.value(() => {
        @bridge.put(v_form.val, "hidden", @bridge.value(true)) |> ignore
        @bridge.call(v_new_button.val, "focus", []) |> ignore
        @bridge.missing
      }),
    ],
  )
  |> ignore
  @bridge.call(v_form.val, "addEventListener", [
    @bridge.value("submit"),
    @bridge.value((v_event : @bridge.V) => {
      @bridge.call(v_event, "preventDefault", []) |> ignore
      let v_file : @bridge.V = @bridge.get(
        @bridge.get(
          @bridge.get(@bridge.get(v_form.val, "elements"), "siteZip"),
          "files",
        ),
        @bridge.text(@bridge.value(0)),
      )
      let v_headers : @bridge.V = @bridge.object([
        ("Content-Type", @bridge.value("application/zip")),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_updating.val))) {
        @bridge.put(
          v_headers,
          @bridge.text(@bridge.value("X-Site-Name")),
          @bridge.invoke(@bridge.global("encodeURIComponent"), [
            @bridge.call(
              @bridge.get(
                @bridge.get(@bridge.get(v_form.val, "elements"), "siteName"),
                "value",
              ),
              "trim",
              [],
            ),
          ]),
        )
        |> ignore
      }
      let v_target : @bridge.V = if @bridge.truth(v_updating.val) {
        @bridge.add(
          @bridge.add(@bridge.value("/"), v_updating.val),
          @bridge.value("/upload"),
        )
      } else {
        @bridge.value("")
      }
      ({
        @bridge.invoke(v_work.val, [
          @bridge.value(() => {
            @bridge.promise(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(!@bridge.truth(@bridge.get(v_file, "size"))),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_file, "size"),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.value(12)) *
                                @bridge.number(@bridge.value(1024)),
                              ),
                            ) *
                            @bridge.number(@bridge.value(1024)),
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                ) {
                return @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("invalid_body_size"),
                  ]),
                )
              }
              @bridge.checked_invoke(v_message.val, [
                @bridge.get(v_labels.val, "uploading"),
              ])
              |> ignore
              let v_site : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_api.val, [
                  v_target,
                  @bridge.object([
                    ("method", @bridge.value("POST")),
                    ("headers", v_headers),
                    ("body", v_file),
                  ]),
                ]),
              )
              @bridge.put(v_form.val, "hidden", @bridge.value(true)) |> ignore
              @bridge.checked_invoke(v_upsert.val, [v_site]) |> ignore
              @bridge.checked_invoke(v_message.val, [
                @bridge.get(v_labels.val, "saved"),
              ])
              |> ignore
              @bridge.checked_method_if(
                @bridge.checked_call(
                  @bridge.global("document"),
                  "getElementById",
                  [
                    @bridge.add(
                      @bridge.value("site-"),
                      @bridge.get(v_site, "id"),
                    ),
                  ],
                ),
                "focus",
                [],
              )
              |> ignore
              @bridge.missing
            })
          }),
        ])
        |> ignore
        @bridge.missing
      })
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.call(@bridge.global("window"), "addEventListener", [
    @bridge.value("pageshow"),
    @bridge.value((v_event : @bridge.V) => {
      if @bridge.truth(@bridge.get(v_event, "persisted")) {
        ({
          @bridge.invoke(v_refresh.val, []) |> ignore
          @bridge.missing
        })
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  ({
    @bridge.invoke(v_refresh.val, []) |> ignore
    @bridge.missing
  })
  |> ignore
  @bridge.object([])
}
