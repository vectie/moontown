///|
fn picker_http_endpoint() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.alternative(
        @bridge.get(
          @bridge.get(
            @bridge.get(@bridge.global("globalThis"), "process"),
            "env",
          ),
          "MOONTOWN_PICKER_HTTP_URL",
        ),
        () => @bridge.value(""),
      )
    }),
    [],
  ).cast()
}

///|
fn picker_http_fixture(
  phase : String,
  revision : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_phase : @bridge.V, v_revision : @bridge.V) => {
      @bridge.promise(() => {
        let v_fs : @bridge.V = @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "resolve", [
            @bridge.checked_call(
              @bridge.global("process"),
              "getBuiltinModule",
              [@bridge.value("node:fs/promises")],
            ),
          ]),
        )
        let group_119 : @bridge.V = @bridge.resolve(
          @bridge.checked_call(@bridge.global("Promise"), "resolve", [
            @bridge.checked_call(
              @bridge.global("process"),
              "getBuiltinModule",
              [@bridge.value("node:crypto")],
            ),
          ]),
        )
        let v_create_hash : @bridge.V = @bridge.get(group_119, "createHash")
        let v_root : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("process"), "env"),
          "MOONTOWN_PICKER_FIXTURE",
        )
        let v_state : @bridge.V = @bridge.get(
          @bridge.get(@bridge.global("process"), "env"),
          "MOONTOWN_PICKER_HTTP_STATE",
        )
        if @bridge.truth(
            @bridge.alternative(@bridge.value(!@bridge.truth(v_root)), () => {
              @bridge.value(!@bridge.truth(v_state))
            }),
          ) {
          return @bridge.invalid(
            @bridge.checked_invoke(@bridge.global("Error"), [
              @bridge.value("Missing isolated picker fixtures"),
            ]),
          )
        }
        let v_bytes : @bridge.V = @bridge.checked_call(
          @bridge.global("Buffer"),
          "from",
          [
            @bridge.list([
              @bridge.value(99),
              @bridge.value(117),
              @bridge.value(114),
              @bridge.value(114),
              @bridge.value(101),
              @bridge.value(110),
              @bridge.value(116),
              @bridge.value(0),
              @bridge.value(255),
              @bridge.value(10),
            ]),
          ],
        )
        let v_path : @bridge.V = @bridge.add(
          v_root,
          @bridge.value("/books/water/raw/nested/source.bin"),
        )
        if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_phase, @bridge.value("change-before-save")),
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_call(v_fs, "writeFile", [v_path, v_bytes]),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(
              @bridge.equal(v_phase, @bridge.value("change-after-save")),
            ),
          ) {
          @bridge.resolve(
            @bridge.checked_call(v_fs, "writeFile", [
              v_path,
              @bridge.value("newer live file"),
            ]),
          )
          |> ignore
        } else if @bridge.truth(
            @bridge.value(@bridge.equal(v_phase, @bridge.value("verify"))),
          ) {
          let v_captured : @bridge.V = @bridge.resolve(
            @bridge.checked_call(v_fs, "readFile", [
              @bridge.add(
                @bridge.add(
                  @bridge.add(
                    v_state,
                    @bridge.value(
                      "/collaboration-authoring/drafts/http-picker/revisions/",
                    ),
                  ),
                  v_revision,
                ),
                @bridge.value("/sources/water/raw/nested/source.bin"),
              ),
            ]),
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.truth(
                  @bridge.checked_call(v_captured, "equals", [v_bytes]),
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_invoke(@bridge.global("Error"), [
                @bridge.value("Captured bytes differ from save-time bytes"),
              ]),
            )
          }
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.resolve(
                    @bridge.checked_call(v_fs, "readFile", [
                      v_path,
                      @bridge.value("utf8"),
                    ]),
                  ),
                  @bridge.value("newer live file"),
                ),
              ),
            ) {
            return @bridge.invalid(
              @bridge.checked_invoke(@bridge.global("Error"), [
                @bridge.value("Town changed live Book bytes"),
              ]),
            )
          }
        }
        return @bridge.add(
          @bridge.value("sha256:"),
          @bridge.checked_call(
            @bridge.checked_call(
              @bridge.checked_invoke(v_create_hash, [@bridge.value("sha256")]),
              "update",
              [v_bytes],
            ),
            "digest",
            [@bridge.value("hex")],
          ),
        )
      })
    }),
    [@bridge.value(phase), @bridge.value(revision)],
  ).cast()
}

///|
async fn picker_http_action(
  state : @collaboration.Client,
  action : String,
  id : String,
) -> @collaboration.Client {
  let pending = state.begin(action, id)
  let raw = collaboration_wait(
    collaboration_fetch(
      picker_http_endpoint(),
      collaboration_payload(pending, action, id, state.revision, ""),
    ),
  )
  let next = pending.settle(pending.generation, action, raw)
  assert_false(next.busy())
  return next
}

///|
async test "source picker actual native HTTP crosses compiled list select explicit save and reopen" {
  town_test_async(async fn() {
    if picker_http_endpoint().is_empty() {
      println(
        "Native HTTP picker crossing not configured; set MOONTOWN_PICKER_HTTP_URL",
      )
      return
    }
    let listed = picker_http_action(@collaboration.Client::new(), "list", "")
    assert_eq(listed.books.length(), 2)
    let mut state = listed
      .toggle_book("water")
      .toggle_book("mobility")
      .edit("draft_id", "http-picker")
    for id in ["water", "mobility"] {
      state = picker_http_action(
        state.select_source_book(id),
        "source-list",
        id,
      )
      let observation = state.source_listing.unwrap()
      assert_eq(observation.book_id, id)
      assert_true(observation.paths.contains("raw/nested/source.bin"))
      assert_false(observation.paths.contains("pipe"))
      state = state.toggle_source("raw/nested/source.bin")
      assert_true(state.sources.is_empty())
    }
    let expected = collaboration_wait(
      picker_http_fixture("change-before-save", ""),
    )
    let saved = picker_http_action(state, "save", "http-picker")
    assert_false(saved.dirty, msg=saved.notice)
    assert_eq(saved.sources.length(), 2)
    assert_eq(saved.sources[0].digest, expected)
    ignore(
      collaboration_wait(
        picker_http_fixture("change-after-save", saved.revision),
      ),
    )
    let reopened = picker_http_action(saved, "load", "http-picker")
    assert_eq(reopened.revision, saved.revision)
    assert_eq(reopened.sources, saved.sources)
    assert_eq(
      collaboration_wait(picker_http_fixture("verify", reopened.revision)),
      expected,
    )
    let dispatch : Dispatch[Msg] = _ => @rabbita.none
    let html = render_test_dom(
      component_of_html(render_collaboration_composer(dispatch, reopened)),
    )
    assert_true(html.contains(saved.revision))
    assert_true(html.contains(expected))
    println(
      "Actual native HTTP → compiled picker → explicit save → reopen: " +
      saved.revision +
      " captured " +
      expected,
    )
  })
}
