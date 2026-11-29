///|
fn projection_tone_class(tone : String) -> String {
  match tone {
    "alert" => "projection-tone-alert"
    "review" => "projection-tone-review"
    "healthy" => "projection-tone-healthy"
    "success" => "projection-tone-healthy"
    "warning" => "projection-tone-review"
    "info" => "projection-tone-info"
    _ => "projection-tone-info"
  }
}
