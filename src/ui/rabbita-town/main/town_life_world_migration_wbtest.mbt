///|
fn world_migration_test_install_storage(mode : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_mode : @bridge.V) => {
        let v_names : @bridge.V = @bridge.list([
          @bridge.value("localStorage"),
          @bridge.value("__wenyuReferenceLabels"),
          @bridge.value("__wenyuReferenceRoadGraph"),
          @bridge.value("__wenyuReferenceBuildings"),
          @bridge.value("__wenyuReferenceBuildingComponentRows"),
          @bridge.value("__moontownEnergyValleyTransport"),
          @bridge.value("__moontownTownLifeV3Observed"),
        ])
        let v_descriptors : @bridge.V = @bridge.construct(
          @bridge.global("Map"),
          [
            @bridge.call(v_names, "map", [
              @bridge.value((v_name : @bridge.V) => {
                @bridge.list([
                  v_name,
                  @bridge.call(
                    @bridge.global("Object"),
                    "getOwnPropertyDescriptor",
                    [@bridge.global("globalThis"), v_name],
                  ),
                ])
              }),
            ]),
          ],
        )
        let v_rows : @bridge.V = @bridge.construct(@bridge.global("Map"), [])
        let v_checkpoint_prefix : @bridge.V = @bridge.value(
          "moontown-town-life-v3-checkpoint:world:",
        )
        let v_harness : @bridge.V = @bridge.object([
          ("descriptors", v_descriptors),
          ("rows", v_rows),
          ("mode", v_mode),
          ("checkpointReplacement", @bridge.value("")),
        ])
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownWorldMigrationDurabilityTest",
          v_harness,
        )
        |> ignore
        let v_visible_keys : @bridge.V = @bridge.value(() => {
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_rows, "keys", []),
              ]),
            ]),
          )
        })
        @bridge.call(@bridge.global("Object"), "defineProperty", [
          @bridge.global("globalThis"),
          @bridge.value("localStorage"),
          @bridge.object([
            ("configurable", @bridge.value(true)),
            ("writable", @bridge.value(true)),
            (
              "value",
              {
                let object_794 = @bridge.object([])
                @bridge.call(@bridge.global("Object"), "defineProperty", [
                  object_794,
                  @bridge.value("length"),
                  @bridge.object([
                    (
                      "get",
                      @bridge.value(() => {
                        return @bridge.get(
                          @bridge.invoke(v_visible_keys, []),
                          "length",
                        )
                      }),
                    ),
                    ("configurable", @bridge.value(true)),
                    ("enumerable", @bridge.value(true)),
                  ]),
                ])
                |> ignore
                @bridge.put(
                  object_794,
                  "key",
                  @bridge.value((v_index : @bridge.V) => {
                    return @bridge.or_else(
                      @bridge.get(
                        @bridge.invoke(v_visible_keys, []),
                        @bridge.text(v_index),
                      ),
                      () => @bridge.null_value,
                    )
                  }),
                )
                |> ignore
                @bridge.put(
                  object_794,
                  "getItem",
                  @bridge.value((v_key : @bridge.V) => {
                    return @bridge.or_else(
                      @bridge.call(v_rows, "get", [
                        @bridge.invoke(@bridge.global("String"), [v_key]),
                      ]),
                      () => @bridge.null_value,
                    )
                  }),
                )
                |> ignore
                @bridge.put(
                  object_794,
                  "setItem",
                  @bridge.value((v_key : @bridge.V, v_value : @bridge.V) => {
                    let mut v_key = v_key
                    let mut v_value = v_value
                    ({
                      v_key = @bridge.invoke(@bridge.global("String"), [v_key])
                      v_key
                    })
                    |> ignore
                    ({
                      v_value = @bridge.invoke(@bridge.global("String"), [
                        v_value,
                      ])
                      v_value
                    })
                    |> ignore
                    if @bridge.truth(
                        @bridge.call(v_key, "startsWith", [v_checkpoint_prefix]),
                      ) {
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_harness, "mode"),
                              @bridge.value("quota"),
                            ),
                          ),
                        ) {
                        return @bridge.throw_error(
                          @bridge.construct(@bridge.global("DOMException"), [
                            @bridge.value("quota"),
                            @bridge.value("QuotaExceededError"),
                          ]),
                        )
                      }
                      if @bridge.truth(
                          @bridge.value(
                            @bridge.equal(
                              @bridge.get(v_harness, "mode"),
                              @bridge.value("mismatch"),
                            ),
                          ),
                        ) {
                        @bridge.call(v_rows, "set", [
                          v_key,
                          @bridge.get(v_harness, "checkpointReplacement"),
                        ])
                        |> ignore
                        return @bridge.missing
                      }
                    }
                    @bridge.call(v_rows, "set", [v_key, v_value]) |> ignore
                    @bridge.missing
                  }),
                )
                |> ignore
                @bridge.put(
                  object_794,
                  "removeItem",
                  @bridge.value((v_key : @bridge.V) => {
                    @bridge.call(v_rows, "delete", [
                      @bridge.invoke(@bridge.global("String"), [v_key]),
                    ])
                    |> ignore
                    @bridge.missing
                  }),
                )
                |> ignore
                object_794
              },
            ),
          ]),
        ])
        |> ignore
        @bridge.missing
      }),
      [@bridge.value(mode)],
    ),
  )
}

///|
fn world_migration_test_set_legacy(text : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_text : @bridge.V) => {
        @bridge.method_if(
          @bridge.get(
            @bridge.get(
              @bridge.global("globalThis"),
              "__moontownWorldMigrationDurabilityTest",
            ),
            "rows",
          ),
          "set",
          [@bridge.value("moontown-energy-valley-world-delta-v3"), v_text],
        )
      }),
      [@bridge.value(text)],
    ),
  )
}

///|
fn world_migration_test_set_checkpoint_replacement(text : String) -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value((v_text : @bridge.V) => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownWorldMigrationDurabilityTest",
        )
        if @bridge.truth(v_harness) {
          @bridge.put(v_harness, "checkpointReplacement", v_text) |> ignore
        }
        @bridge.missing
      }),
      [@bridge.value(text)],
    ),
  )
}

///|
fn world_migration_test_checkpoint_count() -> Int32 {
  @bridge.invoke(
    @bridge.value(() => {
      let v_rows : Ref[@bridge.V] = Ref(@bridge.missing)
      v_rows.val = @bridge.get(
        @bridge.get(
          @bridge.global("globalThis"),
          "__moontownWorldMigrationDurabilityTest",
        ),
        "rows",
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_rows.val))) {
        return @bridge.value(0)
      }
      return @bridge.get(
        @bridge.call(
          @bridge.list(
            @bridge.spread([
              @bridge.call(@bridge.global("Array"), "from", [
                @bridge.call(v_rows.val, "keys", []),
              ]),
            ]),
          ),
          "filter",
          [
            @bridge.value((v_key : @bridge.V) => {
              @bridge.call(v_key, "startsWith", [
                @bridge.value("moontown-town-life-v3-checkpoint:world:"),
              ])
            }),
          ],
        ),
        "length",
      )
    }),
    [],
  ).cast()
}

///|
fn world_migration_test_install_reference_assets() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_fs : @bridge.V = @bridge.invoke(
          @bridge.loader(
            @bridge.text(@bridge.call(@bridge.global("process"), "cwd", [])) +
            "/package.json",
          ),
          [@bridge.value("node:fs")],
        )
        let v_path : @bridge.V = @bridge.invoke(
          @bridge.loader(
            @bridge.text(@bridge.call(@bridge.global("process"), "cwd", [])) +
            "/package.json",
          ),
          [@bridge.value("node:path")],
        )
        let v_roots : @bridge.V = @bridge.list([
          @bridge.call(v_path, "resolve", [
            @bridge.call(@bridge.global("process"), "cwd", []),
            @bridge.value("../assets/tilemap"),
          ]),
          @bridge.call(v_path, "resolve", [
            @bridge.call(@bridge.global("process"), "cwd", []),
            @bridge.value("src/ui/assets/tilemap"),
          ]),
        ])
        let v_read : @bridge.V = @bridge.value((v_name : @bridge.V) => {
          for item_242 in @bridge.entries(v_roots) {
            let v_root : @bridge.V = item_242
            let v_candidate : @bridge.V = @bridge.call(v_path, "join", [
              v_root, v_name,
            ])
            if @bridge.truth(@bridge.call(v_fs, "existsSync", [v_candidate])) {
              return @bridge.call(@bridge.global("JSON"), "parse", [
                @bridge.call(v_fs, "readFileSync", [
                  v_candidate,
                  @bridge.value("utf8"),
                ]),
              ])
            }
          }
          return @bridge.throw_error(
            @bridge.construct(@bridge.global("Error"), [
              @bridge.add(
                @bridge.value("Wenyu migration test asset not found: "),
                v_name,
              ),
            ]),
          )
        })
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceLabels",
          @bridge.invoke(v_read, [@bridge.value("wenyu_reference_labels.json")]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceRoadGraph",
          @bridge.invoke(v_read, [@bridge.value("wenyu_reference_roads.json")]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__wenyuReferenceBuildings",
          @bridge.invoke(v_read, [
            @bridge.value("wenyu_reference_buildings.json"),
          ]),
        )
        |> ignore
        @bridge.put(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyTransport",
          @bridge.invoke(v_read, [
            @bridge.value("energy-valley-transport-v1.json"),
          ]),
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn world_migration_test_clear_reference_assets() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        @bridge.remove(@bridge.global("globalThis"), "__wenyuReferenceLabels")
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceRoadGraph",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceBuildings",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__wenyuReferenceBuildingComponentRows",
        )
        |> ignore
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownEnergyValleyTransport",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn world_migration_test_remove_harness() -> Unit {
  ignore(
    @bridge.invoke(
      @bridge.value(() => {
        let v_harness : @bridge.V = @bridge.get(
          @bridge.global("globalThis"),
          "__moontownWorldMigrationDurabilityTest",
        )
        if @bridge.truth(@bridge.value(!@bridge.truth(v_harness))) {
          return @bridge.missing
        }
        for item_103 in @bridge.entries(@bridge.get(v_harness, "descriptors")) {
          let group_114 : @bridge.V = item_103
          let v_name : @bridge.V = @bridge.get(group_114, "0")
          let v_descriptor : @bridge.V = @bridge.get(group_114, "1")
          if @bridge.truth(v_descriptor) {
            @bridge.call(@bridge.global("Object"), "defineProperty", [
              @bridge.global("globalThis"),
              v_name,
              v_descriptor,
            ])
            |> ignore
          } else {
            @bridge.remove(@bridge.global("globalThis"), @bridge.text(v_name))
            |> ignore
          }
        }
        @bridge.remove(
          @bridge.global("globalThis"),
          "__moontownWorldMigrationDurabilityTest",
        )
        |> ignore
        @bridge.missing
      }),
      [],
    ),
  )
}

///|
fn world_migration_test_clear_caches() -> Unit {
  golden_valley_world_cache.clear()
  energy_valley_base_contract_world_cache.clear()
  town_life_world_base_road_cells_cache.clear()
  ecosystem_world_snapshot_cache.clear()
  ecosystem_contract_world_cache.clear()
  ecosystem_contract_world_validation_failed_cache.clear()
  ecosystem_contract_world_validation_summary_cache.clear()
  ecosystem_contract_world_validation_issues_cache.clear()
  ecosystem_contract_snapshot_validation_failed_cache.clear()
  ecosystem_contract_snapshot_validation_summary_cache.clear()
  ecosystem_contract_terrain_kind_lookup_cache.clear()
  ecosystem_contract_terrain_walkable_lookup_cache.clear()
}

///|
fn world_migration_test_install_ready_world() -> Int32 {
  world_migration_test_install_reference_assets()
  world_migration_test_clear_caches()
  active_energy_valley_seed()
}

///|
fn world_migration_test_cleanup() -> Unit {
  world_migration_test_remove_harness()
  world_migration_test_clear_caches()
}

///|
test "legacy world source stays unfenced when checkpoint quota fails" {
  world_migration_test_install_storage("quota")
  let seed = world_migration_test_install_ready_world()
  let ledger = energy_valley_empty_world_delta_for_seed(seed)
  world_migration_test_set_legacy(ToJson::to_json(ledger).stringify())
  let migrated = town_life_world_migrate_initial_save(
    town_life_default_save(),
    seed,
  )
  let has_world = town_life_world_has_state_for_seed(
    migrated.world_states.unwrap_or([]),
    seed,
  )
  let fenced = browser_energy_world_town_life_migration_fenced(
    ledger.base_blueprint_digest,
  )
  let checkpoint_count = world_migration_test_checkpoint_count()
  world_migration_test_cleanup()
  assert_false(has_world)
  assert_false(fenced)
  assert_eq(checkpoint_count, 0)
}

///|
test "legacy world source stays unfenced when checkpoint readback mismatches" {
  world_migration_test_install_storage("mismatch")
  let seed = world_migration_test_install_ready_world()
  let ledger = energy_valley_empty_world_delta_for_seed(seed)
  world_migration_test_set_legacy(ToJson::to_json(ledger).stringify())
  world_migration_test_set_checkpoint_replacement(
    ToJson::to_json(town_life_default_save()).stringify(),
  )
  let migrated = town_life_world_migrate_initial_save(
    town_life_default_save(),
    seed,
  )
  let has_world = town_life_world_has_state_for_seed(
    migrated.world_states.unwrap_or([]),
    seed,
  )
  let fenced = browser_energy_world_town_life_migration_fenced(
    ledger.base_blueprint_digest,
  )
  let checkpoint_count = world_migration_test_checkpoint_count()
  world_migration_test_cleanup()
  assert_false(has_world)
  assert_false(fenced)
  assert_eq(checkpoint_count, 1)
}

///|
test "migration loser adopts and fences an observed V3 winner" {
  world_migration_test_install_storage("mismatch")
  let seed = world_migration_test_install_ready_world()
  let ledger = energy_valley_empty_world_delta_for_seed(seed)
  world_migration_test_set_legacy(ToJson::to_json(ledger).stringify())
  let winner : TownLifeSave = {
    ..town_life_default_save(),
    spark: 77,
    spark_floor: Some(77),
    world_states: Some([town_life_world_empty_state_for_seed(seed)]),
  }
  world_migration_test_set_checkpoint_replacement(
    ToJson::to_json(winner).stringify(),
  )
  let migrated = town_life_world_migrate_initial_save(
    town_life_default_save(),
    seed,
  )
  let has_world = town_life_world_has_state_for_seed(
    migrated.world_states.unwrap_or([]),
    seed,
  )
  let fenced = browser_energy_world_town_life_migration_fenced(
    ledger.base_blueprint_digest,
  )
  let spark = migrated.spark
  world_migration_test_cleanup()
  assert_true(has_world)
  assert_true(fenced)
  assert_eq(spark, 77)
}

///|
test "fallback geography defers migration until reference and transport inputs are ready" {
  world_migration_test_install_storage("normal")
  let seed = world_migration_test_install_ready_world()
  let ledger = energy_valley_empty_world_delta_for_seed(seed)
  world_migration_test_set_legacy(ToJson::to_json(ledger).stringify())

  world_migration_test_clear_reference_assets()
  world_migration_test_clear_caches()
  let deferred = town_life_world_migrate_initial_save(
    town_life_default_save(),
    seed,
  )
  let deferred_world = deferred.world_states.unwrap_or([]).is_empty()
  let deferred_fence = browser_energy_world_town_life_migration_fenced(
    ledger.base_blueprint_digest,
  )
  let deferred_checkpoints = world_migration_test_checkpoint_count()

  world_migration_test_install_reference_assets()
  world_migration_test_clear_caches()
  let committed = town_life_world_migrate_initial_save(
    town_life_default_save(),
    seed,
  )
  let committed_world = town_life_world_has_state_for_seed(
    committed.world_states.unwrap_or([]),
    seed,
  )
  let committed_fence = browser_energy_world_town_life_migration_fenced(
    ledger.base_blueprint_digest,
  )
  let committed_checkpoints = world_migration_test_checkpoint_count()
  world_migration_test_cleanup()

  assert_true(deferred_world)
  assert_false(deferred_fence)
  assert_eq(deferred_checkpoints, 0)
  assert_true(committed_world)
  assert_true(committed_fence)
  assert_eq(committed_checkpoints, 1)
}
