// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn render_town_surface_for_route(
  route : TownSurfaceRoute,
  dispatch : Dispatch[Msg],
  model : Model,
) -> @rabbita.Html {
  match town_surface_render_plan(route, model) {
    CanonicalTownProduct => render_energy_valley_page(dispatch, model)
    OperationsProduct(context) =>
      render_dashboard_page(dispatch, model, context)
  }
}

///|
fn town_surface_render_plan(
  route : TownSurfaceRoute,
  model : Model,
) -> TownSurfaceRenderPlan {
  town_surface_render_plan_with_context_builder(
    route, model, build_operations_context,
  )
}

///|
fn town_surface_render_plan_with_context_builder(
  route : TownSurfaceRoute,
  model : Model,
  build_context : (Model) -> OperationsContext,
) -> TownSurfaceRenderPlan {
  match route {
    CanonicalEnergyValley => CanonicalTownProduct
    OperationsConsole => OperationsProduct(build_context(model))
  }
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_constructor")
priv enum TownSurfaceRenderPlan {
  CanonicalTownProduct
  OperationsProduct(OperationsContext)
}
