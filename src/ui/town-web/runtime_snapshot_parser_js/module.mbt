///|
/// src/ui/rabbita-town/runtime_snapshot_parser.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__r_u_n_t_i_m_e__r_e_c_o_r_d__t_a_i_l__l_i_m_i_t : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_bounded_record_tail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_json_lines_tail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_record_tail : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_watcher_records : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_parse_operator_requests : Ref[@bridge.V] = Ref(@bridge.missing)
  v_bounded_record_tail.val = @bridge.value((v_records : @bridge.V) => {
    if @bridge.truth(
        @bridge.value(
          !@bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [v_records]),
          ),
        ),
      ) {
      return @bridge.list([])
    }
    let v_start : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.value(
        @bridge.number(@bridge.get(v_records, "length")) -
        @bridge.number(v__r_u_n_t_i_m_e__r_e_c_o_r_d__t_a_i_l__l_i_m_i_t.val),
      ),
    ])
    return @bridge.call(v_records, "slice", [v_start])
  })
  v_parse_json_lines_tail.val = @bridge.value((v_text : @bridge.V) => {
    let v_records : @bridge.V = @bridge.list([])
    let mut v_start : @bridge.V = @bridge.value(0)
    while @bridge.truth(
            @bridge.value(
              @bridge.compare(v_start, @bridge.get(v_text, "length"), "<="),
            ),
          ) {
      let v_newline : @bridge.V = @bridge.call(v_text, "indexOf", [
        @bridge.value("\n"),
        v_start,
      ])
      let v_end : @bridge.V = if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              v_newline,
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ),
          ),
        ) {
        @bridge.get(v_text, "length")
      } else {
        v_newline
      }
      let v_line : @bridge.V = @bridge.call(
        @bridge.call(v_text, "slice", [v_start, v_end]),
        "trim",
        [],
      )
      if @bridge.truth(v_line) {
        match
          @bridge.attempt(() => {
            @bridge.call(v_records, "push", [
              @bridge.call(@bridge.global("JSON"), "parse", [v_line]),
            ])
            |> ignore
            if @bridge.truth(
                @bridge.value(
                  @bridge.compare(
                    @bridge.get(v_records, "length"),
                    v__r_u_n_t_i_m_e__r_e_c_o_r_d__t_a_i_l__l_i_m_i_t.val,
                    ">",
                  ),
                ),
              ) {
              @bridge.call(v_records, "shift", []) |> ignore
            }
            None
          }) {
          Ok(Some(result)) => return result
          Ok(None) => ()
          Err(_) => ()
        }
      }
      if @bridge.truth(
          @bridge.value(
            @bridge.equal(
              v_newline,
              @bridge.value(-@bridge.number(@bridge.value(1))),
            ),
          ),
        ) {
        break
      }
      ({
        v_start = @bridge.add(v_newline, @bridge.value(1))
        v_start
      })
      |> ignore
    }
    return v_records
  })
  v_parse_record_tail.val = @bridge.value((
    v_text : @bridge.V,
    v_collection_key : @bridge.V,
  ) => {
    match
      @bridge.attempt(() => {
        let v_parsed : @bridge.V = @bridge.call(
          @bridge.global("JSON"),
          "parse",
          [v_text],
        )
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [v_parsed]),
          ) {
          return Some(@bridge.invoke(v_bounded_record_tail.val, [v_parsed]))
        }
        if @bridge.truth(
            @bridge.call(@bridge.global("Array"), "isArray", [
              @bridge.get(v_parsed, @bridge.text(v_collection_key)),
            ]),
          ) {
          return Some(
            @bridge.invoke(v_bounded_record_tail.val, [
              @bridge.get(v_parsed, @bridge.text(v_collection_key)),
            ]),
          )
        }
        None
      }) {
      Ok(Some(result)) => return result
      Ok(None) => ()
      Err(_) => ()
    }
    return @bridge.invoke(v_parse_json_lines_tail.val, [v_text])
  })
  v_parse_watcher_records.val = @bridge.value((v_text : @bridge.V) => {
    return @bridge.invoke(v_parse_record_tail.val, [
      v_text,
      @bridge.value("records"),
    ])
  })
  v_parse_operator_requests.val = @bridge.value((v_text : @bridge.V) => {
    return @bridge.invoke(v_parse_record_tail.val, [
      v_text,
      @bridge.value("requests"),
    ])
  })
  v__r_u_n_t_i_m_e__r_e_c_o_r_d__t_a_i_l__l_i_m_i_t.val = @bridge.value(256)
  @bridge.object([
    (
      "RUNTIME_RECORD_TAIL_LIMIT",
      v__r_u_n_t_i_m_e__r_e_c_o_r_d__t_a_i_l__l_i_m_i_t.val,
    ),
    ("parseWatcherRecords", v_parse_watcher_records.val),
    ("parseOperatorRequests", v_parse_operator_requests.val),
  ])
}
