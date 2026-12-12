///|
test "public QR opens neighborhood without hijacking spatial links" {
  assert_true(neighborhood_route_requested(true, "", "", "", "", ""))
  assert_false(neighborhood_route_requested(false, "", "", "", "", ""))
  assert_true(neighborhood_route_requested(false, "1", "", "", "", ""))
  assert_false(neighborhood_route_requested(true, "0", "", "", "", ""))
  assert_false(neighborhood_route_requested(true, "", "compute", "", "", ""))
  assert_false(neighborhood_route_requested(true, "", "indoor", "", "", ""))
  assert_false(neighborhood_route_requested(true, "", "", "outcomes", "", ""))
  assert_false(neighborhood_route_requested(true, "", "", "", "social", ""))
  assert_false(neighborhood_route_requested(true, "", "", "", "", "dashboard"))
}

///|
test "only public content references go in the street URL" {
  let state = initial_neighborhood_state()
  let key = neighborhood_content_key({
    ..state,
    section: "stories",
    selected_id: "public_3",
  })
  assert_eq(neighborhood_content_route(key), ("stories", "public_3"))
  assert_eq(
    neighborhood_content_key({
      ..state,
      section: "mine",
      selected_id: "my-contact",
    }),
    "",
  )
  assert_eq(neighborhood_content_route("mine/owner"), ("events", ""))
  assert_eq(neighborhood_content_route("events/../other"), ("events", ""))
}

///|
test "visiting public work from inside retains the building" {
  let dispatch : Dispatch[Msg] = _ => @rabbita.none
  let building = golden_valley_buildings(active_energy_valley_seed())[0]
  let indoor = {
    ..init_model(),
    town_spatial_layer: TownSpatialLayer::Indoor(building),
  }
  let opened = update(
      dispatch,
      OpenStreetContent("stories", "public_3"),
      indoor,
    ).1
  let closed = update_neighborhood(dispatch, opened, Close).1
  assert_true(
    closed.town_spatial_layer is Indoor(origin) && origin.name == building.name,
  )
}
