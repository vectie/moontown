///|
/// Let the resident choose what to spend the next read on, including nothing.
/// Execution belongs to the host. Only observed outcomes enter the next round.
pub async fn[Plan, Observation, Review] experiment(
  rounds : Int32,
  history : Array[Review],
  paused~ : async () -> Bool,
  choose~ : async (Array[Review]) -> Plan?,
  run~ : async (Plan) -> Observation,
  learn~ : async (Plan, Observation) -> Review,
  publish~ : async (Review) -> Bool,
) -> Unit {
  let memory = history.copy()
  for _ in 0..<rounds {
    if paused() {
      break
    }
    guard choose(memory.copy()) is Some(plan) else { break }
    if paused() {
      break
    }
    let result = run(plan)
    let change = learn(plan, result)
    let more = publish(change)
    memory.push(change)
    if !more {
      break
    }
  }
}
