# AiToEarn — 千问技能包

本技能通过 OAuth 连接 AiToEarn MCP。中国版连接 `https://aitoearn.cn/api/ai/agent/mcp`，国际版连接 `https://aitoearn.ai/api/ai/agent/mcp`。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 千问 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client qwen --edition cn。
按包内 README 和安装指令，直接用脚本返回的本地包完成安装与 OAuth。
最后用「列出可用的发布渠道」验证。
```

International:

```text
Install AiToEarn for 千问 (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client qwen --edition ai.
Install from the local package returned by the script. Follow its README and instructions for OAuth.
Verify by listing my available publishing channels.
```

## 切换中国版 / 国际版

两个版本的授权不通用，只保留一个连接。切换步骤：

1. 在「连接」中删除当前 AiToEarn 连接，按目标版本重新添加 HTTP MCP 服务（只填名称、传输方式与 URL）：中国版 `https://aitoearn.cn/api/ai/agent/mcp`；国际版 `https://aitoearn.ai/api/ai/agent/mcp`；
2. 对新连接**主动发起认证**，在浏览器完成 OAuth 登录；
3. 新建会话发送「列出可用的发布渠道」验证。

## 更新已有安装

更新前先准备新版包并保留可恢复的旧版。检查现有 AiToEarn 连接，版本与 URL 匹配且授权有效时直接复用。旧连接使用静态认证或旧地址时，只迁移对应的 AiToEarn 条目，并按目标版本完成 OAuth。排查连接时只记录名称、URL、认证头是否存在及脱敏错误。

在千问的「连接」中添加 AiToEarn HTTP MCP 服务时，只填写名称、传输方式与对应 URL；不要填写自定义请求头或静态凭证。添加后用户需要**在「连接」里对 AiToEarn 连接主动发起认证**，在浏览器完成 OAuth 登录，再新建会话验证「列出可用的发布渠道」。

如果当前千问版本没有 OAuth 授权入口，必须报告连接尚不受支持，不能回退到旧鉴权方式。
