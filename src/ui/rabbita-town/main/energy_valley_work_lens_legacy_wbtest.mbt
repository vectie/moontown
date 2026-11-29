// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn render_energy_valley_module_work_lens(
  state : EnergyValleyRuntimeState,
  civic : WenyuTownModule,
) -> @rabbita.Html {
  let tasks = energy_valley_runtime_tasks_for_module(state, civic)
  section(class="module-runtime-work-lens", [
    header(class="module-work-floor-header", [
      div([
        p(class="eyebrow", "Runtime work lens"),
        h2("Recorded building work"),
      ]),
      span(
        class="module-work-floor-seed",
        energy_valley_runtime_phase_label(state.phase),
      ),
    ]),
    p(
      class="module-work-floor-intro",
      energy_valley_runtime_phase_detail(state),
    ),
    if tasks.is_empty() {
      p(
        class="interior-empty",
        "No durable task currently resolves to this building.",
      )
    } else {
      div(
        class="module-runtime-work-items",
        tasks.map(task => render_energy_valley_runtime_task(state, civic, task)),
      )
    },
  ])
}

///|
fn energy_valley_runtime_phase_label(
  phase : EnergyValleyRuntimePhase,
) -> String {
  match phase {
    Loading => "Loading"
    Live => "Live"
    Stale => "Stale"
    Unavailable => "Unavailable"
    Error => "Error"
  }
}

///|
fn render_energy_valley_runtime_task(
  state : EnergyValleyRuntimeState,
  civic : WenyuTownModule,
  task : EnergyValleyRuntimeWorkItem,
) -> @rabbita.Html {
  @html.details(class="module-interior-diagnostics runtime-work-item", [
    @html.summary(class="module-interior-diagnostics-summary", [
      span(task.title),
      span("\{task.status} · \{task.id}"),
    ]),
    div(class="module-interior-diagnostics-body", [
      div(class="module-runtime-counters", [
        render_energy_valley_runtime_identity_row("Task ID", task.id),
        render_energy_valley_runtime_identity_row("Status", task.status),
        render_energy_valley_runtime_identity_row("Source", task.source),
        render_energy_valley_runtime_identity_row(
          "Run",
          energy_valley_runtime_optional_label(task.runId),
        ),
        render_energy_valley_runtime_identity_row(
          "Correlation",
          energy_valley_runtime_optional_label(task.correlationId),
        ),
        render_energy_valley_runtime_identity_row(
          "Building",
          task.buildingModuleKey,
        ),
        render_energy_valley_runtime_identity_row(
          "Module",
          "\{civic.title} · \{civic.id}",
        ),
      ]),
      h3("Assigned runtime agents"),
      render_energy_valley_runtime_agents(state, task),
      h3("Collaboration participants"),
      render_energy_valley_runtime_participants(task),
      h3("Recorded results"),
      render_energy_valley_runtime_result_links(task),
    ]),
  ])
}

///|
fn energy_valley_runtime_active_agents_for_module(
  state : EnergyValleyRuntimeState,
  civic : WenyuTownModule,
) -> Array[EnergyValleyRuntimeAgent] {
  energy_valley_runtime_active_agents(state).filter(agent => {
    let building_key = agent.buildingModuleKey.unwrap_or("")
    if building_key == energy_valley_runtime_civic_key(civic) {
      true
    } else if building_key == "energy-lab" && civic.id.has_prefix("research-") {
      match agent.workItemId {
        Some(task_id) =>
          energy_valley_runtime_tasks_for_module(state, civic).any(task => {
            task.id == task_id
          })
        None => false
      }
    } else {
      false
    }
  })
}

///|
fn energy_valley_runtime_optional_label(value : String?) -> String {
  value.unwrap_or("Not assigned")
}

///|
fn render_energy_valley_runtime_agents(
  state : EnergyValleyRuntimeState,
  task : EnergyValleyRuntimeWorkItem,
) -> @rabbita.Html {
  let agents = energy_valley_runtime_agents_for_task(state, task.id)
  if agents.is_empty() {
    p(
      class="module-runtime-detail",
      "No runtime agent is currently attached to this work item.",
    )
  } else {
    div(
      class="module-runtime-counters",
      agents.map(agent => {
        let run_id = agent.runId.unwrap_or("no run")
        render_energy_valley_runtime_identity_row(
          agent.name,
          "\{agent.role} · \{agent.status} · \{run_id}",
        )
      }),
    )
  }
}

///|
fn render_energy_valley_runtime_participants(
  task : EnergyValleyRuntimeWorkItem,
) -> @rabbita.Html {
  match task.collaboration {
    Some(collaboration) =>
      if collaboration.participants.is_empty() {
        p(
          class="module-runtime-detail",
          "No collaboration run participants are recorded.",
        )
      } else {
        div(
          class="module-runtime-counters",
          [
            render_energy_valley_runtime_identity_row(
              "Mode",
              collaboration.mode,
            ),
          ] +
          collaboration.participants.map(participant => {
            render_energy_valley_runtime_identity_row(
              participant.family,
              "\{participant.status} · \{participant.runId}",
            )
          }),
        )
      }
    None =>
      p(
        class="module-runtime-detail",
        "No collaboration run participants are recorded.",
      )
  }
}

///|
fn energy_valley_runtime_tasks_for_module(
  state : EnergyValleyRuntimeState,
  civic : WenyuTownModule,
) -> Array[EnergyValleyRuntimeWorkItem] {
  match state.projection {
    Some(projection) =>
      projection.tasks.filter(task => {
        energy_valley_runtime_task_matches_module(task, civic)
      })
    None => []
  }
}

///|
fn render_energy_valley_runtime_identity_row(
  label : String,
  value : String,
) -> @rabbita.Html {
  div(class="module-runtime-counter", [
    span(class="module-runtime-counter-label", label),
    span(class="module-runtime-counter-value", value),
  ])
}

///|
fn energy_valley_runtime_task_matches_module(
  task : EnergyValleyRuntimeWorkItem,
  civic : WenyuTownModule,
) -> Bool {
  let civic_key = energy_valley_runtime_civic_key(civic)
  if task.buildingModuleKey == civic_key {
    return true
  }
  if task.buildingModuleKey != "energy-lab" || !civic.id.has_prefix("research-") {
    return false
  }
  if module_book_matches(civic, task.bookId.unwrap_or("")) {
    true
  } else {
    civic.id == energy_valley_runtime_legacy_research_module(task)
  }
}

///|
fn energy_valley_runtime_civic_key(civic : WenyuTownModule) -> String {
  match civic.id {
    "vitality-dashboard" => "vitality-tower"
    "broadcast-tower" => "story-radar"
    id => id
  }
}
