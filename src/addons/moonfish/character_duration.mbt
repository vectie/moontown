///|
async fn character_duration(
  root : String,
  g : Int32,
  results : Array[Json],
) -> Array[Json] {
  let prefix = root + "/g" + g.to_string()
  let input = read_daily(prefix + ".job")
  let path = prefix + ".duration"
  persist(
    path,
    ({ "contract": "moonfish.characters-duration.v1", "input": input } : Json).stringify(),
  )
  guard supervised_result(path)
    is {
      "contract": "moonfish.characters-duration-result.v1",
      "reviewed": true,
      "comparisons": Array(rows),
      ..
    } &&
    rows.length() == 3 else {
    fail("Missing persistence check")
  }
  for i, row in rows {
    guard row is { "blocks": Array(blocks), .. } &&
      blocks.length() == 4 &&
      results[i] is { "blocks": Array(summaries), .. } else {
      fail("Missing paired study")
    }
    for j, block in blocks {
      guard block is { "persistence": { "n": n, .. }, .. } &&
        summaries[j] is { "summary": { "active": size, .. }, .. } &&
        n == size else {
        fail("State count mismatch")
      }
    }
  }
  rows
}

///|
fn review_character_prompt(plan : Json, r : Json, pair : Json) -> String raise {
  guard r is { "blocks": Array(blocks), .. } &&
    pair is { "blocks": Array(matches), "ages": Object(ages), .. } else {
    fail("No scientific review")
  }
  let evidence = []
  for i, block in blocks {
    guard block
      is {
        "summary": {
          "day3": d,
          "period": period,
          "cells": cells,
          "first_opposite": first,
          ..
        },
        ..
      } else {
      fail("No recent window")
    }
    evidence.push(
      (
        {
          "day3": d,
          "by_period": period,
          "ab": cells,
          "paired": matches[i],
          "first_opposite": first,
        } : Json),
    )
  }
  let by_age : Map[String, Json] = Map([])
  for k, span in ages {
    guard span is { "n": n, "end_at": ends, "reverse_at": flip, .. } else {
      fail("No age")
    }
    by_age[k] = [n, ends, flip]
  }
  "请作为原研究者独立复盘你最后一个版本，自己判断股性和主导周期何时结束、何时可能反转。只回答证据能证明的部分，不给买卖建议。最近四个连续五个交易日的信号块均已结算。day3是全部非弃权样本的三日方向结果。n为个股日数，kept为预测全部延续时命中，correct为采用反转判断后命中，turns为实际反向数，alerts为反转预警数，hits为预警命中。ab按无、仅b、仅a、双条件，用你的h。paired的current和original仅比较两版本都不弃权的同股同日。" +
  "persistence.end_at是用同一公式逐日重算，方向变、周期变或弃权中最早一个；reverse_at只看方向信号转成相反。first_opposite则看次开之后价格首次向原方向的反面移动。三个数组均以0号表示五日内未发生，1至5号为首次发生日，6号为缺数据；age按你定义的持续天数列[n,end_at,reverse_at]。勿把窗口长度当成实际寿命。股票和日期相互相关。" +
  "只返回纯JSON。字段finding,turn,limit,next分别简述你的判断、反转证据、反证或局限、自主提出下一次实验，中文各90字以内；不得改写已封存结果。" +
  ({ "plan": plan, "blocks": evidence, "age": Json::object(by_age) } : Json).stringify()
}

///|
async fn character_debrief(
  root : String,
  last : Array[Json],
  outputs : Array[Json],
  pair : Array[Json],
) -> Array[Json] {
  @async.with_task_group(group => {
    let tasks = Array::makei(3, i => {
      group.spawn(() => {
        let prompt = review_character_prompt(last[i], outputs[i], pair[i])
        let response = research_reply(
          root,
          "conclusion-" + i.to_string(),
          prompt,
        )
        guard response
          is {
            "finding": String(_),
            "turn": String(_),
            "limit": String(_),
            "next": String(_),
            ..
          } else {
          fail("Missing interpretation")
        }
        response
      })
    })
    let notes = []
    for task in tasks {
      notes.push(task.wait())
    }
    notes
  })
}
