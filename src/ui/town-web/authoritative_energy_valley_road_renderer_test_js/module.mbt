///|
/// src/ui/rabbita-town/authoritative_energy_valley_road_renderer.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_renderer_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./main/authoritative_energy_valley_road_renderer.mbt"),
    @bridge.get(@bridge.get(bindings, "meta"), "url"),
  ])
  let v_page_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
    @bridge.value("./main/energy_valley_page.mbt"),
    @bridge.get(@bridge.get(bindings, "meta"), "url"),
  ])
  let v_town_life_css_url : @bridge.V = @bridge.construct(
    @bridge.global("URL"),
    [
      @bridge.value("./styles/town-life.css"),
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ],
  )
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "transport renderer pins overview hierarchy, clipping, and grounded bridges",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let v_source : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
            v_renderer_url,
            @bridge.value("utf8"),
          ]),
        )
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "get\\(v_record, \"class\"\\),\\s+@bridge.value\\(\"collector\"\\),[\\s\\S]{0,180}compare\\(v_zoom, @bridge.value\\(0\\.6\\), \">=\"\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "get\\(v_record, \"class\"\\),\\s+@bridge.value\\(\"local\"\\),[\\s\\S]{0,180}compare\\(v_zoom, @bridge.value\\(0\\.78\\), \">=\"\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "get\\(v_record, \"detail\"\\),\\s+@bridge.value\\(\"ramp\"\\),[\\s\\S]{0,180}compare\\(v_zoom, @bridge.value\\(0\\.72\\), \"<\"\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "!@bridge.equal\\(v_road_class, @bridge.value\\(\"local\"\\)\\)[\\s\\S]{0,180}compare\\(v_zoom, @bridge.value\\(0\\.65\\), \">=\"\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\"casingWidth\",\\s+@bridge.call\\(@bridge.global\\(\"Math\"\\), \"max\", \\[\\s+@bridge.value\\(4\\.4\\),[\\s\\S]{0,110}value\\(8\\.2\\)\\) \\* @bridge.number\\(v_zoom\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\"asphaltWidth\",\\s+@bridge.call\\(@bridge.global\\(\"Math\"\\), \"max\", \\[\\s+@bridge.value\\(2\\.5\\),[\\s\\S]{0,110}value\\(5\\.2\\)\\) \\* @bridge.number\\(v_zoom\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("v_overview_mainlines"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "\"lineWidth\",\\s+@bridge.call\\(@bridge.global\\(\"Math\"\\), \"max\", \\[\\s+@bridge.value\\(7\\),[\\s\\S]{0,110}value\\(13\\.5\\)\\) \\* @bridge.number\\(v_zoom\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "get\\(v_style, \"casingWidth\"\\),\\s+@bridge.call\\(@bridge.global\\(\"Math\"\\), \"max\", \\[\\s+@bridge.value\\(1\\.4\\),[\\s\\S]{0,110}value\\(2\\.5\\)\\) \\* @bridge.number\\(v_zoom\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "call\\(v_context, \"clip\", \\[@bridge.value\\(\"evenodd\"\\)\\]\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "let v_bridge_roads [\\s\\S]{0,70}call\\(v_bridge_indices, \"map\"",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("call\\(v_context, \"translate\""),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "doesNotMatch", [
          v_source,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("elevation shadow|elevated spans"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "transport attribution stays linked and clear of responsive controls",
    ),
    @bridge.value(() => {
      @bridge.promise(() => {
        let group_1483 : @bridge.V = @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "all", [
            @bridge.list([
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                v_page_url,
                @bridge.value("utf8"),
              ]),
              @bridge.checked_invoke(@bridge.get(bindings, "readFile"), [
                v_town_life_css_url,
                @bridge.value("utf8"),
              ]),
            ]),
          ]),
        )
        let v_page : @bridge.V = @bridge.get(group_1483, "0")
        let v_css : @bridge.V = @bridge.get(group_1483, "1")
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_page,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("authoritative_energy_valley_transport_ready\\(\\)"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_page,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("https:\\/\\/www\\.openstreetmap\\.org\\/copyright"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_page,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("© OpenStreetMap contributors"),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "bottom: calc\\(78px \\+ var\\(--town-safe-bottom, 0px\\)\\)",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "@media \\(max-width: 680px\\)[\\s\\S]*?bottom: calc\\(164px",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.checked_call(@bridge.get(bindings, "assert"), "match", [
          v_css,
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value(
              "@media \\(orientation: landscape\\) and \\(max-height: 430px\\)[\\s\\S]*?bottom: calc\\(64px",
            ),
            @bridge.value(""),
          ]),
        ])
        |> ignore
        @bridge.missing
      })
    }),
  ])
  |> ignore
  @bridge.object([])
}
