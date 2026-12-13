///|
/// src/ui/rabbita-town/platform-base.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_source : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_storage : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load : Ref[@bridge.V] = Ref(@bridge.missing)
  v_storage.val = @bridge.value(() => {
    let v_values : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
    return {
      let object_276 = @bridge.object([])
      @bridge.call(@bridge.global("Object"), "defineProperty", [
        object_276,
        @bridge.value("length"),
        @bridge.object([
          ("get", @bridge.value(() => { return @bridge.get(v_values, "size") })),
          ("configurable", @bridge.value(true)),
          ("enumerable", @bridge.value(true)),
        ]),
      ])
      |> ignore
      @bridge.put(
        object_276,
        "key",
        @bridge.value((v_index : @bridge.V) => {
          return @bridge.or_else(
            @bridge.get(
              @bridge.list(
                @bridge.spread([
                  @bridge.call(@bridge.global("Array"), "from", [
                    @bridge.call(v_values, "keys", []),
                  ]),
                ]),
              ),
              @bridge.text(v_index),
            ),
            () => @bridge.null_value,
          )
        }),
      )
      |> ignore
      @bridge.put(
        object_276,
        "getItem",
        @bridge.value((v_key : @bridge.V) => {
          return @bridge.or_else(
            @bridge.call(v_values, "get", [
              @bridge.invoke(@bridge.global("String"), [v_key]),
            ]),
            () => @bridge.null_value,
          )
        }),
      )
      |> ignore
      @bridge.put(
        object_276,
        "setItem",
        @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
          @bridge.call(v_values, "set", [
            @bridge.invoke(@bridge.global("String"), [v_key]),
            @bridge.invoke(@bridge.global("String"), [v_value]),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      @bridge.put(
        object_276,
        "removeItem",
        @bridge.value((v_key : @bridge.V) => {
          @bridge.call(v_values, "delete", [
            @bridge.invoke(@bridge.global("String"), [v_key]),
          ])
          |> ignore
          @bridge.missing
        }),
      )
      |> ignore
      object_276
    }
  })
  v_load.val = @bridge.value((
    v_script_path : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
    arg_3 : @bridge.V,
  ) => {
    let v_scope : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.value(
        "webide-" +
        @bridge.text(
          @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
        ) +
        "",
      )
    })
    let v_shared : @bridge.V = @bridge.defaulted(arg_2, () => {
      @bridge.invoke(v_storage.val, [])
    })
    let v_public_platform : @bridge.V = @bridge.defaulted(arg_3, () => {
      @bridge.value(false)
    })
    let v__element : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_location : @bridge.V = @bridge.construct(@bridge.global("URL"), [
      @bridge.value("https://example.test/moontown/"),
    ])
    v__element.val = @bridge.factory(_ => {
      let instance_739 = @bridge.call(@bridge.global("Object"), "create", [
        @bridge.get(@bridge.global("Object"), "prototype"),
      ])
      @bridge.put(
        instance_739,
        "attributes",
        @bridge.construct(@bridge.global("Map"), []),
      )
      |> ignore
      @bridge.put(
        instance_739,
        "getAttribute",
        @bridge.value((v_name : @bridge.V) => {
          return @bridge.or_else(
            @bridge.call(@bridge.get(instance_739, "attributes"), "get", [
              v_name,
            ]),
            () => @bridge.null_value,
          )
        }),
      )
      |> ignore
      instance_739
    })
    @bridge.put(
      @bridge.get(v__element.val, "prototype"),
      "setAttribute",
      @bridge.bind_method(context_890 => {
        @bridge.value((v_name : @bridge.V, v_value : @bridge.V) => {
          @bridge.call(@bridge.get(context_890, "attributes"), "set", [
            v_name, v_value,
          ])
          |> ignore
          @bridge.missing
        })
      }),
    )
    |> ignore
    let v_context : @bridge.V = @bridge.object([
      ("URL", @bridge.global("URL")),
      ("Request", @bridge.global("Request")),
      ("location", v_location),
      ("Element", v__element.val),
      (
        "document",
        @bridge.object([
          (
            "currentScript",
            @bridge.object([
              (
                "src",
                @bridge.value(
                  "https://example.test" + @bridge.text(v_script_path) + "",
                ),
              ),
            ]),
          ),
        ]),
      ),
      ("__MOONTOWN_ACCOUNT_SCOPE", v_scope),
      ("__MOONTOWN_PUBLIC_PLATFORM", v_public_platform),
      ("localStorage", v_shared),
      ("sessionStorage", @bridge.invoke(v_storage.val, [])),
      ("fetch", @bridge.value((v_input : @bridge.V) => { return v_input })),
      (
        "WebSocket",
        @bridge.factory(arguments => {
          let instance_1265 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.invoke(
            @bridge.value((v_url : @bridge.V) => {
              @bridge.put(instance_1265, "url", v_url) |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_1265
        }),
      ),
      (
        "EventSource",
        @bridge.factory(arguments => {
          let instance_1329 = @bridge.call(@bridge.global("Object"), "create", [
            @bridge.get(@bridge.global("Object"), "prototype"),
          ])
          @bridge.invoke(
            @bridge.value((v_url : @bridge.V) => {
              @bridge.put(instance_1329, "url", v_url) |> ignore
              @bridge.missing
            }),
            arguments,
          )
          |> ignore
          instance_1329
        }),
      ),
    ])
    @bridge.put(v_context, "globalThis", v_context) |> ignore
    @bridge.call(@bridge.get(bindings, "vm"), "runInNewContext", [
      v_source.val,
      v_context,
    ])
    |> ignore
    return v_context
  })
  v_source.val = @bridge.invoke(@bridge.get(bindings, "readFileSync"), [
    @bridge.construct(@bridge.global("URL"), [
      @bridge.value("./platform-base.js"),
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ]),
    @bridge.value("utf8"),
  ])
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("hosted MoonTown keeps app traffic under /moontown"),
    @bridge.value(() => {
      let v_app : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/platform-base.js"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/miniapp/me")]),
        @bridge.value("https://example.test/moontown/miniapp/me"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/moontown/api/status")]),
        @bridge.value("/moontown/api/status"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/user/v1/models")]),
        @bridge.value("/user/v1/models"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/account/self.json")]),
        @bridge.value("https://example.test/moontown/account/self.json"),
      ])
      |> ignore
      let v_account : @bridge.V = @bridge.construct(
        @bridge.get(v_app, "Element"),
        [],
      )
      @bridge.call(v_account, "setAttribute", [
        @bridge.value("href"),
        @bridge.value("https://example.test/user/"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_account, "getAttribute", [@bridge.value("href")]),
        @bridge.value("https://example.test/user/"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.construct(@bridge.get(v_app, "WebSocket"), [
            @bridge.value("wss://example.test/events"),
          ]),
          "url",
        ),
        @bridge.value("wss://example.test/moontown/events"),
      ])
      |> ignore
      let v_image : @bridge.V = @bridge.construct(
        @bridge.get(v_app, "Element"),
        [],
      )
      @bridge.call(v_image, "setAttribute", [
        @bridge.value("src"),
        @bridge.value("/tilemap/actors/avatar.png"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_image, "getAttribute", [@bridge.value("src")]),
        @bridge.value("https://example.test/moontown/tilemap/actors/avatar.png"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("standalone MoonTown keeps its existing root paths"),
    @bridge.value(() => {
      let v_app : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/platform-base.js"),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/miniapp/me")]),
        @bridge.value("/miniapp/me"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "weekly archive links stay on their own public route from town and QA mounts",
    ),
    @bridge.value(() => {
      for
        item_2640 in @bridge.entries(
          @bridge.list([
            @bridge.value("/town/platform-base.js"),
            @bridge.value("/coffee-week03-qa/platform-base.js"),
            @bridge.value("/coffee-week02/platform-base.js"),
          ]),
        ) {
        let v_script : @bridge.V = item_2640
        let v_app : @bridge.V = @bridge.invoke(v_load.val, [v_script])
        @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.call(v_app, "fetch", [@bridge.value("/disp-private/")]),
          @bridge.value("/disp-private/"),
        ])
        |> ignore
        for
          item_2864 in @bridge.entries(
            @bridge.list([
              @bridge.value("/disp/#track"),
              @bridge.value("/disp/assets/day.webp"),
              @bridge.value("/coffee-week01/coffee-contest.html"),
              @bridge.value("/coffee-week02/coffee-contest.html?entry=old"),
            ]),
          ) {
          let v_route : @bridge.V = item_2864
          let v_link : @bridge.V = @bridge.construct(
            @bridge.get(v_app, "Element"),
            [],
          )
          @bridge.call(v_link, "setAttribute", [@bridge.value("href"), v_route])
          |> ignore
          @bridge.call(@bridge.get(bindings, "assert"), "equal", [
            @bridge.call(v_link, "getAttribute", [@bridge.value("href")]),
            v_route,
          ])
          |> ignore
        }
        @bridge.call(@bridge.get(bindings, "assert"), "match", [
          @bridge.call(v_app, "fetch", [@bridge.value("/account/self.json")]),
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("\\/account\\/self\\.json$"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.call(@bridge.get(bindings, "assert"), "notEqual", [
          @bridge.call(v_app, "fetch", [
            @bridge.value("/coffee-week02-private/state"),
          ]),
          @bridge.value("/coffee-week02-private/state"),
        ])
        |> ignore
      }
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "personal workspace uses the shared neighborhood without unscoping private APIs",
    ),
    @bridge.value(() => {
      let v_app : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/workspace/platform-base.js"),
      ])
      for
        item_3483 in @bridge.entries(
          @bridge.list([
            @bridge.value("public"),
            @bridge.value("mine"),
            @bridge.value("actions"),
          ]),
        ) {
        let v_route : @bridge.V = item_3483
        let v_path : @bridge.V = @bridge.value(
          "/moontown/api/neighborhood/" + @bridge.text(v_route) + "",
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(v_app, "fetch", [v_path]),
          v_path,
        ])
        |> ignore
        let v_request : @bridge.V = @bridge.construct(
          @bridge.global("Request"),
          [@bridge.value("https://example.test" + @bridge.text(v_path) + "")],
        )
        @bridge.call(@bridge.get(bindings, "assert"), "equal", [
          @bridge.call(v_app, "fetch", [v_request]),
          v_request,
        ])
        |> ignore
      }
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/api/collaboration")]),
        @bridge.value(
          "https://example.test/moontown/workspace/api/collaboration",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [
          @bridge.value("/moontown/api/neighborhood/private"),
        ]),
        @bridge.value(
          "https://example.test/moontown/workspace/moontown/api/neighborhood/private",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/account/self.json")]),
        @bridge.value(
          "https://example.test/moontown/workspace/account/self.json",
        ),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "weekly public activity leaves a personal workspace without unscoping its other paths",
    ),
    @bridge.value(() => {
      let v_app : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/workspace/platform-base.js"),
      ])
      @bridge.put(
        @bridge.get(v_app, "location"),
        "pathname",
        @bridge.value("/moontown/workspace/"),
      )
      |> ignore
      let v_link : @bridge.V = @bridge.construct(
        @bridge.get(v_app, "Element"),
        [],
      )
      @bridge.call(v_link, "setAttribute", [
        @bridge.value("href"),
        @bridge.value("./coffee-contest.html"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_link, "getAttribute", [@bridge.value("href")]),
        @bridge.value("https://example.test/moontown/coffee-contest.html"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [@bridge.value("/account/self.json")]),
        @bridge.value(
          "https://example.test/moontown/workspace/account/self.json",
        ),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_app, "fetch", [
          @bridge.value("/moontown/workspace/private.html"),
        ]),
        @bridge.value("/moontown/workspace/private.html"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value("two hosted accounts cannot read each others browser state"),
    @bridge.value(() => {
      let v_shared : @bridge.V = @bridge.invoke(v_storage.val, [])
      let v_alice : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/platform-base.js"),
        @bridge.value(
          "webide-" +
          @bridge.text(
            @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
          ) +
          "",
        ),
        v_shared,
      ])
      @bridge.call(@bridge.get(v_alice, "localStorage"), "setItem", [
        @bridge.value("moontown.account-session.v1"),
        @bridge.value("alice-token"),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_alice, "localStorage"), "setItem", [
        @bridge.value("moontown-town-life-v1"),
        @bridge.value("alice-world"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_alice, "localStorage"), "length"),
        @bridge.value(2),
      ])
      |> ignore
      let v_bob : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/platform-base.js"),
        @bridge.value(
          "webide-" +
          @bridge.text(
            @bridge.call(@bridge.value("b"), "repeat", [@bridge.value(64)]),
          ) +
          "",
        ),
        v_shared,
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(@bridge.get(v_bob, "localStorage"), "length"),
        @bridge.value(0),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_bob, "localStorage"), "getItem", [
          @bridge.value("moontown.account-session.v1"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(v_bob, "localStorage"), "setItem", [
        @bridge.value("moontown.account-session.v1"),
        @bridge.value("bob-token"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_alice, "localStorage"), "getItem", [
          @bridge.value("moontown.account-session.v1"),
        ]),
        @bridge.value("alice-token"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_bob, "localStorage"), "getItem", [
          @bridge.value("moontown.account-session.v1"),
        ]),
        @bridge.value("bob-token"),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "hosted scope fails closed when no authenticated workspace was supplied",
    ),
    @bridge.value(() => {
      let v_app : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/platform-base.js"),
        @bridge.value(""),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_app, "__MOONTOWN_SCOPE_READY"),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "public, two personal accounts and workspace use separate storage",
    ),
    @bridge.value(() => {
      let v_shared : @bridge.V = @bridge.invoke(v_storage.val, [])
      let v_visitor : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/platform-base.js"),
        @bridge.value("public"),
        v_shared,
        @bridge.value(true),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(v_visitor, "__MOONTOWN_SCOPE_READY"),
        @bridge.value(true),
      ])
      |> ignore
      @bridge.call(@bridge.get(v_visitor, "localStorage"), "setItem", [
        @bridge.value("world"),
        @bridge.value("demo"),
      ])
      |> ignore
      let v_a : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/platform-base.js"),
        @bridge.value(
          "account-" +
          @bridge.text(
            @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
          ) +
          "",
        ),
        v_shared,
        @bridge.value(true),
      ])
      @bridge.call(@bridge.get(v_a, "localStorage"), "setItem", [
        @bridge.value("world"),
        @bridge.value("personal-a"),
      ])
      |> ignore
      let v_b : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/moontown/platform-base.js"),
        @bridge.value(
          "account-" +
          @bridge.text(
            @bridge.call(@bridge.value("b"), "repeat", [@bridge.value(64)]),
          ) +
          "",
        ),
        v_shared,
        @bridge.value(true),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_b, "localStorage"), "getItem", [
          @bridge.value("world"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_visitor, "localStorage"), "getItem", [
          @bridge.value("world"),
        ]),
        @bridge.value("demo"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_a, "localStorage"), "getItem", [
          @bridge.value("world"),
        ]),
        @bridge.value("personal-a"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_load.val, [
            @bridge.value("/moontown/platform-base.js"),
            @bridge.value("public"),
          ]),
          "__MOONTOWN_SCOPE_READY",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "public /town uses the same isolated account storage and the new API base",
    ),
    @bridge.value(() => {
      let v_shared : @bridge.V = @bridge.invoke(v_storage.val, [])
      let v_a : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/town/platform-base.js"),
        @bridge.add(
          @bridge.value("account-"),
          @bridge.call(@bridge.value("a"), "repeat", [@bridge.value(64)]),
        ),
        v_shared,
        @bridge.value(true),
      ])
      let v_b : @bridge.V = @bridge.invoke(v_load.val, [
        @bridge.value("/town/platform-base.js"),
        @bridge.add(
          @bridge.value("account-"),
          @bridge.call(@bridge.value("b"), "repeat", [@bridge.value(64)]),
        ),
        v_shared,
        @bridge.value(true),
      ])
      @bridge.call(@bridge.get(v_a, "localStorage"), "setItem", [
        @bridge.value("avatar"),
        @bridge.value("alice"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(@bridge.get(v_b, "localStorage"), "getItem", [
          @bridge.value("avatar"),
        ]),
        @bridge.null_value,
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_a, "fetch", [@bridge.value("/account/self.json")]),
        @bridge.value("https://example.test/town/account/self.json"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.call(v_a, "fetch", [
          @bridge.value("/town/api/neighborhood/mine"),
        ]),
        @bridge.value("/town/api/neighborhood/mine"),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.invoke(v_load.val, [
            @bridge.value("/town/platform-base.js"),
            @bridge.value(""),
          ]),
          "__MOONTOWN_SCOPE_READY",
        ),
        @bridge.value(false),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
