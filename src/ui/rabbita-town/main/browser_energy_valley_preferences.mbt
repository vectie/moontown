///|
fn browser_energy_valley_intro_seen() -> Bool {
  @bridge.invoke(
    @bridge.value(() => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.value(
              @bridge.equal(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "localStorage"),
                  "getItem",
                  [@bridge.value("moontown-intro-seen-v1")],
                ),
                @bridge.value("1"),
              ),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value(false)
      }
      @bridge.missing
    }),
    [],
  ).cast()
}

///|
fn browser_mark_energy_valley_intro_seen() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        match
          @bridge.attempt(() => {
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [@bridge.value("moontown-intro-seen-v1"), @bridge.value("1")],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn browser_energy_valley_legacy_migration_save_text() -> String {
  @bridge.invoke(
    @bridge.value(() => {
      match
        @bridge.attempt(() => {
          return Some(
            @bridge.or_else(
              @bridge.or_else(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "localStorage"),
                  "getItem",
                  [@bridge.value("moontown-energy-valley-world-delta-v3")],
                ),
                () => {
                  @bridge.method_if(
                    @bridge.get(@bridge.global("globalThis"), "localStorage"),
                    "getItem",
                    [@bridge.value("moontown-energy-valley-v2")],
                  )
                },
              ),
              () => @bridge.value(""),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value("")
      }
      @bridge.missing
    }),
    [],
  ).cast()
}

///|
fn browser_energy_world_town_life_migration_fenced(digest : String) -> Bool {
  @bridge.invoke(
    @bridge.value((v_digest : @bridge.V) => {
      match
        @bridge.attempt(() => {
          ({
            v_digest |> ignore
            @bridge.missing
          })
          |> ignore
          return Some(
            @bridge.value(
              !@bridge.equal(
                @bridge.method_if(
                  @bridge.get(@bridge.global("globalThis"), "localStorage"),
                  "getItem",
                  [@bridge.value("moontown-town-life-v3-world-source-migrated")],
                ),
                @bridge.null_value,
              ),
            ),
          )
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value(false)
      }
      @bridge.missing
    }),
    [@bridge.value(digest)],
  ).cast()
}

///|
/// Installs one immutable TownLife checkpoint before fencing the legacy map.
/// A concurrent first-open loser re-reads the joined V3 authority in MoonBit.
fn browser_install_energy_world_town_life_checkpoint(
  digest : String,
  text : String,
) -> Bool {
  @bridge.invoke(
    @bridge.value((v_digest : @bridge.V, v_text : @bridge.V) => {
      match
        @bridge.attempt(() => {
          let v_random : Ref[@bridge.V] = Ref(@bridge.missing)
          let v_storage : @bridge.V = @bridge.get(
            @bridge.global("globalThis"),
            "localStorage",
          )
          if @bridge.truth(
              @bridge.alternative(@bridge.value(!@bridge.truth(v_storage)), () => {
                @bridge.value(!@bridge.truth(v_text))
              }),
            ) {
            return Some(@bridge.value(false))
          }
          let v_fence : @bridge.V = @bridge.value(
            "moontown-town-life-v3-world-source-migrated",
          )
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_storage, "getItem", [v_fence]),
                  @bridge.null_value,
                ),
              ),
            ) {
            return Some(@bridge.value(false))
          }
          v_random.val = @bridge.or_else(
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "crypto"),
              "randomUUID",
              [],
            ),
            () => {
              @bridge.value(
                "" +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(@bridge.global("Date"), "now", []),
                    "toString",
                    [@bridge.value(36)],
                  ),
                ) +
                "-" +
                @bridge.text(
                  @bridge.call(
                    @bridge.call(
                      @bridge.call(@bridge.global("Math"), "random", []),
                      "toString",
                      [@bridge.value(36)],
                    ),
                    "slice",
                    [@bridge.value(2)],
                  ),
                ) +
                "",
              )
            },
          )
          let v_key : @bridge.V = @bridge.value(
            "moontown-town-life-v3-checkpoint:world:" +
            @bridge.text(v_digest) +
            ":" +
            @bridge.text(v_random.val) +
            "",
          )
          @bridge.call(v_storage, "setItem", [v_key, v_text]) |> ignore
          if @bridge.truth(
              @bridge.value(
                !@bridge.equal(
                  @bridge.call(v_storage, "getItem", [v_key]),
                  v_text,
                ),
              ),
            ) {
            return Some(@bridge.value(false))
          }
          ({
            v_digest |> ignore
            @bridge.missing
          })
          |> ignore
          return Some(@bridge.value(true))
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => return @bridge.value(false)
      }
      @bridge.missing
    }),
    [@bridge.value(digest), @bridge.value(text)],
  ).cast()
}

///|
fn browser_fence_energy_world_town_life_migration(digest : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_digest : @bridge.V) => {
        match
          @bridge.attempt(() => {
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "localStorage"),
              "setItem",
              [
                @bridge.value("moontown-town-life-v3-world-source-migrated"),
                v_digest,
              ],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [@bridge.value(digest)],
    ),
  )
}

///|
/// The Wenyu source is one typed geography: labels, roads, and authored
/// building evidence must all be present before a one-way legacy import can
/// bind coordinates to its digest. A fallback world remains renderable, but
/// it must never consume or fence the migration source.
fn browser_energy_valley_authoritative_reference_ready() -> Bool {
  reference_tile_snapshot_ready() &&
  reference_road_graph_snapshot_ready() &&
  reference_building_snapshot_ready()
}

///|
fn decode_legacy_energy_valley_v2(
  text : String,
  seed : Int32,
) -> EnergyValleyWorldDeltaLedger? {
  let parsed = @json.parse(text) catch { _ => return None }
  let decoded : EnergyValleySave = @json.from_json(parsed) catch {
    _ => return None
  }
  let migrated = golden_valley_migrate_energy_save(decoded)
  Some(
    energy_valley_world_delta_from_projection(
      migrated,
      1,
      energy_valley_base_blueprint_digest_for_seed(seed),
    ),
  )
}

///|
fn legacy_energy_valley_world_delta_for_migration(
  seed : Int32,
) -> EnergyValleyWorldDeltaLedger? {
  let text = browser_energy_valley_legacy_migration_save_text()
  if text.is_empty() {
    return None
  }
  match decode_energy_valley_world_delta_save(text) {
    Some(delta) if energy_valley_world_delta_valid_for_seed(delta, seed) =>
      return Some(delta)
    Some(_) => return None
    None => ()
  }
  match decode_legacy_energy_valley_v2(text, seed) {
    Some(migrated) if energy_valley_world_delta_valid_for_seed(migrated, seed) =>
      Some(migrated)
    _ => None
  }
}

///|
fn browser_reset_energy_valley(regenerate : Bool) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_regenerate : @bridge.V) => {
        match
          @bridge.attempt(() => {
            if @bridge.truth(v_regenerate) {
              let v_buffer : @bridge.V = @bridge.construct(
                @bridge.global("Uint32Array"),
                [@bridge.value(1)],
              )
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "crypto"),
                "getRandomValues",
                [v_buffer],
              )
              |> ignore
              let v_seed : @bridge.V = @bridge.alternative(
                @bridge.get(v_buffer, @bridge.text(@bridge.value(0))),
                () => @bridge.value(20260727),
              )
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "localStorage"),
                "setItem",
                [
                  @bridge.value("moontown-energy-valley-seed-v2"),
                  @bridge.invoke(@bridge.global("String"), [v_seed]),
                ],
              )
              |> ignore
              let v_url : @bridge.V = @bridge.construct(@bridge.global("URL"), [
                @bridge.alternative(
                  @bridge.get(
                    @bridge.get(@bridge.global("globalThis"), "location"),
                    "href",
                  ),
                  () => @bridge.value("http://local/"),
                ),
              ])
              @bridge.call(@bridge.get(v_url, "searchParams"), "set", [
                @bridge.value("seed"),
                @bridge.invoke(@bridge.global("String"), [v_seed]),
              ])
              |> ignore
              @bridge.method_if(
                @bridge.get(@bridge.global("globalThis"), "location"),
                "assign",
                [@bridge.call(v_url, "toString", [])],
              )
              |> ignore
              return Some(@bridge.missing)
            }
            @bridge.method_if(
              @bridge.get(@bridge.global("globalThis"), "location"),
              "reload",
              [],
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
        @bridge.missing
      }),
      [@bridge.value(regenerate)],
    ),
  )
}
