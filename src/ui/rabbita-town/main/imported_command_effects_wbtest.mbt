///|
// Execute local saves against an isolated DOM; never navigate or write a user file.
fn imported_capture_downloads(run : () -> Unit) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_run : @bridge.V) => {
      let v_doc : @bridge.V = @bridge.global("document")
      let v_create : @bridge.V = @bridge.get(v_doc, "createElement")
      let v_make : @bridge.V = @bridge.get(
        @bridge.global("URL"),
        "createObjectURL",
      )
      let v_revoke : @bridge.V = @bridge.get(
        @bridge.global("URL"),
        "revokeObjectURL",
      )
      let mut v_count : @bridge.V = @bridge.value(0)
      @bridge.put(
        v_doc,
        "createElement",
        @bridge.bind_method(context_166 => {
          @bridge.variadic(
            @bridge.value((all_args : @bridge.V) => {
              let v_tag : @bridge.V = @bridge.get(all_args, "0")
              let v_args : @bridge.V = @bridge.call(all_args, "slice", [
                @bridge.value(1),
              ])
              let v_node : @bridge.V = @bridge.call(
                v_create,
                "call",
                @bridge.spread([
                  @bridge.list([context_166]),
                  @bridge.list([v_tag]),
                  @bridge.call(@bridge.global("Array"), "from", [v_args]),
                ]),
              )
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.call(
                        @bridge.invoke(@bridge.global("String"), [v_tag]),
                        "toLowerCase",
                        [],
                      ),
                      @bridge.value("a"),
                    ),
                  ),
                ) {
                @bridge.put(
                  v_node,
                  "click",
                  @bridge.value(() => {
                    ({
                      let prior = v_count
                      ({
                        v_count = @bridge.add(v_count, @bridge.value(1))
                        v_count
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                    @bridge.missing
                  }),
                )
                |> ignore
              }
              return v_node
            }),
          )
        }),
      )
      |> ignore
      @bridge.put(
        @bridge.global("URL"),
        "createObjectURL",
        @bridge.value(() => @bridge.value("blob:fixture-download")),
      )
      |> ignore
      @bridge.put(
        @bridge.global("URL"),
        "revokeObjectURL",
        @bridge.value(() => @bridge.missing),
      )
      |> ignore
      {
        let outcome = @bridge.attempt(() => {
          @bridge.invoke(v_run, []) |> ignore
          return Some(v_count)
        })
        @bridge.put(v_doc, "createElement", v_create) |> ignore
        @bridge.put(@bridge.global("URL"), "createObjectURL", v_make) |> ignore
        @bridge.put(@bridge.global("URL"), "revokeObjectURL", v_revoke)
        |> ignore
        match outcome {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(failure) => return @bridge.throw_error(failure)
        }
      }
      @bridge.missing
    }),
    [@bridge.value(run)],
  ).cast()
}

///|
fn imported_surface_run(
  scheduler : ImportedSurfaceScheduler,
  command : Cmd,
) -> Unit {
  let (host, close) = fixture_command_host()
  defer close()
  scheduler.effects += imported_capture_downloads(() => {
    fixture_run_command(host, command)
  })
}
