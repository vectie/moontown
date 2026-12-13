///|
priv struct MapLabLayout {
  states : Array[TownLifeWorldState]
  delta : EnergyValleyWorldDeltaLedger
  counters : Array[TownLifeWriterCounter]
  posts : Array[KnowledgePost]
  tombstones : Array[TownLifePostTombstone]
}

///|
priv struct MapLabChange {
  label : String
  footprints : Array[@energy_valley_contract.Polygon]
  before : Array[@energy_valley_contract.Polygon]
}

///|
priv struct MapLabRevision {
  layout : MapLabLayout
  change : MapLabChange
}

///|
priv struct MapLabBatch {
  seed : Int32
  basis : String
  revisions : Array[MapLabRevision]
  cursor : Int32
}

///|
fn map_lab_layout(model : Model) -> MapLabLayout {
  {
    states: model.town_life_world_states,
    delta: model.energy_world_delta,
    counters: model.town_life_writer_counters,
    posts: model.posts,
    tombstones: model.town_life_post_tombstones,
  }
}

///|
fn map_lab_with_layout(model : Model, layout : MapLabLayout) -> Model {
  {
    ..model,
    town_life_world_states: layout.states,
    energy_world_delta: layout.delta,
    town_life_writer_counters: layout.counters,
    posts: layout.posts,
    town_life_post_tombstones: layout.tombstones,
  }
}

///|
fn map_lab_world_basis(model : Model, seed : Int32) -> String {
  ToJson::to_json(
    town_life_world_state_for_seed(model.town_life_world_states, seed),
  ).stringify()
}

///|
fn map_lab_base_key(model : Model, seed : Int32) -> String {
  // The world controls placement, the post ledger controls demolition, and
  // the writer clock guarantees draft dots never overwrite a live event.
  map_lab_world_basis(model, seed) +
  ToJson::to_json(model.posts).stringify() +
  ToJson::to_json(model.town_life_writer_counters).stringify()
}

///|
fn map_lab_visible_model(model : Model) -> Model {
  if model.map_lab_open &&
    model.map_lab_draft is Some(batch) &&
    batch.cursor > 0 &&
    batch.seed == active_energy_valley_seed() {
    map_lab_with_layout(model, batch.revisions[batch.cursor - 1].layout)
  } else {
    model
  }
}

///|
fn map_lab_record_revision(
  live : Model,
  candidate : Model,
  change : MapLabChange,
) -> Model {
  let seed = active_energy_valley_seed()
  let batch = match live.map_lab_draft {
    Some(batch) => batch
    None =>
      { seed, basis: map_lab_base_key(live, seed), revisions: [], cursor: 0, }
  }
  let revisions = batch.revisions[:batch.cursor].to_owned() +
    [{ layout: map_lab_layout(candidate), change, }]
  {
    ..live,
    map_lab_draft: Some({ ..batch, revisions, cursor: revisions.length(), }),
    map_lab_blocked: None,
    map_lab_feedback: "",
  }
}

///|
fn map_lab_visible_changes(model : Model) -> Array[MapLabChange] {
  guard model.map_lab_draft is Some(batch) &&
    batch.cursor > 0 &&
    batch.seed == active_energy_valley_seed() else {
    return []
  }
  if model.map_lab_review {
    let before = map_lab_layout_footprints(model)
    let after = map_lab_layout_footprints(map_lab_visible_model(model))
    [
      {
        label: "",
        footprints: after
        .to_array()
        .filter_map(entry => {
          if before.get(entry.0) == Some(entry.1) {
            None
          } else {
            Some(entry.1)
          }
        }),
        before: before
        .to_array()
        .filter_map(entry => {
          if after.get(entry.0) == Some(entry.1) {
            None
          } else {
            Some(entry.1)
          }
        }),
      },
    ]
  } else {
    [batch.revisions[batch.cursor - 1].change]
  }
}

///|
fn map_lab_layout_footprints(
  model : Model,
) -> Map[String, @energy_valley_contract.Polygon] {
  let projected = energy_valley_model_delta_projection(model)
  let footprints : Map[String, @energy_valley_contract.Polygon] = Map([])
  for (kind, tiles) in [("road/", projected.roads), ("park/", projected.parks)] {
    for tile in tiles {
      if energy_valley_parse_saved_tile(tile) is Some((x, y)) {
        footprints[kind + tile] = golden_valley_contract_tile_footprint(x, y)
      }
    }
  }
  for building in projected.buildings {
    if building.authored_id is Some(id) {
      footprints[id] = golden_valley_contract_building_footprint(building)
    }
  }
  footprints
}

///|
fn map_lab_adjust_history(model : Model, step : Int32) -> Model {
  guard model.map_lab_open && model.map_lab_draft is Some(batch) else {
    return model
  }
  let cursor = (batch.cursor + step).clamp(min=0, max=batch.revisions.length())
  {
    ..model,
    map_lab_draft: Some({ ..batch, cursor, }),
    map_lab_moving: false,
    map_lab_selected_buildings: [],
    map_lab_selected_id: "",
    map_lab_blocked: None,
    map_lab_feedback: "",
  }
}

///|
fn map_lab_draft_ready(model : Model) -> Bool {
  match model.map_lab_draft {
    None => true
    Some(batch) => batch.seed == active_energy_valley_seed()
  }
}

///|
fn map_lab_stage_edit(model : Model, x : Int32, y : Int32) -> Model {
  guard model.map_lab_open &&
    !model.map_lab_review &&
    map_lab_draft_ready(model) else {
    return model
  }
  let live = if model.map_lab_draft is None {
    town_life_refresh_model_from_storage(model)
  } else {
    model
  }
  let visible = map_lab_visible_model(live)
  let seed = active_energy_valley_seed()
  let candidate = energy_valley_edit_tile_model(
    { ..visible, map_lab_evaluating: true, energy_toast: "", },
    x,
    y,
  )
  let requested = golden_valley_custom_building(model.energy_tool, x, y, 1).map(
    golden_valley_contract_building_footprint,
  )
  let tile = golden_valley_contract_tile_footprint(x, y)
  if map_lab_world_basis(candidate, seed) == map_lab_world_basis(visible, seed) {
    return {
      ..live,
      map_lab_blocked: Some(requested.unwrap_or(tile)),
      map_lab_feedback: if candidate.energy_toast.is_empty() {
        "此处没有可应用的改动"
      } else {
        candidate.energy_toast
      },
    }
  }
  let building = if model.energy_tool == DemolishTool {
    golden_valley_custom_building_at_model(visible, x, y)
  } else if requested is Some(_) {
    candidate.energy_selected_building
  } else {
    None
  }
  let footprint = building
    .map(golden_valley_contract_building_footprint)
    .unwrap_or(tile)
  let prepared = if knowledge_tool_building(model.energy_tool) &&
    building is Some(placed) {
    knowledge_posts_with_draft(candidate, placed)
  } else {
    candidate
  }
  let cost = energy_valley_model_budget(visible) -
    energy_valley_model_budget(prepared)
  let label = match model.energy_tool {
    RoadTool => if cost == 120 { "建桥" } else { "铺路" }
    ParkTool => "造林"
    DemolishTool => "拆除"
    ResearchTowerTool => "研发塔楼"
    LaboratoryTool => "实验室"
    WorkshopTool => "创新工坊"
    TalentHomeTool => "人才公寓"
    InspectTool => ""
  }
  map_lab_record_revision(live, prepared, {
    label,
    footprints: if model.energy_tool == DemolishTool {
      []
    } else {
      [footprint]
    },
    before: if model.energy_tool == DemolishTool {
      [footprint]
    } else if requested is Some(value) && value != footprint {
      [value]
    } else {
      []
    },
  })
}

///|
fn map_lab_apply_edit(model : Model) -> Model {
  guard model.map_lab_open &&
    model.map_lab_review &&
    model.map_lab_draft is Some(batch) &&
    batch.cursor > 0 else {
    return model
  }
  let current = town_life_refresh_model_from_storage(model)
  if batch.seed != active_energy_valley_seed() ||
    batch.basis != map_lab_base_key(current, batch.seed) {
    return {
      ..model,
      map_lab_feedback: "本机地图或相关记录已变化。草稿仍可预览，请放弃后以最新地图重新编辑。",
    }
  }
  let layout = batch.revisions[batch.cursor - 1].layout
  let (saved, written) = persist_town_life_model_result(
    map_lab_with_layout(current, layout),
  )
  if !written {
    return { ..model, map_lab_feedback: "浏览器保存失败，可重试", }
  }
  {
    ..saved,
    map_lab_draft: None,
    map_lab_review: false,
    map_lab_selected_id: "",
    map_lab_selected_buildings: [],
    map_lab_multi: false,
    map_lab_moving: false,
    map_lab_blocked: None,
    map_lab_feedback: "已保存 \{batch.cursor} 项本机编辑",
  }
}

///|
priv struct MapLabEditorView {
  batch : MapLabBatch?
  review : Bool
  multi : Bool
  moving : Bool
  selected : Int32
  budget_delta : Int32
  removed_posts : Int32
  blocked : Bool
  feedback : String
}

///|
fn map_lab_editor_view(model : Model) -> MapLabEditorView {
  let visible = map_lab_visible_model(model)
  {
    batch: model.map_lab_draft,
    review: model.map_lab_review,
    multi: model.map_lab_multi,
    moving: model.map_lab_moving,
    selected: model.map_lab_selected_buildings.length(),
    budget_delta: energy_valley_model_budget(visible) -
    energy_valley_model_budget(model),
    removed_posts: if model.map_lab_review {
      model.posts
      .filter(post => !visible.posts.any(current => current.id == post.id))
      .length()
    } else {
      0
    },
    blocked: model.map_lab_blocked is Some(_),
    feedback: model.map_lab_feedback,
  }
}

///|
fn render_map_lab_draft(
  dispatch : Dispatch[Msg],
  view : MapLabEditorView,
) -> @rabbita.Html {
  let count = view.batch.map(batch => batch.cursor).unwrap_or(0)
  let redo = view.batch
    .map(batch => batch.revisions.length() - batch.cursor)
    .unwrap_or(0)
  let status = if !view.feedback.is_empty() {
    p(
      class=if view.blocked {
        "map-lab-edit-error"
      } else {
        "map-lab-edit-status"
      },
      attrs=@html.Attrs::build().role(
        if view.blocked {
          "alert"
        } else {
          "status"
        },
      ),
      view.feedback,
    )
  } else if view.multi {
    p(
      class="map-lab-edit-status",
      if view.moving {
        "点地图指定整组的新位置"
      } else if view.selected == 0 {
        "点选本机建筑"
      } else {
        "已选 \{view.selected} 栋"
      },
    )
  } else {
    @html.nothing
  }
  let budget = if view.budget_delta > 0 {
    "+\{view.budget_delta}"
  } else {
    view.budget_delta.to_string()
  }
  section(
    class="map-lab-edit",
    attrs=@html.Attrs::build().aria_label(
      if view.review {
        "批量预览"
      } else {
        "编辑草稿"
      },
    ),
    [
      if view.review {
        div(class="map-lab-edit-actions", [
          button(
            id="map-lab-resume",
            class="map-lab-edit-action",
            on_click=dispatch(ResumeMapLabEdits),
            "继续编辑",
          ),
          button(
            id="map-lab-draft-apply",
            class="map-lab-edit-apply",
            on_click=dispatch(ApplyMapLabDraft),
            attrs=@html.Attrs::build().disabled(count == 0),
            town_ui_label("check", "保存到本机"),
          ),
        ])
      } else {
        div(class="map-lab-edit-actions", [
          button(
            class="map-lab-edit-action",
            on_click=dispatch(ToggleMapLabMulti),
            attrs=@html.Attrs::build().aria_pressed(
              if view.multi {
                "true"
              } else {
                "false"
              },
            ),
            "多选",
          ),
          if view.multi {
            button(
              id="map-lab-move",
              class="map-lab-edit-action",
              on_click=dispatch(StartMapLabMove),
              attrs=@html.Attrs::build()
                .disabled(view.selected == 0)
                .aria_pressed(if view.moving { "true" } else { "false" }),
              if view.moving {
                "取消移动"
              } else {
                "移动"
              },
            )
          } else {
            @html.nothing
          },
          button(
            id="map-lab-undo",
            class="map-lab-edit-action",
            title="撤销（Ctrl/⌘+Z）",
            on_click=dispatch(UndoMapLabEdit),
            attrs=@html.Attrs::build().disabled(count == 0),
            "撤销",
          ),
          button(
            id="map-lab-redo",
            class="map-lab-edit-action",
            title="重做（Ctrl/⌘+Shift+Z）",
            on_click=dispatch(RedoMapLabEdit),
            attrs=@html.Attrs::build().disabled(redo == 0),
            "重做",
          ),
          button(
            id="map-lab-review",
            class="map-lab-edit-apply",
            on_click=dispatch(ReviewMapLabEdits),
            attrs=@html.Attrs::build().disabled(count == 0),
            "预览 \{count} 项",
          ),
        ])
      },
      if count > 0 {
        p(
          class="map-lab-edit-status",
          attrs=@html.Attrs::build().role("status"),
          "\{count} 项未保存 · 预算 \{budget}",
        )
      } else {
        @html.nothing
      },
      if view.review && view.removed_posts > 0 {
        p(
          class="map-lab-edit-status",
          "会移除 \{view.removed_posts} 条本机知识记录",
        )
      } else {
        @html.nothing
      },
      status,
      if view.review && view.batch is Some(batch) {
        @html.ol(
          class="map-lab-edit-history",
          batch.revisions[:count]
          .to_owned()
          .map(revision => {
            let change = revision.change
            let areas = if change.footprints.is_empty() {
              change.before
            } else {
              change.footprints
            }
            @html.li(
              if areas is [area, ..] {
                let point = map_lab_polygon_center(area)
                button(
                  class="map-lab-edit-locate",
                  title="在地图上定位",
                  attrs=@html.Attrs::build().on_click(_ => {
                    map_lab_focus_camera(point.x, point.y)
                    @rabbita.none
                  }),
                  town_ui_label("pin", change.label),
                )
              } else {
                span(change.label)
              },
            )
          }),
        )
      } else {
        @html.nothing
      },
      if count > 0 || redo > 0 {
        button(
          id="map-lab-draft-discard",
          class="map-lab-edit-action map-lab-edit-discard",
          on_click=dispatch(DiscardMapLabDraft),
          "放弃草稿",
        )
      } else {
        @html.nothing
      },
    ],
  )
}
