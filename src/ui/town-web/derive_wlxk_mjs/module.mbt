///|
/// src/ui/rabbita-town/scripts/derive-wlxk.mjs
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_root : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_approved : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_derive_tour : Ref[@bridge.V] = Ref(@bridge.missing)
    let v_reviewed_tour : Ref[@bridge.V] = Ref(@bridge.missing)
    // module prelude. All other bytes, including mixed line endings, survive.
    v_derive_tour.val = @bridge.value((v_source : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.call(
                @bridge.call(
                  @bridge.invoke(@bridge.get(bindings, "createHash"), [
                    @bridge.value("sha256"),
                  ]),
                  "update",
                  [v_source],
                ),
                "digest",
                [@bridge.value("hex")],
              ),
              v_approved.val,
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value(
              "WLXK source differs from the reviewed server-integrated release",
            ),
          ]),
        )
      }
      let v_start : @bridge.V = @bridge.call(v_source, "indexOf", [
        @bridge.call(@bridge.global("Buffer"), "from", [
          @bridge.value("<!-- Three.js 通过 CDN 引入(importmap) -->"),
        ]),
      ])
      let v_end : @bridge.V = @bridge.call(v_source, "lastIndexOf", [
        @bridge.call(@bridge.global("Buffer"), "from", [
          @bridge.value("</script>"),
        ]),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(@bridge.compare(v_start, @bridge.value(0), "<")),
            () => @bridge.value(@bridge.compare(v_end, v_start, "<=")),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value("Missing WLXK script region"),
          ]),
        )
      }
      let v_runtime : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("../town-web/pages/tour.js"),
            v_root.val,
          ]),
          @bridge.value("utf8"),
        ],
      )
      let v_alerts : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "readFileSync"),
        [
          @bridge.construct(@bridge.global("URL"), [
            @bridge.value("../town-web/pages/tour-errors.js"),
            v_root.val,
          ]),
          @bridge.value("utf8"),
        ],
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.truth(
              @bridge.call(@bridge.list([v_runtime, v_alerts]), "every", [
                @bridge.value((v_code : @bridge.V) => {
                  @bridge.and_then(
                    @bridge.call(v_code, "startsWith", [
                      @bridge.value("// Generated from src/ui/town-web/"),
                    ]),
                    () => {
                      @bridge.value(
                        !@bridge.truth(
                          @bridge.call(
                            @bridge.call(v_code, "toLowerCase", []),
                            "includes",
                            [@bridge.value("</script>")],
                          ),
                        ),
                      )
                    },
                  )
                }),
              ]),
            ),
          ),
        ) {
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value("Invalid WLXK compiled entry"),
          ]),
        )
      }
      let v_product : @bridge.V = @bridge.invoke(
        @bridge.get(bindings, "compact"),
        [v_runtime],
      )
      if @bridge.truth(
          @bridge.call(@bridge.call(v_product, "toLowerCase", []), "includes", [
            @bridge.value("</script>"),
          ]),
        ) {
        return @bridge.throw_error(
          @bridge.invoke(@bridge.global("Error"), [
            @bridge.value("Unsafe inline tour bundle"),
          ]),
        )
      }
      return @bridge.call(@bridge.global("Buffer"), "concat", [
        @bridge.list([
          @bridge.call(v_source, "subarray", [@bridge.value(0), v_start]),
          @bridge.call(@bridge.global("Buffer"), "from", [
            @bridge.add(
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    @bridge.value("<script type=\"module\">\n"),
                    @bridge.value(
                      "// Generated from src/ui/town-web/tour_js/module.mbt\n",
                    ),
                  ),
                  v_product,
                ),
                @bridge.value("</script>\n<script>\n"),
              ),
              v_alerts,
            ),
          ]),
          @bridge.call(v_source, "subarray", [v_end]),
        ]),
      ])
    })
    v_reviewed_tour.val = @bridge.value(() => {
      @bridge.promise(() => {
        return @bridge.checked_invoke(v_derive_tour.val, [
          @bridge.resolve(
            @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.value("sources/wlxk.html"),
                v_root.val,
              ]),
            ]),
          ),
        ])
      })
    })
    v_root.val = @bridge.checked_construct(@bridge.global("URL"), [
      @bridge.value("../../landmark-studio/"),
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ])
    v_approved.val = @bridge.value(
      "0af7631133bf393539be890e6be01d19965326c58af52cccfcb45f776e1d096c",
    )
    if @bridge.truth(
        @bridge.and_then(
          @bridge.get(
            @bridge.get(@bridge.global("process"), "argv"),
            @bridge.text(@bridge.value(1)),
          ),
          () => {
            @bridge.value(
              @bridge.equal(
                @bridge.checked_call(@bridge.get(bindings, "path"), "resolve", [
                  @bridge.get(
                    @bridge.get(@bridge.global("process"), "argv"),
                    @bridge.text(@bridge.value(1)),
                  ),
                ]),
                @bridge.checked_invoke(@bridge.get(bindings, "fileURLToPath"), [
                  @bridge.get(@bridge.get(bindings, "meta"), "url"),
                ]),
              ),
            )
          },
        ),
      ) {
      @bridge.resolve(
        @bridge.checked_invoke(@bridge.get(bindings, "writeFile"), [
          @bridge.checked_construct(@bridge.global("URL"), [
            @bridge.value("web/wlxk.html"),
            v_root.val,
          ]),
          @bridge.resolve(@bridge.checked_invoke(v_reviewed_tour.val, [])),
        ]),
      )
      |> ignore
    }
    @bridge.object([
      ("deriveTour", v_derive_tour.val),
      ("reviewedTour", v_reviewed_tour.val),
    ])
  })
}
