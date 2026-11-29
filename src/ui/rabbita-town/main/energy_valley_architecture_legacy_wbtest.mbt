// Legacy/test-only helpers remain regression-covered without entering the production bundle.

///|
fn golden_architecture_plan(
  structure : String,
  grid_x : Int32,
  grid_y : Int32,
  footprint_width : Int32,
  footprint_depth : Int32,
  floors : Int32,
) -> GoldenArchitecturePlan {
  let width = footprint_width.to_double()
  let depth = footprint_depth.to_double()
  let height = 10.0 + floors.to_double() * 18.0
  let variant = golden_architecture_variant(
    grid_x, grid_y, footprint_width, footprint_depth, floors,
  )
  let (roof, left, right, accent) = golden_architecture_palette(
    structure, variant,
  )
  let masses : Array[GoldenArchitectureMass] = []
  let mut feature_index = 0
  let mut roof_feature = "terrace"
  match structure {
    "tower" => {
      masses.push(
        golden_architecture_mass(
          width * 0.05,
          depth * 0.05,
          width * 0.90,
          depth * 0.90,
          12.0 + floors.to_double() * 3.0,
          roof,
          left,
          right,
          footprint_width,
          1,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.24,
          depth * 0.20,
          width * 0.52,
          depth * 0.56,
          height + 8.0,
          roof,
          left,
          right,
          footprint_width,
          floors,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.36,
          depth * 0.32,
          width * 0.28,
          depth * 0.30,
          height + 17.0,
          accent,
          left,
          right,
          2,
          1,
        ),
      )
      feature_index = 2
      roof_feature = "crown"
    }
    "block" => {
      masses.push(
        golden_architecture_mass(
          width * 0.05,
          depth * 0.05,
          width * 0.90,
          depth * 0.90,
          height * 0.38,
          roof,
          left,
          right,
          footprint_width,
          1,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.16,
          depth * 0.14,
          width * 0.68,
          depth * 0.70,
          height,
          roof,
          left,
          right,
          footprint_width,
          floors,
        ),
      )
      feature_index = 1
      roof_feature = if variant == 1 { "garden" } else { "terrace" }
    }
    "courtyard" => {
      masses.push(
        golden_architecture_mass(
          width * 0.06,
          depth * 0.06,
          width * 0.88,
          depth * 0.28,
          height * 0.92,
          roof,
          left,
          right,
          footprint_width,
          floors,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.06,
          depth * 0.25,
          width * 0.27,
          depth * 0.68,
          height,
          roof,
          left,
          right,
          2,
          floors,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.67,
          depth * 0.25,
          width * 0.27,
          depth * 0.68,
          height * 0.88,
          roof,
          left,
          right,
          2,
          floors,
        ),
      )
      feature_index = 0
      roof_feature = "garden"
    }
    "campus" => {
      masses.push(
        golden_architecture_mass(
          width * 0.05,
          depth * 0.08,
          width * 0.42,
          depth * 0.70,
          height * 0.86,
          roof,
          left,
          right,
          2,
          floors,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.53,
          depth * 0.20,
          width * 0.42,
          depth * 0.70,
          height,
          roof,
          left,
          right,
          2,
          floors,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.41,
          depth * 0.40,
          width * 0.18,
          depth * 0.24,
          height * 0.48,
          accent,
          left,
          right,
          1,
          1,
        ),
      )
      feature_index = 1
      roof_feature = if variant == 2 { "garden" } else { "solar" }
    }
    "civic" => {
      masses.push(
        golden_architecture_mass(
          width * 0.04,
          depth * 0.08,
          width * 0.92,
          depth * 0.82,
          height * 0.34,
          roof,
          left,
          right,
          footprint_width,
          1,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.20,
          depth * 0.12,
          width * 0.60,
          depth * 0.62,
          height + 6.0,
          roof,
          left,
          right,
          footprint_width,
          floors,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.28,
          depth * 0.72,
          width * 0.44,
          depth * 0.20,
          height * 0.46,
          accent,
          left,
          right,
          3,
          1,
        ),
      )
      feature_index = 1
      roof_feature = "ridge"
    }
    "industrial" => {
      let bay_width = width * 0.29
      for index in 0..<3 {
        masses.push(
          golden_architecture_mass(
            width * (0.04 + index.to_double() * 0.31),
            depth * 0.08,
            bay_width,
            depth * 0.84,
            height * (0.72 + index.to_double() * 0.05),
            roof,
            left,
            right,
            2,
            if floors < 2 {
              1
            } else {
              floors - 1
            },
          ),
        )
      }
      feature_index = 1
      roof_feature = "sawtooth"
    }
    "row" => {
      if footprint_width >= footprint_depth {
        let segment_width = width * 0.30
        for index in 0..<3 {
          masses.push(
            golden_architecture_mass(
              width * (0.04 + index.to_double() * 0.31),
              depth * 0.08,
              segment_width,
              depth * 0.84,
              height * (0.86 + ((index + variant) % 3).to_double() * 0.07),
              roof,
              left,
              right,
              2,
              floors,
            ),
          )
        }
      } else {
        let segment_depth = depth * 0.30
        for index in 0..<3 {
          masses.push(
            golden_architecture_mass(
              width * 0.08,
              depth * (0.04 + index.to_double() * 0.31),
              width * 0.84,
              segment_depth,
              height * (0.86 + ((index + variant) % 3).to_double() * 0.07),
              roof,
              left,
              right,
              2,
              floors,
            ),
          )
        }
      }
      feature_index = 1
      roof_feature = "ridge"
    }
    _ => {
      masses.push(
        golden_architecture_mass(
          width * 0.06,
          depth * 0.08,
          width * 0.88,
          depth * 0.42,
          height * 0.84,
          roof,
          left,
          right,
          footprint_width,
          floors,
        ),
      )
      masses.push(
        golden_architecture_mass(
          width * 0.06,
          depth * 0.42,
          width * 0.42,
          depth * 0.50,
          height,
          roof,
          left,
          right,
          2,
          floors,
        ),
      )
      feature_index = 1
      roof_feature = if variant == 2 { "solar" } else { "ridge" }
    }
  }
  { masses, feature_index, roof_feature, accent, variant, }
}

///|
fn golden_architecture_variant(
  grid_x : Int32,
  grid_y : Int32,
  width : Int32,
  depth : Int32,
  floors : Int32,
) -> Int32 {
  (grid_x * 17 + grid_y * 31 + width * 7 + depth * 11 + floors * 13) % 3
}

///|
fn golden_architecture_palette(
  structure : String,
  variant : Int32,
) -> (String, String, String, String) {
  match structure {
    "tower" =>
      if variant == 0 {
        ("#d8e5e8", "#78939b", "#9eb2b7", "#3f7d88")
      } else if variant == 1 {
        ("#d5e0e8", "#71899c", "#96aabd", "#4d7290")
      } else {
        ("#dfe7e2", "#7f968c", "#a1b4aa", "#4f7f6d")
      }
    "block" =>
      if variant == 0 {
        ("#dde1dc", "#909c97", "#adb7b2", "#52766b")
      } else if variant == 1 {
        ("#e1ded8", "#9d958b", "#bbb2a8", "#6f7164")
      } else {
        ("#d9e2df", "#879b96", "#a7b8b3", "#47796e")
      }
    "courtyard" =>
      if variant == 0 {
        ("#e5e1d4", "#a79c88", "#c1b6a2", "#5d7b62")
      } else if variant == 1 {
        ("#e1e5dc", "#98a493", "#b5c0af", "#50765c")
      } else {
        ("#e7e2da", "#a29a91", "#beb5ac", "#61745d")
      }
    "campus" =>
      if variant == 0 {
        ("#dbe7df", "#88a391", "#aac0b1", "#3f8068")
      } else if variant == 1 {
        ("#dce6e7", "#839ea3", "#a6bbc0", "#397786")
      } else {
        ("#e2e7dd", "#97a58d", "#b6c1ab", "#557b58")
      }
    "civic" =>
      if variant == 0 {
        ("#e8e2d5", "#aa9c87", "#c5b8a3", "#557767")
      } else if variant == 1 {
        ("#e3e5df", "#9aa19a", "#b8bdb6", "#4f7480")
      } else {
        ("#e9e5dc", "#aaa196", "#c5bcb0", "#6b7456")
      }
    "industrial" =>
      if variant == 0 {
        ("#ccd8d9", "#7f9294", "#9fadaf", "#466f75")
      } else if variant == 1 {
        ("#d4d9d5", "#89928d", "#a8b0aa", "#596f69")
      } else {
        ("#cfd8df", "#7d8e9b", "#9eacb7", "#43677f")
      }
    "row" =>
      if variant == 0 {
        ("#e4dfd3", "#a39987", "#bdb3a1", "#66785d")
      } else if variant == 1 {
        ("#dfe5df", "#929f96", "#b0bbb3", "#4d7767")
      } else {
        ("#e5e1dc", "#a09791", "#bbb3ad", "#64716a")
      }
    _ =>
      if variant == 0 {
        ("#e4e4dc", "#a0a49b", "#b9bcb4", "#527565")
      } else if variant == 1 {
        ("#e1e6e1", "#96a29a", "#b3bdb5", "#4a7564")
      } else {
        ("#e6e2da", "#a49c91", "#beb6ab", "#627460")
      }
  }
}

///|
fn golden_architecture_mass(
  x_offset : Double,
  y_offset : Double,
  width : Double,
  depth : Double,
  height : Double,
  roof : String,
  left : String,
  right : String,
  window_columns : Int32,
  window_rows : Int32,
) -> GoldenArchitectureMass {
  {
    x_offset,
    y_offset,
    width,
    depth,
    height,
    roof,
    left,
    right,
    window_columns,
    window_rows,
  }
}

///|
/// A small shape grammar keeps the large Wenyu map readable at overview zoom:
/// mass subdivision supplies the silhouette, while a single roof feature gives
/// each archetype an identity without covering the authored roads and terrain.
// The regression shape keeps the original palette and variant metadata.
#warnings("-unused_field")
priv struct GoldenArchitecturePlan {
  masses : Array[GoldenArchitectureMass]
  feature_index : Int32
  roof_feature : String
  accent : String
  variant : Int32
}

///|
// Preserve compatibility/state projections and regression traits; WB uses are not counted by production lints.
#warnings("-unused_field-struct_never_constructed")
priv struct GoldenArchitectureMass {
  /// One deterministic mass in an ambient Wenyu building. Offsets and footprint
  /// sizes are expressed in world tiles; height is expressed in canvas pixels so
  /// it follows the existing isometric renderer.
  x_offset : Double
  y_offset : Double
  width : Double
  depth : Double
  height : Double
  roof : String
  left : String
  right : String
  window_columns : Int32
  window_rows : Int32
}
