///|
/// src/ui/assets/moonsuite-i18n.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_catalogs : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_zh_hans : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__c_o_o_k_i_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__s_t_o_r_a_g_e : Ref[@bridge.V] = Ref(@bridge.missing)
  let v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v__v_a_l_i_d__p_r_e_f_e_r_e_n_c_e_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_normalized_preference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_window_name_preference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected_preference : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_selected_locale : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_store_locale : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_escape_regex : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_compile_template : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_zh_template_patterns : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_format_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_message : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_element_params : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_translate_keyed_element : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_translate_text : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_translate : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_install_selector : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_boot : Ref[@bridge.V] = Ref(@bridge.missing)
  v_normalized_preference.val = @bridge.value((v_value : @bridge.V) => {
    return if @bridge.truth(
        @bridge.call(v__v_a_l_i_d__p_r_e_f_e_r_e_n_c_e_s.val, "has", [v_value]),
      ) {
      v_value
    } else {
      @bridge.null_value
    }
  })
  v_window_name_preference.val = @bridge.value(() => {
    return if @bridge.truth(
        @bridge.call(
          @bridge.get(@bridge.global("window"), "name"),
          "startsWith",
          [v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val],
        ),
      ) {
      @bridge.invoke(v_normalized_preference.val, [
        @bridge.call(@bridge.get(@bridge.global("window"), "name"), "slice", [
          @bridge.get(v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val, "length"),
        ]),
      ])
    } else {
      @bridge.null_value
    }
  })
  v_selected_preference.val = @bridge.value(() => {
    let v_cookie : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_query : @bridge.V = @bridge.invoke(v_normalized_preference.val, [
      @bridge.call(
        @bridge.construct(@bridge.global("URLSearchParams"), [
          @bridge.get(@bridge.global("location"), "search"),
        ]),
        "get",
        [@bridge.value("locale")],
      ),
    ])
    v_cookie.val = @bridge.call(
      @bridge.get(@bridge.global("document"), "cookie"),
      "match",
      [
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.add(
            @bridge.add(@bridge.value("(?:^|; )"), v__c_o_o_k_i_e.val),
            @bridge.value("=([^;]+)"),
          ),
        ]),
      ],
    )
    let v_stored_cookie : @bridge.V = if @bridge.truth(v_cookie.val) {
      @bridge.invoke(v_normalized_preference.val, [
        @bridge.invoke(@bridge.global("decodeURIComponent"), [
          @bridge.get(v_cookie.val, @bridge.text(@bridge.value(1))),
        ]),
      ])
    } else {
      @bridge.null_value
    }
    return @bridge.alternative(
      @bridge.alternative(
        @bridge.alternative(
          @bridge.alternative(v_query, () => v_stored_cookie),
          () => @bridge.invoke(v_window_name_preference.val, []),
        ),
        () => {
          @bridge.invoke(v_normalized_preference.val, [
            @bridge.call(@bridge.global("localStorage"), "getItem", [
              v__s_t_o_r_a_g_e.val,
            ]),
          ])
        },
      ),
      () => @bridge.value("system"),
    )
  })
  v_selected_locale.val = @bridge.value(() => {
    let v_preference : @bridge.V = @bridge.invoke(v_selected_preference.val, [])
    let v_raw : @bridge.V = if @bridge.truth(
        @bridge.value(@bridge.equal(v_preference, @bridge.value("system"))),
      ) {
      @bridge.alternative(
        @bridge.alternative(
          @bridge.get(
            @bridge.get(@bridge.global("navigator"), "languages"),
            @bridge.text(@bridge.value(0)),
          ),
          () => @bridge.get(@bridge.global("navigator"), "language"),
        ),
        () => @bridge.value("en-US"),
      )
    } else {
      v_preference
    }
    return if @bridge.truth(
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^(zh(?:-|_)(?:Hans|CN|SG)|zh$)"),
            @bridge.value("i"),
          ]),
          "test",
          [v_raw],
        ),
      ) {
      @bridge.value("zh-Hans")
    } else {
      @bridge.value("en-US")
    }
  })
  v_store_locale.val = @bridge.value((v_locale : @bridge.V) => {
    let mut v_locale = v_locale
    ({
      v_locale = @bridge.alternative(
        @bridge.invoke(v_normalized_preference.val, [v_locale]),
        () => @bridge.value("system"),
      )
      v_locale
    })
    |> ignore
    @bridge.put(
      @bridge.global("document"),
      "cookie",
      @bridge.add(
        @bridge.add(
          @bridge.add(v__c_o_o_k_i_e.val, @bridge.value("=")),
          @bridge.invoke(@bridge.global("encodeURIComponent"), [v_locale]),
        ),
        @bridge.value("; Path=/; Max-Age=31536000; SameSite=Lax"),
      ),
    )
    |> ignore
    @bridge.call(@bridge.global("localStorage"), "setItem", [
      v__s_t_o_r_a_g_e.val,
      v_locale,
    ])
    |> ignore
    @bridge.put(
      @bridge.global("window"),
      "name",
      @bridge.add(v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val, v_locale),
    )
    |> ignore
    @bridge.call(@bridge.global("location"), "reload", []) |> ignore
    @bridge.missing
  })
  v_escape_regex.val = @bridge.value((v_value : @bridge.V) => {
    return @bridge.call(v_value, "replace", [
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("[.*+?^\\x24{}()|[\\]\\\\]"),
        @bridge.value("g"),
      ]),
      @bridge.value("\\$&"),
    ])
  })
  v_compile_template.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_7063 : @bridge.V = arg_0
    let v_source : @bridge.V = @bridge.get(group_7063, "source")
    let v_target : @bridge.V = @bridge.get(group_7063, "target")
    let v_names : @bridge.V = @bridge.list([])
    let mut v_cursor : @bridge.V = @bridge.value(0)
    let mut v_pattern : @bridge.V = @bridge.value("^")
    for
      item_7146 in @bridge.entries(
        @bridge.call(v_source, "matchAll", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\{([A-Za-z][A-Za-z0-9_]*)\\}"),
            @bridge.value("g"),
          ]),
        ]),
      ) {
      let v_match : @bridge.V = item_7146
      ({
        v_pattern = @bridge.add(
          v_pattern,
          @bridge.add(
            @bridge.invoke(v_escape_regex.val, [
              @bridge.call(v_source, "slice", [
                v_cursor,
                @bridge.get(v_match, "index"),
              ]),
            ]),
            @bridge.value("(.+?)"),
          ),
        )
        v_pattern
      })
      |> ignore
      @bridge.call(v_names, "push", [
        @bridge.get(v_match, @bridge.text(@bridge.value(1))),
      ])
      |> ignore
      ({
        v_cursor = @bridge.add(
          @bridge.get(v_match, "index"),
          @bridge.get(
            @bridge.get(v_match, @bridge.text(@bridge.value(0))),
            "length",
          ),
        )
        v_cursor
      })
      |> ignore
    }
    ({
      v_pattern = @bridge.add(
        v_pattern,
        @bridge.add(
          @bridge.invoke(v_escape_regex.val, [
            @bridge.call(v_source, "slice", [v_cursor]),
          ]),
          @bridge.value("$"),
        ),
      )
      v_pattern
    })
    |> ignore
    return @bridge.object([
      ("regex", @bridge.construct(@bridge.global("RegExp"), [v_pattern])),
      ("names", v_names),
      ("target", v_target),
    ])
  })
  v_format_message.val = @bridge.value((
    v_message : @bridge.V,
    arg_1 : @bridge.V,
  ) => {
    let v_params : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    return @bridge.call(v_message, "replace", [
      @bridge.construct(@bridge.global("RegExp"), [
        @bridge.value("\\{([A-Za-z][A-Za-z0-9_]*)\\}"),
        @bridge.value("g"),
      ]),
      @bridge.value((v_match : @bridge.V, v_name : @bridge.V) => {
        if @bridge.truth(
            @bridge.call(
              @bridge.get(
                @bridge.get(@bridge.global("Object"), "prototype"),
                "hasOwnProperty",
              ),
              "call",
              [v_params, v_name],
            ),
          ) {
          @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_params, @bridge.text(v_name)),
          ])
        } else {
          v_match
        }
      }),
    ])
  })
  v_message.val = @bridge.value((v_key : @bridge.V, arg_1 : @bridge.V) => {
    let v_params : @bridge.V = @bridge.defaulted(arg_1, () => @bridge.object([]))
    let v_locale : @bridge.V = @bridge.invoke(v_selected_locale.val, [])
    let v_template : @bridge.V = @bridge.or_else(
      @bridge.or_else(
        @bridge.get(
          @bridge.get(v_catalogs.val, @bridge.text(v_locale)),
          @bridge.text(v_key),
        ),
        () => {
          @bridge.get(
            @bridge.get(v_catalogs.val, @bridge.text(@bridge.value("en-US"))),
            @bridge.text(v_key),
          )
        },
      ),
      () => v_key,
    )
    return @bridge.invoke(v_format_message.val, [v_template, v_params])
  })
  v_element_params.val = @bridge.value((v_element : @bridge.V) => {
    match
      @bridge.attempt(() => {
        return Some(
          @bridge.call(@bridge.global("JSON"), "parse", [
            @bridge.alternative(
              @bridge.call(v_element, "getAttribute", [
                @bridge.value("data-i18n-params"),
              ]),
              () => @bridge.value("{}"),
            ),
          ]),
        )
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => return @bridge.object([])
    }
    @bridge.missing
  })
  v_translate_keyed_element.val = @bridge.value((v_element : @bridge.V) => {
    let v_key : @bridge.V = @bridge.call(v_element, "getAttribute", [
      @bridge.value("data-i18n"),
    ])
    if @bridge.truth(v_key) {
      let v_translated : @bridge.V = @bridge.invoke(v_message.val, [
        v_key,
        @bridge.invoke(v_element_params.val, [v_element]),
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_element, "textContent"), v_translated),
          ),
        ) {
        @bridge.put(v_element, "textContent", v_translated) |> ignore
      }
    }
    for
      item_8353 in @bridge.entries(
        @bridge.list([
          @bridge.value("placeholder"),
          @bridge.value("title"),
          @bridge.value("aria-label"),
        ]),
      ) {
      let v_attribute : @bridge.V = item_8353
      let v_attribute_key : @bridge.V = @bridge.call(
        v_element,
        "getAttribute",
        [@bridge.add(@bridge.value("data-i18n-"), v_attribute)],
      )
      if @bridge.truth(v_attribute_key) {
        let v_translated : @bridge.V = @bridge.invoke(v_message.val, [
          v_attribute_key,
          @bridge.invoke(v_element_params.val, [v_element]),
        ])
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.call(v_element, "getAttribute", [v_attribute]),
                v_translated,
              ),
            ),
          ) {
          @bridge.call(v_element, "setAttribute", [v_attribute, v_translated])
          |> ignore
        }
      }
    }
    @bridge.missing
  })
  v_translate_text.val = @bridge.value((v_text : @bridge.V) => {
    let v_leading : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_text, "match", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^\\s*"),
            @bridge.value(""),
          ]),
        ]),
        @bridge.text(@bridge.value(0)),
      ),
      () => @bridge.value(""),
    )
    let v_trailing : @bridge.V = @bridge.alternative(
      @bridge.get(
        @bridge.call(v_text, "match", [
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\s*$"),
            @bridge.value(""),
          ]),
        ]),
        @bridge.text(@bridge.value(0)),
      ),
      () => @bridge.value(""),
    )
    let v_core : @bridge.V = @bridge.call(v_text, "slice", [
      @bridge.get(v_leading, "length"),
      @bridge.value(
        @bridge.number(@bridge.get(v_text, "length")) -
        @bridge.number(@bridge.get(v_trailing, "length")),
      ),
    ])
    if @bridge.truth(
        @bridge.call(@bridge.global("Reflect"), "has", [v_zh_hans.val, v_core]),
      ) {
      return @bridge.add(
        @bridge.add(v_leading, @bridge.get(v_zh_hans.val, @bridge.text(v_core))),
        v_trailing,
      )
    }
    for item_8974 in @bridge.entries(v_zh_template_patterns.val) {
      let v_template : @bridge.V = item_8974
      let v_match : Ref[@bridge.V] = Ref(@bridge.missing)
      v_match.val = @bridge.call(v_core, "match", [
        @bridge.get(v_template, "regex"),
      ])
      if @bridge.truth(@bridge.value(!@bridge.truth(v_match.val))) {
        continue
      }
      let v_params : @bridge.V = @bridge.call(
        @bridge.global("Object"),
        "fromEntries",
        [
          @bridge.call(@bridge.get(v_template, "names"), "map", [
            @bridge.value((v_name : @bridge.V, v_index : @bridge.V) => {
              @bridge.list([
                v_name,
                @bridge.get(
                  v_match.val,
                  @bridge.text(@bridge.add(v_index, @bridge.value(1))),
                ),
              ])
            }),
          ]),
        ],
      )
      return @bridge.add(
        @bridge.add(
          v_leading,
          @bridge.invoke(v_format_message.val, [
            @bridge.get(v_template, "target"),
            v_params,
          ]),
        ),
        v_trailing,
      )
    }
    return v_text
  })
  v_translate.val = @bridge.value((v_root : @bridge.V) => {
    if @bridge.truth(
        @bridge.method_if(v_root, "closest", [
          @bridge.value(
            "[data-i18n-scope=\"content\"],[data-i18n-scope=\"technical\"],[translate=\"no\"]",
          ),
        ]),
      ) {
      return @bridge.missing
    }
    for
      item_9424 in @bridge.entries(
        @bridge.alternative(
          @bridge.method_if(v_root, "querySelectorAll", [
            @bridge.value(
              "[data-i18n],[data-i18n-placeholder],[data-i18n-title],[data-i18n-aria-label]",
            ),
          ]),
          () => @bridge.list([]),
        ),
      ) {
      let v_element : @bridge.V = item_9424
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(v_element, "closest", [
                @bridge.value(
                  "[data-i18n-scope=\"content\"],[data-i18n-scope=\"technical\"],[translate=\"no\"]",
                ),
              ]),
            ),
          ),
        ) {
        @bridge.invoke(v_translate_keyed_element.val, [v_element]) |> ignore
      }
    }
    if @bridge.truth(
        @bridge.method_if(v_root, "matches", [
          @bridge.value(
            "[data-i18n],[data-i18n-placeholder],[data-i18n-title],[data-i18n-aria-label]",
          ),
        ]),
      ) {
      @bridge.invoke(v_translate_keyed_element.val, [v_root]) |> ignore
    }
    if @bridge.truth(
        @bridge.value(
          !@bridge.equal(
            @bridge.invoke(v_selected_locale.val, []),
            @bridge.value("zh-Hans"),
          ),
        ),
      ) {
      return @bridge.missing
    }
    let v_walker : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createTreeWalker",
      [
        v_root,
        @bridge.get(@bridge.global("NodeFilter"), "SHOW_TEXT"),
        @bridge.object([
          (
            "acceptNode",
            @bridge.value((v_node : @bridge.V) => {
              return if @bridge.truth(
                  @bridge.and_then(
                    @bridge.and_then(
                      @bridge.and_then(
                        @bridge.call(
                          @bridge.construct(@bridge.global("RegExp"), [
                            @bridge.value("\\S"),
                            @bridge.value(""),
                          ]),
                          "test",
                          [
                            @bridge.alternative(
                              @bridge.get(v_node, "nodeValue"),
                              () => @bridge.value(""),
                            ),
                          ],
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.call(
                                @bridge.list([
                                  @bridge.value("SCRIPT"),
                                  @bridge.value("STYLE"),
                                  @bridge.value("CODE"),
                                  @bridge.value("PRE"),
                                  @bridge.value("TEXTAREA"),
                                ]),
                                "includes",
                                [
                                  @bridge.get(
                                    @bridge.get(v_node, "parentElement"),
                                    "tagName",
                                  ),
                                ],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          !@bridge.truth(
                            @bridge.method_if(
                              @bridge.get(v_node, "parentElement"),
                              "closest",
                              [
                                @bridge.value(
                                  "[data-i18n-scope=\"content\"],[data-i18n-scope=\"technical\"],[translate=\"no\"]",
                                ),
                              ],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.method_if(
                            @bridge.get(v_node, "parentElement"),
                            "closest",
                            [@bridge.value("[data-i18n]")],
                          ),
                        ),
                      )
                    },
                  ),
                ) {
                @bridge.get(@bridge.global("NodeFilter"), "FILTER_ACCEPT")
              } else {
                @bridge.get(@bridge.global("NodeFilter"), "FILTER_REJECT")
              }
            }),
          ),
        ]),
      ],
    )
    let v_nodes : @bridge.V = @bridge.list([])
    while @bridge.truth(@bridge.call(v_walker, "nextNode", [])) {
      @bridge.call(v_nodes, "push", [@bridge.get(v_walker, "currentNode")])
      |> ignore
    }
    for item_10477 in @bridge.entries(v_nodes) {
      let v_node : @bridge.V = item_10477
      let v_translated : @bridge.V = @bridge.invoke(v_translate_text.val, [
        @bridge.alternative(@bridge.get(v_node, "nodeValue"), () => {
          @bridge.value("")
        }),
      ])
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(@bridge.get(v_node, "nodeValue"), v_translated),
          ),
        ) {
        @bridge.put(v_node, "nodeValue", v_translated) |> ignore
      }
    }
    for
      item_10639 in @bridge.entries(
        @bridge.alternative(
          @bridge.method_if(v_root, "querySelectorAll", [
            @bridge.value("[placeholder],[title],[aria-label]"),
          ]),
          () => @bridge.list([]),
        ),
      ) {
      let v_element : @bridge.V = item_10639
      for
        item_10736 in @bridge.entries(
          @bridge.list([
            @bridge.value("placeholder"),
            @bridge.value("title"),
            @bridge.value("aria-label"),
          ]),
        ) {
        let v_attribute : @bridge.V = item_10736
        if @bridge.truth(@bridge.call(v_element, "hasAttribute", [v_attribute])) {
          let v_translated : @bridge.V = @bridge.invoke(v_translate_text.val, [
            @bridge.alternative(
              @bridge.call(v_element, "getAttribute", [v_attribute]),
              () => @bridge.value(""),
            ),
          ])
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_element, "getAttribute", [v_attribute]),
                  v_translated,
                ),
              ),
            ) {
            @bridge.call(v_element, "setAttribute", [v_attribute, v_translated])
            |> ignore
          }
        }
      }
    }
    if @bridge.truth(
        @bridge.method_if(v_root, "matches", [
          @bridge.value("[placeholder],[title],[aria-label]"),
        ]),
      ) {
      for
        item_11117 in @bridge.entries(
          @bridge.list([
            @bridge.value("placeholder"),
            @bridge.value("title"),
            @bridge.value("aria-label"),
          ]),
        ) {
        let v_attribute : @bridge.V = item_11117
        if @bridge.truth(@bridge.call(v_root, "hasAttribute", [v_attribute])) {
          let v_translated : @bridge.V = @bridge.invoke(v_translate_text.val, [
            @bridge.alternative(
              @bridge.call(v_root, "getAttribute", [v_attribute]),
              () => @bridge.value(""),
            ),
          ])
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_root, "getAttribute", [v_attribute]),
                  v_translated,
                ),
              ),
            ) {
            @bridge.call(v_root, "setAttribute", [v_attribute, v_translated])
            |> ignore
          }
        }
      }
    }
    @bridge.missing
  })
  v_install_selector.val = @bridge.value(() => {
    if @bridge.truth(
        @bridge.call(@bridge.global("document"), "getElementById", [
          @bridge.value("moonsuite-language"),
        ]),
      ) {
      return @bridge.missing
    }
    let v_label : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("label")],
    )
    @bridge.put(v_label, "id", @bridge.value("moonsuite-language")) |> ignore
    let v_language_label : @bridge.V = if @bridge.truth(
        @bridge.value(
          @bridge.equal(
            @bridge.invoke(v_selected_locale.val, []),
            @bridge.value("zh-Hans"),
          ),
        ),
      ) {
      @bridge.value("界面语言")
    } else {
      @bridge.value("Interface language")
    }
    @bridge.call(v_label, "setAttribute", [
      @bridge.value("aria-label"),
      v_language_label,
    ])
    |> ignore
    @bridge.call(@bridge.global("Object"), "assign", [
      @bridge.get(v_label, "style"),
      @bridge.object([
        ("position", @bridge.value("fixed")),
        ("right", @bridge.value("14px")),
        ("bottom", @bridge.value("14px")),
        ("zIndex", @bridge.value("2147483647")),
        ("padding", @bridge.value("6px")),
        ("border", @bridge.value("1px solid rgba(148,163,184,.45)")),
        ("borderRadius", @bridge.value("10px")),
        ("background", @bridge.value("rgba(255,255,255,.94)")),
        ("boxShadow", @bridge.value("0 8px 28px rgba(15,23,42,.16)")),
      ]),
    ])
    |> ignore
    let v_select : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("select")],
    )
    @bridge.call(v_select, "setAttribute", [
      @bridge.value("aria-label"),
      v_language_label,
    ])
    |> ignore
    @bridge.put(
      @bridge.get(v_select, "style"),
      "cssText",
      @bridge.value(
        "border:0;background:transparent;color:#0f172a;font:600 13px system-ui;cursor:pointer",
      ),
    )
    |> ignore
    @bridge.put(
      v_select,
      "innerHTML",
      @bridge.value(
        "<option value=\"system\">System / 跟随系统</option><option value=\"en-US\">English</option><option value=\"zh-Hans\">简体中文</option>",
      ),
    )
    |> ignore
    @bridge.put(
      v_select,
      "value",
      @bridge.invoke(v_selected_preference.val, []),
    )
    |> ignore
    @bridge.call(v_select, "addEventListener", [
      @bridge.value("change"),
      @bridge.value(() => {
        @bridge.invoke(v_store_locale.val, [@bridge.get(v_select, "value")])
      }),
    ])
    |> ignore
    @bridge.call(v_label, "append", [v_select]) |> ignore
    @bridge.call(@bridge.get(@bridge.global("document"), "body"), "append", [
      v_label,
    ])
    |> ignore
    @bridge.missing
  })
  v_boot.val = @bridge.value(() => {
    let v_locale : @bridge.V = @bridge.invoke(v_selected_locale.val, [])
    @bridge.put(
      @bridge.global("window"),
      "name",
      @bridge.add(
        v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val,
        @bridge.invoke(v_selected_preference.val, []),
      ),
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.global("document"), "documentElement"),
      "lang",
      v_locale,
    )
    |> ignore
    @bridge.put(
      @bridge.get(@bridge.global("document"), "documentElement"),
      "dir",
      @bridge.value("ltr"),
    )
    |> ignore
    if @bridge.truth(
        @bridge.value(@bridge.equal(v_locale, @bridge.value("zh-Hans"))),
      ) {
      @bridge.put(
        @bridge.get(@bridge.get(@bridge.global("document"), "body"), "style"),
        "fontFamily",
        @bridge.value(
          "'PingFang SC','Microsoft YaHei','Noto Sans CJK SC',system-ui,sans-serif",
        ),
      )
      |> ignore
    }
    @bridge.invoke(v_translate.val, [
      @bridge.get(@bridge.global("document"), "body"),
    ])
    |> ignore
    @bridge.invoke(v_install_selector.val, []) |> ignore
    @bridge.call(
      @bridge.construct(@bridge.global("MutationObserver"), [
        @bridge.value((v_records : @bridge.V) => {
          for item_12978 in @bridge.entries(v_records) {
            let v_record : @bridge.V = item_12978
            if @bridge.truth(
                @bridge.value(
                  @bridge.equal(
                    @bridge.get(v_record, "type"),
                    @bridge.value("childList"),
                  ),
                ),
              ) {
              for
                item_13049 in @bridge.entries(
                  @bridge.get(v_record, "addedNodes"),
                ) {
                let v_node : @bridge.V = item_13049
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_node, "nodeType"),
                        @bridge.get(@bridge.global("Node"), "ELEMENT_NODE"),
                      ),
                    ),
                  ) {
                  @bridge.invoke(v_translate.val, [v_node]) |> ignore
                } else if @bridge.truth(
                    @bridge.and_then(
                      @bridge.value(
                        @bridge.equal(
                          @bridge.get(v_node, "nodeType"),
                          @bridge.get(@bridge.global("Node"), "TEXT_NODE"),
                        ),
                      ),
                      () => @bridge.get(v_node, "parentElement"),
                    ),
                  ) {
                  @bridge.invoke(v_translate.val, [
                    @bridge.get(v_node, "parentElement"),
                  ])
                  |> ignore
                }
              }
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_record, "type"),
                      @bridge.value("characterData"),
                    ),
                  ),
                  () => {
                    @bridge.get(
                      @bridge.get(v_record, "target"),
                      "parentElement",
                    )
                  },
                ),
              ) {
              @bridge.invoke(v_translate.val, [
                @bridge.get(@bridge.get(v_record, "target"), "parentElement"),
              ])
              |> ignore
            }
            if @bridge.truth(
                @bridge.and_then(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.get(v_record, "type"),
                      @bridge.value("attributes"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(@bridge.get(v_record, "target"), "nodeType"),
                        @bridge.get(@bridge.global("Node"), "ELEMENT_NODE"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.invoke(v_translate.val, [@bridge.get(v_record, "target")])
              |> ignore
            }
          }
          @bridge.missing
        }),
      ]),
      "observe",
      [
        @bridge.get(@bridge.global("document"), "body"),
        @bridge.object([
          ("childList", @bridge.value(true)),
          ("characterData", @bridge.value(true)),
          ("attributes", @bridge.value(true)),
          (
            "attributeFilter",
            @bridge.list([
              @bridge.value("placeholder"),
              @bridge.value("title"),
              @bridge.value("aria-label"),
              @bridge.value("data-i18n"),
              @bridge.value("data-i18n-params"),
            ]),
          ),
          ("subtree", @bridge.value(true)),
        ]),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_catalogs.val = @bridge.object([
    (
      "en-US",
      @bridge.object([
        ("common.refresh", @bridge.value("Refresh")),
        ("common.save", @bridge.value("Save")),
        ("common.cancel", @bridge.value("Cancel")),
        ("common.open", @bridge.value("Open")),
        ("common.close", @bridge.value("Close")),
        ("common.search", @bridge.value("Search")),
        ("common.settings", @bridge.value("Settings")),
        ("common.loading", @bridge.value("Loading")),
        ("common.ready", @bridge.value("Ready")),
        ("common.start", @bridge.value("Start")),
        ("common.stop", @bridge.value("Stop")),
        ("common.status", @bridge.value("Status")),
        ("common.error", @bridge.value("Error")),
        ("town.overview", @bridge.value("Overview")),
        ("town.activity", @bridge.value("Activity")),
        ("town.requests", @bridge.value("Requests")),
        ("town.review", @bridge.value("Review")),
        ("town.workers", @bridge.value("Workers")),
        ("town.services", @bridge.value("Services")),
        ("town.ecosystem", @bridge.value("Ecosystem")),
        ("town.submit_request", @bridge.value("Submit request")),
        ("town.operator", @bridge.value("Operator")),
        ("town.book", @bridge.value("Book")),
        ("town.map", @bridge.value("Map")),
        ("town.live_data", @bridge.value("Live town data")),
        ("town.connecting", @bridge.value("Connecting…")),
        ("town.open_status", @bridge.value("Open status")),
        ("town.health", @bridge.value("Health")),
        ("town.checking_snapshot", @bridge.value("Checking snapshot")),
        ("town.watches", @bridge.value("Watches")),
        ("town.ready_save", @bridge.value("Ready to save")),
        ("town.attention", @bridge.value("Attention")),
        ("town.clear", @bridge.value("Clear")),
        ("town.no_blockers", @bridge.value("No blockers")),
        ("town.books", @bridge.value("Books")),
        ("town.no_setup", @bridge.value("No setup pending")),
        ("town.request_desk", @bridge.value("Request Desk")),
        ("town.standing_watch", @bridge.value("Standing watch")),
        ("town.evidence_book", @bridge.value("Evidence book")),
        ("town.queue", @bridge.value("Queue")),
        ("town.connect", @bridge.value("Connect town")),
        ("town.runtime_state", @bridge.value("Runtime state")),
        ("town.no_snapshot", @bridge.value("No live town snapshot")),
        ("town.latest_signal", @bridge.value("Latest signal")),
        ("town.waiting", @bridge.value("Town readiness waiting")),
        ("town.areas", @bridge.value("Town Areas")),
        ("town.districts", @bridge.value("Districts")),
        ("town.residents", @bridge.value("Residents")),
        ("town.quests", @bridge.value("Quests")),
        ("town.social", @bridge.value("Social")),
        ("town.wenyu_map", @bridge.value("Wenyu Map")),
        ("town.connecting_plain", @bridge.value("Connecting")),
        ("town.review_clear", @bridge.value("Review clear")),
        (
          "town.connecting_runtime",
          @bridge.value("Connecting to the town runtime"),
        ),
        (
          "town.checking_projection",
          @bridge.value("Moontown is checking the local town projection."),
        ),
        (
          "town.refresh_instruction",
          @bridge.value(
            "Refresh town status or run one check cycle before relying on unattended monitoring.",
          ),
        ),
        ("town.signals", @bridge.value("Signals")),
      ]),
    ),
    (
      "zh-Hans",
      @bridge.object([
        ("common.refresh", @bridge.value("刷新")),
        ("common.save", @bridge.value("保存")),
        ("common.cancel", @bridge.value("取消")),
        ("common.open", @bridge.value("打开")),
        ("common.close", @bridge.value("关闭")),
        ("common.search", @bridge.value("搜索")),
        ("common.settings", @bridge.value("设置")),
        ("common.loading", @bridge.value("正在加载")),
        ("common.ready", @bridge.value("就绪")),
        ("common.start", @bridge.value("启动")),
        ("common.stop", @bridge.value("停止")),
        ("common.status", @bridge.value("状态")),
        ("common.error", @bridge.value("错误")),
        ("town.overview", @bridge.value("概览")),
        ("town.activity", @bridge.value("活动")),
        ("town.requests", @bridge.value("请求")),
        ("town.review", @bridge.value("审核")),
        ("town.workers", @bridge.value("工作者")),
        ("town.services", @bridge.value("服务")),
        ("town.ecosystem", @bridge.value("生态系统")),
        ("town.submit_request", @bridge.value("提交请求")),
        ("town.operator", @bridge.value("操作员")),
        ("town.book", @bridge.value("书籍")),
        ("town.map", @bridge.value("地图")),
        ("town.live_data", @bridge.value("城镇实时数据")),
        ("town.connecting", @bridge.value("连接中…")),
        ("town.open_status", @bridge.value("打开状态")),
        ("town.health", @bridge.value("健康状态")),
        ("town.checking_snapshot", @bridge.value("正在检查快照")),
        ("town.watches", @bridge.value("监视项")),
        ("town.ready_save", @bridge.value("可以保存")),
        ("town.attention", @bridge.value("注意事项")),
        ("town.clear", @bridge.value("清除")),
        ("town.no_blockers", @bridge.value("没有阻碍")),
        ("town.books", @bridge.value("书籍")),
        ("town.no_setup", @bridge.value("没有待处理设置")),
        ("town.request_desk", @bridge.value("请求桌面支持")),
        ("town.standing_watch", @bridge.value("持续监视")),
        ("town.evidence_book", @bridge.value("证据书籍")),
        ("town.queue", @bridge.value("队列")),
        ("town.connect", @bridge.value("连接城镇")),
        ("town.runtime_state", @bridge.value("运行时状态")),
        ("town.no_snapshot", @bridge.value("暂无城镇实时快照")),
        ("town.latest_signal", @bridge.value("最新信号")),
        ("town.waiting", @bridge.value("正在等待城镇就绪")),
        ("town.areas", @bridge.value("城镇区域")),
        ("town.districts", @bridge.value("区域")),
        ("town.residents", @bridge.value("居民")),
        ("town.quests", @bridge.value("任务")),
        ("town.social", @bridge.value("社交")),
        ("town.wenyu_map", @bridge.value("文娱地图")),
        ("town.connecting_plain", @bridge.value("连接中")),
        ("town.review_clear", @bridge.value("审核无阻碍")),
        (
          "town.connecting_runtime",
          @bridge.value("正在连接城镇运行时"),
        ),
        (
          "town.checking_projection",
          @bridge.value("Moontown 正在检查本地城镇投影。"),
        ),
        (
          "town.refresh_instruction",
          @bridge.value(
            "在依赖无人值守监控前，请刷新城镇状态或运行一次检查周期。",
          ),
        ),
        ("town.signals", @bridge.value("信号")),
      ]),
    ),
  ])
  v_zh_hans.val = @bridge.object([
    ("Refresh", @bridge.value("刷新")),
    ("Save", @bridge.value("保存")),
    ("Cancel", @bridge.value("取消")),
    ("Open", @bridge.value("打开")),
    ("Close", @bridge.value("关闭")),
    ("Search", @bridge.value("搜索")),
    ("Settings", @bridge.value("设置")),
    ("Loading", @bridge.value("正在加载")),
    ("Ready", @bridge.value("就绪")),
    ("Start", @bridge.value("启动")),
    ("Stop", @bridge.value("停止")),
    ("Status", @bridge.value("状态")),
    ("Error", @bridge.value("错误")),
    ("Overview", @bridge.value("概览")),
    ("Activity", @bridge.value("活动")),
    ("Requests", @bridge.value("请求")),
    ("Review", @bridge.value("审核")),
    ("Workers", @bridge.value("工作者")),
    ("Services", @bridge.value("服务")),
    ("Ecosystem", @bridge.value("生态系统")),
    ("Submit request", @bridge.value("提交请求")),
    ("Operator", @bridge.value("操作员")),
    ("Book", @bridge.value("书籍")),
    ("Map", @bridge.value("地图")),
    ("Live town data", @bridge.value("城镇实时数据")),
    ("Connecting…", @bridge.value("连接中…")),
    ("Open status", @bridge.value("打开状态")),
    ("Health", @bridge.value("健康状态")),
    ("Checking snapshot", @bridge.value("正在检查快照")),
    ("Watches", @bridge.value("监视项")),
    ("Ready to save", @bridge.value("可以保存")),
    ("Attention", @bridge.value("注意事项")),
    ("Clear", @bridge.value("清除")),
    ("No blockers", @bridge.value("没有阻碍")),
    ("Books", @bridge.value("书籍")),
    ("No setup pending", @bridge.value("没有待处理设置")),
    ("Request Desk", @bridge.value("请求桌面支持")),
    ("Standing watch", @bridge.value("持续监视")),
    ("Evidence book", @bridge.value("证据书籍")),
    ("Queue", @bridge.value("队列")),
    ("Connect town", @bridge.value("连接城镇")),
    ("Runtime state", @bridge.value("运行时状态")),
    ("No live town snapshot", @bridge.value("暂无城镇实时快照")),
    ("Latest signal", @bridge.value("最新信号")),
    ("Town readiness waiting", @bridge.value("正在等待城镇就绪")),
    ("Town Areas", @bridge.value("城镇区域")),
    ("Districts", @bridge.value("区域")),
    ("Residents", @bridge.value("居民")),
    ("Quests", @bridge.value("任务")),
    ("Social", @bridge.value("社交")),
    ("Wenyu Map", @bridge.value("文娱地图")),
    ("Connecting", @bridge.value("连接中")),
    ("Review clear", @bridge.value("审核无阻碍")),
    (
      "Connecting to the town runtime",
      @bridge.value("正在连接城镇运行时"),
    ),
    (
      "Moontown is checking the local town projection.",
      @bridge.value("Moontown 正在检查本地城镇投影。"),
    ),
    (
      "Refresh town status or run one check cycle before relying on unattended monitoring.",
      @bridge.value(
        "在依赖无人值守监控前，请刷新城镇状态或运行一次检查周期。",
      ),
    ),
    ("Signals", @bridge.value("信号")),
  ])
  let v_zh_hans_templates : @bridge.V = @bridge.list([])
  v__c_o_o_k_i_e.val = @bridge.value("moonsuite_interface_locale")
  v__s_t_o_r_a_g_e.val = @bridge.value("moonsuite.interfaceLocale")
  v__w_i_n_d_o_w__n_a_m_e__p_r_e_f_i_x.val = @bridge.value("moonsuite-locale:")
  v__v_a_l_i_d__p_r_e_f_e_r_e_n_c_e_s.val = @bridge.construct(
    @bridge.global("Set"),
    [
      @bridge.list([
        @bridge.value("system"),
        @bridge.value("en-US"),
        @bridge.value("zh-Hans"),
      ]),
    ],
  )
  v_zh_template_patterns.val = @bridge.call(v_zh_hans_templates, "map", [
    v_compile_template.val,
  ])
  @bridge.put(
    @bridge.global("window"),
    "MoonSuiteI18n",
    @bridge.call(@bridge.global("Object"), "freeze", [
      @bridge.object([
        ("locale", v_selected_locale.val),
        ("preference", v_selected_preference.val),
        ("message", v_message.val),
        ("translate", v_translate.val),
      ]),
    ]),
  )
  |> ignore
  if @bridge.truth(
      @bridge.value(
        @bridge.equal(
          @bridge.get(@bridge.global("document"), "readyState"),
          @bridge.value("loading"),
        ),
      ),
    ) {
    @bridge.call(@bridge.global("document"), "addEventListener", [
      @bridge.value("DOMContentLoaded"),
      v_boot.val,
    ])
    |> ignore
  } else {
    @bridge.invoke(v_boot.val, []) |> ignore
  }
  @bridge.object([])
}
