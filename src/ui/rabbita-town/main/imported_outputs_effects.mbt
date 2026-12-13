///|
/// Browser glue only transports host JSON. Contract decoding, selection and
/// rendering remain MoonBit; no body is cached in browser storage.
fn fetch_imported_outputs_json(
  endpoint : String,
  max_bytes : Int32,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_endpoint : @bridge.V, v_max_bytes : @bridge.V) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                v_endpoint,
                @bridge.object([
                  ("method", @bridge.value("GET")),
                  ("cache", @bridge.value("no-store")),
                  (
                    "headers",
                    @bridge.object([
                      ("Accept", @bridge.value("application/json")),
                    ]),
                  ),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "body"))),
              ) {
              return Some(@bridge.value(""))
            }
            let v_reader : @bridge.V = @bridge.checked_call(
              @bridge.get(v_response, "body"),
              "getReader",
              [],
            )
            let v_chunks : @bridge.V = @bridge.list([])
            let mut v_size : @bridge.V = @bridge.value(0)
            while @bridge.truth(@bridge.value(true)) {
              let group_306 : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_reader, "read", []),
              )
              let v_value : @bridge.V = @bridge.get(group_306, "value")
              let v_done : @bridge.V = @bridge.get(group_306, "done")
              if @bridge.truth(v_done) {
                break
              }
              ({
                v_size = @bridge.add(v_size, @bridge.get(v_value, "byteLength"))
                v_size
              })
              |> ignore
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_size, v_max_bytes, ">")),
                ) {
                @bridge.resolve(@bridge.checked_call(v_reader, "cancel", []))
                |> ignore
                return Some(@bridge.value(""))
              }
              @bridge.checked_call(v_chunks, "push", [v_value]) |> ignore
            }
            let v_bytes : @bridge.V = @bridge.checked_construct(
              @bridge.global("Uint8Array"),
              [v_size],
            )
            let mut v_offset : @bridge.V = @bridge.value(0)
            for item_557 in @bridge.entries(v_chunks) {
              let v_chunk : @bridge.V = item_557
              @bridge.checked_call(v_bytes, "set", [v_chunk, v_offset])
              |> ignore
              ({
                v_offset = @bridge.add(
                  v_offset,
                  @bridge.get(v_chunk, "byteLength"),
                )
                v_offset
              })
              |> ignore
            }
            return Some(
              @bridge.checked_call(
                @bridge.checked_construct(@bridge.global("TextDecoder"), [
                  @bridge.value("utf-8"),
                  @bridge.object([("fatal", @bridge.value(true))]),
                ]),
                "decode",
                [v_bytes],
              ),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => return @bridge.value("")
        }
        @bridge.missing
      })
    }),
    [@bridge.value(endpoint), @bridge.value(max_bytes)],
  ).cast()
}

///|
async fn wait_imported_outputs_json(
  promise : @js.Promise[@js.Value],
) -> String noraise {
  promise.wait().cast() catch {
    _ => ""
  }
}

///|
fn imported_outputs_cmd(
  dispatch : Dispatch[Msg],
  request : ImportedOutputsRequest?,
) -> Cmd {
  match request {
    None => @rabbita.none
    Some(SaveFilteredTable(content, filename)) =>
      @cmd.custom_cmd(_ => {
        save_imported_output_download(@utf8.encode(content), filename)
      })
    Some(FetchImportedCatalog(generation)) =>
      @rabbita.perform(
        raw => {
          dispatch(ImportedOutputsEvent(ImportedCatalogLoaded(generation, raw)))
        },
        async fn() noraise {
          wait_imported_outputs_json(
            fetch_imported_outputs_json(
              moontown_product_api_path("api/imported-outputs"),
              @imported_output_contract.catalog_wire_limit(),
            ),
          )
        },
      )
    Some(FetchImportedDownload(generation, download_generation, selection)) =>
      @rabbita.perform(
        result => {
          dispatch(
            ImportedDownloadReceived(
              generation, download_generation, selection, result,
            ),
          )
        },
        async fn() noraise {
          wait_imported_output_download(
            fetch_imported_output_download(
              moontown_product_api_path(
                @imported_output_contract.content_path(
                  selection,
                  mode="download",
                ),
              ),
              selection.size_bytes,
              selection.digest,
            ),
          )
        },
      )
    Some(FetchImportedText(generation, selection)) =>
      @rabbita.perform(
        raw => {
          dispatch(
            ImportedOutputsEvent(ImportedTextLoaded(generation, selection, raw)),
          )
        },
        async fn() noraise {
          wait_imported_outputs_json(
            fetch_imported_outputs_json(
              moontown_product_api_path(
                @imported_output_contract.content_path(selection, mode="text"),
              ),
              @imported_output_contract.text_wire_limit(),
            ),
          )
        },
      )
  }
}

///|
fn imported_outputs_update(
  dispatch : Dispatch[Msg],
  model : Model,
  msg : ImportedOutputsMsg,
) -> (Cmd, Model) {
  let (state, request) = imported_outputs_transition(
    model.imported_outputs,
    msg,
  )
  let base = if msg is OpenImportedOutputs {
    {
      ..close_town_transient_surfaces(model),
      selection: Overview,
      map_lab_open: false,
      energy_intro_open: false,
    }
  } else {
    model
  }
  (
    imported_outputs_cmd(dispatch, request),
    { ..base, imported_outputs: state, },
  )
}

///|
/// This feature-specific boundary changes no legacy field or command. It also
/// runs before dispatch so an already-obscured drawer cannot issue a save.
/// Ambient status, weather, map tools, movement and metro are not primary
/// surfaces and do not dismiss a read in progress.
fn imported_outputs_reconcile_primary_surface(model : Model) -> Model {
  if !model.imported_outputs.open {
    return model
  }
  let competing = model.energy_board_open ||
    model.energy_first_agent_open ||
    model.energy_guide_open ||
    model.energy_reset_open ||
    model.energy_intro_open ||
    model.energy_request_open ||
    model.resident_explorer_open ||
    model.town_chronicle_open ||
    model.phone_open ||
    model.square_open ||
    model.ops_open ||
    model.knowledge_dialog_open ||
    model.map_lab_open ||
    model.energy_selected_building is Some(_) ||
    model.selection is Agent(_) ||
    model.town_spatial_layer is (Indoor(_) | Underground(_))
  if competing {
    {
      ..model,
      imported_outputs: close_imported_outputs(model.imported_outputs),
    }
  } else {
    model
  }
}

///|
fn fetch_imported_output_download(
  endpoint : String,
  expected_bytes : Int32,
  expected_digest : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_endpoint : @bridge.V,
      v_expected_bytes : @bridge.V,
      v_expected_digest : @bridge.V,
    ) => {
      @bridge.promise(() => {
        let v_blocked : @bridge.V = @bridge.value((v_message : @bridge.V) => {
          @bridge.object([
            ("ok", @bridge.value(false)),
            ("message", v_message),
            ("bytes", @bridge.null_value),
          ])
        })
        match
          @bridge.attempt_async(() => {
            let v_bytes : Ref[@bridge.V] = Ref(@bridge.missing)
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                v_endpoint,
                @bridge.object([
                  ("method", @bridge.value("GET")),
                  ("cache", @bridge.value("no-store")),
                ]),
              ]),
            )
            let v_length : @bridge.V = @bridge.checked_call(
              @bridge.get(v_response, "headers"),
              "get",
              [@bridge.value("Content-Length")],
            )
            let v_digest : @bridge.V = @bridge.checked_call(
              @bridge.get(v_response, "headers"),
              "get",
              [@bridge.value("X-Artifact-Digest")],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.get(v_response, "status"),
                              @bridge.value(200),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.checked_call(
                                  @bridge.construct(@bridge.global("RegExp"), [
                                    @bridge.value("^attachment(?:;|$)"),
                                    @bridge.value("i"),
                                  ]),
                                  "test",
                                  [
                                    @bridge.alternative(
                                      @bridge.checked_call(
                                        @bridge.get(v_response, "headers"),
                                        "get",
                                        [@bridge.value("Content-Disposition")],
                                      ),
                                      () => @bridge.value(""),
                                    ),
                                  ],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(
                              @bridge.checked_call(
                                @bridge.get(v_response, "headers"),
                                "get",
                                [@bridge.value("Content-Type")],
                              ),
                              @bridge.value("application/octet-stream"),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.and_then(
                          @bridge.value(
                            !@bridge.equal(v_length, @bridge.null_value),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.equal(
                                v_length,
                                @bridge.checked_invoke(
                                  @bridge.global("String"),
                                  [v_expected_bytes],
                                ),
                              ),
                            )
                          },
                        )
                      },
                    ),
                    () => {
                      @bridge.and_then(
                        @bridge.value(
                          !@bridge.equal(v_digest, @bridge.null_value),
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.equal(v_digest, v_expected_digest),
                          )
                        },
                      )
                    },
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.checked_call(
                          @bridge.get(v_response, "headers"),
                          "get",
                          [@bridge.value("X-Content-Type-Options")],
                        ),
                        @bridge.value("nosniff"),
                      ),
                    )
                  },
                ),
              ) {
              @bridge.resolve(
                @bridge.checked_method_if(
                  @bridge.get(v_response, "body"),
                  "cancel",
                  [],
                ),
              )
              |> ignore
              return Some(
                @bridge.checked_invoke(v_blocked, [
                  @bridge.value(
                    "File changed or unavailable. Refresh imported outputs before downloading again.",
                  ),
                ]),
              )
            }
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "body"))),
              ) {
              return Some(
                if @bridge.truth(
                    @bridge.value(
                      @bridge.equal(v_expected_bytes, @bridge.value(0)),
                    ),
                  ) {
                  @bridge.object([
                    ("ok", @bridge.value(true)),
                    ("message", @bridge.value("")),
                    (
                      "bytes",
                      @bridge.checked_construct(@bridge.global("Uint8Array"), [
                        @bridge.value(0),
                      ]),
                    ),
                  ])
                } else {
                  @bridge.checked_invoke(v_blocked, [
                    @bridge.value("The host returned no attachment body."),
                  ])
                },
              )
            }
            let v_reader : @bridge.V = @bridge.checked_call(
              @bridge.get(v_response, "body"),
              "getReader",
              [],
            )
            let v_chunks : @bridge.V = @bridge.list([])
            let mut v_size : @bridge.V = @bridge.value(0)
            while @bridge.truth(@bridge.value(true)) {
              let group_1152 : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_reader, "read", []),
              )
              let v_value : @bridge.V = @bridge.get(group_1152, "value")
              let v_done : @bridge.V = @bridge.get(group_1152, "done")
              if @bridge.truth(v_done) {
                break
              }
              ({
                v_size = @bridge.add(v_size, @bridge.get(v_value, "byteLength"))
                v_size
              })
              |> ignore
              if @bridge.truth(
                  @bridge.value(@bridge.compare(v_size, v_expected_bytes, ">")),
                ) {
                @bridge.resolve(@bridge.checked_call(v_reader, "cancel", []))
                |> ignore
                return Some(
                  @bridge.checked_invoke(v_blocked, [
                    @bridge.value(
                      "Attachment size changed. Refresh before downloading again.",
                    ),
                  ]),
                )
              }
              @bridge.checked_call(v_chunks, "push", [v_value]) |> ignore
            }
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_size, v_expected_bytes)),
              ) {
              return Some(
                @bridge.checked_invoke(v_blocked, [
                  @bridge.value(
                    "Attachment size changed. Refresh before downloading again.",
                  ),
                ]),
              )
            }
            v_bytes.val = @bridge.checked_construct(
              @bridge.global("Uint8Array"),
              [v_size],
            )
            let mut v_offset : @bridge.V = @bridge.value(0)
            for item_1585 in @bridge.entries(v_chunks) {
              let v_chunk : @bridge.V = item_1585
              @bridge.checked_call(v_bytes.val, "set", [v_chunk, v_offset])
              |> ignore
              ({
                v_offset = @bridge.add(
                  v_offset,
                  @bridge.get(v_chunk, "byteLength"),
                )
                v_offset
              })
              |> ignore
            }
            return Some(
              @bridge.object([
                ("ok", @bridge.value(true)),
                ("message", @bridge.value("")),
                ("bytes", v_bytes.val),
              ]),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            return @bridge.checked_invoke(v_blocked, [
              @bridge.value(
                "Download unavailable on this host. Refresh and try again.",
              ),
            ])
        }
        @bridge.missing
      })
    }),
    [
      @bridge.value(endpoint),
      @bridge.value(expected_bytes),
      @bridge.value(expected_digest),
    ],
  ).cast()
}

///|
fn imported_output_download_error() -> ImportedOutputDownload {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.object([
        ("ok", @bridge.value(false)),
        ("message", @bridge.value("Download unavailable on this host.")),
        ("bytes", @bridge.null_value),
      ])
    }),
    [],
  ).cast()
}

///|
async fn wait_imported_output_download(
  promise : @js.Promise[@js.Value],
) -> ImportedOutputDownload noraise {
  promise.wait().cast() catch {
    _ => imported_output_download_error()
  }
}

///|
fn imported_output_download_ok(result : ImportedOutputDownload) -> Bool {
  @bridge.invoke(
    @bridge.value((v_result : @bridge.V) => {
      @bridge.and_then(
        @bridge.value(
          @bridge.equal(@bridge.get(v_result, "ok"), @bridge.value(true)),
        ),
        () => {
          @bridge.call(
            @bridge.get(@bridge.global("Uint8Array"), "prototype"),
            "isPrototypeOf",
            [@bridge.get(v_result, "bytes")],
          )
        },
      )
    }),
    [@bridge.value(result)],
  ).cast()
}

///|
fn imported_output_download_bytes(result : ImportedOutputDownload) -> Bytes {
  @bridge.invoke(
    @bridge.value((v_result : @bridge.V) => @bridge.get(v_result, "bytes")),
    [@bridge.value(result)],
  ).cast()
}

///|
fn imported_output_download_message(result : ImportedOutputDownload) -> String {
  @bridge.invoke(
    @bridge.value((v_result : @bridge.V) => {
      @bridge.invoke(@bridge.global("String"), [
        @bridge.alternative(@bridge.get(v_result, "message"), () => {
          @bridge.value("Download unavailable.")
        }),
      ])
    }),
    [@bridge.value(result)],
  ).cast()
}

///|
fn save_imported_output_download(bytes : Bytes, path : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_bytes : @bridge.V, v_path : @bridge.V) => {
        if @bridge.truth(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(
                  @bridge.get(@bridge.global("Uint8Array"), "prototype"),
                  "isPrototypeOf",
                  [v_bytes],
                ),
              ),
            ),
          ) {
          return @bridge.missing
        }
        let v_blob : @bridge.V = @bridge.construct(@bridge.global("Blob"), [
          @bridge.list([v_bytes]),
          @bridge.object([("type", @bridge.value("application/octet-stream"))]),
        ])
        let v_url : @bridge.V = @bridge.call(
          @bridge.global("URL"),
          "createObjectURL",
          [v_blob],
        )
        let v_link : @bridge.V = @bridge.call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("a")],
        )
        @bridge.put(v_link, "href", v_url) |> ignore
        @bridge.put(
          v_link,
          "download",
          @bridge.alternative(
            @bridge.call(
              @bridge.call(v_path, "split", [@bridge.value("/")]),
              "pop",
              [],
            ),
            () => @bridge.value("output.bin"),
          ),
        )
        |> ignore
        @bridge.call(
          @bridge.get(@bridge.global("document"), "body"),
          "appendChild",
          [v_link],
        )
        |> ignore
        @bridge.call(v_link, "click", []) |> ignore
        @bridge.call(v_link, "remove", []) |> ignore
        @bridge.invoke(@bridge.global("setTimeout"), [
          @bridge.value(() => {
            @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
          }),
          @bridge.value(30000),
        ])
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(bytes), @bridge.value(path)],
    ),
  )
}

///|
fn imported_outputs_download_update(
  model : Model,
  generation : Int32,
  download_generation : Int32,
  selection : @imported_output_contract.Selection,
  result : ImportedOutputDownload,
) -> (Cmd, Model) {
  if !imported_outputs_accepts_download(
      model.imported_outputs,
      generation,
      download_generation,
      selection,
    ) {
    return model_only_update(model)
  }
  let transported = imported_output_download_ok(result)
  let bytes = if transported {
    imported_output_download_bytes(result)
  } else {
    b""
  }
  let ok = transported &&
    @imported_output_contract.selection_bytes_match(selection, bytes)
  let message = if transported && !ok {
    "Attachment bytes do not match the selected file. Refresh before downloading again."
  } else {
    imported_output_download_message(result)
  }
  let (state, _) = imported_outputs_transition(
    model.imported_outputs,
    ImportedDownloadStatus(
      generation, download_generation, selection, ok, message,
    ),
  )
  let command = if ok {
    @cmd.custom_cmd(_ => save_imported_output_download(bytes, selection.path))
  } else {
    @rabbita.none
  }
  (command, { ..model, imported_outputs: state, })
}
