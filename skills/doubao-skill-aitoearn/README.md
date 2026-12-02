# AiToEarn — 豆包技能包

本包为豆包提供 AiToEarn 的内容运营技能。AiToEarn MCP 使用 OAuth：中国版 `https://aitoearn.cn/api/ai/agent/mcp`，国际版 `https://aitoearn.ai/api/ai/agent/mcp`。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 豆包 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client doubao --edition cn。
按包内 README 和安装指令，直接用脚本返回的本地包完成安装与 OAuth。
最后用「列出可用的发布渠道」验证。
```

International:

```text
Install AiToEarn for 豆包 (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client doubao --edition ai.
Install from the local package returned by the script. Follow its README and instructions for OAuth.
Verify by listing my available publishing channels.
```

## 切换中国版 / 国际版

两个版本的授权不通用，只保留一个连接器。切换步骤：

1. 在豆包中删除当前 AiToEarn 连接器，重新手动新增连接器，只填名称、传输方式与目标版本 URL：中国版 `https://aitoearn.cn/api/ai/agent/mcp`；国际版 `https://aitoearn.ai/api/ai/agent/mcp`；
2. 在新连接器上**主动点击连接/授权**，在浏览器完成 OAuth 登录；
3. 重启并新开对话，发送「列出可用的发布渠道」验证。

## 更新已有安装

更新前先准备新版包并保留可恢复的旧版。检查现有 AiToEarn 连接，版本与 URL 匹配且授权有效时直接复用。旧连接使用静态认证或旧地址时，只迁移对应的 AiToEarn 条目，并按目标版本完成 OAuth。排查连接时只记录名称、URL、认证头是否存在及脱敏错误。

## 手动新增连接器

导入本技能包后，如果没有可复用的连接，用户需要在豆包内**手动新增自定义 MCP 连接器**；技能包不会自动创建连接器。连接器只填写名称、传输方式与对应 URL，不添加自定义认证请求头。连接器创建后不会自动完成授权：用户需要**在该连接器上主动点击连接/授权**，在浏览器完成 OAuth 登录，重启并新开对话发送「列出可用的发布渠道」验证。

如果豆包当前不提供 OAuth 授权入口，必须报告无法完成 MCP 连接；不得使用旧的静态鉴权方式。
