///|
/// Local review is deliberately ephemeral. A native worker has a separate
/// opt-in inbox. Merely visiting the map never writes to that queue.
struct FactoryPanel {
  open : Bool
  loading : Bool
  generation : Int32
  issue : String
  trial : @factory.Review?
  source : String
  index : Int32
  serial : Int32
  steps : Array[@factory.Step]
  files : Array[FactoryFile]
  filename : String
}

///|
struct FactoryFile {
  name : String
  file : @bridge.V
}

///|
enum FactoryMsg {
  OpenFloor
  LeaveFloor
  ShowExample
  ChooseRun(Bool)
  ChooseArchiveFile(String)
  ReadRun(Int32, Result[(String, String), String])
  SelectCase(Int32)
  Serial(Int32)
  NextException
  DownloadFeedback
}

///|
fn initial_factory_panel(place : String) -> FactoryPanel {
  {
    open: place == street_factory.name,
    loading: false,
    generation: 0,
    issue: "",
    trial: None,
    source: "",
    index: 0,
    serial: 1,
    steps: [],
    files: [],
    filename: "",
  }
}

///|
fn factory_focus(
  panel : FactoryPanel,
  index : Int32,
  serial : Int32,
) -> FactoryPanel {
  guard panel.trial is Some(review) &&
    index >= 0 &&
    index < review.run.alternatives.length() else {
    return panel
  }
  let chosen = review.run.alternatives[index]
  let serial = if serial == 0 {
    review.findings
    .iter()
    .find_first(f => f.case_id == chosen.id)
    .map(f => f.unit)
    .unwrap_or(1)
  } else {
    serial
  }
  guard serial > 0 && serial <= chosen.units else { return panel }
  let steps = review.run.events.filter(s => {
    s.case_id == chosen.id && s.unit == serial
  })
  { ..panel, index, serial, steps, }
}

///|
fn factory_import(
  panel : FactoryPanel,
  data : Result[(String, String), String],
) -> FactoryPanel {
  let idle = { ..panel, loading: false, }
  guard data is Ok((source, raw)) else {
    return { ..idle, issue: data.unwrap_err(), }
  }
  let trial = @factory.review(raw) catch {
    e =>
      return {
        ..idle,
        issue: "无法核对这份记录。请检查格式、工序和数量后重试。\{e}",
      }
  }
  guard trial.factory.id == street_factory.name else {
    return {
      ..idle,
      issue: "请选择 factory-01 的记录。当前文件属于 " +
      trial.factory.id,
    }
  }
  factory_focus(
    { ..idle, trial: Some(trial), issue: "", source, },
    trial.focus_index(),
    0,
  )
}

///|
fn factory_run_name(path : String) -> Bool {
  if path.has_suffix("/run.json") {
    return true
  }
  guard path.has_suffix(".json") && path.contains("runs/") else { return false }
  let parts = path.split("/").collect()
  let n = parts.length()
  n >= 2 &&
  parts[n - 2] == "runs" &&
  parts[n - 1].length() == 69 &&
  parts[n - 1][:64].iter().all(c => c.is_ascii_hexdigit())
}

///|
fn factory_pick(folder : Bool) -> Array[FactoryFile] {
  let id = if folder { "factory-directory" } else { "factory-run" }
  let picker = @bridge.call(@bridge.global("document"), "getElementById", [
    @bridge.value(id),
  ])
  guard @bridge.truth(picker) else { return [] }
  let list = @bridge.get(picker, "files")
  let files = []
  for i in 0..<@bridge.number(@bridge.get(list, "length")).to_int() {
    let file = @bridge.get(list, i.to_string())
    let name = @bridge.text(
      @bridge.get(file, if folder { "webkitRelativePath" } else { "name" }),
    )
    if !folder || factory_run_name(name) {
      files.push(FactoryFile::{ name, file, })
    }
  }
  @bridge.put(picker, "value", @bridge.value("")) |> ignore
  files.sort_by((a, b) => a.name.compare(b.name))
  files
}

///|
fn factory_read_file(
  entry : FactoryFile,
  done_ : (Result[(String, String), String]) -> Unit,
) -> Unit {
  let file = entry.file
  guard @bridge.truth(file) &&
    @bridge.number(@bridge.get(file, "size")) <= @factory.MAX_BYTES.to_double() else {
    done_(Err("请选择不超过 8 MiB 的 JSON 文件。"))
    return
  }
  let source = entry.name
  let success = @bridge.value((bytes : @bridge.V) => {
    let decoder = @bridge.construct(@bridge.global("TextDecoder"), [
      @bridge.value("utf-8"),
      @bridge.object([
        ("fatal", @bridge.value(true)),
        ("ignoreBOM", @bridge.value(true)),
      ]),
    ])
    let raw = @bridge.checked_call(decoder, "decode", [bytes]) catch {
      _ => {
        done_(Err("文件编码无效，请另存为 UTF-8 后重试。"))
        return @bridge.missing
      }
    }
    done_(Ok((source, @bridge.text(raw))))
    @bridge.missing
  })
  let error = @bridge.value((_ : @bridge.V) => {
    done_(Err("文件读取失败，请重新选择文件。"))
    @bridge.missing
  })
  ignore(
    @bridge.call(@bridge.call(file, "arrayBuffer", []), "then", [success, error]),
  )
}

///|
fn update_factory(
  dispatch : Dispatch[Msg],
  model : Model,
  event : FactoryMsg,
) -> (Cmd, Model) {
  let panel = model.factory_panel
  let next = match event {
    OpenFloor => {
      replace_browser_query_param("place", street_factory.name)
      { ..panel, open: true, }
    }
    LeaveFloor => {
      replace_browser_query_param("place", "")
      { ..initial_factory_panel(""), generation: panel.generation + 1, }
    }
    _ if !panel.open => return model_only_update(model)
    ShowExample =>
      factory_import(
        { ..panel, generation: panel.generation + 1, },
        Ok(("示例", @factory.example())),
      )
    ChooseRun(folder) => {
      let files = factory_pick(folder)
      guard !files.is_empty() else {
        return model_only_update({
          ..model,
          factory_panel: {
            ..panel,
            issue: "未找到 run.json 或 MoonTown 存档。请选择试验目录，或直接导入一份记录。",
          },
        })
      }
      return update_factory(
        dispatch,
        { ..model, factory_panel: { ..panel, files, }, },
        ChooseArchiveFile(files[0].name),
      )
    }
    ChooseArchiveFile(name) => {
      guard panel.files.iter().find_first(f => f.name == name) is Some(file) else {
        return model_only_update(model)
      }
      let generation = panel.generation + 1
      let command = @cmd.custom_cmd(scheduler => {
        factory_read_file(file, result => {
          scheduler.add(dispatch(FactoryEvent(ReadRun(generation, result))))
        })
      })
      return (
        command,
        {
          ..model,
          factory_panel: {
            ..panel,
            filename: name,
            generation,
            loading: true,
            issue: "",
          },
        },
      )
    }
    ReadRun(generation, data) if panel.loading && panel.generation == generation =>
      factory_import(panel, data)
    ReadRun(_, _) => panel
    SelectCase(index) => factory_focus(panel, index, 0)
    Serial(serial) => factory_focus(panel, panel.index, serial)
    NextException => {
      guard panel.trial is Some(review) else { return model_only_update(model) }
      let chosen = review.run.alternatives[panel.index]
      let serial = review.findings
        .iter()
        .find_first(f => f.case_id == chosen.id && f.unit > panel.serial)
        .map(f => f.unit)
        .unwrap_or(0)
      factory_focus(panel, panel.index, serial)
    }
    DownloadFeedback => {
      guard panel.trial is Some(review) else { return model_only_update(model) }
      let id = review.run.alternatives[panel.index].id
      let body = review.feedback(focus=id) catch {
        _ => return model_only_update(model)
      }
      let filename = review.run.run_id + "-" + id + ".feedback.json"
      return (
        @cmd.custom_cmd(_ => {
          save_imported_output_download(
            @utf8.encode(body.stringify(indent=2)),
            filename,
          )
        }),
        model,
      )
    }
  }
  model_only_update({ ..model, factory_panel: next, })
}
