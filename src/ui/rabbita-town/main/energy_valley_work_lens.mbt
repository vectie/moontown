///|
fn energy_valley_runtime_phase_detail(
  state : EnergyValleyRuntimeState,
) -> String {
  match state.phase {
    Loading => "Waiting for the first durable runtime projection."
    Live =>
      "Stations and task counts come from the current durable runtime projection."
    Stale =>
      "Showing the last genuine snapshot. It is older than 75 seconds, so no task is claimed active."
    Unavailable =>
      "The runtime reported no durable state. Decorative fixtures do not count as work."
    Error =>
      if state.error.is_empty() {
        "The runtime projection could not be read. No task is claimed active."
      } else {
        "\{state.error} No task is claimed active."
      }
  }
}

///|
fn energy_valley_runtime_legacy_research_module(
  task : EnergyValleyRuntimeWorkItem,
) -> String {
  let book_id = task.bookId.unwrap_or("").to_lower()
  if book_id.contains("robot") {
    "research-embodied-robotics"
  } else if book_id.contains("opc") {
    "research-opc"
  } else if book_id.contains("hardware") {
    "research-ai-hardware"
  } else if book_id.contains("llm") || book_id.contains("training") {
    "research-llm-training"
  } else {
    "research-ai-agents"
  }
}

///|
fn energy_valley_runtime_task_civic_id(
  task : EnergyValleyRuntimeWorkItem,
) -> String {
  match task.buildingModuleKey {
    "vitality-tower" => "vitality-dashboard"
    "story-radar" => "broadcast-tower"
    "energy-lab" =>
      match find_module_for_book(task.bookId.unwrap_or("")) {
        Some(civic) => civic.id
        None => energy_valley_runtime_legacy_research_module(task)
      }
    key => key
  }
}

///|
fn energy_valley_runtime_agents_for_task(
  state : EnergyValleyRuntimeState,
  task_id : String,
) -> Array[EnergyValleyRuntimeAgent] {
  match state.projection {
    Some(projection) =>
      projection.agents.filter(agent => {
        agent.workItemId.unwrap_or("") == task_id
      })
    None => []
  }
}

///|
fn energy_valley_runtime_active_agents(
  state : EnergyValleyRuntimeState,
) -> Array[EnergyValleyRuntimeAgent] {
  if !energy_valley_runtime_can_claim_active_work(state) {
    return []
  }
  match state.projection {
    Some(projection) =>
      projection.agents.filter(agent => {
        energy_valley_runtime_active_task_for_agent(state, agent) is Some(_)
      })
    None => []
  }
}

///|
fn render_energy_valley_runtime_result_links(
  task : EnergyValleyRuntimeWorkItem,
) -> @rabbita.Html {
  let links = task.resultLinks.unwrap_or([])
  if links.is_empty() {
    p(
      class="module-runtime-detail",
      "No allowlisted result page is recorded yet.",
    )
  } else {
    div(
      class="module-runtime-counters",
      links
      .filter(energy_valley_runtime_result_link_is_valid)
      .map(link => {
        a(
          href=link.url,
          class="module-runtime-counter module-runtime-result-link",
          [
            span(class="module-runtime-counter-label", link.kind),
            span(class="module-runtime-counter-value", link.label),
          ],
        )
      }),
    )
  }
}
