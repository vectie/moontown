///|
/// src/ui/landmark-studio/web/viewer-ui.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_paths : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_viewer_icon : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_set_viewer_button : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_init_viewer_u_i : Ref[@bridge.V] = Ref(@bridge.missing)
  v_viewer_icon.val = @bridge.value((v_name : @bridge.V) => {
    let v_svg : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElementNS",
      [@bridge.value("http://www.w3.org/2000/svg"), @bridge.value("svg")],
    )
    for
      item_1058 in @bridge.entries(
        @bridge.call(@bridge.global("Object"), "entries", [
          @bridge.object([
            ("viewBox", @bridge.value("0 0 24 24")),
            ("fill", @bridge.value("none")),
            ("stroke", @bridge.value("currentColor")),
            ("stroke-width", @bridge.value("1.7")),
            ("stroke-linecap", @bridge.value("round")),
            ("stroke-linejoin", @bridge.value("round")),
            ("aria-hidden", @bridge.value("true")),
          ]),
        ]),
      ) {
      let group_1068 : @bridge.V = item_1058
      let v_key : @bridge.V = @bridge.get(group_1068, "0")
      let v_value : @bridge.V = @bridge.get(group_1068, "1")
      @bridge.call(v_svg, "setAttribute", [v_key, v_value]) |> ignore
    }
    @bridge.call(@bridge.get(v_svg, "classList"), "add", [
      @bridge.value("viewer-icon"),
    ])
    |> ignore
    let v_path : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElementNS",
      [@bridge.value("http://www.w3.org/2000/svg"), @bridge.value("path")],
    )
    @bridge.call(v_path, "setAttribute", [
      @bridge.value("d"),
      @bridge.alternative(@bridge.get(v_paths.val, @bridge.text(v_name)), () => {
        @bridge.get(v_paths.val, "cube")
      }),
    ])
    |> ignore
    @bridge.call(v_svg, "append", [v_path]) |> ignore
    return v_svg
  })
  v_set_viewer_button.val = @bridge.value((
    v_button : @bridge.V,
    v_icon : @bridge.V,
    v_label : @bridge.V,
  ) => {
    let v_text : @bridge.V = @bridge.call(
      @bridge.global("document"),
      "createElement",
      [@bridge.value("span")],
    )
    @bridge.put(v_text, "textContent", v_label) |> ignore
    @bridge.call(v_button, "replaceChildren", [
      @bridge.invoke(v_viewer_icon.val, [v_icon]),
      v_text,
    ])
    |> ignore
    @bridge.missing
  })
  v_init_viewer_u_i.val = @bridge.value(() => {
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value("[data-icon]"),
      ]),
      "forEach",
      [
        @bridge.value((v_node : @bridge.V) => {
          @bridge.call(v_node, "replaceChildren", [
            @bridge.invoke(v_viewer_icon.val, [
              @bridge.get(@bridge.get(v_node, "dataset"), "icon"),
            ]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value(".viewer-advanced > summary"),
      ]),
      "forEach",
      [
        @bridge.value((v_summary : @bridge.V) => {
          @bridge.call(v_summary, "prepend", [
            @bridge.invoke(v_viewer_icon.val, [@bridge.value("sliders")]),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.call(
      @bridge.call(@bridge.global("document"), "querySelectorAll", [
        @bridge.value(".viewer-advanced"),
      ]),
      "forEach",
      [
        @bridge.value((v_details : @bridge.V) => {
          @bridge.call(v_details, "addEventListener", [
            @bridge.value("keydown"),
            @bridge.value((v_event : @bridge.V) => {
              if @bridge.truth(
                  @bridge.and_then(
                    @bridge.value(
                      @bridge.equal(
                        @bridge.get(v_event, "key"),
                        @bridge.value("Escape"),
                      ),
                    ),
                    () => @bridge.get(v_details, "open"),
                  ),
                ) {
                @bridge.put(v_details, "open", @bridge.value(false)) |> ignore
                @bridge.call(
                  @bridge.call(v_details, "querySelector", [
                    @bridge.value("summary"),
                  ]),
                  "focus",
                  [],
                )
                |> ignore
                @bridge.call(v_event, "stopPropagation", []) |> ignore
              }
              @bridge.missing
            }),
          ])
        }),
      ],
    )
    |> ignore
    @bridge.missing
  })
  v_paths.val = @bridge.object([
    ("back", @bridge.value("M15 5l-7 7 7 7M8 12h13")),
    ("cube", @bridge.value("M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10")),
    ("indoor", @bridge.value("M4 22V3h16v19M2 22h20M9 22V9h6v13M12 14h.01")),
    (
      "server",
      @bridge.value("M3 3h18v7H3zM3 14h18v7H3zM6 6h1M6 17h1M11 6h7M11 17h7"),
    ),
    (
      "sliders",
      @bridge.value(
        "M4 3v6m0 6v6M12 3v12m0 4v2M20 3v2m0 6v10M1 9h6v6H1zM9 15h6v4H9zM17 5h6v6h-6z",
      ),
    ),
    ("reset", @bridge.value("M3 11a9 9 0 1 1 2.6 7M3 4v7h7")),
    ("fit", @bridge.value("M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5")),
    ("top", @bridge.value("M3 3h18v18H3zM3 9h18M9 3v18")),
    ("chart", @bridge.value("M4 3v18h17M8 16V9M13 16V5M18 16v-5")),
    ("close", @bridge.value("M6 6l12 12M18 6 6 18")),
    ("photo", @bridge.value("M3 3h18v18H3zM3 16l5-5 4 4 3-3 6 6M16 7h.01")),
    (
      "moon",
      @bridge.value("M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"),
    ),
    ("play", @bridge.value("m8 4 12 8-12 8z")),
    ("pause", @bridge.value("M8 4v16M16 4v16")),
    (
      "network",
      @bridge.value("M9 3h6v6H9zM2 15h6v6H2zM16 15h6v6h-6zM12 9v3M5 15v-3h14v3"),
    ),
    ("power", @bridge.value("m13 2-9 12h7l-1 8 10-12h-7z")),
    (
      "cooling",
      @bridge.value(
        "M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3",
      ),
    ),
  ])
  @bridge.object([
    ("viewerIcon", v_viewer_icon.val),
    ("setViewerButton", v_set_viewer_button.val),
    ("initViewerUI", v_init_viewer_u_i.val),
  ])
}
