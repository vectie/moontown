///|
/// src/ui/rabbita-town/coffee-vote-preview.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  @bridge.promise(() => {
    let v_gallery : @bridge.V = @bridge.checked_call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("preview-gallery")],
    )
    let v_status : @bridge.V = @bridge.checked_call(
      @bridge.global("document"),
      "getElementById",
      [@bridge.value("vote-status")],
    )
    let v_endpoint : @bridge.V = @bridge.checked_construct(
      @bridge.global("URL"),
      [
        @bridge.value("./api/creative/"),
        @bridge.get(@bridge.global("location"), "href"),
      ],
    )
    let v_element : @bridge.V = @bridge.value((
      v_tag : @bridge.V,
      v_text : @bridge.V,
    ) => {
      let v_node : @bridge.V = @bridge.call(
        @bridge.global("document"),
        "createElement",
        [v_tag],
      )
      if @bridge.truth(v_text) {
        @bridge.put(v_node, "textContent", v_text) |> ignore
      }
      return v_node
    })
    match
      @bridge.attempt_async(() => {
        let v_response : @bridge.V = @bridge.resolve(
          @bridge.checked_invoke(@bridge.global("fetch"), [
            @bridge.checked_construct(@bridge.global("URL"), [
              @bridge.value("public"),
              v_endpoint,
            ]),
            @bridge.object([
              ("cache", @bridge.value("no-store")),
              ("credentials", @bridge.value("same-origin")),
            ]),
          ]),
        )
        if @bridge.truth(
            @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
          ) {
          return Some(
            @bridge.invalid(
              @bridge.checked_construct(@bridge.global("Error"), [
                @bridge.value("作品暂时无法加载，请稍后刷新。"),
              ]),
            ),
          )
        }
        let v_snapshot : @bridge.V = @bridge.resolve(
          @bridge.checked_call(v_response, "json", []),
        )
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.get(@bridge.get(v_snapshot, "gallery"), "length"),
              ),
            ),
          ) {
          @bridge.put(
            v_status,
            "textContent",
            @bridge.value(
              "还没有过审作品。主办批准后，会在这里展示。",
            ),
          )
          |> ignore
        }
        for item_548 in @bridge.entries(@bridge.get(v_snapshot, "gallery")) {
          let v_entry : @bridge.V = item_548
          let v_card : @bridge.V = @bridge.checked_invoke(v_element, [
            @bridge.value("article"),
          ])
          @bridge.put(v_card, "className", @bridge.value("gallery-card"))
          |> ignore
          let v_wrap : @bridge.V = @bridge.checked_invoke(v_element, [
            @bridge.value("div"),
          ])
          @bridge.put(v_wrap, "className", @bridge.value("image-wrap"))
          |> ignore
          let v_image : @bridge.V = @bridge.checked_invoke(v_element, [
            @bridge.value("img"),
          ])
          @bridge.put(
            v_image,
            "src",
            @bridge.get(
              @bridge.checked_construct(@bridge.global("URL"), [
                @bridge.value(
                  "images/" +
                  @bridge.text(@bridge.get(v_entry, "generation_id")) +
                  "",
                ),
                v_endpoint,
              ]),
              "href",
            ),
          )
          |> ignore
          @bridge.put(v_image, "alt", @bridge.get(v_entry, "title")) |> ignore
          @bridge.put(v_image, "loading", @bridge.value("lazy")) |> ignore
          let v_badge : @bridge.V = @bridge.checked_invoke(v_element, [
            @bridge.value("span"),
            @bridge.value("AI 生成"),
          ])
          @bridge.put(v_badge, "className", @bridge.value("ai-label")) |> ignore
          @bridge.checked_call(v_wrap, "append", [v_image, v_badge]) |> ignore
          let v_button : @bridge.V = @bridge.checked_invoke(v_element, [
            @bridge.value("button"),
            @bridge.value("试选这张（不计票）"),
          ])
          @bridge.put(v_button, "type", @bridge.value("button")) |> ignore
          @bridge.put(v_button, "className", @bridge.value("secondary"))
          |> ignore
          @bridge.put(
            v_button,
            "onclick",
            @bridge.value(() => {
              @bridge.put(
                v_status,
                "textContent",
                @bridge.value(
                  "你试选了「" +
                  @bridge.text(@bridge.get(v_entry, "title")) +
                  "」。这是预览体验，没有提交或记录选票。",
                ),
              )
              |> ignore
              @bridge.missing
            }),
          )
          |> ignore
          @bridge.checked_call(v_card, "append", [
            v_wrap,
            @bridge.checked_invoke(v_element, [
              @bridge.value("h3"),
              @bridge.get(v_entry, "title"),
            ]),
            @bridge.checked_invoke(v_element, [
              @bridge.value("p"),
              @bridge.get(v_entry, "display_name"),
            ]),
            v_button,
          ])
          |> ignore
          @bridge.checked_call(v_gallery, "append", [v_card]) |> ignore
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(failure) => {
        let v_error : @bridge.V = failure
        @bridge.put(v_status, "textContent", @bridge.get(v_error, "message"))
        |> ignore
      }
    }
    @bridge.object([])
  })
}
