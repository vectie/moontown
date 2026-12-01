///|
priv struct MapLabDraft {
  x : Int32
  y : Int32
  tool : EnergyTool
  seed : Int32
  basis : String
  footprint : @energy_valley_contract.Polygon
  requested_footprint : @energy_valley_contract.Polygon?
  budget_delta : Int32
  removed_post_count : Int32
  label : String
  error : String
}

///|
fn map_lab_world_basis(model : Model, seed : Int32) -> String {
  ToJson::to_json(
    town_life_world_state_for_seed(model.town_life_world_states, seed),
  ).stringify()
}

///|
fn map_lab_evaluate_edit(
  current : Model,
  tool : EnergyTool,
  x : Int32,
  y : Int32,
) -> (Model, MapLabDraft) {
  let seed = active_energy_valley_seed()
  let basis = map_lab_world_basis(current, seed)
  let candidate = energy_valley_edit_tile_model(
    { ..current, energy_tool: tool, energy_toast: "", },
    x,
    y,
  )
  let changed = map_lab_world_basis(candidate, seed) != basis
  let requested = golden_valley_custom_building(tool, x, y, 1)
  let building = if tool == DemolishTool {
    golden_valley_custom_building_at_model(current, x, y)
  } else if changed && requested is Some(_) {
    candidate.energy_selected_building
  } else {
    requested
  }
  let footprint = building
    .map(golden_valley_contract_building_footprint)
    .unwrap_or(golden_valley_contract_tile_footprint(x, y))
  let requested_footprint = requested
    .map(golden_valley_contract_building_footprint)
    .filter(polygon => polygon != footprint)
  let label = match tool {
    RoadTool =>
      if energy_valley_model_budget(current) -
        energy_valley_model_budget(candidate) ==
        120 {
        "建桥"
      } else {
        "铺路"
      }
    ParkTool => "造林"
    DemolishTool => "拆除"
    ResearchTowerTool => "研究塔"
    LaboratoryTool => "实验室"
    WorkshopTool => "创新工坊"
    TalentHomeTool => "人才公寓"
    InspectTool => ""
  }
  let heading = if requested_footprint is Some(_) {
    label + " · 已吸附至临路地块"
  } else {
    label
  }
  (
    candidate,
    {
      x,
      y,
      tool,
      seed,
      basis,
      footprint,
      requested_footprint,
      budget_delta: energy_valley_model_budget(candidate) -
      energy_valley_model_budget(current),
      removed_post_count: (current.posts.length() - candidate.posts.length()).max(
        0,
      ),
      label: heading,
      error: if changed {
        ""
      } else if candidate.energy_toast.is_empty() {
        "此处没有可应用的改动"
      } else {
        candidate.energy_toast
      },
    },
  )
}

///|
fn map_lab_stage_edit(model : Model, x : Int32, y : Int32) -> Model {
  let current = town_life_refresh_model_from_storage(model)
  let (_, draft) = map_lab_evaluate_edit(current, current.energy_tool, x, y)
  { ..current, map_lab_draft: Some(draft), map_lab_feedback: "", }
}

///|
fn map_lab_apply_edit(model : Model) -> Model {
  guard model.map_lab_open &&
    model.map_lab_draft is Some(draft) &&
    draft.error.is_empty() &&
    draft.tool == model.energy_tool else {
    return model
  }
  guard draft.seed == active_energy_valley_seed() else {
    return {
      ..model,
      map_lab_draft: None,
      map_lab_feedback: "地图已切换，请重新选择位置",
    }
  }
  let current = town_life_refresh_model_from_storage(model)
  let (candidate, fresh) = map_lab_evaluate_edit(
    current,
    draft.tool,
    draft.x,
    draft.y,
  )
  if fresh.basis != draft.basis ||
    !fresh.error.is_empty() ||
    fresh.budget_delta != draft.budget_delta ||
    fresh.removed_post_count != draft.removed_post_count ||
    fresh.footprint != draft.footprint {
    return {
      ..current,
      map_lab_draft: Some(fresh),
      map_lab_feedback: "地图已有变化，请重新检查预览",
    }
  }
  let prepared = knowledge_maybe_prompt_for_new_building(current, candidate)
  let (saved, written) = persist_town_life_model_result({
    ..prepared,
    knowledge_dialog_open: false,
    energy_toast: "",
  })
  if !written {
    return { ..current, map_lab_feedback: "浏览器保存失败，可重试", }
  }
  { ..saved, map_lab_draft: None, map_lab_feedback: candidate.energy_toast, }
}

///|
fn render_map_lab_draft(
  dispatch : Dispatch[Msg],
  pending : MapLabDraft?,
  feedback : String,
) -> @rabbita.Html {
  let status = if feedback.is_empty() {
    @html.nothing
  } else {
    p(
      class="map-lab-edit-status",
      attrs=@html.Attrs::build().role("status"),
      feedback,
    )
  }
  guard pending is Some(draft) else { return status }
  let change = if draft.budget_delta == 0 {
    ""
  } else if draft.budget_delta > 0 {
    " · 预算 +\{draft.budget_delta}"
  } else {
    " · 预算 \{draft.budget_delta}"
  }
  section(
    class="map-lab-edit",
    attrs=@html.Attrs::build().aria_label("编辑预览"),
    [
      p(
        class="map-lab-edit-title",
        attrs=@html.Attrs::build().role("status"),
        draft.label + change,
      ),
      if draft.error.is_empty() {
        @html.nothing
      } else {
        p(
          class="map-lab-edit-error",
          attrs=@html.Attrs::build().role("alert"),
          draft.error,
        )
      },
      if draft.removed_post_count > 0 {
        p(
          class="map-lab-edit-status",
          "会移除 \{draft.removed_post_count} 条本机知识记录",
        )
      } else {
        @html.nothing
      },
      status,
      div(class="map-lab-edit-actions", [
        button(
          id="map-lab-draft-apply",
          class="map-lab-edit-apply",
          on_click=dispatch(ApplyMapLabDraft),
          attrs=@html.Attrs::build().disabled(!draft.error.is_empty()),
          town_ui_label("check", "应用到本机"),
        ),
        button(
          id="map-lab-draft-discard",
          class="map-lab-icon-button",
          title="取消预览（Esc）",
          on_click=dispatch(DiscardMapLabDraft),
          attrs=@html.Attrs::build().aria_label("取消预览"),
          town_ui_icon("close"),
        ),
      ]),
    ],
  )
}
