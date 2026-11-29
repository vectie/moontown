///|
fn reference_farm_at(grid_x : Int32, grid_y : Int32) -> Bool {
  in_rect(grid_x, grid_y, 70, 18, 88, 33) ||
  in_rect(grid_x, grid_y, 6, 20, 36, 34) ||
  in_rect(grid_x, grid_y, 2, 49, 18, 63) ||
  in_rect(grid_x, grid_y, 105, 8, 127, 25)
}

///|
fn reference_forest_at(grid_x : Int32, grid_y : Int32) -> Bool {
  grid_y < 7 ||
  (grid_x < 7 && grid_y > 36) ||
  (grid_y > 58 && grid_x < 48) ||
  (grid_x > 96 && grid_y < 30) ||
  in_ellipse(grid_x, grid_y, 9, 50, 11, 10) ||
  in_ellipse(grid_x, grid_y, 92, 13, 13, 9)
}
