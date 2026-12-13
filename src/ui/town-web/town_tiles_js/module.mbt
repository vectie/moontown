///|
/// src/ui/landmark-studio/web/town-tiles.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  let v_url : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_fetch_json : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_signature : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_load_town_tiles : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_decoded : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_decode_tile : Ref[@bridge.V] = Ref(@bridge.missing)
  v_load_town_tiles.val = @bridge.value((v_places : @bridge.V) => {
    @bridge.promise(() => {
      let v_records : Ref[@bridge.V] = Ref(@bridge.missing)
      let v_version : @bridge.V = @bridge.resolve(
        @bridge.checked_call(
          @bridge.checked_invoke(v_fetch_json.val, [
            @bridge.value("town-projection-version.json"),
          ]),
          "catch",
          [
            @bridge.value(() => {
              @bridge.object([("sha256", @bridge.value("unversioned"))])
            }),
          ],
        ),
      )
      let v_registration : @bridge.V = @bridge.checked_invoke(v_signature.val, [
        v_places,
      ])
      let v_key : @bridge.V = @bridge.value(
        "" +
        @bridge.text(@bridge.get(v_version, "sha256")) +
        ":" +
        @bridge.text(v_registration) +
        "",
      )
      let v_export_mode : @bridge.V = @bridge.value(
        @bridge.equal(
          @bridge.checked_call(
            @bridge.checked_construct(@bridge.global("URLSearchParams"), [
              @bridge.get(@bridge.global("location"), "search"),
            ]),
            "get",
            [@bridge.value("bake-tiles")],
          ),
          @bridge.value("1"),
        ),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(v_export_mode))) {
        match
          @bridge.attempt_async(() => {
            let v_pack : @bridge.V = @bridge.resolve(
              @bridge.checked_invoke(v_fetch_json.val, [
                @bridge.value("town-projections/manifest.json"),
              ]),
            )
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(v_pack, "version"),
                      @bridge.get(v_version, "sha256"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.equal(
                        @bridge.checked_invoke(v_signature.val, [
                          @bridge.checked_call(
                            @bridge.global("JSON"),
                            "parse",
                            [@bridge.get(v_pack, "registration")],
                          ),
                        ]),
                        v_registration,
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("Projection inputs changed"),
                  ]),
                ),
              )
            }
            if @bridge.truth(
                @bridge.alternative(
                  @bridge.value(
                    !@bridge.equal(
                      @bridge.get(@bridge.get(v_pack, "tiles"), "length"),
                      @bridge.get(v_places, "length"),
                    ),
                  ),
                  () => {
                    @bridge.value(
                      !@bridge.truth(
                        @bridge.checked_call(v_places, "every", [
                          @bridge.value((v_p : @bridge.V) => {
                            @bridge.call(@bridge.get(v_pack, "tiles"), "some", [
                              @bridge.value((v_r : @bridge.V) => {
                                @bridge.and_then(
                                  @bridge.value(
                                    @bridge.equal(
                                      @bridge.get(v_r, "id"),
                                      @bridge.get(v_p, "id"),
                                    ),
                                  ),
                                  () => {
                                    @bridge.alternative(
                                      @bridge.value(
                                        !@bridge.truth(
                                          @bridge.call(
                                            @bridge.get(v_p, "id"),
                                            "endsWith",
                                            [@bridge.value("bridge")],
                                          ),
                                        ),
                                      ),
                                      () => @bridge.get(v_r, "front"),
                                    )
                                  },
                                )
                              }),
                            ])
                          }),
                        ]),
                      ),
                    )
                  },
                ),
              ) {
              return Some(
                @bridge.invalid(
                  @bridge.checked_construct(@bridge.global("Error"), [
                    @bridge.value("Incomplete projection pack"),
                  ]),
                ),
              )
            }
            for item_1479 in @bridge.entries(@bridge.get(v_pack, "tiles")) {
              let v_r : @bridge.V = item_1479
              @bridge.resolve(@bridge.checked_invoke(v_decode_tile.val, [v_r]))
              |> ignore
              if @bridge.truth(@bridge.get(v_r, "front")) {
                @bridge.resolve(
                  @bridge.checked_invoke(v_decode_tile.val, [
                    @bridge.get(v_r, "front"),
                  ]),
                )
                |> ignore
              }
            }
            @bridge.put(
              @bridge.get(
                @bridge.get(@bridge.global("document"), "documentElement"),
                "dataset",
              ),
              "landmarkTileSource",
              @bridge.value("packaged"),
            )
            |> ignore
            return Some(@bridge.get(v_pack, "tiles"))
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      let mut v_cache : @bridge.V = @bridge.null_value
      match
        @bridge.attempt_async(() => {
          ({
            v_cache = @bridge.resolve(
              @bridge.checked_method_if(
                @bridge.get(@bridge.global("globalThis"), "caches"),
                "open",
                [@bridge.value("moontown-landmark-projection-v1")],
              ),
            )
            v_cache
          })
          |> ignore
          None
        }) {
        Ok(Some(result)) => return result
        Ok(None) => ()
        Err(_) => ()
      }
      let v_cache_key : @bridge.V = @bridge.checked_invoke(v_url.val, [
        @bridge.value(
          "town-projection-cache?key=" +
          @bridge.text(
            @bridge.checked_invoke(@bridge.global("encodeURIComponent"), [v_key]),
          ) +
          "",
        ),
      ])
      if @bridge.truth(
          @bridge.and_then(@bridge.value(!@bridge.truth(v_export_mode)), () =>
            v_cache),
        ) {
        match
          @bridge.attempt_async(() => {
            let v_hit : @bridge.V = @bridge.resolve(
              @bridge.checked_call(v_cache, "match", [v_cache_key]),
            )
            if @bridge.truth(v_hit) {
              let v_records : @bridge.V = @bridge.resolve(
                @bridge.checked_call(v_hit, "json", []),
              )
              for item_2067 in @bridge.entries(v_records) {
                let v_r : @bridge.V = item_2067
                @bridge.resolve(
                  @bridge.checked_invoke(v_decode_tile.val, [v_r]),
                )
                |> ignore
                if @bridge.truth(@bridge.get(v_r, "front")) {
                  @bridge.resolve(
                    @bridge.checked_invoke(v_decode_tile.val, [
                      @bridge.get(v_r, "front"),
                    ]),
                  )
                  |> ignore
                }
              }
              @bridge.put(
                @bridge.get(
                  @bridge.get(@bridge.global("document"), "documentElement"),
                  "dataset",
                ),
                "landmarkTileSource",
                @bridge.value("browser-cache"),
              )
              |> ignore
              return Some(v_records)
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      @bridge.put(
        @bridge.get(
          @bridge.get(@bridge.global("document"), "documentElement"),
          "dataset",
        ),
        "landmarkTileSource",
        @bridge.value("baking"),
      )
      |> ignore
      let group_2355 : @bridge.V = @bridge.resolve(
        @bridge.invoke(@bridge.get(bindings, "load:./town-bake.js"), []),
      )
      let v_bake_tiles : @bridge.V = @bridge.get(group_2355, "bakeTiles")
      v_records.val = @bridge.resolve(
        @bridge.checked_invoke(v_bake_tiles, [v_places]),
      )
      if @bridge.truth(
          @bridge.and_then(v_cache, () => {
            @bridge.value(
              !@bridge.equal(
                @bridge.get(v_version, "sha256"),
                @bridge.value("unversioned"),
              ),
            )
          }),
        ) {
        match
          @bridge.attempt_async(() => {
            for
              item_2493 in @bridge.entries(
                @bridge.resolve(@bridge.checked_call(v_cache, "keys", [])),
              ) {
              let v_old : @bridge.V = item_2493
              @bridge.resolve(@bridge.checked_call(v_cache, "delete", [v_old]))
              |> ignore
            }
            @bridge.resolve(
              @bridge.checked_call(v_cache, "put", [
                v_cache_key,
                @bridge.checked_construct(@bridge.global("Response"), [
                  @bridge.checked_call(@bridge.global("JSON"), "stringify", [
                    v_records.val,
                  ]),
                  @bridge.object([
                    (
                      "headers",
                      @bridge.object([
                        ("Content-Type", @bridge.value("application/json")),
                      ]),
                    ),
                  ]),
                ]),
              ]),
            )
            |> ignore
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      if @bridge.truth(
          @bridge.and_then(v_export_mode, () => {
            @bridge.checked_call(
              @bridge.list([
                @bridge.value("localhost"),
                @bridge.value("127.0.0.1"),
                @bridge.value("::1"),
              ]),
              "includes",
              [@bridge.get(@bridge.global("location"), "hostname")],
            )
          }),
        ) {
        let v_output : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("script")],
        )
        @bridge.put(v_output, "type", @bridge.value("application/json"))
        |> ignore
        @bridge.put(v_output, "id", @bridge.value("town-projection-export"))
        |> ignore
        @bridge.put(
          v_output,
          "textContent",
          @bridge.checked_call(@bridge.global("JSON"), "stringify", [
            @bridge.object([
              ("schema", @bridge.value("moontown.town-projections.v1")),
              ("version", @bridge.get(v_version, "sha256")),
              ("registration", v_registration),
              ("tiles", v_records.val),
            ]),
          ]),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.global("document"), "body"),
          "append",
          [v_output],
        )
        |> ignore
        let v_link : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("a")],
        )
        @bridge.put(v_link, "textContent", @bridge.value("下载地图投影"))
        |> ignore
        @bridge.put(v_link, "download", @bridge.value("town-projections.json"))
        |> ignore
        let v_blob : @bridge.V = @bridge.checked_call(
          @bridge.global("URL"),
          "createObjectURL",
          [
            @bridge.checked_construct(@bridge.global("Blob"), [
              @bridge.list([@bridge.get(v_output, "textContent")]),
              @bridge.object([("type", @bridge.value("application/json"))]),
            ]),
          ],
        )
        @bridge.put(v_link, "href", v_blob) |> ignore
        @bridge.put(
          @bridge.get(v_link, "style"),
          "cssText",
          @bridge.value(
            "position:fixed;right:20px;bottom:100px;z-index:10000;padding:14px 20px;background:#fff3d9;color:#304c3f;border-radius:12px",
          ),
        )
        |> ignore
        @bridge.checked_call(
          @bridge.get(@bridge.global("document"), "body"),
          "append",
          [v_link],
        )
        |> ignore
        @bridge.checked_invoke(@bridge.global("addEventListener"), [
          @bridge.value("pagehide"),
          @bridge.value(() => {
            @bridge.call(@bridge.global("URL"), "revokeObjectURL", [v_blob])
          }),
          @bridge.object([("once", @bridge.value(true))]),
        ])
        |> ignore
      }
      return v_records.val
    })
  })
  v_decode_tile.val = @bridge.value((v_record : @bridge.V) => {
    @bridge.promise(() => {
      if @bridge.truth(@bridge.checked_call(v_decoded.val, "has", [v_record])) {
        return @bridge.checked_call(v_decoded.val, "get", [v_record])
      }
      let v_image : @bridge.V = @bridge.checked_construct(
        @bridge.global("Image"),
        [],
      )
      @bridge.put(
        v_image,
        "src",
        if @bridge.truth(
            @bridge.checked_call(
              @bridge.get(v_record, "source"),
              "startsWith",
              [@bridge.value("data:")],
            ),
          ) {
          @bridge.get(v_record, "source")
        } else {
          @bridge.get(
            @bridge.checked_invoke(v_url.val, [@bridge.get(v_record, "source")]),
            "href",
          )
        },
      )
      |> ignore
      @bridge.resolve(@bridge.checked_call(v_image, "decode", [])) |> ignore
      let v_levels : @bridge.V = @bridge.list([v_image])
      while @bridge.truth(
              @bridge.value(
                @bridge.compare(
                  @bridge.checked_call(@bridge.global("Math"), "max", [
                    @bridge.get(
                      @bridge.checked_call(v_levels, "at", [
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                      ]),
                      "width",
                    ),
                    @bridge.get(
                      @bridge.checked_call(v_levels, "at", [
                        @bridge.value(-@bridge.number(@bridge.value(1))),
                      ]),
                      "height",
                    ),
                  ]),
                  @bridge.value(96),
                  ">",
                ),
              ),
            ) {
        let v_previous : @bridge.V = @bridge.checked_call(v_levels, "at", [
          @bridge.value(-@bridge.number(@bridge.value(1))),
        ])
        let v_next : @bridge.V = @bridge.checked_call(
          @bridge.global("document"),
          "createElement",
          [@bridge.value("canvas")],
        )
        @bridge.put(
          v_next,
          "width",
          @bridge.checked_call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.checked_call(@bridge.global("Math"), "ceil", [
              @bridge.value(
                @bridge.number(@bridge.get(v_previous, "width")) /
                @bridge.number(@bridge.value(2)),
              ),
            ]),
          ]),
        )
        |> ignore
        @bridge.put(
          v_next,
          "height",
          @bridge.checked_call(@bridge.global("Math"), "max", [
            @bridge.value(1),
            @bridge.checked_call(@bridge.global("Math"), "ceil", [
              @bridge.value(
                @bridge.number(@bridge.get(v_previous, "height")) /
                @bridge.number(@bridge.value(2)),
              ),
            ]),
          ]),
        )
        |> ignore
        let v_c : @bridge.V = @bridge.checked_call(v_next, "getContext", [
          @bridge.value("2d"),
        ])
        @bridge.put(v_c, "imageSmoothingEnabled", @bridge.value(true)) |> ignore
        @bridge.put(v_c, "imageSmoothingQuality", @bridge.value("high"))
        |> ignore
        @bridge.checked_call(v_c, "drawImage", [
          v_previous,
          @bridge.value(0),
          @bridge.value(0),
          @bridge.get(v_next, "width"),
          @bridge.get(v_next, "height"),
        ])
        |> ignore
        @bridge.checked_call(v_levels, "push", [v_next]) |> ignore
      }
      let v_value : @bridge.V = {
        let object_4524 = @bridge.object([])
        @bridge.call(@bridge.global("Object"), "assign", [object_4524, v_record])
        |> ignore
        @bridge.put(object_4524, "image", v_image) |> ignore
        @bridge.put(object_4524, "levels", v_levels) |> ignore
        object_4524
      }
      @bridge.checked_call(v_decoded.val, "set", [v_record, v_value]) |> ignore
      return v_value
    })
  })
  v_url.val = @bridge.value((v_path : @bridge.V) => {
    @bridge.construct(@bridge.global("URL"), [
      v_path,
      @bridge.get(@bridge.get(bindings, "meta"), "url"),
    ])
  })
  v_fetch_json.val = @bridge.value((v_path : @bridge.V) => {
    @bridge.promise(() => {
      let v_r : @bridge.V = @bridge.resolve(
        @bridge.checked_invoke(@bridge.global("fetch"), [
          @bridge.checked_invoke(v_url.val, [v_path]),
          @bridge.object([
            (
              "signal",
              @bridge.checked_call(@bridge.global("AbortSignal"), "timeout", [
                @bridge.value(5000),
              ]),
            ),
          ]),
        ]),
      )
      if @bridge.truth(@bridge.value(!@bridge.truth(@bridge.get(v_r, "ok")))) {
        return @bridge.invalid(
          @bridge.checked_construct(@bridge.global("Error"), [
            @bridge.value(
              "Tile asset " + @bridge.text(@bridge.get(v_r, "status")) + "",
            ),
          ]),
        )
      }
      return @bridge.checked_call(v_r, "json", [])
    })
  })
  v_signature.val = @bridge.value((v_places : @bridge.V) => {
    @bridge.call(@bridge.global("JSON"), "stringify", [
      @bridge.call(
        @bridge.call(v_places, "map", [
          @bridge.value((v_p : @bridge.V) => {
            @bridge.object([
              ("id", @bridge.get(v_p, "id")),
              ("east", @bridge.get(v_p, "east")),
              ("south", @bridge.get(v_p, "south")),
              ("elevation", @bridge.get(v_p, "elevation")),
            ])
          }),
        ]),
        "sort",
        [
          @bridge.value((v_a : @bridge.V, v_b : @bridge.V) => {
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_a, "id"),
                    @bridge.get(v_b, "id"),
                    "<",
                  ),
                ),
              ) {
              @bridge.value(-@bridge.number(@bridge.value(1)))
            } else if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_a, "id"),
                    @bridge.get(v_b, "id"),
                    ">",
                  ),
                ),
              ) {
              @bridge.value(1)
            } else {
              @bridge.value(0)
            }
          }),
        ],
      ),
    ])
  })
  v_decoded.val = @bridge.construct(@bridge.global("WeakMap"), [])
  @bridge.object([
    ("loadTownTiles", v_load_town_tiles.val),
    ("decodeTile", v_decode_tile.val),
  ])
}
