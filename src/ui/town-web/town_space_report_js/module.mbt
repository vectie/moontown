///|
/// src/ui/landmark-studio/web/town-space-report.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_show_space_report : Ref[@bridge.V] = Ref(@bridge.missing)
  // masquerades as a live measurement or a binding between a machine and a rack.
  v_show_space_report.val = @bridge.value((
    v_host : @bridge.V,
    v_report : @bridge.V,
  ) => {
    let v_context : Ref[@bridge.V] = Ref(@bridge.missing)
    @bridge.method_if(
      @bridge.call(v_host, "querySelector", [@bridge.value("dialog")]),
      "remove",
      [],
    )
    |> ignore
    let v_opener : @bridge.V = @bridge.get(
      @bridge.global("document"),
      "activeElement",
    )
    let v_dialog : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("dialog")],
    )
    @bridge.put(v_dialog, "className", @bridge.value("space-report")) |> ignore
    let v_make : @bridge.V = @bridge.value((
      v_tag : @bridge.V,
      v_text : @bridge.V,
    ) => {
      let v_element : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [v_tag],
      )
      if @bridge.truth(@bridge.value(!@bridge.equal(v_text, @bridge.missing))) {
        @bridge.put(v_element, "textContent", v_text) |> ignore
      }
      return v_element
    })
    let v_header : @bridge.V = @bridge.invoke(v_make, [@bridge.value("header")])
    let v_title : @bridge.V = @bridge.invoke(v_make, [
      @bridge.value("h2"),
      @bridge.value("空间报告"),
    ])
    let v_close : @bridge.V = @bridge.invoke(v_make, [
      @bridge.value("button"),
      @bridge.value("关闭"),
    ])
    @bridge.put(
      v_close,
      "onclick",
      @bridge.value(() => @bridge.call(v_dialog, "close", [])),
    )
    |> ignore
    @bridge.call(v_header, "append", [v_title, v_close]) |> ignore
    @bridge.call(v_dialog, "append", [v_header]) |> ignore
    v_context.val = @bridge.get(v_report, "context")
    @bridge.call(v_dialog, "append", [
      @bridge.invoke(v_make, [
        @bridge.value("p"),
        @bridge.value(
          "当前对象：" +
          @bridge.text(
            @bridge.alternative(
              @bridge.get(@bridge.get(v_context.val, "selection"), "title"),
              () => @bridge.value("未选择"),
            ),
          ) +
          "",
        ),
      ]),
    ])
    |> ignore
    let v_detail : @bridge.V = @bridge.invoke(v_make, [@bridge.value("details")])
    let v_detail_title : @bridge.V = @bridge.invoke(v_make, [
      @bridge.value("summary"),
      @bridge.value("高级 · 报告记录与导出"),
    ])
    @bridge.call(v_detail, "append", [
      v_detail_title,
      @bridge.invoke(v_make, [
        @bridge.value("p"),
        @bridge.value(
          "" +
          @bridge.text(@bridge.get(v_context.val, "key")) +
          " / " +
          @bridge.text(@bridge.get(v_context.val, "view")) +
          "" +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_context.val, "design_rack")) {
              @bridge.add(
                @bridge.value(" / "),
                @bridge.get(v_context.val, "design_rack"),
              )
            } else {
              @bridge.value("")
            },
          ) +
          "" +
          @bridge.text(
            if @bridge.truth(@bridge.get(v_context.val, "design_slot")) {
              @bridge.add(
                @bridge.value(" / "),
                @bridge.get(v_context.val, "design_slot"),
              )
            } else {
              @bridge.value("")
            },
          ) +
          "",
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_detail, "append", [
      @bridge.invoke(v_make, [
        @bridge.value("p"),
        @bridge.value(
          "工作：" +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_context.val, "work"), () => {
              @bridge.value("未选择")
            }),
          ) +
          " · 请求：" +
          @bridge.text(
            @bridge.alternative(@bridge.get(v_context.val, "request"), () => {
              @bridge.value("无")
            }),
          ) +
          "",
        ),
      ]),
    ])
    |> ignore
    @bridge.call(v_dialog, "append", [
      @bridge.invoke(v_make, [
        @bridge.value("h3"),
        if @bridge.truth(@bridge.get(@bridge.get(v_report, "nodes"), "length")) {
          @bridge.value("接入快照")
        } else {
          @bridge.value("工作空间")
        },
      ]),
    ])
    |> ignore
    if @bridge.truth(@bridge.get(@bridge.get(v_report, "nodes"), "length")) {
      @bridge.call(v_dialog, "append", [
        @bridge.invoke(v_make, [
          @bridge.value("p"),
          @bridge.value(
            "快照时间：" +
            @bridge.text(
              @bridge.alternative(@bridge.get(v_report, "observed_at"), () => {
                @bridge.value("暂无")
              }),
            ) +
            " · 物理位置未绑定",
          ),
        ]),
      ])
      |> ignore
      let v_selected : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(@bridge.get(v_context.val, "selection"), "scope"),
              @bridge.value("runtime"),
            ),
          ),
        ) {
        @bridge.call(@bridge.get(v_report, "nodes"), "find", [
          @bridge.value((v_item : @bridge.V) => {
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_item, "id"),
                @bridge.get(@bridge.get(v_context.val, "selection"), "id"),
              ),
            )
          }),
        ])
      } else {
        @bridge.null_value
      }
      if @bridge.truth(v_selected) {
        @bridge.call(v_dialog, "append", [
          @bridge.invoke(v_make, [
            @bridge.value("p"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_selected, "name")) +
              " · " +
              @bridge.text(@bridge.get(v_selected, "state")) +
              "",
            ),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(v_selected, "kind"),
                @bridge.value("machine"),
              ),
            ),
          ) {
          @bridge.call(v_dialog, "append", [
            @bridge.invoke(v_make, [
              @bridge.value("p"),
              @bridge.value(
                "显存：" +
                @bridge.text(
                  @bridge.alternative(@bridge.get(v_selected, "memory"), () => {
                    @bridge.value("未上报")
                  }),
                ) +
                " · 工作负载：" +
                @bridge.text(
                  @bridge.or_else(@bridge.get(v_selected, "workloads"), () => {
                    @bridge.value("未上报")
                  }),
                ) +
                "",
              ),
            ]),
          ])
          |> ignore
        }
      } else {
        @bridge.call(v_dialog, "append", [
          @bridge.invoke(v_make, [
            @bridge.value("p"),
            @bridge.value(
              "选择连接对象查看其状态；设计机柜尚未绑定实际机器。",
            ),
          ]),
        ])
        |> ignore
      }
      let v_roster : @bridge.V = @bridge.invoke(v_make, [
        @bridge.value("details"),
      ])
      let v_roster_title : @bridge.V = @bridge.invoke(v_make, [
        @bridge.value("summary"),
        @bridge.value(
          "全部连接对象 · " +
          @bridge.text(@bridge.get(@bridge.get(v_report, "nodes"), "length")) +
          "",
        ),
      ])
      let v_table : @bridge.V = @bridge.invoke(v_make, [@bridge.value("table")])
      let v_head : @bridge.V = @bridge.invoke(v_make, [@bridge.value("tr")])
      @bridge.call(
        @bridge.list([
          @bridge.value("对象"),
          @bridge.value("状态"),
          @bridge.value("显存"),
          @bridge.value("工作负载"),
        ]),
        "forEach",
        [
          @bridge.value((v_label : @bridge.V) => {
            @bridge.call(v_head, "append", [
              @bridge.invoke(v_make, [@bridge.value("th"), v_label]),
            ])
          }),
        ],
      )
      |> ignore
      @bridge.call(v_table, "append", [v_head]) |> ignore
      for item_2016 in @bridge.entries(@bridge.get(v_report, "nodes")) {
        let v_item : @bridge.V = item_2016
        let v_row : @bridge.V = @bridge.invoke(v_make, [@bridge.value("tr")])
        @bridge.call(
          @bridge.list([
            @bridge.get(v_item, "name"),
            @bridge.get(v_item, "state"),
            @bridge.alternative(@bridge.get(v_item, "memory"), () => {
              @bridge.value("未上报")
            }),
            @bridge.or_else(@bridge.get(v_item, "workloads"), () => {
              @bridge.value("未上报")
            }),
          ]),
          "forEach",
          [
            @bridge.value((v_value : @bridge.V) => {
              @bridge.call(v_row, "append", [
                @bridge.invoke(v_make, [
                  @bridge.value("td"),
                  @bridge.invoke(@bridge.global("String"), [v_value]),
                ]),
              ])
            }),
          ],
        )
        |> ignore
        @bridge.call(v_table, "append", [v_row]) |> ignore
      }
      @bridge.call(v_roster, "append", [v_roster_title, v_table]) |> ignore
      @bridge.call(v_dialog, "append", [
        @bridge.invoke(v_make, [
          @bridge.value("p"),
          @bridge.value(
            "功耗、温度、吞吐率：暂无实测数据。远程服务不对应本地机柜。",
          ),
        ]),
        v_roster,
      ])
      |> ignore
    } else if @bridge.truth(
        @bridge.get(@bridge.get(v_report, "slots"), "length"),
      ) {
      let v_list : @bridge.V = @bridge.invoke(v_make, [@bridge.value("ul")])
      for item_2407 in @bridge.entries(@bridge.get(v_report, "slots")) {
        let v_slot : @bridge.V = item_2407
        @bridge.call(v_list, "append", [
          @bridge.invoke(v_make, [
            @bridge.value("li"),
            @bridge.value(
              "" +
              @bridge.text(@bridge.get(v_slot, "name")) +
              " · 容量 " +
              @bridge.text(@bridge.get(v_slot, "capacity")) +
              " · " +
              @bridge.text(@bridge.get(@bridge.get(v_slot, "actors"), "length")) +
              " 位居民（位置投影，不代表执行）",
            ),
          ]),
        ])
        |> ignore
      }
      @bridge.call(v_dialog, "append", [v_list]) |> ignore
    } else {
      @bridge.call(v_dialog, "append", [
        @bridge.invoke(v_make, [
          @bridge.value("p"),
          @bridge.value(
            "图纸设计方案，尚未绑定实际人员或工作。",
          ),
        ]),
      ])
      |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(v_context.val, "key"),
            @bridge.value("compute"),
          ),
        ),
      ) {
      let v_planning : @bridge.V = @bridge.invoke(v_make, [
        @bridge.value("details"),
      ])
      let v_summary : @bridge.V = @bridge.invoke(v_make, [
        @bridge.value("summary"),
        @bridge.value("高级 · 规划估算"),
      ])
      let v_label : @bridge.V = @bridge.invoke(v_make, [
        @bridge.value("label"),
        @bridge.value("负载情景 "),
      ])
      let v_input : @bridge.V = @bridge.invoke(v_make, [@bridge.value("input")])
      @bridge.call(@bridge.global("Object"), "assign", [
        v_input,
        @bridge.object([
          ("type", @bridge.value("range")),
          ("min", @bridge.value(0)),
          ("max", @bridge.value(100)),
          ("value", @bridge.value(50)),
        ]),
      ])
      |> ignore
      @bridge.call(v_input, "setAttribute", [
        @bridge.value("aria-label"),
        @bridge.value("规划负载情景"),
      ])
      |> ignore
      @bridge.call(v_label, "append", [v_input]) |> ignore
      let v_output : @bridge.V = @bridge.invoke(v_make, [@bridge.value("p")])
      let v_notes : @bridge.V = @bridge.invoke(v_make, [
        @bridge.value("p"),
        @bridge.value(
          "仅含服务器与机柜交换机的假设功率，不含制冷、UPS 损耗或设施总能耗。不是实时利用率。",
        ),
      ])
      let v_update : @bridge.V = @bridge.value(() => {
        let v_plan : @bridge.V = @bridge.call(
          @bridge.global("globalThis"),
          "moonDataCenterReport",
          [
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_input, "value"),
            ]),
          ],
        )
        @bridge.put(v_report, "planning", v_plan) |> ignore
        @bridge.put(
          v_output,
          "textContent",
          @bridge.value(
            "" +
            @bridge.text(@bridge.get(v_plan, "load_percent")) +
            "% 情景 · " +
            @bridge.text(@bridge.get(v_plan, "racks")) +
            " 柜 / " +
            @bridge.text(@bridge.get(v_plan, "servers")) +
            " 台 · IT " +
            @bridge.text(
              @bridge.call(@bridge.get(v_plan, "it_kw"), "toFixed", [
                @bridge.value(1),
              ]),
            ) +
            " kW · 余量 " +
            @bridge.text(
              @bridge.call(@bridge.get(v_plan, "headroom_kw"), "toFixed", [
                @bridge.value(1),
              ]),
            ) +
            " kW",
          ),
        )
        |> ignore
        @bridge.missing
      })
      @bridge.put(v_input, "oninput", v_update) |> ignore
      @bridge.invoke(v_update, []) |> ignore
      @bridge.call(v_planning, "append", [v_summary, v_label, v_output, v_notes])
      |> ignore
      @bridge.call(v_dialog, "append", [v_planning]) |> ignore
    }
    let v_export_button : @bridge.V = @bridge.invoke(v_make, [
      @bridge.value("button"),
      @bridge.value("导出 JSON"),
    ])
    @bridge.put(
      v_export_button,
      "onclick",
      @bridge.value(() => {
        let v_url : @bridge.V = @bridge.call(
          @bridge.global("URL"),
          "createObjectURL",
          [
            @bridge.construct(@bridge.global("Blob"), [
              @bridge.list([
                @bridge.call(@bridge.global("JSON"), "stringify", [
                  v_report,
                  @bridge.null_value,
                  @bridge.value(2),
                ]),
              ]),
              @bridge.object([("type", @bridge.value("application/json"))]),
            ]),
          ],
        )
        let v_link : @bridge.V = @bridge.invoke(v_make, [@bridge.value("a")])
        @bridge.put(v_link, "href", v_url) |> ignore
        @bridge.put(
          v_link,
          "download",
          @bridge.value("moontown-space-report.json"),
        )
        |> ignore
        @bridge.call(v_link, "click", []) |> ignore
        @bridge.invoke(@bridge.global("setTimeout"), [
          @bridge.value(() => {
            @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
          }),
          @bridge.value(1000),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.call(v_detail, "append", [v_export_button]) |> ignore
    @bridge.call(v_dialog, "append", [v_detail]) |> ignore
    @bridge.call(v_host, "append", [v_dialog]) |> ignore
    @bridge.call(v_dialog, "addEventListener", [
      @bridge.value("close"),
      @bridge.value(() => {
        @bridge.call(v_dialog, "remove", []) |> ignore
        if @bridge.truth(@bridge.get(v_opener, "isConnected")) {
          @bridge.call(v_opener, "focus", []) |> ignore
        }
        @bridge.missing
      }),
      @bridge.object([("once", @bridge.value(true))]),
    ])
    |> ignore
    @bridge.call(v_dialog, "showModal", []) |> ignore
    @bridge.call(v_close, "focus", []) |> ignore
    @bridge.missing
  })
  @bridge.object([("showSpaceReport", v_show_space_report.val)])
}
