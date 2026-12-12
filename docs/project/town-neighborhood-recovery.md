# 恢复街区公共接口

2026-12-12 观察到 `/town/api/neighborhood/public` 返回 503，创作和活动授权接口均正常。运行中的 `moontown-platform` 无街区路径或卷。公共网关在路径缺失时返回 unavailable。此环境启动脚本已经包含街区配置，重跑整份旧部署会覆盖此后新增的活动和创作服务挂载。

1. 在经授权的目标命名空间检查当前修订、容器 platform、单副本、fsGroup、默认存储类、现有 PVC 及历史备份。有旧状态时先定位并复用，不能把新空卷当作恢复旧数据。记录原部署修订号。
2. 对下列两个变更执行服务端预演。2026-12-12 两项预演通过，原创作、活动和身份挂载保留。预演不证明存储已绑定或容器可写。
3. 经上线确认后才可去掉 `--dry-run=server`。先建立独立卷，再合并配置。等待 rollout 和卷绑定，检查容器就绪、街区公共响应、创作与活动服务、账户访问。旧站点素材和账户路由无需改动。
4. 新版本异常时回滚到记录的修订，保留 PVC。回滚前确认没有其他发布穿插。真实发布和报名须由授权角色验收，禁止向公共站写测试数据。

```sh
kubectl -n "$NS" apply --dry-run=server -f deploy/town-neighborhood-pvc.yaml
kubectl -n "$NS" patch deployment moontown-platform --type=strategic --dry-run=server --patch-file deploy/town-neighborhood.patch.yaml
```

保留单写入者。依赖卷绑定到节点的集群需核对节点可用性。独立演练使用 `moon run scripts/check-neighborhood-journey.mbtx`。该演练仅连接回环测试账户和临时状态。
