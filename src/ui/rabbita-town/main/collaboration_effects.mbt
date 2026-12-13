///|
fn collaboration_generation(value : Int32) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_value : @bridge.V) => {
        @bridge.put(
          @bridge.global("globalThis"),
          "__townCollaborationGeneration",
          v_value,
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(value)],
    ),
  )
}

///|
fn collaboration_fetch(
  endpoint : String,
  request : String,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((v_endpoint : @bridge.V, v_request : @bridge.V) => {
      @bridge.promise(() => {
        let v_requested : @bridge.V = @bridge.checked_call(
          @bridge.global("JSON"),
          "parse",
          [v_request],
        )
        let v_unavailable : @bridge.V = @bridge.value((v_message : @bridge.V) => {
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              (
                "contract_version",
                @bridge.value("moontown.collaboration.reply.v1"),
              ),
              ("request_id", @bridge.get(v_requested, "request_id")),
              ("action", @bridge.get(v_requested, "action")),
              ("ok", @bridge.value(false)),
              ("error", v_message),
              ("books", @bridge.list([])),
              ("drafts", @bridge.list([])),
              ("saved", @bridge.null_value),
              ("prepared", @bridge.null_value),
              ("work", @bridge.null_value),
              ("outcomes", @bridge.list([])),
              ("outcome", @bridge.null_value),
              ("source_listing", @bridge.null_value),
            ]),
          ])
        })
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                v_endpoint,
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("Content-Type", @bridge.value("application/json")),
                    ]),
                  ),
                  ("body", v_request),
                ]),
              ]),
            )
            let v_raw : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "text", []),
            )
            let mut v_reply : @bridge.V = @bridge.missing
            match
              @bridge.attempt(() => {
                ({
                  v_reply = @bridge.call(@bridge.global("JSON"), "parse", [
                    v_raw,
                  ])
                  v_reply
                })
                |> ignore
                None
              }) {
              Ok(Some(result)) => return Some(result)
              Ok(None) => ()
              Err(_) =>
                return Some(
                  @bridge.checked_invoke(v_unavailable, [
                    @bridge.value(
                      "HTTP " +
                      @bridge.text(@bridge.get(v_response, "status")) +
                      ": collaboration endpoint did not return a valid reply. Check the workspace connection and retry.",
                    ),
                  ]),
                )
            }
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(v_reply, "contract_version"),
                    @bridge.value("moontown.collaboration.reply.v1"),
                  ),
                ),
              ) {
              return Some(
                @bridge.checked_invoke(v_unavailable, [
                  @bridge.value(
                    "HTTP " +
                    @bridge.text(@bridge.get(v_response, "status")) +
                    ": collaboration endpoint is unavailable. Check the workspace connection and retry.",
                  ),
                ]),
              )
            }
            return Some(v_raw)
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            return @bridge.checked_invoke(v_unavailable, [
              @bridge.value(
                "Network request interrupted. Check the workspace connection and retry.",
              ),
            ])
        }
        @bridge.missing
      })
    }),
    [@bridge.value(endpoint), @bridge.value(request)],
  ).cast()
}

///|
fn collaboration_fetch_download(
  endpoint : String,
  request : String,
  generation : Int32,
  filename : String,
  expected_digest : String,
  expected_size : Int32,
) -> @js.Promise[@js.Value] {
  @bridge.invoke(
    @bridge.value((
      v_endpoint : @bridge.V,
      v_request : @bridge.V,
      v_generation : @bridge.V,
      v_filename : @bridge.V,
      v_expected_digest : @bridge.V,
      v_expected_size : @bridge.V,
    ) => {
      @bridge.promise(() => {
        match
          @bridge.attempt_async(() => {
            let v_response : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(@bridge.global("fetch"), [
                v_endpoint,
                @bridge.object([
                  ("method", @bridge.value("POST")),
                  (
                    "headers",
                    @bridge.object([
                      ("Content-Type", @bridge.value("application/json")),
                    ]),
                  ),
                  ("body", v_request),
                ]),
              ]),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.truth(@bridge.get(v_response, "ok"))),
              ) {
              let v_body : @bridge.V = @bridge.resolve(
                @bridge.checked_call(
                  @bridge.checked_call(v_response, "json", []),
                  "catch",
                  [@bridge.value(() => @bridge.object([]))],
                ),
              )
              return Some(
                @bridge.alternative(@bridge.get(v_body, "error"), () => {
                  @bridge.value(
                    "Download failed (HTTP " +
                    @bridge.text(@bridge.get(v_response, "status")) +
                    "). Prepare again to verify the artifacts.",
                  )
                }),
              )
            }
            let v_digest : @bridge.V = @bridge.alternative(
              @bridge.checked_call(@bridge.get(v_response, "headers"), "get", [
                @bridge.value("X-Artifact-Digest"),
              ]),
              () => @bridge.value(""),
            )
            let v_length : @bridge.V = @bridge.alternative(
              @bridge.checked_call(@bridge.get(v_response, "headers"), "get", [
                @bridge.value("Content-Length"),
              ]),
              () => @bridge.value(""),
            )
            let v_size : @bridge.V = @bridge.checked_invoke(
              @bridge.global("Number"),
              [v_length],
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.alternative(
                    @bridge.alternative(
                      @bridge.alternative(
                        @bridge.alternative(
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(
                                @bridge.construct(@bridge.global("RegExp"), [
                                  @bridge.value("^sha256:[0-9a-f]{64}$"),
                                  @bridge.value(""),
                                ]),
                                "test",
                                [v_digest],
                              ),
                            ),
                          ),
                          () => {
                            @bridge.value(
                              !@bridge.truth(
                                @bridge.checked_call(
                                  @bridge.construct(@bridge.global("RegExp"), [
                                    @bridge.value("^\\d+$"),
                                    @bridge.value(""),
                                  ]),
                                  "test",
                                  [v_length],
                                ),
                              ),
                            )
                          },
                        ),
                        () => {
                          @bridge.value(
                            !@bridge.truth(
                              @bridge.checked_call(
                                @bridge.global("Number"),
                                "isSafeInteger",
                                [v_size],
                              ),
                            ),
                          )
                        },
                      ),
                      () => {
                        @bridge.value(
                          @bridge.compare(v_size, @bridge.value(0), "<"),
                        )
                      },
                    ),
                    () => {
                      @bridge.value(
                        @bridge.compare(
                          v_size,
                          @bridge.value(
                            @bridge.number(
                              @bridge.value(
                                @bridge.number(@bridge.value(40)) *
                                @bridge.number(@bridge.value(1024)),
                              ),
                            ) *
                            @bridge.number(@bridge.value(1024)),
                          ),
                          ">",
                        ),
                      )
                    },
                  ),
                  () => {
                    @bridge.and_then(v_expected_digest, () => {
                      @bridge.alternative(
                        @bridge.value(
                          !@bridge.equal(v_digest, v_expected_digest),
                        ),
                        () => {
                          @bridge.value(!@bridge.equal(v_size, v_expected_size))
                        },
                      )
                    })
                  },
                ),
              ) {
              return Some(
                @bridge.value(
                  "Download identity did not match the prepared artifact",
                ),
              )
            }
            let v_bytes : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_response, "arrayBuffer", []),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(@bridge.get(v_bytes, "byteLength"), v_size),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.get(
                          @bridge.get(@bridge.global("globalThis"), "crypto"),
                          "subtle",
                        ),
                      ),
                    )
                  },
                ),
              ) {
              return Some(@bridge.value("Download bytes could not be verified"))
            }
            let v_observed : @bridge.V = @bridge.add(
              @bridge.value("sha256:"),
              @bridge.checked_call(
                @bridge.checked_call(
                  @bridge.list(
                    @bridge.spread([
                      @bridge.call(@bridge.global("Array"), "from", [
                        @bridge.checked_construct(
                          @bridge.global("Uint8Array"),
                          [
                            @bridge.resolve(
                              @bridge.checked_call(
                                @bridge.get(@bridge.global("crypto"), "subtle"),
                                "digest",
                                [@bridge.value("SHA-256"), v_bytes],
                              ),
                            ),
                          ],
                        ),
                      ]),
                    ]),
                  ),
                  "map",
                  [
                    @bridge.value((v_b : @bridge.V) => {
                      @bridge.call(
                        @bridge.call(v_b, "toString", [@bridge.value(16)]),
                        "padStart",
                        [@bridge.value(2), @bridge.value("0")],
                      )
                    }),
                  ],
                ),
                "join",
                [@bridge.value("")],
              ),
            )
            if @bridge.truth(
                @bridge.value(!@bridge.equal(v_observed, v_digest)),
              ) {
              return Some(
                @bridge.value(
                  "Download content digest did not match the captured artifact",
                ),
              )
            }
            let v_blob : @bridge.V = @bridge.checked_construct(
              @bridge.global("Blob"),
              [
                @bridge.list([v_bytes]),
                @bridge.object([
                  ("type", @bridge.value("application/octet-stream")),
                ]),
              ],
            )
            if @bridge.truth(
                @bridge.value(
                  !@bridge.equal(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__townCollaborationGeneration",
                    ),
                    v_generation,
                  ),
                ),
              ) {
              return Some(
                @bridge.value("Download cancelled after the selection changed"),
              )
            }
            let v_url : @bridge.V = @bridge.checked_call(
              @bridge.global("URL"),
              "createObjectURL",
              [v_blob],
            )
            let v_anchor : @bridge.V = @bridge.checked_call(
              @bridge.global("document"),
              "createElement",
              [@bridge.value("a")],
            )
            @bridge.put(v_anchor, "href", v_url) |> ignore
            @bridge.put(
              v_anchor,
              "download",
              @bridge.checked_call(
                @bridge.checked_invoke(@bridge.global("String"), [v_filename]),
                "replace",
                [
                  @bridge.construct(@bridge.global("RegExp"), [
                    @bridge.value("[\\\\/]"),
                    @bridge.value("g"),
                  ]),
                  @bridge.value("-"),
                ],
              ),
            )
            |> ignore
            @bridge.checked_call(
              @bridge.get(@bridge.global("document"), "body"),
              "appendChild",
              [v_anchor],
            )
            |> ignore
            @bridge.checked_call(v_anchor, "click", []) |> ignore
            @bridge.checked_call(v_anchor, "remove", []) |> ignore
            @bridge.checked_invoke(@bridge.global("setTimeout"), [
              @bridge.value(() => {
                @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_url])
              }),
              @bridge.value(1000),
            ])
            |> ignore
            return Some(
              @bridge.value("Download prepared from verified saved bytes"),
            )
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) =>
            return @bridge.value(
              "Download interrupted. Retry the same saved revision.",
            )
        }
        @bridge.missing
      })
    }),
    [
      @bridge.value(endpoint),
      @bridge.value(request),
      @bridge.value(generation),
      @bridge.value(filename),
      @bridge.value(expected_digest),
      @bridge.value(expected_size),
    ],
  ).cast()
}

///|
async fn collaboration_wait(promise : @js.Promise[@js.Value]) -> String noraise {
  promise.wait().cast() catch {
    _ => ""
  }
}

///|
fn collaboration_replace(
  model : Model,
  state : @collaboration.Client,
) -> (Cmd, Model) {
  (
    @cmd.custom_cmd(_ => collaboration_generation(state.generation)),
    { ..model, collaboration: state, },
  )
}

///|
fn collaboration_payload(
  state : @collaboration.Client,
  action : String,
  id : String,
  revision : String,
  path : String,
) -> String {
  let value : Json = {
    "contract_version": "moontown.collaboration.request.v1",
    "request_id": state.generation.to_string(),
    "action": action,
    "draft_id": id,
    "revision": revision,
    "new_draft_id": state.new_draft_id,
    "artifact_path": path,
    "payload": if action == "cross-dossier-inquiry" {
      match state.cross_dossier_inquiry_input() {
        Ok(input) => Json(input)
        Err(_) => Json::null()
      }
    } else if action == "retained-inquiry" {
      match state.retained_inquiry_input() {
        Ok(input) => Json(input)
        Err(_) => Json::null()
      }
    } else if action == "claim-challenge" {
      match state.claim_challenge_input() {
        Ok(input) => Json(input)
        Err(_) => Json::null()
      }
    } else if action == "source-list" {
      { "book_id": state.source_book }
    } else if action == "outcome-inspect" || action == "outcome-export" {
      match state.outcome_key {
        Some(key) => Json(key)
        None => Json::null()
      }
    } else {
      collaboration_work_payload(state)
    },
    "draft": if action == "save" {
      Json(state.draft)
    } else {
      Json::null()
    },
  }
  value.stringify()
}

///|
fn collaboration_outcome_download(
  dispatch : Dispatch[Msg],
  model : Model,
) -> (Cmd, Model) {
  guard model.collaboration.outcome is Some(outcome) else {
    return collaboration_replace(model, {
      ..model.collaboration,
      notice: "Inspect an exact retained result and review before downloading",
    })
  }
  let state = model.collaboration.begin("outcome-export", outcome.key.draft_id)
  if model.collaboration.busy() || !state.busy() {
    return collaboration_replace(model, state)
  }
  let command = @rabbita.perform(
    message => dispatch(CollaborationDownloaded(state.generation, message)),
    async fn() noraise {
      collaboration_wait(
        collaboration_fetch_download(
          moontown_product_api_path("api/collaboration"),
          collaboration_payload(
            state,
            "outcome-export",
            outcome.key.draft_id,
            outcome.key.revision,
            "",
          ),
          state.generation,
          outcome.key.draft_id +
          "-" +
          outcome.key.revision +
          "-review-" +
          outcome.key.review_version.to_string() +
          ".tar",
          outcome.archive_digest,
          outcome.archive_size_bytes,
        ),
      )
    },
  )
  (
    @rabbita.batch([
      @cmd.custom_cmd(_ => collaboration_generation(state.generation)),
      command,
    ]),
    { ..model, collaboration: state, },
  )
}

///|
fn collaboration_work_payload(state : @collaboration.Client) -> Json {
  let fields : Map[String, Json] = Map([])
  for key, value in state.work_fields {
    fields[key["work_".length():].to_owned()] = Json(value)
  }
  if state.work is Some(work) {
    fields["result_digest"] = Json(work.result_digest)
    fields["review_version"] = Json(work.review_version)
  }
  Json::object(fields)
}

///|
/// Opening a task for review reads the saved revision only. Collecting runtime
/// state remains an explicit action because the collector may retain results.
fn collaboration_review_open(
  dispatch : Dispatch[Msg],
  model : Model,
  id : String,
  revision : String,
) -> (Cmd, Model) {
  if collaboration_has_unsaved_draft(model.collaboration) {
    return collaboration_replace(model, {
      ..model.collaboration,
      notice: "请先保存当前研究草稿，再打开另一项任务。",
    })
  }
  collaboration_action(
    dispatch,
    set_request_composer_model(
      { ..model, energy_request_open: true, },
      AttentionComposer,
    ),
    "load",
    id,
    revision,
  )
}

///|
/// All source-based follow-ups return to the same editor after a verified save.
/// Stale/failed replies keep their original surface and never trigger execution.
fn collaboration_settle_reply(
  model : Model,
  generation : Int32,
  action : String,
  raw : String,
) -> (Cmd, Model) {
  let state = model.collaboration.settle(generation, action, raw)
  let saved_followup = if generation == model.collaboration.generation &&
    model.collaboration.pending_action == action &&
    [
      "retained-inquiry", "cross-dossier-inquiry", "claim-challenge", "oneoff-followup",
      "reuse",
    ].contains(action) {
    let reply : @collaboration.Reply? = Some(@json.from_json(@json.parse(raw))) catch {
      _ => None
    }
    match reply {
      Some(reply) if reply.ok =>
        match reply.saved {
          Some(saved) =>
            !state.dirty &&
            state.draft == saved.draft &&
            state.revision == saved.revision
          None => false
        }
      _ => false
    }
  } else {
    false
  }
  collaboration_replace(
    if saved_followup {
      set_request_composer_model(model, CollaborationComposer)
    } else {
      model
    },
    state,
  )
}

///|
fn collaboration_action(
  dispatch : Dispatch[Msg],
  model : Model,
  action : String,
  id : String,
  revision : String,
) -> (Cmd, Model) {
  if [
      "load", "reuse", "retained-inquiry", "cross-dossier-inquiry", "claim-challenge",
      "oneoff-followup",
    ].contains(action) &&
    collaboration_has_unsaved_draft(model.collaboration) {
    return collaboration_replace(model, {
      ..model.collaboration,
      notice: "请先保存当前研究草稿，再保存这份新研究。",
    })
  }
  let (id, revision) = if action == "retained-inquiry" ||
    action == "cross-dossier-inquiry" {
    (model.collaboration.inquiry_fields.get("inquiry_id").unwrap_or(""), "")
  } else if action == "claim-challenge" {
    (model.collaboration.claim_fields.get("claim_id").unwrap_or(""), "")
  } else {
    (id, revision)
  }
  let state = model.collaboration.begin(action, id)
  if model.collaboration.busy() || !state.busy() {
    return collaboration_replace(model, state)
  }
  let command = @rabbita.perform(
    raw => dispatch(CollaborationReply(state.generation, action, raw)),
    async fn() noraise {
      collaboration_wait(
        collaboration_fetch(
          moontown_product_api_path("api/collaboration"),
          collaboration_payload(state, action, id, revision, ""),
        ),
      )
    },
  )
  (
    @rabbita.batch([
      @cmd.custom_cmd(_ => collaboration_generation(state.generation)),
      command,
    ]),
    { ..model, collaboration: state, },
  )
}

///|
fn collaboration_download(
  dispatch : Dispatch[Msg],
  model : Model,
  path : String,
) -> (Cmd, Model) {
  let action = if path.is_empty() { "export" } else { "download" }
  let state = model.collaboration.begin(
    action,
    model.collaboration.draft.draft_id,
  )
  if model.collaboration.busy() || !state.busy() || state.prepared is None {
    return collaboration_replace(model, {
      ..state,
      pending_action: "",
      notice: "Prepare this saved revision before downloading",
    })
  }
  let filename = if path.is_empty() {
    state.draft.draft_id + "-" + state.revision + ".tar"
  } else {
    path.split("/").last().unwrap_or("artifact").to_owned()
  }
  let selected = state.prepared.unwrap().artifacts.filter(a => a.path == path)
  if !path.is_empty() && selected.length() != 1 {
    return collaboration_replace(model, {
      ..state,
      pending_action: "",
      notice: "Artifact is not in this prepared revision",
    })
  }
  let expected_digest = if path.is_empty() { "" } else { selected[0].digest }
  let expected_size = if path.is_empty() { 0 } else { selected[0].size_bytes }
  let command = @rabbita.perform(
    message => dispatch(CollaborationDownloaded(state.generation, message)),
    async fn() noraise {
      collaboration_wait(
        collaboration_fetch_download(
          moontown_product_api_path("api/collaboration"),
          collaboration_payload(
            state,
            action,
            state.draft.draft_id,
            state.revision,
            path,
          ),
          state.generation,
          filename,
          expected_digest,
          expected_size,
        ),
      )
    },
  )
  (
    @rabbita.batch([
      @cmd.custom_cmd(_ => collaboration_generation(state.generation)),
      command,
    ]),
    { ..model, collaboration: state, },
  )
}
