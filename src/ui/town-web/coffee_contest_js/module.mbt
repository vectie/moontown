///|
/// src/ui/rabbita-town/coffee-contest.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_generation_prompt : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_stale_snapshot : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_personal_works : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_creative_endpoint : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_voting_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_generation_credits : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_original_image : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_job_labels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_entry_labels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_generation_status : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_prize_labels : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_csv_cell : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_label_png : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_init : Ref[@bridge.V] = Ref(@bridge.missing)
  v_generation_prompt.val = @bridge.value((
    v_value : @bridge.V,
    v_event : @bridge.V,
  ) => {
    return @bridge.alternative(@bridge.call(v_value, "trim", []), () => {
      @bridge.get(
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "creationGuide"), [v_event]),
            "prompts",
          ),
          @bridge.text(@bridge.value(0)),
        ),
        @bridge.text(@bridge.value(1)),
      )
    })
  })
  v_stale_snapshot.val = @bridge.value((
    v_previous : @bridge.V,
    v_next : @bridge.V,
    v_actor : @bridge.V,
  ) => {
    return @bridge.invoke(@bridge.global("Boolean"), [
      @bridge.and_then(
        @bridge.and_then(
          @bridge.and_then(v_previous, () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_next, "event"), "id"),
                @bridge.get(@bridge.get(v_previous, "event"), "id"),
              ),
            )
          }),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(v_next, "viewer"), "account_id"),
                v_actor,
              ),
            )
          },
        ),
        () => {
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_next, "revision"),
              @bridge.get(v_previous, "revision"),
              "<",
            ),
          )
        },
      ),
    ])
  })
  v_personal_works.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.alternative(@bridge.get(v_value, "generations"), () => {
            @bridge.list([])
          }),
          "filter",
          [
            @bridge.value((v_job : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_job, "state"),
                  @bridge.value("completed"),
                ),
              )
            }),
          ],
        ),
        "toReversed",
        [],
      ),
      "map",
      [
        @bridge.value((v_job : @bridge.V) => {
          @bridge.object([
            ("job", v_job),
            (
              "entry",
              @bridge.call(
                @bridge.call(
                  @bridge.alternative(@bridge.get(v_value, "entries"), () => {
                    @bridge.list([])
                  }),
                  "toReversed",
                  [],
                ),
                "find",
                [
                  @bridge.value((v_entry : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_entry, "generation_id"),
                        @bridge.get(v_job, "id"),
                      ),
                    )
                  }),
                ],
              ),
            ),
          ])
        }),
      ],
    )
  })
  v_creative_endpoint.val = @bridge.value((v_href : @bridge.V) => {
    let v_page : @bridge.V = @bridge.construct(@bridge.global("URL"), [v_href])
    let v_id : @bridge.V = @bridge.call(
      @bridge.get(v_page, "searchParams"),
      "get",
      [@bridge.value("activity")],
    )
    if @bridge.truth(@bridge.value(@bridge.equal(v_id, @bridge.null_value))) {
      return @bridge.construct(@bridge.global("URL"), [
        @bridge.value("./api/creative/"),
        v_page,
      ])
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^[A-Za-z0-9_-]{1,128}$"),
                @bridge.value(""),
              ]),
              "test",
              [v_id],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value(
            "活动链接无效，请从活动列表重新打开。",
          ),
        ]),
      )
    }
    return @bridge.construct(@bridge.global("URL"), [
      @bridge.value(
        "./api/activities/" +
        @bridge.text(
          @bridge.invoke(@bridge.global("encodeURIComponent"), [v_id]),
        ) +
        "/",
      ),
      v_page,
    ])
  })
  v_voting_rows.val = @bridge.value((v_value : @bridge.V) => {
    let v_gallery : Ref[@bridge.V] = Ref(@bridge.missing)
    v_gallery.val = @bridge.construct(@bridge.global("Map"), [
      @bridge.call(
        @bridge.alternative(@bridge.get(v_value, "gallery"), () => {
          @bridge.list([])
        }),
        "map",
        [
          @bridge.value((v_entry : @bridge.V) => {
            @bridge.list([@bridge.get(v_entry, "id"), v_entry])
          }),
        ],
      ),
    ])
    return @bridge.call(
      @bridge.call(
        @bridge.call(
          @bridge.alternative(
            @bridge.get(@bridge.get(v_value, "voting"), "counts"),
            () => @bridge.list([]),
          ),
          "filter",
          [@bridge.value((v_row : @bridge.V) => @bridge.get(v_row, "eligible"))],
        ),
        "map",
        [
          @bridge.value((v_row : @bridge.V) => {
            let object_1574 = @bridge.object([])
            @bridge.call(@bridge.global("Object"), "assign", [
              object_1574, v_row,
            ])
            |> ignore
            @bridge.put(
              object_1574,
              "title",
              @bridge.alternative(
                @bridge.get(
                  @bridge.call(v_gallery.val, "get", [
                    @bridge.get(v_row, "entry_id"),
                  ]),
                  "title",
                ),
                () => @bridge.value("作品已撤回"),
              ),
            )
            |> ignore
            @bridge.put(
              object_1574,
              "display_name",
              @bridge.alternative(
                @bridge.get(
                  @bridge.call(v_gallery.val, "get", [
                    @bridge.get(v_row, "entry_id"),
                  ]),
                  "display_name",
                ),
                () => @bridge.value(""),
              ),
            )
            |> ignore
            object_1574
          }),
        ],
      ),
      "sort",
      [
        @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
          @bridge.alternative(
            @bridge.value(
              @bridge.number(@bridge.get(v_a, "rank")) -
              @bridge.number(@bridge.get(v_b, "rank")),
            ),
            () => {
              @bridge.call(@bridge.get(v_a, "entry_id"), "localeCompare", [
                @bridge.get(v_b, "entry_id"),
              ])
            },
          )
        }),
      ],
    )
  })
  v_generation_credits.val = @bridge.value((
    v_value : @bridge.V,
    v_signed_in : @bridge.V,
  ) => {
    let v_remaining : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.and_then(v_signed_in, () => {
          @bridge.method_if(@bridge.get(v_value, "generations"), "some", [
            @bridge.value((v_job : @bridge.V) => {
              @bridge.call(
                @bridge.list([
                  @bridge.value("queued"),
                  @bridge.value("running"),
                  @bridge.value("needs_reconcile"),
                ]),
                "includes",
                [@bridge.get(v_job, "state")],
              )
            }),
          ])
        }),
      ) {
      return @bridge.value("")
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_value, "event_remaining"),
            @bridge.value(0),
          ),
        ),
      ) {
      return @bridge.value(
        "本期生成名额已用完 · 已生成图片仍可投稿",
      )
    }
    let v_personal : @bridge.V = if @bridge.truth(
        @bridge.alternative(v_signed_in, () => {
          @bridge.get(@bridge.get(v_value, "viewer"), "guest_id")
        }),
      ) {
      @bridge.get(v_value, "remaining")
    } else {
      @bridge.get(@bridge.get(v_value, "event"), "participant_quota")
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.global("Number"), "isFinite", [v_personal]),
          ),
        ),
      ) {
      return @bridge.value("")
    }
    v_remaining.val = if @bridge.truth(
        @bridge.call(@bridge.global("Number"), "isFinite", [
          @bridge.get(v_value, "event_remaining"),
        ]),
      ) {
      @bridge.call(@bridge.global("Math"), "min", [
        v_personal,
        @bridge.get(v_value, "event_remaining"),
      ])
    } else {
      v_personal
    }
    return if @bridge.truth(v_signed_in) {
      @bridge.value(
        "本期还可生成 " +
        @bridge.text(v_remaining.val) +
        " 张 · 投稿前仅自己可见",
      )
    } else {
      @bridge.value(
        "本期最多可生成 " +
        @bridge.text(v_remaining.val) +
        " 张 · 投稿前仅自己可见",
      )
    }
  })
  v_original_image.val = @bridge.value((
    v_path : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    v_signal : @bridge.V,
  ) => {
    @bridge.promise(() => {
      let v_fetcher : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.global("fetch")
      })
      let v_on_retry : @bridge.V = @bridge.defaulted(arg_2, () => {
        @bridge.value(() => @bridge.missing)
      })
      {
        let mut v_attempt : @bridge.V = @bridge.value(0)
        let mut first_2437 = true
        while true {
          if first_2437 {
            first_2437 = false
          } else {
            ({
              let prior = v_attempt
              ({
                v_attempt = @bridge.add(v_attempt, @bridge.value(1))
                v_attempt
              })
              |> ignore
              prior
            })
            |> ignore
          }
          if !@bridge.truth(
              @bridge.value(@bridge.compare(v_attempt, @bridge.value(2), "<")),
            ) {
            break
          }
          let v_abort : Ref[@bridge.V] = Ref(@bridge.missing)
          if @bridge.truth(@bridge.get(v_signal, "aborted")) {
            return @bridge.invalid(
              @bridge.checked_construct(@bridge.global("DOMException"), [
                @bridge.value("请求已取消"),
                @bridge.value("AbortError"),
              ]),
            )
          }
          let v_controller : @bridge.V = @bridge.checked_construct(
            @bridge.global("AbortController"),
            [],
          )
          v_abort.val = @bridge.value(() => {
            @bridge.call(v_controller, "abort", [])
          })
          @bridge.checked_method_if(v_signal, "addEventListener", [
            @bridge.value("abort"),
            v_abort.val,
            @bridge.object([("once", @bridge.value(true))]),
          ])
          |> ignore
          let v_timeout : @bridge.V = @bridge.checked_invoke(
            @bridge.global("setTimeout"),
            [v_abort.val, @bridge.value(12000)],
          )
          defer {
            @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timeout])
            |> ignore
            @bridge.checked_method_if(v_signal, "removeEventListener", [
              @bridge.value("abort"),
              v_abort.val,
            ])
            |> ignore
          }
          match
            @bridge.attempt_async(() => {
              let v_blob : Ref[@bridge.V] = Ref(@bridge.missing)
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_fetcher, [
                  v_path,
                  @bridge.object([
                    ("credentials", @bridge.value("same-origin")),
                    ("cache", @bridge.value("no-store")),
                    ("signal", @bridge.get(v_controller, "signal")),
                  ]),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                ) {
                let v_error : @bridge.V = @bridge.checked_construct(
                  @bridge.global("Error"),
                  [@bridge.value("原图暂不可用")],
                )
                @bridge.put(
                  v_error,
                  "status",
                  @bridge.get(v_response, "status"),
                )
                |> ignore
                return Some(@bridge.invalid(v_error))
              }
              v_blob.val = @bridge.resolve(
                @bridge.checked_call(v_response, "blob", []),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.compare(
                        @bridge.get(v_blob.val, "size"),
                        @bridge.value(32),
                        "<",
                      ),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_blob.val, "size"),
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
                let v_error : @bridge.V = @bridge.checked_construct(
                  @bridge.global("Error"),
                  [@bridge.value("原图数据不完整")],
                )
                @bridge.put(v_error, "status", @bridge.value(422)) |> ignore
                return Some(@bridge.invalid(v_error))
              }
              return Some(v_blob.val)
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.alternative(@bridge.get(v_signal, "aborted"), () =>
                      v_attempt),
                    () => {
                      @bridge.and_then(@bridge.get(v_error, "status"), () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_error, "status"),
                            @bridge.value(500),
                            "<",
                          ),
                        )
                      })
                    },
                  ),
                ) {
                return @bridge.invalid(v_error)
              }
              @bridge.checked_invoke(v_on_retry, []) |> ignore
              @bridge.resolve(
                @bridge.checked_construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V) => {
                    @bridge.invoke(@bridge.global("setTimeout"), [
                      v_resolve,
                      @bridge.add(
                        @bridge.value(250),
                        @bridge.value(
                          @bridge.number(
                            @bridge.call(@bridge.global("Math"), "random", []),
                          ) *
                          @bridge.number(@bridge.value(250)),
                        ),
                      ),
                    ])
                  }),
                ]),
              )
              |> ignore
            }
          }
        }
      }
      @bridge.missing
    })
  })
  v_generation_status.val = @bridge.value((
    v_job : @bridge.V,
    v_now : @bridge.V,
    v_activity : @bridge.V,
  ) => {
    let v_ahead : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(@bridge.value(!@bridge.truth(v_job))) {
      return @bridge.value("")
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("queued"), @bridge.value("running")]),
                "includes",
                [@bridge.get(v_job, "state")],
              ),
            ),
          ),
          () => @bridge.value(!@bridge.truth(@bridge.get(v_job, "queue"))),
        ),
      ) {
      return @bridge.alternative(
        @bridge.get(v_job_labels.val, @bridge.text(@bridge.get(v_job, "state"))),
        () => @bridge.value(""),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_activity, "generation_allowed"),
            @bridge.value(false),
          ),
        ),
      ) {
      return @bridge.value(
        "活动暂不可生成，排队进度等待主办确认。",
      )
    }
    let v_q : @bridge.V = @bridge.get(v_job, "queue")
    v_ahead.val = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.alternative(
        @bridge.invoke(@bridge.global("Number"), [@bridge.get(v_q, "ahead")]),
        () => @bridge.value(0),
      ),
    ])
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_q, "status"), @bridge.value("blocked")),
        ),
      ) {
      return if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_q, "reason"), @bridge.value("closed")),
          ),
        ) {
        @bridge.value("本期已截止，排队任务正在结算。")
      } else {
        @bridge.value("队列暂时暂停，等待主办核对。")
      }
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_q, "status"), @bridge.value("delayed")),
        ),
      ) {
      return if @bridge.truth(
          @bridge.value(
            @bridge.equal(@bridge.get(v_job, "state"), @bridge.value("running")),
          ),
        ) {
        @bridge.value(
          "还在生成，已超过预计时间。离开页面也不会丢失任务。",
        )
      } else {
        @bridge.value(
          "前面还有 " +
          @bridge.text(v_ahead.val) +
          " 人，当前生成比预计久一些。",
        )
      }
    }
    let v_time : @bridge.V = if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.equal(@bridge.get(v_job, "state"), @bridge.value("running")),
          ),
          () => @bridge.value(@bridge.equal(v_ahead.val, @bridge.value(0))),
        ),
      ) {
      @bridge.get(v_q, "estimated_ready_ms")
    } else {
      @bridge.get(v_q, "estimated_start_ms")
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(@bridge.loose_equal(v_time, @bridge.null_value)),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isFinite", [
                  @bridge.invoke(@bridge.global("Number"), [v_time]),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.get(
        v_job_labels.val,
        @bridge.text(@bridge.get(v_job, "state")),
      )
    }
    let v_seconds : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "ceil", [
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.invoke(@bridge.global("Number"), [v_time])) -
              @bridge.number(v_now),
            ),
          ) /
          @bridge.number(@bridge.value(1000)),
        ),
      ]),
    ])
    let v_duration : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.compare(v_seconds, @bridge.value(60), ">=")),
      ) {
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(@bridge.global("Math"), "ceil", [
            @bridge.value(
              @bridge.number(v_seconds) / @bridge.number(@bridge.value(60)),
            ),
          ]),
        ) +
        " 分钟",
      )
    } else {
      @bridge.value(
        "" +
        @bridge.text(
          @bridge.call(@bridge.global("Math"), "max", [
            @bridge.value(5),
            @bridge.value(
              @bridge.number(
                @bridge.call(@bridge.global("Math"), "ceil", [
                  @bridge.value(
                    @bridge.number(v_seconds) / @bridge.number(@bridge.value(5)),
                  ),
                ]),
              ) *
              @bridge.number(@bridge.value(5)),
            ),
          ]),
        ) +
        " 秒",
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(@bridge.get(v_job, "state"), @bridge.value("running")),
        ),
      ) {
      return if @bridge.truth(
          @bridge.value(@bridge.equal(v_seconds, @bridge.value(0))),
        ) {
        @bridge.value("正在收尾，请稍等。")
      } else {
        @bridge.value(
          "正在生成 · 预计还需约 " + @bridge.text(v_duration) + "",
        )
      }
    }
    return if @bridge.truth(v_ahead.val) {
      @bridge.value(
        "前面还有 " +
        @bridge.text(v_ahead.val) +
        " 人 · 预计约 " +
        @bridge.text(v_duration) +
        "开始",
      )
    } else {
      @bridge.value(
        "马上轮到你 · 预计约 " + @bridge.text(v_duration) + "完成",
      )
    }
  })
  v_csv_cell.val = @bridge.value((v_value : @bridge.V) => {
    let v_text : @bridge.V = @bridge.invoke(@bridge.global("String"), [
      @bridge.or_else(v_value, () => @bridge.value("")),
    ])
    return @bridge.value(
      "\"" +
      @bridge.text(
        @bridge.add(
          if @bridge.truth(
              @bridge.call(
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("^[\\s]*[=+@\\-\\t\\r]"),
                  @bridge.value(""),
                ]),
                "test",
                [v_text],
              ),
            ) {
            @bridge.value("'")
          } else {
            @bridge.value("")
          },
          @bridge.call(v_text, "replaceAll", [
            @bridge.value("\""),
            @bridge.value("\"\""),
          ]),
        ),
      ) +
      "\"",
    )
  })
  v_label_png.val = @bridge.value((v_bytes : @bridge.V, arg_1 : @bridge.V) => {
    let v_produce_id : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value("")
    })
    let v_signature : @bridge.V = @bridge.list([
      @bridge.value(137),
      @bridge.value(80),
      @bridge.value(78),
      @bridge.value(71),
      @bridge.value(13),
      @bridge.value(10),
      @bridge.value(26),
      @bridge.value(10),
    ])
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_bytes, "length"),
              @bridge.value(20),
              "<",
            ),
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_signature, "every", [
                  @bridge.value((v_n : @bridge.V, v_i : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_bytes, @bridge.text(v_i)),
                        v_n,
                      ),
                    )
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("图片格式不可用"),
        ]),
      )
    }
    let v_payload : @bridge.V = @bridge.call(
      @bridge.construct(@bridge.global("TextEncoder"), []),
      "encode",
      [
        @bridge.add(
          @bridge.value("AIGC\u{0000}"),
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("Label", @bridge.value("1")),
              ("ContentProducer", @bridge.value("LunaNexa")),
              ("ProduceID", v_produce_id),
              ("ContentPropagator", @bridge.value("MoonTown")),
              ("PropagateID", v_produce_id),
            ]),
          ]),
        ),
      ],
    )
    let v_chunk : @bridge.V = @bridge.construct(@bridge.global("Uint8Array"), [
      @bridge.add(@bridge.get(v_payload, "length"), @bridge.value(12)),
    ])
    @bridge.call(
      @bridge.construct(@bridge.global("DataView"), [
        @bridge.get(v_chunk, "buffer"),
      ]),
      "setUint32",
      [@bridge.value(0), @bridge.get(v_payload, "length")],
    )
    |> ignore
    @bridge.call(v_chunk, "set", [
      @bridge.list([
        @bridge.value(116),
        @bridge.value(69),
        @bridge.value(88),
        @bridge.value(116),
      ]),
      @bridge.value(4),
    ])
    |> ignore
    @bridge.call(v_chunk, "set", [v_payload, @bridge.value(8)]) |> ignore
    let mut v_crc : @bridge.V = @bridge.value(4294967295.0)
    for
      item_5829 in @bridge.entries(
        @bridge.call(v_chunk, "subarray", [
          @bridge.value(4),
          @bridge.value(-@bridge.number(@bridge.value(4))),
        ]),
      ) {
      let v_byte : @bridge.V = item_5829
      ({
        v_crc = @bridge.bit_xor(v_crc, v_byte)
        v_crc
      })
      |> ignore
      let mut v_bit : @bridge.V = @bridge.value(0)
      let mut first_5894 = true
      while true {
        if first_5894 {
          first_5894 = false
        } else {
          ({
            let prior = v_bit
            ({
              v_bit = @bridge.add(v_bit, @bridge.value(1))
              v_bit
            })
            |> ignore
            prior
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_bit, @bridge.value(8), "<")),
          ) {
          break
        }
        ({
          v_crc = @bridge.bit_xor(
            @bridge.unsigned_shift(v_crc, @bridge.value(1)),
            if @bridge.truth(@bridge.bit_and(v_crc, @bridge.value(1))) {
              @bridge.value(3988292384.0)
            } else {
              @bridge.value(0)
            },
          )
          v_crc
        })
        |> ignore
      }
    }
    @bridge.call(
      @bridge.construct(@bridge.global("DataView"), [
        @bridge.get(v_chunk, "buffer"),
      ]),
      "setUint32",
      [
        @bridge.value(
          @bridge.number(@bridge.get(v_chunk, "length")) -
          @bridge.number(@bridge.value(4)),
        ),
        @bridge.unsigned_shift(
          @bridge.bit_xor(v_crc, @bridge.value(4294967295.0)),
          @bridge.value(0),
        ),
      ],
    )
    |> ignore
    let v_offset : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_bytes, "length")) -
      @bridge.number(@bridge.value(12)),
    )
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.call(
              @bridge.global("String"),
              "fromCharCode",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.call(v_bytes, "subarray", [
                    @bridge.add(v_offset, @bridge.value(4)),
                    @bridge.add(v_offset, @bridge.value(8)),
                  ]),
                ]),
              ]),
            ),
            @bridge.value("IEND"),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("图片数据不完整"),
        ]),
      )
    }
    let v_result : @bridge.V = @bridge.construct(@bridge.global("Uint8Array"), [
      @bridge.add(
        @bridge.get(v_bytes, "length"),
        @bridge.get(v_chunk, "length"),
      ),
    ])
    @bridge.call(v_result, "set", [
      @bridge.call(v_bytes, "subarray", [@bridge.value(0), v_offset]),
    ])
    |> ignore
    @bridge.call(v_result, "set", [v_chunk, v_offset]) |> ignore
    @bridge.call(v_result, "set", [
      @bridge.call(v_bytes, "subarray", [v_offset]),
      @bridge.add(v_offset, @bridge.get(v_chunk, "length")),
    ])
    |> ignore
    return v_result
  })
  v_init.val = @bridge.value(() => {
    @bridge.promise(() => {
      let v_scope : Ref[@bridge.V] = Ref(@bridge.missing)
      let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_endpoint : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_state : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_actor : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_pending_intent : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_writing : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_refreshing : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_timer : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_clock_offset : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_review_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_review_returns : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_review_key : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_voting_dirty : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_follow_generation : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_identity_epoch : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_ranking_key : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_history_key : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_refresh_error : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_artwork_request : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_artwork_url : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_artwork_controller : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_download_controller : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_artwork_return : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_disqualify_entry : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_draft_owner : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_after_auth : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_upload_draft : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_own_wall_key : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_wall : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_title_job : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_title_auto : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_presentation_key : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_draft_event_id : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_drafts : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_current_draft : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_save_draft : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_restore_draft : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_params : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_origin : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_fit_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_claim : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_sharing : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_shared_target_handled : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_landing_handled : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_show_personal_progress : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_land : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_shared_target : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_auth : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_notice : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_active : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_open : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_history_request : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_clear_history : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_clear_private : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_request : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_load_artwork : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_open_artwork : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_image : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_show_wall : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render_history : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render_own_wall : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render_voting : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_renewal_key : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_clear_renewal : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_sync_renewal : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render_host_controls : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_render_host : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_focus_next_review : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_refresh : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_perform : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_open_submission : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_send_upload : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_reveal_details_target : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_save_blob : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_poll : Ref[@bridge.V] = Ref(@bridge.missing)
      v_current_draft.val = @bridge.value(() => {
        return @bridge.object([
          (
            "prompt",
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("prompt")]),
              "value",
            ),
          ),
          ("selected", v_selected.val),
          ("pendingIntent", v_pending_intent.val),
          ("following", v_follow_generation.val),
          (
            "title",
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("entry-title")]),
              "value",
            ),
          ),
          (
            "name",
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("display-name")]),
              "value",
            ),
          ),
          ("titleJob", v_title_job.val),
          ("titleAuto", v_title_auto.val),
        ])
      })
      v_save_draft.val = @bridge.value(() => {
        if @bridge.truth(v_draft_event_id.val) {
          @bridge.call(v_drafts.val, "write", [
            v_draft_owner.val,
            @bridge.invoke(v_current_draft.val, []),
          ])
          |> ignore
        }
        @bridge.missing
      })
      v_restore_draft.val = @bridge.value((
        v_owner : @bridge.V,
        v_inherited : @bridge.V,
      ) => {
        @bridge.promise(() => {
          let v_value : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_epoch : @bridge.V = v_identity_epoch.val
          let v_prompt_before : @bridge.V = @bridge.get(
            @bridge.checked_invoke(v__dollar.val, [@bridge.value("prompt")]),
            "value",
          )
          v_value.val = {
            let check_0 = v_inherited
            if @bridge.truth(check_0) {
              check_0
            } else {
              @bridge.resolve(
                @bridge.checked_call(v_drafts.val, "read", [v_owner]),
              )
            }
          }
          if @bridge.truth(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.value(!@bridge.equal(v_owner, v_draft_owner.val)),
                  () => {
                    @bridge.value(!@bridge.equal(v_epoch, v_identity_epoch.val))
                  },
                ),
                () => {
                  @bridge.and_then(@bridge.value(!@bridge.truth(v_inherited)), () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.checked_invoke(v__dollar.val, [
                            @bridge.value("prompt"),
                          ]),
                          "value",
                        ),
                        v_prompt_before,
                      ),
                    )
                  })
                },
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(v_value.val) {
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [@bridge.value("prompt")]),
              "value",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.kind(@bridge.get(v_value.val, "prompt")),
                      ),
                      @bridge.value("string"),
                    ),
                  ),
                ) {
                @bridge.checked_call(
                  @bridge.get(v_value.val, "prompt"),
                  "slice",
                  [@bridge.value(0), @bridge.value(2000)],
                )
              } else {
                @bridge.value("")
              },
            )
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("prompt-count"),
              ]),
              "textContent",
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(
                    @bridge.get(
                      @bridge.checked_invoke(v__dollar.val, [
                        @bridge.value("prompt"),
                      ]),
                      "value",
                    ),
                    "length",
                  ),
                ) +
                " / 2000",
              ),
            )
            |> ignore
            @bridge.checked_call(
              @bridge.checked_call(
                @bridge.global("document"),
                "querySelectorAll",
                [@bridge.value("[data-prompt]")],
              ),
              "forEach",
              [
                @bridge.value((v_button : @bridge.V) => {
                  @bridge.call(v_button, "setAttribute", [
                    @bridge.value("aria-pressed"),
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_button, "dataset"),
                            "prompt",
                          ),
                          @bridge.get(
                            @bridge.invoke(v__dollar.val, [
                              @bridge.value("prompt"),
                            ]),
                            "value",
                          ),
                        ),
                      ),
                    ]),
                  ])
                }),
              ],
            )
            |> ignore
            ({
              v_selected.val = if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(
                        @bridge.kind(@bridge.get(v_value.val, "selected")),
                      ),
                      @bridge.value("string"),
                    ),
                  ),
                ) {
                @bridge.get(v_value.val, "selected")
              } else {
                @bridge.value("")
              }
              v_selected.val
            })
            |> ignore
            ({
              v_pending_intent.val = @bridge.alternative(
                @bridge.get(v_value.val, "pendingIntent"),
                () => @bridge.null_value,
              )
              v_pending_intent.val
            })
            |> ignore
            ({
              v_follow_generation.val = @bridge.checked_invoke(
                @bridge.global("Boolean"),
                [@bridge.get(v_value.val, "following")],
              )
              v_follow_generation.val
            })
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("entry-title"),
              ]),
              "value",
              @bridge.alternative(@bridge.get(v_value.val, "title"), () => {
                @bridge.value("")
              }),
            )
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("display-name"),
              ]),
              "value",
              @bridge.alternative(@bridge.get(v_value.val, "name"), () => {
                @bridge.value("")
              }),
            )
            |> ignore
            ({
              v_title_job.val = @bridge.alternative(
                @bridge.get(v_value.val, "titleJob"),
                () => @bridge.value(""),
              )
              v_title_job.val
            })
            |> ignore
            ({
              v_title_auto.val = @bridge.checked_invoke(
                @bridge.global("Boolean"),
                [@bridge.get(v_value.val, "titleAuto")],
              )
              v_title_auto.val
            })
            |> ignore
            if @bridge.truth(v_inherited) {
              @bridge.checked_invoke(v_save_draft.val, []) |> ignore
            }
          }
          ({
            v_upload_draft.val = @bridge.null_value
            v_upload_draft.val
          })
          |> ignore
          @bridge.checked_call(
            @bridge.checked_call(v_drafts.val, "readFile", [v_owner]),
            "then",
            [
              @bridge.value((v_value : @bridge.V) => {
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(!@bridge.equal(v_owner, v_draft_owner.val)),
                      () => {
                        @bridge.value(
                          !@bridge.equal(v_epoch, v_identity_epoch.val),
                        )
                      },
                    ),
                  ) {
                  return @bridge.missing
                }
                ({
                  v_upload_draft.val = v_value
                  v_upload_draft.val
                })
                |> ignore
                @bridge.put(
                  @bridge.invoke(v__dollar.val, [
                    @bridge.value("replace-upload"),
                  ]),
                  "hidden",
                  @bridge.value(!@bridge.truth(@bridge.get(v_value, "file"))),
                )
                |> ignore
                if @bridge.truth(@bridge.get(v_value, "file")) {
                  @bridge.put(
                    @bridge.invoke(v__dollar.val, [
                      @bridge.value("choose-upload"),
                    ]),
                    "textContent",
                    @bridge.value("继续上传已选作品"),
                  )
                  |> ignore
                  @bridge.invoke(v_notice.val, [
                    @bridge.value(
                      "已恢复：" +
                      @bridge.text(@bridge.get(v_value, "name")) +
                      "",
                    ),
                    @bridge.value(false),
                    @bridge.value("upload-notice"),
                  ])
                  |> ignore
                }
                @bridge.missing
              }),
            ],
          )
          |> ignore
          @bridge.checked_invoke(@bridge.global("queueMicrotask"), [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(@bridge.equal(v_owner, v_draft_owner.val)),
                      () => {
                        @bridge.value(
                          @bridge.equal(v_epoch, v_identity_epoch.val),
                        )
                      },
                    ),
                    () => v_state.val,
                  ),
                ) {
                @bridge.invoke(v_render.val, [v_state.val]) |> ignore
              }
              @bridge.missing
            }),
          ])
          |> ignore
          @bridge.missing
        })
      })
      v_fit_dialog.val = @bridge.value(() => {
        let v_height : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_viewport : @bridge.V = @bridge.get(
          @bridge.global("window"),
          "visualViewport",
        )
        v_height.val = @bridge.alternative(@bridge.get(v_viewport, "height"), () => {
          @bridge.get(@bridge.global("window"), "innerHeight")
        })
        @bridge.call(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value("dialog[open]"),
          ]),
          "forEach",
          [
            @bridge.value((v_open_dialog : @bridge.V) => {
              @bridge.call(@bridge.get(v_open_dialog, "style"), "setProperty", [
                @bridge.value("--dialog-height"),
                @bridge.value("" + @bridge.text(v_height.val) + "px"),
              ])
              |> ignore
              @bridge.call(@bridge.get(v_open_dialog, "style"), "setProperty", [
                @bridge.value("--dialog-center"),
                @bridge.value(
                  "" +
                  @bridge.text(
                    @bridge.add(
                      @bridge.alternative(
                        @bridge.get(v_viewport, "offsetTop"),
                        () => @bridge.value(0),
                      ),
                      @bridge.value(
                        @bridge.number(v_height.val) /
                        @bridge.number(@bridge.value(2)),
                      ),
                    ),
                  ) +
                  "px",
                ),
              ])
              |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.missing
      })
      v_show_personal_progress.val = @bridge.value((arg_0 : @bridge.V) => {
        let v_seen : @bridge.V = @bridge.defaulted(arg_0, () => {
          @bridge.value(false)
        })
        let v_link : @bridge.V = @bridge.invoke(v__dollar.val, [
          @bridge.value("my-works-link"),
        ])
        @bridge.put(v_link, "textContent", @bridge.value("我的作品"))
        |> ignore
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_actor.val)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_state.val, "entries"), "length"),
                ),
              )
            }),
          ) {
          return @bridge.missing
        }
        let v_key : @bridge.V = @bridge.call(
          @bridge.list([
            @bridge.value("town-review"),
            @bridge.get(v_endpoint.val, "pathname"),
            v_draft_event_id.val,
            v_actor.val,
          ]),
          "join",
          [@bridge.value(":")],
        )
        let v_latest : @bridge.V = @bridge.call(
          @bridge.get(v_state.val, "entries"),
          "findLast",
          [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_entry, "state"),
                  @bridge.value("superseded"),
                ),
              )
            }),
          ],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_latest))) {
          return @bridge.missing
        }
        let v_version : @bridge.V = @bridge.add(
          @bridge.add(@bridge.get(v_latest, "id"), @bridge.value("-")),
          @bridge.get(v_latest, "state"),
        )
        match
          @bridge.attempt(() => {
            let v_previous : @bridge.V = @bridge.call(
              @bridge.global("localStorage"),
              "getItem",
              [v_key],
            )
            if @bridge.truth(
                @bridge.alternative(@bridge.value(!@bridge.truth(v_previous)), () =>
                  v_seen),
              ) {
              @bridge.call(@bridge.global("localStorage"), "setItem", [
                v_key, v_version,
              ])
              |> ignore
            } else if @bridge.truth(
                @bridge.value(!@bridge.equal(v_previous, v_version)),
              ) {
              @bridge.put(
                v_link,
                "textContent",
                @bridge.add(
                  @bridge.value("我的作品 · "),
                  @bridge.alternative(
                    @bridge.get(
                      v_entry_labels.val,
                      @bridge.text(@bridge.get(v_latest, "state")),
                    ),
                    () => @bridge.value("有更新"),
                  ),
                ),
              )
              |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      })
      v_land.val = @bridge.value(() => {
        if @bridge.truth(
            @bridge.alternative(v_landing_handled.val, () => v_shared_target.val),
          ) {
          return @bridge.missing
        }
        ({
          v_landing_handled.val = @bridge.value(true)
          v_landing_handled.val
        })
        |> ignore
        let v_anchor : @bridge.V = @bridge.call(
          @bridge.get(@bridge.global("location"), "hash"),
          "slice",
          [@bridge.value(1)],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("gallery"),
                    @bridge.value("awards"),
                    @bridge.value("moderation"),
                    @bridge.value("choose-upload"),
                    @bridge.value("exhibition"),
                  ]),
                  "includes",
                  [v_anchor],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_anchor, @bridge.value("gallery"))),
          ) {
          @bridge.invoke(v_show_wall.val, [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.call(v_params.val, "get", [@bridge.value("wall")]),
                    @bridge.value("mine"),
                  ),
                ),
              ) {
              @bridge.value("mine")
            } else {
              @bridge.value("public")
            },
          ])
          |> ignore
        }
        @bridge.invoke(@bridge.global("requestAnimationFrame"), [
          @bridge.value(() => {
            let v_target : @bridge.V = @bridge.invoke(v__dollar.val, [v_anchor])
            if @bridge.truth(
                @bridge.and_then(v_target, () => {
                  @bridge.value(!@bridge.truth(@bridge.get(v_target, "hidden")))
                }),
              ) {
              @bridge.call(v_target, "scrollIntoView", [
                @bridge.object([
                  ("block", @bridge.value("start")),
                  ("behavior", @bridge.value("instant")),
                ]),
              ])
              |> ignore
            }
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.missing
      })
      v_clear_history.val = @bridge.value(() => {
        @bridge.method_if(v_history_request.val, "abort", []) |> ignore
        ({
          v_history_request.val = @bridge.null_value
          v_history_request.val
        })
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("older-works")]),
          "replaceChildren",
          [],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("older-works")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.missing
      })
      v_clear_private.val = @bridge.value(() => {
        @bridge.invoke(v_clear_history.val, []) |> ignore
        @bridge.method_if(v_download_controller.val, "abort", []) |> ignore
        ({
          v_download_controller.val = @bridge.null_value
          v_download_controller.val
        })
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("download")]),
          "disabled",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("download")]),
          "textContent",
          @bridge.value("保存图片 ↓"),
        )
        |> ignore
        ({
          v_selected.val = @bridge.value("")
          v_selected.val
        })
        |> ignore
        ({
          v_title_job.val = @bridge.value("")
          v_title_job.val
        })
        |> ignore
        ({
          v_title_auto.val = @bridge.value(false)
          v_title_auto.val
        })
        |> ignore
        ({
          v_pending_intent.val = @bridge.null_value
          v_pending_intent.val
        })
        |> ignore
        ({
          v_follow_generation.val = @bridge.value(false)
          v_follow_generation.val
        })
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("create-form")]),
          "reset",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("submit-form")]),
          "reset",
          [],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("prompt-count")]),
          "textContent",
          @bridge.value("0 / 2000"),
        )
        |> ignore
        @bridge.call(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value("[data-prompt]"),
          ]),
          "forEach",
          [
            @bridge.value((v_button : @bridge.V) => {
              @bridge.call(v_button, "setAttribute", [
                @bridge.value("aria-pressed"),
                @bridge.value("false"),
              ])
            }),
          ],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("submit-dialog")]),
          "close",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("artwork-dialog")]),
          "close",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("disqualify-dialog")]),
          "close",
          [],
        )
        |> ignore
        ({
          v_disqualify_entry.val = @bridge.value("")
          v_disqualify_entry.val
        })
        |> ignore
        @bridge.call(v_claim.val, "close", []) |> ignore
        ({
          v_wall.val = @bridge.value("auto")
          v_wall.val
        })
        |> ignore
        ({
          v_own_wall_key.val = @bridge.value("")
          v_own_wall_key.val
        })
        |> ignore
        @bridge.call(v_sharing.val, "close", []) |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("artwork-image")]),
          "removeAttribute",
          [@bridge.value("src")],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("result-image")]),
          "removeAttribute",
          [@bridge.value("src")],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("result-image")]),
          "removeAttribute",
          [@bridge.value("data-job")],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("result")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("empty-preview")]),
          "hidden",
          @bridge.value(false),
        )
        |> ignore
        @bridge.call(
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("result-panel")]),
            "classList",
          ),
          "add",
          [@bridge.value("is-empty")],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("moderation")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("recap-lines")]),
          "replaceChildren",
          [],
        )
        |> ignore
        @bridge.remove(
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("recap-lines")]),
            "dataset",
          ),
          "version",
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("recap")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("recap")]),
          "open",
          @bridge.value(false),
        )
        |> ignore
        ({
          v_renewal_key.val = @bridge.value("")
          v_renewal_key.val
        })
        |> ignore
        @bridge.invoke(v_clear_renewal.val, []) |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("host-shortcut")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote-feedback")]),
          "textContent",
          @bridge.value(""),
        )
        |> ignore
        ({
          v_ranking_key.val = @bridge.value("")
          v_ranking_key.val
        })
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("my-entry")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("follow-community")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("follow-community")]),
          "open",
          @bridge.value(false),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("history")]),
          "replaceChildren",
          [],
        )
        |> ignore
        ({
          v_history_key.val = @bridge.value("")
          v_history_key.val
        })
        |> ignore
        ({
          v_upload_draft.val = @bridge.null_value
          v_upload_draft.val
        })
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("replace-upload")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("own-wall")]),
          "replaceChildren",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("review-queue")]),
          "replaceChildren",
          [],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("my-works-link")]),
          "textContent",
          @bridge.value("我的作品"),
        )
        |> ignore
        @bridge.call(v_review_drafts.val, "clear", []) |> ignore
        @bridge.call(v_review_returns.val, "clear", []) |> ignore
        ({
          v_review_key.val = @bridge.value("")
          v_review_key.val
        })
        |> ignore
        ({
          v_voting_dirty.val = @bridge.value(false)
          v_voting_dirty.val
        })
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("voting-form")]),
          "reset",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("award-form")]),
          "reset",
          [],
        )
        |> ignore
        @bridge.missing
      })
      v_request.val = @bridge.value((v_path : @bridge.V, arg_1 : @bridge.V) => {
        @bridge.promise(() => {
          let v_options : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.object([])
          })
          let mut v_response : @bridge.V = @bridge.missing
          match
            @bridge.attempt_async(() => {
              ({
                v_response = @bridge.resolve(
                  @bridge.checked_invoke(@bridge.global("fetch"), [
                    @bridge.checked_invoke(v_url.val, [v_path]),
                    {
                      let object_17310 = @bridge.object([])
                      @bridge.put(
                        object_17310,
                        "credentials",
                        @bridge.value("same-origin"),
                      )
                      |> ignore
                      @bridge.put(
                        object_17310,
                        "cache",
                        @bridge.value("no-store"),
                      )
                      |> ignore
                      @bridge.put(
                        object_17310,
                        "signal",
                        @bridge.checked_call(
                          @bridge.global("AbortSignal"),
                          "timeout",
                          [
                            if @bridge.truth(
                                @bridge.value(
                                  @bridge.equal(
                                    v_path,
                                    @bridge.value("uploads"),
                                  ),
                                ),
                              ) {
                              @bridge.value(60000)
                            } else {
                              @bridge.value(15000)
                            },
                          ],
                        ),
                      )
                      |> ignore
                      @bridge.call(@bridge.global("Object"), "assign", [
                        object_17310, v_options,
                      ])
                      |> ignore
                      object_17310
                    },
                  ]),
                )
                v_response
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) =>
              return @bridge.invalid(
                @bridge.checked_construct(@bridge.global("Error"), [
                  @bridge.value(
                    "连接暂时中断，草稿已保留。恢复网络后可以继续。",
                  ),
                ]),
              )
          }
          let v_body : @bridge.V = @bridge.resolve(
            @bridge.checked_call(
              @bridge.checked_call(v_response, "json", []),
              "catch",
              [@bridge.value(() => @bridge.object([]))],
            ),
          )
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
            ) {
            let v_error : @bridge.V = @bridge.checked_construct(
              @bridge.global("Error"),
              [
                @bridge.alternative(@bridge.get(v_body, "message"), () => {
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_response, "status"),
                          @bridge.value(401),
                        ),
                      ),
                    ) {
                    @bridge.value("登录后就能开始创作。")
                  } else {
                    @bridge.value("暂时无法完成，请稍后重试。")
                  }
                }),
              ],
            )
            @bridge.put(v_error, "status", @bridge.get(v_response, "status"))
            |> ignore
            @bridge.put(v_error, "code", @bridge.get(v_body, "error")) |> ignore
            return @bridge.invalid(v_error)
          }
          return v_body
        })
      })
      v_load_artwork.val = @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.checked_method_if(v_artwork_controller.val, "abort", [])
          |> ignore
          ({
            v_artwork_controller.val = @bridge.checked_construct(
              @bridge.global("AbortController"),
              [],
            )
            v_artwork_controller.val
          })
          |> ignore
          let v_controller : @bridge.V = v_artwork_controller.val
          let v_token : @bridge.V = {
            v_artwork_request.val = @bridge.add(
              v_artwork_request.val,
              @bridge.value(1),
            )
            v_artwork_request.val
          }
          let v_epoch : @bridge.V = v_identity_epoch.val
          let v_current : @bridge.V = @bridge.value(() => {
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_token, v_artwork_request.val)),
                () => {
                  @bridge.value(@bridge.equal(v_epoch, v_identity_epoch.val))
                },
              ),
              () => {
                @bridge.get(
                  @bridge.invoke(v__dollar.val, [
                    @bridge.value("artwork-dialog"),
                  ]),
                  "open",
                )
              },
            )
          })
          if @bridge.truth(v_artwork_url.val) {
            @bridge.checked_call(@bridge.global("URL"), "revokeObjectURL", [
              v_artwork_url.val,
            ])
            |> ignore
          }
          ({
            v_artwork_url.val = @bridge.value("")
            v_artwork_url.val
          })
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("artwork-image"),
            ]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("artwork-loading"),
            ]),
            "hidden",
            @bridge.value(false),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("artwork-loading"),
            ]),
            "textContent",
            @bridge.value("正在加载原图…"),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("retry-artwork"),
            ]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          match
            @bridge.attempt_async(() => {
              let v_blob : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(v_original_image.val, [
                  @bridge.checked_invoke(v_url.val, [
                    @bridge.value(
                      "images/" +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(
                            @bridge.checked_invoke(v__dollar.val, [
                              @bridge.value("artwork-image"),
                            ]),
                            "dataset",
                          ),
                          "job",
                        ),
                      ) +
                      "",
                    ),
                  ]),
                  @bridge.global("fetch"),
                  @bridge.value(() => {
                    if @bridge.truth(@bridge.invoke(v_current, [])) {
                      @bridge.put(
                        @bridge.invoke(v__dollar.val, [
                          @bridge.value("artwork-loading"),
                        ]),
                        "textContent",
                        @bridge.value("连接较慢，正在重新加载…"),
                      )
                      |> ignore
                    }
                    @bridge.missing
                  }),
                  @bridge.get(v_controller, "signal"),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_current, [])),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              ({
                v_artwork_url.val = @bridge.checked_call(
                  @bridge.global("URL"),
                  "createObjectURL",
                  [v_blob],
                )
                v_artwork_url.val
              })
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("artwork-image"),
                ]),
                "src",
                v_artwork_url.val,
              )
              |> ignore
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("artwork-image"),
                  ]),
                  "decode",
                  [],
                ),
              )
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_current, [])),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("artwork-image"),
                ]),
                "hidden",
                @bridge.value(false),
              )
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("artwork-loading"),
                ]),
                "hidden",
                @bridge.value(true),
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => {
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_current, [])),
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("artwork-loading"),
                ]),
                "textContent",
                @bridge.value("原图暂时无法加载，请重试。"),
              )
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("retry-artwork"),
                ]),
                "hidden",
                @bridge.value(false),
              )
              |> ignore
            }
          }
          @bridge.missing
        })
      })
      v_open_artwork.val = @bridge.value((
        v_job_id : @bridge.V,
        v_title : @bridge.V,
      ) => {
        ({
          v_artwork_return.val = @bridge.get(
            @bridge.global("document"),
            "activeElement",
          )
          v_artwork_return.val
        })
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("artwork-title")]),
          "textContent",
          v_title,
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("artwork-image")]),
            "dataset",
          ),
          "job",
          v_job_id,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("artwork-image")]),
          "alt",
          v_title,
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("artwork-dialog")]),
          "showModal",
          [],
        )
        |> ignore
        @bridge.invoke(v_fit_dialog.val, []) |> ignore
        @bridge.invoke(v_load_artwork.val, []) |> ignore
        @bridge.missing
      })
      v_image.val = @bridge.value((
        v_job_id : @bridge.V,
        v_title : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_variant : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value("thumb")
        })
        let v_wrap : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("button"),
          {
            @bridge.value(0) |> ignore
            @bridge.missing
          },
          @bridge.value("image-wrap image-open"),
        ])
        @bridge.put(v_wrap, "type", @bridge.value("button")) |> ignore
        @bridge.call(v_wrap, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("放大查看：" + @bridge.text(v_title) + ""),
        ])
        |> ignore
        @bridge.put(
          v_wrap,
          "onclick",
          @bridge.value(() => {
            @bridge.invoke(v_open_artwork.val, [v_job_id, v_title])
          }),
        )
        |> ignore
        let v_img : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("img"),
        ])
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_variant, @bridge.value("thumb"))),
          ) {
          @bridge.put(
            v_img,
            "sizes",
            @bridge.value(
              "(max-width: 590px) calc((100vw - 44px) / 2), (max-width: 800px) calc((100vw - 92px) / 3), (max-width: 1180px) calc((100vw - 120px) / 3), 354px",
            ),
          )
          |> ignore
          @bridge.put(
            v_img,
            "srcset",
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.invoke(v_url.val, [
                  @bridge.value("images/" + @bridge.text(v_job_id) + "/thumb"),
                ]),
              ) +
              " 384w, " +
              @bridge.text(
                @bridge.invoke(v_url.val, [
                  @bridge.value("images/" + @bridge.text(v_job_id) + "/preview"),
                ]),
              ) +
              " 768w",
            ),
          )
          |> ignore
        }
        @bridge.put(
          v_img,
          "src",
          @bridge.invoke(v_url.val, [
            @bridge.value(
              "images/" +
              @bridge.text(v_job_id) +
              "/" +
              @bridge.text(v_variant) +
              "",
            ),
          ]),
        )
        |> ignore
        @bridge.put(v_img, "alt", v_title) |> ignore
        @bridge.put(v_img, "loading", @bridge.value("lazy")) |> ignore
        @bridge.put(v_img, "decoding", @bridge.value("async")) |> ignore
        @bridge.put(
          v_img,
          "width",
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_variant, @bridge.value("preview"))),
            ) {
            @bridge.value(768)
          } else {
            @bridge.value(384)
          },
        )
        |> ignore
        @bridge.put(v_img, "height", @bridge.get(v_img, "width")) |> ignore
        @bridge.call(v_img, "addEventListener", [
          @bridge.value("error"),
          @bridge.value(() => {
            @bridge.put(
              v_img,
              "alt",
              @bridge.value("预览暂不可用，点按查看原图。"),
            )
            |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(v_wrap, "append", [
          v_img,
          @bridge.invoke(v_node.val, [
            @bridge.value("span"),
            @bridge.value("AI 生成"),
            @bridge.value("ai-label"),
          ]),
        ])
        |> ignore
        return v_wrap
      })
      v_render.val = @bridge.value((v_value : @bridge.V) => {
        let v_now : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_gallery : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.invoke(v_stale_snapshot.val, [
              v_state.val,
              v_value,
              v_actor.val,
            ]),
          ) {
          return @bridge.missing
        }
        let v_next_actor : @bridge.V = @bridge.get(
          @bridge.get(v_value, "viewer"),
          "account_id",
        )
        let v_next_owner : @bridge.V = @bridge.alternative(
          @bridge.alternative(v_next_actor, () => {
            @bridge.get(@bridge.get(v_value, "viewer"), "guest_id")
          }),
          () => @bridge.value("visitor"),
        )
        let v_switched : @bridge.V = @bridge.value(
          !@bridge.equal(
            v_draft_event_id.val,
            @bridge.get(@bridge.get(v_value, "event"), "id"),
          ),
        )
        if @bridge.truth(v_switched) {
          @bridge.invoke(v_save_draft.val, []) |> ignore
          ({
            let prior = v_identity_epoch.val
            ({
              v_identity_epoch.val = @bridge.add(
                v_identity_epoch.val,
                @bridge.value(1),
              )
              v_identity_epoch.val
            })
            |> ignore
            prior
          })
          |> ignore
          if @bridge.truth(v_draft_event_id.val) {
            @bridge.invoke(v_clear_private.val, []) |> ignore
            ({
              v_after_auth.val = @bridge.value("")
              v_after_auth.val
            })
            |> ignore
            @bridge.invoke(v_notice.val, [
              @bridge.value(
                "活动已换期，上一期的草稿已单独保留。",
              ),
            ])
            |> ignore
          }
          ({
            v_draft_event_id.val = @bridge.get(
              @bridge.get(v_value, "event"),
              "id",
            )
            v_draft_event_id.val
          })
          |> ignore
          ({
            v_draft_owner.val = v_next_owner
            v_draft_owner.val
          })
          |> ignore
          ({
            v_drafts.val = @bridge.invoke(
              @bridge.get(bindings, "scopedDraftStore"),
              [
                @bridge.get(v_endpoint.val, "href"),
                v_draft_event_id.val,
                @bridge.value((v_message : @bridge.V) => {
                  @bridge.invoke(v_notice.val, [
                    v_message,
                    @bridge.value(true),
                    @bridge.value("draft-notice"),
                  ])
                }),
              ],
            )
            v_drafts.val
          })
          |> ignore
          @bridge.invoke(v_restore_draft.val, [v_next_owner]) |> ignore
          ({
            v_own_wall_key.val = @bridge.value("")
            v_own_wall_key.val
          })
          |> ignore
          ({
            v_history_key.val = @bridge.value("")
            v_history_key.val
          })
          |> ignore
          ({
            v_ranking_key.val = @bridge.value("")
            v_ranking_key.val
          })
          |> ignore
        }
        let v_gallery_changed : @bridge.V = @bridge.alternative(
          @bridge.alternative(v_switched, () => {
            @bridge.value(!@bridge.truth(v_state.val))
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_value, "gallery"),
                ]),
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  @bridge.get(v_state.val, "gallery"),
                ]),
              ),
            )
          },
        )
        let v_changed : @bridge.V = @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(v_switched, () => {
                  @bridge.value(!@bridge.truth(v_state.val))
                }),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_value, "revision"),
                      @bridge.get(v_state.val, "revision"),
                    ),
                  )
                },
              ),
              () => @bridge.value(!@bridge.equal(v_next_actor, v_actor.val)),
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(@bridge.get(v_value, "viewer"), "operator"),
                  @bridge.get(@bridge.get(v_state.val, "viewer"), "operator"),
                ),
              )
            },
          ),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_value, "awards"), "length"),
                @bridge.get(@bridge.get(v_state.val, "awards"), "length"),
              ),
            )
          },
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(!@bridge.equal(v_value, v_state.val)),
              () => @bridge.get(v_value, "server_ms"),
            ),
          ) {
          ({
            v_clock_offset.val = @bridge.value(
              @bridge.number(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_value, "server_ms"),
                ]),
              ) -
              @bridge.number(@bridge.call(@bridge.global("Date"), "now", [])),
            )
            v_clock_offset.val
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_next_owner, v_draft_owner.val)),
          ) {
          let v_current : @bridge.V = @bridge.invoke(v_current_draft.val, [])
          let v_meaningful : @bridge.V = @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.call(@bridge.get(v_current, "prompt"), "trim", []),
                () => @bridge.get(v_current, "selected"),
              ),
              () => @bridge.get(v_current, "title"),
            ),
            () => @bridge.get(v_current, "pendingIntent"),
          )
          let v_inherited : @bridge.V = if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(@bridge.value(!@bridge.truth(v_actor.val)), () =>
                  v_meaningful),
                () => {
                  @bridge.alternative(v_next_actor, () => {
                    @bridge.value(
                      @bridge.equal(v_draft_owner.val, @bridge.value("visitor")),
                    )
                  })
                },
              ),
            ) {
            v_current
          } else {
            @bridge.null_value
          }
          @bridge.invoke(v_save_draft.val, []) |> ignore
          ({
            let prior = v_identity_epoch.val
            ({
              v_identity_epoch.val = @bridge.add(
                v_identity_epoch.val,
                @bridge.value(1),
              )
              v_identity_epoch.val
            })
            |> ignore
            prior
          })
          |> ignore
          if @bridge.truth(
              @bridge.and_then(v_actor.val, () => {
                @bridge.value(!@bridge.equal(v_actor.val, v_next_actor))
              }),
            ) {
            @bridge.invoke(v_clear_private.val, []) |> ignore
            @bridge.invoke(v_notice.val, [
              @bridge.value(
                "已切换账户，原账户草稿仍保存在本机。",
              ),
            ])
            |> ignore
          }
          ({
            v_draft_owner.val = v_next_owner
            v_draft_owner.val
          })
          |> ignore
          @bridge.invoke(v_restore_draft.val, [v_next_owner, v_inherited])
          |> ignore
          ({
            v_own_wall_key.val = @bridge.value("")
            v_own_wall_key.val
          })
          |> ignore
        }
        ({
          v_actor.val = v_next_actor
          v_actor.val
        })
        |> ignore
        ({
          v_state.val = v_value
          v_state.val
        })
        |> ignore
        v_now.val = @bridge.add(
          @bridge.call(@bridge.global("Date"), "now", []),
          v_clock_offset.val,
        )
        let v_ev : @bridge.V = @bridge.get(v_state.val, "event")
        let v_phase : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "creationPhase"),
          [v_ev, v_now.val],
        )
        let v_invitation : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "coffeeEntry"),
          [v_value, v_now.val],
        )
        let v_guide : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "creationGuide"),
          [v_ev],
        )
        @bridge.put(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value(".prompt-chips"),
          ]),
          "hidden",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("previous-round")]),
          "hidden",
          @bridge.alternative(
            @bridge.call(v_params.val, "has", [@bridge.value("activity")]),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_ev, "id"),
                  @bridge.value("banxing-coffee-20261106"),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("previous-round")]),
          "href",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_guide, "key"),
                  @bridge.value("snowfall"),
                ),
              ),
            ) {
            @bridge.value("/coffee-week04/coffee-contest.html")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_guide, "key"),
                  @bridge.value("winter"),
                ),
              ),
            ) {
            @bridge.value("/coffee-week03/coffee-contest.html")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_guide, "key"),
                  @bridge.value("warm"),
                ),
              ),
            ) {
            @bridge.value("/coffee-week02/coffee-contest.html")
          } else {
            @bridge.value("/coffee-week01/coffee-contest.html")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("previous-round")]),
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_guide, "key"),
                  @bridge.value("snowfall"),
                ),
              ),
            ) {
            @bridge.value("第四期作品")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_guide, "key"),
                  @bridge.value("winter"),
                ),
              ),
            ) {
            @bridge.value("第三期作品")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_guide, "key"),
                  @bridge.value("warm"),
                ),
              ),
            ) {
            @bridge.value("第二期作品")
          } else {
            @bridge.value("第一期作品")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("claim-group")]),
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(
                    @bridge.invoke(@bridge.get(bindings, "claimGroup"), [v_ev]),
                    "kind",
                  ),
                  @bridge.value("community"),
                ),
              ),
            ) {
            @bridge.value("开奖与领奖通知")
          } else {
            @bridge.value("开奖与领奖群")
          },
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_presentation_key.val,
                @bridge.get(v_guide, "key"),
              ),
            ),
          ) {
          ({
            v_presentation_key.val = @bridge.get(v_guide, "key")
            v_presentation_key.val
          })
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("create-title")]),
            "textContent",
            @bridge.get(v_guide, "label"),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("prompt")]),
            "placeholder",
            @bridge.get(v_guide, "placeholder"),
          )
          |> ignore
          @bridge.call(
            @bridge.call(@bridge.global("document"), "querySelectorAll", [
              @bridge.value("[data-prompt]"),
            ]),
            "forEach",
            [
              @bridge.value((v_button : @bridge.V, v_index : @bridge.V) => {
                let v_item : @bridge.V = @bridge.get(
                  @bridge.get(v_guide, "prompts"),
                  @bridge.text(v_index),
                )
                if @bridge.truth(@bridge.value(!@bridge.truth(v_item))) {
                  return @bridge.missing
                }
                @bridge.put(
                  v_button,
                  "textContent",
                  @bridge.get(v_item, @bridge.text(@bridge.value(0))),
                )
                |> ignore
                @bridge.put(
                  @bridge.get(v_button, "dataset"),
                  "prompt",
                  @bridge.get(v_item, @bridge.text(@bridge.value(1))),
                )
                |> ignore
                @bridge.call(v_button, "setAttribute", [
                  @bridge.value("aria-pressed"),
                  @bridge.invoke(@bridge.global("String"), [
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.invoke(v__dollar.val, [
                            @bridge.value("prompt"),
                          ]),
                          "value",
                        ),
                        @bridge.get(v_item, @bridge.text(@bridge.value(1))),
                      ),
                    ),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
            ],
          )
          |> ignore
          let v_reference : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "querySelector",
            [@bridge.value(".hero img")],
          )
          @bridge.put(v_reference, "src", @bridge.get(v_guide, "reference"))
          |> ignore
          @bridge.put(v_reference, "alt", @bridge.get(v_guide, "referenceAlt"))
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("share-title")]),
            "textContent",
            @bridge.alternative(@bridge.get(v_guide, "shareTitle"), () => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_guide, "key"),
                      @bridge.value("transformation"),
                    ),
                  ),
                ) {
                @bridge.value("分享我的变身作品")
              } else {
                @bridge.value("分享我的半醒时刻")
              }
            }),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [
              @bridge.value("theme-inspiration-copy"),
            ]),
            "textContent",
            @bridge.alternative(@bridge.get(v_guide, "inspirationCopy"), () => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_guide, "key"),
                      @bridge.value("transformation"),
                    ),
                  ),
                ) {
                @bridge.value(
                  "可以从折光变身、自我成蝶、风雨蜕变开始。自由发挥，不必照着示例画。",
                )
              } else {
                @bridge.value(
                  "可以从清晨的小城、打盹的云朵、杯里的森林开始。准确中文、logo 和价格使用主办原稿，不要求模型重新绘制。",
                )
              }
            }),
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("login")]),
          "textContent",
          if @bridge.truth(v_actor.val) {
            @bridge.value("账户 ↗")
          } else {
            @bridge.value("登录 ↗")
          },
        )
        |> ignore
        let v_activity_allowed : @bridge.V = @bridge.and_then(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_refresh_error.val)), () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(v_state.val, "activity"),
                  "generation_allowed",
                ),
                @bridge.value(false),
              ),
            )
          }),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_invitation, "phase"),
                @bridge.value("offline"),
              ),
            )
          },
        )
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("activity-message")]),
          "hidden",
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_state.val, "activity"), "message"),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("activity-message")]),
          "textContent",
          @bridge.alternative(
            @bridge.get(@bridge.get(v_state.val, "activity"), "message"),
            () => @bridge.value(""),
          ),
        )
        |> ignore
        let v_can_create : @bridge.V = @bridge.invoke(
          @bridge.global("Boolean"),
          [
            @bridge.alternative(v_actor.val, () => {
              @bridge.and_then(
                @bridge.get(@bridge.get(v_state.val, "viewer"), "guest_id"),
                () => @bridge.get(v_ev, "guest_generation"),
              )
            }),
          ],
        )
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("generate")]),
          "disabled",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(v_writing.val, () => {
                        @bridge.value(!@bridge.truth(v_activity_allowed))
                      }),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.invoke(v_open.val, [])),
                        )
                      },
                    ),
                    () => @bridge.invoke(v_active.val, []),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_state.val, "remaining"),
                        @bridge.value(0),
                      ),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_state.val, "event_remaining"),
                      @bridge.value(0),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_ev, "provider_ready")),
                )
              },
            ),
            () => @bridge.value(!@bridge.truth(v_can_create)),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("generate")]),
          "textContent",
          if @bridge.truth(@bridge.value(!@bridge.truth(v_activity_allowed))) {
            @bridge.value("活动暂不可生成")
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_phase, @bridge.value("waiting"))),
            ) {
            @bridge.value("创作尚未开始")
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_phase, @bridge.value("closed"))),
            ) {
            @bridge.value("本期投稿已截止")
          } else if @bridge.truth(@bridge.invoke(v_active.val, [])) {
            @bridge.value("正在生成，请稍等…")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state.val, "remaining"),
                  @bridge.value(0),
                ),
              ),
            ) {
            @bridge.value("本期次数已用完")
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_state.val, "event_remaining"),
                  @bridge.value(0),
                ),
              ),
            ) {
            @bridge.value("本期生成名额已用完")
          } else if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_ev, "provider_ready")),
                ),
                () => @bridge.value(!@bridge.truth(v_can_create)),
              ),
            ) {
            @bridge.value("生成服务准备中")
          } else {
            @bridge.value("生成一张图")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("generate")]),
          "formNoValidate",
          @bridge.value(false),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("generate")]),
          "setAttribute",
          [
            @bridge.value("aria-busy"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.alternative(v_writing.val, () => {
                @bridge.invoke(v_active.val, [])
              }),
            ]),
          ],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("submit-entry")]),
          "disabled",
          v_writing.val,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("submit-entry")]),
          "textContent",
          if @bridge.truth(
              @bridge.and_then(v_writing.val, () => {
                @bridge.get(v_dialog.val, "open")
              }),
            ) {
            @bridge.value("正在提交…")
          } else {
            @bridge.value("提交审核")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("credits")]),
          "textContent",
          @bridge.invoke(v_generation_credits.val, [
            v_state.val,
            @bridge.invoke(@bridge.global("Boolean"), [v_actor.val]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("credits")]),
          "hidden",
          @bridge.value(
            !@bridge.truth(
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("credits")]),
                "textContent",
              ),
            ),
          ),
        )
        |> ignore
        let v_closed : @bridge.V = @bridge.value(
          @bridge.equal(v_phase, @bridge.value("closed")),
        )
        let v_upload_allowed : @bridge.V = @bridge.and_then(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(v_ev, "upload_max_bytes"),
                ]),
                @bridge.value(0),
                ">",
              ),
            ),
            () => v_activity_allowed,
          ),
          () => @bridge.value(@bridge.equal(v_phase, @bridge.value("open"))),
        )
        let v_fallback : @bridge.V = @bridge.and_then(
          @bridge.and_then(
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_phase, @bridge.value("open"))),
              () => @bridge.value(!@bridge.truth(v_writing.val)),
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.invoke(v_active.val, [])))
            },
          ),
          () => {
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("generate")]),
              "disabled",
            )
          },
        )
        let v_draft : @bridge.V = @bridge.invoke(v__dollar.val, [
          @bridge.value("draft-toggle"),
        ])
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_fallback)), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(@bridge.global("document"), "activeElement"),
                  @bridge.invoke(v__dollar.val, [@bridge.value("prompt")]),
                ),
              )
            }),
          ) {
          @bridge.call(v_draft, "setAttribute", [
            @bridge.value("aria-expanded"),
            @bridge.invoke(@bridge.global("String"), [v_fallback]),
          ])
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("creation-fallback")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_fallback)),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("creation-reason")]),
          "textContent",
          if @bridge.truth(v_fallback) {
            if @bridge.truth(@bridge.value(!@bridge.truth(v_activity_allowed))) {
              @bridge.value("本期暂不可投稿")
            } else if @bridge.truth(
                @bridge.and_then(@bridge.value(!@bridge.truth(v_can_create)), () => {
                  @bridge.get(v_ev, "provider_ready")
                }),
              ) {
              @bridge.value("登录后可生成作品")
            } else {
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("generate")]),
                "textContent",
              )
            }
          } else {
            @bridge.value("")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("view-gallery")]),
          "hidden",
          v_upload_allowed,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("retry-create")]),
          "hidden",
          @bridge.and_then(@bridge.value(!@bridge.truth(v_refresh_error.val)), () => {
            @bridge.alternative(
              @bridge.alternative(@bridge.get(v_ev, "provider_ready"), () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_state.val, "remaining"),
                    @bridge.value(0),
                  ),
                )
              }),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_state.val, "event_remaining"),
                    @bridge.value(0),
                  ),
                )
              },
            )
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("create-form")]),
          "hidden",
          @bridge.alternative(v_closed, () => {
            @bridge.and_then(v_fallback, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_draft, "getAttribute", [
                    @bridge.value("aria-expanded"),
                  ]),
                  @bridge.value("true"),
                ),
              )
            })
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("generate")]),
          "hidden",
          v_fallback,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("choose-upload")]),
          "className",
          if @bridge.truth(@bridge.and_then(v_fallback, () => v_upload_allowed)) {
            @bridge.value("primary")
          } else {
            @bridge.value("secondary")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value(".creation-or"),
          ]),
          "hidden",
          v_fallback,
        )
        |> ignore
        @bridge.call(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(".create-section"),
            ]),
            "classList",
          ),
          "toggle",
          [@bridge.value("upload-first"), v_fallback],
        )
        |> ignore
        @bridge.call(
          @bridge.get(
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(".create-section"),
            ]),
            "classList",
          ),
          "toggle",
          [@bridge.value("is-closed"), v_closed],
        )
        |> ignore
        if @bridge.truth(@bridge.get(v_ev, "name")) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("event-name")]),
            "textContent",
            @bridge.get(v_ev, "name"),
          )
          |> ignore
          @bridge.put(
            @bridge.global("document"),
            "title",
            @bridge.value(
              "" + @bridge.text(@bridge.get(v_ev, "name")) + "｜未来社区",
            ),
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("choose-upload")]),
          "disabled",
          @bridge.alternative(v_writing.val, () => {
            @bridge.value(!@bridge.truth(v_upload_allowed))
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("replace-upload")]),
          "disabled",
          v_writing.val,
        )
        |> ignore
        @bridge.put(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value(".upload-option"),
          ]),
          "hidden",
          @bridge.alternative(v_closed, () => {
            @bridge.and_then(@bridge.value(!@bridge.truth(v_upload_allowed)), () => {
              @bridge.value(!@bridge.truth(v_upload_draft.val))
            })
          }),
        )
        |> ignore
        if @bridge.truth(@bridge.get(v_ev, "topic")) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("event-topic")]),
            "textContent",
            @bridge.value(
              "本期主题：" + @bridge.text(@bridge.get(v_ev, "topic")) + "",
            ),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_ev, "scope")) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("event-scope")]),
            "textContent",
            @bridge.get(v_ev, "scope"),
          )
          |> ignore
        }
        if @bridge.truth(@bridge.get(v_ev, "first_person_solution")) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [
              @bridge.value("first-person-solution"),
            ]),
            "textContent",
            @bridge.get(v_ev, "first_person_solution"),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.call(v_params.val, "has", [@bridge.value("activity")]),
          ) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("prize-description")]),
            "textContent",
            @bridge.alternative(
              @bridge.alternative(
                @bridge.get(@bridge.get(v_state.val, "activity"), "prize_plan"),
                () => @bridge.get(v_ev, "prize_plan"),
              ),
              () => @bridge.value(""),
            ),
          )
          |> ignore
        }
        let v_date : @bridge.V = @bridge.value((
          v_value : @bridge.V,
          arg_1 : @bridge.V,
        ) => {
          let v_with_time : @bridge.V = @bridge.defaulted(arg_1, () => {
            @bridge.value(false)
          })
          @bridge.call(
            @bridge.construct(
              @bridge.get(@bridge.global("Intl"), "DateTimeFormat"),
              [
                @bridge.value("zh-CN"),
                {
                  let object_26812 = @bridge.object([])
                  @bridge.put(
                    object_26812,
                    "timeZone",
                    @bridge.value("Asia/Shanghai"),
                  )
                  |> ignore
                  @bridge.put(object_26812, "month", @bridge.value("2-digit"))
                  |> ignore
                  @bridge.put(object_26812, "day", @bridge.value("2-digit"))
                  |> ignore
                  @bridge.put(object_26812, "weekday", @bridge.value("short"))
                  |> ignore
                  @bridge.call(@bridge.global("Object"), "assign", [
                    object_26812,
                    if @bridge.truth(v_with_time) {
                      @bridge.object([
                        ("hour", @bridge.value("2-digit")),
                        ("minute", @bridge.value("2-digit")),
                        ("hour12", @bridge.value(false)),
                      ])
                    } else {
                      @bridge.object([])
                    },
                  ])
                  |> ignore
                  object_26812
                },
              ],
            ),
            "format",
            [@bridge.invoke(@bridge.global("Number"), [v_value])],
          )
        })
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("start-time")]),
          "textContent",
          @bridge.invoke(v_date, [@bridge.get(v_ev, "opens_ms")]),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("deadline-time")]),
          "textContent",
          @bridge.invoke(v_date, [
            @bridge.get(v_ev, "deadline_ms"),
            @bridge.value(true),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("deadline-note")]),
          "textContent",
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.call(
                @bridge.construct(
                  @bridge.get(@bridge.global("Intl"), "DateTimeFormat"),
                  [
                    @bridge.value("zh-CN"),
                    @bridge.object([
                      ("timeZone", @bridge.value("Asia/Shanghai")),
                      ("month", @bridge.value("2-digit")),
                      ("day", @bridge.value("2-digit")),
                      ("hour", @bridge.value("2-digit")),
                      ("minute", @bridge.value("2-digit")),
                      ("hour12", @bridge.value(false)),
                    ]),
                  ],
                ),
                "format",
                [
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(v_ev, "deadline_ms"),
                  ]),
                ],
              ),
            ) +
            " 截稿",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("awards-time")]),
          "textContent",
          @bridge.invoke(v_date, [
            @bridge.get(v_ev, "awards_ms"),
            @bridge.value(true),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("voting-window")]),
          "textContent",
          @bridge.value(
            "大众投票：" +
            @bridge.text(
              @bridge.invoke(v_date, [
                @bridge.get(v_ev, "voting_opens_ms"),
                @bridge.value(true),
              ]),
            ) +
            " 至 " +
            @bridge.text(
              @bridge.invoke(v_date, [
                @bridge.get(v_ev, "voting_closes_ms"),
                @bridge.value(true),
              ]),
            ) +
            "（北京时间）",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("phase")]),
          "textContent",
          @bridge.get(v_invitation, "status"),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("deadline-note")]),
          "hidden",
          v_closed,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("exhibition")]),
          "hidden",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_invitation, "target"),
                  @bridge.value("exhibit"),
                ),
              ),
              () => {
                @bridge.call(v_params.val, "has", [@bridge.value("activity")])
              },
            ),
            () => {
              @bridge.call(
                @bridge.get(@bridge.global("location"), "pathname"),
                "includes",
                [@bridge.value("coffee-week")],
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.value("a[href=\"#create-title\"]"),
          ]),
          "hidden",
          v_closed,
        )
        |> ignore
        let v_jobs : @bridge.V = @bridge.alternative(
          @bridge.get(v_state.val, "generations"),
          () => @bridge.list([]),
        )
        let v_completed : @bridge.V = @bridge.call(v_jobs, "filter", [
          @bridge.value((v_j : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_j, "state"),
                @bridge.value("completed"),
              ),
            )
          }),
        ])
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("studio")]),
          "hidden",
          @bridge.and_then(v_closed, () => {
            @bridge.value(!@bridge.truth(@bridge.get(v_jobs, "length")))
          }),
        )
        |> ignore
        let v_job : @bridge.V = @bridge.alternative(
          @bridge.call(v_jobs, "find", [
            @bridge.value((v_j : @bridge.V) => {
              @bridge.call(
                @bridge.list([
                  @bridge.value("queued"),
                  @bridge.value("running"),
                  @bridge.value("needs_reconcile"),
                ]),
                "includes",
                [@bridge.get(v_j, "state")],
              )
            }),
          ]),
          () => {
            @bridge.call(v_jobs, "at", [
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ])
          },
        )
        if @bridge.truth(
            @bridge.and_then(v_follow_generation.val, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_job, "state"),
                  @bridge.value("completed"),
                ),
              )
            }),
          ) {
          ({
            v_selected.val = @bridge.get(v_job, "id")
            v_selected.val
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(v_completed, "some", [
                  @bridge.value((v_j : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_j, "id"), v_selected.val),
                    )
                  }),
                ]),
              ),
            ),
          ) {
          ({
            v_selected.val = @bridge.alternative(
              @bridge.get(
                @bridge.call(v_completed, "at", [
                  @bridge.value(-@bridge.number(@bridge.value(1))),
                ]),
                "id",
              ),
              () => @bridge.value(""),
            )
            v_selected.val
          })
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("result")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_selected.val)),
        )
        |> ignore
        if @bridge.truth(
            @bridge.and_then(v_selected.val, () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(
                    @bridge.get(
                      @bridge.invoke(v__dollar.val, [
                        @bridge.value("result-image"),
                      ]),
                      "dataset",
                    ),
                    "job",
                  ),
                  v_selected.val,
                ),
              )
            }),
          ) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("result-image")]),
            "src",
            @bridge.invoke(v_url.val, [
              @bridge.value(
                "images/" + @bridge.text(v_selected.val) + "/preview",
              ),
            ]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("result-image")]),
              "dataset",
            ),
            "job",
            v_selected.val,
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("choose")]),
          "disabled",
          @bridge.alternative(
            @bridge.alternative(v_writing.val, () => {
              @bridge.value(!@bridge.truth(@bridge.invoke(v_open.val, [])))
            }),
            () => @bridge.value(!@bridge.truth(v_activity_allowed)),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("choose")]),
            "firstChild",
          ),
          "textContent",
          if @bridge.truth(v_closed) {
            @bridge.value("投稿已截止 ")
          } else if @bridge.truth(
              @bridge.value(@bridge.equal(v_phase, @bridge.value("waiting"))),
            ) {
            @bridge.value("投稿尚未开始 ")
          } else {
            @bridge.value("用这张参赛 ")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("result-note")]),
          "textContent",
          if @bridge.truth(v_closed) {
            @bridge.value(
              "本期投稿已截止，仍可保存自己的图片。",
            )
          } else {
            @bridge.value(
              "先看看喜不喜欢，再决定是否公开参赛。",
            )
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("empty-preview")]),
          "hidden",
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.alternative(v_selected.val, () => v_job),
          ]),
        )
        |> ignore
        @bridge.call(
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("result-panel")]),
            "classList",
          ),
          "toggle",
          [
            @bridge.value("is-empty"),
            @bridge.and_then(@bridge.value(!@bridge.truth(v_selected.val)), () => {
              @bridge.value(!@bridge.truth(v_job))
            }),
          ],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("job-status")]),
          "hidden",
          @bridge.alternative(@bridge.value(!@bridge.truth(v_job)), () => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_job, "state"),
                @bridge.value("completed"),
              ),
            )
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("job-status")]),
          "textContent",
          @bridge.invoke(v_generation_status.val, [
            v_job,
            v_now.val,
            @bridge.get(v_state.val, "activity"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("job-status")]),
            "dataset",
          ),
          "active",
          @bridge.invoke(@bridge.global("String"), [
            @bridge.call(
              @bridge.list([@bridge.value("queued"), @bridge.value("running")]),
              "includes",
              [@bridge.get(v_job, "state")],
            ),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(v_follow_generation.val, () => v_job),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.list([
                        @bridge.value("queued"),
                        @bridge.value("running"),
                      ]),
                      "includes",
                      [@bridge.get(v_job, "state")],
                    ),
                  ),
                )
              },
            ),
          ) {
          ({
            v_follow_generation.val = @bridge.value(false)
            v_follow_generation.val
          })
          |> ignore
          @bridge.invoke(v_notice.val, [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_job, "state"),
                    @bridge.value("completed"),
                  ),
                ),
              ) {
              @bridge.value("图片已生成，喜欢就用这张参赛。")
            } else {
              @bridge.value("")
            },
          ])
          |> ignore
          if @bridge.truth(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_job, "state"),
                        @bridge.value("completed"),
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.call(v_params.val, "get", [
                            @bridge.value("wall"),
                          ]),
                          @bridge.value("mine"),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.get(
                      @bridge.call(@bridge.global("window"), "matchMedia", [
                        @bridge.value("(max-width: 800px)"),
                      ]),
                      "matches",
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.method_if(
                        @bridge.get(@bridge.global("document"), "activeElement"),
                        "matches",
                        [@bridge.value("input, textarea, select")],
                      ),
                    ),
                  )
                },
              ),
            ) {
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [
              @bridge.value(() => {
                @bridge.call(
                  @bridge.invoke(v__dollar.val, [@bridge.value("result")]),
                  "focus",
                  [@bridge.object([("preventScroll", @bridge.value(true))])],
                )
                |> ignore
                @bridge.call(
                  @bridge.invoke(v__dollar.val, [@bridge.value("result")]),
                  "scrollIntoView",
                  [
                    @bridge.object([
                      ("block", @bridge.value("start")),
                      (
                        "behavior",
                        if @bridge.truth(
                            @bridge.get(
                              @bridge.call(
                                @bridge.global("window"),
                                "matchMedia",
                                [
                                  @bridge.value(
                                    "(prefers-reduced-motion: reduce)",
                                  ),
                                ],
                              ),
                              "matches",
                            ),
                          ) {
                          @bridge.value("instant")
                        } else {
                          @bridge.value("smooth")
                        },
                      ),
                    ]),
                  ],
                )
                |> ignore
                @bridge.missing
              }),
            ])
            |> ignore
          }
        }
        let v_next_history_key : @bridge.V = @bridge.call(
          @bridge.call(v_completed, "map", [
            @bridge.value((v_job : @bridge.V) => @bridge.get(v_job, "id")),
          ]),
          "join",
          [@bridge.value(":")],
        )
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_history_key.val, v_next_history_key)),
          ) {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("history")]),
            "replaceChildren",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_completed, "map", [
                  @bridge.value((v_job2 : @bridge.V) => {
                    let v_button : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                    ])
                    @bridge.put(v_button, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.call(v_button, "setAttribute", [
                      @bridge.value("aria-label"),
                      @bridge.value(
                        "查看第 " +
                        @bridge.text(
                          @bridge.add(
                            @bridge.call(v_completed, "indexOf", [v_job2]),
                            @bridge.value(1),
                          ),
                        ) +
                        " 张生成图片",
                      ),
                    ])
                    |> ignore
                    @bridge.call(v_button, "setAttribute", [
                      @bridge.value("aria-pressed"),
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_job2, "id"),
                            v_selected.val,
                          ),
                        ),
                      ]),
                    ])
                    |> ignore
                    let v_img : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("img"),
                    ])
                    @bridge.put(
                      v_img,
                      "src",
                      @bridge.invoke(v_url.val, [
                        @bridge.value(
                          "images/" +
                          @bridge.text(@bridge.get(v_job2, "id")) +
                          "/thumb",
                        ),
                      ]),
                    )
                    |> ignore
                    @bridge.put(v_img, "loading", @bridge.value("lazy"))
                    |> ignore
                    @bridge.put(v_img, "decoding", @bridge.value("async"))
                    |> ignore
                    @bridge.put(v_img, "alt", @bridge.value("")) |> ignore
                    @bridge.call(v_button, "append", [v_img]) |> ignore
                    @bridge.put(
                      @bridge.get(v_button, "dataset"),
                      "job",
                      @bridge.get(v_job2, "id"),
                    )
                    |> ignore
                    @bridge.put(
                      v_button,
                      "onclick",
                      @bridge.value(() => {
                        ({
                          v_selected.val = @bridge.get(v_job2, "id")
                          v_selected.val
                        })
                        |> ignore
                        @bridge.invoke(v_save_draft.val, []) |> ignore
                        @bridge.invoke(v_render.val, [v_state.val]) |> ignore
                        @bridge.missing
                      }),
                    )
                    |> ignore
                    return v_button
                  }),
                ]),
              ]),
            ]),
          )
          |> ignore
        }
        ({
          v_history_key.val = v_next_history_key
          v_history_key.val
        })
        |> ignore
        @bridge.call(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("history")]),
            "querySelectorAll",
            [@bridge.value("button")],
          ),
          "forEach",
          [
            @bridge.value((v_button : @bridge.V) => {
              @bridge.call(v_button, "setAttribute", [
                @bridge.value("aria-pressed"),
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_button, "dataset"), "job"),
                      v_selected.val,
                    ),
                  ),
                ]),
              ])
            }),
          ],
        )
        |> ignore
        let v_entry : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.alternative(@bridge.get(v_state.val, "entries"), () => {
                    @bridge.list([])
                  }),
                ]),
              ]),
            ),
            "reverse",
            [],
          ),
          "find",
          [
            @bridge.value((v_e : @bridge.V) => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_e, "state"),
                  @bridge.value("superseded"),
                ),
              )
            }),
          ],
        )
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("my-entry")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_entry)),
        )
        |> ignore
        let v_follow : @bridge.V = @bridge.invoke(v__dollar.val, [
          @bridge.value("follow-community"),
        ])
        @bridge.put(
          v_follow,
          "hidden",
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_actor.val)), () => {
              @bridge.value(!@bridge.truth(v_entry))
            }),
            () => {
              @bridge.call(
                @bridge.list([
                  @bridge.value("withdrawn"),
                  @bridge.value("rejected"),
                  @bridge.value("disqualified"),
                ]),
                "includes",
                [@bridge.get(v_entry, "state")],
              )
            },
          ),
        )
        |> ignore
        if @bridge.truth(@bridge.get(v_follow, "hidden")) {
          @bridge.put(v_follow, "open", @bridge.value(false)) |> ignore
        }
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("my-entry")]),
          "replaceChildren",
          [],
        )
        |> ignore
        if @bridge.truth(v_entry) {
          let v_info : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value(
              "" +
              @bridge.text(
                @bridge.alternative(
                  @bridge.get(
                    v_entry_labels.val,
                    @bridge.text(@bridge.get(v_entry, "state")),
                  ),
                  () => @bridge.get(v_entry, "state"),
                ),
              ) +
              " · " +
              @bridge.text(@bridge.get(v_entry, "title")) +
              "",
            ),
          ])
          if @bridge.truth(@bridge.get(v_entry, "reason")) {
            @bridge.call(v_info, "append", [
              @bridge.invoke(v_node.val, [
                @bridge.value("small"),
                @bridge.get(v_entry, "reason"),
              ]),
            ])
            |> ignore
          }
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("my-entry")]),
            "append",
            [v_info],
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_entry, "state"),
                  @bridge.value("rejected"),
                ),
              ),
            ) {
            let v_revise : @bridge.V = @bridge.invoke(v_node.val, [
              @bridge.value("button"),
              @bridge.value("修改后重新投稿"),
              @bridge.value("secondary"),
            ])
            @bridge.put(v_revise, "type", @bridge.value("button")) |> ignore
            @bridge.put(
              v_revise,
              "disabled",
              @bridge.alternative(v_writing.val, () => {
                @bridge.value(!@bridge.truth(@bridge.invoke(v_open.val, [])))
              }),
            )
            |> ignore
            @bridge.put(
              v_revise,
              "onclick",
              @bridge.value(() => {
                @bridge.invoke(v_open_submission.val, [v_entry])
              }),
            )
            |> ignore
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("my-entry")]),
              "append",
              [v_revise],
            )
            |> ignore
          }
          if @bridge.truth(
              @bridge.call(
                @bridge.list([
                  @bridge.value("pending"),
                  @bridge.value("approved"),
                ]),
                "includes",
                [@bridge.get(v_entry, "state")],
              ),
            ) {
            let v_withdraw : @bridge.V = @bridge.invoke(v_node.val, [
              @bridge.value("button"),
              @bridge.value("撤回投稿"),
              @bridge.value("text-button"),
            ])
            @bridge.put(v_withdraw, "type", @bridge.value("button")) |> ignore
            @bridge.put(
              v_withdraw,
              "onclick",
              @bridge.value(() => {
                @bridge.invoke(v_perform.val, [
                  @bridge.value("withdraw"),
                  @bridge.object([("entry_id", @bridge.get(v_entry, "id"))]),
                ])
              }),
            )
            |> ignore
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("my-entry")]),
              "append",
              [v_withdraw],
            )
            |> ignore
          }
        }
        v_gallery.val = @bridge.alternative(
          @bridge.get(v_state.val, "gallery"),
          () => @bridge.list([]),
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("artwork-dialog")]),
                "open",
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.call(
                      @bridge.list(
                        @bridge.spread([
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(v_gallery.val, "map", [
                              @bridge.value((v_e : @bridge.V) => {
                                @bridge.get(v_e, "generation_id")
                              }),
                            ]),
                          ]),
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(v_jobs, "map", [
                              @bridge.value((v_j : @bridge.V) => {
                                @bridge.get(v_j, "id")
                              }),
                            ]),
                          ]),
                          @bridge.call(@bridge.global("Array"), "from", [
                            @bridge.call(
                              @bridge.alternative(
                                @bridge.get(v_state.val, "review_queue"),
                                () => @bridge.list([]),
                              ),
                              "map",
                              [
                                @bridge.value((v_item : @bridge.V) => {
                                  @bridge.get(
                                    @bridge.get(v_item, "generation"),
                                    "id",
                                  )
                                }),
                              ],
                            ),
                          ]),
                        ]),
                      ),
                      "includes",
                      [
                        @bridge.get(
                          @bridge.get(
                            @bridge.invoke(v__dollar.val, [
                              @bridge.value("artwork-image"),
                            ]),
                            "dataset",
                          ),
                          "job",
                        ),
                      ],
                    ),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("artwork-dialog")]),
            "close",
            [],
          )
          |> ignore
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("artwork-image")]),
            "removeAttribute",
            [@bridge.value("src")],
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("gallery-empty")]),
          "hidden",
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_gallery.val, "length"),
              @bridge.value(0),
              ">",
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote-note")]),
          "hidden",
          @bridge.and_then(
            @bridge.value(!@bridge.truth(@bridge.get(v_gallery.val, "length"))),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(v_state.val, "voting_url")),
              )
            },
          ),
        )
        |> ignore
        if @bridge.truth(v_gallery_changed) {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("gallery-grid")]),
            "replaceChildren",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_gallery.val, "map", [
                  @bridge.value((v_entry2 : @bridge.V) => {
                    let v_card : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("article"),
                      {
                        @bridge.value(0) |> ignore
                        @bridge.missing
                      },
                      @bridge.value("gallery-card"),
                    ])
                    @bridge.put(
                      @bridge.get(v_card, "dataset"),
                      "entryId",
                      @bridge.get(v_entry2, "id"),
                    )
                    |> ignore
                    @bridge.put(
                      v_card,
                      "tabIndex",
                      @bridge.value(-@bridge.number(@bridge.value(1))),
                    )
                    |> ignore
                    @bridge.call(v_card, "append", [
                      @bridge.invoke(v_image.val, [
                        @bridge.get(v_entry2, "generation_id"),
                        @bridge.get(v_entry2, "title"),
                      ]),
                      @bridge.invoke(v_node.val, [
                        @bridge.value("h3"),
                        @bridge.get(v_entry2, "title"),
                      ]),
                      @bridge.invoke(v_node.val, [
                        @bridge.value("p"),
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_entry2, "display_name")) +
                          " · 作品 " +
                          @bridge.text(
                            @bridge.call(@bridge.get(v_entry2, "id"), "slice", [
                              @bridge.value(0),
                              @bridge.value(8),
                            ]),
                          ) +
                          "",
                        ),
                      ]),
                    ])
                    |> ignore
                    let v_cast : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                      @bridge.value(""),
                      @bridge.value("secondary gallery-vote"),
                    ])
                    @bridge.put(v_cast, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_cast, "dataset"),
                      "voteEntry",
                      @bridge.get(v_entry2, "id"),
                    )
                    |> ignore
                    @bridge.put(v_cast, "hidden", @bridge.value(true)) |> ignore
                    @bridge.put(
                      v_cast,
                      "onclick",
                      @bridge.value(() => {
                        @bridge.invoke(v_perform.val, [
                          @bridge.value("vote"),
                          @bridge.object([
                            ("entry_id", @bridge.get(v_entry2, "id")),
                            (
                              "intent",
                              @bridge.call(
                                @bridge.global("crypto"),
                                "randomUUID",
                                [],
                              ),
                            ),
                          ]),
                          @bridge.value("vote-feedback"),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.call(v_card, "append", [v_cast]) |> ignore
                    let v_share : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                      @bridge.value("分享作品"),
                      @bridge.value("text-button"),
                    ])
                    @bridge.put(v_share, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.put(
                      v_share,
                      "onclick",
                      @bridge.value(() => {
                        @bridge.call(v_sharing.val, "open", [
                          @bridge.get(v_entry2, "id"),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.call(v_card, "append", [v_share]) |> ignore
                    let v_remove : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                      @bridge.value("撤下作品"),
                      @bridge.value("text-button"),
                    ])
                    @bridge.put(v_remove, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_remove, "dataset"),
                      "disqualifyEntry",
                      @bridge.get(v_entry2, "id"),
                    )
                    |> ignore
                    @bridge.put(v_remove, "hidden", @bridge.value(true))
                    |> ignore
                    @bridge.put(
                      v_remove,
                      "onclick",
                      @bridge.value(() => {
                        ({
                          v_disqualify_entry.val = @bridge.get(v_entry2, "id")
                          v_disqualify_entry.val
                        })
                        |> ignore
                        @bridge.put(
                          @bridge.invoke(v__dollar.val, [
                            @bridge.value("disqualify-work"),
                          ]),
                          "textContent",
                          @bridge.get(v_entry2, "title"),
                        )
                        |> ignore
                        @bridge.put(
                          @bridge.invoke(v__dollar.val, [
                            @bridge.value("disqualify-reason"),
                          ]),
                          "value",
                          @bridge.value(""),
                        )
                        |> ignore
                        @bridge.invoke(v_notice.val, [
                          @bridge.value(""),
                          @bridge.value(false),
                          @bridge.value("disqualify-notice"),
                        ])
                        |> ignore
                        @bridge.call(
                          @bridge.invoke(v__dollar.val, [
                            @bridge.value("disqualify-dialog"),
                          ]),
                          "showModal",
                          [],
                        )
                        |> ignore
                        @bridge.invoke(v_fit_dialog.val, []) |> ignore
                        @bridge.call(
                          @bridge.invoke(v__dollar.val, [
                            @bridge.value("disqualify-reason"),
                          ]),
                          "focus",
                          [],
                        )
                        |> ignore
                        @bridge.missing
                      }),
                    )
                    |> ignore
                    @bridge.call(v_card, "append", [v_remove]) |> ignore
                    return v_card
                  }),
                ]),
              ]),
            ]),
          )
          |> ignore
        }
        let v_vote : @bridge.V = @bridge.get(v_state.val, "voting_url")
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_vote)),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote")]),
          "textContent",
          if @bridge.truth(@bridge.get(v_state.val, "voting_preview")) {
            @bridge.value("预览投票页（不计票） ↗")
          } else {
            @bridge.value("为喜欢的作品投一票 ↗")
          },
        )
        |> ignore
        if @bridge.truth(v_vote) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("vote")]),
            "href",
            v_vote,
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote-note")]),
          "textContent",
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    v_now.val,
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(v_ev, "voting_opens_ms"),
                    ]),
                    ">=",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_now.val,
                      @bridge.invoke(@bridge.global("Number"), [
                        @bridge.get(v_ev, "voting_closes_ms"),
                      ]),
                      "<",
                    ),
                  )
                },
              ),
            ) {
            if @bridge.truth(v_vote) {
              if @bridge.truth(@bridge.get(v_state.val, "voting_preview")) {
                @bridge.value(
                  "作品名单已锁定。当前为投票预览，不记录票数；正式投票入口稍后公布。",
                )
              } else {
                @bridge.value(
                  "作品名单已锁定。到腾讯文档，为喜欢的灵感加油。",
                )
              }
            } else {
              @bridge.value(
                "投票入口正在准备，主办配置后会出现在这里。",
              )
            }
          } else {
            @bridge.value(
              "过审作品会出现在这里。投票开放后，可以为喜欢的作品加油。",
            )
          },
        )
        |> ignore
        @bridge.invoke(v_render_voting.val, []) |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("awards")]),
          "hidden",
          @bridge.value(
            !@bridge.truth(
              @bridge.get(@bridge.get(v_state.val, "awards"), "length"),
            ),
          ),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("awards")]),
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(
                @bridge.alternative(@bridge.get(v_state.val, "awards"), () => {
                  @bridge.list([])
                }),
                "map",
                [
                  @bridge.value((v_award : @bridge.V) => {
                    let v_entry2 : @bridge.V = @bridge.call(
                      v_gallery.val,
                      "find",
                      [
                        @bridge.value((v_e : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_e, "id"),
                              @bridge.get(v_award, "entry_id"),
                            ),
                          )
                        }),
                      ],
                    )
                    let v_card : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("article"),
                      @bridge.missing,
                      @bridge.value(
                        "award-card award-" +
                        @bridge.text(@bridge.get(v_award, "prize")) +
                        "",
                      ),
                    ])
                    let v_art : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("i"),
                      @bridge.missing,
                      @bridge.value(
                        "prize-mini prize-" +
                        @bridge.text(
                          @bridge.alternative(
                            @bridge.get(
                              @bridge.object([
                                ("creative", @bridge.value("figure")),
                                ("popular", @bridge.value("tote")),
                                ("coffee", @bridge.value("coffee")),
                              ]),
                              @bridge.text(@bridge.get(v_award, "prize")),
                            ),
                            () => @bridge.value("coffee"),
                          ),
                        ) +
                        "",
                      ),
                    ])
                    @bridge.call(v_art, "setAttribute", [
                      @bridge.value("aria-hidden"),
                      @bridge.value("true"),
                    ])
                    |> ignore
                    let v_text : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("div"),
                    ])
                    @bridge.call(v_text, "append", [
                      @bridge.invoke(v_node.val, [
                        @bridge.value("span"),
                        @bridge.get(
                          v_prize_labels.val,
                          @bridge.text(@bridge.get(v_award, "prize")),
                        ),
                        @bridge.value("fine-print"),
                      ]),
                      @bridge.invoke(v_node.val, [
                        @bridge.value("h3"),
                        @bridge.alternative(@bridge.get(v_entry2, "title"), () => {
                          @bridge.value("作品已撤回")
                        }),
                      ]),
                    ])
                    |> ignore
                    if @bridge.truth(v_entry2) {
                      @bridge.call(v_text, "append", [
                        @bridge.invoke(v_node.val, [
                          @bridge.value("p"),
                          @bridge.get(v_entry2, "display_name"),
                        ]),
                      ])
                      |> ignore
                    }
                    @bridge.call(v_text, "append", [
                      @bridge.invoke(v_node.val, [
                        @bridge.value("p"),
                        @bridge.get(v_award, "reason"),
                      ]),
                    ])
                    |> ignore
                    @bridge.call(v_card, "append", [v_art, v_text]) |> ignore
                    return v_card
                  }),
                ],
              ),
            ]),
          ]),
        )
        |> ignore
        if @bridge.truth(v_changed) {
          @bridge.invoke(v_render_host.val, []) |> ignore
        }
        @bridge.invoke(v_render_host_controls.val, []) |> ignore
        @bridge.invoke(v_render_own_wall.val, []) |> ignore
        @bridge.call(v_sharing.val, "update", []) |> ignore
        @bridge.invoke(v_show_personal_progress.val, []) |> ignore
        @bridge.invoke(v_land.val, []) |> ignore
        if @bridge.truth(
            @bridge.and_then(v_shared_target.val, () => {
              @bridge.value(!@bridge.truth(v_shared_target_handled.val))
            }),
          ) {
          ({
            v_shared_target_handled.val = @bridge.value(true)
            v_shared_target_handled.val
          })
          |> ignore
          @bridge.invoke(v_show_wall.val, [@bridge.value("public")]) |> ignore
          let v_target : @bridge.V = @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [
                  @bridge.get(
                    @bridge.invoke(v__dollar.val, [
                      @bridge.value("gallery-grid"),
                    ]),
                    "children",
                  ),
                ]),
              ]),
            ),
            "find",
            [
              @bridge.value((v_card : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_card, "dataset"), "entryId"),
                    v_shared_target.val,
                  ),
                )
              }),
            ],
          )
          if @bridge.truth(v_target) {
            @bridge.call(v_target, "scrollIntoView", [
              @bridge.object([
                ("block", @bridge.value("center")),
                ("behavior", @bridge.value("instant")),
              ]),
            ])
            |> ignore
            @bridge.call(v_target, "focus", [
              @bridge.object([("preventScroll", @bridge.value(true))]),
            ])
            |> ignore
          } else {
            @bridge.invoke(v_notice.val, [
              @bridge.value(
                "这件作品暂不可公开展示，可以看看其他作品。",
              ),
              @bridge.value(false),
              @bridge.value("vote-feedback"),
            ])
            |> ignore
          }
        }
        @bridge.missing
      })
      v_show_wall.val = @bridge.value((v_value : @bridge.V) => {
        ({
          v_wall.val = v_value
          v_wall.val
        })
        |> ignore
        if @bridge.truth(v_state.val) {
          @bridge.invoke(v_render_own_wall.val, []) |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_wall.val, @bridge.value("mine"))),
            ) {
            @bridge.invoke(v_show_personal_progress.val, [@bridge.value(true)])
            |> ignore
          }
        }
        @bridge.missing
      })
      v_render_history.val = @bridge.value((
        v_mine : @bridge.V,
        v_has_works : @bridge.V,
      ) => {
        let v_activity : Ref[@bridge.V] = Ref(@bridge.missing)
        v_activity.val = @bridge.get(@bridge.get(v_state.val, "activity"), "id")
        let v_person : @bridge.V = v_actor.val
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_activity.val)), () => {
              @bridge.value(
                !@bridge.equal(
                  v_activity.val,
                  @bridge.call(v_params.val, "get", [@bridge.value("activity")]),
                ),
              )
            }),
          ) {
          @bridge.invoke(v_clear_history.val, []) |> ignore
          return @bridge.missing
        }
        let mut v_prior : @bridge.V = @bridge.value("")
        if @bridge.truth(@bridge.value(!@bridge.truth(v_person))) {
          match
            @bridge.attempt(() => {
              ({
                v_prior = @bridge.invoke(
                  @bridge.get(bindings, "previousActivity"),
                  [
                    @bridge.global("sessionStorage"),
                    v_scope.val,
                    @bridge.value("visitor"),
                    v_activity.val,
                    @bridge.and_then(v_has_works, () => {
                      @bridge.invoke(@bridge.global("Boolean"), [
                        @bridge.get(
                          @bridge.get(v_state.val, "viewer"),
                          "guest_id",
                        ),
                      ])
                    }),
                  ],
                )
                v_prior
              })
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
        }
        let v_panel : @bridge.V = @bridge.invoke(v__dollar.val, [
          @bridge.value("older-works"),
        ])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_mine))) {
          @bridge.invoke(v_clear_history.val, []) |> ignore
          return @bridge.missing
        }
        if @bridge.truth(v_history_request.val) {
          return @bridge.missing
        }
        let v_draw : @bridge.V = @bridge.value((v_rounds : @bridge.V) => {
          @bridge.call(
            v_panel,
            "replaceChildren",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_rounds, "map", [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_36015 : @bridge.V = arg_0
                    let v_id : @bridge.V = @bridge.get(group_36015, "id")
                    let v_title : @bridge.V = @bridge.get(group_36015, "title")
                    let v_url : @bridge.V = @bridge.construct(
                      @bridge.global("URL"),
                      [
                        @bridge.value("coffee-contest.html"),
                        @bridge.get(@bridge.global("location"), "href"),
                      ],
                    )
                    if @bridge.truth(v_scope.val) {
                      @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                        @bridge.get(v_scope.val, "key"),
                        @bridge.get(v_scope.val, "value"),
                      ])
                      |> ignore
                    }
                    @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                      @bridge.value("activity"),
                      v_id,
                    ])
                    |> ignore
                    @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                      @bridge.value("wall"),
                      @bridge.value("mine"),
                    ])
                    |> ignore
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(
                            v_origin.val,
                            @bridge.value("street-cafe"),
                          ),
                        ),
                      ) {
                      @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                        @bridge.value("source"),
                        v_origin.val,
                      ])
                      |> ignore
                    }
                    @bridge.put(v_url, "hash", @bridge.value("gallery"))
                    |> ignore
                    let v_a : @bridge.V = @bridge.call(
                      @bridge.global("document"),
                      "createElement",
                      [@bridge.value("a")],
                    )
                    @bridge.put(v_a, "href", @bridge.get(v_url, "href"))
                    |> ignore
                    @bridge.put(
                      v_a,
                      "textContent",
                      if @bridge.truth(v_title) {
                        @bridge.add(@bridge.value("往期 · "), v_title)
                      } else {
                        @bridge.value("上次创作")
                      },
                    )
                    |> ignore
                    @bridge.put(v_a, "className", @bridge.value("text-button"))
                    |> ignore
                    return v_a
                  }),
                ]),
              ]),
            ]),
          )
          |> ignore
          @bridge.put(
            v_panel,
            "hidden",
            @bridge.value(
              @bridge.equal(@bridge.get(v_rounds, "length"), @bridge.value(0)),
            ),
          )
          |> ignore
          @bridge.missing
        })
        if @bridge.truth(@bridge.value(!@bridge.truth(v_person))) {
          @bridge.invoke(v_draw, [
            if @bridge.truth(v_prior) {
              @bridge.list([@bridge.object([("id", v_prior)])])
            } else {
              @bridge.list([])
            },
          ])
          |> ignore
          return @bridge.missing
        }
        let v_request : @bridge.V = {
          v_history_request.val = @bridge.construct(
            @bridge.global("AbortController"),
            [],
          )
          v_history_request.val
        }
        @bridge.call(
          @bridge.call(
            @bridge.call(
              @bridge.invoke(@bridge.global("fetch"), [
                @bridge.add(
                  @bridge.value("./api/program/returns/"),
                  @bridge.invoke(@bridge.global("encodeURIComponent"), [
                    v_activity.val,
                  ]),
                ),
                @bridge.object([
                  ("cache", @bridge.value("no-store")),
                  ("credentials", @bridge.value("same-origin")),
                  ("signal", @bridge.get(v_request, "signal")),
                ]),
              ]),
              "then",
              [
                @bridge.value((v_response : @bridge.V) => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_response, "ok")),
                      ),
                    ) {
                    return @bridge.throw_error(
                      @bridge.construct(@bridge.global("Error"), [
                        @bridge.value("history"),
                      ]),
                    )
                  }
                  return @bridge.call(v_response, "json", [])
                }),
              ],
            ),
            "then",
            [
              @bridge.value((v_value : @bridge.V) => {
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(v_history_request.val, v_request),
                        ),
                        () => {
                          @bridge.value(!@bridge.equal(v_person, v_actor.val))
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_value, "account_id"),
                            v_person,
                          ),
                        )
                      },
                    ),
                  ) {
                  return @bridge.missing
                }
                @bridge.invoke(v_draw, [
                  @bridge.call(@bridge.get(v_value, "activities"), "sort", [
                    @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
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
                      )
                    }),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
            ],
          ),
          "catch",
          [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(v_history_request.val, v_request),
                    ),
                    () => @bridge.value(!@bridge.equal(v_person, v_actor.val)),
                  ),
                ) {
                return @bridge.missing
              }
              let v_retry : @bridge.V = @bridge.call(
                @bridge.global("document"),
                "createElement",
                [@bridge.value("button")],
              )
              @bridge.put(v_retry, "type", @bridge.value("button")) |> ignore
              @bridge.put(v_retry, "className", @bridge.value("text-button"))
              |> ignore
              @bridge.put(
                v_retry,
                "textContent",
                @bridge.value("重新加载往期作品"),
              )
              |> ignore
              @bridge.put(
                v_retry,
                "onclick",
                @bridge.value(() => {
                  @bridge.invoke(v_clear_history.val, []) |> ignore
                  @bridge.invoke(v_render_history.val, [
                    @bridge.value(true),
                    v_has_works,
                  ])
                  |> ignore
                  @bridge.missing
                }),
              )
              |> ignore
              @bridge.call(v_panel, "replaceChildren", [v_retry]) |> ignore
              @bridge.put(v_panel, "hidden", @bridge.value(false)) |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.missing
      })
      v_render_own_wall.val = @bridge.value(() => {
        let v_mine : @bridge.V = @bridge.alternative(
          @bridge.value(@bridge.equal(v_wall.val, @bridge.value("mine"))),
          () => {
            @bridge.and_then(
              @bridge.value(@bridge.equal(v_wall.val, @bridge.value("auto"))),
              () => {
                @bridge.invoke(@bridge.global("Boolean"), [
                  @bridge.get(@bridge.get(v_state.val, "generations"), "length"),
                ])
              },
            )
          },
        )
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("wall-public")]),
          "setAttribute",
          [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.value(!@bridge.truth(v_mine)),
            ]),
          ],
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("wall-mine")]),
          "setAttribute",
          [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [v_mine]),
          ],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("gallery-grid")]),
          "hidden",
          v_mine,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("gallery-empty")]),
          "hidden",
          @bridge.alternative(v_mine, () => {
            @bridge.invoke(@bridge.global("Boolean"), [
              @bridge.get(@bridge.get(v_state.val, "gallery"), "length"),
            ])
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("own-wall")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_mine)),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("own-wall-tools")]),
          "hidden",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_mine)), () => {
                @bridge.value(!@bridge.truth(v_actor.val))
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.get(v_state.val, "entries"), "length"),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(@bridge.get(bindings, "claimGroup"), [
                    @bridge.get(v_state.val, "event"),
                    @bridge.add(
                      @bridge.call(@bridge.global("Date"), "now", []),
                      v_clock_offset.val,
                    ),
                  ]),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote-note")]),
          "hidden",
          @bridge.alternative(v_mine, () => {
            @bridge.and_then(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_state.val, "gallery"), "length"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_state.val, "voting_url")),
                )
              },
            )
          }),
        )
        |> ignore
        if @bridge.truth(v_mine) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("my-entry")]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
        }
        let v_works : @bridge.V = @bridge.invoke(v_personal_works.val, [
          v_state.val,
        ])
        let v_jobs : @bridge.V = @bridge.call(v_works, "map", [
          @bridge.value((v_item : @bridge.V) => @bridge.get(v_item, "job")),
        ])
        @bridge.invoke(v_render_history.val, [
          v_mine,
          @bridge.value(
            @bridge.compare(
              @bridge.get(v_jobs, "length"),
              @bridge.value(0),
              ">",
            ),
          ),
        ])
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("own-wall-empty")]),
          "hidden",
          @bridge.alternative(@bridge.value(!@bridge.truth(v_mine)), () => {
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_jobs, "length"),
                @bridge.value(0),
                ">",
              ),
            )
          }),
        )
        |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(v_mine, () => {
                @bridge.value(!@bridge.truth(@bridge.get(v_jobs, "length")))
              }),
              () => @bridge.invoke(v_active.val, []),
            ),
          ) {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("own-wall")]),
            "replaceChildren",
            [],
          )
          |> ignore
          ({
            v_own_wall_key.val = @bridge.value("")
            v_own_wall_key.val
          })
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("own-wall-empty")]),
            "textContent",
            @bridge.invoke(v_generation_status.val, [
              @bridge.call(@bridge.get(v_state.val, "generations"), "find", [
                @bridge.value((v_job : @bridge.V) => {
                  @bridge.call(
                    @bridge.list([
                      @bridge.value("queued"),
                      @bridge.value("running"),
                      @bridge.value("needs_reconcile"),
                    ]),
                    "includes",
                    [@bridge.get(v_job, "state")],
                  )
                }),
              ]),
              @bridge.add(
                @bridge.call(@bridge.global("Date"), "now", []),
                v_clock_offset.val,
              ),
              @bridge.get(v_state.val, "activity"),
            ]),
          )
          |> ignore
          return @bridge.missing
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("own-wall-empty")]),
          "textContent",
          @bridge.value(
            "生成或上传的作品会保存在这里，投稿后可以查看审核状态。",
          ),
        )
        |> ignore
        let v_key : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.list([
              v_jobs,
              @bridge.get(v_state.val, "entries"),
              @bridge.get(v_state.val, "gallery"),
              v_writing.val,
              @bridge.invoke(v_open.val, []),
              v_actor.val,
            ]),
          ],
        )
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_key, v_own_wall_key.val)),
          ) {
          return @bridge.missing
        }
        ({
          v_own_wall_key.val = v_key
          v_own_wall_key.val
        })
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("own-wall")]),
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(v_works, "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_38789 : @bridge.V = arg_0
                  let v_job : @bridge.V = @bridge.get(group_38789, "job")
                  let v_entry : @bridge.V = @bridge.get(group_38789, "entry")
                  let v_title : Ref[@bridge.V] = Ref(@bridge.missing)
                  let v_card : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("article"),
                    @bridge.missing,
                    @bridge.value("gallery-card own-work"),
                  ])
                  v_title.val = @bridge.alternative(
                    @bridge.get(v_entry, "title"),
                    () => {
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_job, "source"),
                              @bridge.value("upload"),
                            ),
                          ),
                        ) {
                        @bridge.value("上传的作品")
                      } else {
                        @bridge.value("我的创作")
                      }
                    },
                  )
                  let v_status : @bridge.V = if @bridge.truth(v_entry) {
                    @bridge.alternative(
                      @bridge.get(
                        v_entry_labels.val,
                        @bridge.text(@bridge.get(v_entry, "state")),
                      ),
                      () => @bridge.get(v_entry, "state"),
                    )
                  } else {
                    @bridge.value("未投稿")
                  }
                  let v_preview : @bridge.V = @bridge.invoke(v_image.val, [
                    @bridge.get(v_job, "id"),
                    v_title.val,
                  ])
                  @bridge.call(v_preview, "setAttribute", [
                    @bridge.value("aria-label"),
                    @bridge.value(
                      "查看" +
                      @bridge.text(v_title.val) +
                      "原图，状态：" +
                      @bridge.text(v_status) +
                      "",
                    ),
                  ])
                  |> ignore
                  @bridge.call(v_preview, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("span"),
                      v_status,
                      @bridge.value(
                        "entry-status state-" +
                        @bridge.text(
                          @bridge.alternative(@bridge.get(v_entry, "state"), () => {
                            @bridge.value("draft")
                          }),
                        ) +
                        "",
                      ),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(v_card, "append", [v_preview]) |> ignore
                  @bridge.call(v_card, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("h3"),
                      @bridge.alternative(@bridge.get(v_entry, "title"), () => {
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_job, "source"),
                                @bridge.value("upload"),
                              ),
                            ),
                          ) {
                          @bridge.value("上传的作品")
                        } else {
                          @bridge.value("未命名作品")
                        }
                      }),
                    ]),
                  ])
                  |> ignore
                  if @bridge.truth(@bridge.get(v_entry, "reason")) {
                    @bridge.call(v_card, "append", [
                      @bridge.invoke(v_node.val, [
                        @bridge.value("p"),
                        @bridge.get(v_entry, "reason"),
                        @bridge.value("review-reason"),
                      ]),
                    ])
                    |> ignore
                  }
                  let v_controls : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("div"),
                    @bridge.missing,
                    @bridge.value("own-work-actions"),
                  ])
                  if @bridge.truth(
                      @bridge.and_then(v_entry, () => {
                        @bridge.invoke(
                          @bridge.get(bindings, "shareableEntry"),
                          [v_state.val, @bridge.get(v_entry, "id")],
                        )
                      }),
                    ) {
                    let v_share : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                      @bridge.value("分享作品"),
                      @bridge.value("secondary"),
                    ])
                    @bridge.put(v_share, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.put(
                      v_share,
                      "onclick",
                      @bridge.value(() => {
                        @bridge.call(v_sharing.val, "open", [
                          @bridge.get(v_entry, "id"),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.call(v_controls, "append", [v_share]) |> ignore
                  }
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(!@bridge.truth(v_entry)),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.list([
                                  @bridge.value("pending"),
                                  @bridge.value("approved"),
                                  @bridge.value("disqualified"),
                                ]),
                                "includes",
                                [@bridge.get(v_entry, "state")],
                              ),
                            ),
                          )
                        },
                      ),
                    ) {
                    let v_submit : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "state"),
                              @bridge.value("rejected"),
                            ),
                          ),
                        ) {
                        @bridge.value("修改后重新投稿")
                      } else {
                        @bridge.value("用这张参赛")
                      },
                      @bridge.value("secondary"),
                    ])
                    @bridge.put(v_submit, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.put(
                      v_submit,
                      "disabled",
                      @bridge.alternative(v_writing.val, () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.invoke(v_open.val, [])),
                        )
                      }),
                    )
                    |> ignore
                    @bridge.put(
                      v_submit,
                      "onclick",
                      @bridge.value(() => {
                        ({
                          v_selected.val = @bridge.get(v_job, "id")
                          v_selected.val
                        })
                        |> ignore
                        @bridge.invoke(v_save_draft.val, []) |> ignore
                        if @bridge.truth(
                            @bridge.value(!@bridge.truth(v_actor.val)),
                          ) {
                          ({
                            v_after_auth.val = @bridge.value("submit")
                            v_after_auth.val
                          })
                          |> ignore
                          @bridge.call(v_auth.val, "open", []) |> ignore
                        } else {
                          @bridge.invoke(v_open_submission.val, [
                            @bridge.alternative(v_entry, () => {
                              @bridge.null_value
                            }),
                          ])
                          |> ignore
                        }
                        @bridge.missing
                      }),
                    )
                    |> ignore
                    @bridge.call(v_controls, "append", [v_submit]) |> ignore
                  }
                  if @bridge.truth(
                      @bridge.and_then(v_entry, () => {
                        @bridge.call(
                          @bridge.list([
                            @bridge.value("pending"),
                            @bridge.value("approved"),
                          ]),
                          "includes",
                          [@bridge.get(v_entry, "state")],
                        )
                      }),
                    ) {
                    let v_withdraw : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                      @bridge.value("撤回参赛"),
                      @bridge.value("text-button"),
                    ])
                    @bridge.put(v_withdraw, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.put(v_withdraw, "disabled", v_writing.val) |> ignore
                    @bridge.put(
                      v_withdraw,
                      "onclick",
                      @bridge.value(() => {
                        @bridge.invoke(v_perform.val, [
                          @bridge.value("withdraw"),
                          @bridge.object([
                            ("entry_id", @bridge.get(v_entry, "id")),
                          ]),
                          @bridge.value("vote-feedback"),
                        ])
                      }),
                    )
                    |> ignore
                    @bridge.call(v_controls, "append", [v_withdraw]) |> ignore
                  }
                  @bridge.call(v_card, "append", [v_controls]) |> ignore
                  return v_card
                }),
              ]),
            ]),
          ]),
        )
        |> ignore
        @bridge.missing
      })
      v_render_voting.val = @bridge.value(() => {
        let v_voting : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_counts : Ref[@bridge.V] = Ref(@bridge.missing)
        v_voting.val = @bridge.get(v_state.val, "voting")
        let v_builtin : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(v_voting.val, "mode"),
            @bridge.value("builtin"),
          ),
        )
        let v_eligible : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.call(@bridge.get(v_state.val, "gallery"), "map", [
            @bridge.value((v_e : @bridge.V) => @bridge.get(v_e, "id")),
          ]),
        ])
        let v_roster : @bridge.V = @bridge.invoke(@bridge.global("Boolean"), [
          @bridge.method_if(@bridge.get(v_voting.val, "counts"), "some", [
            @bridge.value((v_row : @bridge.V) => {
              @bridge.and_then(@bridge.get(v_row, "eligible"), () => {
                @bridge.call(v_eligible, "has", [@bridge.get(v_row, "entry_id")])
              })
            }),
          ]),
        ])
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("leaderboard")]),
          "hidden",
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_builtin)), () => {
              @bridge.value(!@bridge.truth(v_roster))
            }),
            () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_voting.val, "phase"),
                  @bridge.value("waiting"),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("cancel-vote")]),
          "hidden",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_builtin)), () => {
                @bridge.value(!@bridge.truth(v_actor.val))
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(v_voting.val, "my_entry_id")),
                )
              },
            ),
            () => {
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(v_voting.val, "phase"),
                  @bridge.value("open"),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("cancel-vote")]),
          "disabled",
          v_writing.val,
        )
        |> ignore
        let v_own : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.call(
            @bridge.alternative(@bridge.get(v_state.val, "entries"), () => {
              @bridge.list([])
            }),
            "map",
            [@bridge.value((v_entry : @bridge.V) => @bridge.get(v_entry, "id"))],
          ),
        ])
        v_counts.val = @bridge.construct(@bridge.global("Map"), [
          @bridge.call(
            @bridge.alternative(@bridge.get(v_voting.val, "counts"), () => {
              @bridge.list([])
            }),
            "map",
            [
              @bridge.value((v_row : @bridge.V) => {
                @bridge.list([@bridge.get(v_row, "entry_id"), v_row])
              }),
            ],
          ),
        ])
        @bridge.call(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("gallery-grid")]),
            "querySelectorAll",
            [@bridge.value("[data-vote-entry]")],
          ),
          "forEach",
          [
            @bridge.value((v_button : @bridge.V) => {
              let v_id : @bridge.V = @bridge.get(
                @bridge.get(v_button, "dataset"),
                "voteEntry",
              )
              let v_count : @bridge.V = @bridge.call(v_counts.val, "get", [v_id])
              let v_chosen : @bridge.V = @bridge.value(
                @bridge.equal(@bridge.get(v_voting.val, "my_entry_id"), v_id),
              )
              @bridge.put(
                v_button,
                "hidden",
                @bridge.alternative(@bridge.value(!@bridge.truth(v_builtin)), () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_voting.val, "phase"),
                      @bridge.value("waiting"),
                    ),
                  )
                }),
              )
              |> ignore
              @bridge.call(v_button, "setAttribute", [
                @bridge.value("aria-pressed"),
                @bridge.invoke(@bridge.global("String"), [v_chosen]),
              ])
              |> ignore
              @bridge.put(
                v_button,
                "disabled",
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(v_writing.val, () => {
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_voting.val, "phase"),
                            @bridge.value("open"),
                          ),
                        )
                      }),
                      () => @bridge.call(v_own, "has", [v_id]),
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_count, "eligible"),
                          @bridge.value(false),
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.invoke(@bridge.global("Boolean"), [
                      @bridge.and_then(v_actor.val, () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(v_voting.val, "can_vote")),
                        )
                      }),
                    ])
                  },
                ),
              )
              |> ignore
              @bridge.put(
                v_button,
                "textContent",
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_voting.val, "phase"),
                        @bridge.value("closed"),
                      ),
                    ),
                  ) {
                  @bridge.value(
                    "" +
                    @bridge.text(
                      @bridge.alternative(@bridge.get(v_count, "votes"), () => {
                        @bridge.value(0)
                      }),
                    ) +
                    " 票 · 已封榜",
                  )
                } else {
                  @bridge.value(
                    "" +
                    @bridge.text(
                      if @bridge.truth(@bridge.call(v_own, "has", [v_id])) {
                        @bridge.value("你的作品")
                      } else if @bridge.truth(v_chosen) {
                        @bridge.value("已投这张")
                      } else if @bridge.truth(v_actor.val) {
                        @bridge.value("投给这张")
                      } else {
                        @bridge.value("登录后投票")
                      },
                    ) +
                    " · " +
                    @bridge.text(
                      @bridge.alternative(@bridge.get(v_count, "votes"), () => {
                        @bridge.value(0)
                      }),
                    ) +
                    " 票",
                  )
                },
              )
              |> ignore
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.value(!@bridge.truth(v_actor.val)),
                      () => v_builtin,
                    ),
                    () => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_voting.val, "phase"),
                          @bridge.value("open"),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.put(
                  v_button,
                  "disabled",
                  @bridge.alternative(v_writing.val, () => {
                    @bridge.value(
                      !@bridge.truth(@bridge.get(v_count, "eligible")),
                    )
                  }),
                )
                |> ignore
              }
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_state.val, "activity"),
                          "generation_allowed",
                        ),
                        @bridge.value(false),
                      ),
                    ),
                    () => v_refresh_error.val,
                  ),
                ) {
                @bridge.put(v_button, "disabled", @bridge.value(true)) |> ignore
              }
              @bridge.missing
            }),
          ],
        )
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_builtin))) {
          return @bridge.missing
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote")]),
          "hidden",
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_roster)), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_voting.val, "phase"),
                  @bridge.value("waiting"),
                ),
              )
            }),
            () => {
              @bridge.invoke(@bridge.global("Boolean"), [v_refresh_error.val])
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote")]),
          "href",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_voting.val, "phase"),
                  @bridge.value("closed"),
                ),
              ),
            ) {
            @bridge.value("#leaderboard")
          } else {
            @bridge.value("#gallery")
          },
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote")]),
          "removeAttribute",
          [@bridge.value("target")],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote")]),
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_voting.val, "phase"),
                  @bridge.value("closed"),
                ),
              ),
            ) {
            @bridge.value("查看封榜结果")
          } else {
            @bridge.value("为喜欢的作品投票")
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote-note")]),
          "hidden",
          @bridge.and_then(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_voting.val, "phase"),
                @bridge.value("waiting"),
              ),
            ),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_state.val, "gallery"), "length"),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote-note")]),
          "textContent",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_voting.val, "phase"),
                  @bridge.value("waiting"),
                ),
              ),
            ) {
            @bridge.value(
              "审核通过的作品将在投票开始时锁定名单。",
            )
          } else if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_voting.val, "phase"),
                  @bridge.value("open"),
                ),
              ),
            ) {
            @bridge.alternative(@bridge.get(v_voting.val, "rules"), () => {
              @bridge.value(
                "每个账户一张选票，可以改投或撤回，不能投给自己。",
              )
            })
          } else {
            @bridge.value(
              "投票已结束，结果已按截止时的有效选票封榜。" +
              @bridge.text(
                if @bridge.truth(
                    @bridge.call(
                      @bridge.alternative(@bridge.get(v_voting.val, "counts"), () => {
                        @bridge.list([])
                      }),
                      "some",
                      [
                        @bridge.value((v_row : @bridge.V) => {
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_row, "eligible")),
                          )
                        }),
                      ],
                    ),
                  ) {
                  @bridge.value(
                    "已撤回或下架的作品不再展示，封榜总票数保留历史记录。",
                  )
                } else {
                  @bridge.value("")
                },
              ) +
              "",
            )
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("voting-rules")]),
          "textContent",
          @bridge.value(
            "" +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_voting.val, "rules"), () => {
                @bridge.value(
                  "每个账户一张选票，可以改投或撤回，不能投给自己。",
                )
              }),
            ) +
            " 活动时间均为北京时间。",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("tally-status")]),
          "textContent",
          if @bridge.truth(@bridge.get(v_voting.val, "settled")) {
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_voting.val, "total_votes")) +
              " 张截止时有效票 · 已封榜",
            )
          } else {
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_voting.val, "total_votes")) +
              " 张有效票 · 每 4 秒更新",
            )
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("vote-version")]),
          "textContent",
          @bridge.value(
            "名单版本 " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_voting.val, "roster_version"), () => {
                @bridge.value(0)
              }),
            ) +
            " · " +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_voting.val, "roster_digest"), () => {
                @bridge.value("尚未锁定")
              }),
            ) +
            "" +
            @bridge.text(
              if @bridge.truth(@bridge.get(v_voting.val, "settled")) {
                @bridge.value(
                  "\n结算版本 " +
                  @bridge.text(@bridge.get(v_voting.val, "settlement_version")) +
                  " · " +
                  @bridge.text(@bridge.get(v_voting.val, "settlement_digest")) +
                  "",
                )
              } else {
                @bridge.value("")
              },
            ) +
            "",
          ),
        )
        |> ignore
        let v_rows : @bridge.V = @bridge.invoke(v_voting_rows.val, [v_state.val])
        let v_key : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "stringify",
          [v_rows],
        )
        if @bridge.truth(
            @bridge.value(!@bridge.equal(v_key, v_ranking_key.val)),
          ) {
          ({
            v_ranking_key.val = v_key
            v_ranking_key.val
          })
          |> ignore
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("leaderboard-list")]),
            "replaceChildren",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_rows, "map", [
                  @bridge.value((v_row : @bridge.V) => {
                    let v_title : Ref[@bridge.V] = Ref(@bridge.missing)
                    let v_entry : Ref[@bridge.V] = Ref(@bridge.missing)
                    let v_li : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("li"),
                      @bridge.missing,
                      @bridge.value("ranking-row"),
                    ])
                    let v_work : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                      @bridge.missing,
                      @bridge.value("ranking-work"),
                    ])
                    v_title.val = @bridge.invoke(v_node.val, [
                      @bridge.value("span"),
                      @bridge.get(v_row, "title"),
                    ])
                    v_entry.val = @bridge.call(
                      @bridge.get(v_state.val, "gallery"),
                      "find",
                      [
                        @bridge.value((v_entry : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "id"),
                              @bridge.get(v_row, "entry_id"),
                            ),
                          )
                        }),
                      ],
                    )
                    @bridge.put(v_work, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_work, "dataset"),
                      "rankingEntry",
                      @bridge.get(v_row, "entry_id"),
                    )
                    |> ignore
                    @bridge.call(v_work, "setAttribute", [
                      @bridge.value("aria-label"),
                      @bridge.value(
                        "查看榜单作品：" +
                        @bridge.text(@bridge.get(v_row, "title")) +
                        "",
                      ),
                    ])
                    |> ignore
                    if @bridge.truth(v_entry.val) {
                      let v_thumb : @bridge.V = @bridge.invoke(v_node.val, [
                        @bridge.value("img"),
                        @bridge.missing,
                        @bridge.value("ranking-thumb"),
                      ])
                      @bridge.put(
                        v_thumb,
                        "src",
                        @bridge.invoke(v_url.val, [
                          @bridge.value(
                            "images/" +
                            @bridge.text(
                              @bridge.get(v_entry.val, "generation_id"),
                            ) +
                            "/thumb",
                          ),
                        ]),
                      )
                      |> ignore
                      @bridge.put(v_thumb, "alt", @bridge.value("")) |> ignore
                      @bridge.put(v_thumb, "width", @bridge.value(48)) |> ignore
                      @bridge.put(v_thumb, "height", @bridge.value(48))
                      |> ignore
                      @bridge.put(v_thumb, "loading", @bridge.value("lazy"))
                      |> ignore
                      @bridge.put(v_thumb, "decoding", @bridge.value("async"))
                      |> ignore
                      @bridge.call(v_work, "append", [v_thumb]) |> ignore
                      @bridge.put(
                        v_work,
                        "onclick",
                        @bridge.value(() => {
                          @bridge.invoke(v_open_artwork.val, [
                            @bridge.get(v_entry.val, "generation_id"),
                            @bridge.get(v_row, "title"),
                          ])
                        }),
                      )
                      |> ignore
                    }
                    if @bridge.truth(@bridge.get(v_row, "display_name")) {
                      @bridge.call(v_title.val, "append", [
                        @bridge.invoke(v_node.val, [
                          @bridge.value("small"),
                          @bridge.get(v_row, "display_name"),
                        ]),
                      ])
                      |> ignore
                    }
                    @bridge.call(v_work, "append", [v_title.val]) |> ignore
                    @bridge.call(v_li, "append", [
                      @bridge.invoke(v_node.val, [
                        @bridge.value("strong"),
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.get(v_row, "rank"),
                        ]),
                      ]),
                      v_work,
                      @bridge.invoke(v_node.val, [
                        @bridge.value("strong"),
                        @bridge.value(
                          "" +
                          @bridge.text(@bridge.get(v_row, "votes")) +
                          " 票",
                        ),
                      ]),
                    ])
                    |> ignore
                    return v_li
                  }),
                ]),
              ]),
            ]),
          )
          |> ignore
        }
        @bridge.missing
      })
      v_clear_renewal.val = @bridge.value(() => {
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("renew-round")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("renew-round")]),
          "removeAttribute",
          [@bridge.value("href")],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("round-lesson")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("round-lesson")]),
          "textContent",
          @bridge.value(""),
        )
        |> ignore
        @bridge.missing
      })
      v_sync_renewal.val = @bridge.value(() => {
        @bridge.promise(() => {
          let v_link : @bridge.V = @bridge.checked_invoke(v__dollar.val, [
            @bridge.value("renew-round"),
          ])
          let v_eligible : @bridge.V = @bridge.and_then(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.and_then(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.get(
                        @bridge.checked_invoke(v__dollar.val, [
                          @bridge.value("recap"),
                        ]),
                        "open",
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.get(
                              @bridge.checked_invoke(v__dollar.val, [
                                @bridge.value("recap"),
                              ]),
                              "hidden",
                            ),
                          ),
                        )
                      },
                    ),
                    () => v_actor.val,
                  ),
                  () => {
                    @bridge.get(
                      @bridge.get(v_state.val, "activity"),
                      "management_allowed",
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(
                        @bridge.get(v_state.val, "activity"),
                        "status",
                      ),
                      @bridge.value("published"),
                    ),
                  )
                },
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(v_state.val, "recap"), "pending"),
                    @bridge.value(0),
                  ),
                )
              },
            ),
            () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_invoke(@bridge.global("Number"), [
                    @bridge.get(v_state.val, "server_ms"),
                  ]),
                  @bridge.checked_invoke(@bridge.global("Number"), [
                    @bridge.get(
                      @bridge.get(v_state.val, "event"),
                      "voting_closes_ms",
                    ),
                  ]),
                  ">=",
                ),
              )
            },
          )
          let v_key : @bridge.V = if @bridge.truth(v_eligible) {
            @bridge.checked_call(
              @bridge.list([
                v_actor.val,
                @bridge.get(@bridge.get(v_state.val, "activity"), "id"),
                @bridge.get(v_state.val, "revision"),
              ]),
              "join",
              [@bridge.value(":")],
            )
          } else {
            @bridge.value("")
          }
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_key, v_renewal_key.val)),
            ) {
            return @bridge.missing
          }
          ({
            v_renewal_key.val = v_key
            v_renewal_key.val
          })
          |> ignore
          @bridge.checked_invoke(v_clear_renewal.val, []) |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_eligible))) {
            return @bridge.missing
          }
          match
            @bridge.attempt_async(() => {
              let v_response : @bridge.V = @bridge.resolve(
                @bridge.checked_invoke(@bridge.global("fetch"), [
                  @bridge.value("./api/program/mine"),
                  @bridge.object([
                    ("cache", @bridge.value("no-store")),
                    ("credentials", @bridge.value("same-origin")),
                  ]),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
                ) {
                return Some(@bridge.missing)
              }
              let v_program : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_response, "json", []),
              )
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(!@bridge.equal(v_renewal_key.val, v_key)),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(
                            @bridge.get(v_program, "viewer"),
                            "account_id",
                          ),
                          v_actor.val,
                        ),
                      )
                    },
                  ),
                ) {
                return Some(@bridge.missing)
              }
              let v_round : @bridge.V = @bridge.checked_call(
                @bridge.get(v_program, "activities"),
                "find",
                [
                  @bridge.value((v_a : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_a, "id"),
                        @bridge.get(@bridge.get(v_state.val, "activity"), "id"),
                      ),
                    )
                  }),
                ],
              )
              if @bridge.truth(@bridge.get(v_round, "lesson")) {
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("round-lesson"),
                  ]),
                  "textContent",
                  @bridge.add(
                    @bridge.value("本期尝试 · "),
                    @bridge.get(v_round, "lesson"),
                  ),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("round-lesson"),
                  ]),
                  "hidden",
                  @bridge.value(false),
                )
                |> ignore
              }
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.checked_invoke(
                        @bridge.get(bindings, "renewalSource"),
                        [v_program, v_round],
                      ),
                    ),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              @bridge.put(
                v_link,
                "href",
                @bridge.add(
                  @bridge.value("./activity-program.html?renew="),
                  @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                    @bridge.get(v_round, "id"),
                  ]),
                ),
              )
              |> ignore
              @bridge.put(v_link, "hidden", @bridge.value(false)) |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => ()
          }
          @bridge.missing
        })
      })
      v_render_host_controls.val = @bridge.value(() => {
        let v_manager : @bridge.V = @bridge.and_then(
          @bridge.get(@bridge.get(v_state.val, "viewer"), "operator"),
          () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(v_state.val, "activity"),
                  "management_allowed",
                ),
                @bridge.value(false),
              ),
            )
          },
        )
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("moderation")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_manager)),
        )
        |> ignore
        let v_recap : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "recapLines"),
          [v_state.val],
        )
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("recap")]),
          "hidden",
          @bridge.value(!@bridge.truth(@bridge.get(v_recap, "length"))),
        )
        |> ignore
        @bridge.invoke(v_sync_renewal.val, []) |> ignore
        let v_recap_key : @bridge.V = if @bridge.truth(
            @bridge.get(v_recap, "length"),
          ) {
          @bridge.add(
            @bridge.add(
              @bridge.get(@bridge.get(v_state.val, "event"), "id"),
              @bridge.value("-"),
            ),
            @bridge.get(v_state.val, "revision"),
          )
        } else {
          @bridge.value("")
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(
                  @bridge.get(
                    @bridge.invoke(v__dollar.val, [@bridge.value("recap-lines")]),
                    "dataset",
                  ),
                  "version",
                ),
                v_recap_key,
              ),
            ),
          ) {
          @bridge.put(
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("recap-lines")]),
              "dataset",
            ),
            "version",
            v_recap_key,
          )
          |> ignore
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("recap-lines")]),
            "replaceChildren",
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_recap, "map", [
                  @bridge.value((v_line : @bridge.V) => {
                    @bridge.invoke(v_node.val, [@bridge.value("p"), v_line])
                  }),
                ]),
              ]),
            ]),
          )
          |> ignore
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("host-shortcut")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_manager)),
        )
        |> ignore
        @bridge.call(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("gallery-grid")]),
            "querySelectorAll",
            [@bridge.value("[data-disqualify-entry]")],
          ),
          "forEach",
          [
            @bridge.value((v_button : @bridge.V) => {
              @bridge.put(
                v_button,
                "hidden",
                @bridge.value(!@bridge.truth(v_manager)),
              )
              |> ignore
              @bridge.put(v_button, "disabled", v_writing.val) |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("confirm-disqualify")]),
          "disabled",
          v_writing.val,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("close-disqualify")]),
          "disabled",
          v_writing.val,
        )
        |> ignore
        if @bridge.truth(@bridge.value(!@bridge.truth(v_manager))) {
          if @bridge.truth(
              @bridge.get(
                @bridge.invoke(v__dollar.val, [
                  @bridge.value("disqualify-dialog"),
                ]),
                "open",
              ),
            ) {
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("disqualify-dialog")]),
              "close",
              [],
            )
            |> ignore
          }
          return @bridge.missing
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("host-shortcut")]),
          "textContent",
          if @bridge.truth(
              @bridge.get(@bridge.get(v_state.val, "review_queue"), "length"),
            ) {
            @bridge.value(
              "审核投稿 · " +
              @bridge.text(
                @bridge.get(@bridge.get(v_state.val, "review_queue"), "length"),
              ) +
              " 条待审",
            )
          } else {
            @bridge.value("管理活动")
          },
        )
        |> ignore
        let v_voting_locked : @bridge.V = @bridge.value(
          @bridge.compare(
            @bridge.add(
              @bridge.call(@bridge.global("Date"), "now", []),
              v_clock_offset.val,
            ),
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(@bridge.get(v_state.val, "event"), "voting_opens_ms"),
            ]),
            ">=",
          ),
        )
        let v_builtin : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(@bridge.get(v_state.val, "voting"), "mode"),
            @bridge.value("builtin"),
          ),
        )
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("award-form")]),
          "hidden",
          v_builtin,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("ranked-awards")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_builtin)),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("ranked-awards-note")]),
          "textContent",
          @bridge.alternative(
            @bridge.get(@bridge.get(v_state.val, "ranked_awards"), "message"),
            () => {
              @bridge.value(
                "投票截止后，按有效票数确定一、二、三等奖。",
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [
            @bridge.value("publish-ranked-results"),
          ]),
          "disabled",
          @bridge.alternative(v_writing.val, () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_state.val, "ranked_awards"), "ready"),
              ),
            )
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [
            @bridge.value("publish-ranked-results"),
          ]),
          "hidden",
          @bridge.invoke(@bridge.global("Boolean"), [
            @bridge.get(@bridge.get(v_state.val, "awards"), "length"),
          ]),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("ranked-awards-list")]),
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(v_state.val, "ranked_awards"),
                    "candidates",
                  ),
                  () => @bridge.list([]),
                ),
                "map",
                [
                  @bridge.value((v_award : @bridge.V) => {
                    let v_entry : Ref[@bridge.V] = Ref(@bridge.missing)
                    v_entry.val = @bridge.call(
                      @bridge.get(v_state.val, "gallery"),
                      "find",
                      [
                        @bridge.value((v_entry : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_entry, "id"),
                              @bridge.get(v_award, "entry_id"),
                            ),
                          )
                        }),
                      ],
                    )
                    return @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.value(
                        "" +
                        @bridge.text(
                          @bridge.get(
                            v_prize_labels.val,
                            @bridge.text(@bridge.get(v_award, "prize")),
                          ),
                        ) +
                        "：" +
                        @bridge.text(
                          @bridge.alternative(
                            @bridge.get(v_entry.val, "title"),
                            () => @bridge.value("作品状态已变化"),
                          ),
                        ) +
                        " · " +
                        @bridge.text(@bridge.get(v_award, "reason")) +
                        "",
                      ),
                    ])
                  }),
                ],
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("voting-form")]),
          "hidden",
          v_builtin,
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("settlement-export")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_builtin)),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("settlement-export")]),
          "disabled",
          @bridge.alternative(v_writing.val, () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_state.val, "voting"), "phase"),
                @bridge.value("closed"),
              ),
            )
          }),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("voting-url")]),
          "disabled",
          v_voting_locked,
        )
        |> ignore
        @bridge.put(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("voting-form")]),
            "querySelector",
            [@bridge.value("button[type=\"submit\"]")],
          ),
          "disabled",
          @bridge.alternative(v_voting_locked, () => v_writing.val),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("voting-preview")]),
          "disabled",
          @bridge.alternative(v_voting_locked, () => v_writing.val),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("voting-config-note")]),
          "hidden",
          @bridge.value(!@bridge.truth(v_voting_locked)),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("voting-config-note")]),
          "textContent",
          if @bridge.truth(v_builtin) {
            @bridge.value(
              "投票名单已锁定，投票结束后可导出结算快照。",
            )
          } else {
            @bridge.value(
              "投票已开始，投票入口和批准名单已锁定。",
            )
          },
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("record-award")]),
          "disabled",
          @bridge.alternative(
            @bridge.alternative(v_writing.val, () => {
              @bridge.value(
                @bridge.compare(
                  @bridge.add(
                    @bridge.call(@bridge.global("Date"), "now", []),
                    v_clock_offset.val,
                  ),
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.get(
                      @bridge.get(v_state.val, "event"),
                      "voting_closes_ms",
                    ),
                  ]),
                  "<",
                ),
              )
            }),
            () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(v_state.val, "gallery"), "length"),
                ),
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("publish-results")]),
          "disabled",
          @bridge.alternative(
            @bridge.alternative(
              @bridge.alternative(v_writing.val, () => {
                @bridge.value(
                  @bridge.compare(
                    @bridge.add(
                      @bridge.call(@bridge.global("Date"), "now", []),
                      v_clock_offset.val,
                    ),
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(
                        @bridge.get(v_state.val, "event"),
                        "awards_ms",
                      ),
                    ]),
                    "<",
                  ),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(v_state.val, "award_drafts"),
                      "length",
                    ),
                    @bridge.value(3),
                  ),
                )
              },
            ),
            () => {
              @bridge.invoke(@bridge.global("Boolean"), [
                @bridge.get(@bridge.get(v_state.val, "awards"), "length"),
              ])
            },
          ),
        )
        |> ignore
        @bridge.call(
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("review-queue")]),
            "querySelectorAll",
            [@bridge.value("[data-review-action]")],
          ),
          "forEach",
          [
            @bridge.value((v_button : @bridge.V) => {
              @bridge.put(
                v_button,
                "disabled",
                @bridge.alternative(v_writing.val, () => {
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(
                          @bridge.get(v_button, "dataset"),
                          "reviewAction",
                        ),
                        @bridge.value("approve"),
                      ),
                    ),
                    () => {
                      @bridge.alternative(
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(
                              @bridge.get(v_button, "dataset"),
                              "author",
                            ),
                            v_actor.val,
                          ),
                        ),
                        () => v_voting_locked,
                      )
                    },
                  )
                }),
              )
              |> ignore
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.missing
      })
      v_render_host.val = @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_state.val, "viewer"), "operator"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(@bridge.value(!@bridge.truth(v_voting_dirty.val))) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("voting-url")]),
            "value",
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_state.val, "configured_voting_url"),
                    @bridge.value("preview"),
                  ),
                ),
              ) {
              @bridge.value("")
            } else {
              @bridge.alternative(
                @bridge.get(v_state.val, "configured_voting_url"),
                () => @bridge.value(""),
              )
            },
          )
          |> ignore
        }
        let v_pending : @bridge.V = @bridge.construct(@bridge.global("Set"), [
          @bridge.call(@bridge.get(v_state.val, "review_queue"), "map", [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.get(@bridge.get(v_item, "entry"), "id")
            }),
          ]),
        ])
        for
          item_48669 in @bridge.entries(
            @bridge.call(v_review_drafts.val, "keys", []),
          ) {
          let v_id : @bridge.V = item_48669
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_pending, "has", [v_id])),
              ),
            ) {
            @bridge.call(v_review_drafts.val, "delete", [v_id]) |> ignore
          }
        }
        for item_48758 in @bridge.entries(v_review_returns.val) {
          let v_id : @bridge.V = item_48758
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(@bridge.call(v_pending, "has", [v_id])),
              ),
            ) {
            @bridge.call(v_review_returns.val, "delete", [v_id]) |> ignore
          }
        }
        let v_key : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.list([
              @bridge.get(v_state.val, "review_queue"),
              @bridge.get(v_state.val, "reconcile_queue"),
              @bridge.get(v_state.val, "award_drafts"),
              @bridge.get(v_state.val, "gallery"),
            ]),
          ],
        )
        if @bridge.truth(@bridge.value(@bridge.equal(v_key, v_review_key.val))) {
          return @bridge.missing
        }
        ({
          v_review_key.val = v_key
          v_review_key.val
        })
        |> ignore
        let v_focused : @bridge.V = @bridge.get(
          @bridge.global("document"),
          "activeElement",
        )
        let v_focused_card : @bridge.V = @bridge.method_if(
          v_focused,
          "closest",
          [@bridge.value("[data-review-entry]")],
        )
        let v_focused_id : @bridge.V = @bridge.get(
          @bridge.get(v_focused_card, "dataset"),
          "reviewEntry",
        )
        let v_focus_reason : @bridge.V = @bridge.value(
          @bridge.equal(
            @bridge.get(v_focused, "tagName"),
            @bridge.value("TEXTAREA"),
          ),
        )
        let v_caret : @bridge.V = if @bridge.truth(v_focus_reason) {
          @bridge.list([
            @bridge.get(v_focused, "selectionStart"),
            @bridge.get(v_focused, "selectionEnd"),
          ])
        } else {
          @bridge.null_value
        }
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("review-queue")]),
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(@bridge.get(v_state.val, "review_queue"), "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_49340 : @bridge.V = arg_0
                  let v_entry : @bridge.V = @bridge.get(group_49340, "entry")
                  let v_generation : @bridge.V = @bridge.get(
                    group_49340, "generation",
                  )
                  let v_card : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("article"),
                    {
                      @bridge.value(0) |> ignore
                      @bridge.missing
                    },
                    @bridge.value("review-card"),
                  ])
                  @bridge.put(
                    @bridge.get(v_card, "dataset"),
                    "reviewEntry",
                    @bridge.get(v_entry, "id"),
                  )
                  |> ignore
                  @bridge.call(v_card, "append", [
                    @bridge.invoke(v_image.val, [
                      @bridge.get(v_generation, "id"),
                      @bridge.get(v_entry, "title"),
                      @bridge.value("preview"),
                    ]),
                    @bridge.invoke(v_node.val, [
                      @bridge.value("h3"),
                      @bridge.get(v_entry, "title"),
                    ]),
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.get(v_entry, "display_name"),
                    ]),
                  ])
                  |> ignore
                  let v_details : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("details"),
                  ])
                  @bridge.call(v_details, "append", [
                    @bridge.invoke(v_node.val, [
                      @bridge.value("summary"),
                      @bridge.value("查看提示词"),
                    ]),
                    @bridge.invoke(v_node.val, [
                      @bridge.value("p"),
                      @bridge.get(v_generation, "prompt"),
                    ]),
                  ])
                  |> ignore
                  @bridge.call(v_card, "append", [v_details]) |> ignore
                  let v_reason : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("textarea"),
                  ])
                  @bridge.put(
                    v_reason,
                    "placeholder",
                    @bridge.value(
                      "退回时，请写一句可操作的修改建议",
                    ),
                  )
                  |> ignore
                  @bridge.put(v_reason, "maxLength", @bridge.value(1000))
                  |> ignore
                  @bridge.call(v_reason, "setAttribute", [
                    @bridge.value("aria-label"),
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_entry, "title")) +
                      " 的审核意见",
                    ),
                  ])
                  |> ignore
                  @bridge.put(
                    v_reason,
                    "value",
                    @bridge.alternative(
                      @bridge.call(v_review_drafts.val, "get", [
                        @bridge.get(v_entry, "id"),
                      ]),
                      () => @bridge.value(""),
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_reason,
                    "oninput",
                    @bridge.value(() => {
                      @bridge.call(v_review_drafts.val, "set", [
                        @bridge.get(v_entry, "id"),
                        @bridge.get(v_reason, "value"),
                      ])
                    }),
                  )
                  |> ignore
                  let v_return_form : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("form"),
                    @bridge.missing,
                    @bridge.value("review-return"),
                  ])
                  @bridge.put(
                    v_return_form,
                    "hidden",
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.call(v_review_returns.val, "has", [
                          @bridge.get(v_entry, "id"),
                        ]),
                      ),
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_return_form,
                    "id",
                    @bridge.value(
                      "review-return-" +
                      @bridge.text(@bridge.get(v_entry, "id")) +
                      "",
                    ),
                  )
                  |> ignore
                  @bridge.put(v_reason, "required", @bridge.value(true))
                  |> ignore
                  let v_reason_label : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("label"),
                    @bridge.value("修改建议"),
                  ])
                  @bridge.put(
                    v_reason,
                    "id",
                    @bridge.value(
                      "review-reason-" +
                      @bridge.text(@bridge.get(v_entry, "id")) +
                      "",
                    ),
                  )
                  |> ignore
                  @bridge.put(
                    v_reason_label,
                    "htmlFor",
                    @bridge.get(v_reason, "id"),
                  )
                  |> ignore
                  let v_local_notice : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("p"),
                    @bridge.missing,
                    @bridge.value("notice"),
                  ])
                  @bridge.put(
                    v_local_notice,
                    "id",
                    @bridge.value(
                      "review-notice-" +
                      @bridge.text(@bridge.get(v_entry, "id")) +
                      "",
                    ),
                  )
                  |> ignore
                  @bridge.call(v_local_notice, "setAttribute", [
                    @bridge.value("role"),
                    @bridge.value("status"),
                  ])
                  |> ignore
                  let v_controls : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("div"),
                    @bridge.missing,
                    @bridge.value("review-actions"),
                  ])
                  for
                    item_50583 in @bridge.entries(
                      @bridge.list([
                        @bridge.list([
                          @bridge.value("approve"),
                          @bridge.value("批准展示"),
                        ]),
                        @bridge.list([
                          @bridge.value("reject"),
                          @bridge.value("退回修改"),
                        ]),
                      ]),
                    ) {
                    let group_50594 : @bridge.V = item_50583
                    let v_action : @bridge.V = @bridge.get(group_50594, "0")
                    let v_label : @bridge.V = @bridge.get(group_50594, "1")
                    let v_button : @bridge.V = @bridge.invoke(v_node.val, [
                      @bridge.value("button"),
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_action, @bridge.value("approve")),
                          ),
                        ) {
                        @bridge.value("批准参赛")
                      } else {
                        v_label
                      },
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(v_action, @bridge.value("approve")),
                          ),
                        ) {
                        @bridge.value("primary")
                      } else {
                        @bridge.value("secondary")
                      },
                    ])
                    @bridge.put(v_button, "type", @bridge.value("button"))
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_button, "dataset"),
                      "reviewAction",
                      v_action,
                    )
                    |> ignore
                    @bridge.put(
                      @bridge.get(v_button, "dataset"),
                      "author",
                      @bridge.get(v_entry, "actor"),
                    )
                    |> ignore
                    @bridge.put(
                      v_button,
                      "disabled",
                      @bridge.alternative(v_writing.val, () => {
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(v_action, @bridge.value("approve")),
                          ),
                          () => {
                            @bridge.alternative(
                              @bridge.value(
                                @bridge.equal(
                                  @bridge.get(v_entry, "actor"),
                                  v_actor.val,
                                ),
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.compare(
                                    @bridge.add(
                                      @bridge.call(
                                        @bridge.global("Date"),
                                        "now",
                                        [],
                                      ),
                                      v_clock_offset.val,
                                    ),
                                    @bridge.invoke(@bridge.global("Number"), [
                                      @bridge.get(
                                        @bridge.get(v_state.val, "event"),
                                        "voting_opens_ms",
                                      ),
                                    ]),
                                    ">=",
                                  ),
                                )
                              },
                            )
                          },
                        )
                      }),
                    )
                    |> ignore
                    @bridge.put(
                      v_button,
                      "onclick",
                      @bridge.value(() => {
                        @bridge.promise(() => {
                          if @bridge.truth(
                              @bridge.value(
                                @bridge.equal(v_action, @bridge.value("reject")),
                              ),
                            ) {
                            @bridge.checked_call(v_review_returns.val, "add", [
                              @bridge.get(v_entry, "id"),
                            ])
                            |> ignore
                            @bridge.put(
                              v_return_form,
                              "hidden",
                              @bridge.value(false),
                            )
                            |> ignore
                            @bridge.checked_call(v_button, "setAttribute", [
                              @bridge.value("aria-expanded"),
                              @bridge.value("true"),
                            ])
                            |> ignore
                            @bridge.checked_call(v_reason, "focus", [])
                            |> ignore
                            return @bridge.missing
                          }
                          let v_next : @bridge.V = @bridge.get(
                            @bridge.get(
                              @bridge.get(v_card, "nextElementSibling"),
                              "dataset",
                            ),
                            "reviewEntry",
                          )
                          @bridge.put(
                            v_button,
                            "textContent",
                            @bridge.value("正在批准…"),
                          )
                          |> ignore
                          if @bridge.truth(
                              @bridge.resolve(
                                @bridge.checked_invoke(v_perform.val, [
                                  v_action,
                                  @bridge.object([
                                    ("entry_id", @bridge.get(v_entry, "id")),
                                  ]),
                                  @bridge.get(v_local_notice, "id"),
                                ]),
                              ),
                            ) {
                            @bridge.checked_invoke(v_focus_next_review.val, [
                              v_next,
                            ])
                            |> ignore
                          } else if @bridge.truth(
                              @bridge.get(v_button, "isConnected"),
                            ) {
                            @bridge.put(
                              v_button,
                              "textContent",
                              @bridge.value("批准参赛"),
                            )
                            |> ignore
                          }
                          @bridge.missing
                        })
                      }),
                    )
                    |> ignore
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_action, @bridge.value("reject")),
                        ),
                      ) {
                      @bridge.call(v_button, "setAttribute", [
                        @bridge.value("aria-expanded"),
                        @bridge.invoke(@bridge.global("String"), [
                          @bridge.value(
                            !@bridge.truth(@bridge.get(v_return_form, "hidden")),
                          ),
                        ]),
                      ])
                      |> ignore
                      @bridge.call(v_button, "setAttribute", [
                        @bridge.value("aria-controls"),
                        @bridge.get(v_return_form, "id"),
                      ])
                      |> ignore
                    }
                    @bridge.call(v_controls, "append", [v_button]) |> ignore
                  }
                  let v_confirm : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("button"),
                    @bridge.value("确认退回"),
                    @bridge.value("secondary"),
                  ])
                  let v_cancel : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("button"),
                    @bridge.value("取消"),
                    @bridge.value("text-button"),
                  ])
                  @bridge.put(v_confirm, "type", @bridge.value("submit"))
                  |> ignore
                  @bridge.put(
                    @bridge.get(v_confirm, "dataset"),
                    "reviewAction",
                    @bridge.value("reject"),
                  )
                  |> ignore
                  @bridge.put(v_cancel, "type", @bridge.value("button"))
                  |> ignore
                  @bridge.put(
                    v_cancel,
                    "onclick",
                    @bridge.value(() => {
                      @bridge.call(v_review_returns.val, "delete", [
                        @bridge.get(v_entry, "id"),
                      ])
                      |> ignore
                      @bridge.put(v_return_form, "hidden", @bridge.value(true))
                      |> ignore
                      let v_toggle : @bridge.V = @bridge.call(
                        v_controls,
                        "querySelector",
                        [@bridge.value("[data-review-action=\"reject\"]")],
                      )
                      @bridge.call(v_toggle, "setAttribute", [
                        @bridge.value("aria-expanded"),
                        @bridge.value("false"),
                      ])
                      |> ignore
                      @bridge.call(v_toggle, "focus", [
                        @bridge.object([("preventScroll", @bridge.value(true))]),
                      ])
                      |> ignore
                      @bridge.missing
                    }),
                  )
                  |> ignore
                  @bridge.put(
                    v_return_form,
                    "onsubmit",
                    @bridge.value((v_event : @bridge.V) => {
                      @bridge.promise(() => {
                        @bridge.checked_call(v_event, "preventDefault", [])
                        |> ignore
                        if @bridge.truth(
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.checked_call(
                                  @bridge.get(v_reason, "value"),
                                  "trim",
                                  [],
                                ),
                              ),
                            ),
                          ) {
                          @bridge.checked_call(v_reason, "setCustomValidity", [
                            @bridge.value(
                              "请写一句可操作的修改建议。",
                            ),
                          ])
                          |> ignore
                          @bridge.checked_call(v_reason, "reportValidity", [])
                          |> ignore
                          return @bridge.missing
                        }
                        @bridge.checked_call(v_reason, "setCustomValidity", [
                          @bridge.value(""),
                        ])
                        |> ignore
                        let v_next : @bridge.V = @bridge.get(
                          @bridge.get(
                            @bridge.get(v_card, "nextElementSibling"),
                            "dataset",
                          ),
                          "reviewEntry",
                        )
                        @bridge.put(
                          v_confirm,
                          "textContent",
                          @bridge.value("正在退回…"),
                        )
                        |> ignore
                        if @bridge.truth(
                            @bridge.resolve(
                              @bridge.checked_invoke(v_perform.val, [
                                @bridge.value("reject"),
                                @bridge.object([
                                  ("entry_id", @bridge.get(v_entry, "id")),
                                  ("reason", @bridge.get(v_reason, "value")),
                                ]),
                                @bridge.get(v_local_notice, "id"),
                              ]),
                            ),
                          ) {
                          @bridge.checked_invoke(v_focus_next_review.val, [
                            v_next,
                          ])
                          |> ignore
                        } else if @bridge.truth(
                            @bridge.get(v_confirm, "isConnected"),
                          ) {
                          @bridge.put(
                            v_confirm,
                            "textContent",
                            @bridge.value("确认退回"),
                          )
                          |> ignore
                        }
                        @bridge.missing
                      })
                    }),
                  )
                  |> ignore
                  @bridge.call(v_reason, "addEventListener", [
                    @bridge.value("input"),
                    @bridge.value(() => {
                      @bridge.call(v_reason, "setCustomValidity", [
                        @bridge.value(""),
                      ])
                    }),
                  ])
                  |> ignore
                  @bridge.call(v_return_form, "append", [
                    v_reason_label, v_reason, v_confirm, v_cancel,
                  ])
                  |> ignore
                  @bridge.call(v_card, "append", [
                    v_controls, v_return_form, v_local_notice,
                  ])
                  |> ignore
                  return v_card
                }),
              ]),
            ]),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_state.val, "review_queue"), "length"),
              ),
            ),
          ) {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("review-queue")]),
            "append",
            [
              @bridge.invoke(v_node.val, [
                @bridge.value("p"),
                @bridge.value("暂时没有待审投稿。"),
                @bridge.value("fine-print"),
              ]),
            ],
          )
          |> ignore
        }
        for
          item_53069 in @bridge.entries(
            @bridge.alternative(@bridge.get(v_state.val, "reconcile_queue"), () => {
              @bridge.list([])
            }),
          ) {
          let v_job : @bridge.V = item_53069
          let v_reason : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_card : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("article"),
            {
              @bridge.value(0) |> ignore
              @bridge.missing
            },
            @bridge.value("review-card"),
          ])
          @bridge.call(v_card, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("h3"),
              @bridge.value("生成需要核对"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(
                "任务 " + @bridge.text(@bridge.get(v_job, "id")) + "",
              ),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.get(v_job, "reason"),
            ]),
          ])
          |> ignore
          v_reason.val = @bridge.invoke(v_node.val, [@bridge.value("input")])
          @bridge.put(
            v_reason.val,
            "placeholder",
            @bridge.value("模型服务核对记录或结果"),
          )
          |> ignore
          @bridge.put(v_reason.val, "maxLength", @bridge.value(1000)) |> ignore
          @bridge.call(v_reason.val, "setAttribute", [
            @bridge.value("aria-label"),
            @bridge.value("生成核对记录"),
          ])
          |> ignore
          let v_label : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("label"),
            @bridge.value(
              "已在模型服务核实没有输出，且任务已结束",
            ),
          ])
          let v_check : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("input"),
          ])
          @bridge.put(v_check, "type", @bridge.value("checkbox")) |> ignore
          @bridge.call(v_label, "prepend", [v_check]) |> ignore
          let v_button : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("button"),
            @bridge.value("确认未完成，退回次数"),
            @bridge.value("secondary"),
          ])
          @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
          @bridge.put(v_button, "disabled", @bridge.value(true)) |> ignore
          @bridge.put(
            v_check,
            "onchange",
            @bridge.value(() => {
              @bridge.put(
                v_button,
                "disabled",
                @bridge.value(!@bridge.truth(@bridge.get(v_check, "checked"))),
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.put(
            v_button,
            "onclick",
            @bridge.value(() => {
              @bridge.invoke(v_perform.val, [
                @bridge.value("resolve-failed"),
                @bridge.object([
                  ("generation_id", @bridge.get(v_job, "id")),
                  ("confirmed_no_output", @bridge.get(v_check, "checked")),
                  ("reason", @bridge.get(v_reason.val, "value")),
                ]),
              ])
            }),
          )
          |> ignore
          @bridge.call(v_card, "append", [v_reason.val, v_label, v_button])
          |> ignore
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("review-queue")]),
            "append",
            [v_card],
          )
          |> ignore
        }
        for
          item_54016 in @bridge.entries(
            @bridge.alternative(@bridge.get(v_state.val, "award_drafts"), () => {
              @bridge.list([])
            }),
          ) {
          let v_award : @bridge.V = item_54016
          let v_entry : @bridge.V = @bridge.call(
            @bridge.get(v_state.val, "gallery"),
            "find",
            [
              @bridge.value((v_e : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_e, "id"),
                    @bridge.get(v_award, "entry_id"),
                  ),
                )
              }),
            ],
          )
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("review-queue")]),
            "append",
            [
              @bridge.invoke(v_node.val, [
                @bridge.value("p"),
                @bridge.value(
                  "已记录 " +
                  @bridge.text(
                    @bridge.get(
                      v_prize_labels.val,
                      @bridge.text(@bridge.get(v_award, "prize")),
                    ),
                  ) +
                  "：" +
                  @bridge.text(
                    @bridge.alternative(@bridge.get(v_entry, "title"), () => {
                      @bridge.value("作品已撤回")
                    }),
                  ) +
                  " · " +
                  @bridge.text(@bridge.get(v_award, "reason")) +
                  "",
                ),
                @bridge.value("fine-print"),
              ]),
            ],
          )
          |> ignore
        }
        let v_previous : @bridge.V = @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("award-entry")]),
          "value",
        )
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("award-entry")]),
          "replaceChildren",
          @bridge.spread([
            @bridge.call(@bridge.global("Array"), "from", [
              @bridge.call(@bridge.get(v_state.val, "gallery"), "map", [
                @bridge.value((v_entry : @bridge.V) => {
                  let v_option : @bridge.V = @bridge.invoke(v_node.val, [
                    @bridge.value("option"),
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_entry, "title")) +
                      " / " +
                      @bridge.text(@bridge.get(v_entry, "display_name")) +
                      "",
                    ),
                  ])
                  @bridge.put(v_option, "value", @bridge.get(v_entry, "id"))
                  |> ignore
                  return v_option
                }),
              ]),
            ]),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.call(@bridge.get(v_state.val, "gallery"), "some", [
              @bridge.value((v_e : @bridge.V) => {
                @bridge.value(@bridge.equal(@bridge.get(v_e, "id"), v_previous))
              }),
            ]),
          ) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("award-entry")]),
            "value",
            v_previous,
          )
          |> ignore
        }
        if @bridge.truth(v_focused_id) {
          let v_card : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "querySelector",
            [
              @bridge.value(
                "[data-review-entry=\"" + @bridge.text(v_focused_id) + "\"]",
              ),
            ],
          )
          let v_target : @bridge.V = @bridge.method_if(
            v_card,
            "querySelector",
            [
              if @bridge.truth(v_focus_reason) {
                @bridge.value("textarea")
              } else {
                @bridge.value("[data-review-action=\"approve\"]")
              },
            ],
          )
          @bridge.method_if(v_target, "focus", [
            @bridge.object([("preventScroll", @bridge.value(true))]),
          ])
          |> ignore
          if @bridge.truth(v_caret) {
            @bridge.method_if(
              v_target,
              "setSelectionRange",
              @bridge.spread([
                @bridge.call(@bridge.global("Array"), "from", [v_caret]),
              ]),
            )
            |> ignore
          }
        }
        @bridge.missing
      })
      v_focus_next_review.val = @bridge.value((v_id : @bridge.V) => {
        let v_card : @bridge.V = @bridge.alternative(
          @bridge.and_then(v_id, () => {
            @bridge.call(@bridge.global("document"), "querySelector", [
              @bridge.value(
                "[data-review-entry=\"" + @bridge.text(v_id) + "\"]",
              ),
            ])
          }),
          () => {
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("review-queue")]),
              "querySelector",
              [@bridge.value("[data-review-entry]")],
            )
          },
        )
        let v_next : @bridge.V = @bridge.alternative(
          @bridge.method_if(v_card, "querySelector", [
            @bridge.value("[data-review-action=\"approve\"]"),
          ]),
          () => @bridge.invoke(v__dollar.val, [@bridge.value("refresh")]),
        )
        @bridge.call(v_next, "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
        if @bridge.truth(v_card) {
          let v_rect : @bridge.V = @bridge.call(
            v_card,
            "getBoundingClientRect",
            [],
          )
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_rect, "top"),
                    @bridge.value(0),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.get(v_rect, "top"),
                      @bridge.value(
                        @bridge.number(@bridge.global("innerHeight")) -
                        @bridge.number(@bridge.value(100)),
                      ),
                      ">",
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(v_card, "scrollIntoView", [
              @bridge.object([
                ("block", @bridge.value("start")),
                ("behavior", @bridge.value("instant")),
              ]),
            ])
            |> ignore
          }
        }
        @bridge.missing
      })
      v_refresh.val = @bridge.value(() => {
        @bridge.promise(() => {
          if @bridge.truth(
              @bridge.alternative(v_refreshing.val, () => v_writing.val),
            ) {
            return @bridge.missing
          }
          let v_epoch : @bridge.V = v_identity_epoch.val
          ({
            v_refreshing.val = @bridge.value(true)
            v_refreshing.val
          })
          |> ignore
          {
            defer ({
                v_refreshing.val = @bridge.value(false)
                v_refreshing.val
              })
              |> ignore
            match
              @bridge.attempt_async(() => {
                let mut v_value : @bridge.V = @bridge.missing
                match
                  @bridge.attempt_async(() => {
                    ({
                      v_value = @bridge.resolve(
                        @bridge.checked_invoke(v_request.val, [
                          @bridge.value("mine"),
                        ]),
                      )
                      v_value
                    })
                    |> ignore
                    None
                  }) {
                  Ok(Some(result)) => return Some(result)
                  Ok(None) => ()
                  Err(failure) => {
                    let v_error : @bridge.V = failure
                    if @bridge.truth(
                        @bridge.value(
                          !@bridge.equal(
                            @bridge.get(v_error, "status"),
                            @bridge.value(401),
                          ),
                        ),
                      ) {
                      return Some(@bridge.invalid(v_error))
                    }
                    ({
                      v_value = @bridge.resolve(
                        @bridge.checked_invoke(v_request.val, [
                          @bridge.value("guest"),
                        ]),
                      )
                      v_value
                    })
                    |> ignore
                  }
                }
                if @bridge.truth(
                    @bridge.value(@bridge.equal(v_epoch, v_identity_epoch.val)),
                  ) {
                  if @bridge.truth(v_refresh_error.val) {
                    @bridge.checked_invoke(v_notice.val, [@bridge.value("")])
                    |> ignore
                  }
                  @bridge.put(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("reconnect"),
                    ]),
                    "hidden",
                    @bridge.value(true),
                  )
                  |> ignore
                  @bridge.checked_invoke(v_render.val, [v_value]) |> ignore
                }
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_notice.val, [
                  @bridge.get(v_error, "message"),
                  @bridge.value(true),
                ])
                |> ignore
                ({
                  v_refresh_error.val = @bridge.get(v_error, "message")
                  v_refresh_error.val
                })
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("reconnect"),
                  ]),
                  "hidden",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [@bridge.value("phase")]),
                  "textContent",
                  @bridge.value("活动暂未连接"),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("generate"),
                  ]),
                  "disabled",
                  @bridge.put(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("choose-upload"),
                    ]),
                    "disabled",
                    @bridge.value(true),
                  ),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [@bridge.value("vote")]),
                  "hidden",
                  @bridge.value(true),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("exhibition"),
                  ]),
                  "hidden",
                  @bridge.checked_call(v_params.val, "has", [
                    @bridge.value("activity"),
                  ]),
                )
                |> ignore
              }
            }
          }
          @bridge.missing
        })
      })
      v_perform.val = @bridge.value((
        v_action : @bridge.V,
        v_payload : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        @bridge.promise(() => {
          let mut v_target : @bridge.V = @bridge.defaulted(arg_2, () => {
            @bridge.value("notice")
          })
          if @bridge.truth(v_refresh_error.val) {
            @bridge.resolve(@bridge.checked_invoke(v_refresh.val, [])) |> ignore
            return @bridge.value(false)
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_target, @bridge.value("notice"))),
                () => {
                  @bridge.checked_call(
                    @bridge.list([
                      @bridge.value("approve"),
                      @bridge.value("reject"),
                      @bridge.value("set-voting-url"),
                      @bridge.value("award"),
                      @bridge.value("publish-results"),
                      @bridge.value("resolve-failed"),
                    ]),
                    "includes",
                    [v_action],
                  )
                },
              ),
            ) {
            ({
              v_target = @bridge.value("host-notice")
              v_target
            })
            |> ignore
          }
          if @bridge.truth(v_writing.val) {
            return @bridge.value(false)
          }
          if @bridge.truth(
              @bridge.and_then(@bridge.value(!@bridge.truth(v_actor.val)), () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_action, @bridge.value("generate")),
                        ),
                        () => {
                          @bridge.get(
                            @bridge.get(v_state.val, "viewer"),
                            "guest_id",
                          )
                        },
                      ),
                      () => {
                        @bridge.get(
                          @bridge.get(v_state.val, "event"),
                          "guest_generation",
                        )
                      },
                    ),
                  ),
                )
              }),
            ) {
            @bridge.checked_invoke(v_save_draft.val, []) |> ignore
            @bridge.checked_call(v_auth.val, "open", []) |> ignore
            return @bridge.value(false)
          }
          ({
            v_writing.val = @bridge.value(true)
            v_writing.val
          })
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [@bridge.value("generate")]),
            "disabled",
            @bridge.value(true),
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(@bridge.equal(v_action, @bridge.value("generate"))),
            ) {
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [@bridge.value("generate")]),
              "textContent",
              @bridge.value("正在提交灵感…"),
            )
            |> ignore
          }
          @bridge.checked_call(
            @bridge.checked_invoke(v__dollar.val, [@bridge.value("generate")]),
            "setAttribute",
            [@bridge.value("aria-busy"), @bridge.value("true")],
          )
          |> ignore
          @bridge.checked_invoke(v_render_host_controls.val, []) |> ignore
          @bridge.checked_invoke(v_render_voting.val, []) |> ignore
          @bridge.checked_invoke(v_render_own_wall.val, []) |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [@bridge.value("choose")]),
            "disabled",
            @bridge.value(true),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("submit-entry"),
            ]),
            "disabled",
            @bridge.value(true),
          )
          |> ignore
          if @bridge.truth(@bridge.get(v_dialog.val, "open")) {
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("submit-entry"),
              ]),
              "textContent",
              @bridge.value("正在提交…"),
            )
            |> ignore
          }
          {
            defer {
              ({
                v_writing.val = @bridge.value(false)
                v_writing.val
              })
              |> ignore
              if @bridge.truth(v_state.val) {
                @bridge.checked_invoke(v_render.val, [v_state.val]) |> ignore
              }
            }
            match
              @bridge.attempt_async(() => {
                let v_value : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.value("actions"),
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
                              ("action", v_action),
                              (
                                "payload",
                                {
                                  let object_57235 = @bridge.object([])
                                  @bridge.call(
                                    @bridge.global("Object"),
                                    "assign",
                                    [object_57235, v_payload],
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_57235,
                                    "origin",
                                    v_origin.val,
                                  )
                                  |> ignore
                                  @bridge.put(
                                    object_57235,
                                    "expected_event_id",
                                    v_draft_event_id.val,
                                  )
                                  |> ignore
                                  object_57235
                                },
                              ),
                              ("expected_actor_id", v_actor.val),
                            ]),
                          ],
                        ),
                      ),
                    ]),
                  ]),
                )
                ({
                  v_writing.val = @bridge.value(false)
                  v_writing.val
                })
                |> ignore
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_action, @bridge.value("set-voting-url")),
                    ),
                  ) {
                  ({
                    v_voting_dirty.val = @bridge.value(false)
                    v_voting_dirty.val
                  })
                  |> ignore
                }
                @bridge.checked_invoke(v_render.val, [v_value]) |> ignore
                @bridge.checked_invoke(v_notice.val, [
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_action, @bridge.value("generate")),
                      ),
                    ) {
                    @bridge.value(
                      "灵感已加入队列，可以留在这里等它画好。",
                    )
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_action, @bridge.value("submit")),
                      ),
                    ) {
                    @bridge.value(
                      "投稿已收到，可在“我的作品”查看审核状态。",
                    )
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_action, @bridge.value("vote")),
                      ),
                    ) {
                    @bridge.value("选票已保存，截止前可以改投。")
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_action, @bridge.value("cancel-vote")),
                      ),
                    ) {
                    @bridge.value("选票已撤回。")
                  } else {
                    @bridge.value("已保存。")
                  },
                  @bridge.value(false),
                  v_target,
                ])
                |> ignore
                return Some(@bridge.value(true))
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                @bridge.checked_invoke(v_notice.val, [
                  @bridge.get(v_error, "message"),
                  @bridge.value(true),
                  v_target,
                ])
                |> ignore
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_error, "code"),
                          @bridge.value("identity_changed"),
                        ),
                      ),
                      () => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_error, "status"),
                            @bridge.value(401),
                          ),
                        )
                      },
                    ),
                  ) {
                  @bridge.checked_invoke(v_save_draft.val, []) |> ignore
                  ({
                    v_identity_epoch.val = @bridge.add(
                      v_identity_epoch.val,
                      @bridge.value(1),
                    )
                    v_identity_epoch.val
                  })
                  |> ignore
                  @bridge.checked_invoke(v_clear_private.val, []) |> ignore
                  ({
                    v_actor.val = @bridge.value("")
                    v_actor.val
                  })
                  |> ignore
                  ({
                    v_state.val = @bridge.null_value
                    v_state.val
                  })
                  |> ignore
                  @bridge.checked_invoke(@bridge.global("setTimeout"), [
                    v_refresh.val,
                    @bridge.value(0),
                  ])
                  |> ignore
                }
                return @bridge.value(false)
              }
            }
          }
          @bridge.missing
        })
      })
      v_open_submission.val = @bridge.value((arg_0 : @bridge.V) => {
        let v_entry : @bridge.V = @bridge.defaulted(arg_0, () => {
          @bridge.null_value
        })
        if @bridge.truth(v_entry) {
          ({
            v_selected.val = @bridge.get(v_entry, "generation_id")
            v_selected.val
          })
          |> ignore
          @bridge.invoke(v_render.val, [v_state.val]) |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("entry-title")]),
            "value",
            @bridge.get(v_entry, "title"),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("display-name")]),
            "value",
            @bridge.get(v_entry, "display_name"),
          )
          |> ignore
          ({
            v_title_job.val = v_selected.val
            v_title_job.val
          })
          |> ignore
          ({
            v_title_auto.val = @bridge.value(false)
            v_title_auto.val
          })
          |> ignore
        }
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(
                    @bridge.get(
                      @bridge.invoke(v__dollar.val, [
                        @bridge.value("entry-title"),
                      ]),
                      "value",
                    ),
                    "trim",
                    [],
                  ),
                ),
              ),
              () => {
                @bridge.and_then(v_title_auto.val, () => {
                  @bridge.value(!@bridge.equal(v_title_job.val, v_selected.val))
                })
              },
            ),
          ) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("entry-title")]),
            "value",
            @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
              @bridge.alternative(
                @bridge.get(
                  @bridge.call(
                    @bridge.get(v_state.val, "generations"),
                    "find",
                    [
                      @bridge.value((v_job : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_job, "id"),
                            v_selected.val,
                          ),
                        )
                      }),
                    ],
                  ),
                  "prompt",
                ),
                () => @bridge.value(""),
              ),
              @bridge.value(0),
              @bridge.get(v_state.val, "event"),
            ]),
          )
          |> ignore
          ({
            v_title_auto.val = @bridge.value(true)
            v_title_auto.val
          })
          |> ignore
        }
        ({
          v_title_job.val = v_selected.val
          v_title_job.val
        })
        |> ignore
        let v_owner : @bridge.V = v_actor.val
        let v_epoch : @bridge.V = v_identity_epoch.val
        let v_before : @bridge.V = @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("display-name")]),
          "value",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_before))) {
          @bridge.call(
            @bridge.call(v_drafts.val, "readNickname", [v_owner]),
            "then",
            [
              @bridge.value((v_name : @bridge.V) => {
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.value(@bridge.equal(v_owner, v_actor.val)),
                          () => {
                            @bridge.value(
                              @bridge.equal(v_epoch, v_identity_epoch.val),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(
                                @bridge.invoke(v__dollar.val, [
                                  @bridge.value("display-name"),
                                ]),
                                "value",
                              ),
                            ),
                          )
                        },
                      ),
                      () => v_name,
                    ),
                  ) {
                  @bridge.put(
                    @bridge.invoke(v__dollar.val, [
                      @bridge.value("display-name"),
                    ]),
                    "value",
                    v_name,
                  )
                  |> ignore
                  @bridge.invoke(v_save_draft.val, []) |> ignore
                }
                @bridge.missing
              }),
            ],
          )
          |> ignore
        }
        @bridge.invoke(v_save_draft.val, []) |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("consent")]),
          "checked",
          @bridge.value(false),
        )
        |> ignore
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("showcase")]),
          "checked",
          @bridge.value(false),
        )
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("showcase")]),
          "onchange",
          [],
        )
        |> ignore
        @bridge.invoke(v_notice.val, [
          @bridge.value(""),
          @bridge.value(false),
          @bridge.value("submit-notice"),
        ])
        |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("submit-dialog")]),
          "showModal",
          [],
        )
        |> ignore
        @bridge.invoke(v_fit_dialog.val, []) |> ignore
        @bridge.call(
          @bridge.invoke(v__dollar.val, [@bridge.value("entry-title")]),
          "focus",
          [],
        )
        |> ignore
        @bridge.missing
      })
      v_send_upload.val = @bridge.value(() => {
        @bridge.promise(() => {
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(!@bridge.truth(v_upload_draft.val)),
                () => v_writing.val,
              ),
            ) {
            return @bridge.missing
          }
          if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
            ({
              v_after_auth.val = @bridge.value("upload")
              v_after_auth.val
            })
            |> ignore
            @bridge.checked_call(v_auth.val, "open", []) |> ignore
            return @bridge.missing
          }
          let v_draft : @bridge.V = v_upload_draft.val
          let v_owner : @bridge.V = v_draft_owner.val
          let v_epoch : @bridge.V = v_identity_epoch.val
          ({
            v_writing.val = @bridge.value(true)
            v_writing.val
          })
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("choose-upload"),
            ]),
            "textContent",
            @bridge.value("正在检查并上传…"),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("choose-upload"),
            ]),
            "disabled",
            @bridge.value(true),
          )
          |> ignore
          @bridge.checked_invoke(v_notice.val, [
            @bridge.value("正在上传并检查图片，请稍等。"),
            @bridge.value(false),
            @bridge.value("upload-notice"),
          ])
          |> ignore
          if @bridge.truth(v_state.val) {
            @bridge.checked_invoke(v_render.val, [v_state.val]) |> ignore
          }
          {
            defer {
              ({
                v_writing.val = @bridge.value(false)
                v_writing.val
              })
              |> ignore
              if @bridge.truth(v_state.val) {
                @bridge.checked_invoke(v_render.val, [v_state.val]) |> ignore
              }
            }
            match
              @bridge.attempt_async(() => {
                let v_data : @bridge.V = @bridge.resolve(
                  @bridge.checked_construct(@bridge.global("Promise"), [
                    @bridge.value((v_resolve : @bridge.V, v_reject : @bridge.V) => {
                      let v_reader : @bridge.V = @bridge.construct(
                        @bridge.global("FileReader"),
                        [],
                      )
                      @bridge.put(
                        v_reader,
                        "onload",
                        @bridge.value(() => {
                          @bridge.invoke(v_resolve, [
                            @bridge.get(
                              @bridge.call(
                                @bridge.get(v_reader, "result"),
                                "split",
                                [@bridge.value(",")],
                              ),
                              @bridge.text(@bridge.value(1)),
                            ),
                          ])
                        }),
                      )
                      |> ignore
                      @bridge.put(
                        v_reader,
                        "onerror",
                        @bridge.value(() => {
                          @bridge.invoke(v_reject, [
                            @bridge.construct(@bridge.global("Error"), [
                              @bridge.value(
                                "无法读取图片，请重新选择。",
                              ),
                            ]),
                          ])
                        }),
                      )
                      |> ignore
                      @bridge.call(v_reader, "readAsDataURL", [
                        @bridge.get(v_draft, "file"),
                      ])
                      |> ignore
                      @bridge.missing
                    }),
                  ]),
                )
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(!@bridge.equal(v_owner, v_draft_owner.val)),
                      () => {
                        @bridge.value(
                          !@bridge.equal(v_epoch, v_identity_epoch.val),
                        )
                      },
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                let v_value : @bridge.V = @bridge.resolve(
                  @bridge.checked_invoke(v_request.val, [
                    @bridge.value("uploads"),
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
                              ("expected_actor_id", v_actor.val),
                              ("expected_event_id", v_draft_event_id.val),
                              ("origin", v_origin.val),
                              ("filename", @bridge.get(v_draft, "name")),
                              ("content_type", @bridge.get(v_draft, "type")),
                              ("intent", @bridge.get(v_draft, "intent")),
                              ("data_base64", v_data),
                            ]),
                          ],
                        ),
                      ),
                    ]),
                  ]),
                )
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.value(!@bridge.equal(v_owner, v_draft_owner.val)),
                      () => {
                        @bridge.value(
                          !@bridge.equal(v_epoch, v_identity_epoch.val),
                        )
                      },
                    ),
                  ) {
                  return Some(@bridge.missing)
                }
                ({
                  v_writing.val = @bridge.value(false)
                  v_writing.val
                })
                |> ignore
                ({
                  v_upload_draft.val = @bridge.null_value
                  v_upload_draft.val
                })
                |> ignore
                @bridge.resolve(
                  @bridge.checked_call(v_drafts.val, "writeFile", [
                    v_owner, @bridge.null_value,
                  ]),
                )
                |> ignore
                @bridge.checked_invoke(v_render.val, [v_value]) |> ignore
                let v_job : @bridge.V = @bridge.alternative(
                  @bridge.checked_call(
                    @bridge.get(v_state.val, "generations"),
                    "find",
                    [
                      @bridge.value((v_j : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_j, "intent"),
                            @bridge.get(v_draft, "intent"),
                          ),
                        )
                      }),
                    ],
                  ),
                  () => {
                    @bridge.checked_call(
                      @bridge.get(v_state.val, "generations"),
                      "at",
                      [@bridge.value(-@bridge.number(@bridge.value(1)))],
                    )
                  },
                )
                if @bridge.truth(v_job) {
                  ({
                    v_selected.val = @bridge.get(v_job, "id")
                    v_selected.val
                  })
                  |> ignore
                }
                @bridge.checked_invoke(v_save_draft.val, []) |> ignore
                @bridge.checked_invoke(v_render.val, [v_state.val]) |> ignore
                @bridge.checked_invoke(v_show_wall.val, [@bridge.value("mine")])
                |> ignore
                @bridge.checked_invoke(v_notice.val, [
                  @bridge.value(
                    "图片已通过文件安全检查并保存。点击“用这张参赛”提交内容审核。",
                  ),
                  @bridge.value(false),
                  @bridge.value("upload-notice"),
                ])
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("choose-upload"),
                  ]),
                  "textContent",
                  @bridge.value("上传其他 AI 创作的作品"),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("replace-upload"),
                  ]),
                  "hidden",
                  @bridge.value(true),
                )
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(failure) => {
                let v_error : @bridge.V = failure
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(@bridge.equal(v_owner, v_draft_owner.val)),
                      () => {
                        @bridge.value(
                          @bridge.equal(v_epoch, v_identity_epoch.val),
                        )
                      },
                    ),
                  ) {
                  @bridge.checked_invoke(v_notice.val, [
                    @bridge.alternative(@bridge.get(v_error, "message"), () => {
                      @bridge.value(
                        "连接中断，已保留所选图片，可继续上传。",
                      )
                    }),
                    @bridge.value(true),
                    @bridge.value("upload-notice"),
                  ])
                  |> ignore
                  @bridge.put(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("choose-upload"),
                    ]),
                    "textContent",
                    @bridge.value("继续上传已选作品"),
                  )
                  |> ignore
                }
              }
            }
          }
          @bridge.missing
        })
      })
      v_reveal_details_target.val = @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("#about"),
                    @bridge.value("#inspiration"),
                  ]),
                  "includes",
                  [@bridge.get(@bridge.global("location"), "hash")],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          @bridge.invoke(v__dollar.val, [@bridge.value("about")]),
          "open",
          @bridge.value(true),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.global("location"), "hash"),
                @bridge.value("#inspiration"),
              ),
            ),
          ) {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("inspiration")]),
            "open",
            @bridge.value(true),
          )
          |> ignore
        }
        @bridge.method_if(
          @bridge.call(@bridge.global("document"), "querySelector", [
            @bridge.get(@bridge.global("location"), "hash"),
          ]),
          "scrollIntoView",
          [@bridge.object([("block", @bridge.value("start"))])],
        )
        |> ignore
        @bridge.missing
      })
      v_save_blob.val = @bridge.value((v_blob : @bridge.V, v_name : @bridge.V) => {
        let v_link : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("a")])
        @bridge.put(
          v_link,
          "href",
          @bridge.call(@bridge.global("URL"), "createObjectURL", [v_blob]),
        )
        |> ignore
        @bridge.put(v_link, "download", v_name) |> ignore
        @bridge.call(v_link, "click", []) |> ignore
        @bridge.invoke(@bridge.global("setTimeout"), [
          @bridge.value(() => {
            @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
              @bridge.get(v_link, "href"),
            ])
          }),
          @bridge.value(1000),
        ])
        |> ignore
        @bridge.missing
      })
      v_poll.val = @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.checked_invoke(@bridge.global("clearTimeout"), [v_timer.val])
          |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("document"), "hidden"),
                ),
              ),
            ) {
            @bridge.resolve(@bridge.checked_invoke(v_refresh.val, [])) |> ignore
          }
          ({
            v_timer.val = @bridge.checked_invoke(@bridge.global("setTimeout"), [
              v_poll.val,
              @bridge.add(
                if @bridge.truth(
                    @bridge.alternative(
                      @bridge.checked_invoke(v_active.val, []),
                      () => {
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(
                                @bridge.get(v_state.val, "voting"),
                                "mode",
                              ),
                              @bridge.value("builtin"),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(
                                  @bridge.get(v_state.val, "voting"),
                                  "phase",
                                ),
                                @bridge.value("open"),
                              ),
                            )
                          },
                        )
                      },
                    ),
                  ) {
                  @bridge.value(4000)
                } else {
                  @bridge.value(15000)
                },
                @bridge.checked_call(@bridge.global("Math"), "floor", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.checked_call(@bridge.global("Math"), "random", []),
                    ) *
                    @bridge.number(@bridge.value(1000)),
                  ),
                ]),
              ),
            ])
            v_timer.val
          })
          |> ignore
          @bridge.missing
        })
      })
      let v_location_url : @bridge.V = @bridge.checked_construct(
        @bridge.global("URL"),
        [@bridge.get(@bridge.global("location"), "href")],
      )
      let v_query : @bridge.V = @bridge.get(v_location_url, "searchParams")
      v_scope.val = @bridge.checked_invoke(@bridge.get(bindings, "shopScope"), [
        @bridge.get(@bridge.global("location"), "href"),
      ])
      if @bridge.truth(
          @bridge.and_then(v_scope.val, () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.checked_call(v_query, "has", [@bridge.value("activity")]),
              ),
            )
          }),
        ) {
        for
          item_6730 in @bridge.entries(
            @bridge.checked_call(
              @bridge.global("document"),
              "querySelectorAll",
              [
                @bridge.value(
                  "main > :not(.hero),.hero-art,.site-header nav,footer",
                ),
              ],
            ),
          ) {
          let v_el : @bridge.V = item_6730
          @bridge.put(v_el, "hidden", @bridge.value(true)) |> ignore
        }
        let v_retry : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "getElementById",
          [@bridge.value("reconnect")],
        )
        @bridge.put(v_retry, "hidden", @bridge.value(true)) |> ignore
        match
          @bridge.attempt_async(() => {
            let v_activity : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.get(bindings, "resolveRound"), [
                v_scope.val,
                v_location_url,
                @bridge.checked_call(@bridge.global("AbortSignal"), "timeout", [
                  @bridge.value(8000),
                ]),
              ]),
            )
            @bridge.checked_call(v_query, "set", [
              @bridge.value("activity"),
              v_activity,
            ])
            |> ignore
            @bridge.checked_call(@bridge.global("location"), "replace", [
              @bridge.get(v_location_url, "href"),
            ])
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => {
            let v_error : @bridge.V = failure
            @bridge.put(
              @bridge.checked_call(
                @bridge.global("document"),
                "getElementById",
                [@bridge.value("event-name")],
              ),
              "textContent",
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_scope.val, "key"),
                      @bridge.value("venue"),
                    ),
                  ),
                ) {
                @bridge.value("店铺活动")
              } else {
                @bridge.value("系列活动")
              },
            )
            |> ignore
            @bridge.put(
              @bridge.checked_call(
                @bridge.global("document"),
                "getElementById",
                [@bridge.value("phase")],
              ),
              "textContent",
              if @bridge.truth(
                  @bridge.checked_call(
                    @bridge.list([
                      @bridge.value("暂无公开活动"),
                      @bridge.value("活动链接无效"),
                    ]),
                    "includes",
                    [@bridge.get(v_error, "message")],
                  ),
                ) {
                @bridge.get(v_error, "message")
              } else {
                @bridge.value("活动暂未连接")
              },
            )
            |> ignore
            @bridge.put(v_retry, "hidden", @bridge.value(false)) |> ignore
            @bridge.put(v_retry, "onclick", v_init.val) |> ignore
          }
        }
        return @bridge.missing
      }
      let v_archived : @bridge.V = @bridge.checked_invoke(
        @bridge.get(bindings, "archivedShareHref"),
        [@bridge.get(@bridge.global("location"), "href")],
      )
      if @bridge.truth(v_archived) {
        @bridge.checked_call(@bridge.global("location"), "replace", [v_archived])
        |> ignore
        return @bridge.missing
      }
      v__dollar.val = @bridge.value((v_id : @bridge.V) => {
        @bridge.call(@bridge.global("document"), "getElementById", [v_id])
      })
      v_endpoint.val = @bridge.missing
      match
        @bridge.attempt(() => {
          ({
            v_endpoint.val = @bridge.invoke(v_creative_endpoint.val, [
              @bridge.get(@bridge.global("location"), "href"),
            ])
            v_endpoint.val
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(failure) => {
          let v_error : @bridge.V = failure
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [@bridge.value("notice")]),
            "textContent",
            @bridge.get(v_error, "message"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(
              @bridge.checked_invoke(v__dollar.val, [@bridge.value("notice")]),
              "dataset",
            ),
            "error",
            @bridge.value("true"),
          )
          |> ignore
          @bridge.put(
            @bridge.checked_invoke(v__dollar.val, [@bridge.value("phase")]),
            "textContent",
            @bridge.value("活动链接无效"),
          )
          |> ignore
          return @bridge.missing
        }
      }
      v_url.val = @bridge.value((v_path : @bridge.V) => {
        @bridge.get(
          @bridge.construct(@bridge.global("URL"), [v_path, v_endpoint.val]),
          "href",
        )
      })
      v_state.val = @bridge.null_value
      v_selected.val = @bridge.value("")
      v_actor.val = @bridge.value("")
      v_pending_intent.val = @bridge.null_value
      v_writing.val = @bridge.value(false)
      v_refreshing.val = @bridge.value(false)
      v_timer.val = @bridge.missing
      v_clock_offset.val = @bridge.value(0)
      v_review_drafts.val = @bridge.checked_construct(@bridge.global("Map"), [])
      v_review_returns.val = @bridge.checked_construct(@bridge.global("Set"), [])
      v_review_key.val = @bridge.value("")
      v_voting_dirty.val = @bridge.value(false)
      v_follow_generation.val = @bridge.value(false)
      v_identity_epoch.val = @bridge.value(0)
      v_ranking_key.val = @bridge.value("")
      v_history_key.val = @bridge.value("")
      v_refresh_error.val = @bridge.value("")
      v_artwork_request.val = @bridge.value(0)
      v_artwork_url.val = @bridge.value("")
      v_artwork_controller.val = @bridge.null_value
      v_download_controller.val = @bridge.null_value
      v_artwork_return.val = @bridge.null_value
      v_disqualify_entry.val = @bridge.value("")
      v_draft_owner.val = @bridge.value("visitor")
      v_after_auth.val = @bridge.value("")
      v_upload_draft.val = @bridge.null_value
      v_own_wall_key.val = @bridge.value("")
      v_wall.val = @bridge.value("auto")
      v_title_job.val = @bridge.value("")
      v_title_auto.val = @bridge.value(false)
      v_presentation_key.val = @bridge.value("")
      v_draft_event_id.val = @bridge.value("")
      v_drafts.val = @bridge.checked_invoke(
        @bridge.get(bindings, "scopedDraftStore"),
        [
          @bridge.get(v_endpoint.val, "href"),
          v_draft_event_id.val,
          @bridge.value((v_message : @bridge.V) => {
            @bridge.invoke(v_notice.val, [
              v_message,
              @bridge.value(true),
              @bridge.value("draft-notice"),
            ])
          }),
        ],
      )
      v_params.val = @bridge.get(
        @bridge.checked_construct(@bridge.global("URL"), [
          @bridge.get(@bridge.global("location"), "href"),
        ]),
        "searchParams",
      )
      v_origin.val = @bridge.alternative(
        @bridge.checked_call(v_params.val, "get", [@bridge.value("source")]),
        () => @bridge.value("activity-direct"),
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.checked_call(v_params.val, "has", [@bridge.value("entry")]),
            ),
          ),
        ) {
        @bridge.checked_invoke(@bridge.get(bindings, "watchVenue"), [
          v_scope.val,
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.value("./"),
            @bridge.get(@bridge.global("location"), "href"),
          ]),
          @bridge.value((v_visit : @bridge.V) => {
            @bridge.invoke(@bridge.get(bindings, "showVisit"), [
              @bridge.invoke(v__dollar.val, [@bridge.value("shop-window")]),
              v_visit,
            ])
          }),
        ])
        |> ignore
      }
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("showcase")]),
        "onchange",
        @bridge.value(() => {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("retain-consent")]),
            "hidden",
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(v_params.val, "has", [@bridge.value("activity")]),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(
                      @bridge.invoke(v__dollar.val, [@bridge.value("showcase")]),
                      "checked",
                    ),
                  ),
                )
              },
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("retain")]),
            "checked",
            @bridge.value(false),
          )
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("shop-consent")]),
        "hidden",
        @bridge.checked_call(
          @bridge.get(@bridge.global("location"), "pathname"),
          "includes",
          [@bridge.value("coffee-week")],
        ),
      )
      |> ignore
      if @bridge.truth(
          @bridge.checked_call(v_params.val, "has", [@bridge.value("activity")]),
        ) {
        @bridge.put(
          @bridge.checked_call(
            @bridge.checked_invoke(v__dollar.val, [
              @bridge.value("shop-consent"),
            ]),
            "querySelector",
            [@bridge.value("span")],
          ),
          "textContent",
          @bridge.value("也在本期现场大屏展出"),
        )
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v__dollar.val, [
            @bridge.value("previous-round"),
          ]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.checked_call(@bridge.global("document"), "querySelector", [
            @bridge.value(".prize-preview"),
          ]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.checked_call(v_params.val, "get", [@bridge.value("wall")]),
              @bridge.value("mine"),
            ),
          ),
        ) {
        ({
          v_wall.val = @bridge.value("mine")
          v_wall.val
        })
        |> ignore
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.checked_call(v_params.val, "get", [
                @bridge.value("source"),
              ]),
              @bridge.value("street-cafe"),
            ),
          ),
        ) {
        let v_back : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "querySelector",
          [@bridge.value(".town-link")],
        )
        @bridge.put(
          v_back,
          "href",
          @bridge.add(
            @bridge.value("./?view=living-room&place=cafe&community=0"),
            if @bridge.truth(v_scope.val) {
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("&"),
                    @bridge.get(v_scope.val, "key"),
                  ),
                  @bridge.value("="),
                ),
                @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [
                  @bridge.get(v_scope.val, "value"),
                ]),
              )
            } else {
              @bridge.value("")
            },
          ),
        )
        |> ignore
        @bridge.checked_call(v_back, "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("回到咖啡亭"),
        ])
        |> ignore
        @bridge.put(
          @bridge.checked_call(v_back, "querySelector", [
            @bridge.value("span:last-child"),
          ]),
          "textContent",
          @bridge.value("咖啡亭"),
        )
        |> ignore
      }
      v_dialog.val = @bridge.checked_invoke(v__dollar.val, [
        @bridge.value("submit-dialog"),
      ])
      v_claim.val = @bridge.checked_invoke(
        @bridge.get(bindings, "coffeeClaim"),
        [
          @bridge.object([
            ("fitDialog", v_fit_dialog.val),
            (
              "now",
              @bridge.value(() => {
                @bridge.add(
                  @bridge.call(@bridge.global("Date"), "now", []),
                  v_clock_offset.val,
                )
              }),
            ),
            (
              "onDone",
              @bridge.value(() => {
                @bridge.invoke(v_show_wall.val, [@bridge.value("mine")])
                |> ignore
                @bridge.method_if(
                  @bridge.call(
                    @bridge.invoke(v__dollar.val, [@bridge.value("own-wall")]),
                    "querySelector",
                    [@bridge.value("button")],
                  ),
                  "focus",
                  [@bridge.object([("preventScroll", @bridge.value(true))])],
                )
                |> ignore
                @bridge.missing
              }),
            ),
          ]),
        ],
      )
      v_sharing.val = @bridge.checked_invoke(
        @bridge.get(bindings, "coffeeShare"),
        [
          @bridge.object([
            ("getState", @bridge.value(() => v_state.val)),
            ("fitDialog", v_fit_dialog.val),
            (
              "now",
              @bridge.value(() => {
                @bridge.add(
                  @bridge.call(@bridge.global("Date"), "now", []),
                  v_clock_offset.val,
                )
              }),
            ),
            (
              "imageUrl",
              @bridge.value((v_id : @bridge.V) => {
                @bridge.invoke(v_url.val, [
                  @bridge.value("images/" + @bridge.text(v_id) + "/preview"),
                ])
              }),
            ),
            (
              "loadImage",
              @bridge.value((v_path : @bridge.V, v_signal : @bridge.V) => {
                @bridge.invoke(v_original_image.val, [
                  v_path,
                  @bridge.global("fetch"),
                  @bridge.value(() => @bridge.missing),
                  v_signal,
                ])
              }),
            ),
            ("labelPng", v_label_png.val),
          ]),
        ],
      )
      let mut v_title_variant : @bridge.V = @bridge.value(0)
      v_shared_target_handled.val = @bridge.value(false)
      v_landing_handled.val = @bridge.value(false)
      v_shared_target.val = @bridge.checked_call(
        @bridge.get(
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.get(@bridge.global("location"), "href"),
          ]),
          "searchParams",
        ),
        "get",
        [@bridge.value("entry")],
      )
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("claim-group")]),
        "onclick",
        @bridge.value(() => {
          @bridge.call(v_claim.val, "open", [@bridge.get(v_state.val, "event")])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("my-works-link")]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_show_wall.val, [@bridge.value("mine")])
        }),
      )
      |> ignore
      v_auth.val = @bridge.checked_invoke(@bridge.get(bindings, "coffeeAuth"), [
        @bridge.object([
          (
            "loginUrl",
            @bridge.get(
              @bridge.checked_invoke(v__dollar.val, [@bridge.value("login")]),
              "href",
            ),
          ),
          ("fitDialog", v_fit_dialog.val),
          (
            "onSignedIn",
            @bridge.value(() => {
              @bridge.promise(() => {
                ({
                  v_identity_epoch.val = @bridge.add(
                    v_identity_epoch.val,
                    @bridge.value(1),
                  )
                  v_identity_epoch.val
                })
                |> ignore
                @bridge.checked_invoke(v_render.val, [
                  @bridge.resolve(
                    @bridge.checked_invoke(v_request.val, [
                      @bridge.value("mine"),
                    ]),
                  ),
                ])
                |> ignore
                if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
                  return @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("登录状态尚未确认，请重试。"),
                    ]),
                  )
                }
                @bridge.checked_invoke(v_notice.val, [
                  @bridge.value(
                    "已登录，草稿和之前生成的作品已保留。",
                  ),
                ])
                |> ignore
                let v_next : @bridge.V = v_after_auth.val
                ({
                  v_after_auth.val = @bridge.value("")
                  v_after_auth.val
                })
                |> ignore
                @bridge.checked_invoke(@bridge.global("setTimeout"), [
                  @bridge.value(() => {
                    if @bridge.truth(
                        @bridge.and_then(
                          @bridge.value(
                            @bridge.equal(v_next, @bridge.value("submit")),
                          ),
                          () => v_selected.val,
                        ),
                      ) {
                      @bridge.invoke(v_open_submission.val, []) |> ignore
                    } else if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_next, @bridge.value("upload")),
                        ),
                      ) {
                      @bridge.call(
                        @bridge.invoke(v__dollar.val, [
                          @bridge.value("choose-upload"),
                        ]),
                        "focus",
                        [],
                      )
                      |> ignore
                      @bridge.invoke(v_notice.val, [
                        @bridge.value(
                          "已登录，点击上传按钮选择作品。",
                        ),
                        @bridge.value(false),
                        @bridge.value("upload-notice"),
                      ])
                      |> ignore
                    } else if @bridge.truth(
                        @bridge.value(
                          @bridge.equal(v_next, @bridge.value("mine")),
                        ),
                      ) {
                      @bridge.invoke(v_show_wall.val, [@bridge.value("mine")])
                      |> ignore
                    }
                    @bridge.missing
                  }),
                  @bridge.value(0),
                ])
                |> ignore
                @bridge.missing
              })
            }),
          ),
        ]),
      ])
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("login")]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
              @bridge.call(v_auth.val, "open", []) |> ignore
            }
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_method_if(
        @bridge.get(@bridge.global("window"), "visualViewport"),
        "addEventListener",
        [@bridge.value("resize"), v_fit_dialog.val],
      )
      |> ignore
      @bridge.checked_method_if(
        @bridge.get(@bridge.global("window"), "visualViewport"),
        "addEventListener",
        [@bridge.value("scroll"), v_fit_dialog.val],
      )
      |> ignore
      @bridge.checked_call(@bridge.global("window"), "addEventListener", [
        @bridge.value("resize"),
        v_fit_dialog.val,
      ])
      |> ignore
      v_node.val = @bridge.value((
        v_tag : @bridge.V,
        v_text : @bridge.V,
        v_class_name : @bridge.V,
      ) => {
        let v_element : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [v_tag],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_text,
                {
                  @bridge.value(0) |> ignore
                  @bridge.missing
                },
              ),
            ),
          ) {
          @bridge.put(v_element, "textContent", v_text) |> ignore
        }
        if @bridge.truth(v_class_name) {
          @bridge.put(v_element, "className", v_class_name) |> ignore
        }
        return v_element
      })
      v_notice.val = @bridge.value((
        v_message : @bridge.V,
        arg_1 : @bridge.V,
        arg_2 : @bridge.V,
      ) => {
        let v_error : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value(false)
        })
        let v_target : @bridge.V = @bridge.defaulted(arg_2, () => {
          @bridge.value("notice")
        })
        if @bridge.truth(
            @bridge.and_then(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_target, @bridge.value("notice"))),
                () => @bridge.value(!@bridge.truth(v_error)),
              ),
              () => @bridge.value(!@bridge.truth(v_message)),
            ),
          ) {
          ({
            v_refresh_error.val = @bridge.value("")
            v_refresh_error.val
          })
          |> ignore
        }
        let v_surface : @bridge.V = @bridge.invoke(v__dollar.val, [v_target])
        if @bridge.truth(@bridge.value(!@bridge.truth(v_surface))) {
          return @bridge.missing
        }
        @bridge.put(v_surface, "textContent", v_message) |> ignore
        @bridge.put(
          @bridge.get(v_surface, "dataset"),
          "error",
          @bridge.invoke(@bridge.global("String"), [v_error]),
        )
        |> ignore
        @bridge.missing
      })
      v_active.val = @bridge.value(() => {
        @bridge.method_if(@bridge.get(v_state.val, "generations"), "some", [
          @bridge.value((v_job : @bridge.V) => {
            @bridge.call(
              @bridge.list([
                @bridge.value("queued"),
                @bridge.value("running"),
                @bridge.value("needs_reconcile"),
              ]),
              "includes",
              [@bridge.get(v_job, "state")],
            )
          }),
        ])
      })
      v_open.val = @bridge.value(() => {
        @bridge.and_then(
          @bridge.and_then(v_state.val, () => {
            @bridge.value(
              @bridge.compare(
                @bridge.add(
                  @bridge.call(@bridge.global("Date"), "now", []),
                  v_clock_offset.val,
                ),
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(@bridge.get(v_state.val, "event"), "opens_ms"),
                ]),
                ">=",
              ),
            )
          }),
          () => {
            @bridge.value(
              @bridge.compare(
                @bridge.add(
                  @bridge.call(@bridge.global("Date"), "now", []),
                  v_clock_offset.val,
                ),
                @bridge.invoke(@bridge.global("Number"), [
                  @bridge.get(@bridge.get(v_state.val, "event"), "deadline_ms"),
                ]),
                "<",
              ),
            )
          },
        )
      })
      v_history_request.val = @bridge.missing
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("retry-artwork")]),
        "onclick",
        v_load_artwork.val,
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [
          @bridge.value("open-result-image"),
        ]),
        "onclick",
        @bridge.value(() => {
          if @bridge.truth(v_selected.val) {
            @bridge.invoke(v_open_artwork.val, [
              v_selected.val,
              @bridge.value("生成作品"),
            ])
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("wall-public")]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_show_wall.val, [@bridge.value("public")])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("wall-mine")]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_show_wall.val, [@bridge.value("mine")])
        }),
      )
      |> ignore
      v_renewal_key.val = @bridge.value("")
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("recap")]),
        "ontoggle",
        v_sync_renewal.val,
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("save-recap")]),
        "onclick",
        @bridge.value(() => {
          let v_rows : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "recapLines"),
            [v_state.val],
          )
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_rows, "length"))),
            ) {
            return @bridge.missing
          }
          let v_text : @bridge.V = @bridge.call(
            @bridge.list(
              @bridge.spread([
                @bridge.list([
                  @bridge.add(
                    @bridge.value("活动复盘草稿 · "),
                    @bridge.get(@bridge.get(v_state.val, "event"), "name"),
                  ),
                ]),
                @bridge.list([
                  @bridge.add(
                    @bridge.add(
                      @bridge.add(
                        @bridge.value("来源 "),
                        @bridge.get(@bridge.get(v_state.val, "event"), "id"),
                      ),
                      @bridge.value(" · 版本 "),
                    ),
                    @bridge.get(v_state.val, "revision"),
                  ),
                ]),
                @bridge.call(@bridge.global("Array"), "from", [v_rows]),
              ]),
            ),
            "join",
            [@bridge.value("\n")],
          )
          let v_href : @bridge.V = @bridge.call(
            @bridge.global("URL"),
            "createObjectURL",
            [
              @bridge.construct(@bridge.global("Blob"), [
                @bridge.list([v_text]),
                @bridge.object([
                  ("type", @bridge.value("text/plain;charset=utf-8")),
                ]),
              ]),
            ],
          )
          let v_link : @bridge.V = @bridge.call(
            @bridge.global("document"),
            "createElement",
            [@bridge.value("a")],
          )
          @bridge.put(v_link, "href", v_href) |> ignore
          @bridge.put(
            v_link,
            "download",
            @bridge.add(
              @bridge.add(
                @bridge.value("recap-"),
                @bridge.get(@bridge.get(v_state.val, "event"), "id"),
              ),
              @bridge.value(".txt"),
            ),
          )
          |> ignore
          @bridge.call(v_link, "click", []) |> ignore
          @bridge.invoke(@bridge.global("setTimeout"), [
            @bridge.value(() => {
              @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_href])
            }),
            @bridge.value(5000),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("prompt")]),
        "addEventListener",
        [
          @bridge.value("input"),
          @bridge.value(() => {
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("prompt-count")]),
              "textContent",
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.get(
                    @bridge.get(
                      @bridge.invoke(v__dollar.val, [@bridge.value("prompt")]),
                      "value",
                    ),
                    "length",
                  ),
                ) +
                " / 2000",
              ),
            )
            |> ignore
            @bridge.call(
              @bridge.call(@bridge.global("document"), "querySelectorAll", [
                @bridge.value("[data-prompt]"),
              ]),
              "forEach",
              [
                @bridge.value((v_button : @bridge.V) => {
                  @bridge.call(v_button, "setAttribute", [
                    @bridge.value("aria-pressed"),
                    @bridge.invoke(@bridge.global("String"), [
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(
                            @bridge.get(v_button, "dataset"),
                            "prompt",
                          ),
                          @bridge.get(
                            @bridge.invoke(v__dollar.val, [
                              @bridge.value("prompt"),
                            ]),
                            "value",
                          ),
                        ),
                      ),
                    ]),
                  ])
                }),
              ],
            )
            |> ignore
            ({
              v_pending_intent.val = @bridge.null_value
              v_pending_intent.val
            })
            |> ignore
            @bridge.invoke(v_save_draft.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_call(@bridge.global("document"), "querySelectorAll", [
          @bridge.value("[data-prompt]"),
        ]),
        "forEach",
        [
          @bridge.value((v_button : @bridge.V) => {
            @bridge.put(
              v_button,
              "onclick",
              @bridge.value(() => {
                @bridge.put(
                  @bridge.invoke(v__dollar.val, [@bridge.value("prompt")]),
                  "value",
                  @bridge.get(@bridge.get(v_button, "dataset"), "prompt"),
                )
                |> ignore
                @bridge.call(
                  @bridge.invoke(v__dollar.val, [@bridge.value("prompt")]),
                  "dispatchEvent",
                  [
                    @bridge.construct(@bridge.global("Event"), [
                      @bridge.value("input"),
                    ]),
                  ],
                )
                |> ignore
                @bridge.missing
              }),
            )
          }),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("create-form")]),
        "onsubmit",
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_prompt : @bridge.V = @bridge.checked_invoke(
              v_generation_prompt.val,
              [
                @bridge.get(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("prompt"),
                  ]),
                  "value",
                ),
                @bridge.get(v_state.val, "event"),
              ],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_call(
                      @bridge.get(
                        @bridge.checked_invoke(v__dollar.val, [
                          @bridge.value("prompt"),
                        ]),
                        "value",
                      ),
                      "trim",
                      [],
                    ),
                  ),
                ),
              ) {
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [@bridge.value("prompt")]),
                "value",
                v_prompt,
              )
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [@bridge.value("prompt")]),
                "dispatchEvent",
                [
                  @bridge.checked_construct(@bridge.global("Event"), [
                    @bridge.value("input"),
                  ]),
                ],
              )
              |> ignore
            }
            @bridge.checked_call(
              @bridge.checked_invoke(v__dollar.val, [@bridge.value("prompt")]),
              "blur",
              [],
            )
            |> ignore
            ({
              v_follow_generation.val = @bridge.value(true)
              v_follow_generation.val
            })
            |> ignore
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_pending_intent.val)),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_pending_intent.val, "prompt"),
                        v_prompt,
                      ),
                    )
                  },
                ),
              ) {
              ({
                v_pending_intent.val = @bridge.object([
                  ("prompt", v_prompt),
                  (
                    "intent",
                    @bridge.checked_call(
                      @bridge.global("crypto"),
                      "randomUUID",
                      [],
                    ),
                  ),
                ])
                v_pending_intent.val
              })
              |> ignore
            }
            @bridge.checked_invoke(v_save_draft.val, []) |> ignore
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_perform.val, [
                    @bridge.value("generate"),
                    v_pending_intent.val,
                  ]),
                ),
              ) {
              ({
                v_pending_intent.val = @bridge.null_value
                v_pending_intent.val
              })
              |> ignore
            } else {
              ({
                v_follow_generation.val = @bridge.value(false)
                v_follow_generation.val
              })
              |> ignore
            }
            @bridge.checked_invoke(v_save_draft.val, []) |> ignore
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("choose")]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_save_draft.val, []) |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
            ({
              v_after_auth.val = @bridge.value("submit")
              v_after_auth.val
            })
            |> ignore
            @bridge.call(v_auth.val, "open", []) |> ignore
          } else {
            @bridge.invoke(v_open_submission.val, []) |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("entry-title")]),
        "addEventListener",
        [
          @bridge.value("input"),
          @bridge.value(() => {
            ({
              v_title_auto.val = @bridge.value(false)
              v_title_auto.val
            })
            |> ignore
            @bridge.invoke(v_save_draft.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("display-name")]),
        "addEventListener",
        [
          @bridge.value("input"),
          @bridge.value(() => {
            @bridge.call(v_drafts.val, "writeNickname", [
              v_actor.val,
              @bridge.get(
                @bridge.invoke(v__dollar.val, [@bridge.value("display-name")]),
                "value",
              ),
            ])
            |> ignore
            @bridge.invoke(v_save_draft.val, []) |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("suggest-title")]),
        "onclick",
        @bridge.value(() => {
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("entry-title")]),
            "value",
            @bridge.invoke(@bridge.get(bindings, "suggestedTitle"), [
              @bridge.alternative(
                @bridge.get(
                  @bridge.call(
                    @bridge.get(v_state.val, "generations"),
                    "find",
                    [
                      @bridge.value((v_job : @bridge.V) => {
                        @bridge.value(
                          @bridge.equal(
                            @bridge.get(v_job, "id"),
                            v_selected.val,
                          ),
                        )
                      }),
                    ],
                  ),
                  "prompt",
                ),
                () => @bridge.value(""),
              ),
              {
                v_title_variant = @bridge.add(v_title_variant, @bridge.value(1))
                v_title_variant
              },
              @bridge.get(v_state.val, "event"),
            ]),
          )
          |> ignore
          ({
            v_title_auto.val = @bridge.value(true)
            v_title_auto.val
          })
          |> ignore
          ({
            v_title_job.val = v_selected.val
            v_title_job.val
          })
          |> ignore
          @bridge.invoke(v_save_draft.val, []) |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("retry-create")]),
        "onclick",
        @bridge.value(() => @bridge.invoke(v_refresh.val, [])),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("draft-toggle")]),
        "onclick",
        @bridge.value(() => {
          let v_show : @bridge.V = @bridge.get(
            @bridge.invoke(v__dollar.val, [@bridge.value("create-form")]),
            "hidden",
          )
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("create-form")]),
            "hidden",
            @bridge.value(!@bridge.truth(v_show)),
          )
          |> ignore
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("draft-toggle")]),
            "setAttribute",
            [
              @bridge.value("aria-expanded"),
              @bridge.invoke(@bridge.global("String"), [v_show]),
            ],
          )
          |> ignore
          if @bridge.truth(v_show) {
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("prompt")]),
              "focus",
              [],
            )
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("choose-upload")]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_save_draft.val, []) |> ignore
          if @bridge.truth(@bridge.value(!@bridge.truth(v_actor.val))) {
            ({
              v_after_auth.val = @bridge.value("upload")
              v_after_auth.val
            })
            |> ignore
            @bridge.call(v_auth.val, "open", []) |> ignore
          } else if @bridge.truth(v_upload_draft.val) {
            @bridge.invoke(v_send_upload.val, []) |> ignore
          } else {
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("upload-file")]),
              "click",
              [],
            )
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("replace-upload")]),
        "onclick",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.and_then(v_actor.val, () => {
                @bridge.value(!@bridge.truth(v_writing.val))
              }),
            ) {
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("upload-file")]),
              "click",
              [],
            )
            |> ignore
          }
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("upload-file")]),
        "onchange",
        @bridge.value(() => {
          @bridge.promise(() => {
            let v_match : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_file : @bridge.V = @bridge.get(
              @bridge.get(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("upload-file"),
                ]),
                "files",
              ),
              @bridge.text(@bridge.value(0)),
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_file))) {
              return @bridge.missing
            }
            v_match.val = @bridge.checked_call(
              @bridge.checked_call(@bridge.get(v_file, "name"), "toLowerCase", []),
              "match",
              [
                @bridge.construct(@bridge.global("RegExp"), [
                  @bridge.value("\\.(png|jpe?g|webp)$"),
                  @bridge.value(""),
                ]),
              ],
            )
            let v_type : @bridge.V = if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_match.val, @bridge.text(@bridge.value(1))),
                    @bridge.value("png"),
                  ),
                ),
              ) {
              @bridge.value("image/png")
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_match.val, @bridge.text(@bridge.value(1))),
                    @bridge.value("webp"),
                  ),
                ),
              ) {
              @bridge.value("image/webp")
            } else {
              @bridge.value("image/jpeg")
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.value(!@bridge.truth(v_match.val)),
                      () => {
                        @bridge.value(
                          @bridge.compare(
                            @bridge.get(v_file, "size"),
                            @bridge.value(32),
                            "<",
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_file, "size"),
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.value(8)) *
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
                  () => {
                    @bridge.and_then(@bridge.get(v_file, "type"), () => {
                      @bridge.value(
                        !@bridge.equal(@bridge.get(v_file, "type"), v_type),
                      )
                    })
                  },
                ),
              ) {
              @bridge.checked_invoke(v_notice.val, [
                @bridge.value(
                  "请选择 8 MB 以内的 PNG、JPG 或静态 WebP 图片。",
                ),
                @bridge.value(true),
                @bridge.value("upload-notice"),
              ])
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("upload-file"),
                ]),
                "value",
                @bridge.value(""),
              )
              |> ignore
              return @bridge.missing
            }
            ({
              v_upload_draft.val = @bridge.object([
                ("file", v_file),
                ("name", @bridge.get(v_file, "name")),
                ("type", v_type),
                (
                  "intent",
                  @bridge.checked_call(@bridge.global("crypto"), "randomUUID", []),
                ),
              ])
              v_upload_draft.val
            })
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("replace-upload"),
              ]),
              "hidden",
              @bridge.value(false),
            )
            |> ignore
            @bridge.resolve(
              @bridge.checked_call(v_drafts.val, "writeFile", [
                v_draft_owner.val,
                v_upload_draft.val,
              ]),
            )
            |> ignore
            @bridge.checked_invoke(v_save_draft.val, []) |> ignore
            @bridge.resolve(@bridge.checked_invoke(v_send_upload.val, []))
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("upload-file"),
              ]),
              "value",
              @bridge.value(""),
            )
            |> ignore
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("close-dialog")]),
        "onclick",
        @bridge.value(() => {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("submit-dialog")]),
            "close",
            [],
          )
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("close-artwork")]),
        "onclick",
        @bridge.value(() => {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("artwork-dialog")]),
            "close",
            [],
          )
        }),
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("artwork-dialog")]),
        "addEventListener",
        [
          @bridge.value("close"),
          @bridge.value(() => {
            @bridge.method_if(v_artwork_controller.val, "abort", []) |> ignore
            ({
              v_artwork_controller.val = @bridge.null_value
              v_artwork_controller.val
            })
            |> ignore
            ({
              let prior = v_artwork_request.val
              ({
                v_artwork_request.val = @bridge.add(
                  v_artwork_request.val,
                  @bridge.value(1),
                )
                v_artwork_request.val
              })
              |> ignore
              prior
            })
            |> ignore
            if @bridge.truth(v_artwork_url.val) {
              @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
                v_artwork_url.val,
              ])
              |> ignore
            }
            ({
              v_artwork_url.val = @bridge.value("")
              v_artwork_url.val
            })
            |> ignore
            @bridge.call(
              @bridge.invoke(v__dollar.val, [@bridge.value("artwork-image")]),
              "removeAttribute",
              [@bridge.value("src")],
            )
            |> ignore
            let v_target : @bridge.V = if @bridge.truth(
                @bridge.get(v_artwork_return.val, "isConnected"),
              ) {
              v_artwork_return.val
            } else if @bridge.truth(
                @bridge.get(
                  @bridge.get(v_artwork_return.val, "dataset"),
                  "rankingEntry",
                ),
              ) {
              @bridge.call(@bridge.global("document"), "querySelector", [
                @bridge.value(
                  "[data-ranking-entry=\"" +
                  @bridge.text(
                    @bridge.get(
                      @bridge.get(v_artwork_return.val, "dataset"),
                      "rankingEntry",
                    ),
                  ) +
                  "\"]",
                ),
              ])
            } else {
              @bridge.null_value
            }
            if @bridge.truth(
                @bridge.get(
                  @bridge.method_if(v_target, "getClientRects", []),
                  "length",
                ),
              ) {
              @bridge.call(v_target, "focus", [
                @bridge.object([("preventScroll", @bridge.value(true))]),
              ])
              |> ignore
            }
            ({
              v_artwork_return.val = @bridge.null_value
              v_artwork_return.val
            })
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [
          @bridge.value("close-disqualify"),
        ]),
        "onclick",
        @bridge.value(() => {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("disqualify-dialog")]),
            "close",
            [],
          )
        }),
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_invoke(v__dollar.val, [
          @bridge.value("disqualify-dialog"),
        ]),
        "addEventListener",
        [
          @bridge.value("cancel"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(v_writing.val) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
            }
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("disqualify-form")]),
        "onsubmit",
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            let v_reason : @bridge.V = @bridge.checked_call(
              @bridge.get(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("disqualify-reason"),
                ]),
                "value",
              ),
              "trim",
              [],
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_reason))) {
              @bridge.checked_invoke(v_notice.val, [
                @bridge.value("请填写撤下作品的原因。"),
                @bridge.value(true),
                @bridge.value("disqualify-notice"),
              ])
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("disqualify-reason"),
                ]),
                "focus",
                [],
              )
              |> ignore
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_perform.val, [
                    @bridge.value("disqualify"),
                    @bridge.object([
                      ("entry_id", v_disqualify_entry.val),
                      ("reason", v_reason),
                    ]),
                    @bridge.value("disqualify-notice"),
                  ]),
                ),
              ) {
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("disqualify-dialog"),
                ]),
                "close",
                [],
              )
              |> ignore
              @bridge.checked_invoke(v_notice.val, [
                @bridge.value("作品已撤下。"),
                @bridge.value(false),
                @bridge.value("vote-feedback"),
              ])
              |> ignore
            }
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("submit-form")]),
        "onsubmit",
        @bridge.value((v_event : @bridge.V) => {
          @bridge.promise(() => {
            @bridge.checked_call(v_event, "preventDefault", []) |> ignore
            if @bridge.truth(
                @bridge.resolve(
                  @bridge.checked_invoke(v_perform.val, [
                    @bridge.value("submit"),
                    @bridge.object([
                      ("generation_id", v_selected.val),
                      (
                        "title",
                        @bridge.get(
                          @bridge.checked_invoke(v__dollar.val, [
                            @bridge.value("entry-title"),
                          ]),
                          "value",
                        ),
                      ),
                      (
                        "display_name",
                        @bridge.get(
                          @bridge.checked_invoke(v__dollar.val, [
                            @bridge.value("display-name"),
                          ]),
                          "value",
                        ),
                      ),
                      (
                        "consent",
                        @bridge.get(
                          @bridge.checked_invoke(v__dollar.val, [
                            @bridge.value("consent"),
                          ]),
                          "checked",
                        ),
                      ),
                      (
                        "showcase",
                        @bridge.and_then(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(
                                @bridge.checked_invoke(v__dollar.val, [
                                  @bridge.value("shop-consent"),
                                ]),
                                "hidden",
                              ),
                            ),
                          ),
                          () => {
                            @bridge.get(
                              @bridge.checked_invoke(v__dollar.val, [
                                @bridge.value("showcase"),
                              ]),
                              "checked",
                            )
                          },
                        ),
                      ),
                      (
                        "retain",
                        @bridge.and_then(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.get(
                                @bridge.checked_invoke(v__dollar.val, [
                                  @bridge.value("retain-consent"),
                                ]),
                                "hidden",
                              ),
                            ),
                          ),
                          () => {
                            @bridge.get(
                              @bridge.checked_invoke(v__dollar.val, [
                                @bridge.value("retain"),
                              ]),
                              "checked",
                            )
                          },
                        ),
                      ),
                    ]),
                    @bridge.value("submit-notice"),
                  ]),
                ),
              ) {
              @bridge.checked_call(v_drafts.val, "writeNickname", [
                v_actor.val,
                @bridge.get(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("display-name"),
                  ]),
                  "value",
                ),
              ])
              |> ignore
              @bridge.checked_invoke(v_save_draft.val, []) |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("submit-dialog"),
                ]),
                "close",
                [],
              )
              |> ignore
              @bridge.checked_invoke(v_show_wall.val, [@bridge.value("mine")])
              |> ignore
              @bridge.checked_invoke(v_notice.val, [
                @bridge.value(
                  "投稿成功，可在“我的作品”查看审核状态。",
                ),
                @bridge.value(false),
                @bridge.value("vote-feedback"),
              ])
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [@bridge.value("gallery")]),
                "scrollIntoView",
                [
                  @bridge.object([
                    ("block", @bridge.value("start")),
                    ("behavior", @bridge.value("instant")),
                  ]),
                ],
              )
              |> ignore
              @bridge.checked_call(v_claim.val, "open", [
                @bridge.get(v_state.val, "event"),
                @bridge.value(true),
              ])
              |> ignore
            }
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("voting-form")]),
        "onsubmit",
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_perform.val, [
            @bridge.value("set-voting-url"),
            @bridge.object([
              (
                "url",
                @bridge.get(
                  @bridge.invoke(v__dollar.val, [@bridge.value("voting-url")]),
                  "value",
                ),
              ),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("voting-url")]),
        "oninput",
        @bridge.value(() => {
          ({
            v_voting_dirty.val = @bridge.value(true)
            v_voting_dirty.val
          })
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("voting-preview")]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_perform.val, [
            @bridge.value("set-voting-url"),
            @bridge.object([("url", @bridge.value("preview"))]),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("award-form")]),
        "onsubmit",
        @bridge.value((v_event : @bridge.V) => {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          @bridge.invoke(v_perform.val, [
            @bridge.value("award"),
            @bridge.object([
              (
                "entry_id",
                @bridge.get(
                  @bridge.invoke(v__dollar.val, [@bridge.value("award-entry")]),
                  "value",
                ),
              ),
              (
                "prize",
                @bridge.get(
                  @bridge.invoke(v__dollar.val, [@bridge.value("prize")]),
                  "value",
                ),
              ),
              (
                "reason",
                @bridge.get(
                  @bridge.invoke(v__dollar.val, [@bridge.value("award-reason")]),
                  "value",
                ),
              ),
            ]),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("publish-results")]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_perform.val, [
            @bridge.value("publish-results"),
            @bridge.object([]),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [
          @bridge.value("publish-ranked-results"),
        ]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_perform.val, [
            @bridge.value("publish-results"),
            @bridge.object([]),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("cancel-vote")]),
        "onclick",
        @bridge.value(() => {
          @bridge.invoke(v_perform.val, [
            @bridge.value("cancel-vote"),
            @bridge.object([
              (
                "intent",
                @bridge.call(@bridge.global("crypto"), "randomUUID", []),
              ),
            ]),
            @bridge.value("vote-feedback"),
          ])
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [
          @bridge.value("settlement-export"),
        ]),
        "onclick",
        @bridge.value(() => {
          @bridge.promise(() => {
            if @bridge.truth(
                @bridge.alternative(v_writing.val, () => {
                  @bridge.value(!@bridge.truth(v_actor.val))
                }),
              ) {
              return @bridge.missing
            }
            ({
              v_writing.val = @bridge.value(true)
              v_writing.val
            })
            |> ignore
            @bridge.checked_invoke(v_render_host_controls.val, []) |> ignore
            {
              defer {
                ({
                  v_writing.val = @bridge.value(false)
                  v_writing.val
                })
                |> ignore
                @bridge.checked_invoke(v_render_host_controls.val, []) |> ignore
              }
              match
                @bridge.attempt_async(() => {
                  let v_value : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_request.val, [
                      @bridge.value("actions"),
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
                                ("action", @bridge.value("settlement")),
                                (
                                  "payload",
                                  @bridge.object([
                                    ("expected_event_id", v_draft_event_id.val),
                                  ]),
                                ),
                                ("expected_actor_id", v_actor.val),
                              ]),
                            ],
                          ),
                        ),
                      ]),
                    ]),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_value, "settlement")),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "结算尚未完成，请刷新后重试。",
                          ),
                        ]),
                      ),
                    )
                  }
                  @bridge.checked_invoke(v_save_blob.val, [
                    @bridge.checked_construct(@bridge.global("Blob"), [
                      @bridge.list([
                        @bridge.checked_call(
                          @bridge.global("JSON"),
                          "stringify",
                          [
                            @bridge.get(v_value, "settlement"),
                            @bridge.null_value,
                            @bridge.value(2),
                          ],
                        ),
                      ]),
                      @bridge.object([
                        ("type", @bridge.value("application/json")),
                      ]),
                    ]),
                    @bridge.value(
                      "活动结算-" +
                      @bridge.text(
                        @bridge.get(
                          @bridge.get(v_value, "settlement"),
                          "version",
                        ),
                      ) +
                      ".json",
                    ),
                  ])
                  |> ignore
                  @bridge.checked_invoke(v_notice.val, [
                    @bridge.value("已导出服务端结算快照。"),
                    @bridge.value(false),
                    @bridge.value("host-notice"),
                  ])
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  @bridge.checked_invoke(v_notice.val, [
                    @bridge.get(v_error, "message"),
                    @bridge.value(true),
                    @bridge.value("host-notice"),
                  ])
                  |> ignore
                }
              }
            }
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("refresh")]),
        "onclick",
        v_refresh.val,
      )
      |> ignore
      @bridge.checked_call(
        @bridge.checked_call(@bridge.global("document"), "querySelector", [
          @bridge.value("a[href=\"#about\"]"),
        ]),
        "addEventListener",
        [
          @bridge.value("click"),
          @bridge.value(() => {
            @bridge.put(
              @bridge.invoke(v__dollar.val, [@bridge.value("about")]),
              "open",
              @bridge.value(true),
            )
            |> ignore
            @bridge.missing
          }),
        ],
      )
      |> ignore
      @bridge.checked_call(@bridge.global("window"), "addEventListener", [
        @bridge.value("hashchange"),
        v_reveal_details_target.val,
      ])
      |> ignore
      @bridge.checked_invoke(v_reveal_details_target.val, []) |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("export")]),
        "onclick",
        @bridge.value(() => {
          let v_rows : @bridge.V = @bridge.list(
            @bridge.spread([
              @bridge.list([
                @bridge.list([
                  @bridge.value("作品编号"),
                  @bridge.value("作品名"),
                  @bridge.value("展示昵称"),
                  @bridge.value("图片 SHA256"),
                  @bridge.value("图片链接"),
                ]),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(@bridge.get(v_state.val, "gallery"), "map", [
                  @bridge.value((v_e : @bridge.V) => {
                    @bridge.list([
                      @bridge.get(v_e, "id"),
                      @bridge.get(v_e, "title"),
                      @bridge.get(v_e, "display_name"),
                      @bridge.get(v_e, "sha256"),
                      @bridge.invoke(v_url.val, [
                        @bridge.value(
                          "images/" +
                          @bridge.text(@bridge.get(v_e, "generation_id")) +
                          "",
                        ),
                      ]),
                    ])
                  }),
                ]),
              ]),
            ]),
          )
          @bridge.invoke(v_save_blob.val, [
            @bridge.construct(@bridge.global("Blob"), [
              @bridge.list([
                @bridge.add(
                  @bridge.value("﻿"),
                  @bridge.call(
                    @bridge.call(v_rows, "map", [
                      @bridge.value((v_row : @bridge.V) => {
                        @bridge.call(
                          @bridge.call(v_row, "map", [v_csv_cell.val]),
                          "join",
                          [@bridge.value(",")],
                        )
                      }),
                    ]),
                    "join",
                    [@bridge.value("\r\n")],
                  ),
                ),
              ]),
              @bridge.object([("type", @bridge.value("text/csv;charset=utf-8"))]),
            ]),
            @bridge.value("半醒咖啡-过审作品.csv"),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("download")]),
        "onclick",
        @bridge.value(() => {
          @bridge.promise(() => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(!@bridge.truth(v_selected.val)),
                  () => {
                    @bridge.get(
                      @bridge.checked_invoke(v__dollar.val, [
                        @bridge.value("download"),
                      ]),
                      "disabled",
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            let v_download_job : @bridge.V = v_selected.val
            let v_download_actor : @bridge.V = v_actor.val
            let v_download_epoch : @bridge.V = v_identity_epoch.val
            let v_controller : @bridge.V = @bridge.checked_construct(
              @bridge.global("AbortController"),
              [],
            )
            ({
              v_download_controller.val = v_controller
              v_download_controller.val
            })
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [@bridge.value("download")]),
              "disabled",
              @bridge.value(true),
            )
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [@bridge.value("download")]),
              "textContent",
              @bridge.value("正在保存…"),
            )
            |> ignore
            let mut v_source : @bridge.V = @bridge.missing
            {
              defer {
                if @bridge.truth(v_source) {
                  @bridge.checked_call(
                    @bridge.global("URL"),
                    "revokeObjectURL",
                    [v_source],
                  )
                  |> ignore
                }
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_download_controller.val, v_controller),
                    ),
                  ) {
                  ({
                    v_download_controller.val = @bridge.null_value
                    v_download_controller.val
                  })
                  |> ignore
                  @bridge.put(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("download"),
                    ]),
                    "disabled",
                    @bridge.value(false),
                  )
                  |> ignore
                  @bridge.put(
                    @bridge.checked_invoke(v__dollar.val, [
                      @bridge.value("download"),
                    ]),
                    "textContent",
                    @bridge.value("保存图片 ↓"),
                  )
                  |> ignore
                }
              }
              match
                @bridge.attempt_async(() => {
                  let v_blob : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(v_original_image.val, [
                      @bridge.checked_invoke(v_url.val, [
                        @bridge.value(
                          "images/" + @bridge.text(v_download_job) + "",
                        ),
                      ]),
                      @bridge.global("fetch"),
                      @bridge.value(() => {
                        if @bridge.truth(
                            @bridge.and_then(
                              @bridge.value(
                                @bridge.equal(v_download_actor, v_actor.val),
                              ),
                              () => {
                                @bridge.value(
                                  @bridge.equal(
                                    v_download_epoch,
                                    v_identity_epoch.val,
                                  ),
                                )
                              },
                            ),
                          ) {
                          @bridge.put(
                            @bridge.invoke(v__dollar.val, [
                              @bridge.value("download"),
                            ]),
                            "textContent",
                            @bridge.value("正在重试…"),
                          )
                          |> ignore
                        }
                        @bridge.missing
                      }),
                      @bridge.get(v_controller, "signal"),
                    ]),
                  )
                  ({
                    v_source = @bridge.checked_call(
                      @bridge.global("URL"),
                      "createObjectURL",
                      [v_blob],
                    )
                    v_source
                  })
                  |> ignore
                  let v_img : @bridge.V = @bridge.checked_construct(
                    @bridge.global("Image"),
                    [],
                  )
                  @bridge.put(v_img, "src", v_source) |> ignore
                  @bridge.resolve(@bridge.checked_call(v_img, "decode", []))
                  |> ignore
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(v_download_actor, v_actor.val),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              v_download_epoch,
                              v_identity_epoch.val,
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.missing)
                  }
                  let v_canvas : @bridge.V = @bridge.checked_call(
                    @bridge.global("document"),
                    "createElement",
                    [@bridge.value("canvas")],
                  )
                  @bridge.put(
                    v_canvas,
                    "width",
                    @bridge.get(v_img, "naturalWidth"),
                  )
                  |> ignore
                  @bridge.put(
                    v_canvas,
                    "height",
                    @bridge.add(
                      @bridge.get(v_img, "naturalHeight"),
                      @bridge.value(60),
                    ),
                  )
                  |> ignore
                  let v_ctx : @bridge.V = @bridge.checked_call(
                    v_canvas,
                    "getContext",
                    [@bridge.value("2d")],
                  )
                  @bridge.put(v_ctx, "fillStyle", @bridge.value("#f7f4e9"))
                  |> ignore
                  @bridge.checked_call(v_ctx, "fillRect", [
                    @bridge.value(0),
                    @bridge.value(0),
                    @bridge.get(v_canvas, "width"),
                    @bridge.get(v_canvas, "height"),
                  ])
                  |> ignore
                  @bridge.checked_call(v_ctx, "drawImage", [
                    v_img,
                    @bridge.value(0),
                    @bridge.value(0),
                  ])
                  |> ignore
                  @bridge.put(v_ctx, "fillStyle", @bridge.value("#243e32"))
                  |> ignore
                  @bridge.put(v_ctx, "font", @bridge.value("22px sans-serif"))
                  |> ignore
                  @bridge.checked_call(v_ctx, "fillText", [
                    @bridge.value("AI 生成 · 半醒咖啡每周创作"),
                    @bridge.value(24),
                    @bridge.value(
                      @bridge.number(@bridge.get(v_canvas, "height")) -
                      @bridge.number(@bridge.value(22)),
                    ),
                  ])
                  |> ignore
                  let v_labeled_blob : @bridge.V = @bridge.resolve(
                    @bridge.checked_construct(@bridge.global("Promise"), [
                      @bridge.value((v_resolve : @bridge.V) => {
                        @bridge.call(v_canvas, "toBlob", [
                          v_resolve,
                          @bridge.value("image/png"),
                        ])
                      }),
                    ]),
                  )
                  if @bridge.truth(
                      @bridge.value(!@bridge.truth(v_labeled_blob)),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value("无法保存图片"),
                        ]),
                      ),
                    )
                  }
                  if @bridge.truth(
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(v_download_actor, v_actor.val),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              v_download_epoch,
                              v_identity_epoch.val,
                            ),
                          )
                        },
                      ),
                    ) {
                    return Some(@bridge.missing)
                  }
                  @bridge.checked_invoke(v_save_blob.val, [
                    @bridge.checked_construct(@bridge.global("Blob"), [
                      @bridge.list([
                        @bridge.checked_invoke(v_label_png.val, [
                          @bridge.checked_construct(
                            @bridge.global("Uint8Array"),
                            [
                              @bridge.resolve(
                                @bridge.checked_call(
                                  v_labeled_blob,
                                  "arrayBuffer",
                                  [],
                                ),
                              ),
                            ],
                          ),
                          v_download_job,
                        ]),
                      ]),
                      @bridge.object([("type", @bridge.value("image/png"))]),
                    ]),
                    @bridge.value(
                      "半醒咖啡-AI生成-" +
                      @bridge.text(
                        @bridge.checked_call(v_download_job, "slice", [
                          @bridge.value(0),
                          @bridge.value(8),
                        ]),
                      ) +
                      ".png",
                    ),
                  ])
                  |> ignore
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(_) =>
                  if @bridge.truth(
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_download_actor, v_actor.val),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              v_download_epoch,
                              v_identity_epoch.val,
                            ),
                          )
                        },
                      ),
                    ) {
                    @bridge.checked_invoke(v_notice.val, [
                      @bridge.value("原图暂时无法保存，请重试。"),
                      @bridge.value(true),
                    ])
                    |> ignore
                  }
              }
            }
            @bridge.missing
          })
        }),
      )
      |> ignore
      @bridge.checked_call(@bridge.global("document"), "addEventListener", [
        @bridge.value("visibilitychange"),
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("document"), "hidden"),
                ),
              ),
            ) {
            @bridge.invoke(v_poll.val, []) |> ignore
          }
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.checked_call(@bridge.global("window"), "addEventListener", [
        @bridge.value("focus"),
        v_refresh.val,
      ])
      |> ignore
      @bridge.checked_call(@bridge.global("window"), "addEventListener", [
        @bridge.value("offline"),
        @bridge.value(() => {
          @bridge.invoke(v_save_draft.val, []) |> ignore
          @bridge.invoke(v_notice.val, [
            @bridge.value(
              "网络已断开，提示词和已保存的作品会保留。恢复连接后会核对任务进度。",
            ),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.checked_call(@bridge.global("window"), "addEventListener", [
        @bridge.value("online"),
        @bridge.value(() => {
          @bridge.invoke(v_notice.val, [
            @bridge.value("网络已恢复，正在核对任务和作品…"),
          ])
          |> ignore
          @bridge.invoke(v_refresh.val, []) |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.checked_call(@bridge.global("window"), "addEventListener", [
        @bridge.value("pagehide"),
        @bridge.value(() => {
          @bridge.invoke(v_save_draft.val, []) |> ignore
          @bridge.invoke(@bridge.global("clearTimeout"), [v_timer.val])
          |> ignore
          @bridge.missing
        }),
      ])
      |> ignore
      @bridge.put(
        @bridge.checked_invoke(v__dollar.val, [@bridge.value("reconnect")]),
        "onclick",
        v_refresh.val,
      )
      |> ignore
      @bridge.checked_invoke(v_poll.val, []) |> ignore
      @bridge.missing
    })
  })
  let v__d_e_f_a_u_l_t__p_r_o_m_p_t : @bridge.V = @bridge.get(
    @bridge.get(
      @bridge.get(
        @bridge.invoke(@bridge.get(bindings, "creationGuide"), []),
        "prompts",
      ),
      @bridge.text(@bridge.value(0)),
    ),
    @bridge.text(@bridge.value(1)),
  )
  v_job_labels.val = @bridge.call(@bridge.global("Object"), "freeze", [
    @bridge.object([
      ("queued", @bridge.value("已经排好队，轮到你就开始画。")),
      (
        "running",
        @bridge.value(
          "正在把想象画出来，请稍等。离开页面也不会丢失任务。",
        ),
      ),
      (
        "needs_reconcile",
        @bridge.value(
          "这次生成需要主办核对。我们会保留记录，不会自动重复生成。",
        ),
      ),
      (
        "failed",
        @bridge.value(
          "这次没有完成，次数已退回。可以再试一次。",
        ),
      ),
    ]),
  ])
  v_entry_labels.val = @bridge.call(@bridge.global("Object"), "freeze", [
    @bridge.object([
      ("pending", @bridge.value("审核中")),
      ("approved", @bridge.value("已展出")),
      ("rejected", @bridge.value("未过审")),
      ("superseded", @bridge.value("已被新版替换")),
      ("withdrawn", @bridge.value("已撤回")),
      ("disqualified", @bridge.value("已下架")),
    ]),
  ])
  v_prize_labels.val = @bridge.call(@bridge.global("Object"), "freeze", [
    @bridge.object([
      ("creative", @bridge.value("一等奖 · 公仔")),
      ("popular", @bridge.value("二等奖 · 帆布包")),
      ("coffee", @bridge.value("三等奖 · 咖啡券")),
    ]),
  ])
  if @bridge.truth(
      @bridge.value(
        !@bridge.equal(
          @bridge.value(@bridge.kind(@bridge.global("document"))),
          @bridge.value("undefined"),
        ),
      ),
    ) {
    @bridge.invoke(v_init.val, []) |> ignore
  }
  @bridge.object([
    ("DEFAULT_PROMPT", v__d_e_f_a_u_l_t__p_r_o_m_p_t),
    ("generationPrompt", v_generation_prompt.val),
    ("staleSnapshot", v_stale_snapshot.val),
    ("personalWorks", v_personal_works.val),
    ("creationPhase", @bridge.get(bindings, "creationPhase")),
    ("generationCredits", v_generation_credits.val),
    ("generationStatus", v_generation_status.val),
    ("originalImage", v_original_image.val),
    ("creativeEndpoint", v_creative_endpoint.val),
    ("votingRows", v_voting_rows.val),
    ("csvCell", v_csv_cell.val),
    ("jobLabels", v_job_labels.val),
    ("labelPng", v_label_png.val),
  ])
}
