///|
/// src/ui/rabbita-town/coffee-share.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_suggested_title : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_archived_share_href : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_public_share_link : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_shareable_entry : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_share_caption : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_lines : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_coffee_share : Ref[@bridge.V] = Ref(@bridge.missing)
  v_suggested_title.val = @bridge.value((
    arg_0 : @bridge.V,
    arg_1 : @bridge.V,
    v_event : @bridge.V,
  ) => {
    let v_prompt : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.value(""))
    let v_variant : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.value(0))
    let v_names : Ref[@bridge.V] = Ref(@bridge.missing)
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "creationGuide"), [v_event]),
              "key",
            ),
            @bridge.value("snowfall"),
          ),
        ),
      ) {
      let v_names : @bridge.V = if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("未来|中心|园区"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("雪落未来中心"),
          @bridge.value("留在未来的温度"),
          @bridge.value("风雪中相逢"),
        ])
      } else if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("窗|灯|街|夜"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("雪夜留灯"),
          @bridge.value("风雪中的一盏暖"),
          @bridge.value("等雪，也等你"),
        ])
      } else if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("手|陪伴|相聚"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("把风雪留在窗外"),
          @bridge.value("这一杯，有人陪"),
          @bridge.value("雪落时的温度"),
        ])
      } else {
        @bridge.list([
          @bridge.value("就让这大雪落下"),
          @bridge.value("雪落成诗"),
          @bridge.value("一杯安静的冬天"),
        ])
      }
      return @bridge.get(
        v_names,
        @bridge.text(
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_variant) %
                  @bridge.number(@bridge.get(v_names, "length")),
                ),
                @bridge.get(v_names, "length"),
              ),
            ) %
            @bridge.number(@bridge.get(v_names, "length")),
          ),
        ),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "creationGuide"), [v_event]),
              "key",
            ),
            @bridge.value("winter"),
          ),
        ),
      ) {
      let v_names : @bridge.V = if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("城|路|街|雪"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("把冬天泡开"),
          @bridge.value("雪城回暖"),
          @bridge.value("热气经过的地方"),
        ])
      } else if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("窗|花|霜"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("窗上的春天"),
          @bridge.value("杯沿解冻"),
          @bridge.value("冰花开了"),
        ])
      } else {
        @bridge.list([
          @bridge.value("心事回暖"),
          @bridge.value("一杯解冻的时光"),
          @bridge.value("慢慢暖起来"),
        ])
      }
      return @bridge.get(
        v_names,
        @bridge.text(
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_variant) %
                  @bridge.number(@bridge.get(v_names, "length")),
                ),
                @bridge.get(v_names, "length"),
              ),
            ) %
            @bridge.number(@bridge.get(v_names, "length")),
          ),
        ),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "creationGuide"), [v_event]),
              "key",
            ),
            @bridge.value("warm"),
          ),
        ),
      ) {
      let v_names : @bridge.V = if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("猫|暹罗|拉花"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("暖暖相伴"),
          @bridge.value("杯里的小伙伴"),
          @bridge.value("和你一起晒太阳"),
        ])
      } else if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("晨光|阳光|窗"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("一束暖暖的光"),
          @bridge.value("把晨光捧在手心"),
          @bridge.value("窗边的温度"),
        ])
      } else {
        @bridge.list([
          @bridge.value("暖暖，刚刚好"),
          @bridge.value("一杯温柔"),
          @bridge.value("陪你慢一点"),
        ])
      }
      return @bridge.get(
        v_names,
        @bridge.text(
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_variant) %
                  @bridge.number(@bridge.get(v_names, "length")),
                ),
                @bridge.get(v_names, "length"),
              ),
            ) %
            @bridge.number(@bridge.get(v_names, "length")),
          ),
        ),
      )
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.get(
              @bridge.invoke(@bridge.get(bindings, "creationGuide"), [v_event]),
              "key",
            ),
            @bridge.value("transformation"),
          ),
        ),
      ) {
      let v_names : @bridge.V = if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("蝶|茧"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("破茧的一杯"),
          @bridge.value("自我成蝶"),
          @bridge.value("把希望捧在手心"),
        ])
      } else if @bridge.truth(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("风雨|闪电|蜕变"),
              @bridge.value(""),
            ]),
            "test",
            [v_prompt],
          ),
        ) {
        @bridge.list([
          @bridge.value("风雨之后的我"),
          @bridge.value("向光蜕变"),
          @bridge.value("不熄的半醒时刻"),
        ])
      } else {
        @bridge.list([
          @bridge.value("光穿过我"),
          @bridge.value("一杯光的变身"),
          @bridge.value("折射出新的自己"),
        ])
      }
      return @bridge.get(
        v_names,
        @bridge.text(
          @bridge.value(
            @bridge.number(
              @bridge.add(
                @bridge.value(
                  @bridge.number(v_variant) %
                  @bridge.number(@bridge.get(v_names, "length")),
                ),
                @bridge.get(v_names, "length"),
              ),
            ) %
            @bridge.number(@bridge.get(v_names, "length")),
          ),
        ),
      )
    }
    let v_themes : @bridge.V = @bridge.list([
      @bridge.list([
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("森林(?!绿)|树|花|植物"),
          @bridge.value(""),
        ]),
        @bridge.list([
          @bridge.value("一口小森林"),
          @bridge.value("咖啡长出了一片森林"),
          @bridge.value("把春天装进杯子"),
        ]),
      ]),
      @bridge.list([
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("云|天空|打哈欠"),
          @bridge.value(""),
        ]),
        @bridge.list([
          @bridge.value("云朵还没醒"),
          @bridge.value("一杯云的早晨"),
          @bridge.value("今天的云有咖啡香"),
        ]),
      ]),
      @bridge.list([
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("城|街|房子"),
          @bridge.value(""),
        ]),
        @bridge.list([
          @bridge.value("小城还没醒"),
          @bridge.value("杯里住着一个早晨"),
          @bridge.value("把清晨捧在手心"),
        ]),
      ]),
      @bridge.list([
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("海|浪|蓝色"),
          @bridge.value(""),
        ]),
        @bridge.list([
          @bridge.value("一杯小小的海"),
          @bridge.value("咖啡海岸的早晨"),
          @bridge.value("醒在一朵浪花里"),
        ]),
      ]),
      @bridge.list([
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("猫|狗|动物"),
          @bridge.value(""),
        ]),
        @bridge.list([
          @bridge.value("陪你慢慢醒来"),
          @bridge.value("一杯咖啡的好朋友"),
          @bridge.value("今天也想赖一会儿"),
        ]),
      ]),
      @bridge.list([
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("星|月|宇宙"),
          @bridge.value(""),
        ]),
        @bridge.list([
          @bridge.value("星星也喝咖啡"),
          @bridge.value("月亮的第一杯美式"),
          @bridge.value("宇宙还在打盹"),
        ]),
      ]),
    ])
    v_names.val = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_themes, "find", [
          @bridge.value((arg_0 : @bridge.V) => {
            let group_1689 : @bridge.V = arg_0
            let v_pattern : @bridge.V = @bridge.get(group_1689, "0")
            @bridge.call(v_pattern, "test", [v_prompt])
          }),
        ]),
        @bridge.text(@bridge.value(1)),
      ),
      () => {
        @bridge.list([
          @bridge.value("半醒，刚刚好"),
          @bridge.value("让灵感醒一会儿"),
          @bridge.value("今天的美式有点奇妙"),
        ])
      },
    )
    return @bridge.get(
      v_names.val,
      @bridge.text(
        @bridge.value(
          @bridge.number(
            @bridge.add(
              @bridge.value(
                @bridge.number(v_variant) %
                @bridge.number(@bridge.get(v_names.val, "length")),
              ),
              @bridge.get(v_names.val, "length"),
            ),
          ) %
          @bridge.number(@bridge.get(v_names.val, "length")),
        ),
      ),
    )
  })
  v_archived_share_href.val = @bridge.value((v_href : @bridge.V) => {
    let v_link : @bridge.V = @bridge.construct(@bridge.global("URL"), [v_href])
    let v_route : @bridge.V = @bridge.get(
      @bridge.object([
        (
          "banxing-coffee-20261106",
          @bridge.value("/coffee-week01/coffee-contest.html"),
        ),
        (
          "banxing-coffee-20261116",
          @bridge.value("/coffee-week02/coffee-contest.html"),
        ),
        (
          "banxing-coffee-20261123",
          @bridge.value("/coffee-week03/coffee-contest.html"),
        ),
        (
          "banxing-coffee-20261130",
          @bridge.value("/coffee-week04/coffee-contest.html"),
        ),
      ]),
      @bridge.text(
        @bridge.call(@bridge.get(v_link, "searchParams"), "get", [
          @bridge.value("campaign"),
        ]),
      ),
    )
    if @bridge.truth(
        @bridge.alternative(
          @bridge.alternative(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_route)), () => {
              @bridge.value(
                !@bridge.truth(
                  @bridge.call(@bridge.get(v_link, "searchParams"), "has", [
                    @bridge.value("entry"),
                  ]),
                ),
              )
            }),
            () => {
              @bridge.call(@bridge.get(v_link, "searchParams"), "has", [
                @bridge.value("activity"),
              ])
            },
          ),
          () => {
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value(
                      "^\\/(?:town|moontown)\\/coffee-contest\\.html$",
                    ),
                    @bridge.value(""),
                  ]),
                  "test",
                  [@bridge.get(v_link, "pathname")],
                ),
              ),
            )
          },
        ),
      ) {
      return @bridge.null_value
    }
    @bridge.put(v_link, "pathname", v_route) |> ignore
    return @bridge.get(v_link, "href")
  })
  v_public_share_link.val = @bridge.value((
    v_href : @bridge.V,
    v_entry_id : @bridge.V,
    v_event_id : @bridge.V,
  ) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^[a-f0-9]{64}$"),
                @bridge.value(""),
              ]),
              "test",
              [v_entry_id],
            ),
          ),
        ),
      ) {
      return @bridge.throw_error(
        @bridge.construct(@bridge.global("Error"), [
          @bridge.value("作品链接无效"),
        ]),
      )
    }
    let v_original : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      v_href,
    ])
    let v_link : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.get(v_original, "pathname"),
      @bridge.get(v_original, "origin"),
    ])
    let v_activity : @bridge.V = @bridge.call(
      @bridge.get(v_original, "searchParams"),
      "get",
      [@bridge.value("activity")],
    )
    if @bridge.truth(
        @bridge.and_then(v_activity, () => {
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("^[A-Za-z0-9_-]{1,128}$"),
              @bridge.value(""),
            ]),
            "test",
            [v_activity],
          )
        }),
      ) {
      @bridge.call(@bridge.get(v_link, "searchParams"), "set", [
        @bridge.value("activity"),
        v_activity,
      ])
      |> ignore
    }
    @bridge.call(@bridge.get(v_link, "searchParams"), "set", [
      @bridge.value("entry"),
      v_entry_id,
    ])
    |> ignore
    @bridge.call(@bridge.get(v_link, "searchParams"), "set", [
      @bridge.value("source"),
      @bridge.value("work-share"),
    ])
    |> ignore
    if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^[A-Za-z0-9_-]{1,128}$"),
            @bridge.value(""),
          ]),
          "test",
          [@bridge.alternative(v_event_id, () => @bridge.value(""))],
        ),
      ) {
      @bridge.call(@bridge.get(v_link, "searchParams"), "set", [
        @bridge.value("campaign"),
        v_event_id,
      ])
      |> ignore
    }
    @bridge.put(v_link, "hash", @bridge.value("gallery")) |> ignore
    return @bridge.get(v_link, "href")
  })
  v_shareable_entry.val = @bridge.value((v_state : @bridge.V, v_id : @bridge.V) => {
    return @bridge.alternative(
      @bridge.method_if(@bridge.get(v_state, "gallery"), "find", [
        @bridge.value((v_entry : @bridge.V) => {
          @bridge.value(@bridge.equal(@bridge.get(v_entry, "id"), v_id))
        }),
      ]),
      () => @bridge.null_value,
    )
  })
  v_share_caption.val = @bridge.value((v_event : @bridge.V, v_now : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_event, "voting_opens_ms"),
            ]),
            "<",
          ),
        ),
      ) {
      return @bridge.value("扫码看作品，投票即将开启")
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(
            v_now,
            @bridge.invoke(@bridge.global("Number"), [
              @bridge.get(v_event, "voting_closes_ms"),
            ]),
            "<",
          ),
        ),
      ) {
      return @bridge.value("扫码看作品，为喜欢的灵感投票")
    }
    return @bridge.value("扫码看作品与本期结果")
  })
  v_lines.val = @bridge.value((
    v_ctx : @bridge.V,
    v_text : @bridge.V,
    v_width : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_max : @bridge.V = @bridge.defaulted(arg_3, () => @bridge.value(2))
    let v_result : @bridge.V = @bridge.list([])
    let mut v_line : @bridge.V = @bridge.value("")
    for
      item_3365 in @bridge.entries(
        @bridge.call(@bridge.global("Array"), "from", [v_text]),
      ) {
      let v_char : @bridge.V = item_3365
      if @bridge.truth(
          @bridge.and_then(
            @bridge.value(
              @bridge.compare(
                @bridge.get(
                  @bridge.call(v_ctx, "measureText", [
                    @bridge.add(v_line, v_char),
                  ]),
                  "width",
                ),
                v_width,
                ">",
              ),
            ),
            () => v_line,
          ),
        ) {
        @bridge.call(v_result, "push", [v_line]) |> ignore
        ({
          v_line = @bridge.value("")
          v_line
        })
        |> ignore
      }
      ({
        v_line = @bridge.add(v_line, v_char)
        v_line
      })
      |> ignore
    }
    if @bridge.truth(v_line) {
      @bridge.call(v_result, "push", [v_line]) |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          @bridge.compare(@bridge.get(v_result, "length"), v_max, ">"),
        ),
      ) {
      @bridge.put(v_result, "length", v_max) |> ignore
      let mut v_last : @bridge.V = @bridge.get(
        v_result,
        @bridge.text(
          @bridge.value(
            @bridge.number(v_max) - @bridge.number(@bridge.value(1)),
          ),
        ),
      )
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.get(
                    @bridge.call(v_ctx, "measureText", [
                      @bridge.add(v_last, @bridge.value("…")),
                    ]),
                    "width",
                  ),
                  v_width,
                  ">",
                ),
              ),
            ) {
        ({
          v_last = @bridge.call(
            @bridge.call(
              @bridge.call(@bridge.global("Array"), "from", [v_last]),
              "slice",
              [
                @bridge.value(0),
                @bridge.value(-@bridge.number(@bridge.value(1))),
              ],
            ),
            "join",
            [@bridge.value("")],
          )
          v_last
        })
        |> ignore
      }
      @bridge.put(
        v_result,
        @bridge.text(
          @bridge.value(
            @bridge.number(v_max) - @bridge.number(@bridge.value(1)),
          ),
        ),
        @bridge.add(v_last, @bridge.value("…")),
      )
      |> ignore
    }
    return v_result
  })
  v_coffee_share.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_3759 : @bridge.V = arg_0
    let v_get_state : @bridge.V = @bridge.get(group_3759, "getState")
    let v_image_url : @bridge.V = @bridge.get(group_3759, "imageUrl")
    let v_load_image : @bridge.V = @bridge.get(group_3759, "loadImage")
    let v_label_png : @bridge.V = @bridge.get(group_3759, "labelPng")
    let v_fit_dialog : @bridge.V = @bridge.get(group_3759, "fitDialog")
    let v_now : @bridge.V = @bridge.get(group_3759, "now")
    let v__dollar : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_dialog : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_entry_id : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_controller : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_object_url : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_card_file : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_serial : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_status : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_cleanup : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_close : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_prepare : Ref[@bridge.V] = Ref(@bridge.missing)
    v_cleanup.val = @bridge.value(() => {
      ({
        let prior = v_serial.val
        ({
          v_serial.val = @bridge.add(v_serial.val, @bridge.value(1))
          v_serial.val
        })
        |> ignore
        prior
      })
      |> ignore
      @bridge.method_if(v_controller.val, "abort", []) |> ignore
      ({
        v_controller.val = @bridge.null_value
        v_controller.val
      })
      |> ignore
      if @bridge.truth(v_object_url.val) {
        @bridge.call(@bridge.global("URL"), "revokeObjectURL", [
          v_object_url.val,
        ])
        |> ignore
      }
      ({
        v_object_url.val = @bridge.value("")
        v_object_url.val
      })
      |> ignore
      ({
        v_card_file.val = @bridge.null_value
        v_card_file.val
      })
      |> ignore
      @bridge.call(
        @bridge.invoke(v__dollar.val, [@bridge.value("share-preview")]),
        "removeAttribute",
        [@bridge.value("src")],
      )
      |> ignore
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("share-preview")]),
        "hidden",
        @bridge.value(true),
      )
      |> ignore
      @bridge.missing
    })
    v_close.val = @bridge.value(() => {
      @bridge.call(v_dialog.val, "close", []) |> ignore
      @bridge.invoke(v_cleanup.val, []) |> ignore
      ({
        v_entry_id.val = @bridge.value("")
        v_entry_id.val
      })
      |> ignore
      @bridge.missing
    })
    v_prepare.val = @bridge.value(() => {
      @bridge.promise(() => {
        @bridge.checked_invoke(v_cleanup.val, []) |> ignore
        let v_request : @bridge.V = v_serial.val
        let v_state : @bridge.V = @bridge.checked_invoke(v_get_state, [])
        let v_entry : @bridge.V = @bridge.checked_invoke(
          v_shareable_entry.val,
          [v_state, v_entry_id.val],
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_entry))) {
          @bridge.checked_invoke(v_close.val, []) |> ignore
          return @bridge.missing
        }
        let v_link : @bridge.V = @bridge.checked_invoke(
          v_public_share_link.val,
          [
            @bridge.get(@bridge.global("location"), "href"),
            @bridge.get(v_entry, "id"),
            @bridge.get(@bridge.get(v_state, "event"), "id"),
          ],
        )
        @bridge.put(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("share-link")]),
          "value",
          v_link,
        )
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("share-copy")]),
          "disabled",
          @bridge.value(false),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("share-save")]),
          "setAttribute",
          [@bridge.value("aria-disabled"), @bridge.value("true")],
        )
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("share-native")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.put(
          @bridge.checked_invoke(v__dollar.val, [@bridge.value("share-retry")]),
          "hidden",
          @bridge.value(true),
        )
        |> ignore
        @bridge.checked_invoke(v_status.val, [
          @bridge.value("正在制作分享卡片…"),
        ])
        |> ignore
        ({
          v_controller.val = @bridge.checked_construct(
            @bridge.global("AbortController"),
            [],
          )
          v_controller.val
        })
        |> ignore
        let mut v_source : @bridge.V = @bridge.missing
        let v_valid : @bridge.V = @bridge.value(() => {
          @bridge.and_then(
            @bridge.value(@bridge.equal(v_request, v_serial.val)),
            () => {
              @bridge.invoke(@bridge.global("Boolean"), [
                @bridge.invoke(v_shareable_entry.val, [
                  @bridge.invoke(v_get_state, []),
                  @bridge.get(v_entry, "id"),
                ]),
              ])
            },
          )
        })
        {
          defer (if @bridge.truth(v_source) {
            @bridge.checked_call(@bridge.global("URL"), "revokeObjectURL", [
              v_source,
            ])
            |> ignore
          })
          match
            @bridge.attempt_async(() => {
              let group_5004 : @bridge.V = @bridge.resolve(
                @bridge.checked_call(@bridge.global("Promise"), "all", [
                  @bridge.list([
                    @bridge.checked_invoke(v_load_image, [
                      @bridge.checked_invoke(v_image_url, [
                        @bridge.get(v_entry, "generation_id"),
                      ]),
                      @bridge.get(v_controller.val, "signal"),
                    ]),
                    @bridge.invoke(
                      @bridge.get(bindings, "load:./coffee-qr.js"),
                      [],
                    ),
                  ]),
                ]),
              )
              let v_blob : @bridge.V = @bridge.get(group_5004, "0")
              let group_5010 : @bridge.V = @bridge.get(group_5004, "1")
              let v_matrix : @bridge.V = @bridge.get(group_5010, "matrix")
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_valid, [])),
                  ),
                ) {
                return Some(@bridge.missing)
              }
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
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_valid, [])),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              let v_canvas : @bridge.V = @bridge.checked_call(
                @bridge.global("document"),
                "createElement",
                [@bridge.value("canvas")],
              )
              @bridge.put(v_canvas, "width", @bridge.value(1080)) |> ignore
              @bridge.put(v_canvas, "height", @bridge.value(1560)) |> ignore
              let v_ctx : @bridge.V = @bridge.checked_call(
                v_canvas,
                "getContext",
                [@bridge.value("2d")],
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_ctx))) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("画布不可用"),
                    ]),
                  ),
                )
              }
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#f7f4e9"))
              |> ignore
              @bridge.checked_call(v_ctx, "fillRect", [
                @bridge.value(0),
                @bridge.value(0),
                @bridge.value(1080),
                @bridge.value(1560),
              ])
              |> ignore
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#243e32"))
              |> ignore
              @bridge.put(v_ctx, "font", @bridge.value("500 28px sans-serif"))
              |> ignore
              @bridge.checked_call(v_ctx, "fillText", [
                @bridge.value("未来社区 / 每周创作"),
                @bridge.value(64),
                @bridge.value(77),
              ])
              |> ignore
              @bridge.put(v_ctx, "font", @bridge.value("600 37px sans-serif"))
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v_lines.val, [
                  v_ctx,
                  @bridge.alternative(
                    @bridge.get(@bridge.get(v_state, "event"), "name"),
                    () => @bridge.value("半醒咖啡，你的美式！"),
                  ),
                  @bridge.value(952),
                  @bridge.value(1),
                ]),
                "forEach",
                [
                  @bridge.value((v_line : @bridge.V) => {
                    @bridge.call(v_ctx, "fillText", [
                      v_line,
                      @bridge.value(64),
                      @bridge.value(136),
                    ])
                  }),
                ],
              )
              |> ignore
              @bridge.checked_call(v_ctx, "save", []) |> ignore
              @bridge.checked_call(v_ctx, "beginPath", []) |> ignore
              @bridge.checked_call(v_ctx, "roundRect", [
                @bridge.value(64),
                @bridge.value(178),
                @bridge.value(952),
                @bridge.value(952),
                @bridge.value(28),
              ])
              |> ignore
              @bridge.checked_call(v_ctx, "clip", []) |> ignore
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#e6ebda"))
              |> ignore
              @bridge.checked_call(v_ctx, "fillRect", [
                @bridge.value(64),
                @bridge.value(178),
                @bridge.value(952),
                @bridge.value(952),
              ])
              |> ignore
              let v_scale : @bridge.V = @bridge.checked_call(
                @bridge.global("Math"),
                "min",
                [
                  @bridge.value(
                    @bridge.number(@bridge.value(952)) /
                    @bridge.number(@bridge.get(v_img, "naturalWidth")),
                  ),
                  @bridge.value(
                    @bridge.number(@bridge.value(952)) /
                    @bridge.number(@bridge.get(v_img, "naturalHeight")),
                  ),
                ],
              )
              let v_w : @bridge.V = @bridge.value(
                @bridge.number(@bridge.get(v_img, "naturalWidth")) *
                @bridge.number(v_scale),
              )
              let v_h : @bridge.V = @bridge.value(
                @bridge.number(@bridge.get(v_img, "naturalHeight")) *
                @bridge.number(v_scale),
              )
              @bridge.checked_call(v_ctx, "drawImage", [
                v_img,
                @bridge.add(
                  @bridge.value(64),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(952)) - @bridge.number(v_w),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
                @bridge.add(
                  @bridge.value(178),
                  @bridge.value(
                    @bridge.number(
                      @bridge.value(
                        @bridge.number(@bridge.value(952)) - @bridge.number(v_h),
                      ),
                    ) /
                    @bridge.number(@bridge.value(2)),
                  ),
                ),
                v_w,
                v_h,
              ])
              |> ignore
              @bridge.checked_call(v_ctx, "restore", []) |> ignore
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#243e32"))
              |> ignore
              @bridge.put(v_ctx, "font", @bridge.value("600 46px sans-serif"))
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v_lines.val, [
                  v_ctx,
                  @bridge.get(v_entry, "title"),
                  @bridge.value(670),
                  @bridge.value(2),
                ]),
                "forEach",
                [
                  @bridge.value((v_line : @bridge.V, v_i : @bridge.V) => {
                    @bridge.call(v_ctx, "fillText", [
                      v_line,
                      @bridge.value(64),
                      @bridge.add(
                        @bridge.value(1210),
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(60)),
                        ),
                      ),
                    ])
                  }),
                ],
              )
              |> ignore
              @bridge.put(v_ctx, "font", @bridge.value("28px sans-serif"))
              |> ignore
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#5d695b"))
              |> ignore
              @bridge.checked_call(v_ctx, "fillText", [
                @bridge.alternative(
                  @bridge.get(
                    @bridge.checked_invoke(v_lines.val, [
                      v_ctx,
                      @bridge.get(v_entry, "display_name"),
                      @bridge.value(670),
                      @bridge.value(1),
                    ]),
                    @bridge.text(@bridge.value(0)),
                  ),
                  () => @bridge.value(""),
                ),
                @bridge.value(64),
                @bridge.value(1324),
              ])
              |> ignore
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#f74f29"))
              |> ignore
              @bridge.checked_call(v_ctx, "fillRect", [
                @bridge.value(64),
                @bridge.value(1360),
                @bridge.value(46),
                @bridge.value(5),
              ])
              |> ignore
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#243e32"))
              |> ignore
              @bridge.put(v_ctx, "font", @bridge.value("26px sans-serif"))
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v_lines.val, [
                  v_ctx,
                  @bridge.checked_invoke(v_share_caption.val, [
                    @bridge.get(v_state, "event"),
                    @bridge.checked_invoke(v_now, []),
                  ]),
                  @bridge.value(670),
                  @bridge.value(2),
                ]),
                "forEach",
                [
                  @bridge.value((v_line : @bridge.V, v_i : @bridge.V) => {
                    @bridge.call(v_ctx, "fillText", [
                      v_line,
                      @bridge.value(64),
                      @bridge.add(
                        @bridge.value(1415),
                        @bridge.value(
                          @bridge.number(v_i) *
                          @bridge.number(@bridge.value(34)),
                        ),
                      ),
                    ])
                  }),
                ],
              )
              |> ignore
              let v_code : @bridge.V = @bridge.checked_invoke(v_matrix, [v_link])
              let v_size : @bridge.V = @bridge.get(
                v_code,
                @bridge.text(@bridge.value(0)),
              )
              let v_unit : @bridge.V = @bridge.checked_call(
                @bridge.global("Math"),
                "floor",
                [
                  @bridge.value(
                    @bridge.number(@bridge.value(228)) /
                    @bridge.number(@bridge.add(v_size, @bridge.value(8))),
                  ),
                ],
              )
              let v_extent : @bridge.V = @bridge.value(
                @bridge.number(@bridge.add(v_size, @bridge.value(8))) *
                @bridge.number(v_unit),
              )
              let v_x : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(1016)) - @bridge.number(v_extent),
              )
              let v_y : @bridge.V = @bridge.value(
                @bridge.number(@bridge.value(1360)) -
                @bridge.number(
                  @bridge.value(
                    @bridge.number(v_extent) / @bridge.number(@bridge.value(2)),
                  ),
                ),
              )
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#fff")) |> ignore
              @bridge.checked_call(v_ctx, "fillRect", [
                v_x, v_y, v_extent, v_extent,
              ])
              |> ignore
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#243e32"))
              |> ignore
              {
                let mut v_row : @bridge.V = @bridge.value(0)
                let mut first_6799 = true
                while true {
                  if first_6799 {
                    first_6799 = false
                  } else {
                    ({
                      let prior = v_row
                      ({
                        v_row = @bridge.add(v_row, @bridge.value(1))
                        v_row
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                  }
                  if !@bridge.truth(
                      @bridge.value(@bridge.compare(v_row, v_size, "<")),
                    ) {
                    break
                  }
                  let mut v_col : @bridge.V = @bridge.value(0)
                  let mut first_6828 = true
                  while true {
                    if first_6828 {
                      first_6828 = false
                    } else {
                      ({
                        let prior = v_col
                        ({
                          v_col = @bridge.add(v_col, @bridge.value(1))
                          v_col
                        })
                        |> ignore
                        prior
                      })
                      |> ignore
                    }
                    if !@bridge.truth(
                        @bridge.value(@bridge.compare(v_col, v_size, "<")),
                      ) {
                      break
                    }
                    if @bridge.truth(
                        @bridge.get(
                          v_code,
                          @bridge.text(
                            @bridge.add(
                              @bridge.add(
                                @bridge.value(1),
                                @bridge.value(
                                  @bridge.number(v_row) * @bridge.number(v_size),
                                ),
                              ),
                              v_col,
                            ),
                          ),
                        ),
                      ) {
                      @bridge.checked_call(v_ctx, "fillRect", [
                        @bridge.add(
                          v_x,
                          @bridge.value(
                            @bridge.number(@bridge.add(v_col, @bridge.value(4))) *
                            @bridge.number(v_unit),
                          ),
                        ),
                        @bridge.add(
                          v_y,
                          @bridge.value(
                            @bridge.number(@bridge.add(v_row, @bridge.value(4))) *
                            @bridge.number(v_unit),
                          ),
                        ),
                        v_unit,
                        v_unit,
                      ])
                      |> ignore
                    }
                  }
                }
              }
              @bridge.put(v_ctx, "font", @bridge.value("22px sans-serif"))
              |> ignore
              @bridge.put(v_ctx, "fillStyle", @bridge.value("#5d695b"))
              |> ignore
              @bridge.checked_call(v_ctx, "fillText", [
                @bridge.value(
                  "AI 生成 · 作品状态与投票以活动页为准",
                ),
                @bridge.value(64),
                @bridge.value(1512),
              ])
              |> ignore
              let v_png : @bridge.V = @bridge.resolve(
                @bridge.checked_construct(@bridge.global("Promise"), [
                  @bridge.value((v_resolve : @bridge.V) => {
                    @bridge.call(v_canvas, "toBlob", [
                      v_resolve,
                      @bridge.value("image/png"),
                    ])
                  }),
                ]),
              )
              if @bridge.truth(@bridge.value(!@bridge.truth(v_png))) {
                return Some(
                  @bridge.invalid(
                    @bridge.checked_construct(@bridge.global("Error"), [
                      @bridge.value("图片制作失败"),
                    ]),
                  ),
                )
              }
              let v_marked : @bridge.V = @bridge.checked_invoke(v_label_png, [
                @bridge.checked_construct(@bridge.global("Uint8Array"), [
                  @bridge.resolve(
                    @bridge.checked_call(v_png, "arrayBuffer", []),
                  ),
                ]),
                @bridge.get(v_entry, "generation_id"),
              ])
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.truth(@bridge.checked_invoke(v_valid, [])),
                  ),
                ) {
                return Some(@bridge.missing)
              }
              ({
                v_card_file.val = @bridge.checked_construct(
                  @bridge.global("File"),
                  [
                    @bridge.list([v_marked]),
                    @bridge.value(
                      "半醒咖啡-分享-" +
                      @bridge.text(
                        @bridge.checked_call(
                          @bridge.get(v_entry, "id"),
                          "slice",
                          [@bridge.value(0), @bridge.value(8)],
                        ),
                      ) +
                      ".png",
                    ),
                    @bridge.object([("type", @bridge.value("image/png"))]),
                  ],
                )
                v_card_file.val
              })
              |> ignore
              ({
                v_object_url.val = @bridge.checked_call(
                  @bridge.global("URL"),
                  "createObjectURL",
                  [v_card_file.val],
                )
                v_object_url.val
              })
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-preview"),
                ]),
                "src",
                v_object_url.val,
              )
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-preview"),
                ]),
                "hidden",
                @bridge.value(false),
              )
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-save"),
                ]),
                "href",
                v_object_url.val,
              )
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-save"),
                ]),
                "download",
                @bridge.get(v_card_file.val, "name"),
              )
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-save"),
                ]),
                "disabled",
                @bridge.value(false),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-save"),
                ]),
                "removeAttribute",
                [@bridge.value("aria-disabled")],
              )
              |> ignore
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-native"),
                ]),
                "hidden",
                @bridge.value(
                  !@bridge.truth(
                    @bridge.checked_method_if(
                      @bridge.global("navigator"),
                      "canShare",
                      [
                        @bridge.object([
                          ("files", @bridge.list([v_card_file.val])),
                        ]),
                      ],
                    ),
                  ),
                ),
              )
              |> ignore
              @bridge.checked_invoke(v_status.val, [
                @bridge.value("保存到相册，或复制链接分享。"),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              if @bridge.truth(
                  @bridge.and_then(@bridge.checked_invoke(v_valid, []), () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(v_error, "name"),
                        @bridge.value("AbortError"),
                      ),
                    )
                  }),
                ) {
                @bridge.checked_invoke(v_status.val, [
                  @bridge.value(
                    "卡片暂未做好，仍可复制作品链接。",
                  ),
                  @bridge.value(true),
                ])
                |> ignore
                @bridge.put(
                  @bridge.checked_invoke(v__dollar.val, [
                    @bridge.value("share-retry"),
                  ]),
                  "hidden",
                  @bridge.value(false),
                )
                |> ignore
              }
            }
          }
        }
        @bridge.missing
      })
    })
    v__dollar.val = @bridge.value((v_id : @bridge.V) => {
      @bridge.call(@bridge.global("document"), "getElementById", [v_id])
    })
    v_dialog.val = @bridge.invoke(v__dollar.val, [@bridge.value("share-dialog")])
    v_entry_id.val = @bridge.value("")
    v_controller.val = @bridge.missing
    v_object_url.val = @bridge.value("")
    v_card_file.val = @bridge.missing
    v_serial.val = @bridge.value(0)
    v_status.val = @bridge.value((v_text : @bridge.V, arg_1 : @bridge.V) => {
      let v_error : @bridge.V = @bridge.defaulted(arg_1, () => {
        @bridge.value(false)
      })
      @bridge.put(
        @bridge.invoke(v__dollar.val, [@bridge.value("share-status")]),
        "textContent",
        v_text,
      )
      |> ignore
      @bridge.put(
        @bridge.get(
          @bridge.invoke(v__dollar.val, [@bridge.value("share-status")]),
          "dataset",
        ),
        "error",
        @bridge.invoke(@bridge.global("String"), [v_error]),
      )
      |> ignore
      @bridge.missing
    })
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("close-share")]),
      "onclick",
      v_close.val,
    )
    |> ignore
    @bridge.call(v_dialog.val, "addEventListener", [
      @bridge.value("close"),
      @bridge.value(() => {
        @bridge.invoke(v_cleanup.val, []) |> ignore
        ({
          v_entry_id.val = @bridge.value("")
          v_entry_id.val
        })
        |> ignore
        @bridge.missing
      }),
    ])
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("share-retry")]),
      "onclick",
      v_prepare.val,
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("share-save")]),
      "onclick",
      @bridge.value((v_event : @bridge.V) => {
        if @bridge.truth(@bridge.value(!@bridge.truth(v_card_file.val))) {
          @bridge.call(v_event, "preventDefault", []) |> ignore
          return @bridge.missing
        }
        @bridge.invoke(v_status.val, [
          @bridge.value(
            "若图片未自动保存，请长按卡片保存到相册。",
          ),
        ])
        |> ignore
        @bridge.missing
      }),
    )
    |> ignore
    @bridge.put(
      @bridge.invoke(v__dollar.val, [@bridge.value("share-native")]),
      "onclick",
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_file : @bridge.V = v_card_file.val
          if @bridge.truth(@bridge.value(!@bridge.truth(v_file))) {
            return @bridge.missing
          }
          match
            @bridge.attempt_async(() => {
              @bridge.resolve(
                @bridge.checked_call(@bridge.global("navigator"), "share", [
                  @bridge.object([
                    ("files", @bridge.list([v_file])),
                    ("title", @bridge.value("我的半醒咖啡创作")),
                  ]),
                ]),
              )
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(failure) => {
              let v_error : @bridge.V = failure
              if @bridge.truth(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_error, "name"),
                      @bridge.value("AbortError"),
                    ),
                  ),
                ) {
                @bridge.checked_invoke(v_status.val, [
                  @bridge.value("可保存卡片或复制链接分享。"),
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
      @bridge.invoke(v__dollar.val, [@bridge.value("share-copy")]),
      "onclick",
      @bridge.value(() => {
        @bridge.promise(() => {
          let v_link : @bridge.V = @bridge.get(
            @bridge.checked_invoke(v__dollar.val, [@bridge.value("share-link")]),
            "value",
          )
          match
            @bridge.attempt_async(() => {
              @bridge.resolve(
                @bridge.checked_call(
                  @bridge.get(@bridge.global("navigator"), "clipboard"),
                  "writeText",
                  [v_link],
                ),
              )
              |> ignore
              @bridge.checked_invoke(v_status.val, [
                @bridge.value("作品链接已复制。"),
              ])
              |> ignore
              None
            }) {
            Ok(Some(result)) => return result
            Ok(None) => ()
            Err(_) => {
              @bridge.put(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-link-field"),
                ]),
                "hidden",
                @bridge.value(false),
              )
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-link"),
                ]),
                "focus",
                [],
              )
              |> ignore
              @bridge.checked_call(
                @bridge.checked_invoke(v__dollar.val, [
                  @bridge.value("share-link"),
                ]),
                "select",
                [],
              )
              |> ignore
              @bridge.checked_invoke(v_status.val, [
                @bridge.value("长按选择并复制下面的作品链接。"),
              ])
              |> ignore
            }
          }
          @bridge.missing
        })
      }),
    )
    |> ignore
    return @bridge.object([
      (
        "open",
        @bridge.value((v_id : @bridge.V) => {
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.invoke(v_shareable_entry.val, [
                    @bridge.invoke(v_get_state, []),
                    v_id,
                  ]),
                ),
              ),
            ) {
            return @bridge.missing
          }
          ({
            v_entry_id.val = v_id
            v_entry_id.val
          })
          |> ignore
          @bridge.put(
            @bridge.invoke(v__dollar.val, [@bridge.value("share-link-field")]),
            "hidden",
            @bridge.value(true),
          )
          |> ignore
          @bridge.call(v_dialog.val, "showModal", []) |> ignore
          @bridge.invoke(v_fit_dialog, []) |> ignore
          @bridge.invoke(v_prepare.val, []) |> ignore
          @bridge.missing
        }),
      ),
      (
        "update",
        @bridge.value(() => {
          if @bridge.truth(
              @bridge.and_then(v_entry_id.val, () => {
                @bridge.value(
                  !@bridge.truth(
                    @bridge.invoke(v_shareable_entry.val, [
                      @bridge.invoke(v_get_state, []),
                      v_entry_id.val,
                    ]),
                  ),
                )
              }),
            ) {
            @bridge.invoke(v_close.val, []) |> ignore
          }
          @bridge.missing
        }),
      ),
      ("close", v_close.val),
    ])
  })
  @bridge.object([
    ("suggestedTitle", v_suggested_title.val),
    ("archivedShareHref", v_archived_share_href.val),
    ("publicShareLink", v_public_share_link.val),
    ("shareableEntry", v_shareable_entry.val),
    ("shareCaption", v_share_caption.val),
    ("coffeeShare", v_coffee_share.val),
  ])
}
