# AiToEarn — Kimi Work 插件包

本包包含 Kimi Work 插件和不含静态凭证的 MCP 配置。中国版 URL 为 `https://aitoearn.cn/api/ai/agent/mcp`，国际版为 `https://aitoearn.ai/api/ai/agent/mcp`。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 Kimi Work 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client kimi --edition cn。
按包内 README 和安装指令，直接用脚本返回的本地包完成安装与 OAuth。
最后用「列出可用的发布渠道」验证。
```

International:

```text
Install AiToEarn for Kimi Work (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client kimi --edition ai.
Install from the local package returned by the script. Follow its README and instructions for OAuth.
Verify by listing my available publishing channels.
```

## 切换中国版 / 国际版

两个版本的授权不通用，只保留一个连接。切换步骤：

1. 在 Kimi 的 MCP 配置中删除当前 AiToEarn 条目，按目标版本重新添加（只含 `url`）：中国版 `aitoearn-cn` + `https://aitoearn.cn/api/ai/agent/mcp`；国际版 `aitoearn` + `https://aitoearn.ai/api/ai/agent/mcp`；
2. 重启 Kimi Work，到 MCP 连接管理页对新连接**主动发起认证**，完成 OAuth 登录；
3. 发送「列出可用的发布渠道」验证。

## 更新已有安装

更新前先准备新版包并保留可恢复的旧版。检查现有 AiToEarn 连接，版本与 URL 匹配且授权有效时直接复用。旧连接使用静态认证或旧地址时，只迁移对应的 AiToEarn 条目，并按目标版本完成 OAuth。排查连接时只记录名称、URL、认证头是否存在及脱敏错误。

将 `mcp.json` 中的服务器条目合并进 Kimi 的 MCP 配置，保留现有服务器且不添加认证请求头。重启 Kimi Work 后，用户需要**到 MCP 连接管理页对 AiToEarn 连接主动发起认证**，在浏览器完成 OAuth 授权，然后使用「列出可用的发布渠道」验证。

如果当前 Kimi Work 没有 OAuth 入口，必须报告无法完成连接，不能改用旧鉴权方式。
