// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn metro_line17_station_exit_count() -> Int32 {
  metro_line17_stations().fold(init=0, fn(total, station) {
    total + station.exits.length()
  })
}

///|
fn metro_station_exit_summary(station : MetroStation) -> String {
  if station.exits.is_empty() {
    return ""
  }
  let labels = station.exits.map(exit => exit.label).join(" / ")
  "\{labels} 口 · \{station.exits[0].destination}"
}
