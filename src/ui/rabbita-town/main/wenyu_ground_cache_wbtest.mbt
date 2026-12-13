///|
fn ground_cache_test_context() -> @dom.CanvasRenderingContext2D {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.put(
        @bridge.global("globalThis"),
        "__groundTestSaved",
        @bridge.object([
          ("document", @bridge.get(@bridge.global("globalThis"), "document")),
          ("location", @bridge.get(@bridge.global("globalThis"), "location")),
          (
            "cache",
            @bridge.get(@bridge.global("globalThis"), "__wenyuGroundCache"),
          ),
          (
            "active",
            @bridge.get(
              @bridge.global("globalThis"),
              "__wenyuGroundCacheActive",
            ),
          ),
        ]),
      )
      |> ignore
      let v_ctx : @bridge.V = @bridge.object([
        (
          "getTransform",
          @bridge.value(() => {
            @bridge.object([("a", @bridge.value(2)), ("b", @bridge.value(0))])
          }),
        ),
        ("setTransform", @bridge.value(() => @bridge.missing)),
        ("drawImage", @bridge.value(() => @bridge.missing)),
        ("clearRect", @bridge.value(() => @bridge.missing)),
      ])
      @bridge.put(
        @bridge.global("globalThis"),
        "document",
        @bridge.object([
          ("documentElement", @bridge.object([("dataset", @bridge.object([]))])),
          (
            "createElement",
            @bridge.value(() => {
              @bridge.object([
                ("getContext", @bridge.value(() => { return v_ctx })),
              ])
            }),
          ),
        ]),
      )
      |> ignore
      @bridge.put(
        @bridge.global("globalThis"),
        "location",
        @bridge.object([("search", @bridge.value(""))]),
      )
      |> ignore
      @bridge.remove(@bridge.global("globalThis"), "__wenyuGroundCache")
      |> ignore
      return v_ctx
    }),
    [],
  ).cast()
}

///|
fn ground_cache_test_world() -> @energy_valley_contract.CompiledTownWorld {
  @bridge.invoke(@bridge.value(() => @bridge.object([])), []).cast()
}

///|
fn ground_cache_test_restore() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_saved : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__groundTestSaved",
        )
        @bridge.put(
          @bridge.global("globalThis"),
          "document",
          @bridge.get(v_saved, "document"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "location",
          @bridge.get(v_saved, "location"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuGroundCache",
          @bridge.get(v_saved, "cache"),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuGroundCacheActive",
          @bridge.get(v_saved, "active"),
        )
        |> ignore
        @bridge.remove(@bridge.global("globalThis"), "__groundTestSaved")
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
test "ground cache preserves pan overscan and invalidates visual inputs" {
  let context = ground_cache_test_context()
  defer ground_cache_test_restore()
  let world = ground_cache_test_world()
  assert_false(
    wenyu_ground_cache_restore(context, world, "v1", 1000, 800, 0, 0, 0.1),
  )
  assert_eq(wenyu_ground_cache_padding(), 192)
  wenyu_ground_cache_present(context)
  assert_true(
    wenyu_ground_cache_restore(context, world, "v1", 1000, 800, 100, 0, 0.1),
  )
  assert_false(
    wenyu_ground_cache_restore(context, world, "v1", 1000, 800, 2000, 0, 0.1),
  )
  wenyu_ground_cache_present(context)
  assert_false(
    wenyu_ground_cache_restore(context, world, "v2", 1000, 800, 2000, 0, 0.1),
  )
  wenyu_ground_cache_present(context)
  assert_false(
    wenyu_ground_cache_restore(
      context,
      ground_cache_test_world(),
      "v2",
      1000,
      800,
      2000,
      0,
      0.1,
    ),
  )
  wenyu_ground_cache_present(context)
  assert_false(
    wenyu_ground_cache_restore(context, world, "v2", 1200, 800, 2000, 0, 0.1),
  )
  // Preserve the original animated water renderer at close zoom.
  assert_false(
    wenyu_ground_cache_restore(context, world, "v2", 1000, 800, 0, 0, 0.95),
  )
  assert_eq(wenyu_ground_cache_padding(), 0)
  // A second full-size surface must not consume unbounded high-DPI memory.
  assert_false(
    wenyu_ground_cache_restore(context, world, "v2", 8000, 8000, 0, 0, 0.1),
  )
  assert_eq(wenyu_ground_cache_padding(), 0)
}
