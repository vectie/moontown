///|
/// src/ui/rabbita-town/coffee-entry.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_creation_phase : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_coffee_entry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_observe_public : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_public_data : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_watch_coffee : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_visit_links : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_watch_venue : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_visit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shop_artwork : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_connect_shop : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_current_round : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shop_scope : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_public_endpoint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shop_round : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_resolve_round : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shop_code : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_exhibited_works : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_show_exhibit : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_channel_name : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_previous_activity : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_verified_recap : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_recap_suggestion : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_launch_availability : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_renewal_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_recap_lines : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_archive_choice : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_venue_preview : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_street_window : Ref[@bridge.V] = Ref(@bridge.missing)
  // authorizes each write. Never use the device clock to open participation.
  v_creation_phase.val = @bridge.value((v_event : @bridge.V, v_now : @bridge.V) => {
    return if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_event, "opens_ms"),
            ]),
            "<",
          ),
        ),
      ) {
      @bridge.value("waiting")
    } else if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_event, "deadline_ms"),
            ]),
            "<",
          ),
        ),
      ) {
      @bridge.value("open")
    } else {
      @bridge.value("closed")
    }
  })
  v_coffee_entry.val = @bridge.value((v_snapshot : @bridge.V, arg_1 : @bridge.V) => {
    let v_now : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.invoke(@bridge.global("Number"), [
        @bridge.get(v_snapshot, "server_ms"),
      ])
    })
    let v_event : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_gallery : Ref[@bridge.V] = Ref(@bridge.missing)
    v_event.val = @bridge.get(v_snapshot, "event")
    let v_fallback : @bridge.V = @bridge.object([
      ("phase", @bridge.value("offline")),
      ("label", @bridge.value("看选展")),
      ("status", @bridge.value("活动暂未连接")),
      ("target", @bridge.value("exhibit")),
      ("id", @bridge.value("")),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_event.val, "id"))),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isFinite", [v_now]),
              ),
            )
          },
        ),
      ) {
      return v_fallback
    }
    let v_times : @bridge.V = @bridge.call(
      @bridge.list([
        @bridge.get(v_event.val, "opens_ms"),
        @bridge.get(v_event.val, "deadline_ms"),
        @bridge.get(v_event.val, "voting_opens_ms"),
        @bridge.get(v_event.val, "voting_closes_ms"),
      ]),
      "map",
      [@bridge.global("Number")],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(v_times, "every", [
              @bridge.value((v_t : @bridge.V, v_i : @bridge.V) => {
                @bridge.and_then(
                  @bridge.value(@bridge.compare(v_t, @bridge.value(0), ">")),
                  () => {
                    @bridge.alternative(
                      @bridge.value(@bridge.equal(v_i, @bridge.value(0))),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            v_t,
                            @bridge.get(
                              v_times,
                              @bridge.text(
                                @bridge.value(
                                  @bridge.number(v_i) -
                                  @bridge.number(@bridge.value(1)),
                                ),
                              ),
                            ),
                            ">=",
                          ),
                        )
                      },
                    )
                  },
                )
              }),
            ]),
          ),
        ),
      ) {
      return v_fallback
    }
    v_gallery.val = @bridge.alternative(@bridge.get(v_snapshot, "gallery"), () => {
      @bridge.list([])
    })
    if @bridge.truth(
        @bridge.call(
          @bridge.list([@bridge.value("paused"), @bridge.value("revoked")]),
          "includes",
          [@bridge.get(@bridge.get(v_snapshot, "activity"), "status")],
        ),
      ) {
      return @bridge.object([
        ("phase", @bridge.value("paused")),
        (
          "label",
          if @bridge.truth(@bridge.get(v_gallery.val, "length")) {
            @bridge.value("看作品")
          } else {
            @bridge.value("查看活动")
          },
        ),
        (
          "status",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_snapshot, "activity"), "status"),
                  @bridge.value("revoked"),
                ),
              ),
            ) {
            @bridge.value("本期已停止")
          } else {
            @bridge.value("活动暂停")
          },
        ),
        (
          "target",
          if @bridge.truth(@bridge.get(v_gallery.val, "length")) {
            @bridge.value("gallery")
          } else {
            @bridge.value("topic")
          },
        ),
        ("id", @bridge.get(v_event.val, "id")),
      ])
    }
    let v_available : @bridge.V = @bridge.value(
      @bridge.compare(
        @bridge.get(v_gallery.val, "length"),
        @bridge.value(0),
        ">",
      ),
    )
    let v_action : @bridge.V = @bridge.value((
      v_phase : @bridge.V,
      v_label : @bridge.V,
      v_status : @bridge.V,
      v_target : @bridge.V,
    ) => {
      @bridge.object([
        ("phase", v_phase),
        ("label", v_label),
        ("status", v_status),
        ("target", v_target),
        ("id", @bridge.get(v_event.val, "id")),
      ])
    })
    let v_browse : @bridge.V = @bridge.value((
      v_phase : @bridge.V,
      v_status : @bridge.V,
    ) => {
      @bridge.invoke(v_action, [
        v_phase,
        if @bridge.truth(v_available) {
          @bridge.value("看作品")
        } else {
          @bridge.value("看选展")
        },
        v_status,
        if @bridge.truth(v_available) {
          @bridge.value("gallery")
        } else {
          @bridge.value("exhibit")
        },
      ])
    })
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(v_snapshot, "activity"),
                "generation_allowed",
              ),
              @bridge.value(false),
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                v_now,
                @bridge.get(v_times, @bridge.text(@bridge.value(1))),
                "<",
              ),
            )
          },
        ),
      ) {
      return @bridge.invoke(v_browse, [
        @bridge.value("paused"),
        @bridge.value("征集暂停"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.get(v_times, @bridge.text(@bridge.value(0))),
            "<",
          ),
        ),
      ) {
      return @bridge.invoke(v_action, [
        @bridge.value("waiting"),
        @bridge.value("查看赛题"),
        @bridge.value("即将开始"),
        @bridge.value("topic"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.get(v_times, @bridge.text(@bridge.value(1))),
            "<",
          ),
        ),
      ) {
      if @bridge.truth(
          @bridge.and_then(@bridge.get(v_event.val, "provider_ready"), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_snapshot, "event_remaining"),
                @bridge.value(0),
              ),
            )
          }),
        ) {
        return @bridge.invoke(v_action, [
          @bridge.value("open"),
          @bridge.value("做一张"),
          @bridge.value("正在征集灵感"),
          @bridge.value("create"),
        ])
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.compare(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(v_event.val, "upload_max_bytes"),
              ]),
              @bridge.value(0),
              ">",
            ),
          ),
        ) {
        return @bridge.invoke(v_action, [
          @bridge.value("upload"),
          @bridge.value("上传作品"),
          @bridge.value("开放上传"),
          @bridge.value("upload"),
        ])
      }
      return @bridge.invoke(v_browse, [
        @bridge.value("paused"),
        @bridge.value("生成暂不可用"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.get(v_times, @bridge.text(@bridge.value(2))),
            "<",
          ),
        ),
      ) {
      return @bridge.invoke(v_browse, [
        @bridge.value("review"),
        @bridge.value("投稿结束 · 正在审核"),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.get(v_times, @bridge.text(@bridge.value(3))),
            "<",
          ),
        ),
      ) {
      let v_voting : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_eligible : Ref[@bridge.V] = Ref(@bridge.missing)
      v_voting.val = @bridge.get(v_snapshot, "voting")
      let v_approved : @bridge.V = @bridge.construct(@bridge.global("Set"), [
        @bridge.call(v_gallery.val, "map", [
          @bridge.value((v_work : @bridge.V) => @bridge.get(v_work, "id")),
        ]),
      ])
      v_eligible.val = if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_voting.val, "mode"),
              @bridge.value("builtin"),
            ),
          ),
        ) {
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_voting.val, "phase"),
              @bridge.value("open"),
            ),
          ),
          () => {
            @bridge.method_if(@bridge.get(v_voting.val, "counts"), "some", [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.and_then(@bridge.get(v_row, "eligible"), () => {
                  @bridge.call(v_approved, "has", [
                    @bridge.get(v_row, "entry_id"),
                  ])
                })
              }),
            ])
          },
        )
      } else {
        @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.get(v_snapshot, "voting_url"),
        ])
      }
      return if @bridge.truth(
          @bridge.and_then(
            @bridge.and_then(v_available, () => v_eligible.val),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_snapshot, "voting_preview")),
              )
            },
          ),
        ) {
        @bridge.invoke(v_action, [
          @bridge.value("vote"),
          @bridge.value("去投票"),
          @bridge.value("一起为灵感投票"),
          @bridge.value("gallery"),
        ])
      } else {
        @bridge.invoke(v_browse, [
          @bridge.value("review"),
          @bridge.value("投稿已截止"),
        ])
      }
    }
    return if @bridge.truth(
        @bridge.method_if(@bridge.get(v_snapshot, "awards"), "some", [
          @bridge.value((v_a : @bridge.V) => {
            @bridge.call(v_gallery.val, "some", [
              @bridge.value((v_e : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_e, "id"),
                    @bridge.get(v_a, "entry_id"),
                  ),
                )
              }),
            ])
          }),
        ]),
      ) {
      @bridge.invoke(v_action, [
        @bridge.value("results"),
        @bridge.value("看结果"),
        @bridge.value("本期结果已公布"),
        @bridge.value("awards"),
      ])
    } else {
      @bridge.invoke(v_browse, [
        @bridge.value("closed"),
        @bridge.value("本期已结束"),
      ])
    }
  })
  // No private snapshot or visitor cookie needed. Dispose on leaving the street.
  v_observe_public.val = @bridge.value((
    v_page : @bridge.V,
    v_read : @bridge.V,
    v_paint : @bridge.V,
  ) => {
    let v_timer : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_stopped : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_clear : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_sync : Ref[@bridge.V] = Ref(@bridge.missing)
    v_sync.val = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.checked_invoke(v_clear.val, []) |> ignore
        if @bridge.truth(
            @bridge.alternative(@bridge.get(v_page, "hidden"), () => {
              v_stopped.val
            }),
          ) {
          return @bridge.missing
        }
        let v_controller : @bridge.V = {
          v_request.val = @bridge.checked_construct(
            @bridge.global("AbortController"),
            [],
          )
          v_request.val
        }
        let v_timeout : @bridge.V = @bridge.checked_invoke(
          @bridge.global("setTimeout"),
          [
            @bridge.value(() => @bridge.call(v_controller, "abort", [])),
            @bridge.value(8000),
          ],
        )
        let mut v_data : @bridge.V = @bridge.missing
        {
          defer @bridge.checked_invoke(@bridge.global("clearTimeout"), [
              v_timeout,
            ])
            |> ignore
          match
            @bridge.attempt_async(() => {
              ({
                v_data = @bridge.resolve(
                  @bridge.checked_invoke(v_read, [
                    @bridge.get(v_controller, "signal"),
                  ]),
                )
                v_data
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(!@bridge.equal(v_controller, v_request.val)),
                () => v_stopped.val,
              ),
              () => @bridge.get(v_page, "hidden"),
            ),
          ) {
          return @bridge.missing
        }
        let v_delay : @bridge.V = @bridge.checked_invoke(v_paint, [
          v_data,
          v_sync.val,
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_stopped.val))) {
          ({
            v_timer.val = @bridge.checked_invoke(@bridge.global("setTimeout"), [
              v_sync.val,
              @bridge.checked_call(@bridge.global("Math"), "max", [
                @bridge.value(1000),
                @bridge.checked_call(@bridge.global("Math"), "min", [
                  @bridge.value(60000),
                  @bridge.alternative(v_delay, () => @bridge.value(60000)),
                ]),
              ]),
            ])
            v_timer.val
          })
          |> ignore
        }
        @bridge.missing
      })
    })
    v_timer.val = @bridge.missing
    v_request.val = @bridge.missing
    v_stopped.val = @bridge.value(false)
    v_clear.val = @bridge.value(() => {
      @bridge.invoke(@bridge.global("clearTimeout"), [v_timer.val]) |> ignore
      @bridge.method_if(v_request.val, "abort", []) |> ignore
      @bridge.missing
    })
    @bridge.call(v_page, "addEventListener", [
      @bridge.value("visibilitychange"),
      v_sync.val,
    ])
    |> ignore
    @bridge.method_if(@bridge.get(v_page, "defaultView"), "addEventListener", [
      @bridge.value("online"),
      v_sync.val,
    ])
    |> ignore
    @bridge.invoke(v_sync.val, []) |> ignore
    return @bridge.value(() => {
      ({
        v_stopped.val = @bridge.value(true)
        v_stopped.val
      })
      |> ignore
      @bridge.invoke(v_clear.val, []) |> ignore
      @bridge.call(v_page, "removeEventListener", [
        @bridge.value("visibilitychange"),
        v_sync.val,
      ])
      |> ignore
      @bridge.method_if(
        @bridge.get(v_page, "defaultView"),
        "removeEventListener",
        [@bridge.value("online"), v_sync.val],
      )
      |> ignore
      @bridge.missing
    })
  })
  v_public_data.val = @bridge.value((
    v_address : @bridge.V,
    v_signal : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          v_address,
          @bridge.object([
            ("cache", @bridge.value("no-store")),
            ("credentials", @bridge.value("omit")),
            ("signal", v_signal),
          ]),
        ]),
      )
      if @bridge.truth(@bridge.get(v_response, "ok")) {
        return @bridge.checked_call(v_response, "json", [])
      }
      @bridge.missing
    })
  })
  v_watch_coffee.val = @bridge.value((
    v_endpoint : @bridge.V,
    v_on_update : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_page : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.global("document")
    })
    return @bridge.invoke(v_observe_public.val, [
      v_page,
      @bridge.value((v_signal : @bridge.V) => {
        @bridge.promise(() => {
          let v_address : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.value(@bridge.kind(v_endpoint)),
                  @bridge.value("function"),
                ),
              ),
            ) {
            @bridge.resolve(@bridge.checked_invoke(v_endpoint, [v_signal]))
          } else {
            v_endpoint
          }
          return @bridge.checked_invoke(v_public_data.val, [v_address, v_signal])
        })
      }),
      @bridge.value((v_data : @bridge.V, v_retry : @bridge.V) => {
        let v_event : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_entry : @bridge.V = @bridge.invoke(v_coffee_entry.val, [v_data])
        v_event.val = if @bridge.truth(@bridge.get(v_entry, "id")) {
          @bridge.get(v_data, "event")
        } else {
          @bridge.null_value
        }
        @bridge.invoke(v_on_update, [
          v_entry,
          v_event.val,
          v_retry,
          if @bridge.truth(
              @bridge.and_then(v_event.val, () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_entry, "phase"),
                    @bridge.value("paused"),
                  ),
                )
              }),
            ) {
            @bridge.invoke(v_exhibited_works.val, [v_data])
          } else {
            @bridge.list([])
          },
        ])
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_event.val))) {
          return @bridge.missing
        }
        let v_changes : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.list([
              @bridge.get(v_event.val, "opens_ms"),
              @bridge.get(v_event.val, "deadline_ms"),
              @bridge.get(v_event.val, "voting_opens_ms"),
              @bridge.get(v_event.val, "voting_closes_ms"),
              @bridge.get(v_event.val, "awards_ms"),
            ]),
            "map",
            [
              @bridge.value((v_t : @bridge.V) => {
                @bridge.add(
                  @bridge.value(
                    @bridge.number(
                      @bridge.invoke(@bridge.global("Number"), [v_t]),
                    ) -
                    @bridge.number(
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(v_data, "server_ms"),
                      ]),
                    ),
                  ),
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          v_t,
                          @bridge.get(v_event.val, "awards_ms"),
                        ),
                      ),
                    ) {
                    @bridge.value(1)
                  } else {
                    @bridge.value(0)
                  },
                )
              }),
            ],
          ),
          "filter",
          [
            @bridge.value((v_delay : @bridge.V) => {
              @bridge.value(@bridge.compare(v_delay, @bridge.value(0), ">"))
            }),
          ],
        )
        return @bridge.call(
          @bridge.global("Math"),
          "min",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [v_changes]),
          ]),
        )
      }),
    ])
  })
  // Never carry an old period's id into the invitation for the current round.
  v_visit_links.val = @bridge.value((
    v_scope : @bridge.V,
    v_root : @bridge.V,
    v_exhibit : @bridge.V,
  ) => {
    let v_work : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_link : Ref[@bridge.V] = Ref(@bridge.missing)
    v_work.val = @bridge.get(v_exhibit, "work")
    let v_id : @bridge.V = @bridge.get(v_exhibit, "activity_id")
    v_link.val = @bridge.get(v_exhibit, "link")
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_scope, "key"),
                    @bridge.value("venue"),
                  ),
                ),
                () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_scope, "value")))
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_work.val, "retain"),
                    @bridge.value(true),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_work.val, "showcase"),
                  @bridge.value(true),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.get(v_work.val, "id"),
                    @bridge.get(v_work.val, "generation_id"),
                    v_id,
                  ]),
                  "every",
                  [
                    @bridge.value((v_v : @bridge.V) => {
                      @bridge.call(
                        @bridge.construct(@bridge.global("RegExp"), [
                          @bridge.value("^[a-f0-9]{64}$"),
                          @bridge.value(""),
                        ]),
                        "test",
                        [v_v],
                      )
                    }),
                  ],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    let v_original : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.value("coffee-contest.html"),
      v_root,
    ])
    @bridge.put(
      v_original,
      "search",
      @bridge.construct(@bridge.global("URLSearchParams"), [
        @bridge.object([
          ("venue", @bridge.get(v_scope, "value")),
          ("activity", v_id),
          ("entry", @bridge.get(v_work.val, "id")),
          ("source", @bridge.value("street-cafe")),
        ]),
      ]),
    )
    |> ignore
    let mut v_next : @bridge.V = @bridge.null_value
    if @bridge.truth(
        @bridge.and_then(
          @bridge.call(
            @bridge.list([@bridge.value("events"), @bridge.value("stories")]),
            "includes",
            [@bridge.get(v_link.val, "section")],
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^[a-zA-Z0-9_-]{1,80}$"),
                @bridge.value(""),
              ]),
              "test",
              [@bridge.get(v_link.val, "id")],
            )
          },
        ),
      ) {
      let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
        @bridge.value("./"),
        v_root,
      ])
      @bridge.put(
        v_url,
        "search",
        @bridge.construct(@bridge.global("URLSearchParams"), [
          @bridge.object([
            ("view", @bridge.value("living-room")),
            ("place", @bridge.value("cafe")),
            ("venue", @bridge.get(v_scope, "value")),
            ("community", @bridge.value("1")),
            (
              "street-content",
              @bridge.add(
                @bridge.add(
                  @bridge.get(v_link.val, "section"),
                  @bridge.value("/"),
                ),
                @bridge.get(v_link.val, "id"),
              ),
            ),
          ]),
        ]),
      )
      |> ignore
      ({
        v_next = @bridge.object([
          ("href", @bridge.get(v_url, "href")),
          (
            "label",
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_link.val, "section"),
                    @bridge.value("stories"),
                  ),
                ),
              ) {
              @bridge.value("看讲解")
            } else {
              @bridge.value("去听讲解")
            },
          ),
          ("title", @bridge.get(v_link.val, "title")),
        ])
        v_next
      })
      |> ignore
    }
    return @bridge.object([
      ("work", v_work.val),
      ("original", @bridge.get(v_original, "href")),
      (
        "images",
        @bridge.construct(@bridge.global("URL"), [
          @bridge.add(
            @bridge.add(@bridge.value("api/activities/"), v_id),
            @bridge.value("/"),
          ),
          v_root,
        ]),
      ),
      ("next", v_next),
    ])
  })
  v_watch_venue.val = @bridge.value((
    v_scope : @bridge.V,
    v_root : @bridge.V,
    v_update : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_page : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.global("document")
    })
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_scope, "key"), @bridge.value("venue")),
          ),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_scope, "value"))),
        ),
      ) {
      return @bridge.value(() => @bridge.missing)
    }
    let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.add(
        @bridge.value("api/program/window/"),
        @bridge.get(v_scope, "value"),
      ),
      v_root,
    ])
    return @bridge.invoke(v_observe_public.val, [
      v_page,
      @bridge.value((v_signal : @bridge.V) => {
        @bridge.invoke(v_public_data.val, [v_url, v_signal])
      }),
      @bridge.value((v_data : @bridge.V) => {
        @bridge.invoke(v_update, [
          @bridge.invoke(v_visit_links.val, [
            v_scope,
            v_root,
            @bridge.get(v_data, "exhibit"),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    ])
  })
  v_show_visit.val = @bridge.value((
    v_container : @bridge.V,
    v_visit : @bridge.V,
  ) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_visit))) {
      @bridge.invoke(v_show_exhibit.val, [v_container, @bridge.null_value])
      |> ignore
      return @bridge.missing
    }
    @bridge.invoke(v_show_exhibit.val, [
      v_container,
      @bridge.get(v_visit, "work"),
      @bridge.get(v_visit, "images"),
      @bridge.get(v_visit, "original"),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_container, "id"),
            @bridge.value("street-shop-art"),
          ),
        ),
      ) {
      let v_label : @bridge.V = @bridge.alternative(
        @bridge.call(v_container, "querySelector", [
          @bridge.value(".visit-credit"),
        ]),
        () => {
          @bridge.call(@bridge.global("document"), "createElement", [
            @bridge.value("div"),
          ])
        },
      )
      @bridge.put(v_label, "className", @bridge.value("visit-credit")) |> ignore
      @bridge.put(
        v_label,
        "textContent",
        @bridge.call(
          @bridge.call(
            @bridge.list([
              @bridge.get(@bridge.get(v_visit, "work"), "title"),
              @bridge.get(@bridge.get(v_visit, "work"), "display_name"),
            ]),
            "filter",
            [@bridge.global("Boolean")],
          ),
          "join",
          [@bridge.value(" · ")],
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_label, "isConnected"))),
        ) {
        @bridge.call(v_container, "append", [v_label]) |> ignore
      }
    }
    let v_old : @bridge.V = @bridge.call(v_container, "querySelector", [
      @bridge.value(".visit-next"),
    ])
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_visit, "next"))),
      ) {
      @bridge.method_if(v_old, "remove", []) |> ignore
      return @bridge.missing
    }
    let v_link : @bridge.V = @bridge.alternative(v_old, () => {
      @bridge.call(@bridge.global("document"), "createElement", [
        @bridge.value("a"),
      ])
    })
    @bridge.put(v_link, "className", @bridge.value("visit-next")) |> ignore
    @bridge.put(
      v_link,
      "href",
      @bridge.get(@bridge.get(v_visit, "next"), "href"),
    )
    |> ignore
    @bridge.put(
      v_link,
      "textContent",
      @bridge.get(@bridge.get(v_visit, "next"), "label"),
    )
    |> ignore
    @bridge.put(
      v_link,
      "title",
      @bridge.get(@bridge.get(v_visit, "next"), "title"),
    )
    |> ignore
    @bridge.call(v_link, "setAttribute", [
      @bridge.value("aria-label"),
      @bridge.add(
        @bridge.add(
          @bridge.get(@bridge.get(v_visit, "next"), "label"),
          @bridge.value(" · "),
        ),
        @bridge.get(@bridge.get(v_visit, "next"), "title"),
      ),
    ])
    |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_old))) {
      @bridge.call(v_container, "append", [v_link]) |> ignore
    }
    @bridge.missing
  })
  // never borrow each other's image root or replace the current invitation.
  v_shop_artwork.val = @bridge.value((
    v_container : @bridge.V,
    v_scope : @bridge.V,
    v_root : @bridge.V,
    v_on_visit : @bridge.V,
  ) => {
    let mut v_kept : @bridge.V = @bridge.null_value
    let mut v_current : @bridge.V = @bridge.null_value
    let mut v_images : @bridge.V = @bridge.null_value
    let v_paint : @bridge.V = @bridge.value(() => {
      if @bridge.truth(v_kept) {
        @bridge.invoke(v_show_visit.val, [v_container, v_kept])
      } else {
        @bridge.invoke(v_show_exhibit.val, [v_container, v_current, v_images])
      }
    })
    let v_stop : @bridge.V = @bridge.invoke(v_watch_venue.val, [
      v_scope,
      v_root,
      @bridge.value((v_visit : @bridge.V) => {
        ({
          v_kept = v_visit
          v_kept
        })
        |> ignore
        @bridge.invoke(v_paint, []) |> ignore
        @bridge.invoke_if(v_on_visit, [v_visit]) |> ignore
        @bridge.missing
      }),
    ])
    return @bridge.object([
      (
        "update",
        @bridge.value((v_event : @bridge.V, v_work : @bridge.V) => {
          ({
            v_current = v_work
            v_current
          })
          |> ignore
          ({
            v_images = @bridge.construct(@bridge.global("URL"), [
              if @bridge.truth(@bridge.and_then(v_scope, () => v_event)) {
                @bridge.add(
                  @bridge.add(
                    @bridge.value("api/activities/"),
                    @bridge.get(v_event, "id"),
                  ),
                  @bridge.value("/"),
                )
              } else {
                @bridge.value("api/creative/")
              },
              v_root,
            ])
            v_images
          })
          |> ignore
          @bridge.invoke(v_paint, []) |> ignore
          @bridge.missing
        }),
      ),
      (
        "close",
        @bridge.value(() => {
          @bridge.invoke(v_stop, []) |> ignore
          @bridge.invoke(v_show_exhibit.val, [v_container, @bridge.null_value])
          |> ignore
          @bridge.missing
        }),
      ),
    ])
  })
  v_connect_shop.val = @bridge.value((v_sheet : @bridge.V) => {
    let v_stop : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_topic : @bridge.V = @bridge.call(v_sheet, "querySelector", [
      @bridge.value("#street-shop-topic"),
    ])
    let v_link : @bridge.V = @bridge.call(v_sheet, "querySelector", [
      @bridge.value("#street-shop-entry"),
    ])
    let v_art : @bridge.V = @bridge.call(v_sheet, "querySelector", [
      @bridge.value("#street-shop-art"),
    ])
    let v_mine : @bridge.V = @bridge.call(v_sheet, "querySelector", [
      @bridge.value("a[href*=\"wall=mine\"]"),
    ])
    let v_root : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.value("./"),
      @bridge.get(@bridge.global("document"), "baseURI"),
    ])
    let v_scope : @bridge.V = @bridge.invoke(v_shop_scope.val, [
      @bridge.get(@bridge.global("location"), "href"),
    ])
    let v_endpoint : @bridge.V = @bridge.invoke(v_public_endpoint.val, [
      v_scope, v_root,
    ])
    let v_artwork : @bridge.V = @bridge.invoke(v_shop_artwork.val, [
      v_art, v_scope, v_root,
    ])
    v_stop.val = @bridge.invoke(v_watch_coffee.val, [
      v_endpoint,
      @bridge.value((
        v_entry : @bridge.V,
        v_event : @bridge.V,
        v_retry : @bridge.V,
        v_exhibit : @bridge.V,
      ) => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_sheet, "isConnected"))),
          ) {
          @bridge.invoke(v_stop.val, []) |> ignore
          @bridge.call(v_artwork, "close", []) |> ignore
          return @bridge.missing
        }
        let v_page : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.value("coffee-contest.html?source=street-cafe"),
          v_root,
        ])
        if @bridge.truth(v_scope) {
          @bridge.call(@bridge.get(v_page, "searchParams"), "set", [
            @bridge.get(v_scope, "key"),
            @bridge.get(v_scope, "value"),
          ])
          |> ignore
        }
        if @bridge.truth(@bridge.and_then(v_scope, () => v_event)) {
          @bridge.call(@bridge.get(v_page, "searchParams"), "set", [
            @bridge.value("activity"),
            @bridge.get(v_event, "id"),
          ])
          |> ignore
        }
        @bridge.put(
          v_mine,
          "hidden",
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.and_then(v_scope, () => {
              @bridge.value(!@bridge.truth(v_event))
            }),
          ]),
        )
        |> ignore
        @bridge.put(
          v_mine,
          "href",
          @bridge.add(
            @bridge.get(v_page, "href"),
            @bridge.value("&wall=mine#gallery"),
          ),
        )
        |> ignore
        @bridge.call(v_artwork, "update", [
          v_event,
          @bridge.get(v_exhibit, @bridge.text(@bridge.value(0))),
        ])
        |> ignore
        @bridge.put(
          v_topic,
          "textContent",
          if @bridge.truth(v_event) {
            @bridge.add(
              @bridge.add(@bridge.get(v_event, "topic"), @bridge.value(" · ")),
              @bridge.get(v_entry, "status"),
            )
          } else {
            @bridge.get(v_entry, "status")
          },
        )
        |> ignore
        let v_archived : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(v_entry, "target"),
            @bridge.value("exhibit"),
          ),
        )
        @bridge.put(v_link, "hidden", @bridge.value(false)) |> ignore
        @bridge.put(
          v_link,
          "textContent",
          if @bridge.truth(v_event) {
            if @bridge.truth(@bridge.and_then(v_archived, () => v_scope)) {
              @bridge.value("查看活动")
            } else {
              @bridge.get(v_entry, "label")
            }
          } else {
            @bridge.value("重试")
          },
        )
        |> ignore
        @bridge.put(
          v_link,
          "href",
          @bridge.add(
            @bridge.get(v_page, "href"),
            @bridge.alternative(
              @bridge.get(
                @bridge.object([
                  ("gallery", @bridge.value("#gallery")),
                  ("awards", @bridge.value("#awards")),
                  ("upload", @bridge.value("#choose-upload")),
                  (
                    "exhibit",
                    if @bridge.truth(v_scope) {
                      @bridge.value("")
                    } else {
                      @bridge.value("#exhibition")
                    },
                  ),
                ]),
                @bridge.text(@bridge.get(v_entry, "target")),
              ),
              () => @bridge.value(""),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          v_link,
          "onclick",
          if @bridge.truth(v_event) {
            @bridge.null_value
          } else {
            @bridge.value((v_e : @bridge.V) => {
              @bridge.call(v_e, "preventDefault", []) |> ignore
              @bridge.put(
                v_topic,
                "textContent",
                @bridge.value("正在查看活动…"),
              )
              |> ignore
              @bridge.invoke(v_retry, []) |> ignore
              @bridge.missing
            })
          },
        )
        |> ignore
        @bridge.missing
      }),
    ])
    @bridge.call(v_sheet, "addEventListener", [
      @bridge.value("close"),
      @bridge.value(() => {
        @bridge.invoke(v_stop.val, []) |> ignore
        @bridge.call(v_artwork, "close", []) |> ignore
        @bridge.put(v_link, "onclick", @bridge.null_value) |> ignore
        @bridge.call(v_link, "removeAttribute", [@bridge.value("href")])
        |> ignore
        @bridge.put(v_mine, "hidden", @bridge.value(true)) |> ignore
        @bridge.missing
      }),
      @bridge.object([("once", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.missing
  })
  // publication list is server-filtered. A link to a work always stays pinned.
  v_current_round.val = @bridge.value((
    v_program : @bridge.V,
    v_series : @bridge.V,
  ) => {
    let v_now : @bridge.V = @bridge.invoke(@bridge.global("Number"), [
      @bridge.get(v_program, "server_ms"),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [v_now]),
            ),
          ),
          () => @bridge.value(!@bridge.truth(v_series)),
        ),
      ) {
      return @bridge.null_value
    }
    let v_rounds : @bridge.V = @bridge.call(
      @bridge.call(
        @bridge.alternative(@bridge.get(v_program, "activities"), () => {
          @bridge.list([])
        }),
        "filter",
        [
          @bridge.value((v_a : @bridge.V) => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(@bridge.get(v_a, "application_id"), v_series),
                ),
                () => {
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("published"),
                      @bridge.value("paused"),
                    ]),
                    "includes",
                    [@bridge.get(v_a, "status")],
                  )
                },
              ),
              () => {
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[a-zA-Z0-9_-]{1,128}$"),
                    @bridge.value(""),
                  ]),
                  "test",
                  [@bridge.get(v_a, "id")],
                )
              },
            )
          }),
        ],
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.alternative(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_b, "opens_ms"),
                ]),
              ) -
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_a, "opens_ms"),
                ]),
              ),
            ),
            () => {
              @bridge.call(@bridge.get(v_a, "id"), "localeCompare", [
                @bridge.get(v_b, "id"),
              ])
            },
          )
        }),
      ],
    )
    return @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(
          @bridge.call(v_rounds, "find", [
            @bridge.value((v_a : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(@bridge.get(v_a, "opens_ms"), v_now, "<="),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(v_now, @bridge.get(v_a, "awards_ms"), "<="),
                  )
                },
              )
            }),
          ]),
          () => {
            @bridge.call(v_rounds, "findLast", [
              @bridge.value((v_a : @bridge.V) => {
                @bridge.value(
                  @bridge.compare(@bridge.get(v_a, "opens_ms"), v_now, ">"),
                )
              }),
            ])
          },
        ),
        () => @bridge.get(v_rounds, @bridge.text(@bridge.value(0))),
      ),
      () => @bridge.null_value,
    )
  })
  // Never silently lose an address (including a blank or ambiguous one).
  v_shop_scope.val = @bridge.value((v_href : @bridge.V) => {
    let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_params : @bridge.V = @bridge.get(
      @bridge.construct(@bridge.global("URL"), [v_href]),
      "searchParams",
    )
    let v_keys : @bridge.V = @bridge.call(
      @bridge.list([@bridge.value("venue"), @bridge.value("series")]),
      "filter",
      [
        @bridge.value((v_key : @bridge.V) => {
          @bridge.call(v_params, "has", [v_key])
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_keys, "length"))),
      ) {
      return @bridge.null_value
    }
    v_key.val = @bridge.get(v_keys, @bridge.text(@bridge.value(0)))
    let v_values : @bridge.V = @bridge.call(v_params, "getAll", [v_key.val])
    let v_value : @bridge.V = if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(@bridge.get(v_keys, "length"), @bridge.value(1)),
            ),
            () => {
              @bridge.value(
                @bridge.equal(@bridge.get(v_values, "length"), @bridge.value(1)),
              )
            },
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^[a-z0-9_-]{1,128}$"),
                @bridge.value("i"),
              ]),
              "test",
              [@bridge.get(v_values, @bridge.text(@bridge.value(0)))],
            )
          },
        ),
      ) {
      @bridge.get(v_values, @bridge.text(@bridge.value(0)))
    } else {
      @bridge.value("")
    }
    return @bridge.object([("key", v_key.val), ("value", v_value)])
  })
  v_public_endpoint.val = @bridge.value((
    v_scope : @bridge.V,
    v_root : @bridge.V,
  ) => {
    return if @bridge.truth(v_scope) {
      @bridge.value((v_signal : @bridge.V) => {
        @bridge.promise(() => {
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.add(
              @bridge.add(
                @bridge.value("api/activities/"),
                @bridge.resolve(
                  @bridge.checked_invoke(v_resolve_round.val, [
                    v_scope, v_root, v_signal,
                  ]),
                ),
              ),
              @bridge.value("/public"),
            ),
            v_root,
          ])
        })
      })
    } else {
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value("api/creative/public"),
        v_root,
      ])
    }
  })
  v_shop_round.val = @bridge.value((v_program : @bridge.V, v_scope : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_scope, "value"))),
      ) {
      return @bridge.null_value
    }
    let v_series : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_scope, "key"), @bridge.value("venue")),
        ),
      ) {
      @bridge.get(
        @bridge.method_if(@bridge.get(v_program, "venues"), "find", [
          @bridge.value((v_venue : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_venue, "id"),
                @bridge.get(v_scope, "value"),
              ),
            )
          }),
        ]),
        "application_id",
      )
    } else {
      @bridge.get(v_scope, "value")
    }
    return @bridge.invoke(v_current_round.val, [v_program, v_series])
  })
  v_resolve_round.val = @bridge.value((
    v_scope : @bridge.V,
    v_root : @bridge.V,
    v_signal : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let mut v_scope = v_scope
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.value(@bridge.kind(v_scope)),
              @bridge.value("string"),
            ),
          ),
        ) {
        ({
          v_scope = @bridge.object([
            ("key", @bridge.value("series")),
            ("value", v_scope),
          ])
          v_scope
        })
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_scope, "value"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("活动链接无效"),
          ]),
        )
      }
      let v_response : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.value("api/program/public"),
            v_root,
          ]),
          @bridge.object([
            ("signal", v_signal),
            ("credentials", @bridge.value("omit")),
            ("cache", @bridge.value("no-store")),
          ]),
        ]),
      )
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("活动暂未连接"),
          ]),
        )
      }
      let v_round : @bridge.V = @bridge.checked_invoke(v_shop_round.val, [
        @bridge.resolve(@bridge.checked_call(v_response, "json", [])),
        v_scope,
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_round))) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("暂无公开活动"),
          ]),
        )
      }
      return @bridge.get(v_round, "id")
    })
  })
  // Generate only on explicit request or when a scoped display is connected.
  v_shop_code.val = @bridge.value((v_href : @bridge.V) => {
    @bridge.promise(() => {
      let group_11015 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./coffee-qr.js"), []),
      )
      let v_matrix : @bridge.V = @bridge.get(group_11015, "matrix")
      let group_11064 : @bridge.V = @bridge.checked_invoke(v_matrix, [v_href])
      let v_size : @bridge.V = @bridge.get(group_11064, "0")
      let v_pixels : @bridge.V = @bridge.call(group_11064, "slice", [
        @bridge.value(1),
      ])
      if @bridge.truth(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_size)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_pixels, "length"),
                @bridge.value(@bridge.number(v_size) * @bridge.number(v_size)),
              ),
            )
          }),
        ) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value("无法生成二维码"),
          ]),
        )
      }
      let v_canvas : @bridge.V = @bridge.checked_call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("canvas")],
      )
      @bridge.put(
        v_canvas,
        "width",
        @bridge.put(
          v_canvas,
          "height",
          @bridge.value(
            @bridge.number(@bridge.add(v_size, @bridge.value(8))) *
            @bridge.number(@bridge.value(8)),
          ),
        ),
      )
      |> ignore
      let v_ctx : @bridge.V = @bridge.checked_call(v_canvas, "getContext", [
        @bridge.value("2d"),
      ])
      @bridge.put(v_ctx, "fillStyle", @bridge.value("white")) |> ignore
      @bridge.checked_call(v_ctx, "fillRect", [
        @bridge.value(0),
        @bridge.value(0),
        @bridge.get(v_canvas, "width"),
        @bridge.get(v_canvas, "height"),
      ])
      |> ignore
      @bridge.put(v_ctx, "fillStyle", @bridge.value("#111")) |> ignore
      @bridge.checked_call(v_pixels, "forEach", [
        @bridge.value((v_bit : @bridge.V, v_i : @bridge.V) => {
          if @bridge.truth(v_bit) {
            @bridge.call(v_ctx, "fillRect", [
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(4),
                    @bridge.value(@bridge.number(v_i) % @bridge.number(v_size)),
                  ),
                ) *
                @bridge.number(@bridge.value(8)),
              ),
              @bridge.value(
                @bridge.number(
                  @bridge.add(
                    @bridge.value(4),
                    @bridge.call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(v_i) / @bridge.number(v_size),
                      ),
                    ]),
                  ),
                ) *
                @bridge.number(@bridge.value(8)),
              ),
              @bridge.value(8),
              @bridge.value(8),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      return v_canvas
    })
  })
  v_exhibited_works.val = @bridge.value((v_data : @bridge.V) => {
    return @bridge.call(
      @bridge.alternative(@bridge.get(v_data, "gallery"), () => @bridge.list([])),
      "filter",
      [
        @bridge.value((v_work : @bridge.V) => {
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_work, "showcase"),
                @bridge.value(true),
              ),
            ),
            () => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^[a-f0-9]{64}$"),
                  @bridge.value(""),
                ]),
                "test",
                [@bridge.get(v_work, "generation_id")],
              )
            },
          )
        }),
      ],
    )
  })
  v_show_exhibit.val = @bridge.value((
    v_container : @bridge.V,
    v_work : @bridge.V,
    v_root : @bridge.V,
    v_original : @bridge.V,
  ) => {
    if @bridge.truth(@bridge.value(!@bridge.truth(v_container))) {
      return @bridge.missing
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_work))) {
      @bridge.call(v_container, "replaceChildren", []) |> ignore
      @bridge.put(v_container, "hidden", @bridge.value(true)) |> ignore
      return @bridge.missing
    }
    let v_url : @bridge.V = @bridge.get(
      @bridge.construct(@bridge.global("URL"), [
        @bridge.add(
          @bridge.add(
            @bridge.value("images/"),
            @bridge.get(v_work, "generation_id"),
          ),
          @bridge.value("/thumb"),
        ),
        v_root,
      ]),
      "href",
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.call(v_container, "querySelector", [
                  @bridge.value("img"),
                ]),
                "src",
              ),
              v_url,
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(
                  @bridge.call(v_container, "querySelector", [
                    @bridge.value(".visit-original"),
                  ]),
                  "href",
                ),
                v_original,
              ),
            )
          },
        ),
      ) {
      return @bridge.missing
    }
    let v_img : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("img")],
    )
    @bridge.put(v_img, "alt", @bridge.get(v_work, "title")) |> ignore
    @bridge.put(
      v_img,
      "onload",
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(v_img, "isConnected")) {
          @bridge.put(v_container, "hidden", @bridge.value(false)) |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_img,
      "onerror",
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(v_img, "isConnected")) {
          @bridge.invoke(v_show_exhibit.val, [v_container, @bridge.null_value])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(v_container, "hidden", @bridge.value(true)) |> ignore
    if @bridge.truth(v_original) {
      let v_link : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [@bridge.value("a")],
      )
      @bridge.put(v_link, "className", @bridge.value("visit-original"))
      |> ignore
      @bridge.put(v_link, "href", v_original) |> ignore
      @bridge.put(v_link, "title", @bridge.get(v_work, "title")) |> ignore
      @bridge.call(v_link, "append", [v_img]) |> ignore
      @bridge.call(v_container, "replaceChildren", [v_link]) |> ignore
    } else {
      @bridge.call(v_container, "replaceChildren", [v_img]) |> ignore
    }
    @bridge.put(v_img, "src", v_url) |> ignore
    @bridge.missing
  })
  // Re-opening it still requires the ordinary authenticated projection.
  v_previous_activity.val = @bridge.value((
    v_storage : @bridge.V,
    v_scope : @bridge.V,
    v_actor : @bridge.V,
    v_activity : @bridge.V,
    v_has_works : @bridge.V,
  ) => {
    let v_key : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(@bridge.value(!@bridge.truth(v_actor)), () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_scope, "value")))
          }),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("^[a-z0-9_-]{1,128}$"),
                    @bridge.value("i"),
                  ]),
                  "test",
                  [@bridge.alternative(v_activity, () => @bridge.value(""))],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.value("")
    }
    v_key.val = @bridge.add(
      @bridge.value("town-work-history:"),
      @bridge.call(@bridge.global("JSON"), "stringify", [
        @bridge.list([
          v_actor,
          @bridge.get(v_scope, "key"),
          @bridge.get(v_scope, "value"),
        ]),
      ]),
    )
    match
      @bridge.attempt(() => {
        let v_known : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.alternative(
              @bridge.call(v_storage, "getItem", [v_key.val]),
              () => @bridge.value(""),
            ),
            "split",
            [@bridge.value(",")],
          ),
          "filter",
          [
            @bridge.value((v_s : @bridge.V) => {
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^[a-z0-9_-]{1,128}$"),
                  @bridge.value("i"),
                ]),
                "test",
                [v_s],
              )
            }),
          ],
        )
        let v_previous : @bridge.V = @bridge.alternative(
          @bridge.call(v_known, "find", [
            @bridge.value((v_id : @bridge.V) => {
              @bridge.value(!@bridge.equal(v_id, v_activity))
            }),
          ]),
          () => @bridge.value(""),
        )
        if @bridge.truth(
            @bridge.and_then(v_has_works, () => {
              @bridge.value(
                !@bridge.truth(@bridge.call(v_known, "includes", [v_activity])),
              )
            }),
          ) {
          @bridge.call(v_storage, "setItem", [
            v_key.val,
            @bridge.call(
              @bridge.call(@bridge.list([v_activity, v_previous]), "filter", [
                @bridge.global("Boolean"),
              ]),
              "join",
              [@bridge.value(",")],
            ),
          ])
          |> ignore
        }
        return Some(v_previous)
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.value("")
    }
    @bridge.missing
  })
  v_verified_recap.val = @bridge.value((v_data : @bridge.V) => {
    let v_stats : @bridge.V = @bridge.get(v_data, "recap")
    return if @bridge.truth(
        @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.get(@bridge.get(v_data, "viewer"), "operator"),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(
                        @bridge.get(v_data, "activity"),
                        "management_allowed",
                      ),
                      @bridge.value(false),
                    ),
                  )
                },
              ),
              () => v_stats,
            ),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.get(v_data, "event"), "id"),
                  @bridge.get(v_stats, "event_id"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_data, "revision"),
                @bridge.get(v_stats, "revision"),
              ),
            )
          },
        ),
      ) {
      v_stats
    } else {
      @bridge.null_value
    }
  })
  v_recap_suggestion.val = @bridge.value((v_data : @bridge.V) => {
    let v_stats : @bridge.V = @bridge.invoke(v_verified_recap.val, [v_data])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_stats))) {
      return @bridge.value("")
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_stats, "pending"),
            @bridge.value(0),
            ">",
          ),
        ),
      ) {
      return @bridge.add(
        @bridge.add(
          @bridge.value("先审核剩余 "),
          @bridge.get(v_stats, "pending"),
        ),
        @bridge.value(" 件投稿，再判断展出结果。"),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_stats, "failed"), @bridge.value(0), ">"),
        ),
      ) {
      return @bridge.add(
        @bridge.add(@bridge.value("有 "), @bridge.get(v_stats, "failed")),
        @bridge.value(" 次创作失败。下一期先试跑一次创作。"),
      )
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_stats, "works"),
              @bridge.value(0),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_stats, "submitted"), @bridge.value(0)),
            )
          },
        ),
      ) {
      return @bridge.add(
        @bridge.add(@bridge.value("完成 "), @bridge.get(v_stats, "works")),
        @bridge.value(
          " 件，尚无人投稿。先问问大家是想私藏，还是没找到投稿入口。",
        ),
      )
    }
    if @bridge.truth(
        @bridge.and_then(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_stats, "approved"),
              @bridge.value(0),
              ">",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_stats, "exhibits"), @bridge.value(0)),
            )
          },
        ),
      ) {
      return @bridge.add(
        @bridge.add(
          @bridge.value("已展出 "),
          @bridge.get(v_stats, "approved"),
        ),
        @bridge.value(
          " 件，尚无橱窗授权。下一期在投稿时说明橱窗用途。",
        ),
      )
    }
    return @bridge.value("")
  })
  v_launch_availability.val = @bridge.value((
    v_app : @bridge.V,
    v_now : @bridge.V,
  ) => {
    let v_grant : Ref[@bridge.V] = Ref(@bridge.missing)
    v_grant.val = @bridge.get(v_app, "grant")
    if @bridge.truth(
        @bridge.alternative(@bridge.value(!@bridge.truth(v_grant.val)), () => {
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_grant.val, "status"),
              @bridge.value("active"),
            ),
          )
        }),
      ) {
      return @bridge.object([
        ("allowed", @bridge.value(false)),
        ("reason", @bridge.value("活动授权不可用")),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.global("Number"), [v_now]),
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_grant.val, "starts_ms"),
            ]),
            "<",
          ),
        ),
      ) {
      return @bridge.object([
        ("allowed", @bridge.value(false)),
        ("reason", @bridge.value("授权尚未开始")),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.invoke(@bridge.global("Number"), [v_now]),
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_grant.val, "ends_ms"),
            ]),
            ">=",
          ),
        ),
      ) {
      return @bridge.object([
        ("allowed", @bridge.value(false)),
        ("reason", @bridge.value("活动授权已到期")),
      ])
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(v_grant.val, "remaining_instances"),
              ]),
              @bridge.value(0),
              "<=",
            ),
          ),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_grant.val, "remaining_generation_quota"),
                ]),
                @bridge.value(0),
                "<=",
              ),
            )
          },
        ),
      ) {
      return @bridge.object([
        ("allowed", @bridge.value(false)),
        ("reason", @bridge.value("授权额度已用完")),
      ])
    }
    return @bridge.object([
      ("allowed", @bridge.value(true)),
      ("reason", @bridge.value("")),
    ])
  })
  v_renewal_source.val = @bridge.value((
    v_program : @bridge.V,
    v_round : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(!@bridge.truth(@bridge.get(v_round, "may_manage"))),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_round, "status"),
                @bridge.value("published"),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    let v_app : @bridge.V = @bridge.call(
      @bridge.get(v_program, "applications"),
      "find",
      [
        @bridge.value((v_row : @bridge.V) => {
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_row, "id"),
              @bridge.get(v_round, "application_id"),
            ),
          )
        }),
      ],
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(
              @bridge.invoke(v_launch_availability.val, [
                v_app,
                @bridge.get(v_program, "server_ms"),
              ]),
              "allowed",
            ),
          ),
        ),
      ) {
      return @bridge.null_value
    }
    if @bridge.truth(
        @bridge.call(@bridge.get(v_program, "activities"), "some", [
          @bridge.value((v_other : @bridge.V) => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_other, "application_id"),
                    @bridge.get(v_round, "application_id"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(v_other, "opens_ms"),
                      ]),
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(v_round, "opens_ms"),
                      ]),
                      ">",
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_other, "status"),
                    @bridge.value("revoked"),
                  ),
                )
              },
            )
          }),
        ]),
      ) {
      return @bridge.null_value
    }
    let v_earliest : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.add(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(v_program, "server_ms"),
        ]),
        @bridge.value(300000),
      ),
      @bridge.add(
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.alternative(@bridge.get(v_round, "awards_ms"), () => {
            @bridge.value(0)
          }),
        ]),
        @bridge.value(60000),
      ),
    ])
    return if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            @bridge.value(
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(@bridge.get(v_app, "grant"), "ends_ms"),
                ]),
              ) -
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "ceil", [
                      @bridge.value(
                        @bridge.number(v_earliest) /
                        @bridge.number(@bridge.value(60000)),
                      ),
                    ]),
                  ) *
                  @bridge.number(@bridge.value(60000)),
                ),
              ),
            ),
            @bridge.value(1800000),
            ">=",
          ),
        ),
      ) {
      v_app
    } else {
      @bridge.null_value
    }
  })
  v_recap_lines.val = @bridge.value((v_data : @bridge.V) => {
    let v_stats : @bridge.V = @bridge.invoke(v_verified_recap.val, [v_data])
    if @bridge.truth(@bridge.value(!@bridge.truth(v_stats))) {
      return @bridge.list([])
    }
    let v_rows : @bridge.V = @bridge.call(
      @bridge.list([@bridge.invoke(v_recap_suggestion.val, [v_data])]),
      "filter",
      [@bridge.global("Boolean")],
    )
    @bridge.call(v_rows, "push", [
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.value("完成 "),
                  @bridge.get(v_stats, "works"),
                ),
                @bridge.value(" 件 · 投稿 "),
              ),
              @bridge.get(v_stats, "submitted"),
            ),
            @bridge.value(" 件 · 展出 "),
          ),
          @bridge.get(v_stats, "approved"),
        ),
        @bridge.value(" 件"),
      ),
      @bridge.add(
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.value("创作身份 "),
                  @bridge.get(v_stats, "creators"),
                ),
                @bridge.value(" 个（含访客） · 待审 "),
              ),
              @bridge.get(v_stats, "pending"),
            ),
            @bridge.value(" 件 · 失败 "),
          ),
          @bridge.get(v_stats, "failed"),
        ),
        @bridge.value(" 次"),
      ),
      @bridge.add(
        @bridge.add(
          @bridge.value("授权橱窗 "),
          @bridge.get(v_stats, "exhibits"),
        ),
        @bridge.value(" 件"),
      ),
    ])
    |> ignore
    if @bridge.truth(@bridge.get(v_stats, "works")) {
      @bridge.call(v_rows, "push", [
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.value("投稿比例 "),
                @bridge.get(v_stats, "submitted"),
              ),
              @bridge.value(" / "),
            ),
            @bridge.get(v_stats, "works"),
          ),
          @bridge.value("（按作品去重，含后续撤回）"),
        ),
      ])
      |> ignore
    } else {
      @bridge.call(v_rows, "push", [
        @bridge.value("尚无完成作品，无法计算投稿比例。"),
      ])
      |> ignore
    }
    for item_15645 in @bridge.entries(@bridge.get(v_stats, "channels")) {
      let v_row : @bridge.V = item_15645
      @bridge.call(v_rows, "push", [
        @bridge.add(
          @bridge.add(
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.alternative(
                      @bridge.get(
                        v_channel_name.val,
                        @bridge.text(@bridge.get(v_row, "source")),
                      ),
                      () => @bridge.value("来源未知"),
                    ),
                    @bridge.value(" · 完成 "),
                  ),
                  @bridge.get(v_row, "works"),
                ),
                @bridge.value(" · 投稿 "),
              ),
              @bridge.get(v_row, "submitted"),
            ),
            @bridge.value(" · 展出 "),
          ),
          @bridge.get(v_row, "approved"),
        ),
      ])
      |> ignore
    }
    @bridge.call(v_rows, "push", [
      @bridge.value(
        "依据创作时的入口。到访人数、复访率和到店转化尚无数据。",
      ),
    ])
    |> ignore
    return v_rows
  })
  // A pinned key is resolved against the current catalog on every visit.
  v_archive_choice.val = @bridge.value((
    v_works : @bridge.V,
    v_pinned : @bridge.V,
    v_now : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(!@bridge.truth(@bridge.get(v_works, "length"))),
      ) {
      return @bridge.missing
    }
    let v_saved : @bridge.V = @bridge.call(v_works, "find", [
      @bridge.value((v_row : @bridge.V) => {
        @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_row, "work"), "thumb"),
            v_pinned,
          ),
        )
      }),
    ])
    return @bridge.alternative(v_saved, () => {
      @bridge.get(
        v_works,
        @bridge.text(
          @bridge.value(
            @bridge.number(
              @bridge.call(@bridge.global("Math"), "floor", [
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      v_now,
                      @bridge.value(
                        @bridge.number(@bridge.value(8)) *
                        @bridge.number(@bridge.value(3600000)),
                      ),
                    ),
                  ) /
                  @bridge.number(@bridge.value(86400000)),
                ),
              ]),
            ) %
            @bridge.number(@bridge.get(v_works, "length")),
          ),
        ),
      )
    })
  })
  // A shop address never borrows an unrelated piece from the general archive.
  v_venue_preview.val = @bridge.value((v_frame : @bridge.V, v_scope : @bridge.V) => {
    let v_stop : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_launch : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("button")],
    )
    let v_image : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("img")],
    )
    let v_title : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_launch, "className", @bridge.value("street-art-preview"))
    |> ignore
    @bridge.put(v_launch, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_launch, "hidden", @bridge.value(true)) |> ignore
    @bridge.put(
      v_launch,
      "onclick",
      @bridge.value(() => {
        @bridge.method_if(
          @bridge.call(@bridge.global("document"), "getElementById", [
            @bridge.value("street-cafe"),
          ]),
          "click",
          [],
        )
      }),
    )
    |> ignore
    @bridge.put(v_image, "alt", @bridge.value("")) |> ignore
    @bridge.put(
      v_image,
      "onload",
      @bridge.value(() => {
        @bridge.put(v_launch, "hidden", @bridge.value(false)) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      v_image,
      "onerror",
      @bridge.value(() => {
        @bridge.put(v_launch, "hidden", @bridge.value(true)) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(v_launch, "append", [v_image, v_title]) |> ignore
    @bridge.call(v_frame, "replaceChildren", [v_launch]) |> ignore
    v_stop.val = @bridge.invoke(v_watch_venue.val, [
      v_scope,
      @bridge.construct(@bridge.global("URL"), [
        @bridge.value("./"),
        @bridge.get(@bridge.global("document"), "baseURI"),
      ]),
      @bridge.value((v_visit : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_frame, "isConnected"))),
          ) {
          @bridge.invoke(v_stop.val, []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_visit))) {
          @bridge.put(v_launch, "hidden", @bridge.value(true)) |> ignore
          @bridge.call(v_image, "removeAttribute", [@bridge.value("src")])
          |> ignore
          return @bridge.missing
        }
        @bridge.put(
          v_title,
          "textContent",
          @bridge.get(@bridge.get(v_visit, "work"), "title"),
        )
        |> ignore
        let v_thumb : @bridge.V = @bridge.construct(@bridge.global("URL"), [
          @bridge.add(
            @bridge.add(
              @bridge.value("images/"),
              @bridge.get(@bridge.get(v_visit, "work"), "generation_id"),
            ),
            @bridge.value("/thumb"),
          ),
          @bridge.get(v_visit, "images"),
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_image, "src"),
                @bridge.get(v_thumb, "href"),
              ),
            ),
          ) {
          @bridge.put(v_launch, "hidden", @bridge.value(true)) |> ignore
          @bridge.put(v_image, "src", @bridge.get(v_thumb, "href")) |> ignore
        }
        @bridge.missing
      }),
    ])
    @bridge.missing
  })
  v_street_window.val = @bridge.value((
    v_frame : @bridge.V,
    v_catalog : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_work_caption : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_works : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_current : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_launch : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_thumb : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_name : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_title : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_photo : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_caption : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_update_pin : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_select : Ref[@bridge.V] = Ref(@bridge.missing)
      v_select.val = @bridge.value((v_row : @bridge.V) => {
        ({
          v_current.val = v_row
          v_current.val
        })
        |> ignore
        let group_18960 : @bridge.V = v_row
        let v_work : @bridge.V = @bridge.get(group_18960, "work")
        let v_group : @bridge.V = @bridge.get(group_18960, "group")
        @bridge.put(v_name.val, "textContent", @bridge.get(v_work, "title"))
        |> ignore
        @bridge.call(v_launch.val, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.add(
            @bridge.value("往期选展 · "),
            @bridge.get(v_work, "title"),
          ),
        ])
        |> ignore
        @bridge.put(
          v_launch.val,
          "title",
          @bridge.invoke(v_work_caption.val, [v_group, v_work]),
        )
        |> ignore
        @bridge.put(v_title.val, "textContent", @bridge.get(v_work, "title"))
        |> ignore
        @bridge.put(
          v_caption.val,
          "textContent",
          @bridge.get(v_launch.val, "title"),
        )
        |> ignore
        @bridge.call(v_dialog.val, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.get(v_work, "title"),
        ])
        |> ignore
        @bridge.put(v_photo.val, "alt", @bridge.get(v_work, "title")) |> ignore
        @bridge.invoke(v_update_pin.val, []) |> ignore
        @bridge.put(
          v_thumb.val,
          "src",
          @bridge.add(@bridge.value("/disp/"), @bridge.get(v_work, "thumb")),
        )
        |> ignore
        if @bridge.truth(@bridge.get(v_dialog.val, "open")) {
          @bridge.put(
            v_photo.val,
            "src",
            @bridge.add(@bridge.value("/disp/"), @bridge.get(v_work, "full")),
          )
          |> ignore
        }
        @bridge.missing
      })
      let v_scope : @bridge.V = @bridge.and_then(
        @bridge.get(@bridge.global("globalThis"), "location"),
        () => {
          @bridge.checked_invoke(v_shop_scope.val, [
            @bridge.get(@bridge.global("location"), "href"),
          ])
        },
      )
      if @bridge.truth(v_scope) {
        return @bridge.checked_invoke(v_venue_preview.val, [v_frame, v_scope])
      }
      let group_17350 : @bridge.V = {
        let check_0 = v_catalog
        if @bridge.truth(check_0) {
          check_0
        } else {
          @bridge.resolve(
            @bridge.invoke(@bridge.get(bindings, "load"), [
              @bridge.get(
                @bridge.checked_construct(@bridge.global("URL"), [
                  @bridge.value("coffee-archive.js"),
                  @bridge.get(@bridge.get(bindings, "meta"), "url"),
                ]),
                "href",
              ),
            ]),
          )
        }
      }
      let v_award_groups : @bridge.V = @bridge.get(group_17350, "awardGroups")
      v_work_caption.val = @bridge.get(group_17350, "workCaption")
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_frame, "isConnected"))),
        ) {
        return @bridge.missing
      }
      v_works.val = @bridge.checked_call(v_award_groups, "flatMap", [
        @bridge.value((v_group : @bridge.V) => {
          @bridge.call(@bridge.get(v_group, "works"), "map", [
            @bridge.value((v_work : @bridge.V) => {
              @bridge.object([("group", v_group), ("work", v_work)])
            }),
          ])
        }),
      ])
      if @bridge.truth(
          @bridge.value(!@bridge.truth(@bridge.get(v_works.val, "length"))),
        ) {
        return @bridge.missing
      }
      let v_key : @bridge.V = @bridge.value("town-public-window")
      let mut v_saved : @bridge.V = @bridge.value("")
      match
        @bridge.attempt(() => {
          ({
            v_saved = @bridge.alternative(
              @bridge.call(@bridge.global("localStorage"), "getItem", [v_key]),
              () => @bridge.value(""),
            )
            v_saved
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      v_current.val = @bridge.checked_invoke(v_archive_choice.val, [
        v_works.val,
        v_saved,
        @bridge.checked_call(@bridge.global("Date"), "now", []),
      ])
      let v_create : @bridge.V = @bridge.value((
        v_tag : @bridge.V,
        v_cls : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_label : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value("")
        })
        let v_el : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [v_tag],
        )
        @bridge.put(v_el, "className", v_cls) |> ignore
        @bridge.put(v_el, "textContent", v_label) |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_tag, @bridge.value("button"))),
          ) {
          @bridge.put(v_el, "type", @bridge.value("button")) |> ignore
        }
        return v_el
      })
      v_launch.val = @bridge.checked_invoke(v_create, [
        @bridge.value("button"),
        @bridge.value("street-art-preview"),
      ])
      v_thumb.val = @bridge.checked_invoke(v_create, [
        @bridge.value("img"),
        @bridge.value(""),
      ])
      @bridge.put(v_thumb.val, "alt", @bridge.value("")) |> ignore
      @bridge.put(v_thumb.val, "decoding", @bridge.value("async")) |> ignore
      v_name.val = @bridge.checked_invoke(v_create, [
        @bridge.value("span"),
        @bridge.value(""),
      ])
      @bridge.checked_call(v_launch.val, "append", [v_thumb.val, v_name.val])
      |> ignore
      v_dialog.val = @bridge.checked_invoke(v_create, [
        @bridge.value("dialog"),
        @bridge.value("street-shop street-gallery"),
      ])
      let v_head : @bridge.V = @bridge.checked_invoke(v_create, [
        @bridge.value("header"),
        @bridge.value("nh-header"),
      ])
      v_title.val = @bridge.checked_invoke(v_create, [
        @bridge.value("h2"),
        @bridge.value(""),
      ])
      let v_close : @bridge.V = @bridge.checked_invoke(v_create, [
        @bridge.value("button"),
        @bridge.value("town-ui-icon-button"),
        @bridge.value("×"),
      ])
      @bridge.checked_call(v_close, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("回到街区"),
      ])
      |> ignore
      @bridge.put(v_close, "title", @bridge.value("回到街区")) |> ignore
      v_photo.val = @bridge.checked_invoke(v_create, [
        @bridge.value("img"),
        @bridge.value("street-gallery-image"),
      ])
      v_caption.val = @bridge.checked_invoke(v_create, [
        @bridge.value("p"),
        @bridge.value(""),
      ])
      let v_actions : @bridge.V = @bridge.checked_invoke(v_create, [
        @bridge.value("div"),
        @bridge.value("nh-actions"),
      ])
      let v_keep : @bridge.V = @bridge.checked_invoke(v_create, [
        @bridge.value("button"),
        @bridge.value("nh-button"),
      ])
      let v_next : @bridge.V = @bridge.checked_invoke(v_create, [
        @bridge.value("button"),
        @bridge.value("nh-button nh-button-primary"),
        @bridge.value("下一幅"),
      ])
      @bridge.checked_call(v_head, "append", [v_title.val, v_close]) |> ignore
      @bridge.checked_call(v_actions, "append", [v_keep, v_next]) |> ignore
      @bridge.put(
        v_next,
        "hidden",
        @bridge.value(
          @bridge.compare(
            @bridge.get(v_works.val, "length"),
            @bridge.value(2),
            "<",
          ),
        ),
      )
      |> ignore
      @bridge.checked_call(v_dialog.val, "append", [
        v_head,
        v_photo.val,
        v_caption.val,
        v_actions,
      ])
      |> ignore
      v_update_pin.val = @bridge.value(() => {
        @bridge.put(
          v_keep,
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  v_saved,
                  @bridge.get(@bridge.get(v_current.val, "work"), "thumb"),
                ),
              ),
            ) {
            @bridge.value("取消保留")
          } else {
            @bridge.value("留在橱窗")
          },
        )
        |> ignore
        @bridge.call(v_keep, "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.invoke(@bridge.global("String"), [
            @bridge.value(
              @bridge.equal(
                v_saved,
                @bridge.get(@bridge.get(v_current.val, "work"), "thumb"),
              ),
            ),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
      @bridge.put(v_launch.val, "hidden", @bridge.value(true)) |> ignore
      @bridge.put(
        v_thumb.val,
        "onload",
        @bridge.value(() => {
          @bridge.put(v_launch.val, "hidden", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        v_thumb.val,
        "onerror",
        @bridge.value(() => {
          @bridge.put(v_launch.val, "hidden", @bridge.value(true)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        v_photo.val,
        "onerror",
        @bridge.value(() => {
          @bridge.put(v_photo.val, "hidden", @bridge.value(true)) |> ignore
          @bridge.put(
            v_caption.val,
            "textContent",
            @bridge.value("作品暂时无法查看"),
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        v_photo.val,
        "onload",
        @bridge.value(() => {
          @bridge.put(v_photo.val, "hidden", @bridge.value(false)) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        v_launch.val,
        "onclick",
        @bridge.value(() => {
          @bridge.call(v_dialog.val, "showModal", []) |> ignore
          @bridge.put(
            v_photo.val,
            "src",
            @bridge.add(
              @bridge.value("/disp/"),
              @bridge.get(@bridge.get(v_current.val, "work"), "full"),
            ),
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        v_close,
        "onclick",
        @bridge.value(() => @bridge.call(v_dialog.val, "close", [])),
      )
      |> ignore
      @bridge.put(
        v_dialog.val,
        "onclose",
        @bridge.value(() => {
          @bridge.call(v_photo.val, "removeAttribute", [@bridge.value("src")])
          |> ignore
          @bridge.invoke(v_select.val, [
            @bridge.invoke(v_archive_choice.val, [
              v_works.val,
              v_saved,
              @bridge.call(@bridge.global("Date"), "now", []),
            ]),
          ])
          |> ignore
          @bridge.call(v_launch.val, "focus", [
            @bridge.object([("preventScroll", @bridge.value(true))]),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        v_keep,
        "onclick",
        @bridge.value(() => {
          let v_target : @bridge.V = if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  v_saved,
                  @bridge.get(@bridge.get(v_current.val, "work"), "thumb"),
                ),
              ),
            ) {
            @bridge.value("")
          } else {
            @bridge.get(@bridge.get(v_current.val, "work"), "thumb")
          }
          match
            @bridge.attempt(() => {
              if @bridge.truth(v_target) {
                @bridge.call(@bridge.global("localStorage"), "setItem", [
                  v_key, v_target,
                ])
                |> ignore
              } else {
                @bridge.call(@bridge.global("localStorage"), "removeItem", [
                  v_key,
                ])
                |> ignore
              }
              ({
                v_saved = v_target
                v_saved
              })
              |> ignore
              @bridge.invoke(v_update_pin.val, []) |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => {
              @bridge.put(
                v_keep,
                "textContent",
                @bridge.value("本机无法保留"),
              )
              |> ignore
              @bridge.put(v_keep, "disabled", @bridge.value(true)) |> ignore
            }
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        v_next,
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_select.val, [
            @bridge.get(
              v_works.val,
              @bridge.text(
                @bridge.value(
                  @bridge.number(
                    @bridge.add(
                      @bridge.call(v_works.val, "indexOf", [v_current.val]),
                      @bridge.value(1),
                    ),
                  ) %
                  @bridge.number(@bridge.get(v_works.val, "length")),
                ),
              ),
            ),
          ])
        }),
      )
      |> ignore
      @bridge.checked_call(v_frame, "replaceChildren", [
        v_launch.val,
        v_dialog.val,
      ])
      |> ignore
      @bridge.checked_invoke(v_select.val, [v_current.val]) |> ignore
      @bridge.missing
    })
  })
  v_channel_name.val = @bridge.object([
    ("street-cafe", @bridge.value("咖啡亭")),
    ("display-qr", @bridge.value("大屏扫码")),
    ("display-direct", @bridge.value("大屏直达")),
    ("activity-direct", @bridge.value("直接访问")),
    ("work-share", @bridge.value("作品分享")),
    ("merchant", @bridge.value("店方链接")),
  ])
  @bridge.object([
    ("creationPhase", v_creation_phase.val),
    ("coffeeEntry", v_coffee_entry.val),
    ("watchCoffee", v_watch_coffee.val),
    ("visitLinks", v_visit_links.val),
    ("watchVenue", v_watch_venue.val),
    ("showVisit", v_show_visit.val),
    ("shopArtwork", v_shop_artwork.val),
    ("connectShop", v_connect_shop.val),
    ("currentRound", v_current_round.val),
    ("shopScope", v_shop_scope.val),
    ("publicEndpoint", v_public_endpoint.val),
    ("shopRound", v_shop_round.val),
    ("resolveRound", v_resolve_round.val),
    ("shopCode", v_shop_code.val),
    ("exhibitedWorks", v_exhibited_works.val),
    ("showExhibit", v_show_exhibit.val),
    ("previousActivity", v_previous_activity.val),
    ("recapSuggestion", v_recap_suggestion.val),
    ("launchAvailability", v_launch_availability.val),
    ("renewalSource", v_renewal_source.val),
    ("recapLines", v_recap_lines.val),
    ("archiveChoice", v_archive_choice.val),
    ("streetWindow", v_street_window.val),
  ])
}
