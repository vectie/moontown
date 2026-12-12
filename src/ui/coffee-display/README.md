# 咖啡亭作品展

当前版与[创作页](../rabbita-town/coffee-entry.js)共用服务端赛程和公开作品。部署顺序为先上线小镇的 `coffee-entry.js` 和创作页，再切换 [8443 大屏](https://suanli.kechuangfuwu.com:8443/disp/)。大屏目录需包含 index.html、display.js、display-awards.js、display.css 以及 assets。发布时用干净目录，排除测试、说明和原始设计文件。活动服务失联时本地轮播和暂停仍可用。

[常驻码](assets/participate-current.svg)仅带 `source=display-qr`。屏幕直达使用 `source=display-direct`。旧印刷码继续进入当前活动，带作品号的分享保留原期。换期不用修改二维码。复验时应独立扫码并核对跳转、标题、按钮与可执行阶段。主办 AI 选展无名次和奖品，单独保留历史来源。

## 店铺和系列

新版店码的[完整交付记录](../../../docs/project/town-everyday-delivery.md)包含网关、小镇和大屏的部署顺序。通用入口沿用上面的全街区活动。店铺在「举办活动 → 现场入口」生成店码，现场大屏使用同一面板提供的 `/disp/?venue=…`。切换企划需原主办在新企划下手动确认。固定系列继续用 `?series=…`，两种地址不要混用。换期后等待下一次同步，点击已分享的单件作品仍回原期。

屏幕上的「街区往期选展」和本期单独授权的橱窗作品有各自的来源。改选展时先核对展示授权，更新 `display-awards.js` 与相关资源，重新制作小镇和大屏两份产物。现场同时核对大屏直达链接和扫码结果。

## 旧版发布记录

以下为历史脚本及旧版基线。不要用固定文件清单覆盖当期入口。

`scripts/package-coffee-display.mbtx` 导出十三个公开文件与散列清单，原稿说明不会公开到站点。
`scripts/publish-coffee-display-runtime.mbtx` 镜像经校验的官方运行时到内网仓库。
`scripts/deploy-coffee-display.mbtx` 创建专用入口、静态资源及容器候选。
本次节点外部镜像拉取被阻塞，最终使用 `scripts/release-coffee-display-host.mbtx` 的独立用户
服务，保留入口并将容器候选缩为零。`scripts/verify-coffee-display.mbtx` 验证两个 TLS 入口、
二维码文件、正式参赛页和视频 Range 响应。固定发布路径和镜像散列是本次发布的审计边界，
后续发布要使用新的目录并核对当前入口，不能覆盖已有发布。

标题与联名更新使用 `scripts/update-coffee-display-copy.mbtx`，核对固定清单和原版散列，备份
旧 HTML/CSS 后按新增素材、CSS、HTML 顺序原子替换，无需重启服务。公司字标沿用官方素材，
集团标志只对原 JPEG 近白色转透明并输出 PNG；半醒工坊恢复原稿上下排结构，完整栅格化为 `banxing-stacked-v6.png`，
向量贴贴恢复有填充的原版 SVG 草案。`prepare-coffee-entry-v6.mbtx` 重建原结构位图及带来源的二维码，v5 准备脚本仅保留为历史。
保留原橙色条和英文邀请语，联名
缩小置右。手机端裁去视频文字区后，以 HTML 恢复橙条和英文，避免跟随视频缩成无法阅读的小字。

右上方并排显示“扫码参赛”和“关注社区”，手机端两码下方提供 48px 的直接参赛按钮。
社区二维码原图逐字节保存，CSS 裁切保留四模块以上留白；其微信扫码识别需在现场设备上核对。

当前用户服务设置了自动重启和开机启动（已确认 linger=yes）。可用管理机用户执行：

```text
systemctl --user status moontown-coffee-display.service
systemctl --user restart moontown-coffee-display.service
```

浏览器已验证 320px、375px、1920×1080，包含播放、暂停、正确视频源与正式参赛跳转。
二维码文件已与部署包逐字节核对；物理手机扫码仍建议在现场距离下检查。

v7将参赛码加橙色高亮圈，文案改为“一键参赛有奖”。标题下方的手办、帆布包和咖啡券
由一张约40KiB的三格WebP插画显示，标注奖品示意；实际样式以主办公布为准。
`scripts/publish-coffee-prizes-display.mbtx` 固定清单和v6来源散列发布，不修改视频与二维码内容。
