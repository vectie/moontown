///|
/// src/ui/rabbita-town/runtime_snapshot_manifest.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s : @bridge.V = @bridge.list([
    @bridge.object([
      ("url", @bridge.value("./system-settings.json")),
      ("jsonGlobal", @bridge.value("__moontownSystemSettingsJson")),
      ("versionGlobal", @bridge.value("__moontownSystemSettingsVersion")),
      (
        "fallback",
        @bridge.value(
          "{\"schema\":\"moontown.system-settings.v1\",\"revision\":1,\"settings\":{}}",
        ),
      ),
    ]),
    @bridge.object([
      ("url", @bridge.value("./energy-valley-runtime.json")),
      ("jsonGlobal", @bridge.value("__moontownEnergyValleyRuntimeJson")),
      ("versionGlobal", @bridge.value("__moontownEnergyValleyRuntimeVersion")),
      (
        "fallback",
        @bridge.value(
          "{\"schema\":\"moontown.energy-valley.runtime.v1\",\"mode\":\"error\",\"observedAt\":\"\",\"tasks\":[],\"agents\":[],\"message\":\"Unable to read the MoonTown runtime.\"}",
        ),
      ),
    ]),
    @bridge.object([
      ("url", @bridge.value("./secret-compute-room.json")),
      ("jsonGlobal", @bridge.value("__moontownSecretComputeRoomJson")),
      ("versionGlobal", @bridge.value("__moontownSecretComputeRoomVersion")),
      (
        "fallback",
        @bridge.value(
          "{\"schema\":\"moontown.secret-compute-room.v1\",\"mode\":\"unavailable\",\"observed_at\":\"\",\"authority\":{\"agent_boundary\":\"MoonGate\",\"local_control_plane\":\"LunaNexa\",\"claim\":\"account-scoped data unavailable\"},\"gateway\":{\"state\":\"not-observed\",\"active_targets\":[],\"model_count\":0},\"local_cluster\":{\"configured\":false,\"state\":\"unavailable\",\"machines\":[]},\"remote_routes\":[],\"scope\":{\"state\":\"unavailable\",\"organizations\":[]}}",
        ),
      ),
    ]),
    @bridge.object([
      ("url", @bridge.value("./town.json")),
      ("jsonGlobal", @bridge.value("__moontownTownSnapshotJson")),
      ("versionGlobal", @bridge.value("__moontownTownSnapshotVersion")),
      ("fallback", @bridge.value("")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./visual-projection.json")),
      ("jsonGlobal", @bridge.value("__moontownVisualProjectionJson")),
      ("versionGlobal", @bridge.value("__moontownVisualProjectionVersion")),
      ("fallback", @bridge.value("")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./module-projections.json")),
      ("jsonGlobal", @bridge.value("__moontownModuleProjectionsJson")),
      ("versionGlobal", @bridge.value("__moontownModuleProjectionsVersion")),
      ("fallback", @bridge.value("{\"projections\":[]}")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./moondesk-bridge.json")),
      ("jsonGlobal", @bridge.value("__moontownMoondeskBridgeJson")),
      ("versionGlobal", @bridge.value("__moontownMoondeskBridgeVersion")),
      ("fallback", @bridge.value("{\"records\":[]}")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./civic-status.json")),
      ("jsonGlobal", @bridge.value("__moontownCivicStatusJson")),
      ("versionGlobal", @bridge.value("__moontownCivicStatusVersion")),
      ("fallback", @bridge.value("{\"services\":[]}")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./tilemap/modules/moondesk-handoff.json")),
      ("jsonGlobal", @bridge.value("__moontownMoondeskHandoffJson")),
      ("versionGlobal", @bridge.value("__moontownMoondeskHandoffVersion")),
      ("fallback", @bridge.value("{\"artifacts\":[]}")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./daemon.json")),
      ("jsonGlobal", @bridge.value("__moontownDaemonSnapshotJson")),
      ("versionGlobal", @bridge.value("__moontownDaemonSnapshotVersion")),
      ("fallback", @bridge.value("")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./live-autonomy.json")),
      ("jsonGlobal", @bridge.value("__moontownLiveAutonomyJson")),
      ("versionGlobal", @bridge.value("__moontownLiveAutonomyVersion")),
      ("fallback", @bridge.value("")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./editor-pipeline.json")),
      ("jsonGlobal", @bridge.value("__moontownEditorPipelineJson")),
      ("versionGlobal", @bridge.value("__moontownEditorPipelineVersion")),
      ("fallback", @bridge.value("")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./standing-goals.json")),
      ("jsonGlobal", @bridge.value("__moontownStandingGoalsJson")),
      ("versionGlobal", @bridge.value("__moontownStandingGoalsVersion")),
      ("fallback", @bridge.value("[]")),
    ]),
    @bridge.object([
      ("url", @bridge.value("./watchers/index.json")),
      ("jsonGlobal", @bridge.value("__moontownWatcherRecordsJson")),
      ("versionGlobal", @bridge.value("__moontownWatcherRecordsVersion")),
      ("fallback", @bridge.value("[]")),
      (
        "transform",
        @bridge.value((v_text : @bridge.V) => {
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.invoke(@bridge.get(bindings, "parseWatcherRecords"), [
              v_text,
            ]),
          ])
        }),
      ),
    ]),
    @bridge.object([
      ("url", @bridge.value("./operator-requests.json")),
      ("jsonGlobal", @bridge.value("__moontownOperatorRequestsJson")),
      ("versionGlobal", @bridge.value("__moontownOperatorRequestsVersion")),
      ("fallback", @bridge.value("[]")),
      (
        "transform",
        @bridge.value((v_text : @bridge.V) => {
          @bridge.call(@bridge.global("JSON"), "stringify", [
            @bridge.invoke(@bridge.get(bindings, "parseOperatorRequests"), [
              v_text,
            ]),
          ])
        }),
      ),
    ]),
    @bridge.object([
      ("url", @bridge.value("./book-template-requests.json")),
      ("jsonGlobal", @bridge.value("__moontownBookTemplateRequestsJson")),
      ("versionGlobal", @bridge.value("__moontownBookTemplateRequestsVersion")),
      ("fallback", @bridge.value("{\"requests\":[]}")),
    ]),
  ])
  let v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__l_a_b_e_l_s__s_n_a_p_s_h_o_t : @bridge.V = @bridge.object([
      ("url", @bridge.value("./tilemap/wenyu_reference_labels.json")),
      ("jsonGlobal", @bridge.value("__wenyuReferenceLabels")),
      ("fallback", @bridge.null_value),
    ],
  )
  let v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__b_u_i_l_d_i_n_g_s__s_n_a_p_s_h_o_t : @bridge.V = @bridge.object([
      ("url", @bridge.value("./tilemap/wenyu_reference_buildings.json")),
      ("jsonGlobal", @bridge.value("__wenyuReferenceBuildings")),
      ("fallback", @bridge.null_value),
    ],
  )
  let v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__r_o_a_d_s__s_n_a_p_s_h_o_t : @bridge.V = @bridge.object([
      ("url", @bridge.value("./tilemap/wenyu_reference_roads.json")),
      ("jsonGlobal", @bridge.value("__wenyuReferenceRoadGraph")),
      ("fallback", @bridge.null_value),
    ],
  )
  let v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__i_n_t_e_r_s_e_c_t_i_o_n_s__s_n_a_p_s_h_o_t : @bridge.V = @bridge.object([
      ("url", @bridge.value("./tilemap/wenyu_reference_intersections.json")),
      ("jsonGlobal", @bridge.value("__wenyuReferenceIntersections")),
      ("fallback", @bridge.null_value),
    ],
  )
  let v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__s_n_a_p_s_h_o_t : @bridge.V = @bridge.object([
      ("url", @bridge.value("./tilemap/energy-valley-osm-block-graph-v1.json")),
      ("jsonGlobal", @bridge.value("__moontownEnergyValleyOsmBlockGraph")),
      ("fallback", @bridge.null_value),
    ],
  )
  let v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_n_a_p_s_h_o_t : @bridge.V = @bridge.object([
      ("url", @bridge.value("./tilemap/energy-valley-transport-v1.json")),
      ("jsonGlobal", @bridge.value("__moontownEnergyValleyTransport")),
      ("fallback", @bridge.null_value),
      ("authoringOnly", @bridge.value(true)),
    ],
  )
  let v__w_e_n_y_u__t_o_w_n__m_o_d_u_l_e_s__s_n_a_p_s_h_o_t : @bridge.V = @bridge.object([
      ("url", @bridge.value("./tilemap/modules/wenyu-town-modules.json")),
      ("jsonGlobal", @bridge.value("__wenyuTownModulesJson")),
      ("versionGlobal", @bridge.value("__wenyuTownModulesVersion")),
      ("fallback", @bridge.value("{\"modules\":[]}")),
    ],
  )
  let v__k_n_o_w_l_e_d_g_e__d_o_m_a_i_n__c_a_t_a_l_o_g__s_n_a_p_s_h_o_t : @bridge.V = @bridge.object([
      ("url", @bridge.value("./knowledge-domain-catalog.json")),
      ("jsonGlobal", @bridge.value("__moontownKnowledgeDomainCatalogJson")),
      (
        "versionGlobal",
        @bridge.value("__moontownKnowledgeDomainCatalogVersion"),
      ),
      ("fallback", @bridge.value("")),
    ],
  )
  @bridge.object([
    ("RUNTIME_TEXT_SNAPSHOTS", v__r_u_n_t_i_m_e__t_e_x_t__s_n_a_p_s_h_o_t_s),
    (
      "WENYU_REFERENCE_LABELS_SNAPSHOT", v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__l_a_b_e_l_s__s_n_a_p_s_h_o_t,
    ),
    (
      "WENYU_REFERENCE_BUILDINGS_SNAPSHOT", v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__b_u_i_l_d_i_n_g_s__s_n_a_p_s_h_o_t,
    ),
    (
      "WENYU_REFERENCE_ROADS_SNAPSHOT", v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__r_o_a_d_s__s_n_a_p_s_h_o_t,
    ),
    (
      "WENYU_REFERENCE_INTERSECTIONS_SNAPSHOT", v__w_e_n_y_u__r_e_f_e_r_e_n_c_e__i_n_t_e_r_s_e_c_t_i_o_n_s__s_n_a_p_s_h_o_t,
    ),
    (
      "ENERGY_VALLEY_OSM_BLOCK_GRAPH_SNAPSHOT", v__e_n_e_r_g_y__v_a_l_l_e_y__o_s_m__b_l_o_c_k__g_r_a_p_h__s_n_a_p_s_h_o_t,
    ),
    (
      "ENERGY_VALLEY_TRANSPORT_SNAPSHOT", v__e_n_e_r_g_y__v_a_l_l_e_y__t_r_a_n_s_p_o_r_t__s_n_a_p_s_h_o_t,
    ),
    (
      "WENYU_TOWN_MODULES_SNAPSHOT", v__w_e_n_y_u__t_o_w_n__m_o_d_u_l_e_s__s_n_a_p_s_h_o_t,
    ),
    (
      "KNOWLEDGE_DOMAIN_CATALOG_SNAPSHOT", v__k_n_o_w_l_e_d_g_e__d_o_m_a_i_n__c_a_t_a_l_o_g__s_n_a_p_s_h_o_t,
    ),
  ])
}
