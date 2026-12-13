///|
/// src/ui/rabbita-town/coffee-themes.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_first_prompts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_transformation_prompts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_warm_prompts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_is_warm_event : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_winter_prompts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_snowfall_prompts : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_creation_guide : Ref[@bridge.V] = Ref(@bridge.missing)
  v_is_warm_event.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_event : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.object([]))
    return @bridge.alternative(
      @bridge.call(
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("暖暖"),
          @bridge.value(""),
        ]),
        "test",
        [
          @bridge.alternative(@bridge.get(v_event, "topic"), () => {
            @bridge.value("")
          }),
        ],
      ),
      () => {
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^banxing-coffee-(?:20261123|week03-qa)"),
            @bridge.value(""),
          ]),
          "test",
          [
            @bridge.alternative(@bridge.get(v_event, "id"), () => {
              @bridge.value("")
            }),
          ],
        )
      },
    )
  })
  v_creation_guide.val = @bridge.value((arg_0 : @bridge.V) => {
    let v_event : @bridge.V = @bridge.defaulted(arg_0, () => @bridge.object([]))
    if @bridge.truth(
        @bridge.alternative(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("就让这大雪落下"),
              @bridge.value(""),
            ]),
            "test",
            [
              @bridge.alternative(@bridge.get(v_event, "topic"), () => {
                @bridge.value("")
              }),
            ],
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^banxing-coffee-(?:20261207|week05-qa)"),
                @bridge.value(""),
              ]),
              "test",
              [
                @bridge.alternative(@bridge.get(v_event, "id"), () => {
                  @bridge.value("")
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.object([
        ("key", @bridge.value("snowfall")),
        ("label", @bridge.value("描述你的风雪灵感")),
        (
          "placeholder",
          @bridge.value(
            "不填也可以：雪落未来中心，一杯咖啡留住冬日的温度。",
          ),
        ),
        ("prompts", v_snowfall_prompts.val),
        ("reference", @bridge.value("coffee/snowfall-reference.webp")),
        (
          "referenceAlt",
          @bridge.value(
            "第五期就让这大雪落下，未来中心雪景艺术示意，非参赛作品",
          ),
        ),
        ("shareTitle", @bridge.value("分享我的风雪作品")),
        (
          "inspirationCopy",
          @bridge.value(
            "可以从未来中心的雪景、风雪中的相聚、咖啡与雪花开始。自由发挥，不必照着示例画；本期提交静态图片。",
          ),
        ),
      ])
    }
    if @bridge.truth(
        @bridge.alternative(
          @bridge.call(
            @bridge.construct(@bridge.global("RegExp"), [
              @bridge.value("把冬天泡开"),
              @bridge.value(""),
            ]),
            "test",
            [
              @bridge.alternative(@bridge.get(v_event, "topic"), () => {
                @bridge.value("")
              }),
            ],
          ),
          () => {
            @bridge.call(
              @bridge.construct(@bridge.global("RegExp"), [
                @bridge.value("^banxing-coffee-(?:20261130|week04-qa)"),
                @bridge.value(""),
              ]),
              "test",
              [
                @bridge.alternative(@bridge.get(v_event, "id"), () => {
                  @bridge.value("")
                }),
              ],
            )
          },
        ),
      ) {
      return @bridge.object([
        ("key", @bridge.value("winter")),
        ("label", @bridge.value("描述你的冬日灵感")),
        (
          "placeholder",
          @bridge.value(
            "不填也可以：一杯咖啡的热气，化成一条让雪城回暖的路。",
          ),
        ),
        ("prompts", v_winter_prompts.val),
        ("reference", @bridge.value("coffee/winter-reference.webp")),
        (
          "referenceAlt",
          @bridge.value(
            "第四期把冬天泡开灵感示例，非参赛作品",
          ),
        ),
        ("shareTitle", @bridge.value("分享我的冬日作品")),
        (
          "inspirationCopy",
          @bridge.value(
            "可以从雪城解冻、杯沿冰花、心情回暖开始。人、动物、城市和回忆都可以成为主角；本期提交静态图片。",
          ),
        ),
      ])
    }
    if @bridge.truth(@bridge.invoke(v_is_warm_event.val, [v_event])) {
      return @bridge.object([
        ("key", @bridge.value("warm")),
        ("label", @bridge.value("描述你的暖暖灵感")),
        (
          "placeholder",
          @bridge.value(
            "不填也可以：暹罗猫与咖啡里的猫脸，在晨光里暖暖相伴。",
          ),
        ),
        ("prompts", v_warm_prompts.val),
        ("reference", @bridge.value("coffee/warm-reference.webp")),
        (
          "referenceAlt",
          @bridge.value("第三期暖暖灵感示例，非参赛作品"),
        ),
        ("shareTitle", @bridge.value("分享我的暖暖作品")),
        (
          "inspirationCopy",
          @bridge.value(
            "可以从暹罗猫与咖啡、晨光和陪伴开始。自由发挥，不必照着示例画；本期提交静态图片。",
          ),
        ),
      ])
    }
    let v_transformation : @bridge.V = @bridge.alternative(
      @bridge.call(
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("(?:变身|蜕变)"),
          @bridge.value(""),
        ]),
        "test",
        [
          @bridge.alternative(@bridge.get(v_event, "topic"), () => {
            @bridge.value("")
          }),
        ],
      ),
      () => {
        @bridge.call(
          @bridge.construct(@bridge.global("RegExp"), [
            @bridge.value("^banxing-coffee-(?:20261116|week02-qa)"),
            @bridge.value(""),
          ]),
          "test",
          [
            @bridge.alternative(@bridge.get(v_event, "id"), () => {
              @bridge.value("")
            }),
          ],
        )
      },
    )
    return if @bridge.truth(v_transformation) {
      @bridge.object([
        ("key", @bridge.value("transformation")),
        ("label", @bridge.value("描述你的变身灵感")),
        (
          "placeholder",
          @bridge.value(
            "不填也可以：阳光穿过水晶咖啡杯，在少女身上映出彩色折光。",
          ),
        ),
        ("prompts", v_transformation_prompts.val),
        ("reference", @bridge.value("coffee/transformation-reference.webp")),
        (
          "referenceAlt",
          @bridge.value("本期变身灵感示例，非参赛作品"),
        ),
      ])
    } else {
      @bridge.object([
        ("key", @bridge.value("first")),
        ("label", @bridge.value("描述你的半醒时刻")),
        (
          "placeholder",
          @bridge.value(
            "不填也可以：我们会画一座住在咖啡杯里的清晨小城。",
          ),
        ),
        ("prompts", v_first_prompts.val),
        ("reference", @bridge.value("coffee/cup.png")),
        ("referenceAlt", @bridge.value("主办参考杯型，非参赛作品")),
      ])
    }
  })
  v_first_prompts.val = @bridge.list([
    @bridge.list([
      @bridge.value("杯里小城"),
      @bridge.value(
        "一只装着清晨的咖啡杯，杯中是一座还没有醒来的微缩小城，奶油色和森林绿，温暖的手绘插画，安静而奇妙，不要文字和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("云朵打盹"),
      @bridge.value(
        "半醒咖啡的奇妙早晨，一只打哈欠的小云朵坐在咖啡杯边，纸质拼贴与柔软的剪纸层次，温暖阳光，简洁构图，不要文字和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("一口森林"),
      @bridge.value(
        "半醒时刻的咖啡想象，咖啡香气化成一片会生长的小森林，黏土微缩世界，圆润可爱，暖奶油底色与自然绿，不要文字和商标",
      ),
    ]),
  ])
  v_transformation_prompts.val = @bridge.list([
    @bridge.list([
      @bridge.value("折光变身"),
      @bridge.value(
        "变身主题，成年少女的大头像微微仰向蓝天，目光看向镜头，手举一只有透明把手的切面水晶咖啡杯，杯中是琥珀色咖啡。阳光穿过杯子的透明切面，在脸颊、肩膀和飘动的深蓝发丝上折射出彩虹光带。精致日系平面插画，利落线条，鲜明明暗色块，清透蓝紫色，构图集中在人脸、杯子和光，不要文字、水印和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("自我成蝶"),
      @bridge.value(
        "变身主题，一位成年女子跪坐在地上，双手捧着咖啡，坚毅而充满希望。一侧虹彩蝶翼已从纱中展开，另一侧仍在挣脱茧丝，蝶翼里映出过去低头的自己。成熟平面艺术插画，流动线条，宝石般的光色，粉紫晨光，简洁有力，不要文字、水印和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("风雨蜕变"),
      @bridge.value(
        "变身主题，一位成年人端坐于台上，手捧一杯咖啡，周围是风雨交加的蓝紫夜空与闪电。衣角正在蜕变为发光的晶体，身后留下过去低头的影子，咖啡蒸汽平静上升。成熟平面艺术插画，强烈明暗，清晰色块，有力量和希望，不要文字、水印和商标",
      ),
    ]),
  ])
  v_warm_prompts.val = @bridge.list([
    @bridge.list([
      @bridge.value("暖暖相伴"),
      @bridge.value(
        "暖暖主题，90度俯视，一只毛茸茸的暹罗猫蜷在奶油色桌面上，蓝色眼睛望向镜头，前爪轻搭咖啡杯碟，杯中的奶泡拉花也是一张暹罗猫脸，两个咖啡色小脸相映成趣。一条尾巴从后臀自然伸出，不遮挡猫脸。晨光与柔和窗影，温暖的平面手绘插画，松软绒毛笔触，简洁构图，不要文字、水印和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("一束晨光"),
      @bridge.value(
        "暖暖主题，窗边的暹罗猫依偎着一杯热咖啡，阳光落在绒毛和杯沿，蒸汽像一条柔软的围巾，把安静的陪伴画出来。暖奶油色与咖啡棕，成熟的平面艺术插画，细腻而松软的笔触，不要文字、水印和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("慢半拍"),
      @bridge.value(
        "暖暖主题，正俯视的咖啡桌，一只暹罗猫好奇地歪头，咖啡里的猫脸拉花像是慢半拍回应它，两个小脸有相似的咖啡色面罩和不同的小表情。温暖幽默的静态手绘插画，蓬松绒毛、柔和晨光、克制留白，不要文字、水印和商标",
      ),
    ]),
  ])
  v_winter_prompts.val = @bridge.list([
    @bridge.list([
      @bridge.value("泡开雪城"),
      @bridge.value(
        "把冬天泡开主题，冷蓝色的雪城里一杯琥珀色咖啡散发热气，一条金色蒸汽同时变成蜿蜒的城市道路，沿途积雪融化为陶土色路面，枝头开出少量花朵。成熟的丝网版画与撕纸拼贴艺术，普鲁士蓝、象牙白与克制的琥珀金，完整横幅构图，不要卡通表情，不要文字、水印和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("杯沿解冻"),
      @bridge.value(
        "把冬天泡开主题，一杯热咖啡放在结霜的窗前，杯沿的暖光让窗上的冰花逐渐变成真实的花枝，窗外是蓝色雪夜。成熟的平面艺术插画，留白与纸张油墨肌理，冷暖对照，简洁有力，不要文字、水印和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("心事回暖"),
      @bridge.value(
        "把冬天泡开主题，一双成年人的手捧住咖啡，胸前冰封的抽象形状被热气缓缓融成金色河流，表达心情回暖与重新出发。成熟的纸张拼贴与版画风格，克制构图、冷蓝与暖金，不要文字、水印和商标",
      ),
    ]),
  ])
  v_snowfall_prompts.val = @bridge.list([
    @bridge.list([
      @bridge.value("雪落未来中心"),
      @bridge.value(
        "就让这大雪落下主题，未来中心园区的浅色竖向建筑框架与深灰玻璃在雪中若隐若现，两侧办公楼围合出通向远处双塔的庭院轴线，雪覆前景矮墙上放着一只小小朱红色咖啡杯，蒸汽与雪花相遇。成熟的现代建筑石版画与平面艺术，霜白、雾灰、石墨色和一点朱红，疏朗留白，安定而有力量，不要卡通、文字、水印和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("把风雪留在窗外"),
      @bridge.value(
        "就让这大雪落下主题，窗外是铺天盖地的白雪，室内一双成年人的手捧着热咖啡，杯沿暖光与玻璃上的雪花相映。成熟的平面艺术插画，用简洁色块与细腻笔触表达寒冷中的安定和陪伴，不要卡通、文字、水印和商标",
      ),
    ]),
    @bridge.list([
      @bridge.value("雪落成诗"),
      @bridge.value(
        "就让这大雪落下主题，俯视一张深蓝色的咖啡桌，飘落的雪花在一杯咖啡周围形成流动的留白，咖啡蒸汽与雪的轨迹轻轻交织。现代版画与诗意平面设计，冷蓝与少量铜金，克制、疏朗、有艺术感，不要文字、水印和商标",
      ),
    ]),
  ])
  @bridge.object([
    ("isWarmEvent", v_is_warm_event.val),
    ("creationGuide", v_creation_guide.val),
  ])
}
