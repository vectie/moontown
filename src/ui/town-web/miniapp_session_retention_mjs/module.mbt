///|
/// scripts/miniapp-session-retention.mjs
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v__m_a_x__m_i_n_i_a_p_p__s_e_s_s_i_o_n_s : Ref[@bridge.V] = Ref(
    @bridge.missing,
  )
  let v_prune_miniapp_sessions : Ref[@bridge.V] = Ref(@bridge.missing)
  let v_authorize_miniapp_request : Ref[@bridge.V] = Ref(@bridge.missing)
  v_prune_miniapp_sessions.val = @bridge.value((
    v_sessions : @bridge.V,
    arg_1 : @bridge.V,
    arg_2 : @bridge.V,
  ) => {
    let v_now_ms : @bridge.V = @bridge.defaulted(arg_1, () => {
      @bridge.call(@bridge.global("Date"), "now", [])
    })
    let v_max_sessions : @bridge.V = @bridge.defaulted(arg_2, () => {
      v__m_a_x__m_i_n_i_a_p_p__s_e_s_s_i_o_n_s.val
    })
    for item_353 in @bridge.entries(v_sessions) {
      let group_364 : @bridge.V = item_353
      let v_session_id : @bridge.V = @bridge.get(group_364, "0")
      let v_session : @bridge.V = @bridge.get(group_364, "1")
      let v_expires_at_ms : Ref[@bridge.V] = Ref(@bridge.missing)
      v_expires_at_ms.val = @bridge.invoke(@bridge.global("Number"), [
        @bridge.get(v_session, "expiresAtMs"),
      ])
      if @bridge.truth(
          @bridge.alternative(
            @bridge.value(
              !@bridge.truth(
                @bridge.call(@bridge.global("Number"), "isFinite", [
                  v_expires_at_ms.val,
                ]),
              ),
            ),
            () => {
              @bridge.value(
                @bridge.compare(v_expires_at_ms.val, v_now_ms, "<="),
              )
            },
          ),
        ) {
        @bridge.call(v_sessions, "delete", [v_session_id]) |> ignore
      }
    }
    let v_limit : @bridge.V = @bridge.call(@bridge.global("Math"), "max", [
      @bridge.value(0),
      @bridge.call(@bridge.global("Math"), "floor", [
        @bridge.alternative(
          @bridge.invoke(@bridge.global("Number"), [v_max_sessions]),
          () => @bridge.value(0),
        ),
      ]),
    ])
    let v_overflow : @bridge.V = @bridge.value(
      @bridge.number(@bridge.get(v_sessions, "size")) - @bridge.number(v_limit),
    )
    if @bridge.truth(
        @bridge.value(@bridge.compare(v_overflow, @bridge.value(0), "<=")),
      ) {
      return v_sessions
    }
    let v_oldest : @bridge.V = @bridge.call(
      @bridge.list(
        @bridge.spread([
          @bridge.call(@bridge.global("Array"), "from", [
            @bridge.call(v_sessions, "entries", []),
          ]),
        ]),
      ),
      "sort",
      [
        @bridge.value((v_left : @bridge.V, v_right : @bridge.V) => {
          let v_expiry_order : @bridge.V = @bridge.value(
            @bridge.number(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(
                  @bridge.get(v_left, @bridge.text(@bridge.value(1))),
                  "expiresAtMs",
                ),
              ]),
            ) -
            @bridge.number(
              @bridge.invoke(@bridge.global("Number"), [
                @bridge.get(
                  @bridge.get(v_right, @bridge.text(@bridge.value(1))),
                  "expiresAtMs",
                ),
              ]),
            ),
          )
          if @bridge.truth(v_expiry_order) {
            return v_expiry_order
          }
          let v_left_id : @bridge.V = @bridge.invoke(@bridge.global("String"), [
            @bridge.get(v_left, @bridge.text(@bridge.value(0))),
          ])
          let v_right_id : @bridge.V = @bridge.invoke(
            @bridge.global("String"),
            [@bridge.get(v_right, @bridge.text(@bridge.value(0)))],
          )
          return if @bridge.truth(
              @bridge.value(@bridge.compare(v_left_id, v_right_id, "<")),
            ) {
            @bridge.value(-@bridge.number(@bridge.value(1)))
          } else if @bridge.truth(
              @bridge.value(@bridge.compare(v_left_id, v_right_id, ">")),
            ) {
            @bridge.value(1)
          } else {
            @bridge.value(0)
          }
        }),
      ],
    )
    {
      let mut v_index : @bridge.V = @bridge.value(0)
      let mut first_1034 = true
      while true {
        if first_1034 {
          first_1034 = false
        } else {
          ({
            v_index = @bridge.add(v_index, @bridge.value(1))
            v_index
          })
          |> ignore
        }
        if !@bridge.truth(
            @bridge.value(@bridge.compare(v_index, v_overflow, "<")),
          ) {
          break
        }
        @bridge.call(v_sessions, "delete", [
          @bridge.get(
            @bridge.get(v_oldest, @bridge.text(v_index)),
            @bridge.text(@bridge.value(0)),
          ),
        ])
        |> ignore
      }
    }
    return v_sessions
  })
  v_authorize_miniapp_request.val = @bridge.value((arg_0 : @bridge.V) => {
    let group_1401 : @bridge.V = arg_0
    let v_sessions : @bridge.V = @bridge.get(group_1401, "sessions")
    let v_users : @bridge.V = @bridge.get(group_1401, "users")
    let v_session_id : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1401, "sessionId"),
      () => @bridge.value(""),
    )
    let v_user_id : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1401, "userId"),
      () => @bridge.value(""),
    )
    let v_now_ms : @bridge.V = @bridge.defaulted(
      @bridge.get(group_1401, "nowMs"),
      () => @bridge.call(@bridge.global("Date"), "now", []),
    )
    @bridge.invoke(v_prune_miniapp_sessions.val, [v_sessions, v_now_ms])
    |> ignore
    if @bridge.truth(v_session_id) {
      let v_session : @bridge.V = @bridge.call(v_sessions, "get", [v_session_id])
      return if @bridge.truth(v_session) {
        @bridge.object([
          ("ok", @bridge.value(true)),
          ("userId", @bridge.get(v_session, "userId")),
          ("sessionId", v_session_id),
        ])
      } else {
        @bridge.object([
          ("ok", @bridge.value(false)),
          ("status", @bridge.value(401)),
          ("reason", @bridge.value("session-invalid")),
        ])
      }
    }
    let v_effective_user_id : @bridge.V = @bridge.alternative(v_user_id, () => {
      @bridge.value("user-a")
    })
    return if @bridge.truth(
        @bridge.call(v_users, "some", [
          @bridge.value((v_user : @bridge.V) => {
            @bridge.value(
              @bridge.equal(@bridge.get(v_user, "id"), v_effective_user_id),
            )
          }),
        ]),
      ) {
      @bridge.object([
        ("ok", @bridge.value(true)),
        ("userId", v_effective_user_id),
        ("sessionId", @bridge.value("")),
      ])
    } else {
      @bridge.object([
        ("ok", @bridge.value(false)),
        ("status", @bridge.value(401)),
        ("reason", @bridge.value("session-invalid")),
        ("userId", v_effective_user_id),
      ])
    }
  })
  v__m_a_x__m_i_n_i_a_p_p__s_e_s_s_i_o_n_s.val = @bridge.value(256)
  @bridge.object([
    ("MAX_MINIAPP_SESSIONS", v__m_a_x__m_i_n_i_a_p_p__s_e_s_s_i_o_n_s.val),
    ("pruneMiniappSessions", v_prune_miniapp_sessions.val),
    ("authorizeMiniappRequest", v_authorize_miniapp_request.val),
  ])
}
