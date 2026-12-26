///|
fn factory_cell(op : String) -> String {
  match op {
    "identify" => "识别"
    "pick" => "抓取"
    "align" => "对位"
    "fasten" => "紧固"
    "inspect" => "检验"
    "route" => "分流"
    _ => op
  }
}

///|
fn factory_outcome(outcome : String) -> String {
  match outcome {
    "pass" => "通过"
    "hold" => "留置"
    "rework" => "返工"
    _ => "未执行"
  }
}

///|
fn factory_flow(panel : FactoryPanel) -> @rabbita.Html {
  let mut retry = 0
  for i, step in panel.steps {
    if step.outcome == "rework" {
      retry = i + 1
    }
  }
  let cells = @factory.controller_line().cells
  let cycles = if retry > 0 { [0, retry] } else { [0] }
  div(
    class="factory-flows",
    cycles.map(start => {
      let limit = if start == 0 && retry > 0 {
        retry
      } else {
        panel.steps.length()
      }
      @html.ol(
        class="factory-flow",
        attrs=@html.Attrs::build().aria_label(
          if start == 0 {
            "首次装配"
          } else {
            "返工后复测"
          },
        ),
        cells.mapi((i, op) => {
          let step = if start + i < limit {
            Some(panel.steps[start + i])
          } else {
            None
          }
          let outcome = step.map(s => s.outcome).unwrap_or("idle")
          @html.li(class="factory-step is-" + outcome, [
            span(
              class="factory-node",
              if start > 0 && i == 0 {
                town_ui_icon("reset")
              } else {
                span("0\{i+1}")
              },
            ),
            @html.strong(factory_cell(op)),
            if step is Some(s) {
              span(factory_outcome(outcome) + " · \{s.seconds} s")
            } else {
              span(if panel.trial is None { op } else { "未执行" })
            },
            if step is Some(s) && s.outcome != "pass" {
              span(class="factory-cause", s.reason)
            } else {
              @html.nothing
            },
          ])
        }),
      )
    }),
  )
}

///|
fn factory_number(n : Double) -> String {
  ((n * 100).round() / 100).to_string()
}

///|
fn factory_screen(choice : @factory.Alternative) -> @rabbita.Html {
  guard choice.capability is Some(c) else { return @html.nothing }
  @html.details([
    @html.summary(
      "几何与载荷 · " +
      (if c.nominal { "标称工位通过" } else { "标称工位未通过" }),
    ),
    p(
      "标称 · " +
      c.nominal_reason +
      "　偏移 · " +
      (if c.shifted { "通过" } else { "未通过" }) +
      "（" +
      c.shift_reason +
      "）",
    ),
    p(
      "间隙 \{factory_number(c.clearance_mm)} mm · 装配余量 \{factory_number(c.fit_gap_mm)} mm" +
      (if c.peak_applicable && c.peak_nm > 0 {
        " · 峰值力矩 \{factory_number(c.peak_nm)} N·m"
      } else {
        ""
      }),
    ),
    if c.peak_applicable &&
      c.limiting_joint is Some(joint) &&
      !joint.is_empty() &&
      c.min_joint_margin_deg is Some(m) {
      p("限制关节 · " + joint + " · 余量 \{factory_number(m)}°")
    } else {
      @html.nothing
    },
  ])
}

///|
fn factory_comparison(
  dispatch : Dispatch[Msg],
  run : @factory.Run,
  index : Int32,
) -> @rabbita.Html {
  div(class="factory-grid", [
    @html.table([
      @html.thead(
        @html.tr(
          [
            "方案", "合格 / 总数", "一次通过", "返工", "留置", "总耗时 (s)",
            "人工 (s)", "换型 (s)", "元 / 合格件",
          ].map(s => @html.th(s)),
        ),
      ),
      @html.tbody(
        run.alternatives.mapi((i, choice) => {
          let unit_cost = if choice.accepted == 0 {
            "—"
          } else {
            factory_number(choice.cost_cny / choice.accepted.to_double())
          }
          @html.tr(class=if index == i { "is-focused" } else { "" }, [
            @html.td(
              button(
                attrs=@html.Attrs::build().aria_pressed(
                  if index == i {
                    "true"
                  } else {
                    "false"
                  },
                ),
                on_click=dispatch(FactoryEvent(SelectCase(i))),
                [
                  span(choice.id),
                  if run.selected == choice.id {
                    span(class="factory-choice", "入选")
                  } else {
                    @html.nothing
                  },
                ],
              ),
            ),
            @html.td("\{choice.accepted} / \{choice.units}"),
            @html.td("\{choice.first_pass}"),
            @html.td("\{choice.reworked}"),
            @html.td("\{choice.held}"),
            @html.td(factory_number(choice.elapsed_s)),
            @html.td(factory_number(choice.human_s)),
            @html.td(factory_number(choice.adaptation_s)),
            @html.td(unit_cost),
          ])
        }),
      ),
    ]),
  ])
}

///|
fn factory_history(
  dispatch : Dispatch[Msg],
  panel : FactoryPanel,
  choice : @factory.Alternative,
) -> @rabbita.Html {
  let serial = panel.serial
  let exceptional = choice.reworked + choice.held > 0
  @html.section([
    div(class="factory-row", [
      @html.h2("单件追溯 · " + choice.id),
      div(class="factory-actions", [
        button(
          title="上一件",
          disabled=serial == 1,
          attrs=@html.Attrs::build().aria_label("上一件"),
          on_click=dispatch(FactoryEvent(Serial(serial - 1))),
          town_ui_icon("back"),
        ),
        span(
          attrs=@html.Attrs::build().aria_live("polite"),
          "第 \{serial} / \{choice.units} 件",
        ),
        button(
          title="下一件",
          disabled=serial == choice.units,
          attrs=@html.Attrs::build().aria_label("下一件"),
          on_click=dispatch(FactoryEvent(Serial(serial + 1))),
          town_ui_icon("forward"),
        ),
        if exceptional {
          button(
            on_click=dispatch(FactoryEvent(NextException)),
            "下一件异常",
          )
        } else {
          @html.nothing
        },
      ]),
    ]),
    factory_flow(panel),
    @html.details([
      @html.summary("工序明细 · \{panel.steps.length()} 条"),
      @html.ol(
        panel.steps.map(s => {
          @html.li(
            "\{factory_cell(s.operation)} · \{factory_outcome(s.outcome)} · \{s.reason} · \{s.seconds} s",
          )
        }),
      ),
    ]),
  ])
}

///|
fn factory_results(
  dispatch : Dispatch[Msg],
  panel : FactoryPanel,
  review : @factory.Review,
) -> @rabbita.Html {
  let run = review.run
  let choice = run.alternatives[panel.index]
  let item = run.opportunity
  div([
    @html.section([
      div(class="factory-row", [
        @html.h2("方案比较"),
        p(
          "\{panel.source} · \{run.product_id} / \{run.revision} · \{run.run_id}" +
          (match run.population {
            Some("bare") => " · 裸板"
            Some("populated") => " · 已贴装"
            Some(other) => " · " + other
            None => ""
          }),
        ),
      ]),
      if run.selected.is_empty() {
        p(
          class="factory-alert",
          "没有方案达到本轮目标。请选择方案查看原因。",
        )
      } else {
        @html.nothing
      },
      factory_comparison(dispatch, run, panel.index),
      p(
        "\{choice.platform} · \{choice.layout}" +
        (if choice.wrist_mm > 0 {
          " · 腕部 \{choice.wrist_mm} mm"
        } else {
          ""
        }) +
        " · 总成本 ¥\{factory_number(choice.cost_cny)} · \{choice.reason}" +
        (match choice.within_targets {
          Some(true) => " · 达标"
          Some(false) => " · 未达标"
          None => ""
        }),
      ),
      if run.targets is Some(t) {
        @html.details([
          @html.summary("验收目标"),
          p(
            "合格率 ≥ \{t.min_yield_pct}% · 一次通过率 ≥ \{t.min_first_pass_pct}% · 每件合格品 ≤ ¥\{t.max_cost_per_accepted_cny} · 总耗时 ≤ \{t.max_elapsed_s} s",
          ),
          if run.selection_rule is Some(rule) {
            p(rule)
          } else {
            @html.nothing
          },
        ])
      } else {
        @html.nothing
      },
      factory_screen(choice),
    ]),
    factory_history(dispatch, panel, choice),
    @html.section([
      div(class="factory-row", [
        @html.h2("下一轮试验"),
        button(
          class="factory-primary",
          on_click=dispatch(FactoryEvent(DownloadFeedback)),
          town_ui_label("download", "导出反馈"),
        ),
      ]),
      p(run.next),
      p(
        "反馈包含全部方案与异常，复测重点为 " +
        choice.id +
        "。将 JSON 交回 MoonLink 后，再导入新批次。",
      ),
      @html.details([
        @html.summary("需求待核验 · " + item.id),
        p(item.question),
        if item.commercial_hypothesis is Some(h) {
          p("市场假设 · " + h)
        } else {
          @html.nothing
        },
        if item.engineering_hypothesis is Some(h) {
          p("工程假设 · " + h)
        } else {
          @html.nothing
        },
        if item.falsifiers is Some(items) {
          @html.ol(items.map(f => @html.li(f)))
        } else {
          @html.nothing
        },
        p("来源 · " + item.sources.join("、")),
        if !item.unknowns.is_empty() {
          p("待确认 · " + item.unknowns.join("、"))
        } else {
          @html.nothing
        },
        p("下一步 · " + item.next),
        p("SHA-256 · " + review.digest),
      ]),
    ]),
  ])
}

///|
fn render_factory_panel(
  dispatch : Dispatch[Msg],
  panel : FactoryPanel,
) -> @rabbita.Html {
  @html.main_(class="factory-floor", [
    div(class="factory-sheet", [
      header(class="factory-row", [
        button(
          on_click=dispatch(FactoryEvent(LeaveFloor)),
          town_ui_label("back", "返回小镇"),
        ),
        span("仅仿真 · 未实测 · 未放行"),
      ]),
      div(class="factory-row factory-title", [
        h1(town_ui_label("factory", "工厂 01 · 控制器装配")),
        div(class="factory-actions", [
          if panel.trial is None {
            button(
              disabled=panel.loading,
              on_click=dispatch(FactoryEvent(ShowExample)),
              "查看示例",
            )
          } else {
            @html.nothing
          },
          @html.label(class="factory-picker", [
            town_ui_label("book", "打开试验目录"),
            input(
              id="factory-directory",
              input_type=File,
              multiple=true,
              attrs=@html.Attrs::build()
                .attribute("webkitdirectory", "")
                .disabled(panel.loading)
                .aria_label("打开试验目录"),
              on_change=_ => dispatch(FactoryEvent(ChooseRun(true))),
            ),
          ]),
          @html.label(class="factory-primary", [
            town_ui_label(
              "plus",
              if panel.trial is None {
                "导入试验记录"
              } else {
                "导入新批次"
              },
            ),
            input(
              id="factory-run",
              input_type=File,
              accept=".json,application/json",
              attrs=@html.Attrs::build()
                .disabled(panel.loading)
                .aria_label("导入试验记录"),
              on_change=_ => dispatch(FactoryEvent(ChooseRun(false))),
            ),
          ]),
        ]),
      ]),
      if panel.files.length() > 1 {
        @html.label(class="factory-archive", [
          span("切换批次"),
          @html.select(
            disabled=panel.loading,
            on_change=name => dispatch(FactoryEvent(ChooseArchiveFile(name))),
            panel.files.map(f => {
              @html.option(
                value=f.name,
                selected=f.name == panel.filename,
                f.name,
              )
            }),
          ),
        ])
      } else {
        @html.nothing
      },
      if panel.loading {
        p(attrs=@html.Attrs::build().role("status"), "正在核对记录…")
      } else if !panel.issue.is_empty() {
        p(
          class="factory-alert",
          attrs=@html.Attrs::build().role("alert"),
          panel.issue,
        )
      } else {
        @html.nothing
      },
      match panel.trial {
        Some(review) => factory_results(dispatch, panel, review)
        None =>
          @html.section([
            @html.h2("装配流程"),
            factory_flow(panel),
            p(
              "导入 MoonLink 的 run.json，对比方案、追溯返工与留置的原因，再导出复测建议。",
            ),
            p(
              "可选择含多份 run.json 的目录，或 MoonTown 存档的 runs 文件夹。每份上限 8 MiB，仅在本页处理。离开后清除记录。",
            ),
          ])
      },
    ]),
  ])
}
