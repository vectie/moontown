///|
/// Illustrative MoonLink v1 contract example. Never a measured factory run.
/// ```mbt check
/// test {
///   assert_eq(@factory.review(@factory.example()).findings.length(), 3)
/// }
/// ```
pub fn example() -> String {
  let raw =
    #|{
    #|  "schema":"moonsuite.factory.run.v1",
    #|  "factory_id":"factory-01",
    #|  "run_id":"trial-01",
    #|  "product_id":"t2-compute",
    #|  "revision":"rev-n",
    #|  "evidence_kind":"simulation",
    #|  "released":false,
    #|  "measured":false,
    #|  "opportunity":{"schema":"moonsuite.factory.opportunity.v1","id":"electronics-assembly","question":"Can fixture changes reduce rework?","sources":["example-source"],"unknowns":["buyer commitment"],"demand_verified":false,"next":"Observe changeover on a second product."},
    #|  "operations":["identify","pick","align","fasten","inspect","route"],
    #|  "alternatives":[
    #|    {"id":"manual-standard","platform":"manual","layout":"standard","wrist_mm":0,"units":2,"accepted":2,"first_pass":1,"reworked":1,"held":0,"elapsed_s":143,"human_s":140,"adaptation_s":5,"cost_cny":6.5,"reason":"completed"},
    #|    {"id":"t1-standard","platform":"t1","layout":"standard","wrist_mm":110,"units":2,"accepted":0,"first_pass":0,"reworked":0,"held":2,"elapsed_s":10,"human_s":5,"adaptation_s":5,"cost_cny":3.5,"reason":"joint_limit"}
    #|  ],
    #|  "targets":{"max_cost_per_accepted_cny":5,"min_yield_pct":80,"min_first_pass_pct":50,"max_elapsed_s":900},
    #|  "selected":"manual-standard",
    #|  "next":"Investigate a second fixture.",
    #|  "events":[
    #|    {"case_id":"manual-standard","unit":1,"operation":"identify","outcome":"pass","reason":"matched","seconds":5},
    #|    {"case_id":"manual-standard","unit":1,"operation":"pick","outcome":"pass","reason":"grasped","seconds":7},
    #|    {"case_id":"manual-standard","unit":1,"operation":"align","outcome":"pass","reason":"located","seconds":10},
    #|    {"case_id":"manual-standard","unit":1,"operation":"fasten","outcome":"pass","reason":"seated","seconds":22},
    #|    {"case_id":"manual-standard","unit":1,"operation":"inspect","outcome":"pass","reason":"complete","seconds":10},
    #|    {"case_id":"manual-standard","unit":1,"operation":"route","outcome":"pass","reason":"accepted","seconds":5},
    #|    {"case_id":"manual-standard","unit":2,"operation":"identify","outcome":"rework","reason":"wrong_part","seconds":20},
    #|    {"case_id":"manual-standard","unit":2,"operation":"identify","outcome":"pass","reason":"matched","seconds":5},
    #|    {"case_id":"manual-standard","unit":2,"operation":"pick","outcome":"pass","reason":"grasped","seconds":7},
    #|    {"case_id":"manual-standard","unit":2,"operation":"align","outcome":"pass","reason":"located","seconds":10},
    #|    {"case_id":"manual-standard","unit":2,"operation":"fasten","outcome":"pass","reason":"seated","seconds":22},
    #|    {"case_id":"manual-standard","unit":2,"operation":"inspect","outcome":"pass","reason":"complete","seconds":10},
    #|    {"case_id":"manual-standard","unit":2,"operation":"route","outcome":"pass","reason":"accepted","seconds":5},
    #|    {"case_id":"t1-standard","unit":1,"operation":"identify","outcome":"pass","reason":"matched","seconds":1},
    #|    {"case_id":"t1-standard","unit":1,"operation":"pick","outcome":"hold","reason":"joint_limit","seconds":1},
    #|    {"case_id":"t1-standard","unit":2,"operation":"identify","outcome":"pass","reason":"matched","seconds":1},
    #|    {"case_id":"t1-standard","unit":2,"operation":"pick","outcome":"hold","reason":"joint_limit","seconds":2}
    #|  ]
    #|}
  raw
}
