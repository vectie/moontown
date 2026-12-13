///|
/// src/ui/landmark-studio/web/town-space.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_memories : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_names : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_node : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_disclosure : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__town_space : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_town_spaces : Ref[@bridge.V] = Ref(@bridge.missing)
  v_button.val = @bridge.value((
    v_label : @bridge.V,
    v_icon : @bridge.V,
    v_action : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_compact : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let v_b : @bridge.V = @bridge.invoke(v_node.val, [@bridge.value("button")])
    @bridge.put(v_b, "type", @bridge.value("button")) |> ignore
    @bridge.put(v_b, "title", v_label) |> ignore
    @bridge.call(v_b, "setAttribute", [@bridge.value("aria-label"), v_label])
    |> ignore
    if @bridge.truth(v_icon) {
      @bridge.call(v_b, "append", [
        @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [v_icon]),
      ])
      |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.truth(v_compact))) {
      @bridge.call(v_b, "append", [
        @bridge.invoke(v_node.val, [
          @bridge.value("span"),
          @bridge.value(""),
          v_label,
        ]),
      ])
      |> ignore
    }
    @bridge.call(v_b, "addEventListener", [@bridge.value("click"), v_action])
    |> ignore
    return v_b
  })
  v_disclosure.val = @bridge.value((v_label : @bridge.V) => {
    let v_details : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("details"),
    ])
    let v_summary : @bridge.V = @bridge.invoke(v_node.val, [
      @bridge.value("summary"),
      @bridge.value(""),
      v_label,
    ])
    @bridge.call(v_details, "append", [v_summary]) |> ignore
    return v_details
  })
  v_install_town_spaces.val = @bridge.value((v_deliver : @bridge.V) => {
    let v_active : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_scan : Ref[@bridge.V] = Ref(@bridge.missing)
    v_scan.val = @bridge.value(() => {
      for item_31280 in @bridge.entries(v_active.val) {
        let v_host : @bridge.V = item_31280
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_host, "isConnected"))),
          ) {
          @bridge.method_if(@bridge.get(v_host, "__townSpace"), "dispose", [])
          |> ignore
          @bridge.call(v_active.val, "delete", [v_host]) |> ignore
        }
      }
      for
        item_31402 in @bridge.entries(
          @bridge.call(@bridge.global("document"), "querySelectorAll", [
            @bridge.value(".town-space-host"),
          ]),
        ) {
        let v_host : @bridge.V = item_31402
        let v_raw : @bridge.V = @bridge.get(
          @bridge.get(v_host, "dataset"),
          "space",
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(@bridge.get(v_host, "__spaceRaw"), v_raw),
            ),
          ) {
          continue
        }
        let mut v_payload : @bridge.V = @bridge.missing
        match
          @bridge.attempt(() => {
            ({
              v_payload = @bridge.call(@bridge.global("JSON"), "parse", [v_raw])
              v_payload
            })
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => continue
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(@bridge.get(v_host, "__townSpace"), "key"),
                @bridge.get(@bridge.get(v_payload, "context"), "key"),
              ),
            ),
          ) {
          @bridge.method_if(@bridge.get(v_host, "__townSpace"), "dispose", [])
          |> ignore
          @bridge.put(
            v_host,
            "__townSpace",
            @bridge.construct(v__town_space.val, [v_host, v_payload, v_deliver]),
          )
          |> ignore
          @bridge.call(v_active.val, "add", [v_host]) |> ignore
        } else {
          @bridge.call(@bridge.get(v_host, "__townSpace"), "update", [v_payload])
          |> ignore
        }
        @bridge.put(v_host, "__spaceRaw", v_raw) |> ignore
      }
      @bridge.missing
    })
    v_active.val = @bridge.construct(@bridge.global("Set"), [])
    let v_observer : @bridge.V = @bridge.construct(
      @bridge.global("MutationObserver"),
      [v_scan.val],
    )
    @bridge.call(v_observer, "observe", [
      @bridge.alternative(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("app"),
        ]),
        () => @bridge.get(@bridge.global("document"), "body"),
      ),
      @bridge.object([
        ("childList", @bridge.value(true)),
        ("subtree", @bridge.value(true)),
        ("attributes", @bridge.value(true)),
        ("attributeFilter", @bridge.list([@bridge.value("data-space")])),
      ]),
    ])
    |> ignore
    @bridge.invoke(v_scan.val, []) |> ignore
    @bridge.missing
  })
  v_memories.val = @bridge.construct(@bridge.global("Map"), [])
  v_names.val = @bridge.object([
    ("site", @bridge.value("园区")),
    ("hall", @bridge.value("机房")),
    ("rack", @bridge.value("机柜")),
    ("server", @bridge.value("服务器")),
    ("board", @bridge.value("主板")),
    ("room", @bridge.value("室内")),
    ("g3", @bridge.value("G 座 · 三层")),
  ])
  v_node.val = @bridge.value((
    v_tag : @bridge.V,
    v_class_name : @bridge.V,
    v_text : @bridge.V,
  ) => {
    let v_element : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [v_tag],
    )
    if @bridge.truth(v_class_name) {
      @bridge.put(v_element, "className", v_class_name) |> ignore
    }
    if @bridge.truth(@bridge.value(!@bridge.equal(v_text, @bridge.missing))) {
      @bridge.put(v_element, "textContent", v_text) |> ignore
    }
    return v_element
  })
  v__town_space.val = @bridge.factory(arguments => {
    let instance_1422 = @bridge.call(@bridge.global("Object"), "create", [
      @bridge.get(@bridge.global("Object"), "prototype"),
    ])
    @bridge.put(
      instance_1422,
      "buildUI",
      @bridge.value(() => {
        @bridge.call(@bridge.get(instance_1422, "host"), "replaceChildren", [])
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "host"), "dataset"),
          "kind",
          @bridge.get(instance_1422, "kind"),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "toolbar",
          @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("space-toolbar"),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "breadcrumb",
          @bridge.invoke(v_node.val, [
            @bridge.value("nav"),
            @bridge.value("space-breadcrumb"),
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "breadcrumb"), "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("空间层级"),
        ])
        |> ignore
        let v_tools : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.value("space-tools"),
        ])
        @bridge.put(
          instance_1422,
          "orbit",
          @bridge.invoke(v_button.val, [
            @bridge.value("环视"),
            @bridge.value("cube"),
            @bridge.value(() => {
              @bridge.put(
                @bridge.get(instance_1422, "state"),
                "orbit",
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.get(instance_1422, "state"), "orbit"),
                  ),
                ),
              )
              |> ignore
              @bridge.call(instance_1422, "syncOrbit", []) |> ignore
              @bridge.call(instance_1422, "invalidate", []) |> ignore
              @bridge.missing
            }),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "report",
          @bridge.invoke(v_button.val, [
            @bridge.value("空间报告"),
            @bridge.value("chart"),
            @bridge.value(() => {
              @bridge.invoke(@bridge.get(bindings, "showSpaceReport"), [
                @bridge.get(instance_1422, "host"),
                @bridge.call(instance_1422, "reportContext", []),
              ])
            }),
          ]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("g3"),
              ),
            ),
          ) {
          @bridge.put(
            @bridge.get(instance_1422, "breadcrumb"),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          @bridge.call(v_tools, "append", [
            @bridge.invoke(v_button.val, [
              @bridge.value("全层"),
              @bridge.value("top"),
              @bridge.value(() => {
                @bridge.call(instance_1422, "resetCamera", [@bridge.value(true)])
              }),
            ]),
          ])
          |> ignore
        }
        @bridge.call(v_tools, "append", [
          @bridge.get(instance_1422, "orbit"),
          @bridge.invoke(v_button.val, [
            @bridge.value("复位"),
            @bridge.value("reset"),
            @bridge.value(() => @bridge.call(instance_1422, "homeCamera", [])),
            @bridge.value(true),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "toolbar"), "append", [
          @bridge.get(instance_1422, "breadcrumb"),
          v_tools,
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "viewport",
          @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("space-viewport"),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "canvas",
          @bridge.invoke(v_node.val, [
            @bridge.value("canvas"),
            @bridge.value("space-canvas"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "canvas"),
          "tabIndex",
          @bridge.value(0),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "canvas"), "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value(
            "空间模型；方向键环视，加减键缩放，Home 复位；也可用下方对象列表选择",
          ),
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "labelLayer",
          @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("space-labels"),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "loading",
          @bridge.invoke(v_node.val, [
            @bridge.value("p"),
            @bridge.value("space-loading"),
            @bridge.value("正在载入空间…"),
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "loading"), "setAttribute", [
          @bridge.value("role"),
          @bridge.value("status"),
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "badge",
          @bridge.invoke(v_node.val, [
            @bridge.value("span"),
            @bridge.value("space-badge"),
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1422, "kind"),
                    @bridge.value("indoor"),
                  ),
                ),
              ) {
              @bridge.value("工作空间 · 示意布局")
            } else {
              @bridge.value("设计模型")
            },
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "viewport"), "append", [
          @bridge.get(instance_1422, "canvas"),
          @bridge.get(instance_1422, "labelLayer"),
          @bridge.get(instance_1422, "badge"),
          @bridge.get(instance_1422, "loading"),
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "selectionBar",
          @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("space-selection-bar"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "selectionBar"),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "selectionName",
          @bridge.invoke(v_node.val, [
            @bridge.value("span"),
            @bridge.value(""),
            @bridge.value("未选择"),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "focus",
          @bridge.invoke(v_button.val, [
            @bridge.value("定位"),
            @bridge.value("fit"),
            @bridge.value(() => @bridge.call(instance_1422, "focusSelected", [])),
            @bridge.value(true),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "focus"),
          "disabled",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "enter",
          @bridge.invoke(v_button.val, [
            @bridge.value("进入"),
            @bridge.value("indoor"),
            @bridge.value(() => @bridge.call(instance_1422, "enterSelected", [])),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "enter"),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "selectionBar"), "append", [
          @bridge.get(instance_1422, "selectionName"),
          @bridge.get(instance_1422, "focus"),
          @bridge.get(instance_1422, "enter"),
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "runtime",
          @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("space-runtime"),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "objectList",
          @bridge.invoke(v_disclosure.val, [@bridge.value("对象列表")]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "objectList"),
          "className",
          @bridge.value("space-objects"),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "objectButtons",
          @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("space-object-buttons"),
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "objectList"), "append", [
          @bridge.get(instance_1422, "objectButtons"),
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "advanced",
          @bridge.invoke(v_disclosure.val, [@bridge.value("高级")]),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "advanced"),
          "className",
          @bridge.value("space-advanced"),
        )
        |> ignore
        @bridge.call(
          @bridge.call(
            @bridge.get(instance_1422, "advanced"),
            "querySelector",
            [@bridge.value("summary")],
          ),
          "prepend",
          [
            @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [
              @bridge.value("sliders"),
            ]),
          ],
        )
        |> ignore
        @bridge.put(
          @bridge.call(
            @bridge.get(instance_1422, "advanced"),
            "querySelector",
            [@bridge.value("summary")],
          ),
          "title",
          @bridge.value("空间报告、显示选项与完整模型审阅"),
        )
        |> ignore
        let v_options : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.value("space-options"),
        ])
        @bridge.call(v_options, "append", [
          @bridge.get(instance_1422, "report"),
          @bridge.invoke(v_button.val, [
            @bridge.value("俯视"),
            @bridge.value("top"),
            @bridge.value(() => {
              @bridge.call(instance_1422, "resetCamera", [@bridge.value(true)])
            }),
          ]),
        ])
        |> ignore
        @bridge.call(instance_1422, "check", [
          v_options,
          @bridge.value("标签"),
          @bridge.value(false),
          @bridge.value((v_value : @bridge.V) => {
            @bridge.put(instance_1422, "showLabels", v_value) |> ignore
            @bridge.call(instance_1422, "invalidate", []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(instance_1422, "check", [
          v_options,
          @bridge.value("剖切"),
          @bridge.value(true),
          @bridge.value((v_value : @bridge.V) => {
            @bridge.put(instance_1422, "cutaway", v_value) |> ignore
            @bridge.call(instance_1422, "applyLayers", []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.call(instance_1422, "check", [
          v_options,
          @bridge.value("暖光"),
          @bridge.value(false),
          @bridge.value((v_value : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "sun"))),
              ) {
              return @bridge.missing
            }
            @bridge.call(
              @bridge.get(@bridge.get(instance_1422, "sun"), "color"),
              "set",
              [
                if @bridge.truth(v_value) {
                  @bridge.value("#ffd2a0")
                } else {
                  @bridge.value("#fff0d5")
                },
              ],
            )
            |> ignore
            @bridge.call(instance_1422, "invalidate", []) |> ignore
            @bridge.missing
          }),
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "explodeLabel",
          @bridge.invoke(v_node.val, [
            @bridge.value("label"),
            @bridge.value(""),
            @bridge.value("拆解 "),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "explode",
          @bridge.invoke(v_node.val, [@bridge.value("input")]),
        )
        |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          @bridge.get(instance_1422, "explode"),
          @bridge.object([
            ("type", @bridge.value("range")),
            ("min", @bridge.value(0)),
            ("max", @bridge.value(100)),
            ("value", @bridge.value(0)),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "explode"), "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("散热器拆解距离"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "explode"),
          "oninput",
          @bridge.value(() => @bridge.call(instance_1422, "applyLayers", [])),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "explodeLabel"), "append", [
          @bridge.get(instance_1422, "explode"),
        ])
        |> ignore
        @bridge.call(v_options, "append", [
          @bridge.get(instance_1422, "explodeLabel"),
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "flowPanel",
          @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("space-flow-panel"),
          ]),
        )
        |> ignore
        let v_families : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("div"),
          @bridge.value("space-tools"),
        ])
        @bridge.put(
          instance_1422,
          "flowButtons",
          @bridge.construct(@bridge.global("Map"), []),
        )
        |> ignore
        for
          item_5346 in @bridge.entries(
            @bridge.list([
              @bridge.list([
                @bridge.value("none"),
                @bridge.value("关闭"),
                @bridge.value("close"),
              ]),
              @bridge.list([
                @bridge.value("data"),
                @bridge.value("信号"),
                @bridge.value("network"),
              ]),
              @bridge.list([
                @bridge.value("power"),
                @bridge.value("供电"),
                @bridge.value("power"),
              ]),
              @bridge.list([
                @bridge.value("cooling"),
                @bridge.value("冷却"),
                @bridge.value("cooling"),
              ]),
            ]),
          ) {
          let group_5357 : @bridge.V = item_5346
          let v_id : @bridge.V = @bridge.get(group_5357, "0")
          let v_title : @bridge.V = @bridge.get(group_5357, "1")
          let v_icon : @bridge.V = @bridge.get(group_5357, "2")
          let v_b : @bridge.V = @bridge.invoke(v_button.val, [
            v_title,
            v_icon,
            @bridge.value(() => @bridge.call(instance_1422, "setFamily", [v_id])),
          ])
          @bridge.call(v_families, "append", [v_b]) |> ignore
          @bridge.call(@bridge.get(instance_1422, "flowButtons"), "set", [
            v_id, v_b,
          ])
          |> ignore
        }
        @bridge.put(
          instance_1422,
          "play",
          @bridge.invoke(v_button.val, [
            @bridge.value("播放流动示意"),
            @bridge.value("play"),
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.get(@bridge.get(instance_1422, "reduced"), "matches"),
                ) {
                return @bridge.missing
              }
              @bridge.put(
                instance_1422,
                "playing",
                @bridge.value(
                  !@bridge.truth(@bridge.get(instance_1422, "playing")),
                ),
              )
              |> ignore
              let v_label : @bridge.V = if @bridge.truth(
                  @bridge.get(instance_1422, "playing"),
                ) {
                @bridge.value("暂停流动示意")
              } else {
                @bridge.value("播放流动示意")
              }
              @bridge.call(
                @bridge.get(instance_1422, "play"),
                "replaceChildren",
                [
                  @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [
                    if @bridge.truth(@bridge.get(instance_1422, "playing")) {
                      @bridge.value("pause")
                    } else {
                      @bridge.value("play")
                    },
                  ]),
                ],
              )
              |> ignore
              @bridge.call(@bridge.get(instance_1422, "play"), "setAttribute", [
                @bridge.value("aria-label"),
                v_label,
              ])
              |> ignore
              @bridge.put(@bridge.get(instance_1422, "play"), "title", v_label)
              |> ignore
              @bridge.call(@bridge.get(instance_1422, "play"), "setAttribute", [
                @bridge.value("aria-pressed"),
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.get(instance_1422, "playing"),
                ]),
              ])
              |> ignore
              @bridge.call(instance_1422, "invalidate", []) |> ignore
              @bridge.missing
            }),
            @bridge.value(true),
          ]),
        )
        |> ignore
        @bridge.call(v_families, "append", [@bridge.get(instance_1422, "play")])
        |> ignore
        @bridge.put(
          instance_1422,
          "flowSelect",
          @bridge.invoke(v_node.val, [@bridge.value("select")]),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "flowSelect"), "setAttribute", [
          @bridge.value("aria-label"),
          @bridge.value("流动路径"),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "flowSelect"),
          "onchange",
          @bridge.value(() => @bridge.call(instance_1422, "selectFlow", [])),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "flowDetail",
          @bridge.invoke(v_node.val, [@bridge.value("p")]),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "flowPanel"), "append", [
          v_families,
          @bridge.get(instance_1422, "flowSelect"),
          @bridge.get(instance_1422, "flowDetail"),
          @bridge.invoke(v_node.val, [
            @bridge.value("small"),
            @bridge.value(""),
            @bridge.value(
              "路径与流动为原理示意，不是实时任务或传感器数据。",
            ),
          ]),
        ])
        |> ignore
        let v_review : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("a"),
          @bridge.value(""),
          @bridge.value("完整模型审阅 ↗"),
        ])
        @bridge.put(
          v_review,
          "href",
          @bridge.get(
            @bridge.construct(@bridge.global("URL"), [
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(instance_1422, "kind"),
                      @bridge.value("compute"),
                    ),
                  ),
                ) {
                @bridge.value("datacenter.html")
              } else {
                @bridge.value("interior.html")
              },
              @bridge.get(@bridge.get(bindings, "meta"), "url"),
            ]),
            "href",
          ),
        )
        |> ignore
        @bridge.put(v_review, "target", @bridge.value("_blank")) |> ignore
        @bridge.put(v_review, "rel", @bridge.value("noopener")) |> ignore
        @bridge.put(
          v_review,
          "hidden",
          @bridge.value(
            @bridge.equal(
              @bridge.get(instance_1422, "kind"),
              @bridge.value("indoor"),
            ),
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "advanced"), "append", [
          v_options,
          @bridge.get(instance_1422, "flowPanel"),
          v_review,
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "host"), "append", [
          @bridge.get(instance_1422, "toolbar"),
          @bridge.get(instance_1422, "viewport"),
          @bridge.get(instance_1422, "selectionBar"),
          @bridge.get(instance_1422, "runtime"),
          @bridge.get(instance_1422, "objectList"),
          @bridge.get(instance_1422, "advanced"),
        ])
        |> ignore
        @bridge.call(
          @bridge.get(instance_1422, "advanced"),
          "addEventListener",
          [
            @bridge.value("keydown"),
            @bridge.value((v_event : @bridge.V) => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_event, "key"),
                      @bridge.value("Escape"),
                    ),
                  ),
                ) {
                @bridge.put(
                  @bridge.get(instance_1422, "advanced"),
                  "open",
                  @bridge.value(false),
                )
                |> ignore
                @bridge.call(
                  @bridge.call(
                    @bridge.get(instance_1422, "advanced"),
                    "querySelector",
                    [@bridge.value("summary")],
                  ),
                  "focus",
                  [],
                )
                |> ignore
              }
              @bridge.missing
            }),
          ],
        )
        |> ignore
        @bridge.call(instance_1422, "updateRuntime", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "check",
      @bridge.value((
        v_parent : @bridge.V,
        v_label : @bridge.V,
        v_checked : @bridge.V,
        v_action : @bridge.V,
      ) => {
        let v_field : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("label"),
        ])
        let v_input : @bridge.V = @bridge.invoke(v_node.val, [
          @bridge.value("input"),
        ])
        @bridge.put(v_input, "type", @bridge.value("checkbox")) |> ignore
        @bridge.put(v_input, "checked", v_checked) |> ignore
        @bridge.put(
          v_input,
          "onchange",
          @bridge.value(() => {
            @bridge.invoke(v_action, [@bridge.get(v_input, "checked")])
          }),
        )
        |> ignore
        @bridge.call(v_field, "append", [
          v_input,
          @bridge.invoke(v_node.val, [
            @bridge.value("span"),
            @bridge.value(""),
            v_label,
          ]),
        ])
        |> ignore
        @bridge.call(v_parent, "append", [v_field]) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "start",
      @bridge.value(() => {
        @bridge.promise(() => {
          @bridge.resolve(
            @bridge.invoke(@bridge.get(bindings, "load:./models.js"), []),
          )
          |> ignore
          if @bridge.truth(@bridge.get(instance_1422, "disposed")) {
            return @bridge.missing
          }
          @bridge.put(
            instance_1422,
            "renderer",
            @bridge.checked_construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "WebGLRenderer"),
              [
                @bridge.object([
                  ("canvas", @bridge.get(instance_1422, "canvas")),
                  (
                    "antialias",
                    @bridge.value(
                      !@bridge.truth(@bridge.get(bindings, "compactGraphics")),
                    ),
                  ),
                ]),
              ],
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(instance_1422, "renderer"), "shadowMap"),
            "enabled",
            @bridge.value(true),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(instance_1422, "renderer"), "shadowMap"),
            "type",
            @bridge.get(@bridge.get(bindings, "Rend"), "PCFSoftShadowMap"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(instance_1422, "renderer"), "shadowMap"),
            "autoUpdate",
            @bridge.value(
              !@bridge.truth(@bridge.get(bindings, "compactGraphics")),
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "renderer"),
            "toneMapping",
            @bridge.get(@bridge.get(bindings, "Rend"), "ACESFilmicToneMapping"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "renderer"),
            "toneMappingExposure",
            @bridge.value(1.02),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "renderer"),
            "outputColorSpace",
            @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
          )
          |> ignore
          @bridge.put(
            instance_1422,
            "scene",
            @bridge.checked_construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Scene"),
              [],
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "scene"),
            "background",
            @bridge.checked_construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Color"),
              [@bridge.value("#e2e8dd")],
            ),
          )
          |> ignore
          @bridge.put(
            instance_1422,
            "materials",
            @bridge.checked_invoke(@bridge.get(bindings, "createMaterials"), []),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "scene"),
            "studioLighting",
            @bridge.value(true),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "scene"),
            "environmentIntensity",
            @bridge.value(0.38),
          )
          |> ignore
          @bridge.checked_call(@bridge.get(instance_1422, "scene"), "add", [
            @bridge.checked_construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "HemisphereLight"),
              [
                @bridge.value("#e7f2fc"),
                @bridge.value("#adac8e"),
                @bridge.value(2),
              ],
            ),
          ])
          |> ignore
          @bridge.put(
            instance_1422,
            "sun",
            @bridge.checked_construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
              [@bridge.value("#fff0d5"), @bridge.value(3)],
            ),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "sun"),
            "castShadow",
            @bridge.value(true),
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(
              @bridge.get(@bridge.get(instance_1422, "sun"), "shadow"),
              "mapSize",
            ),
            "set",
            [
              @bridge.checked_invoke(@bridge.get(bindings, "shadowSize"), [
                @bridge.value(1024),
              ]),
              @bridge.checked_invoke(@bridge.get(bindings, "shadowSize"), [
                @bridge.value(1024),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(@bridge.get(instance_1422, "scene"), "add", [
            @bridge.get(instance_1422, "sun"),
            @bridge.get(@bridge.get(instance_1422, "sun"), "target"),
          ])
          |> ignore
          let v_fill : @bridge.V = @bridge.checked_construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "DirectionalLight"),
            [@bridge.value("#d9eaf4"), @bridge.value(1.1)],
          )
          @bridge.checked_call(@bridge.get(v_fill, "position"), "set", [
            @bridge.value(1),
            @bridge.value(1),
            @bridge.value(-@bridge.number(@bridge.value(1))),
          ])
          |> ignore
          @bridge.checked_call(@bridge.get(instance_1422, "scene"), "add", [
            v_fill,
          ])
          |> ignore
          @bridge.put(
            instance_1422,
            "camera",
            @bridge.checked_construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "OrthographicCamera"),
              [
                @bridge.value(-@bridge.number(@bridge.value(20))),
                @bridge.value(20),
                @bridge.value(20),
                @bridge.value(-@bridge.number(@bridge.value(20))),
                @bridge.value(0.001),
                @bridge.value(10000),
              ],
            ),
          )
          |> ignore
          @bridge.put(
            instance_1422,
            "controls",
            @bridge.checked_construct(@bridge.get(bindings, "OrbitControls"), [
              @bridge.get(instance_1422, "camera"),
              @bridge.get(instance_1422, "canvas"),
            ]),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "controls"),
            "enableDamping",
            @bridge.value(false),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "controls"),
            "minZoom",
            @bridge.value(0.4),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "controls"),
            "maxZoom",
            @bridge.value(12),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "controls"),
            "minPolarAngle",
            @bridge.value(0.01),
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "controls"),
            "maxPolarAngle",
            @bridge.value(
              @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) -
              @bridge.number(@bridge.value(0.01)),
            ),
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(instance_1422, "controls"),
            "addEventListener",
            [
              @bridge.value("change"),
              @bridge.value(() => @bridge.call(instance_1422, "invalidate", [])),
            ],
          )
          |> ignore
          @bridge.checked_call(instance_1422, "syncOrbit", []) |> ignore
          @bridge.checked_call(instance_1422, "bindPicking", []) |> ignore
          @bridge.put(
            instance_1422,
            "resizeObserver",
            @bridge.checked_construct(@bridge.global("ResizeObserver"), [
              @bridge.value(() => @bridge.call(instance_1422, "resize", [])),
            ]),
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(instance_1422, "resizeObserver"),
            "observe",
            [@bridge.get(instance_1422, "viewport")],
          )
          |> ignore
          @bridge.checked_call(@bridge.global("document"), "addEventListener", [
            @bridge.value("visibilitychange"),
            @bridge.value(() => {
              @bridge.put(instance_1422, "frameTime", @bridge.value(0))
              |> ignore
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(
                      @bridge.get(@bridge.global("document"), "hidden"),
                    ),
                  ),
                ) {
                @bridge.call(instance_1422, "invalidate", []) |> ignore
              }
              @bridge.missing
            }),
            @bridge.object([
              (
                "signal",
                @bridge.get(@bridge.get(instance_1422, "events"), "signal"),
              ),
            ]),
          ])
          |> ignore
          @bridge.checked_call(
            @bridge.get(instance_1422, "reduced"),
            "addEventListener",
            [
              @bridge.value("change"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.get(
                      @bridge.get(instance_1422, "reduced"),
                      "matches",
                    ),
                  ) {
                  @bridge.put(instance_1422, "playing", @bridge.value(false))
                  |> ignore
                  @bridge.call(
                    @bridge.get(instance_1422, "play"),
                    "setAttribute",
                    [@bridge.value("aria-pressed"), @bridge.value("false")],
                  )
                  |> ignore
                }
                @bridge.put(
                  @bridge.get(instance_1422, "play"),
                  "disabled",
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(instance_1422, "family"),
                        @bridge.value("none"),
                      ),
                    ),
                    () => {
                      @bridge.get(
                        @bridge.get(instance_1422, "reduced"),
                        "matches",
                      )
                    },
                  ),
                )
                |> ignore
                @bridge.missing
              }),
              @bridge.object([
                (
                  "signal",
                  @bridge.get(@bridge.get(instance_1422, "events"), "signal"),
                ),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(
            @bridge.get(instance_1422, "canvas"),
            "addEventListener",
            [
              @bridge.value("webglcontextlost"),
              @bridge.value((v_event : @bridge.V) => {
                @bridge.call(v_event, "preventDefault", []) |> ignore
                @bridge.put(instance_1422, "playing", @bridge.value(false))
                |> ignore
                @bridge.call(instance_1422, "fail", [
                  @bridge.construct(@bridge.global("Error"), [
                    @bridge.value("图形上下文丢失，请重试"),
                  ]),
                ])
                |> ignore
                @bridge.missing
              }),
              @bridge.object([
                (
                  "signal",
                  @bridge.get(@bridge.get(instance_1422, "events"), "signal"),
                ),
              ]),
            ],
          )
          |> ignore
          @bridge.checked_call(instance_1422, "showView", [
            @bridge.get(@bridge.get(instance_1422, "state"), "view"),
            @bridge.value(true),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "loading"),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          @bridge.missing
        })
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "dataFor",
      @bridge.value((v_id : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("compute"),
              ),
            ),
          ) {
          return @bridge.alternative(
            @bridge.call(
              @bridge.get(
                @bridge.get(@bridge.global("globalThis"), "moonDataCenter"),
                "views",
              ),
              "find",
              [
                @bridge.value((v_v : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_v, "study"), "id"),
                      v_id,
                    ),
                  )
                }),
              ],
            ),
            () => {
              @bridge.call(
                @bridge.get(
                  @bridge.get(@bridge.global("globalThis"), "moonDataCenter"),
                  "views",
                ),
                "find",
                [
                  @bridge.value((v_v : @bridge.V) => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_v, "study"), "id"),
                        @bridge.value("hall"),
                      ),
                    )
                  }),
                ],
              )
            },
          )
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("indoor"),
              ),
            ),
          ) {
          return @bridge.call(
            @bridge.global("globalThis"),
            "moonTownInteriorStudy",
            [@bridge.get(instance_1422, "payload")],
          )
        }
        let v_data : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "wenyuInteriorStudy",
        )
        return @bridge.object([
          ("study", @bridge.get(v_data, "study")),
          ("flows", @bridge.list([])),
          (
            "entities",
            @bridge.call(@bridge.get(v_data, "zones"), "map", [
              @bridge.value((v_z : @bridge.V) => {
                @bridge.object([
                  ("id", @bridge.get(v_z, "id")),
                  ("name", @bridge.get(v_z, "name")),
                  ("kind", @bridge.value("房间")),
                  (
                    "position",
                    @bridge.list([
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    @bridge.get(
                                      @bridge.get(v_z, "bounds"),
                                      @bridge.text(@bridge.value(0)),
                                    ),
                                    @bridge.get(
                                      @bridge.get(v_z, "bounds"),
                                      @bridge.text(@bridge.value(2)),
                                    ),
                                  ),
                                ) /
                                @bridge.number(@bridge.value(2)),
                              ),
                            ) -
                            @bridge.number(@bridge.value(840)),
                          ),
                        ) *
                        @bridge.number(@bridge.value(0.06)),
                      ),
                      @bridge.value(0.3),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(
                                  @bridge.add(
                                    @bridge.get(
                                      @bridge.get(v_z, "bounds"),
                                      @bridge.text(@bridge.value(1)),
                                    ),
                                    @bridge.get(
                                      @bridge.get(v_z, "bounds"),
                                      @bridge.text(@bridge.value(3)),
                                    ),
                                  ),
                                ) /
                                @bridge.number(@bridge.value(2)),
                              ),
                            ) -
                            @bridge.number(@bridge.value(710)),
                          ),
                        ) *
                        @bridge.number(@bridge.value(0.06)),
                      ),
                    ]),
                  ),
                  ("bounds", @bridge.get(v_z, "bounds")),
                  (
                    "detail",
                    @bridge.value(
                      "" +
                      @bridge.text(@bridge.get(v_z, "area")) +
                      " · " +
                      @bridge.text(@bridge.get(v_z, "evidence")) +
                      " " +
                      @bridge.text(@bridge.get(v_z, "proposal")) +
                      "",
                    ),
                  ),
                  ("visit", @bridge.value("")),
                ])
              }),
            ]),
          ),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "saveCamera",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.truth(@bridge.get(instance_1422, "current")),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(instance_1422, "camera")),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "state"), "cameras"),
          @bridge.text(@bridge.get(@bridge.get(instance_1422, "state"), "view")),
          @bridge.object([
            (
              "position",
              @bridge.call(
                @bridge.get(@bridge.get(instance_1422, "camera"), "position"),
                "toArray",
                [],
              ),
            ),
            (
              "target",
              @bridge.call(
                @bridge.get(@bridge.get(instance_1422, "controls"), "target"),
                "toArray",
                [],
              ),
            ),
            ("zoom", @bridge.get(@bridge.get(instance_1422, "camera"), "zoom")),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "showView",
      @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
        let v_restore : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value(false)
        })
        let v_span : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "scene"))),
          ) {
          return @bridge.missing
        }
        @bridge.call(instance_1422, "saveCamera", []) |> ignore
        @bridge.call(instance_1422, "clearModel", []) |> ignore
        @bridge.put(
          instance_1422,
          "current",
          @bridge.call(instance_1422, "dataFor", [v_id]),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "current"))),
          ) {
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.value("空间模型未构建"),
            ]),
          )
        }
        @bridge.put(
          @bridge.get(instance_1422, "state"),
          "view",
          if @bridge.truth(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(instance_1422, "kind"),
                  @bridge.value("g3"),
                ),
              ),
            ) {
            @bridge.value("g3")
          } else {
            @bridge.get(
              @bridge.get(@bridge.get(instance_1422, "current"), "study"),
              "id",
            )
          },
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "host"), "dataset"),
          "view",
          @bridge.get(@bridge.get(instance_1422, "state"), "view"),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "model",
          @bridge.invoke(@bridge.get(bindings, "buildStudy"), [
            @bridge.get(@bridge.get(instance_1422, "current"), "study"),
            @bridge.get(instance_1422, "materials"),
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "scene"), "add", [
          @bridge.get(@bridge.get(instance_1422, "model"), "root"),
        ])
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "fixtureLights"), [
          @bridge.get(@bridge.get(instance_1422, "current"), "study"),
          @bridge.get(instance_1422, "model"),
        ])
        |> ignore
        let v_roads : @bridge.V = @bridge.invoke(
          @bridge.get(bindings, "modelRoads"),
          [@bridge.get(@bridge.get(instance_1422, "current"), "study")],
        )
        if @bridge.truth(@bridge.get(v_roads, "length")) {
          let v_life : @bridge.V = @bridge.invoke(
            @bridge.get(bindings, "streetLife"),
            [v_roads],
          )
          @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "model"), "context"),
            "add",
            [@bridge.get(v_life, "root")],
          )
          |> ignore
          @bridge.put(
            instance_1422,
            "streetClock",
            @bridge.invoke(@bridge.get(bindings, "runStreet"), [
              v_life,
              @bridge.get(@bridge.get(instance_1422, "renderer"), "domElement"),
              @bridge.value(() => {
                if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(instance_1422, "raf")),
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(@bridge.get(instance_1422, "disposed")),
                        )
                      },
                    ),
                  ) {
                  @bridge.put(
                    instance_1422,
                    "raf",
                    @bridge.invoke(@bridge.global("requestAnimationFrame"), [
                      @bridge.value((v_t : @bridge.V) => {
                        @bridge.call(instance_1422, "render", [v_t])
                      }),
                    ]),
                  )
                  |> ignore
                }
                @bridge.missing
              }),
            ]),
          )
          |> ignore
        }
        @bridge.put(
          instance_1422,
          "flows",
          @bridge.invoke(@bridge.get(bindings, "buildFlows"), [
            @bridge.get(@bridge.get(instance_1422, "current"), "flows"),
            @bridge.get(
              @bridge.get(@bridge.get(instance_1422, "current"), "study"),
              "span",
            ),
          ]),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "scene"), "add", [
          @bridge.get(@bridge.get(instance_1422, "flows"), "root"),
        ])
        |> ignore
        @bridge.put(
          instance_1422,
          "geometryKey",
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.list([
              @bridge.get(@bridge.get(instance_1422, "payload"), "title"),
              @bridge.method_if(
                @bridge.get(@bridge.get(instance_1422, "payload"), "slots"),
                "map",
                [
                  @bridge.value((arg_0 : @bridge.V) => {
                    let group_11326 : @bridge.V = arg_0
                    let _v_actors : @bridge.V = @bridge.get(
                      group_11326, "actors",
                    )
                    let v_slot : @bridge.V = @bridge.omit(group_11326, [
                      "actors",
                    ])
                    return v_slot
                  }),
                ],
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(instance_1422, "entity", @bridge.null_value) |> ignore
        @bridge.call(instance_1422, "clearHighlight", []) |> ignore
        @bridge.call(instance_1422, "buildObjects", []) |> ignore
        @bridge.call(instance_1422, "buildBreadcrumb", []) |> ignore
        @bridge.call(instance_1422, "addActors", []) |> ignore
        v_span.val = @bridge.get(
          @bridge.get(@bridge.get(instance_1422, "current"), "study"),
          "span",
        )
        @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "sun"), "position"),
          "set",
          [
            @bridge.value(
              @bridge.number(@bridge.value(-@bridge.number(v_span.val))) *
              @bridge.number(@bridge.value(0.45)),
            ),
            @bridge.value(
              @bridge.number(v_span.val) * @bridge.number(@bridge.value(0.85)),
            ),
            @bridge.value(
              @bridge.number(v_span.val) * @bridge.number(@bridge.value(0.6)),
            ),
          ],
        )
        |> ignore
        @bridge.call(
          @bridge.get(
            @bridge.get(@bridge.get(instance_1422, "sun"), "target"),
            "position",
          ),
          "fromArray",
          [
            @bridge.get(
              @bridge.get(@bridge.get(instance_1422, "current"), "study"),
              "focus",
            ),
          ],
        )
        |> ignore
        @bridge.call(@bridge.global("Object"), "assign", [
          @bridge.get(
            @bridge.get(@bridge.get(instance_1422, "sun"), "shadow"),
            "camera",
          ),
          @bridge.object([
            (
              "left",
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_span.val))) *
                @bridge.number(@bridge.value(0.65)),
              ),
            ),
            (
              "right",
              @bridge.value(
                @bridge.number(v_span.val) * @bridge.number(@bridge.value(0.65)),
              ),
            ),
            (
              "top",
              @bridge.value(
                @bridge.number(v_span.val) * @bridge.number(@bridge.value(0.65)),
              ),
            ),
            (
              "bottom",
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_span.val))) *
                @bridge.number(@bridge.value(0.65)),
              ),
            ),
            (
              "near",
              @bridge.value(
                @bridge.number(v_span.val) *
                @bridge.number(@bridge.value(0.001)),
              ),
            ),
            (
              "far",
              @bridge.value(
                @bridge.number(v_span.val) * @bridge.number(@bridge.value(3)),
              ),
            ),
          ]),
        ])
        |> ignore
        @bridge.call(
          @bridge.get(
            @bridge.get(@bridge.get(instance_1422, "sun"), "shadow"),
            "camera",
          ),
          "updateProjectionMatrix",
          [],
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "sun"), "shadow"),
          "normalBias",
          @bridge.value(
            @bridge.number(v_span.val) * @bridge.number(@bridge.value(0.0002)),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "sun"), "shadow"),
          "bias",
          @bridge.value(-@bridge.number(@bridge.value(0.00006))),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "explode"),
          "value",
          @bridge.value(0),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "explodeLabel"),
          "hidden",
          @bridge.value(
            !@bridge.truth(
              @bridge.call(
                @bridge.list([@bridge.value("server"), @bridge.value("board")]),
                "includes",
                [@bridge.get(@bridge.get(instance_1422, "state"), "view")],
              ),
            ),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "flowPanel"),
          "hidden",
          @bridge.value(
            !@bridge.equal(
              @bridge.get(instance_1422, "kind"),
              @bridge.value("compute"),
            ),
          ),
        )
        |> ignore
        @bridge.call(instance_1422, "applyLayers", []) |> ignore
        @bridge.call(instance_1422, "setFamily", [
          @bridge.get(instance_1422, "family"),
        ])
        |> ignore
        @bridge.call(instance_1422, "homeCamera", []) |> ignore
        let v_saved : @bridge.V = @bridge.get(
          @bridge.get(@bridge.get(instance_1422, "state"), "cameras"),
          @bridge.text(@bridge.get(@bridge.get(instance_1422, "state"), "view")),
        )
        if @bridge.truth(@bridge.and_then(v_restore, () => v_saved)) {
          @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "camera"), "position"),
            "fromArray",
            [@bridge.get(v_saved, "position")],
          )
          |> ignore
          @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "controls"), "target"),
            "fromArray",
            [@bridge.get(v_saved, "target")],
          )
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "camera"),
            "zoom",
            @bridge.get(v_saved, "zoom"),
          )
          |> ignore
          @bridge.call(@bridge.get(instance_1422, "controls"), "update", [])
          |> ignore
          @bridge.call(
            @bridge.get(instance_1422, "camera"),
            "updateProjectionMatrix",
            [],
          )
          |> ignore
        }
        @bridge.call(instance_1422, "syncSelection", []) |> ignore
        @bridge.call(instance_1422, "resize", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "buildBreadcrumb",
      @bridge.value(() => {
        @bridge.call(
          @bridge.get(instance_1422, "breadcrumb"),
          "replaceChildren",
          [],
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("g3"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("compute"),
              ),
            ),
          ) {
          @bridge.call(@bridge.get(instance_1422, "breadcrumb"), "append", [
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value(""),
              @bridge.get(
                v_names.val,
                @bridge.text(
                  @bridge.get(@bridge.get(instance_1422, "state"), "view"),
                ),
              ),
            ]),
          ])
          |> ignore
          return @bridge.missing
        }
        let v_path : @bridge.V = @bridge.list([
          @bridge.list([@bridge.value("site"), @bridge.value("园区")]),
          @bridge.list([@bridge.value("hall"), @bridge.value("机房")]),
          @bridge.list([
            @bridge.value("rack"),
            @bridge.alternative(
              @bridge.get(@bridge.get(instance_1422, "state"), "rack"),
              () => @bridge.value("机柜"),
            ),
          ]),
          @bridge.list([
            @bridge.value("server"),
            @bridge.alternative(
              @bridge.get(@bridge.get(instance_1422, "state"), "slot"),
              () => @bridge.value("服务器"),
            ),
          ]),
          @bridge.list([@bridge.value("board"), @bridge.value("主板")]),
        ])
        let v_depth : @bridge.V = @bridge.call(v_path, "findIndex", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_12817 : @bridge.V = arg_0
            let v_id : @bridge.V = @bridge.get(group_12817, "0")
            @bridge.value(
              @bridge.equal(
                v_id,
                @bridge.get(@bridge.get(instance_1422, "state"), "view"),
              ),
            )
          }),
        ])
        for item_12855 in @bridge.entries(@bridge.call(v_path, "entries", [])) {
          let group_12866 : @bridge.V = item_12855
          let v_i : @bridge.V = @bridge.get(group_12866, "0")
          let group_12869 : @bridge.V = @bridge.get(group_12866, "1")
          let v_id : @bridge.V = @bridge.get(group_12869, "0")
          let v_title : @bridge.V = @bridge.get(group_12869, "1")
          if @bridge.truth(@bridge.value(@bridge.compare(v_i, v_depth, ">"))) {
            break
          }
          let v_b : @bridge.V = @bridge.invoke(v_button.val, [
            v_title,
            @bridge.value(""),
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      v_id,
                      @bridge.get(@bridge.get(instance_1422, "state"), "view"),
                    ),
                  ),
                ) {
                @bridge.call(instance_1422, "homeCamera", []) |> ignore
                return @bridge.missing
              }
              @bridge.call(instance_1422, "showView", [
                v_id,
                @bridge.value(true),
              ])
              |> ignore
              @bridge.call(instance_1422, "emitView", []) |> ignore
              @bridge.call(@bridge.get(instance_1422, "canvas"), "focus", [
                @bridge.object([("preventScroll", @bridge.value(true))]),
              ])
              |> ignore
              @bridge.missing
            }),
          ])
          if @bridge.truth(@bridge.value(@bridge.equal(v_i, v_depth))) {
            @bridge.call(v_b, "setAttribute", [
              @bridge.value("aria-current"),
              @bridge.value("location"),
            ])
            |> ignore
          }
          @bridge.call(@bridge.get(instance_1422, "breadcrumb"), "append", [v_b])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "buildObjects",
      @bridge.value(() => {
        @bridge.call(
          @bridge.get(instance_1422, "objectButtons"),
          "replaceChildren",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.get(instance_1422, "labelLayer"),
          "replaceChildren",
          [],
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "labels"), "clear", [])
        |> ignore
        @bridge.put(
          @bridge.call(
            @bridge.get(instance_1422, "objectList"),
            "querySelector",
            [@bridge.value("summary")],
          ),
          "textContent",
          @bridge.value(
            "对象 · " +
            @bridge.text(
              @bridge.get(
                @bridge.get(@bridge.get(instance_1422, "current"), "entities"),
                "length",
              ),
            ) +
            "",
          ),
        )
        |> ignore
        for
          item_13478 in @bridge.entries(
            @bridge.get(@bridge.get(instance_1422, "current"), "entities"),
          ) {
          let v_entity : @bridge.V = item_13478
          let v_select : @bridge.V = @bridge.value(() => {
            @bridge.call(instance_1422, "selectEntity", [
              @bridge.get(v_entity, "id"),
              @bridge.value(true),
            ])
          })
          let v_b : @bridge.V = @bridge.invoke(v_button.val, [
            @bridge.get(v_entity, "name"),
            @bridge.value(""),
            v_select,
          ])
          @bridge.put(
            @bridge.get(v_b, "dataset"),
            "entity",
            @bridge.get(v_entity, "id"),
          )
          |> ignore
          @bridge.call(@bridge.get(instance_1422, "objectButtons"), "append", [
            v_b,
          ])
          |> ignore
          let v_label : @bridge.V = @bridge.invoke(v_button.val, [
            @bridge.get(v_entity, "name"),
            @bridge.value(""),
            v_select,
          ])
          @bridge.put(v_label, "className", @bridge.value("space-label"))
          |> ignore
          @bridge.put(v_label, "hidden", @bridge.value(true)) |> ignore
          @bridge.call(@bridge.get(instance_1422, "labelLayer"), "append", [
            v_label,
          ])
          |> ignore
          @bridge.call(@bridge.get(instance_1422, "labels"), "set", [
            @bridge.get(v_entity, "id"),
            v_label,
          ])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "updateRuntime",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("compute"),
              ),
            ),
          ) {
          @bridge.put(
            @bridge.get(instance_1422, "runtime"),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          return @bridge.missing
        }
        let v_signature : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.call(
              @bridge.alternative(
                @bridge.get(@bridge.get(instance_1422, "payload"), "nodes"),
                () => @bridge.list([]),
              ),
              "map",
              [
                @bridge.value((v_item : @bridge.V) => {
                  @bridge.list([
                    @bridge.get(v_item, "id"),
                    @bridge.get(v_item, "kind"),
                  ])
                }),
              ],
            ),
          ],
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                v_signature,
                @bridge.get(instance_1422, "runtimeKey"),
              ),
            ),
          ) {
          @bridge.put(instance_1422, "runtimeKey", v_signature) |> ignore
          @bridge.put(
            instance_1422,
            "runtimeButtons",
            @bridge.construct(@bridge.global("Map"), []),
          )
          |> ignore
          @bridge.call(
            @bridge.get(instance_1422, "runtime"),
            "replaceChildren",
            [
              @bridge.invoke(v_node.val, [
                @bridge.value("p"),
                @bridge.value("space-runtime-title"),
                @bridge.value("连接对象 · 位置未绑定"),
              ]),
            ],
          )
          |> ignore
          let v_group : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("div"),
            @bridge.value("space-runtime-nodes"),
          ])
          for
            item_14334 in @bridge.entries(
              @bridge.alternative(
                @bridge.get(@bridge.get(instance_1422, "payload"), "nodes"),
                () => @bridge.list([]),
              ),
            ) {
            let v_item : @bridge.V = item_14334
            let v_b : @bridge.V = @bridge.invoke(v_button.val, [
              @bridge.get(v_item, "name"),
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "kind"),
                      @bridge.value("machine"),
                    ),
                  ),
                ) {
                @bridge.value("server")
              } else {
                @bridge.value("network")
              },
              @bridge.value(() => {
                let v_current : @bridge.V = @bridge.call(
                  @bridge.get(@bridge.get(instance_1422, "payload"), "nodes"),
                  "find",
                  [
                    @bridge.value((v_n : @bridge.V) => {
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_n, "id"),
                          @bridge.get(v_item, "id"),
                        ),
                      )
                    }),
                  ],
                )
                if @bridge.truth(@bridge.value(!@bridge.truth(v_current))) {
                  return @bridge.missing
                }
                @bridge.put(instance_1422, "entity", @bridge.null_value)
                |> ignore
                @bridge.call(instance_1422, "clearHighlight", []) |> ignore
                @bridge.call(instance_1422, "emit", [
                  @bridge.object([
                    ("id", @bridge.get(v_current, "id")),
                    ("name", @bridge.get(v_current, "name")),
                    ("detail", @bridge.get(v_current, "state")),
                    ("visit", @bridge.value("")),
                  ]),
                  @bridge.value("runtime"),
                ])
                |> ignore
                @bridge.missing
              }),
            ])
            let v_status : @bridge.V = @bridge.invoke(v_node.val, [
              @bridge.value("small"),
            ])
            @bridge.call(v_b, "append", [v_status]) |> ignore
            @bridge.put(
              @bridge.get(v_b, "dataset"),
              "runtime",
              @bridge.get(v_item, "id"),
            )
            |> ignore
            @bridge.call(@bridge.get(instance_1422, "runtimeButtons"), "set", [
              @bridge.get(v_item, "id"),
              @bridge.object([("button", v_b), ("status", v_status)]),
            ])
            |> ignore
            @bridge.call(v_group, "append", [v_b]) |> ignore
          }
          @bridge.call(@bridge.get(instance_1422, "runtime"), "append", [
            v_group,
          ])
          |> ignore
        }
        for
          item_15011 in @bridge.entries(
            @bridge.alternative(
              @bridge.get(@bridge.get(instance_1422, "payload"), "nodes"),
              () => @bridge.list([]),
            ),
          ) {
          let v_item : @bridge.V = item_15011
          let group_15070 : @bridge.V = @bridge.call(
            @bridge.get(instance_1422, "runtimeButtons"),
            "get",
            [@bridge.get(v_item, "id")],
          )
          let v_b : @bridge.V = @bridge.get(group_15070, "button")
          let v_status : @bridge.V = @bridge.get(group_15070, "status")
          @bridge.put(
            @bridge.call(v_b, "querySelector", [@bridge.value("span")]),
            "textContent",
            @bridge.get(v_item, "name"),
          )
          |> ignore
          @bridge.put(v_b, "title", @bridge.get(v_item, "name")) |> ignore
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-label"),
            @bridge.get(v_item, "name"),
          ])
          |> ignore
          @bridge.put(
            v_status,
            "textContent",
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_item, "kind"),
                    @bridge.value("route"),
                  ),
                ),
              ) {
              @bridge.add(
                @bridge.value("外部服务 · "),
                @bridge.get(v_item, "state"),
              )
            } else {
              @bridge.get(v_item, "state")
            },
          )
          |> ignore
          @bridge.call(v_b, "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.invoke(@bridge.global("String"), [
              @bridge.and_then(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(instance_1422, "payload"),
                          "context",
                        ),
                        "selection",
                      ),
                      "scope",
                    ),
                    @bridge.value("design"),
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_item, "id"),
                      @bridge.get(
                        @bridge.get(instance_1422, "payload"),
                        "selected",
                      ),
                    ),
                  )
                },
              ),
            ]),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "update",
      @bridge.value((v_payload : @bridge.V) => {
        let v_previous : @bridge.V = @bridge.get(instance_1422, "payload")
        @bridge.put(instance_1422, "payload", v_payload) |> ignore
        @bridge.call(instance_1422, "updateRuntime", []) |> ignore
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "current"))),
          ) {
          return @bridge.missing
        }
        let v_key : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.list([
              @bridge.get(v_payload, "title"),
              @bridge.method_if(@bridge.get(v_payload, "slots"), "map", [
                @bridge.value((arg_0 : @bridge.V) => {
                  let group_15674 : @bridge.V = arg_0
                  let _v_actors : @bridge.V = @bridge.get(group_15674, "actors")
                  let v_slot : @bridge.V = @bridge.omit(group_15674, ["actors"])
                  return v_slot
                }),
              ]),
            ]),
          ],
        )
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(instance_1422, "kind"),
                  @bridge.value("indoor"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.equal(
                    v_key,
                    @bridge.get(instance_1422, "geometryKey"),
                  ),
                )
              },
            ),
          ) {
          @bridge.call(instance_1422, "showView", [
            @bridge.value("room"),
            @bridge.value(true),
          ])
          |> ignore
        } else {
          @bridge.call(instance_1422, "addActors", []) |> ignore
          if @bridge.truth(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_previous, "selected"),
                    @bridge.get(v_payload, "selected"),
                  ),
                ),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.get(
                          @bridge.get(v_previous, "context"),
                          "selection",
                        ),
                      ]),
                      @bridge.call(@bridge.global("JSON"), "stringify", [
                        @bridge.get(
                          @bridge.get(v_payload, "context"),
                          "selection",
                        ),
                      ]),
                    ),
                  )
                },
              ),
            ) {
            @bridge.call(instance_1422, "syncSelection", []) |> ignore
          }
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "syncSelection",
      @bridge.value(() => {
        let v_selection : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_id : Ref[@bridge.V] = Ref(@bridge.missing)
        v_selection.val = @bridge.get(
          @bridge.get(@bridge.get(instance_1422, "payload"), "context"),
          "selection",
        )
        v_id.val = if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("indoor"),
              ),
            ),
          ) {
          @bridge.get(@bridge.get(instance_1422, "payload"), "selected")
        } else if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_selection.val, "scope"),
                  @bridge.value("design"),
                ),
              ),
              () => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_selection.val, "view"),
                    @bridge.get(@bridge.get(instance_1422, "state"), "view"),
                  ),
                )
              },
            ),
          ) {
          @bridge.get(v_selection.val, "id")
        } else {
          @bridge.value("")
        }
        @bridge.put(
          instance_1422,
          "entity",
          @bridge.alternative(
            @bridge.call(
              @bridge.get(@bridge.get(instance_1422, "current"), "entities"),
              "find",
              [
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.value(@bridge.equal(@bridge.get(v_e, "id"), v_id.val))
                }),
              ],
            ),
            () => @bridge.null_value,
          ),
        )
        |> ignore
        @bridge.call(instance_1422, "paintSelection", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "selectEntity",
      @bridge.value((v_id : @bridge.V, arg_1 : @bridge.V) => {
        let v_announce : @bridge.V = @bridge.defaulted(arg_1, () => {
          @bridge.value(false)
        })
        let v_entity : @bridge.V = @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "current"), "entities"),
          "find",
          [
            @bridge.value((v_e : @bridge.V) => {
              @bridge.value(@bridge.equal(@bridge.get(v_e, "id"), v_id))
            }),
          ],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_entity))) {
          return @bridge.missing
        }
        @bridge.put(instance_1422, "entity", v_entity) |> ignore
        @bridge.call(instance_1422, "paintSelection", []) |> ignore
        if @bridge.truth(
            @bridge.and_then(v_announce, () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(instance_1422, "kind"),
                  @bridge.value("g3"),
                ),
              )
            }),
          ) {
          @bridge.call(instance_1422, "focusSelected", []) |> ignore
        }
        if @bridge.truth(v_announce) {
          @bridge.call(instance_1422, "emit", [
            v_entity,
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1422, "kind"),
                    @bridge.value("indoor"),
                  ),
                ),
              ) {
              @bridge.value("runtime")
            } else {
              @bridge.value("design")
            },
          ])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "emit",
      @bridge.value((v_entity : @bridge.V, v_scope : @bridge.V) => {
        @bridge.call(instance_1422, "deliver", [
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("key", @bridge.get(instance_1422, "key")),
              ("view", @bridge.get(@bridge.get(instance_1422, "state"), "view")),
              ("id", @bridge.get(v_entity, "id")),
              ("title", @bridge.get(v_entity, "name")),
              (
                "detail",
                @bridge.alternative(@bridge.get(v_entity, "detail"), () => {
                  @bridge.value("")
                }),
              ),
              ("scope", v_scope),
              (
                "visit",
                @bridge.alternative(@bridge.get(v_entity, "visit"), () => {
                  @bridge.value("")
                }),
              ),
            ]),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "emitView",
      @bridge.value(() => {
        @bridge.call(instance_1422, "emit", [
          @bridge.object([
            (
              "id",
              @bridge.add(
                @bridge.value("view:"),
                @bridge.get(@bridge.get(instance_1422, "state"), "view"),
              ),
            ),
            (
              "name",
              @bridge.get(
                v_names.val,
                @bridge.text(
                  @bridge.get(@bridge.get(instance_1422, "state"), "view"),
                ),
              ),
            ),
            ("detail", @bridge.value("")),
          ]),
          @bridge.value("design"),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "clearHighlight",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(@bridge.get(instance_1422, "highlight")),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.call(@bridge.get(instance_1422, "scene"), "remove", [
          @bridge.get(instance_1422, "highlight"),
        ])
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "highlight"), "geometry"),
          "dispose",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "highlight"), "material"),
          "dispose",
          [],
        )
        |> ignore
        @bridge.put(instance_1422, "highlight", @bridge.null_value) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "paintSelection",
      @bridge.value(() => {
        @bridge.call(instance_1422, "clearHighlight", []) |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "selectionBar"),
          "hidden",
          @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "entity"))),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "host"), "dataset"),
          "selected",
          @bridge.alternative(
            @bridge.get(@bridge.get(instance_1422, "entity"), "id"),
            () => @bridge.value(""),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "selectionName"),
          "textContent",
          @bridge.alternative(
            @bridge.get(@bridge.get(instance_1422, "entity"), "name"),
            () => @bridge.value("未选择"),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "focus"),
          "disabled",
          @bridge.alternative(
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "entity"))),
            () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(instance_1422, "camera")),
              )
            },
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "enter"),
          "hidden",
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(instance_1422, "entity"), "visit"),
              ),
            ),
            () => {
              @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "model")))
            },
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.get(@bridge.get(instance_1422, "entity"), "visit"),
          ) {
          let v_label : @bridge.V = @bridge.add(
            @bridge.value("进入"),
            @bridge.get(
              v_names.val,
              @bridge.text(
                @bridge.get(@bridge.get(instance_1422, "entity"), "visit"),
              ),
            ),
          )
          @bridge.put(
            @bridge.get(@bridge.get(instance_1422, "enter"), "lastElementChild"),
            "textContent",
            v_label,
          )
          |> ignore
          @bridge.put(@bridge.get(instance_1422, "enter"), "title", v_label)
          |> ignore
          @bridge.call(@bridge.get(instance_1422, "enter"), "setAttribute", [
            @bridge.value("aria-label"),
            v_label,
          ])
          |> ignore
        }
        @bridge.call(
          @bridge.call(
            @bridge.get(instance_1422, "objectButtons"),
            "querySelectorAll",
            [@bridge.value("button")],
          ),
          "forEach",
          [
            @bridge.value((v_b : @bridge.V) => {
              @bridge.call(v_b, "setAttribute", [
                @bridge.value("aria-pressed"),
                @bridge.invoke(@bridge.global("String"), [
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(@bridge.get(v_b, "dataset"), "entity"),
                      @bridge.get(@bridge.get(instance_1422, "entity"), "id"),
                    ),
                  ),
                ]),
              ])
            }),
          ],
        )
        |> ignore
        for item_17839 in @bridge.entries(@bridge.get(instance_1422, "labels")) {
          let group_17850 : @bridge.V = item_17839
          let v_id : @bridge.V = @bridge.get(group_17850, "0")
          let v_label : @bridge.V = @bridge.get(group_17850, "1")
          @bridge.call(@bridge.get(v_label, "classList"), "toggle", [
            @bridge.value("selected"),
            @bridge.value(
              @bridge.equal(
                v_id,
                @bridge.get(@bridge.get(instance_1422, "entity"), "id"),
              ),
            ),
          ])
          |> ignore
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.get(instance_1422, "entity"), () => {
              @bridge.get(instance_1422, "model")
            }),
          ) {
          let v_group : @bridge.V = @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "model"), "layers"),
            "get",
            [@bridge.get(@bridge.get(instance_1422, "entity"), "id")],
          )
          let mut v_bounds : @bridge.V = if @bridge.truth(v_group) {
            @bridge.call(
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Box3"),
                [],
              ),
              "setFromObject",
              [v_group],
            )
          } else {
            @bridge.null_value
          }
          if @bridge.truth(
              @bridge.get(@bridge.get(instance_1422, "entity"), "bounds"),
            ) {
            let group_18151 : @bridge.V = @bridge.get(
              @bridge.get(instance_1422, "entity"),
              "bounds",
            )
            let v_x0 : @bridge.V = @bridge.get(group_18151, "0")
            let v_z0 : @bridge.V = @bridge.get(group_18151, "1")
            let v_x1 : @bridge.V = @bridge.get(group_18151, "2")
            let v_z1 : @bridge.V = @bridge.get(group_18151, "3")
            ({
              v_bounds = @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Box3"),
                [
                  @bridge.construct(
                    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                    [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_x0) -
                            @bridge.number(@bridge.value(840)),
                          ),
                        ) *
                        @bridge.number(@bridge.value(0.06)),
                      ),
                      @bridge.value(0.05),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_z0) -
                            @bridge.number(@bridge.value(710)),
                          ),
                        ) *
                        @bridge.number(@bridge.value(0.06)),
                      ),
                    ],
                  ),
                  @bridge.construct(
                    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                    [
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_x1) -
                            @bridge.number(@bridge.value(840)),
                          ),
                        ) *
                        @bridge.number(@bridge.value(0.06)),
                      ),
                      @bridge.value(0.12),
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(v_z1) -
                            @bridge.number(@bridge.value(710)),
                          ),
                        ) *
                        @bridge.number(@bridge.value(0.06)),
                      ),
                    ],
                  ),
                ],
              )
              v_bounds
            })
            |> ignore
          }
          if @bridge.truth(
              @bridge.and_then(v_bounds, () => {
                @bridge.value(
                  !@bridge.truth(@bridge.call(v_bounds, "isEmpty", [])),
                )
              }),
            ) {
            @bridge.put(
              instance_1422,
              "highlight",
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Box3Helper"),
                [v_bounds, @bridge.value(4813656)],
              ),
            )
            |> ignore
            @bridge.put(
              @bridge.get(@bridge.get(instance_1422, "highlight"), "material"),
              "depthTest",
              @bridge.value(false),
            )
            |> ignore
            @bridge.put(
              @bridge.get(instance_1422, "highlight"),
              "renderOrder",
              @bridge.value(30),
            )
            |> ignore
            @bridge.call(@bridge.get(instance_1422, "scene"), "add", [
              @bridge.get(instance_1422, "highlight"),
            ])
            |> ignore
          }
        }
        @bridge.call(instance_1422, "invalidate", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "enterSelected",
      @bridge.value(() => {
        let v_visit : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(instance_1422, "entity"), "visit"),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let group_18654 : @bridge.V = @bridge.get(instance_1422, "entity")
        let v_id : @bridge.V = @bridge.get(group_18654, "id")
        v_visit.val = @bridge.get(group_18654, "visit")
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(instance_1422, "state"), "view"),
                @bridge.value("hall"),
              ),
            ),
          ) {
          @bridge.put(@bridge.get(instance_1422, "state"), "rack", v_id)
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(@bridge.get(instance_1422, "state"), "view"),
                @bridge.value("rack"),
              ),
            ),
          ) {
          @bridge.put(@bridge.get(instance_1422, "state"), "slot", v_id)
          |> ignore
        }
        @bridge.call(instance_1422, "showView", [v_visit.val]) |> ignore
        @bridge.call(instance_1422, "emitView", []) |> ignore
        @bridge.call(@bridge.get(instance_1422, "canvas"), "focus", [
          @bridge.object([("preventScroll", @bridge.value(true))]),
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "toolbar"), "scrollIntoView", [
          @bridge.object([
            ("block", @bridge.value("start")),
            ("behavior", @bridge.value("instant")),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "focusSelected",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "entity"))),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("g3"),
              ),
            ),
          ) {
          @bridge.call(instance_1422, "resetCamera", []) |> ignore
        }
        @bridge.call(instance_1422, "frame", [
          @bridge.get(instance_1422, "entity"),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "homeCamera",
      @bridge.value(() => {
        @bridge.call(instance_1422, "resetCamera", []) |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("g3"),
              ),
            ),
          ) {
          @bridge.call(instance_1422, "frame", [
            @bridge.call(
              @bridge.get(@bridge.get(instance_1422, "current"), "entities"),
              "find",
              [
                @bridge.value((v_e : @bridge.V) => {
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_e, "id"),
                      @bridge.value("social"),
                    ),
                  )
                }),
              ],
            ),
          ])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "frame",
      @bridge.value((v_entity : @bridge.V) => {
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_entity)), () => {
              @bridge.value(
                !@bridge.truth(@bridge.get(instance_1422, "camera")),
              )
            }),
          ) {
          return @bridge.missing
        }
        let v_direction : @bridge.V = @bridge.call(
          @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "camera"), "position"),
            "clone",
            [],
          ),
          "sub",
          [@bridge.get(@bridge.get(instance_1422, "controls"), "target")],
        )
        @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "controls"), "target"),
          "fromArray",
          [@bridge.get(v_entity, "position")],
        )
        |> ignore
        @bridge.call(
          @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "camera"), "position"),
            "copy",
            [@bridge.get(@bridge.get(instance_1422, "controls"), "target")],
          ),
          "add",
          [v_direction],
        )
        |> ignore
        if @bridge.truth(
            @bridge.and_then(@bridge.get(v_entity, "bounds"), () => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(instance_1422, "kind"),
                  @bridge.value("g3"),
                ),
              )
            }),
          ) {
          let group_19676 : @bridge.V = @bridge.get(v_entity, "bounds")
          let v_x0 : @bridge.V = @bridge.get(group_19676, "0")
          let v_z0 : @bridge.V = @bridge.get(group_19676, "1")
          let v_x1 : @bridge.V = @bridge.get(group_19676, "2")
          let v_z1 : @bridge.V = @bridge.get(group_19676, "3")
          let v_width : @bridge.V = @bridge.call(
            @bridge.global("Math"),
            "max",
            [
              @bridge.value(18),
              @bridge.value(
                @bridge.number(
                  @bridge.call(@bridge.global("Math"), "hypot", [
                    @bridge.value(@bridge.number(v_x1) - @bridge.number(v_x0)),
                    @bridge.value(@bridge.number(v_z1) - @bridge.number(v_z0)),
                  ]),
                ) *
                @bridge.number(@bridge.value(0.071)),
              ),
            ],
          )
          @bridge.put(
            @bridge.get(instance_1422, "camera"),
            "zoom",
            @bridge.call(@bridge.global("Math"), "min", [
              @bridge.get(@bridge.get(instance_1422, "controls"), "maxZoom"),
              @bridge.value(
                @bridge.number(
                  @bridge.value(
                    @bridge.number(
                      @bridge.get(
                        @bridge.get(
                          @bridge.get(instance_1422, "current"),
                          "study",
                        ),
                        "span",
                      ),
                    ) *
                    @bridge.number(@bridge.value(0.86)),
                  ),
                ) /
                @bridge.number(v_width),
              ),
            ]),
          )
          |> ignore
        } else {
          @bridge.put(
            @bridge.get(instance_1422, "camera"),
            "zoom",
            @bridge.value(1.8),
          )
          |> ignore
        }
        @bridge.call(
          @bridge.get(instance_1422, "camera"),
          "updateProjectionMatrix",
          [],
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "controls"), "update", [])
        |> ignore
        @bridge.call(instance_1422, "invalidate", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "syncOrbit",
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(instance_1422, "controls")) {
          @bridge.put(
            @bridge.get(instance_1422, "controls"),
            "enableRotate",
            @bridge.get(@bridge.get(instance_1422, "state"), "orbit"),
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(instance_1422, "controls"), "mouseButtons"),
            "LEFT",
            if @bridge.truth(
                @bridge.get(@bridge.get(instance_1422, "state"), "orbit"),
              ) {
              @bridge.get(
                @bridge.get(@bridge.get(bindings, "Rend"), "MOUSE"),
                "ROTATE",
              )
            } else {
              @bridge.get(
                @bridge.get(@bridge.get(bindings, "Rend"), "MOUSE"),
                "PAN",
              )
            },
          )
          |> ignore
          @bridge.put(
            @bridge.get(@bridge.get(instance_1422, "controls"), "touches"),
            "ONE",
            if @bridge.truth(
                @bridge.get(@bridge.get(instance_1422, "state"), "orbit"),
              ) {
              @bridge.get(
                @bridge.get(@bridge.get(bindings, "Rend"), "TOUCH"),
                "ROTATE",
              )
            } else {
              @bridge.get(
                @bridge.get(@bridge.get(bindings, "Rend"), "TOUCH"),
                "PAN",
              )
            },
          )
          |> ignore
        }
        @bridge.call(@bridge.get(instance_1422, "orbit"), "setAttribute", [
          @bridge.value("aria-pressed"),
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(@bridge.get(instance_1422, "state"), "orbit"),
          ]),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "orbit"),
          "title",
          if @bridge.truth(
              @bridge.get(@bridge.get(instance_1422, "state"), "orbit"),
            ) {
            @bridge.value("关闭自由环视")
          } else {
            @bridge.value("开启自由环视")
          },
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "resetCamera",
      @bridge.value((arg_0 : @bridge.V) => {
        let v_top : @bridge.V = @bridge.defaulted(arg_0, () => {
          @bridge.value(false)
        })
        let v_span : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "current"))),
          ) {
          return @bridge.missing
        }
        v_span.val = @bridge.get(
          @bridge.get(@bridge.get(instance_1422, "current"), "study"),
          "span",
        )
        @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "controls"), "target"),
          "fromArray",
          [
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1422, "kind"),
                    @bridge.value("g3"),
                  ),
                ),
              ) {
              @bridge.list([
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(0),
              ])
            } else {
              @bridge.get(
                @bridge.get(@bridge.get(instance_1422, "current"), "study"),
                "focus",
              )
            },
          ],
        )
        |> ignore
        let v_offset : @bridge.V = if @bridge.truth(v_top) {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [
              @bridge.value(0),
              @bridge.value(
                @bridge.number(v_span.val) * @bridge.number(@bridge.value(1.5)),
              ),
              @bridge.value(0.001),
            ],
          )
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(
                @bridge.get(instance_1422, "kind"),
                @bridge.value("g3"),
              ),
            ),
          ) {
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
            [@bridge.value(25), @bridge.value(76), @bridge.value(83)],
          )
        } else {
          @bridge.call(
            @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
              [],
            ),
            "fromArray",
            [
              @bridge.get(
                @bridge.get(@bridge.get(instance_1422, "current"), "study"),
                "detail_offset",
              ),
            ],
          )
        }
        @bridge.call(
          @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "camera"), "position"),
            "copy",
            [@bridge.get(@bridge.get(instance_1422, "controls"), "target")],
          ),
          "add",
          [v_offset],
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "camera"),
          "zoom",
          @bridge.value(1),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "camera"),
          "near",
          @bridge.value(
            @bridge.number(v_span.val) / @bridge.number(@bridge.value(10000)),
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "camera"),
          "far",
          @bridge.value(
            @bridge.number(v_span.val) * @bridge.number(@bridge.value(50)),
          ),
        )
        |> ignore
        @bridge.call(
          @bridge.get(instance_1422, "camera"),
          "updateProjectionMatrix",
          [],
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "controls"), "update", [])
        |> ignore
        @bridge.call(instance_1422, "invalidate", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "resize",
      @bridge.value(() => {
        let v_span : Ref[@bridge.V] = Ref(@bridge.missing)
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(
                @bridge.value(
                  !@bridge.truth(@bridge.get(instance_1422, "renderer")),
                ),
                () => {
                  @bridge.value(
                    !@bridge.truth(@bridge.get(instance_1422, "current")),
                  )
                },
              ),
              () => @bridge.get(instance_1422, "disposed"),
            ),
          ) {
          return @bridge.missing
        }
        let v_w : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.get(@bridge.get(instance_1422, "viewport"), "clientWidth"),
          @bridge.value(1),
        ])
        let v_h : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
          @bridge.get(@bridge.get(instance_1422, "viewport"), "clientHeight"),
          @bridge.value(1),
        ])
        let v_aspect : @bridge.V = @bridge.value(
          @bridge.number(v_w) / @bridge.number(v_h),
        )
        v_span.val = @bridge.value(
          @bridge.number(
            @bridge.get(
              @bridge.get(@bridge.get(instance_1422, "current"), "study"),
              "span",
            ),
          ) *
          @bridge.number(
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1422, "kind"),
                    @bridge.value("g3"),
                  ),
                ),
              ) {
              @bridge.value(0.36)
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(@bridge.get(instance_1422, "state"), "view"),
                    @bridge.value("room"),
                  ),
                ),
              ) {
              @bridge.value(0.4)
            } else {
              @bridge.value(0.56)
            },
          ),
        )
        let v_vertical : @bridge.V = @bridge.value(
          @bridge.number(v_span.val) *
          @bridge.number(
            @bridge.call(@bridge.global("Math"), "max", [
              @bridge.value(1),
              @bridge.value(
                @bridge.number(@bridge.value(1.3)) / @bridge.number(v_aspect),
              ),
            ]),
          ),
        )
        @bridge.call(@bridge.global("Object"), "assign", [
          @bridge.get(instance_1422, "camera"),
          @bridge.object([
            (
              "left",
              @bridge.value(
                @bridge.number(@bridge.value(-@bridge.number(v_vertical))) *
                @bridge.number(v_aspect),
              ),
            ),
            (
              "right",
              @bridge.value(
                @bridge.number(v_vertical) * @bridge.number(v_aspect),
              ),
            ),
            ("top", v_vertical),
            ("bottom", @bridge.value(-@bridge.number(v_vertical))),
          ]),
        ])
        |> ignore
        @bridge.call(
          @bridge.get(instance_1422, "camera"),
          "updateProjectionMatrix",
          [],
        )
        |> ignore
        @bridge.invoke(@bridge.get(bindings, "resizeScene"), [
          @bridge.get(instance_1422, "renderer"),
          v_w,
          v_h,
          @bridge.value(1.5),
        ])
        |> ignore
        @bridge.call(instance_1422, "invalidate", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "applyLayers",
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(instance_1422, "renderer")) {
          @bridge.put(
            @bridge.get(@bridge.get(instance_1422, "renderer"), "shadowMap"),
            "needsUpdate",
            @bridge.value(true),
          )
          |> ignore
        }
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "model"))),
          ) {
          return @bridge.missing
        }
        for
          item_21678 in @bridge.entries(
            @bridge.list([
              @bridge.value("shell"),
              @bridge.value("walls"),
              @bridge.value("lid"),
            ]),
          ) {
          let v_id : @bridge.V = item_21678
          let v_layer : @bridge.V = @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "model"), "layers"),
            "get",
            [v_id],
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_layer))) {
            continue
          }
          if @bridge.truth(
              @bridge.and_then(
                @bridge.value(@bridge.equal(v_id, @bridge.value("walls"))),
                () => {
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(instance_1422, "kind"),
                      @bridge.value("compute"),
                    ),
                  )
                },
              ),
            ) {
            @bridge.put(
              @bridge.get(v_layer, "scale"),
              "y",
              if @bridge.truth(@bridge.get(instance_1422, "cutaway")) {
                @bridge.value(0.4)
              } else {
                @bridge.value(1)
              },
            )
            |> ignore
          } else {
            @bridge.put(
              v_layer,
              "visible",
              @bridge.value(
                !@bridge.truth(@bridge.get(instance_1422, "cutaway")),
              ),
            )
            |> ignore
          }
        }
        let v_ceiling : @bridge.V = @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "model"), "layers"),
          "get",
          [@bridge.value("ceiling")],
        )
        if @bridge.truth(v_ceiling) {
          @bridge.put(
            v_ceiling,
            "visible",
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "cutaway"))),
          )
          |> ignore
        }
        let v_sink : @bridge.V = @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "model"), "layers"),
          "get",
          [@bridge.value("heatsink")],
        )
        if @bridge.truth(v_sink) {
          @bridge.put(
            @bridge.get(v_sink, "position"),
            "y",
            @bridge.value(
              @bridge.number(
                @bridge.value(
                  @bridge.number(
                    @bridge.invoke(@bridge.global("Number"), [
                      @bridge.get(
                        @bridge.get(instance_1422, "explode"),
                        "value",
                      ),
                    ]),
                  ) /
                  @bridge.number(@bridge.value(100)),
                ),
              ) *
              @bridge.number(@bridge.value(0.12)),
            ),
          )
          |> ignore
        }
        @bridge.call(instance_1422, "paintSelection", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "setFamily",
      @bridge.value((v_id : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "flows"))),
          ) {
          return @bridge.missing
        }
        @bridge.put(instance_1422, "family", v_id) |> ignore
        @bridge.call(
          @bridge.get(instance_1422, "flowSelect"),
          "replaceChildren",
          [],
        )
        |> ignore
        for
          item_22286 in @bridge.entries(
            @bridge.call(
              @bridge.get(@bridge.get(instance_1422, "current"), "flows"),
              "filter",
              [
                @bridge.value((v_f : @bridge.V) => {
                  @bridge.alternative(
                    @bridge.value(
                      @bridge.equal(@bridge.get(v_f, "family"), v_id),
                    ),
                    () => {
                      @bridge.and_then(
                        @bridge.value(
                          @bridge.equal(v_id, @bridge.value("cooling")),
                        ),
                        () => {
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_f, "family"),
                              @bridge.value("heat"),
                            ),
                          )
                        },
                      )
                    },
                  )
                }),
              ],
            ),
          ) {
          let v_flow : @bridge.V = item_22286
          let v_option : @bridge.V = @bridge.invoke(v_node.val, [
            @bridge.value("option"),
            @bridge.value(""),
            @bridge.get(v_flow, "title"),
          ])
          @bridge.put(v_option, "value", @bridge.get(v_flow, "id")) |> ignore
          @bridge.call(@bridge.get(instance_1422, "flowSelect"), "append", [
            v_option,
          ])
          |> ignore
        }
        @bridge.call(@bridge.get(instance_1422, "flowButtons"), "forEach", [
          @bridge.value((v_b : @bridge.V, v_key : @bridge.V) => {
            @bridge.call(v_b, "setAttribute", [
              @bridge.value("aria-pressed"),
              @bridge.invoke(@bridge.global("String"), [
                @bridge.value(@bridge.equal(v_key, v_id)),
              ]),
            ])
          }),
        ])
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "flowSelect"),
          "hidden",
          @bridge.value(@bridge.equal(v_id, @bridge.value("none"))),
        )
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "play"),
          "disabled",
          @bridge.alternative(
            @bridge.value(@bridge.equal(v_id, @bridge.value("none"))),
            () => @bridge.get(@bridge.get(instance_1422, "reduced"), "matches"),
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(@bridge.equal(v_id, @bridge.value("none"))),
          ) {
          @bridge.put(instance_1422, "playing", @bridge.value(false)) |> ignore
          @bridge.call(@bridge.get(instance_1422, "play"), "setAttribute", [
            @bridge.value("aria-pressed"),
            @bridge.value("false"),
          ])
          |> ignore
          @bridge.call(@bridge.get(instance_1422, "play"), "replaceChildren", [
            @bridge.invoke(@bridge.get(bindings, "viewerIcon"), [
              @bridge.value("play"),
            ]),
            @bridge.invoke(v_node.val, [
              @bridge.value("span"),
              @bridge.value(""),
              @bridge.value("播放流动示意"),
            ]),
          ])
          |> ignore
          @bridge.call(@bridge.get(instance_1422, "play"), "setAttribute", [
            @bridge.value("aria-label"),
            @bridge.value("播放流动示意"),
          ])
          |> ignore
          @bridge.put(
            @bridge.get(instance_1422, "play"),
            "title",
            @bridge.value("播放流动示意"),
          )
          |> ignore
        }
        @bridge.call(instance_1422, "selectFlow", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "selectFlow",
      @bridge.value(() => {
        let v_flow : @bridge.V = @bridge.call(
          @bridge.get(@bridge.get(instance_1422, "current"), "flows"),
          "find",
          [
            @bridge.value((v_f : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_f, "id"),
                  @bridge.get(@bridge.get(instance_1422, "flowSelect"), "value"),
                ),
              )
            }),
          ],
        )
        @bridge.put(
          @bridge.get(instance_1422, "flowDetail"),
          "textContent",
          @bridge.alternative(@bridge.get(v_flow, "detail"), () => {
            @bridge.value("")
          }),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "flows"), "set", [
          @bridge.get(instance_1422, "family"),
          @bridge.alternative(@bridge.get(v_flow, "id"), () => @bridge.value("")),
        ])
        |> ignore
        @bridge.call(instance_1422, "invalidate", []) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "addActors",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.value(
                !@bridge.equal(
                  @bridge.get(instance_1422, "kind"),
                  @bridge.value("indoor"),
                ),
              ),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(instance_1422, "model")),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        let v_key : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "stringify",
          [
            @bridge.method_if(
              @bridge.get(@bridge.get(instance_1422, "payload"), "slots"),
              "map",
              [
                @bridge.value((v_s : @bridge.V) => {
                  @bridge.list([
                    @bridge.get(v_s, "id"),
                    @bridge.get(v_s, "actors"),
                  ])
                }),
              ],
            ),
          ],
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_key, @bridge.get(instance_1422, "actorKey")),
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(instance_1422, "actorKey", v_key) |> ignore
        @bridge.call(instance_1422, "clearActors", []) |> ignore
        @bridge.put(
          instance_1422,
          "actors",
          @bridge.construct(
            @bridge.get(@bridge.get(bindings, "Rend"), "Group"),
            [],
          ),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "scene"), "add", [
          @bridge.get(instance_1422, "actors"),
        ])
        |> ignore
        for
          item_23521 in @bridge.entries(
            @bridge.alternative(
              @bridge.get(@bridge.get(instance_1422, "payload"), "slots"),
              () => @bridge.list([]),
            ),
          ) {
          let v_slot : @bridge.V = item_23521
          let v_entity : @bridge.V = @bridge.call(
            @bridge.get(@bridge.get(instance_1422, "current"), "entities"),
            "find",
            [
              @bridge.value((v_e : @bridge.V) => {
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_e, "id"),
                    @bridge.get(v_slot, "id"),
                  ),
                )
              }),
            ],
          )
          if @bridge.truth(@bridge.value(!@bridge.truth(v_entity))) {
            continue
          }
          for
            item_23669 in @bridge.entries(
              @bridge.call(
                @bridge.call(
                  @bridge.alternative(@bridge.get(v_slot, "actors"), () => {
                    @bridge.list([])
                  }),
                  "slice",
                  [@bridge.value(0), @bridge.value(8)],
                ),
                "entries",
                [],
              ),
            ) {
            let group_23680 : @bridge.V = item_23669
            let v_i : @bridge.V = @bridge.get(group_23680, "0")
            let v_actor : @bridge.V = @bridge.get(group_23680, "1")
            let v_sprite : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_texture : @bridge.V = @bridge.call(
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "TextureLoader"),
                [],
              ),
              "load",
              [
                @bridge.get(v_actor, "sprite"),
                @bridge.value(() => {
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(instance_1422, "disposed")),
                      ),
                    ) {
                    @bridge.call(instance_1422, "invalidate", []) |> ignore
                  }
                  @bridge.missing
                }),
              ],
            )
            @bridge.put(
              v_texture,
              "colorSpace",
              @bridge.get(@bridge.get(bindings, "Rend"), "SRGBColorSpace"),
            )
            |> ignore
            @bridge.call(@bridge.get(instance_1422, "textures"), "push", [
              v_texture,
            ])
            |> ignore
            let v_material : @bridge.V = @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "SpriteMaterial"),
              [
                @bridge.object([
                  ("map", v_texture),
                  ("transparent", @bridge.value(true)),
                  ("depthTest", @bridge.value(true)),
                ]),
              ],
            )
            @bridge.call(@bridge.get(instance_1422, "actorMaterials"), "push", [
              v_material,
            ])
            |> ignore
            v_sprite.val = @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Sprite"),
              [v_material],
            )
            @bridge.call(@bridge.get(v_sprite.val, "scale"), "set", [
              @bridge.value(1.3),
              @bridge.value(1.65),
              @bridge.value(1),
            ])
            |> ignore
            @bridge.call(@bridge.get(v_sprite.val, "position"), "set", [
              @bridge.add(
                @bridge.get(
                  @bridge.get(v_entity, "position"),
                  @bridge.text(@bridge.value(0)),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(v_i) % @bridge.number(@bridge.value(4)),
                        ),
                      ) -
                      @bridge.number(@bridge.value(1.5)),
                    ),
                  ) *
                  @bridge.number(@bridge.value(0.65)),
                ),
              ),
              @bridge.value(0.85),
              @bridge.add(
                @bridge.add(
                  @bridge.get(
                    @bridge.get(v_entity, "position"),
                    @bridge.text(@bridge.value(2)),
                  ),
                  @bridge.value(1.2),
                ),
                @bridge.value(
                  @bridge.number(
                    @bridge.call(@bridge.global("Math"), "floor", [
                      @bridge.value(
                        @bridge.number(v_i) / @bridge.number(@bridge.value(4)),
                      ),
                    ]),
                  ) *
                  @bridge.number(@bridge.value(0.55)),
                ),
              ),
            ])
            |> ignore
            @bridge.put(
              @bridge.get(v_sprite.val, "userData"),
              "slot",
              @bridge.get(v_slot, "id"),
            )
            |> ignore
            @bridge.call(@bridge.get(instance_1422, "actors"), "add", [
              v_sprite.val,
            ])
            |> ignore
          }
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "clearActors",
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(instance_1422, "actors")) {
          @bridge.call(@bridge.get(instance_1422, "scene"), "remove", [
            @bridge.get(instance_1422, "actors"),
          ])
          |> ignore
        }
        @bridge.call(@bridge.get(instance_1422, "textures"), "forEach", [
          @bridge.value((v_t : @bridge.V) => @bridge.call(v_t, "dispose", [])),
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "actorMaterials"), "forEach", [
          @bridge.value((v_m : @bridge.V) => @bridge.call(v_m, "dispose", [])),
        ])
        |> ignore
        @bridge.put(instance_1422, "textures", @bridge.list([])) |> ignore
        @bridge.put(instance_1422, "actorMaterials", @bridge.list([])) |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "bindPicking",
      @bridge.value(() => {
        let v_signal : Ref[@bridge.V] = Ref(@bridge.missing)
        v_signal.val = @bridge.get(
          @bridge.get(instance_1422, "events"),
          "signal",
        )
        let mut v_start : @bridge.V = @bridge.missing
        @bridge.call(@bridge.get(instance_1422, "canvas"), "addEventListener", [
          @bridge.value("pointerdown"),
          @bridge.value((v_event : @bridge.V) => {
            ({
              v_start = @bridge.list([
                @bridge.get(v_event, "clientX"),
                @bridge.get(v_event, "clientY"),
              ])
              v_start
            })
            |> ignore
            @bridge.missing
          }),
          @bridge.object([("signal", v_signal.val)]),
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "canvas"), "addEventListener", [
          @bridge.value("pointerup"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(@bridge.value(!@bridge.truth(v_start)), () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_event, "button"),
                        @bridge.value(0),
                      ),
                    )
                  }),
                  () => {
                    @bridge.value(
                      @bridge.compare(
                        @bridge.call(@bridge.global("Math"), "hypot", [
                          @bridge.value(
                            @bridge.number(@bridge.get(v_event, "clientX")) -
                            @bridge.number(
                              @bridge.get(
                                v_start,
                                @bridge.text(@bridge.value(0)),
                              ),
                            ),
                          ),
                          @bridge.value(
                            @bridge.number(@bridge.get(v_event, "clientY")) -
                            @bridge.number(
                              @bridge.get(
                                v_start,
                                @bridge.text(@bridge.value(1)),
                              ),
                            ),
                          ),
                        ]),
                        @bridge.value(5),
                        ">",
                      ),
                    )
                  },
                ),
              ) {
              return @bridge.missing
            }
            let v_bounds : @bridge.V = @bridge.call(
              @bridge.get(instance_1422, "canvas"),
              "getBoundingClientRect",
              [],
            )
            let v_ray : @bridge.V = @bridge.construct(
              @bridge.get(@bridge.get(bindings, "Rend"), "Raycaster"),
              [],
            )
            @bridge.call(v_ray, "setFromCamera", [
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector2"),
                [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.get(v_event, "clientX")) -
                                @bridge.number(@bridge.get(v_bounds, "left")),
                              ),
                            ) /
                            @bridge.number(@bridge.get(v_bounds, "width")),
                          ),
                        ) *
                        @bridge.number(@bridge.value(2)),
                      ),
                    ) -
                    @bridge.number(@bridge.value(1)),
                  ),
                  @bridge.add(
                    @bridge.value(
                      @bridge.number(
                        @bridge.value(
                          @bridge.number(
                            @bridge.value(
                              -@bridge.number(
                                @bridge.value(
                                  @bridge.number(
                                    @bridge.get(v_event, "clientY"),
                                  ) -
                                  @bridge.number(@bridge.get(v_bounds, "top")),
                                ),
                              ),
                            ),
                          ) /
                          @bridge.number(@bridge.get(v_bounds, "height")),
                        ),
                      ) *
                      @bridge.number(@bridge.value(2)),
                    ),
                    @bridge.value(1),
                  ),
                ],
              ),
              @bridge.get(instance_1422, "camera"),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1422, "kind"),
                    @bridge.value("g3"),
                  ),
                ),
              ) {
              let v_point : @bridge.V = @bridge.call(
                @bridge.get(v_ray, "ray"),
                "intersectPlane",
                [
                  @bridge.construct(
                    @bridge.get(@bridge.get(bindings, "Rend"), "Plane"),
                    [
                      @bridge.construct(
                        @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                        [@bridge.value(0), @bridge.value(1), @bridge.value(0)],
                      ),
                      @bridge.value(0),
                    ],
                  ),
                  @bridge.construct(
                    @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                    [],
                  ),
                ],
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_point))) {
                return @bridge.missing
              }
              let v_entity : @bridge.V = @bridge.call(
                @bridge.get(@bridge.get(instance_1422, "current"), "entities"),
                "find",
                [
                  @bridge.value((v_e : @bridge.V) => {
                    let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
                    let v_z : Ref[@bridge.V] = Ref(@bridge.missing)
                    let group_25380 : @bridge.V = @bridge.get(v_e, "bounds")
                    let v_x0 : @bridge.V = @bridge.get(group_25380, "0")
                    let v_z0 : @bridge.V = @bridge.get(group_25380, "1")
                    let v_x1 : @bridge.V = @bridge.get(group_25380, "2")
                    let v_z1 : @bridge.V = @bridge.get(group_25380, "3")
                    v_x.val = @bridge.add(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_point, "x")) /
                        @bridge.number(@bridge.value(0.06)),
                      ),
                      @bridge.value(840),
                    )
                    v_z.val = @bridge.add(
                      @bridge.value(
                        @bridge.number(@bridge.get(v_point, "z")) /
                        @bridge.number(@bridge.value(0.06)),
                      ),
                      @bridge.value(710),
                    )
                    return @bridge.and_then(
                      @bridge.and_then(
                        @bridge.and_then(
                          @bridge.value(@bridge.compare(v_x.val, v_x0, ">=")),
                          () => {
                            @bridge.value(@bridge.compare(v_x.val, v_x1, "<="))
                          },
                        ),
                        () => {
                          @bridge.value(@bridge.compare(v_z.val, v_z0, ">="))
                        },
                      ),
                      () => @bridge.value(@bridge.compare(v_z.val, v_z1, "<=")),
                    )
                  }),
                ],
              )
              if @bridge.truth(v_entity) {
                @bridge.call(instance_1422, "selectEntity", [
                  @bridge.get(v_entity, "id"),
                  @bridge.value(true),
                ])
                |> ignore
              }
              return @bridge.missing
            }
            for
              item_25588 in @bridge.entries(
                @bridge.call(v_ray, "intersectObject", [
                  @bridge.get(@bridge.get(instance_1422, "model"), "root"),
                  @bridge.value(true),
                ]),
              ) {
              let v_hit : @bridge.V = item_25588
              let mut v_id : @bridge.V = @bridge.get(
                @bridge.get(
                  @bridge.get(@bridge.get(v_hit, "object"), "userData"),
                  "entities",
                ),
                @bridge.text(@bridge.get(v_hit, "instanceId")),
              )
              let mut v_visible : @bridge.V = @bridge.value(true)
              {
                let mut v_object : @bridge.V = @bridge.get(v_hit, "object")
                let mut first_25740 = true
                while true {
                  if first_25740 {
                    first_25740 = false
                  } else {
                    ({
                      v_object = @bridge.get(v_object, "parent")
                      v_object
                    })
                    |> ignore
                  }
                  if !@bridge.truth(v_object) {
                    break
                  }
                  if @bridge.truth(
                      @bridge.value(
                        !@bridge.truth(@bridge.get(v_object, "visible")),
                      ),
                    ) {
                    ({
                      v_visible = @bridge.value(false)
                      v_visible
                    })
                    |> ignore
                  }
                  if @bridge.truth(
                      @bridge.call(
                        @bridge.get(
                          @bridge.get(instance_1422, "current"),
                          "entities",
                        ),
                        "some",
                        [
                          @bridge.value((v_e : @bridge.V) => {
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_e, "id"),
                                @bridge.get(v_object, "name"),
                              ),
                            )
                          }),
                        ],
                      ),
                    ) {
                    ({
                      v_id = @bridge.get(v_object, "name")
                      v_id
                    })
                    |> ignore
                  }
                }
              }
              if @bridge.truth(
                  @bridge.and_then(v_visible, () => {
                    @bridge.call(
                      @bridge.get(
                        @bridge.get(instance_1422, "current"),
                        "entities",
                      ),
                      "some",
                      [
                        @bridge.value((v_e : @bridge.V) => {
                          @bridge.value(
                            @bridge.equal(@bridge.get(v_e, "id"), v_id),
                          )
                        }),
                      ],
                    )
                  }),
                ) {
                @bridge.call(instance_1422, "selectEntity", [
                  v_id,
                  @bridge.value(true),
                ])
                |> ignore
                break
              }
            }
            @bridge.missing
          }),
          @bridge.object([("signal", v_signal.val)]),
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "canvas"), "addEventListener", [
          @bridge.value("keydown"),
          @bridge.value((v_event : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Home"),
                  ),
                ),
              ) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
              @bridge.call(instance_1422, "resetCamera", []) |> ignore
              return @bridge.missing
            }
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_event, "key"),
                    @bridge.value("Enter"),
                  ),
                ),
              ) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
              @bridge.call(instance_1422, "enterSelected", []) |> ignore
              return @bridge.missing
            }
            let v_directions : @bridge.V = @bridge.object([
              (
                "ArrowLeft",
                @bridge.list([
                  @bridge.value(-@bridge.number(@bridge.value(0.12))),
                  @bridge.value(0),
                ]),
              ),
              (
                "ArrowRight",
                @bridge.list([@bridge.value(0.12), @bridge.value(0)]),
              ),
              (
                "ArrowUp",
                @bridge.list([
                  @bridge.value(0),
                  @bridge.value(-@bridge.number(@bridge.value(0.1))),
                ]),
              ),
              (
                "ArrowDown",
                @bridge.list([@bridge.value(0), @bridge.value(0.1)]),
              ),
            ])
            if @bridge.truth(
                @bridge.get(
                  v_directions,
                  @bridge.text(@bridge.get(v_event, "key")),
                ),
              ) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
              let v_spherical : @bridge.V = @bridge.call(
                @bridge.construct(
                  @bridge.get(@bridge.get(bindings, "Rend"), "Spherical"),
                  [],
                ),
                "setFromVector3",
                [
                  @bridge.call(
                    @bridge.call(
                      @bridge.get(
                        @bridge.get(instance_1422, "camera"),
                        "position",
                      ),
                      "clone",
                      [],
                    ),
                    "sub",
                    [
                      @bridge.get(
                        @bridge.get(instance_1422, "controls"),
                        "target",
                      ),
                    ],
                  ),
                ],
              )
              @bridge.put(
                v_spherical,
                "theta",
                @bridge.add(
                  @bridge.get(v_spherical, "theta"),
                  @bridge.get(
                    @bridge.get(
                      v_directions,
                      @bridge.text(@bridge.get(v_event, "key")),
                    ),
                    @bridge.text(@bridge.value(0)),
                  ),
                ),
              )
              |> ignore
              @bridge.put(
                v_spherical,
                "phi",
                @bridge.call(
                  @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                  "clamp",
                  [
                    @bridge.add(
                      @bridge.get(v_spherical, "phi"),
                      @bridge.get(
                        @bridge.get(
                          v_directions,
                          @bridge.text(@bridge.get(v_event, "key")),
                        ),
                        @bridge.text(@bridge.value(1)),
                      ),
                    ),
                    @bridge.value(0.02),
                    @bridge.value(
                      @bridge.number(@bridge.get(@bridge.global("Math"), "PI")) -
                      @bridge.number(@bridge.value(0.02)),
                    ),
                  ],
                ),
              )
              |> ignore
              @bridge.call(
                @bridge.call(
                  @bridge.get(@bridge.get(instance_1422, "camera"), "position"),
                  "copy",
                  [
                    @bridge.get(
                      @bridge.get(instance_1422, "controls"),
                      "target",
                    ),
                  ],
                ),
                "add",
                [
                  @bridge.call(
                    @bridge.construct(
                      @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                      [],
                    ),
                    "setFromSpherical",
                    [v_spherical],
                  ),
                ],
              )
              |> ignore
            }
            if @bridge.truth(
                @bridge.call(
                  @bridge.list([
                    @bridge.value("+"),
                    @bridge.value("="),
                    @bridge.value("-"),
                  ]),
                  "includes",
                  [@bridge.get(v_event, "key")],
                ),
              ) {
              @bridge.call(v_event, "preventDefault", []) |> ignore
              @bridge.put(
                @bridge.get(instance_1422, "camera"),
                "zoom",
                @bridge.call(
                  @bridge.get(@bridge.get(bindings, "Rend"), "MathUtils"),
                  "clamp",
                  [
                    @bridge.value(
                      @bridge.number(
                        @bridge.get(
                          @bridge.get(instance_1422, "camera"),
                          "zoom",
                        ),
                      ) *
                      @bridge.number(
                        if @bridge.truth(
                            @bridge.value(
                              @bridge.equal(
                                @bridge.get(v_event, "key"),
                                @bridge.value("-"),
                              ),
                            ),
                          ) {
                          @bridge.value(0.87)
                        } else {
                          @bridge.value(1.15)
                        },
                      ),
                    ),
                    @bridge.value(0.4),
                    @bridge.value(12),
                  ],
                ),
              )
              |> ignore
              @bridge.call(
                @bridge.get(instance_1422, "camera"),
                "updateProjectionMatrix",
                [],
              )
              |> ignore
            }
            @bridge.call(@bridge.get(instance_1422, "controls"), "update", [])
            |> ignore
            @bridge.call(instance_1422, "invalidate", []) |> ignore
            @bridge.missing
          }),
          @bridge.object([("signal", v_signal.val)]),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "invalidate",
      @bridge.value(() => {
        if @bridge.truth(
            @bridge.alternative(
              @bridge.alternative(@bridge.get(instance_1422, "disposed"), () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(instance_1422, "renderer")),
                )
              }),
              () => {
                @bridge.value(
                  !@bridge.truth(@bridge.get(instance_1422, "current")),
                )
              },
            ),
          ) {
          return @bridge.missing
        }
        @bridge.put(instance_1422, "dirty", @bridge.value(2)) |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "raf"))),
              () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.get(@bridge.global("document"), "hidden"),
                  ),
                )
              },
            ),
          ) {
          @bridge.put(
            instance_1422,
            "raf",
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [
              @bridge.value((v_time : @bridge.V) => {
                @bridge.call(instance_1422, "render", [v_time])
              }),
            ]),
          )
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "render",
      @bridge.value((v_time : @bridge.V) => {
        let v_entities : Ref[@bridge.V] = Ref(@bridge.missing)
        @bridge.put(instance_1422, "raf", @bridge.value(0)) |> ignore
        if @bridge.truth(
            @bridge.alternative(@bridge.get(instance_1422, "disposed"), () => {
              @bridge.get(@bridge.global("document"), "hidden")
            }),
          ) {
          return @bridge.missing
        }
        if @bridge.truth(
            @bridge.and_then(@bridge.get(instance_1422, "playing"), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.get(@bridge.get(instance_1422, "reduced"), "matches"),
                ),
              )
            }),
          ) {
          @bridge.put(
            instance_1422,
            "time",
            @bridge.add(
              @bridge.get(instance_1422, "time"),
              if @bridge.truth(@bridge.get(instance_1422, "frameTime")) {
                @bridge.call(@bridge.global("Math"), "min", [
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(v_time) -
                        @bridge.number(@bridge.get(instance_1422, "frameTime")),
                      ),
                    ) /
                    @bridge.number(@bridge.value(1000)),
                  ),
                  @bridge.value(0.05),
                ])
              } else {
                @bridge.value(0)
              },
            ),
          )
          |> ignore
        }
        @bridge.put(instance_1422, "frameTime", v_time) |> ignore
        @bridge.call(@bridge.get(instance_1422, "controls"), "update", [])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "flows"), "tick", [
          @bridge.get(instance_1422, "time"),
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "renderer"), "render", [
          @bridge.get(instance_1422, "scene"),
          @bridge.get(instance_1422, "camera"),
        ])
        |> ignore
        let v_w : @bridge.V = @bridge.get(
          @bridge.get(instance_1422, "viewport"),
          "clientWidth",
        )
        let v_h : @bridge.V = @bridge.get(
          @bridge.get(instance_1422, "viewport"),
          "clientHeight",
        )
        let v_boxes : @bridge.V = @bridge.list([])
        v_entities.val = @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.get(@bridge.get(instance_1422, "current"), "entities"),
              ]),
            ]),
          ),
          "sort",
          [
            @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
              @bridge.value(
                @bridge.number(
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_b, "id"),
                        @bridge.get(@bridge.get(instance_1422, "entity"), "id"),
                      ),
                    ),
                  ]),
                ) -
                @bridge.number(
                  @bridge.invoke(@bridge.global("Number"), [
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_a, "id"),
                        @bridge.get(@bridge.get(instance_1422, "entity"), "id"),
                      ),
                    ),
                  ]),
                ),
              )
            }),
          ],
        )
        for item_27903 in @bridge.entries(v_entities.val) {
          let v_entity : @bridge.V = item_27903
          let v_x : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_y : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_label : @bridge.V = @bridge.call(
            @bridge.get(instance_1422, "labels"),
            "get",
            [@bridge.get(v_entity, "id")],
          )
          let v_point : @bridge.V = @bridge.call(
            @bridge.call(
              @bridge.construct(
                @bridge.get(@bridge.get(bindings, "Rend"), "Vector3"),
                [],
              ),
              "fromArray",
              [@bridge.get(v_entity, "position")],
            ),
            "project",
            [@bridge.get(instance_1422, "camera")],
          )
          v_x.val = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(@bridge.get(v_point, "x")) *
                  @bridge.number(@bridge.value(0.5)),
                ),
                @bridge.value(0.5),
              ),
            ) *
            @bridge.number(v_w),
          )
          v_y.val = @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(
                    @bridge.value(-@bridge.number(@bridge.get(v_point, "y"))),
                  ) *
                  @bridge.number(@bridge.value(0.5)),
                ),
                @bridge.value(0.5),
              ),
            ) *
            @bridge.number(v_h),
          )
          let v_box : @bridge.V = @bridge.object([
            ("x", v_x.val),
            ("y", v_y.val),
          ])
          let v_overlaps : @bridge.V = @bridge.call(v_boxes, "some", [
            @bridge.value((v_b : @bridge.V) => {
              @bridge.and_then(
                @bridge.value(
                  @bridge.compare(
                    @bridge.call(@bridge.global("Math"), "abs", [
                      @bridge.value(
                        @bridge.number(@bridge.get(v_b, "x")) -
                        @bridge.number(v_x.val),
                      ),
                    ]),
                    @bridge.value(125),
                    "<",
                  ),
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      @bridge.call(@bridge.global("Math"), "abs", [
                        @bridge.value(
                          @bridge.number(@bridge.get(v_b, "y")) -
                          @bridge.number(v_y.val),
                        ),
                      ]),
                      @bridge.value(40),
                      "<",
                    ),
                  )
                },
              )
            }),
          ])
          @bridge.put(
            v_label,
            "hidden",
            @bridge.alternative(
              @bridge.alternative(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.alternative(
                                @bridge.get(instance_1422, "showLabels"),
                                () => {
                                  @bridge.value(
                                    @bridge.equal(
                                      @bridge.get(v_entity, "id"),
                                      @bridge.get(
                                        @bridge.get(instance_1422, "entity"),
                                        "id",
                                      ),
                                    ),
                                  )
                                },
                              ),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              @bridge.compare(
                                @bridge.get(v_point, "z"),
                                @bridge.value(1),
                                ">",
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            @bridge.compare(
                              @bridge.get(v_point, "z"),
                              @bridge.value(-@bridge.number(@bridge.value(1))),
                              "<",
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(v_x.val, @bridge.value(65), "<"),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          v_x.val,
                          @bridge.value(
                            @bridge.number(v_w) -
                            @bridge.number(@bridge.value(65)),
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      @bridge.compare(v_y.val, @bridge.value(60), "<"),
                    )
                  },
                ),
                () => {
                  @bridge.value(
                    @bridge.compare(
                      v_y.val,
                      @bridge.value(
                        @bridge.number(v_h) - @bridge.number(@bridge.value(30)),
                      ),
                      ">",
                    ),
                  )
                },
              ),
              () => v_overlaps,
            ),
          )
          |> ignore
          if @bridge.truth(
              @bridge.value(!@bridge.truth(@bridge.get(v_label, "hidden"))),
            ) {
            @bridge.call(v_boxes, "push", [v_box]) |> ignore
          }
          @bridge.put(
            @bridge.get(v_label, "style"),
            "left",
            @bridge.add(v_x.val, @bridge.value("px")),
          )
          |> ignore
          @bridge.put(
            @bridge.get(v_label, "style"),
            "top",
            @bridge.add(v_y.val, @bridge.value("px")),
          )
          |> ignore
        }
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "host"), "dataset"),
          "drawCalls",
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(instance_1422, "renderer"), "info"),
              "render",
            ),
            "calls",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "host"), "dataset"),
          "parts",
          @bridge.get(
            @bridge.get(
              @bridge.get(@bridge.get(instance_1422, "current"), "study"),
              "parts",
            ),
            "length",
          ),
        )
        |> ignore
        @bridge.put(
          @bridge.get(@bridge.get(instance_1422, "host"), "dataset"),
          "camera",
          @bridge.call(
            @bridge.call(
              @bridge.call(
                @bridge.get(@bridge.get(instance_1422, "camera"), "position"),
                "toArray",
                [],
              ),
              "map",
              [
                @bridge.value((v_n : @bridge.V) => {
                  @bridge.call(v_n, "toFixed", [@bridge.value(3)])
                }),
              ],
            ),
            "join",
            [@bridge.value(",")],
          ),
        )
        |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.alternative(
                @bridge.value(
                  @bridge.compare(
                    @bridge.put(
                      instance_1422,
                      "dirty",
                      @bridge.value(
                        @bridge.number(@bridge.get(instance_1422, "dirty")) -
                        @bridge.number(@bridge.value(1)),
                      ),
                    ),
                    @bridge.value(0),
                    ">",
                  ),
                ),
                () => {
                  @bridge.and_then(
                    @bridge.and_then(@bridge.get(instance_1422, "playing"), () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(instance_1422, "family"),
                          @bridge.value("none"),
                        ),
                      )
                    }),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.get(
                            @bridge.get(instance_1422, "reduced"),
                            "matches",
                          ),
                        ),
                      )
                    },
                  )
                },
              ),
              () => {
                @bridge.value(!@bridge.truth(@bridge.get(instance_1422, "raf")))
              },
            ),
          ) {
          @bridge.put(
            instance_1422,
            "raf",
            @bridge.invoke(@bridge.global("requestAnimationFrame"), [
              @bridge.value((v_t : @bridge.V) => {
                @bridge.call(instance_1422, "render", [v_t])
              }),
            ]),
          )
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "reportContext",
      @bridge.value(() => {
        let v_selected : Ref[@bridge.V] = Ref(@bridge.missing)
        let v_runtime_selection : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.get(instance_1422, "payload"), "nodes"),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(@bridge.get(instance_1422, "payload"), "selected"),
                ),
              )
            }),
          ],
        )
        let v_slot_selection : @bridge.V = @bridge.method_if(
          @bridge.get(@bridge.get(instance_1422, "payload"), "slots"),
          "find",
          [
            @bridge.value((v_item : @bridge.V) => {
              @bridge.value(
                @bridge.equal(
                  @bridge.get(v_item, "id"),
                  @bridge.get(@bridge.get(instance_1422, "payload"), "selected"),
                ),
              )
            }),
          ],
        )
        v_selected.val = @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.get(instance_1422, "payload"), "context"),
            "selection",
          ),
          () => {
            if @bridge.truth(
                @bridge.alternative(v_runtime_selection, () => v_slot_selection),
              ) {
              @bridge.object([
                (
                  "id",
                  @bridge.get(
                    @bridge.alternative(v_runtime_selection, () =>
                      v_slot_selection),
                    "id",
                  ),
                ),
                (
                  "title",
                  @bridge.get(
                    @bridge.alternative(v_runtime_selection, () =>
                      v_slot_selection),
                    "name",
                  ),
                ),
                ("scope", @bridge.value("runtime")),
              ])
            } else {
              @bridge.null_value
            }
          },
        )
        return @bridge.object([
          ("schema", @bridge.value("moontown.space-report.v1")),
          (
            "scope",
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(instance_1422, "kind"),
                    @bridge.value("indoor"),
                  ),
                ),
              ) {
              @bridge.value("semantic-layout")
            } else {
              @bridge.value("design")
            },
          ),
          (
            "context",
            {
              let object_29407 = @bridge.object([])
              @bridge.call(@bridge.global("Object"), "assign", [
                object_29407,
                @bridge.get(@bridge.get(object_29407, "payload"), "context"),
              ])
              |> ignore
              @bridge.put(object_29407, "selection", v_selected.val) |> ignore
              @bridge.put(
                object_29407,
                "view",
                @bridge.get(@bridge.get(object_29407, "state"), "view"),
              )
              |> ignore
              @bridge.put(
                object_29407,
                "design_rack",
                @bridge.alternative(
                  @bridge.get(@bridge.get(object_29407, "state"), "rack"),
                  () => @bridge.null_value,
                ),
              )
              |> ignore
              @bridge.put(
                object_29407,
                "design_slot",
                @bridge.alternative(
                  @bridge.get(@bridge.get(object_29407, "state"), "slot"),
                  () => @bridge.null_value,
                ),
              )
              |> ignore
              object_29407
            },
          ),
          (
            "observed_at",
            @bridge.alternative(
              @bridge.get(@bridge.get(instance_1422, "payload"), "observed_at"),
              () => @bridge.null_value,
            ),
          ),
          (
            "nodes",
            @bridge.alternative(
              @bridge.get(@bridge.get(instance_1422, "payload"), "nodes"),
              () => @bridge.list([]),
            ),
          ),
          (
            "slots",
            @bridge.alternative(
              @bridge.get(@bridge.get(instance_1422, "payload"), "slots"),
              () => @bridge.list([]),
            ),
          ),
          ("physical_mapping", @bridge.value("unassigned")),
        ])
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "fail",
      @bridge.value((v_error : @bridge.V) => {
        if @bridge.truth(@bridge.get(instance_1422, "disposed")) {
          return @bridge.missing
        }
        @bridge.call(@bridge.global("console"), "error", [
          @bridge.value("Town space"),
          v_error,
        ])
        |> ignore
        @bridge.put(
          @bridge.get(instance_1422, "loading"),
          "hidden",
          @bridge.value(false),
        )
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "loading"), "replaceChildren", [
          @bridge.invoke(v_node.val, [
            @bridge.value("span"),
            @bridge.value(""),
            @bridge.value(
              "3D 暂不可用；对象列表与右侧工作仍可使用。",
            ),
          ]),
          @bridge.invoke(v_button.val, [
            @bridge.value("重试"),
            @bridge.value(""),
            @bridge.value(() => {
              let group_29938 : @bridge.V = instance_1422
              let v_host : @bridge.V = @bridge.get(group_29938, "host")
              let v_payload : @bridge.V = @bridge.get(group_29938, "payload")
              let v_deliver : @bridge.V = @bridge.get(group_29938, "deliver")
              @bridge.call(instance_1422, "dispose", []) |> ignore
              @bridge.put(
                v_host,
                "__townSpace",
                @bridge.construct(v__town_space.val, [
                  v_host, v_payload, v_deliver,
                ]),
              )
              |> ignore
              @bridge.missing
            }),
          ]),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.and_then(
              @bridge.value(
                !@bridge.truth(@bridge.get(instance_1422, "current")),
              ),
              () => @bridge.get(@bridge.global("globalThis"), "moonDataCenter"),
            ),
          ) {
          @bridge.put(
            instance_1422,
            "current",
            @bridge.call(instance_1422, "dataFor", [
              @bridge.get(@bridge.get(instance_1422, "state"), "view"),
            ]),
          )
          |> ignore
          @bridge.call(instance_1422, "buildObjects", []) |> ignore
        }
        @bridge.put(
          @bridge.get(instance_1422, "objectList"),
          "open",
          @bridge.value(true),
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "clearModel",
      @bridge.value(() => {
        @bridge.method_if(
          @bridge.get(instance_1422, "streetClock"),
          "dispose",
          [],
        )
        |> ignore
        @bridge.put(instance_1422, "streetClock", @bridge.null_value) |> ignore
        @bridge.call(instance_1422, "clearHighlight", []) |> ignore
        @bridge.call(instance_1422, "clearActors", []) |> ignore
        @bridge.put(instance_1422, "actorKey", @bridge.null_value) |> ignore
        if @bridge.truth(@bridge.get(instance_1422, "model")) {
          @bridge.call(@bridge.get(instance_1422, "scene"), "remove", [
            @bridge.get(@bridge.get(instance_1422, "model"), "root"),
          ])
          |> ignore
          @bridge.call(@bridge.get(instance_1422, "model"), "dispose", [])
          |> ignore
        }
        if @bridge.truth(@bridge.get(instance_1422, "flows")) {
          @bridge.call(@bridge.get(instance_1422, "scene"), "remove", [
            @bridge.get(@bridge.get(instance_1422, "flows"), "root"),
          ])
          |> ignore
          @bridge.call(@bridge.get(instance_1422, "flows"), "dispose", [])
          |> ignore
        }
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      instance_1422,
      "dispose",
      @bridge.value(() => {
        if @bridge.truth(@bridge.get(instance_1422, "disposed")) {
          return @bridge.missing
        }
        @bridge.call(instance_1422, "saveCamera", []) |> ignore
        @bridge.call(v_memories.val, "set", [
          @bridge.get(instance_1422, "key"),
          @bridge.get(instance_1422, "state"),
        ])
        |> ignore
        if @bridge.truth(
            @bridge.value(
              @bridge.compare(
                @bridge.get(v_memories.val, "size"),
                @bridge.value(16),
                ">",
              ),
            ),
          ) {
          @bridge.call(v_memories.val, "delete", [
            @bridge.get(
              @bridge.call(@bridge.call(v_memories.val, "keys", []), "next", []),
              "value",
            ),
          ])
          |> ignore
        }
        @bridge.put(instance_1422, "disposed", @bridge.value(true)) |> ignore
        @bridge.invoke(@bridge.global("cancelAnimationFrame"), [
          @bridge.get(instance_1422, "raf"),
        ])
        |> ignore
        @bridge.call(@bridge.get(instance_1422, "events"), "abort", [])
        |> ignore
        @bridge.method_if(
          @bridge.get(instance_1422, "resizeObserver"),
          "disconnect",
          [],
        )
        |> ignore
        @bridge.call(instance_1422, "clearModel", []) |> ignore
        @bridge.method_if(@bridge.get(instance_1422, "controls"), "dispose", [])
        |> ignore
        @bridge.method_if(
          @bridge.get(
            @bridge.get(@bridge.get(instance_1422, "sun"), "shadow"),
            "map",
          ),
          "dispose",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.call(@bridge.global("Object"), "values", [
            @bridge.alternative(@bridge.get(instance_1422, "materials"), () => {
              @bridge.object([])
            }),
          ]),
          "forEach",
          [@bridge.value((v_m : @bridge.V) => @bridge.call(v_m, "dispose", []))],
        )
        |> ignore
        @bridge.method_if(@bridge.get(instance_1422, "renderer"), "dispose", [])
        |> ignore
        @bridge.method_if(
          @bridge.get(instance_1422, "renderer"),
          "forceContextLoss",
          [],
        )
        |> ignore
        @bridge.call(
          @bridge.call(@bridge.get(instance_1422, "host"), "querySelectorAll", [
            @bridge.value("dialog"),
          ]),
          "forEach",
          [
            @bridge.value((v_dialog : @bridge.V) => {
              @bridge.call(v_dialog, "close", [])
            }),
          ],
        )
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.invoke(
      @bridge.value((
        v_host : @bridge.V,
        v_payload : @bridge.V,
        v_deliver : @bridge.V,
      ) => {
        @bridge.put(instance_1422, "host", v_host) |> ignore
        @bridge.put(instance_1422, "payload", v_payload) |> ignore
        @bridge.put(instance_1422, "deliver", v_deliver) |> ignore
        @bridge.put(
          instance_1422,
          "key",
          @bridge.get(@bridge.get(v_payload, "context"), "key"),
        )
        |> ignore
        @bridge.put(instance_1422, "kind", @bridge.get(v_payload, "kind"))
        |> ignore
        @bridge.put(
          instance_1422,
          "events",
          @bridge.construct(@bridge.global("AbortController"), []),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "state",
          @bridge.alternative(
            @bridge.call(v_memories.val, "get", [
              @bridge.get(instance_1422, "key"),
            ]),
            () => {
              @bridge.object([
                (
                  "view",
                  if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(instance_1422, "kind"),
                          @bridge.value("compute"),
                        ),
                      ),
                    ) {
                    @bridge.value("hall")
                  } else if @bridge.truth(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(instance_1422, "kind"),
                          @bridge.value("g3"),
                        ),
                      ),
                    ) {
                    @bridge.value("g3")
                  } else {
                    @bridge.value("room")
                  },
                ),
                ("rack", @bridge.value("")),
                ("slot", @bridge.value("")),
                ("cameras", @bridge.object([])),
                ("orbit", @bridge.value(true)),
              ])
            },
          ),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "reduced",
          @bridge.invoke(@bridge.global("matchMedia"), [
            @bridge.value("(prefers-reduced-motion: reduce)"),
          ]),
        )
        |> ignore
        @bridge.put(
          instance_1422,
          "labels",
          @bridge.construct(@bridge.global("Map"), []),
        )
        |> ignore
        @bridge.put(instance_1422, "textures", @bridge.list([])) |> ignore
        @bridge.put(instance_1422, "actorMaterials", @bridge.list([])) |> ignore
        @bridge.put(instance_1422, "family", @bridge.value("none")) |> ignore
        @bridge.put(instance_1422, "playing", @bridge.value(false)) |> ignore
        @bridge.put(instance_1422, "raf", @bridge.value(0)) |> ignore
        @bridge.put(instance_1422, "dirty", @bridge.value(0)) |> ignore
        @bridge.put(instance_1422, "frameTime", @bridge.value(0)) |> ignore
        @bridge.put(instance_1422, "time", @bridge.value(0)) |> ignore
        @bridge.put(instance_1422, "cutaway", @bridge.value(true)) |> ignore
        @bridge.call(instance_1422, "buildUI", []) |> ignore
        @bridge.call(@bridge.call(instance_1422, "start", []), "catch", [
          @bridge.value((v_error : @bridge.V) => {
            @bridge.call(instance_1422, "fail", [v_error])
          }),
        ])
        |> ignore
        @bridge.missing
      }),
      arguments,
    )
    |> ignore
    instance_1422
  })
  @bridge.object([("installTownSpaces", v_install_town_spaces.val)])
}
