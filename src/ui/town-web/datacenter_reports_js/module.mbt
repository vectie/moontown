///|
/// src/ui/landmark-studio/web/datacenter-reports.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_planning : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_observation : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_received_at : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_active_panel : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_request_serial : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_export_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_number : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_age_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_table : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_planning : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_draw_observations : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_accept : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_build_report : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_download : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_csv_cell : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_init_reports : Ref[@bridge.V] = Ref(@bridge.missing)
  v_table.val = @bridge.value((v_headers : @bridge.V, v_values : @bridge.V) => {
    let v_t : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("table")])
    let v_head : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("thead")])
    let v_r : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("tr")])
    for item_995 in @bridge.entries(v_headers) {
      let v_h : @bridge.V = item_995
      @bridge.call(v_r, "append", [
        @bridge.invoke(v_node.val, [@bridge.value("th"), v_h]),
      ])
      |> ignore
    }
    @bridge.call(v_head, "append", [v_r]) |> ignore
    @bridge.call(v_t, "append", [v_head]) |> ignore
    let v_body : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("tbody")])
    for item_1096 in @bridge.entries(v_values) {
      let v_row : @bridge.V = item_1096
      let v_tr : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("tr")])
      for item_1141 in @bridge.entries(v_row) {
        let v_v : @bridge.V = item_1141
        @bridge.call(v_tr, "append", [
          @bridge.invoke(v_node.val, [
            @bridge.value("td"),
            @bridge.invoke(@bridge.global("String"), [v_v]),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_body, "append", [v_tr]) |> ignore
    }
    @bridge.call(v_t, "append", [v_body]) |> ignore
    return v_t
  })
  v_draw_planning.val = @bridge.value((v_on_rack : @bridge.V) => {
    ({
      v_planning.val = @bridge.call(
        @bridge.global("globalThis"),
        "moonDataCenterReport",
        [
          @bridge.invoke(@bridge.global("Number"), [
            @bridge.get(
              @bridge.invoke(v__dollar.val, [@bridge.value("load")]),
              "value",
            ),
          ]),
        ],
      )
      v_planning.val
    })
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("load-label")]),
      "textContent",
      @bridge.add(
        @bridge.get(v_planning.val, "load_percent"),
        @bridge.value("%"),
      ),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("metrics")]),
      "replaceChildren",
      [],
    )
    |> ignore
    for
      item_1425 in @bridge.entries(
        @bridge.list([
          @bridge.list([
            @bridge.get(v_planning.val, "racks"),
            @bridge.value("柜"),
            @bridge.value("设计机位"),
          ]),
          @bridge.list([
            @bridge.get(v_planning.val, "servers"),
            @bridge.value("台"),
            @bridge.value("2U 服务器"),
          ]),
          @bridge.list([
            @bridge.invoke(v_number.val, [@bridge.get(v_planning.val, "it_kw")]),
            @bridge.value("kW"),
            @bridge.value("机架 IT 估算"),
          ]),
          @bridge.list([
            @bridge.invoke(v_number.val, [
              @bridge.get(v_planning.val, "headroom_kw"),
            ]),
            @bridge.value("kW"),
            @bridge.value("规划功率余量"),
          ]),
        ]),
      ) {
      let group_1435 : @bridge.V = item_1425
      let v_value : @bridge.V = @bridge.get(group_1435, "0")
      let v_unit : @bridge.V = @bridge.get(group_1435, "1")
      let v_label : @bridge.V = @bridge.get(group_1435, "2")
      let v_div : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.missing,
        @bridge.value("metric"),
      ])
      let v_strong : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("strong"),
        @bridge.invoke(@bridge.global("String"), [v_value]),
      ])
      @bridge.call(v_strong, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("small"),
          @bridge.add(@bridge.value(" "), v_unit),
        ]),
      ])
      |> ignore
      @bridge.call(v_div, "append", [
        v_strong,
        @bridge.invoke(v_node.val, [@bridge.value("span"), v_label]),
      ])
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("metrics")]),
        "append",
        [v_div],
      )
      |> ignore
    }
    @bridge.put(
      @bridge.get(
        @bridge.invoke(v__dollar.val, [@bridge.value("capacity-fill")]),
        "style",
      ),
      "width",
      @bridge.add(
        @bridge.value(
          @bridge.number(
            @bridge.value(
              @bridge.number(@bridge.get(v_planning.val, "it_kw")) /
              @bridge.number(@bridge.get(v_planning.val, "capacity_kw")),
            ),
          ) *
          @bridge.number(@bridge.value(100)),
        ),
        @bridge.value("%"),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("capacity-note")]),
      "textContent",
      @bridge.value(
        "机架 IT " +
        @bridge.text(
          @bridge.invoke(v_number.val, [@bridge.get(v_planning.val, "it_kw")]),
        ) +
        " / " +
        @bridge.text(@bridge.get(v_planning.val, "capacity_kw")) +
        " kW · 不含 Spine 与设施负荷",
      ),
    )
    |> ignore
    let v_t : @bridge.V = @bridge.invoke(v_table.val, [
      @bridge.list([
        @bridge.value("机位"),
        @bridge.value("U 占用"),
        @bridge.value("服务器"),
        @bridge.value("估算 kW"),
      ]),
      @bridge.call(@bridge.invoke(v_rows.val, []), "map", [
        @bridge.value((v_r : @bridge.V) => {
          @bridge.list([
            @bridge.get(v_r, "rack"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_r, "used")) +
              "/" +
              @bridge.text(@bridge.get(v_r, "total")) +
              "",
            ),
            @bridge.get(v_r, "servers"),
            @bridge.invoke(v_number.val, [
              @bridge.get(v_r, "kw"),
              @bridge.value(2),
            ]),
          ])
        }),
      ]),
    ])
    @bridge.call(
      @bridge.call(v_t, "querySelectorAll", [@bridge.value("tbody tr")]),
      "forEach",
      [
        @bridge.value((v_tr : @bridge.V, v_i : @bridge.V) => {
          let v_b : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("button"),
            @bridge.get(
              @bridge.get(@bridge.invoke(v_rows.val, []), @bridge.text(v_i)),
              "rack",
            ),
          ])
          @bridge.call(v_b, "addEventListener", [
            @bridge.value("click"),
            @bridge.value(() => {
              @bridge.invoke(v_on_rack, [
                @bridge.get(
                  @bridge.get(@bridge.invoke(v_rows.val, []), @bridge.text(v_i)),
                  "rack",
                ),
              ])
            }),
          ])
          |> ignore
          @bridge.call(
            @bridge.get(
              @bridge.get(v_tr, "children"),
              @bridge.text(@bridge.value(0)),
            ),
            "replaceChildren",
            [v_b],
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("rack-table")]),
      "replaceChildren",
      [v_t],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("assumptions")]),
      "replaceChildren",
      @bridge.spread([
        @bridge.call(@bridge.global("Array"), "from", [
          @bridge.call(@bridge.get(v_planning.val, "assumptions"), "map", [
            @bridge.value((v_s : @bridge.V) => {
              @bridge.invoke(v_node.val, [@bridge.value("li"), v_s])
            }),
          ]),
        ]),
      ]),
    )
    |> ignore
    @bridge.missing
  })
  v_draw_observations.val = @bridge.value(() => {
    let v_target : @bridge.V = @bridge.invoke(v__dollar.val, [
      @bridge.value("observations"),
    ])
    @bridge.call(v_target, "replaceChildren", []) |> ignore
    if @bridge.truth(@bridge.value(!@bridge.truth(v_observation.val))) {
      return @bridge.missing
    }
    let v_age : @bridge.V = @bridge.invoke(v_age_text.val, [
      @bridge.get(v_observation.val, "observed_at"),
    ])
    @bridge.call(v_target, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value(
          "" +
          @bridge.text(
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(v_source.val, @bridge.value("import")),
                ),
              ) {
              @bridge.value("手动导入 / 非实时订阅")
            } else {
              @bridge.value("同源服务快照 / 手动刷新")
            },
          ) +
          " · " +
          @bridge.text(@bridge.get(v_age, "text")) +
          "",
        ),
        if @bridge.truth(@bridge.get(v_age, "stale")) {
          @bridge.value("stale")
        } else {
          @bridge.value("")
        },
      ]),
    ])
    |> ignore
    @bridge.call(v_target, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value(
          "LunaNexa：" +
          @bridge.text(@bridge.get(v_observation.val, "cluster_state")) +
          " · MoonGate：" +
          @bridge.text(@bridge.get(v_observation.val, "gateway_state")) +
          "",
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_target, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.get(@bridge.get(v_observation.val, "machines"), "length"),
          ) +
          " 个返回节点 · " +
          @bridge.text(@bridge.get(v_observation.val, "model_count")) +
          " 个路由模型（非 GPU 数量）",
        ),
      ]),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.get(@bridge.get(v_observation.val, "machines"), "length"),
          ),
        ),
      ) {
      @bridge.call(v_target, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.value(
            "当前快照没有机器记录；不能据此推断实际集群为空。",
          ),
        ]),
      ])
      |> ignore
    }
    for item_2989 in @bridge.entries(@bridge.get(v_observation.val, "machines")) {
      let v_m : @bridge.V = item_2989
      let v_item : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("article"),
        @bridge.missing,
        @bridge.value("observed-machine"),
      ])
      @bridge.call(v_item, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("h4"),
          @bridge.get(v_m, "label"),
        ]),
      ])
      |> ignore
      let v_timestamp : @bridge.V = @bridge.invoke(v_age_text.val, [
        @bridge.invoke(@bridge.global("Number"), [
          @bridge.get(v_m, "observed_at_unix_ms"),
        ]),
      ])
      @bridge.call(v_item, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_m, "id")) +
            " · " +
            @bridge.text(@bridge.get(v_m, "state")) +
            " · " +
            @bridge.text(@bridge.get(v_m, "architecture")) +
            "",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_item, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_m, "accelerator_count")) +
            " 个加速器 · " +
            @bridge.text(@bridge.get(v_m, "running_workloads")) +
            " 个运行工作负载",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_item, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.value(
            "加速器显存：总计 " +
            @bridge.text(
              @bridge.invoke(v_number.val, [
                @bridge.value(
                  @bridge.number(@bridge.get(v_m, "memory_total_mib")) /
                  @bridge.number(@bridge.value(1024)),
                ),
              ]),
            ) +
            " GiB / 可用 " +
            @bridge.text(
              @bridge.invoke(v_number.val, [
                @bridge.value(
                  @bridge.number(@bridge.get(v_m, "memory_free_mib")) /
                  @bridge.number(@bridge.value(1024)),
                ),
              ]),
            ) +
            " GiB",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_item, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.get(v_timestamp, "text"),
          if @bridge.truth(@bridge.get(v_timestamp, "stale")) {
            @bridge.value("stale")
          } else {
            @bridge.value("")
          },
        ]),
      ])
      |> ignore
      @bridge.call(v_item, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("p"),
          @bridge.value(
            "位置未分配 · 不自动映射 A1/B1。节点别名由当前快照序号生成，不能用作持久资产标识。",
          ),
        ]),
      ])
      |> ignore
      @bridge.call(v_target, "append", [v_item]) |> ignore
    }
    @bridge.call(v_target, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("h3"),
        @bridge.value("外部服务 / 不属于本地机柜"),
      ]),
    ])
    |> ignore
    for
      item_3686 in @bridge.entries(
        @bridge.get(v_observation.val, "remote_routes"),
      ) {
      let v_r : @bridge.V = item_3686
      let v_item : @bridge.V = @bridge.invoke(v_node.val, [
        @bridge.value("div"),
        @bridge.missing,
        @bridge.value("route-row"),
      ])
      @bridge.call(v_item, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("strong"),
          @bridge.get(v_r, "label"),
        ]),
        @bridge.invoke(v_node.val, [
          @bridge.value("span"),
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_r, "state"),
                  @bridge.value("observed"),
                ),
              ),
            ) {
            @bridge.value("路由已观测")
          } else {
            @bridge.value("未观测")
          },
        ]),
      ])
      |> ignore
      @bridge.put(v_item, "title", @bridge.get(v_r, "evidence")) |> ignore
      @bridge.call(v_target, "append", [v_item]) |> ignore
    }
    @bridge.call(v_target, "append", [
      @bridge.invoke(v_node.val, [
        @bridge.value("p"),
        @bridge.value(
          "路由被观测 ≠ 正在执行任务。网络动效与这些记录没有实时因果绑定。",
        ),
      ]),
    ])
    |> ignore
    @bridge.missing
  })
  v_accept.val = @bridge.value((v_text : @bridge.V, v_origin : @bridge.V) => {
    let v_parsed : @bridge.V = @bridge.call(
      @bridge.global("globalThis"),
      "moonDataCenterObservation",
      [v_text],
    )
    if @bridge.truth(@bridge.value(!@bridge.truth(@bridge.get(v_parsed, "ok")))) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.get(v_parsed, "error"),
        ]),
      )
    }
    ({
      v_observation.val = v_parsed
      v_observation.val
    })
    |> ignore
    ({
      v_source.val = v_origin
      v_source.val
    })
    |> ignore
    ({
      v_received_at.val = @bridge.call(
        @bridge.construct(@bridge.global("Date"), []),
        "toISOString",
        [],
      )
      v_received_at.val
    })
    |> ignore
    @bridge.invoke(v_draw_observations.val, []) |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("source-status")]),
      "textContent",
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(v_parsed, "mode"),
              @bridge.value("unavailable"),
            ),
          ),
        ) {
        @bridge.value("快照已读取，但服务没有可用观测。")
      } else {
        @bridge.value("快照已验证；查看每条记录的时间。")
      },
    )
    |> ignore
    @bridge.missing
  })
  v_build_report.val = @bridge.value((v_context : @bridge.V) => {
    return @bridge.object([
      ("schema", @bridge.value("moontown.datacenter-review.v1")),
      (
        "generated_at",
        @bridge.call(
          @bridge.construct(@bridge.global("Date"), []),
          "toISOString",
          [],
        ),
      ),
      ("selection", @bridge.invoke(v_context, [])),
      ("planning", v_planning.val),
      (
        "observation",
        if @bridge.truth(v_observation.val) {
          @bridge.object([
            ("source", v_source.val),
            ("received_at", v_received_at.val),
            (
              "freshness",
              @bridge.get(
                @bridge.invoke(v_age_text.val, [
                  @bridge.get(v_observation.val, "observed_at"),
                ]),
                "text",
              ),
            ),
            ("data", v_observation.val),
          ])
        } else {
          @bridge.null_value
        },
      ),
      (
        "boundaries",
        @bridge.list([
          @bridge.value(
            "All geometry is a concept study, not as-built inventory.",
          ),
          @bridge.value(
            "Animated flows are illustrative, not captured packets, circuit simulation or CFD.",
          ),
          @bridge.value(
            "No physical binding from snapshot aliases to rack / U slots.",
          ),
          @bridge.value(
            "No sensor history, PUE, measured temperature or throughput available.",
          ),
        ]),
      ),
    ])
  })
  v_download.val = @bridge.value((
    v_content : @bridge.V,
    v_type : @bridge.V,
    v_name : @bridge.V,
  ) => {
    if @bridge.truth(v_export_url.val) {
      @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_export_url.val])
      |> ignore
    }
    ({
      v_export_url.val = @bridge.call(
        @bridge.global("URL"),
        "createObjectURL",
        [
          @bridge.construct(@bridge.global("Blob"), [
            @bridge.list([v_content]),
            @bridge.object([("type", v_type)]),
          ]),
        ],
      )
      v_export_url.val
    })
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("save-report")]),
      "href",
      v_export_url.val,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("save-report")]),
      "download",
      v_name,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("export-text")]),
      "value",
      v_content,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("export-title")]),
      "textContent",
      v_name,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("export-status")]),
      "textContent",
      @bridge.value(""),
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("export-dialog")]),
      "showModal",
      [],
    )
    |> ignore
    @bridge.missing
  })
  v_init_reports.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_5473 : @bridge.V = arg_0
    let v_on_rack : @bridge.V = @bridge.get(group_5473, "onRack")
    let v_context : @bridge.V = @bridge.get(group_5473, "context")
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-export")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("export-dialog")]),
            "close",
            [],
          )
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("export-dialog")]),
      "addEventListener",
      [
        @bridge.value("close"),
        @bridge.value(() => {
          if @bridge.truth(v_export_url.val) {
            @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
              v_export_url.val,
            ])
            |> ignore
          }
          ({
            v_export_url.val = @bridge.null_value
            v_export_url.val
          })
          |> ignore
          @bridge.call(
            @bridge.invoke(v__dollar.val, [@bridge.value("save-report")]),
            "removeAttribute",
            [@bridge.value("href")],
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("copy-report")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.promise(() => {
            match
              @bridge.attempt_async(() => {
                @bridge.resolve(
                  @bridge.checked_call(
                    @bridge.get(@bridge.global("navigator"), "clipboard"),
                    "writeText",
                    [
                      @bridge.get(
                        @bridge.checked_invoke(v__dollar.val, [
                          @bridge.value("export-text"),
                        ]),
                        "value",
                      ),
                    ],
                  ),
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("export-status"),
                  ]),
                  "textContent",
                  @bridge.value("已复制报告"),
                )
                |> ignore
                None
              }) {
              Ok(Some(result)) => return result
              Ok(None) => ()
              Err(_) => {
                @bridge.checked_call(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("export-text"),
                  ]),
                  "focus",
                  [],
                )
                |> ignore
                @bridge.checked_call(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("export-text"),
                  ]),
                  "select",
                  [],
                )
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("export-status"),
                  ]),
                  "textContent",
                  @bridge.value("请按 ⌘C / Ctrl+C 复制已选内容"),
                )
                |> ignore
              }
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.invoke(v_draw_planning.val, [v_on_rack]) |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("load")]),
      "addEventListener",
      [
        @bridge.value("input"),
        @bridge.value(() => @bridge.invoke(v_draw_planning.val, [v_on_rack])),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-panel]"),
      ]),
      "forEach",
      [
        @bridge.value((v_b : @bridge.V) => {
          @bridge.call(v_b, "addEventListener", [
            @bridge.value("click"),
            @bridge.value(() => {
              ({
                v_active_panel.val = @bridge.get(
                  @bridge.get(v_b, "dataset"),
                  "panel",
                )
                v_active_panel.val
              })
              |> ignore
              @bridge.call(
                @bridge.call(@bridge.global("document"), "querySelectorAll", [
                  @bridge.value("[data-panel]"),
                ]),
                "forEach",
                [
                  @bridge.value((v_n : @bridge.V) => {
                    @bridge.call(v_n, "setAttribute", [
                      @bridge.value("aria-pressed"),
                      @bridge.invoke(@bridge.global("String"), [
                        @bridge.value(@bridge.equal(v_n, v_b)),
                      ]),
                    ])
                  }),
                ],
              )
              |> ignore
              @bridge.put(
                @bridge.invoke(v__dollar.val, [@bridge.value("planning-panel")]),
                "hidden",
                @bridge.value(
                  !@bridge.equal(v_active_panel.val, @bridge.value("planning")),
                ),
              )
              |> ignore
              @bridge.put(
                @bridge.invoke(v__dollar.val, [@bridge.value("observed-panel")]),
                "hidden",
                @bridge.value(
                  !@bridge.equal(v_active_panel.val, @bridge.value("observed")),
                ),
              )
              |> ignore
              @bridge.invoke(v_draw_observations.val, []) |> ignore
              @bridge.missing
            }),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("refresh")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.promise(() => {
            let v_serial : @bridge.V = {
              v_request_serial.val = @bridge.add(
                v_request_serial.val,
                @bridge.value(1),
              )
              v_request_serial.val
            }
            let v_controller : @bridge.V = @bridge.checked_construct(
              @bridge.global("AbortController"),
              [],
            )
            let v_timeout : @bridge.V = @bridge.checked_invoke(
              @bridge.global("setTimeout"),
              [
                @bridge.value(() => @bridge.call(v_controller, "abort", [])),
                @bridge.value(8000),
              ],
            )
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [@bridge.value("refresh")]),
              "disabled",
              @bridge.value(true),
            )
            |> ignore
            @bridge.put(
              @bridge.checked_invoke(v__dollar.val, [
                @bridge.value("source-status"),
              ]),
              "textContent",
              @bridge.value("读取同源只读投影…"),
            )
            |> ignore
            {
              defer {
                @bridge.checked_invoke(@bridge.global("clearTimeout"), [
                  v_timeout,
                ])
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("refresh"),
                  ]),
                  "disabled",
                  @bridge.value(false),
                )
                |> ignore
              }
              match
                @bridge.attempt_async(() => {
                  let v_response : @bridge.V = @bridge.resolve(
                    @bridge.checked_invoke(@bridge.global("fetch"), [
                      @bridge.value("/secret-compute-room.json"),
                      @bridge.object([
                        ("credentials", @bridge.value("same-origin")),
                        ("cache", @bridge.value("no-store")),
                        ("signal", @bridge.get(v_controller, "signal")),
                        ("redirect", @bridge.value("error")),
                      ]),
                    ]),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_response, "ok")),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value(
                            "HTTP " +
                            @bridge.text(@bridge.get(v_response, "status")) +
                            "；静态预览可能没有服务",
                          ),
                        ]),
                      ),
                    )
                  }
                  let v_reader : @bridge.V = @bridge.checked_call(
                    @bridge.get(v_response, "body"),
                    "getReader",
                    [],
                  )
                  let mut v_bytes : @bridge.V = @bridge.value(0)
                  let mut v_text : @bridge.V = @bridge.value("")
                  let v_decoder : @bridge.V = @bridge.checked_construct(
                    @bridge.global("TextDecoder"),
                    [],
                  )
                  while true {
                    let group_7124 : @bridge.V = @bridge.resolve(
                      @bridge.checked_call(v_reader, "read", []),
                    )
                    let v_done : @bridge.V = @bridge.get(group_7124, "done")
                    let v_value : @bridge.V = @bridge.get(group_7124, "value")
                    if @bridge.truth(v_done) {
                      break
                    }
                    ({
                      v_bytes = @bridge.add(
                        v_bytes,
                        @bridge.get(v_value, "byteLength"),
                      )
                      v_bytes
                    })
                    |> ignore
                    if @bridge.truth(
                        @bridge.value(
                          @bridge.compare(v_bytes, @bridge.value(262144), ">"),
                        ),
                      ) {
                      @bridge.resolve(
                        @bridge.checked_call(v_reader, "cancel", []),
                      )
                      |> ignore
                      return Some(
                        @bridge.invalid(
                          @bridge.checked_construct(@bridge.global("Error"), [
                            @bridge.value("快照超过 256 KiB"),
                          ]),
                        ),
                      )
                    }
                    ({
                      v_text = @bridge.add(
                        v_text,
                        @bridge.checked_call(v_decoder, "decode", [
                          v_value,
                          @bridge.object([("stream", @bridge.value(true))]),
                        ]),
                      )
                      v_text
                    })
                    |> ignore
                  }
                  ({
                    v_text = @bridge.add(
                      v_text,
                      @bridge.checked_call(v_decoder, "decode", []),
                    )
                    v_text
                  })
                  |> ignore
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_serial, v_request_serial.val),
                      ),
                    ) {
                    @bridge.checked_invoke(v_accept.val, [
                      v_text,
                      @bridge.value("same-origin"),
                    ])
                    |> ignore
                  }
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_e : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_serial, v_request_serial.val),
                      ),
                    ) {
                    @bridge.put(
                      @bridge.checked_invoke(v__dollar.val, [
                        @bridge.value("source-status"),
                      ]),
                      "textContent",
                      @bridge.value(
                        "没有新观测：" +
                        @bridge.text(@bridge.get(v_e, "message")) +
                        "。" +
                        @bridge.text(
                          if @bridge.truth(v_observation.val) {
                            @bridge.value("保留上次快照及其时间。")
                          } else {
                            @bridge.value(
                              "可导入脱敏快照，或与 MoonTown 服务同源部署。",
                            )
                          },
                        ) +
                        "",
                      ),
                    )
                    |> ignore
                  }
                }
              }
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("snapshot")]),
      "addEventListener",
      [
        @bridge.value("change"),
        @bridge.value((v_e : @bridge.V) => {
          @bridge.promise(() => {
            let v_f : @bridge.V = @bridge.get(
              @bridge.get(@bridge.get(v_e, "target"), "files"),
              @bridge.text(@bridge.value(0)),
            )
            if @bridge.truth(@bridge.value(!@bridge.truth(v_f))) {
              return @bridge.missing
            }
            let v_serial : @bridge.V = {
              v_request_serial.val = @bridge.add(
                v_request_serial.val,
                @bridge.value(1),
              )
              v_request_serial.val
            }
            {
              defer @bridge.put(
                  @bridge.get(v_e, "target"),
                  "value",
                  @bridge.value(""),
                )
                |> ignore
              match
                @bridge.attempt_async(() => {
                  let v_text : Ref[@bridge.V] = Ref(@bridge.missing)
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.compare(
                          @bridge.get(v_f, "size"),
                          @bridge.value(262144),
                          ">",
                        ),
                      ),
                    ) {
                    return Some(
                      @bridge.invalid(
                        @bridge.checked_construct(@bridge.global("Error"), [
                          @bridge.value("快照超过 256 KiB"),
                        ]),
                      ),
                    )
                  }
                  v_text.val = @bridge.resolve(
                    @bridge.checked_call(v_f, "text", []),
                  )
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_serial, v_request_serial.val),
                      ),
                    ) {
                    @bridge.checked_invoke(v_accept.val, [
                      v_text.val,
                      @bridge.value("import"),
                    ])
                    |> ignore
                  }
                  None
                }) {
                Ok(Some(result)) => return result
                Ok(None) => ()
                Err(failure) => {
                  let v_error : @bridge.V = failure
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(v_serial, v_request_serial.val),
                      ),
                    ) {
                    @bridge.put(
                      @bridge.checked_invoke(v__dollar.val, [
                        @bridge.value("source-status"),
                      ]),
                      "textContent",
                      @bridge.value(
                        "导入未接受：" +
                        @bridge.text(@bridge.get(v_error, "message")) +
                        "。" +
                        @bridge.text(
                          if @bridge.truth(v_observation.val) {
                            @bridge.value("上次快照保持不变。")
                          } else {
                            @bridge.value("")
                          },
                        ) +
                        "",
                      ),
                    )
                    |> ignore
                  }
                }
              }
            }
            @bridge.missing
          })
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("export-json")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          @bridge.invoke(v_download.val, [
            @bridge.call(@bridge.global("JSON"), "stringify", [
              @bridge.invoke(v_build_report.val, [v_context]),
              @bridge.null_value,
              @bridge.value(2),
            ]),
            @bridge.value("application/json"),
            @bridge.value("moontown-datacenter-report.json"),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("status")]),
            "textContent",
            @bridge.value(
              "JSON 报告已生成，可检查、下载或复制。",
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("export-csv")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          let v_report : @bridge.V = @bridge.invoke(v_build_report.val, [
            v_context,
          ])
          let v_csv : @bridge.V = @bridge.list([
            @bridge.list([
              @bridge.value("scope"),
              @bridge.value("entity"),
              @bridge.value("metric"),
              @bridge.value("value"),
              @bridge.value("unit"),
              @bridge.value("provenance"),
              @bridge.value("observed_at"),
            ]),
          ])
          @bridge.call(v_csv, "push", [
            @bridge.list([
              @bridge.value("metadata"),
              @bridge.value("report"),
              @bridge.value("generated_at"),
              @bridge.get(v_report, "generated_at"),
              @bridge.value("ISO 8601"),
              @bridge.value("report generation, not a measurement"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.call(v_csv, "push", [
            @bridge.list([
              @bridge.value("metadata"),
              @bridge.value("report"),
              @bridge.value("design_selection"),
              @bridge.call(@bridge.global("JSON"), "stringify", [
                @bridge.get(v_report, "selection"),
              ]),
              @bridge.value(""),
              @bridge.value("concept model selection"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          for item_8667 in @bridge.entries(@bridge.invoke(v_rows.val, [])) {
            let v_r : @bridge.V = item_8667
            @bridge.call(v_csv, "push", [
              @bridge.list([
                @bridge.value("planning"),
                @bridge.get(v_r, "rack"),
                @bridge.value("occupied_u"),
                @bridge.get(v_r, "used"),
                @bridge.value("U"),
                @bridge.value("design scenario"),
                @bridge.value(""),
              ]),
            ])
            |> ignore
            @bridge.call(v_csv, "push", [
              @bridge.list([
                @bridge.value("planning"),
                @bridge.get(v_r, "rack"),
                @bridge.value("estimated_it_kw"),
                @bridge.invoke(v_number.val, [
                  @bridge.get(v_r, "kw"),
                  @bridge.value(3),
                ]),
                @bridge.value("kW"),
                @bridge.value(
                  "180+420×" +
                  @bridge.text(@bridge.get(v_planning.val, "load_percent")) +
                  "% W/server; +120 W/rack",
                ),
                @bridge.value(""),
              ]),
            ])
            |> ignore
          }
          @bridge.call(v_csv, "push", [
            @bridge.list([
              @bridge.value("planning"),
              @bridge.value("facility"),
              @bridge.value("load_scenario"),
              @bridge.get(v_planning.val, "load_percent"),
              @bridge.value("%"),
              @bridge.value("assumed, not measured"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          @bridge.call(v_csv, "push", [
            @bridge.list([
              @bridge.value("coverage"),
              @bridge.value("facility"),
              @bridge.value("pue"),
              @bridge.value(""),
              @bridge.value(""),
              @bridge.value("unavailable: missing matched energy measurements"),
              @bridge.value(""),
            ]),
          ])
          |> ignore
          if @bridge.truth(v_observation.val) {
            @bridge.call(v_csv, "push", [
              @bridge.list([
                @bridge.value("observation"),
                @bridge.value("snapshot"),
                @bridge.value("source"),
                v_source.val,
                @bridge.value(""),
                @bridge.get(@bridge.get(v_report, "observation"), "freshness"),
                @bridge.get(v_observation.val, "observed_at"),
              ]),
            ])
            |> ignore
            for
              item_9271 in @bridge.entries(
                @bridge.get(v_observation.val, "machines"),
              ) {
              let v_m : @bridge.V = item_9271
              for
                item_9307 in @bridge.entries(
                  @bridge.list([
                    @bridge.value("accelerator_count"),
                    @bridge.value("memory_total_mib"),
                    @bridge.value("memory_free_mib"),
                    @bridge.value("running_workloads"),
                  ]),
                ) {
                let v_key : @bridge.V = item_9307
                @bridge.call(v_csv, "push", [
                  @bridge.list([
                    @bridge.value("observation"),
                    @bridge.get(v_m, "id"),
                    v_key,
                    @bridge.get(v_m, @bridge.text(v_key)),
                    if @bridge.truth(
                        @bridge.call(v_key, "includes", [@bridge.value("mib")]),
                      ) {
                      @bridge.value("MiB")
                    } else {
                      @bridge.value("count")
                    },
                    v_source.val,
                    @bridge.get(v_m, "observed_at_unix_ms"),
                  ]),
                ])
                |> ignore
              }
            }
            for
              item_9515 in @bridge.entries(
                @bridge.get(v_observation.val, "remote_routes"),
              ) {
              let v_r : @bridge.V = item_9515
              @bridge.call(v_csv, "push", [
                @bridge.list([
                  @bridge.value("observation"),
                  @bridge.get(v_r, "id"),
                  @bridge.value("route_state"),
                  @bridge.get(v_r, "state"),
                  @bridge.value(""),
                  v_source.val,
                  @bridge.get(v_observation.val, "observed_at"),
                ]),
              ])
              |> ignore
            }
          }
          @bridge.invoke(v_download.val, [
            @bridge.add(
              @bridge.value("﻿"),
              @bridge.call(
                @bridge.call(v_csv, "map", [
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
            @bridge.value("text/csv;charset=utf-8"),
            @bridge.value("moontown-datacenter-report.csv"),
          ])
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("status")]),
            "textContent",
            @bridge.value(
              "CSV 已生成，包含单位、来源与观测时间。",
            ),
          )
          |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.invoke(v__dollar.val, [@bridge.value("print")]),
      "addEventListener",
      [
        @bridge.value("click"),
        @bridge.value(() => {
          let v_report : @bridge.V = @bridge.invoke(v_build_report.val, [
            v_context,
          ])
          let v_root : @bridge.V = @bridge.invoke(v__dollar.val, [
            @bridge.value("print-report"),
          ])
          @bridge.call(v_root, "replaceChildren", [
            @bridge.invoke(v_node.val, [
              @bridge.value("h1"),
              @bridge.value("MoonTown / 数据中心研究报告"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(
                "生成时间：" +
                @bridge.text(@bridge.get(v_report, "generated_at")) +
                "",
              ),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(
                "检查位置：" +
                @bridge.text(
                  @bridge.call(@bridge.global("JSON"), "stringify", [
                    @bridge.get(v_report, "selection"),
                  ]),
                ) +
                "",
              ),
            ]),
          ])
          |> ignore
          @bridge.call(v_root, "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("h2"),
              @bridge.value("设计容量 · 非运行遥测"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("p"),
              @bridge.value(
                "规划负载 " +
                @bridge.text(@bridge.get(v_planning.val, "load_percent")) +
                "% · 机架 IT " +
                @bridge.text(
                  @bridge.invoke(v_number.val, [
                    @bridge.get(v_planning.val, "it_kw"),
                  ]),
                ) +
                " kW · 功率余量 " +
                @bridge.text(
                  @bridge.invoke(v_number.val, [
                    @bridge.get(v_planning.val, "headroom_kw"),
                  ]),
                ) +
                " kW",
              ),
            ]),
          ])
          |> ignore
          @bridge.call(v_root, "append", [
            @bridge.invoke(v_table.val, [
              @bridge.list([
                @bridge.value("设计机柜"),
                @bridge.value("使用 U / 总 U"),
                @bridge.value("服务器"),
                @bridge.value("估算 kW"),
              ]),
              @bridge.call(@bridge.invoke(v_rows.val, []), "map", [
                @bridge.value((v_r : @bridge.V) => {
                  @bridge.list([
                    @bridge.get(v_r, "rack"),
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_r, "used")) +
                      "/" +
                      @bridge.text(@bridge.get(v_r, "total")) +
                      "",
                    ),
                    @bridge.get(v_r, "servers"),
                    @bridge.invoke(v_number.val, [
                      @bridge.get(v_r, "kw"),
                      @bridge.value(2),
                    ]),
                  ])
                }),
              ]),
            ]),
          ])
          |> ignore
          @bridge.call(
            v_root,
            "append",
            @bridge.spread([
              @bridge.list([
                @bridge.invoke(v_node.val, [
                  @bridge.value("h2"),
                  @bridge.value("假设与缺失测量"),
                ]),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(
                  @bridge.get(v_planning.val, "assumptions"),
                  "map",
                  [
                    @bridge.value((v_s : @bridge.V) => {
                      @bridge.invoke(v_node.val, [@bridge.value("p"), v_s])
                    }),
                  ],
                ),
              ]),
            ]),
          )
          |> ignore
          @bridge.call(
            v_root,
            "append",
            @bridge.spread([
              @bridge.list([
                @bridge.invoke(v_node.val, [
                  @bridge.value("h2"),
                  @bridge.value("观测 / 来源与时间"),
                ]),
              ]),
              @bridge.list([
                @bridge.invoke(v_node.val, [
                  @bridge.value("pre"),
                  if @bridge.truth(@bridge.get(v_report, "observation")) {
                    @bridge.call(@bridge.global("JSON"), "stringify", [
                      @bridge.get(v_report, "observation"),
                      @bridge.null_value,
                      @bridge.value(2),
                    ])
                  } else {
                    @bridge.value("未连接；没有已验证快照。")
                  },
                ]),
              ]),
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(@bridge.get(v_report, "boundaries"), "map", [
                  @bridge.value((v_s : @bridge.V) => {
                    @bridge.invoke(v_node.val, [@bridge.value("p"), v_s])
                  }),
                ]),
              ]),
            ]),
          )
          |> ignore
          @bridge.call(@bridge.global("window"), "print", []) |> ignore
          @bridge.missing
        }),
      ],
    )
    |> ignore
    @bridge.invoke(@bridge.global("setInterval"), [
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.global("document"), "hidden"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(v_active_panel.val, @bridge.value("observed")),
                )
              },
            ),
          ) {
          @bridge.invoke(v_draw_observations.val, []) |> ignore
        }
        @bridge.missing
      }),
      @bridge.value(60000),
    ])
    |> ignore
    @bridge.missing
  })
  v__dollar.val = @bridge.value((v_id : @bridge.V) => {
    @bridge.call(@bridge.global("document"), "getElementById", [v_id])
  })
  v_planning.val = @bridge.missing
  v_observation.val = @bridge.null_value
  v_source.val = @bridge.null_value
  v_received_at.val = @bridge.null_value
  v_active_panel.val = @bridge.value("planning")
  v_request_serial.val = @bridge.value(0)
  v_export_url.val = @bridge.null_value
  v_node.val = @bridge.value((
    v_tag : @bridge.V,
    v_text : @bridge.V,
    v_class_name : @bridge.V,
  ) => {
    let v_n : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(@bridge.value(!@bridge.equal(v_text, @bridge.missing))) {
      @bridge.put(v_n, "textContent", v_text) |> ignore
    }
    if @bridge.truth(v_class_name) {
      @bridge.put(v_n, "className", v_class_name) |> ignore
    }
    return v_n
  })
  v_number.val = @bridge.value((v_n : @bridge.V, arg_1 : @bridge.V) => {
    let v_d : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(1))
    @bridge.call(@bridge.invoke(@bridge.global("Number"), [v_n]), "toFixed", [
      v_d,
    ])
  })
  v_rows.val = @bridge.value(() => {
    @bridge.call(@bridge.global("Array"), "from", [
      @bridge.object([("length", @bridge.value(12))]),
      @bridge.value((_v__ : @bridge.V, v_i : @bridge.V) => {
        @bridge.object([
          (
            "rack",
            @bridge.add(
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_i, @bridge.value(6), "<")),
                ) {
                @bridge.value("A")
              } else {
                @bridge.value("B")
              },
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_i) % @bridge.number(@bridge.value(6)),
                ),
                @bridge.value(1),
              ),
            ),
          ),
          ("used", @bridge.value(26)),
          ("total", @bridge.value(42)),
          ("servers", @bridge.value(12)),
          ("kw", @bridge.get(v_planning.val, "rack_kw")),
        ])
      }),
    ])
  })
  v_age_text.val = @bridge.value((v_stamp : @bridge.V) => {
    let v_t : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.value(@bridge.kind(v_stamp)),
            @bridge.value("number"),
          ),
        ),
      ) {
      v_stamp
    } else {
      @bridge.call(@bridge.global("Date"), "parse", [v_stamp])
    }
    let v_age : @bridge.V = @bridge.value(
      @bridge.number(@bridge.call(@bridge.global("Date"), "now", [])) -
      @bridge.number(v_t),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.global("Number"), "isFinite", [v_t]),
            ),
          ),
          () => @bridge.value(@bridge.compare(v_t, @bridge.value(0), "<=")),
        ),
      ) {
      return @bridge.object([
        ("text", @bridge.value("时间未提供 / 无法判定新鲜度")),
        ("stale", @bridge.value(true)),
      ])
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_age,
            @bridge.value(-@bridge.number(@bridge.value(60000))),
            "<",
          ),
        ),
      ) {
      return @bridge.object([
        ("text", @bridge.value("时间在未来 / 时钟需核对")),
        ("stale", @bridge.value(true)),
      ])
    }
    return @bridge.object([
      (
        "text",
        @bridge.value(
          "" +
          @bridge.text(
            @bridge.call(
              @bridge.construct(@bridge.global("Date"), [v_t]),
              "toLocaleString",
              [],
            ),
          ) +
          " · " +
          @bridge.text(
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(v_age, @bridge.value(300000), ">"),
                ),
              ) {
              @bridge.value("已过期（>5 分钟）")
            } else {
              @bridge.value("5 分钟内记录")
            },
          ) +
          "",
        ),
      ),
      (
        "stale",
        @bridge.value(@bridge.compare(v_age, @bridge.value(300000), ">")),
      ),
    ])
  })
  v_csv_cell.val = @bridge.value((v_value : @bridge.V) => {
    let mut v_s : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.loose_equal(v_value, @bridge.null_value)),
      ) {
      @bridge.value("")
    } else {
      @bridge.invoke(@bridge.global("String"), [v_value])
    }
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^[\\s]*[=+@-]"),
            @bridge.value(""),
          ]),
          "test",
          [v_s],
        ),
      ) {
      ({
        v_s = @bridge.add(@bridge.value("'"), v_s)
        v_s
      })
      |> ignore
    }
    return @bridge.add(
      @bridge.add(
        @bridge.value("\""),
        @bridge.call(v_s, "replaceAll", [
          @bridge.value("\""),
          @bridge.value("\"\""),
        ]),
      ),
      @bridge.value("\""),
    )
  })
  @bridge.object([("initReports", v_init_reports.val)])
}
