# AiToEarn — Claude Code 插件包

这是面向 Claude Code 的自包含插件包，包含入口技能与子技能。AiToEarn MCP 使用 OAuth 鉴权，不使用静态凭证。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 Claude Code 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client claude-code --edition cn。
按包内 README 和安装指令，直接用脚本返回的本地包完成安装与 OAuth。
最后用「列出可用的发布渠道」验证。
```

International:

```text
Install AiToEarn for Claude Code (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client claude-code --edition ai.
Install from the local package returned by the script. Follow its README and instructions for OAuth.
Verify by listing my available publishing channels.
```

## 切换中国版 / 国际版

两个版本的授权不通用，只保留一个连接。切换步骤：

1. 编辑插件包内的 `.mcp.json`：中国版用 `aitoearn-cn` + `https://aitoearn.cn/api/ai/agent/mcp`；国际版把 server 名改为 `aitoearn`、URL 改为 `https://aitoearn.ai/api/ai/agent/mcp`；
2. 完全退出并重启 Claude Code；
3. 输入 `/mcp` 打开面板，对新的 AiToEarn server **主动发起认证**，在浏览器完成 OAuth 登录；
4. 发送「列出可用的发布渠道」验证。

## 更新已有安装

更新前先准备新版包并保留可恢复的旧版。检查现有 AiToEarn 连接，版本与 URL 匹配且授权有效时直接复用。旧连接使用静态认证或旧地址时，只迁移对应的 AiToEarn 条目，并按目标版本完成 OAuth。排查连接时只记录名称、URL、认证头是否存在及脱敏错误。

## OAuth MCP 配置

包内已直接提供 `.mcp.json`，Claude Code 会在插件根目录自动加载它，预设中国版 server `aitoearn-cn` 与 `https://aitoearn.cn/api/ai/agent/mcp`。使用国际版时，把 server 名改为 `aitoearn`、URL 改为 `https://aitoearn.ai/api/ai/agent/mcp`。

配置只能保留传输类型和 URL。Claude Code 应在连接时按服务端 discovery 启动 OAuth 授权；不得添加认证请求头、环境变量或本地密钥文件。

重启 Claude Code 后，用户需要在 `/mcp` 面板选择 AiToEarn server **主动发起认证**，在浏览器完成 OAuth 授权，然后新会话发送「列出可用的发布渠道」。仅当工具真实可用时才可报告安装成功；没有 OAuth 入口时应报告该环境暂不支持连接，不能使用旧鉴权方式替代。
