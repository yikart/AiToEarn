# AI 助手插件与通用技能

在[首页安装指南](../README.md#ai-助手插件)中展开对应的客户端，按说明安装并授权。

| 客户端 | 安装入口 |
| --- | --- |
| Codex | 在[官方插件市场](https://chatgpt.com/plugins)搜索 `AiToEarn` 并安装，按[插件指南](codex-plugin-aitoearn/README.md)授权 |
| Claude Code | [专用插件](claude-plugin-aitoearn/README.md) |
| DeepSeek Harness | 在插件市场搜索 `aitoearn`，按[安装指南](dsh-plugin-aitoearn/README.md)选择中国版或国际版 |
| 豆包 | 导入[专用技能](doubao-skill-aitoearn/)，按[连接指南](doubao-skill-aitoearn/references/mcp-connector.md)添加连接器 |
| 其他 AI 助手 | 共用 [aitoearn/](aitoearn/) 目录，入口是 [SKILL.md](aitoearn/SKILL.md)，专项流程在 [references/](aitoearn/references/) 中按需读取 |

## 安装通用技能

[下载脚本](https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md)使用 `--client generic` 下载通用技能。中国版传 `--edition cn`，国际版传 `--edition ai`。脚本会自动选择下载源，下载失败时切换镜像。

按脚本返回的 `instructions` 安装。支持技能目录的助手导入整个 `package_dir`。入口是 `SKILL.md`，请保留同目录的 `references/`。

普通聊天也可以上传或粘贴 `SKILL.md`，需要时补充对应指南，用于文案、分镜和发布计划。

## 授权与验证

调用 AiToEarn 工具时，使用所选站点的 MCP 地址和 OAuth 授权。中国版为 `https://aitoearn.cn/api/ai/agent/mcp`，国际版为 `https://aitoearn.ai/api/ai/agent/mcp`。两站分别授权，认证请求头留空。按客户端安装说明发起授权；有可点击的本次授权链接时，由用户打开并确认。

更新前保留可恢复的旧版。同站点、同地址且授权有效的连接可复用；切换站点时保留无关配置，核实当前启用的连接。站点或授权无法确认时暂停业务调用，不使用旧 API Key 或静态请求头。

授权后发送「列出可用的发布渠道」，通过所选站点实际调用 `list_channel_platforms` 验证。平台目录与个人绑定账号分别查询。连接缺失、授权失败或查询为空时，按[通用连接指南](aitoearn/references/connection.md)处理。
