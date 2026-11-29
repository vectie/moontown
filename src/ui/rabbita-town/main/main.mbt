///|
fn render_town_surface(
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  render_account_surface_for_route(
    current_town_surface_route(),
    dispatch,
    model,
    parse_bootstrap_account_experience(),
  )
}

///|
priv struct RenderModel(Model)

///|
impl Eq for RenderModel with fn equal(_, _) {
  false
}

///|
fn main {
  if building_public_baseline() {
    let world = energy_valley_base_contract_world_for_seed(
      default_energy_valley_seed,
    )
    let issues = @energy_valley_contract.validate_world(world)
    if !browser_energy_valley_authoritative_reference_ready() ||
      @energy_valley_contract.has_errors(issues) {
      abort("Cannot package an unvalidated public baseline")
    }
    publish_build_baseline(world, [..issues])
    return
  }
  @rabbita.new(() => {
    let (state, emit) = @rabbita.create_state_with_init(
      init=emit => {
        let model = init_model()
        (RenderModel(model), initial_app_cmd(emit, model))
      },
      update=(state, message, emit) => {
        let (command, next) = update(emit, message, state.0)
        (RenderModel(next), command)
      },
    )
    state.map(state => render_town_surface(emit, state.0))
  }).mount("app")
  install_viewport_drag_pan()
}

///|
