///|
/// src/ui/rabbita-town/hackathon.test.js
#export_name("initialize")
pub fn initialize(bindings : @bridge.V) -> @bridge.V {
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "Champion Wall keeps each team’s best score on the current benchmark",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.object([
        (
          "challenges",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("challenge")),
              ("benchmark_version", @bridge.value(2)),
            ]),
          ]),
        ),
        (
          "teams",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("alpha")),
              ("challenge_id", @bridge.value("challenge")),
              ("name", @bridge.value("Alpha")),
            ]),
            @bridge.object([
              ("id", @bridge.value("beta")),
              ("challenge_id", @bridge.value("challenge")),
              ("name", @bridge.value("Beta")),
            ]),
          ]),
        ),
        (
          "submissions",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("a1")),
              ("challenge_id", @bridge.value("challenge")),
              ("team_id", @bridge.value("alpha")),
            ]),
            @bridge.object([
              ("id", @bridge.value("a2")),
              ("challenge_id", @bridge.value("challenge")),
              ("team_id", @bridge.value("alpha")),
            ]),
            @bridge.object([
              ("id", @bridge.value("b1")),
              ("challenge_id", @bridge.value("challenge")),
              ("team_id", @bridge.value("beta")),
            ]),
          ]),
        ),
        (
          "evaluations",
          @bridge.list([
            @bridge.object([
              ("submission_id", @bridge.value("a1")),
              ("benchmark_version", @bridge.value(1)),
              ("total", @bridge.value(100)),
              ("evaluated_ms", @bridge.value(1)),
            ]),
            @bridge.object([
              ("submission_id", @bridge.value("a1")),
              ("benchmark_version", @bridge.value(2)),
              ("total", @bridge.value(80)),
              ("evaluated_ms", @bridge.value(8)),
            ]),
            @bridge.object([
              ("submission_id", @bridge.value("a2")),
              ("benchmark_version", @bridge.value(2)),
              ("total", @bridge.value(70)),
              ("evaluated_ms", @bridge.value(6)),
            ]),
            @bridge.object([
              ("submission_id", @bridge.value("b1")),
              ("benchmark_version", @bridge.value(2)),
              ("total", @bridge.value(80)),
              ("evaluated_ms", @bridge.value(4)),
            ]),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.call(
          @bridge.invoke(@bridge.get(bindings, "deriveLeaderboard"), [
            v_state,
            @bridge.value("challenge"),
          ]),
          "map",
          [
            @bridge.value((v_entry : @bridge.V) => {
              @bridge.list([
                @bridge.get(v_entry, "rank"),
                @bridge.get(v_entry, "team_id"),
                @bridge.get(v_entry, "submission_id"),
                @bridge.get(v_entry, "total"),
              ])
            }),
          ],
        ),
        @bridge.list([
          @bridge.list([
            @bridge.value(1),
            @bridge.value("beta"),
            @bridge.value("b1"),
            @bridge.value(80),
          ]),
          @bridge.list([
            @bridge.value(2),
            @bridge.value("alpha"),
            @bridge.value("a1"),
            @bridge.value(80),
          ]),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "rubric authoring accepts full criteria and rejects duplicate IDs",
    ),
    @bridge.value(() => {
      @bridge.call(@bridge.get(bindings, "assert"), "deepEqual", [
        @bridge.invoke(@bridge.get(bindings, "parseRubric"), [
          @bridge.value("impact | Community impact | 40\nproof | Evidence | 30"),
        ]),
        @bridge.list([
          @bridge.object([
            ("id", @bridge.value("impact")),
            ("label", @bridge.value("Community impact")),
            ("max_points", @bridge.value(40)),
          ]),
          @bridge.object([
            ("id", @bridge.value("proof")),
            ("label", @bridge.value("Evidence")),
            ("max_points", @bridge.value(30)),
          ]),
        ]),
      ])
      |> ignore
      @bridge.call(@bridge.get(bindings, "assert"), "throws", [
        @bridge.value(() => {
          @bridge.invoke(@bridge.get(bindings, "parseRubric"), [
            @bridge.value("impact | A | 10\nimpact | B | 10"),
          ])
        }),
        @bridge.construct(@bridge.global("RegExp"), [
          @bridge.value("unique ID"),
          @bridge.value(""),
        ]),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.invoke(@bridge.get(bindings, "test"), [
    @bridge.value(
      "a corrected review replaces the earlier score for its submission",
    ),
    @bridge.value(() => {
      let v_state : @bridge.V = @bridge.object([
        (
          "challenges",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("challenge")),
              ("benchmark_version", @bridge.value(2)),
            ]),
          ]),
        ),
        (
          "teams",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("alpha")),
              ("challenge_id", @bridge.value("challenge")),
              ("name", @bridge.value("Alpha")),
            ]),
          ]),
        ),
        (
          "submissions",
          @bridge.list([
            @bridge.object([
              ("id", @bridge.value("a1")),
              ("challenge_id", @bridge.value("challenge")),
              ("team_id", @bridge.value("alpha")),
            ]),
          ]),
        ),
        (
          "evaluations",
          @bridge.list([
            @bridge.object([
              ("submission_id", @bridge.value("a1")),
              ("benchmark_version", @bridge.value(2)),
              ("total", @bridge.value(90)),
              ("evaluated_ms", @bridge.value(100)),
            ]),
            @bridge.object([
              ("submission_id", @bridge.value("a1")),
              ("benchmark_version", @bridge.value(2)),
              ("total", @bridge.value(65)),
              ("evaluated_ms", @bridge.value(200)),
            ]),
          ]),
        ),
      ])
      @bridge.call(@bridge.get(bindings, "assert"), "equal", [
        @bridge.get(
          @bridge.get(
            @bridge.invoke(@bridge.get(bindings, "deriveLeaderboard"), [
              v_state,
              @bridge.value("challenge"),
            ]),
            @bridge.text(@bridge.value(0)),
          ),
          "total",
        ),
        @bridge.value(65),
      ])
      |> ignore
      @bridge.missing
    }),
  ])
  |> ignore
  @bridge.object([])
}
