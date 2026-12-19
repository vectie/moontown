# 国内半导体产业链自主研究

[地图与数据](../../../moonprop/docs/project/cn-semiconductors/README.md) · [带页码的研究记录](../../../moonprop/docs/project/cn-semiconductors/research.json) · [检索接口](../../../moonfind/docs/DISCLOSURES.md)

本入口只追查产业事实。独立于昌平一人公司、算电协同、创业试验和二级市场。

```mermaid
flowchart LR
 P[MoonProp 产业链底图] --> T[MoonTown 选择上游或下游的缺口]
 T --> R[产品 / 工厂 / 协作 / 技术演化]
 R --> F[MoonFind 查双方披露和跨公司关键词]
 F --> D[索引、公告、正文页、未命中和读取失败]
 D --> V[另开会话对照主体、时间和原文]
 V --> J[研究记录、待查项和同页新主体]
 J --> T
 J --> M[MoonProp 地图的自主研究页]
```

## 运行

三个仓库放在同一父目录。使用 MoonTown 已配置的 MoonClaw 主模型、可用的 session 程序及 MoonFind 的 curl 和 pdftotext。在 MoonTown 根目录执行，按本机配置调整 HOME 参数和 session 路径。

```sh
set -e
moon -C ../moonfind build --target native cmd/dataset
moon build --target native src/cmd/semiconductors
export MOONTOWN_MOONPROP_ROOT="$(cd ../moonprop && pwd)"
P="$MOONTOWN_MOONPROP_ROOT"
F="$(cd ../moonfind && pwd)/_build/native/debug/build/cmd/dataset/dataset.exe"
T="$PWD/_build/native/debug/build/vectie/moontown/cmd/semiconductors/semiconductors.exe"
R="$PWD/.moontown/semiconductors"
"$T" "$P/raw/domains/industry/cn-semiconductors/v1/data.json" "$R" "$F" "$(date +%F)" \
  "$HOME/moonsuite" "$HOME/.moonsuite/products/moontown/daily/bin/session" 15
moon -C "$P" run tools/datasets -- semiconductors validate
"$P/tools/water-map/run.sh" build
```

- 15 是累计目标。已有 14 轮时只补一轮，目标已达不再调用模型。一次指定目标最多追加 32 轮。日期是索引缓存批次，不能早于上次运行日期。
- 设置 MOONTOWN_MOONPROP_ROOT 后，首次运行从 MoonProp 发布版续接。以后以 R/research.json 为准，每轮先落盘再更新 MoonProp 的研究记录及 public 页面。使用同一工作目录续跑。单独试验请取消该变量并另选空目录，避免覆盖发布版。发布失败可用已完成的目标重试。
- 用 watch 替换 15 可在前台循环，轮间等五分钟。连续三轮没有引用新文件、整轮无人发言或出现 R/pause 时停止。用 `touch "$R/pause"` 暂停，在途查询可能仍会完成。移除该文件后重新运行可续接。不会自动注册系统任务。每轮最多四次选题和四次复核会话，实时调用会消耗模型额度和网络流量。
- R/find 放检索缓存，R/sessions 放会话。只发布研究记录，保留问题、检索参数、错误数、页码和短摘录。换机可续接问题，离线重放仍需原缓存。

## 怎样沿产业链走

`field.explore` 让四名居民并行阅读最近 14 条记录。完整记录用于重建线索和标记已追查的关系。各自优先回访相关邻居，轮换探索其他分支。模型选择关系、拟定可查问题、文件类型、正文词与跨公司检索词。MoonFind 只接收结构化检索条件。复核会话可以使用之前引用过的相关页面，仍可能与提问使用同一个模型。

当新企业名称逐字出现在相关主体引用的原文中，下一轮可调查这对主体，先不假定方向。多人分头追查。重启时从已有页面重建线索。互证要求不同披露主体和不同正文共同支持同一件事。各自说明不同部分为互补。模型判断仍需回到原文复查，只有另行核对的关系加入地图路径。

## 2026-12-19 实跑

分段运行至 14 轮，共 56 个问题，涉及 31 对主体。179 次检索中有 17 次存在读取失败。正文命中 97 个不同 PDF 链接，最终引用 14 个披露主体的 28 份不同正文、53 个不同文件页。12 条新组合均有后续调查，共 21 个问题。跨站转载按正文摘要去重。

|研究角度|互补|单方|未找到|读取不全|
|---|---:|---:|---:|---:|
|产品|3|9|2|0|
|工厂|3|10|1|0|
|协作|2|8|3|1|
|技术演化|1|12|1|0|

本轮没有自动判为同一事实互证的记录。第 7 轮追查华天与思特威时发现晶方，第 10 轮明确封测采购方向。未发现某关系不能用来排除其存在。现有搜索集中在境内上市公司及其披露提到的伙伴，项目环评、园区公告、客户认证与非上市主体仍有明显缺口。
