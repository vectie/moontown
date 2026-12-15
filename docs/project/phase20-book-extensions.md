# Phase 20 · 让居民扩展一本研究书

## 回到原设计

[MoonDesk 的早期架构](https://github.com/vectie/moondesk/blob/main/docs/EXECUTABLE_BOOK_ARCHITECTURE.md)把文字知识和可执行方法放在同一 MoonBook 中。Wiki 负责资料、解释和证据，Code 负责形式定义、工具和测试。居民决定先补什么，MoonClaw 通过相同的 MoonGate 入口生成材料。MoonDesk 让这些材料在同一本书里可以打开、修改和复核。MoonFind 和 MoonFish 各自实现领域能力。

这与包管理是两件事。MoonFish 的初始提交 a775390 在 2026-07-01，MoonFind 的 c4e50d7 在 07-20，MoonDesk 的 Pack Studio 首次可见提交 d4fbec6c 在 08-23。当前代码无法证明两个产品的源代码由 Pack Studio 生成。财务工作区 moonfish-finance 的 book.json 则明确记录了 created_by 为 moondesk-desk。

## 从问题到复查

| 居民选择 | 同一本书中的交付 | 反馈 |
|---|---|---|
| Wiki 补知识 | 研究问题、公开检索词、缺口、反例和来源说明进入 wiki/reviews | MoonFind 的 book-watch 保存原始页面并按词项和标题筛选。无匹配明确留空。每人最近一次未停止的检索在后续合格收盘刷新，只有新增或变化的匹配线索进入更新。 |
| Code 补工具 | 可执行的声明式公式和结果关联记录进入 inbox，保留输入与摘要 | MoonProj 监督 MoonFish 独立复算两次，返回每日分组、均值、覆盖与缺价。其他居民可以引用已发表工具作为后续实验的公式。 |
| 停止或继续 | 独立 MoonBook 页保留最初的条件与后来的选择 | 只允许停止自己的后续采样，无法取消他人的研究。 |

MoonDesk 的无界面入口为 `book propose BOOK REQUEST.json`。内容寻址的草稿不可覆盖本地修订。Wiki 和 Code 都用现有工作区文件边界。本次用的是 MoonClaw 的受限研究调用，未创建交互式 MoonCode 对话。试运行只允许 MoonFish 已支持的公式语言。修改产品源代码、接入新供应商、采纳知识和永久安装工具都不由草稿回执授权。账本中的探索不改变正式账户、Reward、Loss 或 MoonChat 推送资格。

## 运行与实测

从 12 月 15 日已完成的第五轮继续。第六、七轮暴露历史配对数和后续观察口径混淆，增加冻结日期、逐日明细和独立登记状态。第八轮三位作者分别写出诊断。第十轮 B 提出新的成交额敏感性工具，事先声明如日均改变分组比例低于 2% 就放弃这条判断。第十一轮读回 27 日结果后选择放弃。逐日分子除以当日分母再等权平均为 1.80995%，其中 6 日达到 2%。只验证在这段历史上的改判路径。

第十轮 C 也提出了交易所行情字段的检索需求。通用搜索命中一条无关百科和两条语音识别资料。MoonFind 对同一原始快照重新筛选后匹配数为 0，原始收据保留，后续上下文排除这些结果。检索仍有缺口，尤其是中文规则原文，不能把空结果解释为没有相关规定。

默认每天最多 24 轮。19:20 到 23:52 每 8 分钟检查一次。没有合格的当日收盘、没有新的可跟进内容、超过预算时停止调用。非零进展不能保证固定轮数。工作依赖已登录的本机用户会话。安装前确保私有 bin 目录中的 town、desk、find、fish 对应同一版本的接口。

```sh
moon run scripts/daily-paper.mbtx -- disable-research
MOONTOWN_RESEARCH_ROUNDS=24 moon run scripts/daily-paper.mbtx -- enable-research
root="$HOME/.moonsuite/products/moontown/daily"
"$root/bin/town" moonfish station research-status "$root" | jq '{activity,tracking_errors}'
```

独立测试可设置 MOONTOWN_DESK_LIVE_TEST=1，并使用已配置的 Desk 与 Find 可执行文件。测试只在临时 Book 中验证公开线索及同日复用。不得将它的命中数混入居民实跑。
