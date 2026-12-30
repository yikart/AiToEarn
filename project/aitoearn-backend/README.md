# Aitoearn
v1.7.0

## 渠道发布与查询

### 视频号插件回执

沿用发布记录接口的身份验证，在当前用户和指定账号下查询已登记的记录。以下示例只读，不创建发布任务。

```http
GET /api/v2/channels/publish/records?accountType=wxSph&accountId=ACCOUNT_ID&workId=WORK_ID
GET /api/v2/channels/publish/records?accountType=wxSph&accountId=ACCOUNT_ID&mediaMd5sum=MEDIA_MD5
```

- 两个条件同时提供时必须同时匹配。作品 ID 匹配 `platformWorkId` 或 `linkMeta.pluginWorkId`。旧记录若只保存了摘要，优先按 `mediaMd5sum` 查找。
- 返回记录数组，沿用现有时间和状态过滤条件，不增加分页参数。轮询需要使用记录的 `id` 作为 `recordId`。`linkStatus` 仅反映作品链接的处理结果。`linkMeta.scheduledTime` 为插件回传的毫秒时间戳，`publishTime` 为日历时间。
- 插件独立直发和平台原生预约可能没有登记。没有结果、请求失败、相同媒体多次投稿或时间不一致时，先核对平台后台，避免自动重发。

### 定时投稿与 Reel

插件已完成提交时，保留未来的目标时间，不再入队。即时投稿使用完成时间。历史记录不自动改写。抖音回执不确定时，重试前先在创作者中心核对作品和排期。

Facebook Page Reel 可在 `content.cover.url` 指定封面，图片最大 10 MiB。视频就绪后设置首选缩略图。设置失败会记录告警，不会重新发布视频。

声明 AI 生成内容时，在对应渠道的 `option` 中传入以下字段。

| 渠道 | 示例 |
| --- | --- |
| Facebook Page | `{"content_category":"reel","is_ai_generated":true}` |
| Instagram | `{"media_type":"REELS","is_ai_generated":true}` |

省略字段时不提交声明，显式传入 `false` 时按原值发送。声明能否生效取决于所用 Graph API 版本和平台处理结果，发布后请在原生客户端核对标签。B 站和快手当前适配器不支持原生声明，会拒绝 `is_ai_generated: true`。

### YouTube 频道统计

同一服务进程会合并同一用户、账号、频道和时间范围内的并发统计请求。10 分钟内复用最近样本。遇到明确的配额耗尽错误时，可返回 24 小时内的样本，保留原始 `fetchedAt`，并在 `extra` 标记 `cached` 和 `stale`。

对 `channels.list` 统计请求，`quotaExceeded` 暂停 60 秒，`dailyLimitExceeded` 暂停到太平洋时间次日零点。无可用样本时返回配额错误和 `retryAt`。OAuth 绑定仍须实时验证。

## Agent 模型代理

`aitoearn-ai` 可在现有 `agent` 配置下增加 `proxyUrl`，例如 `http://127.0.0.1:7890`。容器内需使用容器可达的代理地址。该配置作用于这个 Claude Code Router 的全部模型请求，不设置系统代理，也不区分同一路由中的模型。未配置时沿用原网络设置。生产配置和凭据请通过部署环境管理。
