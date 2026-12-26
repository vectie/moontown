///|
/// Browser-owned timer state makes the simulation clock a singleton across
/// pause/resume transitions and development remounts. Updating the callback is
/// safe while a timeout is pending; the timeout always delivers into the
/// newest Rabbita scheduler.
fn browser_schedule_simulation_tick(callback : () -> Unit) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_callback : @bridge.V) => {
        let v_generation : Ref[@bridge.V] = Ref(@bridge.missing)
        let mut v_lifecycle : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSimulationTickLifecycle",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_lifecycle))) {
          ({
            v_lifecycle = @bridge.object([
              ("timer", @bridge.null_value),
              ("callback", @bridge.null_value),
              ("generation", @bridge.value(0)),
            ])
            v_lifecycle
          })
          |> ignore
          @bridge.put(
            @bridge.global("globalThis"),
            "__moontownSimulationTickLifecycle",
            v_lifecycle,
          )
          |> ignore
        }
        @bridge.put(v_lifecycle, "callback", v_callback) |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_lifecycle, "timer"),
                @bridge.null_value,
              ),
            ),
          ) {
          return @bridge.missing
        }
        v_generation.val = @bridge.put(
          v_lifecycle,
          "generation",
          @bridge.add(@bridge.get(v_lifecycle, "generation"), @bridge.value(1)),
        )
        @bridge.put(
          v_lifecycle,
          "timer",
          @bridge.call(@bridge.global("globalThis"), "setTimeout", [
            @bridge.value(() => {
              if @bridge.truth(
                  @bridge.alternative(
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.get(
                          @bridge.global("globalThis"),
                          "__moontownSimulationTickLifecycle",
                        ),
                        v_lifecycle,
                      ),
                    ),
                    () => {
                      @bridge.value(
                        !@bridge.equal(
                          @bridge.get(v_lifecycle, "generation"),
                          v_generation.val,
                        ),
                      )
                    },
                  ),
                ) {
                return @bridge.missing
              }
              @bridge.put(v_lifecycle, "timer", @bridge.null_value) |> ignore
              let v_deliver : @bridge.V = @bridge.get(v_lifecycle, "callback")
              @bridge.put(v_lifecycle, "callback", @bridge.null_value) |> ignore
              if @bridge.truth(
                  @bridge.value(
                    @bridge.equal(
                      @bridge.value(@bridge.kind(v_deliver)),
                      @bridge.value("function"),
                    ),
                  ),
                ) {
                @bridge.invoke(v_deliver, []) |> ignore
              }
              @bridge.missing
            }),
            @bridge.value(1200),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(callback)],
    ),
  )
}

///|
fn browser_cancel_simulation_tick() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_lifecycle : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownSimulationTickLifecycle",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_lifecycle))) {
          return @bridge.missing
        }
        @bridge.put(
          v_lifecycle,
          "generation",
          @bridge.add(@bridge.get(v_lifecycle, "generation"), @bridge.value(1)),
        )
        |> ignore
        if @bridge.truth(
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_lifecycle, "timer"),
                @bridge.null_value,
              ),
            ),
          ) {
          @bridge.method_if(@bridge.global("globalThis"), "clearTimeout", [
            @bridge.get(v_lifecycle, "timer"),
          ])
          |> ignore
        }
        @bridge.put(v_lifecycle, "timer", @bridge.null_value) |> ignore
        @bridge.put(v_lifecycle, "callback", @bridge.null_value) |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn schedule_tick(dispatch : Dispatch[Msg]) -> Cmd {
  @cmd.custom_cmd(scheduler => {
    browser_schedule_simulation_tick(fn() { scheduler.add(dispatch(Tick)) })
  })
}

///|
fn cancel_scheduled_tick() -> Cmd {
  @cmd.custom_cmd(_scheduler => browser_cancel_simulation_tick())
}

///|
fn update(dispatch : Dispatch[Msg], msg : Msg, model : Model) -> (Cmd, Model) {
  match form_model_for_msg(model, msg) {
    Some(next) => model_only_update(next)
    None => update_non_form_message(dispatch, msg, model)
  }
}

///|
fn update_non_form_message(
  dispatch : Dispatch[Msg],
  msg : Msg,
  model : Model,
) -> (Cmd, Model) {
  let (command, next) = update_non_form_message_before_imported_surface_fence(
    dispatch,
    msg,
    imported_outputs_reconcile_primary_surface(model),
  )
  let next = imported_outputs_reconcile_primary_surface(next)
  // A newer primary surface invalidates stale collaboration callbacks and
  // browser download completion, without deleting an already saved draft.
  if model.collaboration.busy() &&
    (
      next.request_composer != model.request_composer ||
      (model.energy_request_open && !next.energy_request_open)
    ) &&
    next.collaboration.generation == model.collaboration.generation {
    let (cancel, fenced) = collaboration_replace(
      next,
      next.collaboration.dismiss(),
    )
    (@rabbita.batch([command, cancel]), fenced)
  } else {
    (command, next)
  }
}

///|
fn update_non_form_message_before_imported_surface_fence(
  dispatch : Dispatch[Msg],
  msg : Msg,
  model : Model,
) -> (Cmd, Model) {
  match msg {
    FactoryEvent(event) => update_factory(dispatch, model, event)
    StreetOverview => {
      let overview = !model.street_overview
      replace_browser_query_param(
        "view",
        if overview {
          "overview"
        } else {
          "living-room"
        },
      )
      replace_browser_query_param("district", "")
      model_only_update({ ..model, street_overview: overview, })
    }
    StreetRecenter => {
      if model.street_overview {
        replace_browser_query_param("view", "living-room")
        replace_browser_query_param("district", "")
      }
      street_walk_follow(true)
      model_only_update({ ..model, street_overview: false, })
    }
    StreetStep(dx, dy) => model_only_update(street_step(model, dx, dy))
    StreetVisit(place, target) =>
      street_visit_begin(dispatch, model, place, target~)
    StreetVisitArrived(generation) =>
      street_visit_arrive(dispatch, model, generation)
    SetStreetLivingRoom(arriving) => {
      let overview = arriving &&
        model.street_living_room &&
        model.street_overview
      replace_browser_query_param(
        "view",
        if overview {
          "overview"
        } else if arriving {
          "living-room"
        } else {
          "town"
        },
      )
      replace_browser_query_param("community", "0")
      replace_browser_query_param("request", "")
      replace_browser_query_param("layer", "")
      replace_browser_query_param("building", "")
      replace_browser_query_param("area", "")
      let next = {
        ..close_town_transient_surfaces(model),
        street_living_room: arriving,
        street_overview: overview,
        dashboard_section: None,
        map_lab_open: false,
        energy_intro_open: false,
      }
      if arriving && next.neighborhood.snapshot is None {
        update_neighborhood(dispatch, next, Preview)
      } else {
        model_only_update(next)
      }
    }
    OpenStreetContent(section, id) => {
      let (command, opened) = update_neighborhood(dispatch, model, Open)
      let (state, _) = neighborhood_transition(
        { ..opened.neighborhood, section, return_to_mine: false, },
        if id.is_empty() {
          SelectSection(section)
        } else if section == "stories" {
          SelectStory(id)
        } else {
          SelectEvent(id)
        },
      )
      let route = @cmd.custom_cmd(
        _ => {
          replace_browser_query_param(
            "street-content",
            neighborhood_content_key(state),
          )
        },
        kind=@cmd.after_render,
      )
      (@rabbita.batch([command, route]), { ..opened, neighborhood: state, })
    }
    NeighborhoodEvent(event) => update_neighborhood(dispatch, model, event)
    NeighborhoodManageEvent(event) =>
      update_neighborhood_manage(dispatch, model, event)
    CollaborationEdit(field, value) =>
      collaboration_replace(model, model.collaboration.edit(field, value))
    CollaborationParticipantEdit(id, field, value) =>
      collaboration_replace(
        model,
        model.collaboration.edit_participant(id, field, value),
      )
    CollaborationToggleBook(id) =>
      collaboration_replace(model, model.collaboration.toggle_book(id))
    CollaborationBrowseSources(id) =>
      collaboration_action(
        dispatch,
        { ..model, collaboration: model.collaboration.select_source_book(id), },
        "source-list",
        id,
        "",
      )
    CollaborationToggleSource(path) =>
      collaboration_replace(model, model.collaboration.toggle_source(path))
    CollaborationReset =>
      collaboration_replace(model, model.collaboration.reset())
    CollaborationAction(action) =>
      collaboration_action(
        dispatch,
        model,
        action,
        model.collaboration.draft.draft_id,
        model.collaboration.revision,
      )
    CollaborationOpen(id, revision) =>
      collaboration_action(dispatch, model, "load", id, revision)
    CollaborationReviewOpen(id, revision) =>
      collaboration_review_open(dispatch, model, id, revision)
    CollaborationReply(generation, action, raw) =>
      collaboration_settle_reply(model, generation, action, raw)
    CollaborationDownload(path) => collaboration_download(dispatch, model, path)
    CollaborationOutcomeOpen(key) =>
      collaboration_action(
        dispatch,
        { ..model, collaboration: model.collaboration.select_outcome(key), },
        "outcome-inspect",
        key.draft_id,
        key.revision,
      )
    CollaborationOutcomeDownload =>
      collaboration_outcome_download(dispatch, model)
    CollaborationCancel =>
      collaboration_replace(model, model.collaboration.dismiss())
    CollaborationDownloaded(generation, message) =>
      collaboration_replace(
        model,
        model.collaboration.download_settled(generation, message),
      )
    ImportedOutputsEvent(event) =>
      imported_outputs_update(dispatch, model, event)
    ImportedDownloadReceived(generation, download_generation, selection, result) =>
      imported_outputs_download_update(
        model, generation, download_generation, selection, result,
      )
    ViewportControlNoop => model_only_update(model)
    TownLifeStorageChanged => town_life_storage_changed_update(model)
    Tick => tick_update(dispatch, model)
    TogglePause => toggle_pause_update(dispatch, model)
    Step => step_update(model)
    SelectWorker(worker_id) =>
      model_only_update({ ..model, selection: Worker(worker_id), })
    SelectNode(node_key) =>
      model_only_update({ ..model, selection: Node(node_key), })
    SelectOverview => model_only_update({ ..model, selection: Overview, })
    SpatialSceneEvent(raw) =>
      if raw == "open-compute" {
        update(dispatch, OpenSecretComputeRoom, model)
      } else if raw == "open-center" {
        update(dispatch, OpenReferenceInterior, model)
      } else if raw == "restore-history" {
        model_only_update(restore_town_spatial_history(model))
      } else {
        model_only_update(spatial_scene_select(model, raw))
      }
    OpenReferenceInterior =>
      model_only_update(
        set_town_spatial_layer_model(
          close_town_transient_surfaces(model),
          ReferenceInterior,
        ),
      )
    OpenSecretComputeRoom => {
      replace_browser_query_param("request", "")
      replace_browser_query_param(
        "view",
        if model.street_overview {
          "overview"
        } else if model.street_living_room {
          "living-room"
        } else {
          "town"
        },
      )
      let return_building = match model.town_spatial_layer {
        Indoor(building) => Some(building)
        _ => None
      }
      let closed = close_town_transient_surfaces(model)
      model_only_update(
        set_town_spatial_layer_model(
          {
            ..closed,
            spatial_compute_return_reference: model.town_spatial_layer
            is ReferenceInterior,
          },
          TownSpatialLayer::Underground(return_building),
        ),
      )
    }
    CloseSecretComputeRoom => {
      let destination = if model.spatial_compute_return_reference {
        ReferenceInterior
      } else {
        match model.town_spatial_layer {
          Underground(Some(building)) => TownSpatialLayer::Indoor(building)
          _ => TownSpatialLayer::Outdoor
        }
      }
      model_only_update(set_town_spatial_layer_model(model, destination))
    }
    SelectIndoorSlot(slot_id) =>
      model_only_update({
        ..spatial_scene_clear_design(model),
        indoor_selected_slot_id: slot_id,
      })
    SelectSpatialWork(work_id) => {
      replace_browser_query_param("work", work_id)
      model_only_update({
        ..model,
        spatial_selected_work_id: work_id,
        request_follow_result: false,
      })
    }
    StartIndoorWork => model_only_update(spatial_start_work_model(model))
    ReviewSpatialWork => town_life_commit(spatial_review_work_model(model))
    SelectSecretComputeEndpoint(endpoint_id) =>
      model_only_update({
        ..spatial_scene_clear_design(model),
        secret_compute_room_selected_id: endpoint_id,
      })
    EnterEnergyBuilding(building_id) =>
      enter_building_interior_update(model, building_id)
    SetMarketHallOpen(open) =>
      model_only_update({ ..model, market_hall_open: open, })
    ExitEnergyBuilding => {
      let returned = match model.town_spatial_layer {
        Indoor(building) =>
          { ..model, energy_selected_building: Some(building), }
        _ => model
      }
      model_only_update(
        set_town_spatial_layer_model(returned, TownSpatialLayer::Outdoor),
      )
    }
    SetEnergyWeather(weather) =>
      model_only_update({
        ..model,
        energy_weather: weather,
        energy_weather_auto: false,
      })
    ToggleEnergyWeatherAuto =>
      model_only_update({
        ..model,
        energy_weather_auto: !model.energy_weather_auto,
      })
    SetEnergyTimeScale(scale) =>
      model_only_update({ ..model, energy_time_scale: scale, })
    SetEnergyTool(tool) =>
      // Picking a build/demolish tool means the next click should build, not
      // walk — drop walk mode so the two never fight over the same tap.
      if model.map_lab_review {
        model_only_update(model)
      } else {
        model_only_update({
          ..model,
          energy_tool: tool,
          walk_mode: false,
          map_lab_multi: false,
          map_lab_moving: false,
          map_lab_selected_buildings: [],
          map_lab_blocked: None,
          map_lab_feedback: "",
        })
      }
    ToggleEnergyBoard => {
      let opening = !model.energy_board_open
      let next = if opening {
        {
          ..model,
          energy_board_open: true,
          energy_selected_building: None,
          selection: Overview,
          energy_first_agent_open: false,
          resident_explorer_open: false,
          town_chronicle_open: false,
        }
      } else {
        { ..model, energy_board_open: false, }
      }
      if opening {
        town_life_commit(track_event(next, "board_open", ""))
      } else {
        model_only_update(next)
      }
    }
    ToggleEnergyStatus =>
      model_only_update({
        ..model,
        energy_status_open: !model.energy_status_open,
      })
    OpenEnergyGuide =>
      town_life_commit(
        track_event(
          {
            ..model,
            energy_board_open: false,
            energy_guide_open: true,
            energy_intro_open: false,
            resident_explorer_open: false,
            town_chronicle_open: false,
          },
          "guide_open",
          "",
        ),
      )
    CloseEnergyGuide =>
      model_only_update({ ..model, energy_guide_open: false, })
    OpenEnergyReset =>
      model_only_update({
        ..model,
        energy_board_open: false,
        energy_reset_open: true,
        resident_explorer_open: false,
        town_chronicle_open: false,
      })
    CloseEnergyReset =>
      model_only_update({ ..model, energy_reset_open: false, })
    CloseEnergyIntro => {
      browser_mark_energy_valley_intro_seen()
      model_only_update({ ..model, energy_intro_open: false, })
    }
    OpenEnergyRequest =>
      model_only_update({
        ..close_town_transient_surfaces(model),
        energy_board_open: false,
        energy_request_open: true,
        selection: Overview,
        request_composer: StandingWatchComposer,
      })
    OpenWorkWorkspace(focus) => open_work_workspace(dispatch, model, focus)
    OpenTownWorkspace => update(dispatch, SetStreetLivingRoom(true), model)
    OpenEnergyRequestForAgent(contact_id) => {
      if model.request_submitting {
        return model_only_update(reopen_pending_operator_request_model(model))
      }
      let contact = phone_contact_by_id(model, contact_id)
      match resident_runtime_agent_by_id(model, contact_id) {
        Some(agent) => {
          let task = resident_runtime_task_for_agent(model, agent)
          model_only_update({
            ..close_town_transient_surfaces(model),
            energy_request_open: true,
            selection: Overview,
            request_composer: StandingWatchComposer,
            request_title: resident_request_title(agent),
            request_prompt: resident_request_prompt(model, agent, task),
            request_book_id: resident_request_book_id(model, agent, task),
            request_submitting: false,
            request_status: "Ready to submit a standing watch request.",
          })
        }
        None =>
          model_only_update({
            ..close_town_transient_surfaces(model),
            energy_request_open: true,
            selection: Overview,
            request_composer: StandingWatchComposer,
            request_title: "基于 \{contact.name} 的上下文创建真实工作",
            request_prompt: "来自谷光手机联系人 \{contact.name}（\{contact.id}）的上下文：\{contact.greeting}\n\n请建立一项可审阅、可追踪结果页的真实工作。此表单保存的是持续观察请求；MoonTown 调度策略会选择最终执行 Agent，联系人只是上下文来源，不代表定向派单。",
            request_submitting: false,
            request_status: "Ready to submit a standing watch request.",
          })
      }
    }
    CloseEnergyRequest => {
      replace_browser_query_param("request", "")
      collaboration_replace(
        { ..model, energy_request_open: false, request_follow_result: false, },
        model.collaboration.dismiss(),
      )
    }
    ToggleResidentExplorer => {
      let opening = !model.resident_explorer_open
      if opening {
        model_only_update({
          ..close_town_transient_surfaces(model),
          resident_explorer_open: true,
          selection: Overview,
        })
      } else {
        model_only_update({ ..model, resident_explorer_open: false, })
      }
    }
    ResidentSearch(query) =>
      model_only_update({ ..model, resident_query: query, })
    ToggleTownChronicle => {
      let opening = !model.town_chronicle_open
      if opening {
        model_only_update({
          ..close_town_transient_surfaces(model),
          town_chronicle_open: true,
          selection: Overview,
        })
      } else {
        model_only_update({ ..model, town_chronicle_open: false, })
      }
    }
    EnergyResetCurrent => {
      let current = town_life_refresh_model_from_storage(model)
      let posts = knowledge_posts_after_map_reset(current.posts)
      let next = {
        ..town_life_reset_map_bound_state(current, posts),
        player_motion: None,
        knowledge_dialog_open: false,
        knowledge_target_building: "",
        knowledge_target_site_id: "",
        knowledge_draft_topic: "",
      }
      let (next, written) = persist_town_life_model_result(next)
      energy_reset_after_persistence(
        next, written, false, browser_reset_energy_valley,
      )
    }
    EnergyGenerateNew => {
      let current = town_life_refresh_model_from_storage(model)
      let posts = knowledge_posts_after_map_reset(current.posts)
      let next = {
        ..town_life_reset_map_bound_state(current, posts),
        player_motion: None,
        knowledge_dialog_open: false,
        knowledge_target_building: "",
        knowledge_target_site_id: "",
        knowledge_draft_topic: "",
      }
      let (next, written) = persist_town_life_model_result(next)
      energy_reset_after_persistence(
        next, written, true, browser_reset_energy_valley,
      )
    }
    EnergyCanvasClick(screen_x, screen_y) =>
      if model.map_lab_open {
        if model.energy_tool == InspectTool {
          if model.map_lab_multi && !model.map_lab_review {
            let (x, y) = golden_valley_screen_to_tile(screen_x, screen_y)
            model_only_update(
              if model.map_lab_moving {
                map_lab_stage_move(model, x, y)
              } else {
                map_lab_toggle_site(model, x, y)
              },
            )
          } else {
            model_only_update(
              map_lab_canvas_click_model(model, screen_x, screen_y),
            )
          }
        } else {
          let (x, y) = golden_valley_screen_to_tile(screen_x, screen_y)
          model_only_update(map_lab_stage_edit(model, x, y))
        }
      } else if model.street_living_room {
        model_only_update(street_walk_screen(model, screen_x, screen_y))
      } else {
        energy_canvas_click_routed(model, screen_x, screen_y)
      }
    OpenEnergyBuilding(building_id) => open_building_update(model, building_id)
    OpenEcosystemAttention(cooldown_key, interaction_target) =>
      ecosystem_open_attention_update(model, cooldown_key, interaction_target)
    CloseEnergyInspector =>
      model_only_update({ ..model, energy_selected_building: None, })
    SetDashboardSection(section) =>
      model_only_update(set_dashboard_section_model(model, section))
    SetRequestComposer(focus) => {
      let next = set_request_composer_model(model, focus)
      let next = if model.collaboration.busy() &&
        model.request_composer != focus {
        { ..next, collaboration: model.collaboration.dismiss(), }
      } else {
        next
      }
      if focus == ResultsComposer || focus == AttentionComposer {
        if public_platform_enabled() {
          model_only_update(next)
        } else {
          collaboration_action(dispatch, next, "outcome-list", "", "")
        }
      } else if focus == CollaborationComposer && !public_platform_enabled() {
        if next.collaboration.busy() {
          model_only_update(next)
        } else {
          collaboration_action(
            dispatch,
            next,
            "list",
            model.collaboration.draft.draft_id,
            model.collaboration.revision,
          )
        }
      } else {
        collaboration_replace(next, model.collaboration.dismiss())
      }
    }
    SelectAgent(agent_id) =>
      model_only_update({
        ..close_town_transient_surfaces(model),
        selection: Agent(agent_id),
      })
    SubmitOperatorRequest => submit_operator_request_update(dispatch, model)
    SubmitBookTemplateRequest =>
      submit_book_template_request_update(dispatch, model)
    OperatorRequestSubmitted(submission_id, raw) =>
      operator_request_result_update(submission_id, raw, model)
    BookTemplateRequestSubmitted(raw) =>
      book_template_request_result_update(raw, model)
    ResearchHandoffInspected(raw) =>
      match model.research_handoff {
        LoadingResearchHandoff(request) =>
          model_only_update({
            ..model,
            research_handoff: resolve_research_handoff_response(request, raw),
          })
        _ => model_only_update(model)
      }
    StartResearchHandoff =>
      match model.research_handoff {
        ReadyResearchHandoff(request, handoff) =>
          (
            execute_research_handoff_cmd(dispatch, request, "start"),
            {
              ..model,
              research_handoff: ExecutingResearchHandoff(
                request, handoff, "start",
              ),
            },
          )
        _ => model_only_update(model)
      }
    ReconcileResearchHandoff =>
      match model.research_handoff {
        SettledResearchHandoff(request, handoff, reply) =>
          if reply.callback_status == "pending-reconcile" {
            (
              execute_research_handoff_cmd(dispatch, request, "reconcile"),
              {
                ..model,
                research_handoff: ExecutingResearchHandoff(
                  request, handoff, "reconcile",
                ),
              },
            )
          } else {
            model_only_update(model)
          }
        _ => model_only_update(model)
      }
    ResearchHandoffExecuted(raw) =>
      match model.research_handoff {
        ExecutingResearchHandoff(request, handoff, action) =>
          model_only_update({
            ..model,
            research_handoff: resolve_research_handoff_execution_response(
              request, handoff, action, raw,
            ),
          })
        _ => model_only_update(model)
      }
    MoonFlowReceiverInspected(raw) =>
      match model.moonflow_receiver {
        LoadingMoonFlowReceiver(request) =>
          model_only_update({
            ..model,
            moonflow_receiver: resolve_moonflow_receiver_inspection(
              request, raw,
            ),
          })
        _ => model_only_update(model)
      }
    StartMoonFlowReceiver =>
      match model.moonflow_receiver {
        ReadyMoonFlowReceiver(request, intake, status) =>
          (
            execute_moonflow_receiver_cmd(dispatch, request, intake, "start"),
            {
              ..model,
              moonflow_receiver: ExecutingMoonFlowReceiver(
                request, intake, status, "start",
              ),
            },
          )
        _ => model_only_update(model)
      }
    ReconcileMoonFlowReceiver =>
      match model.moonflow_receiver {
        SettledMoonFlowReceiver(request, intake, status, Some(reply)) =>
          if !reply.ok && status.status == "pending" {
            (
              execute_moonflow_receiver_cmd(
                dispatch, request, intake, "reconcile",
              ),
              {
                ..model,
                moonflow_receiver: ExecutingMoonFlowReceiver(
                  request, intake, status, "reconcile",
                ),
              },
            )
          } else {
            model_only_update(model)
          }
        _ => model_only_update(model)
      }
    MoonFlowReceiverSettled(raw) =>
      match model.moonflow_receiver {
        ExecutingMoonFlowReceiver(request, intake, status, action) =>
          model_only_update({
            ..model,
            moonflow_receiver: resolve_moonflow_receiver_settlement(
              request, intake, status, action, raw,
            ),
          })
        _ => model_only_update(model)
      }
    AvatarDraftName(value) =>
      model_only_update({ ..model, avatar_draft_name: value, })
    AvatarDraftPersona(value) =>
      model_only_update({ ..model, avatar_draft_persona: value, })
    AvatarDraftColor(index) =>
      model_only_update({ ..model, avatar_draft_color: index, })
    AvatarWizardNext =>
      if model.avatar_wizard_step < 2 {
        model_only_update({
          ..model,
          avatar_wizard_step: model.avatar_wizard_step + 1,
        })
      } else {
        model_only_update(model)
      }
    AvatarWizardBack =>
      if model.avatar_wizard_step > 0 {
        model_only_update({
          ..model,
          avatar_wizard_step: model.avatar_wizard_step - 1,
        })
      } else {
        model_only_update(model)
      }
    AvatarCreate => avatar_create_update(model)
    AvatarOpenEditor => avatar_open_editor_update(model)
    ToggleWalkMode => {
      let next = { ..model, walk_mode: !model.walk_mode, }
      town_life_commit(
        track_event(
          next,
          "walk_mode",
          if next.walk_mode {
            "on"
          } else {
            "off"
          },
        ),
      )
    }
    TogglePlayerFollow =>
      model_only_update({ ..model, player_follow: !model.player_follow, })
    PlayerStepDirection(dx, dy) => player_step_direction_update(model, dx, dy)
    PlayerStepTo(tx, ty) => player_step_to_update(model, tx, ty)
    TogglePhone => phone_toggle_update(model)
    OpenMoonclawGuide => moonclaw_guide_open_update(model)
    PhoneSelectContact(contact) =>
      model_only_update({
        ..model,
        phone_contact: contact,
        moonclaw_guide_error: "",
      })
    PhoneDraft(value) => model_only_update({ ..model, phone_draft: value, })
    PhoneSend =>
      if phone_contact_is_moonclaw_guide(model.phone_contact) {
        moonclaw_guide_send_update(dispatch, model, model.phone_draft)
      } else {
        town_life_commit(phone_send_model(model))
      }
    MoonclawGuideAsk(question) =>
      moonclaw_guide_send_update(dispatch, model, question)
    MoonclawGuideReplied(raw) => moonclaw_guide_reply_update(raw, model)
    ToggleSquare => square_toggle_update(model)
    OpenKnowledgeDialog(post_id) =>
      model_only_update(knowledge_open_dialog_model(model, post_id))
    CloseKnowledgeDialog =>
      model_only_update({ ..model, knowledge_dialog_open: false, })
    KnowledgeDraftTopic(value) =>
      model_only_update({ ..model, knowledge_draft_topic: value, })
    ConfirmKnowledgeTopic =>
      town_life_commit(knowledge_confirm_topic_model(model))
    PublishBuilding(post_id) =>
      town_life_commit(knowledge_publish_model(model, post_id))
    CollectBuilding(post_id) =>
      town_life_commit(
        knowledge_collect_model(
          town_life_refresh_model_from_storage(model),
          post_id,
        ),
      )
    ToggleOps => ops_toggle_update(model)
    SetOpsTab(index) => model_only_update({ ..model, ops_tab: index, })
    OpsGenerateReport => ops_generate_report_update(model)
    ToggleMetro =>
      town_life_commit(
        track_event(
          { ..model, metro_visible: !model.metro_visible, },
          "metro_toggle",
          "",
        ),
      )
    DailyCheckin => daily_checkin_update(model)
    CloseLifeToast => model_only_update({ ..model, life_toast: "", })
    ToggleMapLab =>
      model_only_update(
        if model.map_lab_open {
          map_lab_set_open(model, false)
        } else if current_quest(model) is Some(_) {
          model
        } else {
          map_lab_set_open(close_town_transient_surfaces(model), true)
        },
      )
    CloseMapLab => model_only_update(map_lab_set_open(model, false))
    ApplyMapLabDraft => model_only_update(map_lab_apply_edit(model))
    DiscardMapLabDraft =>
      model_only_update({
        ..model,
        map_lab_draft: None,
        map_lab_review: false,
        map_lab_moving: false,
        map_lab_multi: false,
        map_lab_selected_buildings: [],
        map_lab_selected_id: "",
        map_lab_blocked: None,
        map_lab_feedback: "",
      })
    UndoMapLabEdit => model_only_update(map_lab_adjust_history(model, -1))
    RedoMapLabEdit => model_only_update(map_lab_adjust_history(model, 1))
    ReviewMapLabEdits =>
      if model.map_lab_open &&
        model.map_lab_draft is Some(batch) &&
        batch.cursor > 0 {
        model_only_update({
          ..model,
          energy_tool: InspectTool,
          map_lab_review: true,
          map_lab_multi: false,
          map_lab_moving: false,
          map_lab_selected_buildings: [],
          map_lab_blocked: None,
          map_lab_feedback: "",
        })
      } else {
        model_only_update(model)
      }
    ResumeMapLabEdits =>
      model_only_update({
        ..model,
        map_lab_review: false,
        map_lab_feedback: "",
      })
    ToggleMapLabMulti =>
      if model.map_lab_open && !model.map_lab_review {
        model_only_update({
          ..model,
          energy_tool: InspectTool,
          map_lab_multi: !model.map_lab_multi,
          map_lab_selected_buildings: [],
          map_lab_selected_id: "",
          map_lab_moving: false,
          map_lab_blocked: None,
          map_lab_feedback: "",
        })
      } else {
        model_only_update(model)
      }
    StartMapLabMove =>
      if model.map_lab_open &&
        model.map_lab_multi &&
        !model.map_lab_review &&
        !model.map_lab_selected_buildings.is_empty() {
        model_only_update({
          ..model,
          map_lab_moving: !model.map_lab_moving,
          map_lab_blocked: None,
          map_lab_feedback: "",
        })
      } else {
        model_only_update(model)
      }
    ToggleMapLabLayer(layer) =>
      model_only_update({
        ..model,
        map_lab_layers: map_lab_toggle_layer(model.map_lab_layers, layer),
      })
    SelectMapLabEntity(entity_id) =>
      model_only_update({ ..model, map_lab_selected_id: entity_id, })
    SetMapLabQuery(query) =>
      model_only_update({ ..model, map_lab_query: query, })
    _ => model_only_update(model)
  }
}

///|
/// Navigation is an effect of a verified durable reset, never merely of the
/// user's click. A failed quota/readback check leaves the reset state in memory
/// so the user can recover storage and retry without losing the current page.
fn energy_reset_after_persistence(
  next : Model,
  written : Bool,
  regenerate : Bool,
  navigate : (Bool) -> Unit,
) -> (Cmd, Model) {
  if written {
    navigate(regenerate)
    model_only_update(next)
  } else {
    model_only_update({
      ..next,
      energy_toast: "保存失败：浏览器未能写入小镇状态。页面已保留，请清理存储空间后重试。",
    })
  }
}

///|
