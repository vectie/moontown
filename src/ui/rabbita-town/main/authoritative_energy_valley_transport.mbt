///|
/// The browser publishes this transport envelope only after its schema,
/// bounded geometry, forbidden-map-field, and canonical SHA-256 checks pass.
/// It is presentation authority for roads and semantic authority for Line 17;
/// the original town generator remains authority for terrain, buildings,
/// modules, parcels, and pathfinding roads.
fn authoritative_energy_valley_transport_ready() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      @bridge.value(
        @bridge.equal(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownEnergyValleyTransport",
            ),
            "schema",
          ),
          @bridge.value("moontown.energy-valley.transport.v1"),
        ),
      )
    }),
    [],
  ).cast()
}

///|
fn authoritative_energy_valley_transport_record_count(bridge : Bool) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_bridge : @bridge.V) => {
      let v_transport : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyTransport",
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_transport, "schema"),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        return @bridge.value(0)
      }
      return @bridge.or_else(
        @bridge.get(
          if @bridge.truth(v_bridge) {
            @bridge.get(v_transport, "bridges")
          } else {
            @bridge.get(v_transport, "displayRoads")
          },
          "length",
        ),
        () => @bridge.value(0),
      )
    }),
    [@bridge.value(bridge)],
  ).cast()
}

///|
fn authoritative_energy_valley_transport_record_bound(
  bridge : Bool,
  index : Int32,
  bound_index : Int32,
) -> Int32 {
  @bridge.invoke(
    @bridge.value((
      v_bridge : @bridge.V,
      v_index : @bridge.V,
      v_bound_index : @bridge.V,
    ) => {
      let v_transport : @bridge.V = @bridge.get(
        @bridge.global("globalThis"),
        "__moontownEnergyValleyTransport",
      )
      if @bridge.truth(
          @bridge.value(
            !@bridge.equal(
              @bridge.get(v_transport, "schema"),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        return @bridge.value(-@bridge.number(@bridge.value(1)))
      }
      let v_records : @bridge.V = if @bridge.truth(v_bridge) {
        @bridge.get(v_transport, "bridges")
      } else {
        @bridge.get(v_transport, "displayRoads")
      }
      return @bridge.or_else(
        @bridge.get(
          @bridge.get(@bridge.get(v_records, @bridge.text(v_index)), "bounds"),
          @bridge.text(v_bound_index),
        ),
        () => @bridge.value(-@bridge.number(@bridge.value(1))),
      )
    }),
    [@bridge.value(bridge), @bridge.value(index), @bridge.value(bound_index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_path_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "metro",
              ),
              "path",
            ),
            "length",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_path_x(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyTransport",
                  ),
                  "metro",
                ),
                "path",
              ),
              @bridge.text(v_index),
            ),
            @bridge.text(@bridge.value(0)),
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_path_y(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyTransport",
                  ),
                  "metro",
                ),
                "path",
              ),
              @bridge.text(v_index),
            ),
            @bridge.text(@bridge.value(1)),
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_station_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "metro",
              ),
              "stations",
            ),
            "length",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_station_name(index : Int32) -> String {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.alternative(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyTransport",
                  ),
                  "metro",
                ),
                "stations",
              ),
              @bridge.text(v_index),
            ),
            "name",
          ),
          () => @bridge.value(""),
        )
      } else {
        @bridge.value("")
      }
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_station_x(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyTransport",
                  ),
                  "metro",
                ),
                "stations",
              ),
              @bridge.text(v_index),
            ),
            "xMillis",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_station_y(index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.global("globalThis"),
                    "__moontownEnergyValleyTransport",
                  ),
                  "metro",
                ),
                "stations",
              ),
              @bridge.text(v_index),
            ),
            "yMillis",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [@bridge.value(index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_exit_count(station_index : Int32) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.global("globalThis"),
                      "__moontownEnergyValleyTransport",
                    ),
                    "metro",
                  ),
                  "stations",
                ),
                @bridge.text(v_station_index),
              ),
              "exits",
            ),
            "length",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [@bridge.value(station_index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_exit_label(
  station_index : Int32,
  exit_index : Int32,
) -> String {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V, v_exit_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.alternative(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownEnergyValleyTransport",
                      ),
                      "metro",
                    ),
                    "stations",
                  ),
                  @bridge.text(v_station_index),
                ),
                "exits",
              ),
              @bridge.text(v_exit_index),
            ),
            "label",
          ),
          () => @bridge.value(""),
        )
      } else {
        @bridge.value("")
      }
    }),
    [@bridge.value(station_index), @bridge.value(exit_index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_exit_destination(
  station_index : Int32,
  exit_index : Int32,
) -> String {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V, v_exit_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.alternative(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownEnergyValleyTransport",
                      ),
                      "metro",
                    ),
                    "stations",
                  ),
                  @bridge.text(v_station_index),
                ),
                "exits",
              ),
              @bridge.text(v_exit_index),
            ),
            "destination",
          ),
          () => @bridge.value(""),
        )
      } else {
        @bridge.value("")
      }
    }),
    [@bridge.value(station_index), @bridge.value(exit_index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_exit_x(
  station_index : Int32,
  exit_index : Int32,
) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V, v_exit_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownEnergyValleyTransport",
                      ),
                      "metro",
                    ),
                    "stations",
                  ),
                  @bridge.text(v_station_index),
                ),
                "exits",
              ),
              @bridge.text(v_exit_index),
            ),
            "xMillis",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [@bridge.value(station_index), @bridge.value(exit_index)],
  ).cast()
}

///|
fn authoritative_energy_valley_metro_exit_y(
  station_index : Int32,
  exit_index : Int32,
) -> Int32 {
  @bridge.invoke(
    @bridge.value((v_station_index : @bridge.V, v_exit_index : @bridge.V) => {
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              @bridge.get(
                @bridge.get(
                  @bridge.global("globalThis"),
                  "__moontownEnergyValleyTransport",
                ),
                "schema",
              ),
              @bridge.value("moontown.energy-valley.transport.v1"),
            ),
          ),
        ) {
        @bridge.or_else(
          @bridge.get(
            @bridge.get(
              @bridge.get(
                @bridge.get(
                  @bridge.get(
                    @bridge.get(
                      @bridge.get(
                        @bridge.global("globalThis"),
                        "__moontownEnergyValleyTransport",
                      ),
                      "metro",
                    ),
                    "stations",
                  ),
                  @bridge.text(v_station_index),
                ),
                "exits",
              ),
              @bridge.text(v_exit_index),
            ),
            "yMillis",
          ),
          () => @bridge.value(0),
        )
      } else {
        @bridge.value(0)
      }
    }),
    [@bridge.value(station_index), @bridge.value(exit_index)],
  ).cast()
}
