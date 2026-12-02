# AiToEarn — 千问办公插件包

本包包含千问办公插件与不含静态凭证的 `paste-config.json`。中国版使用 `https://aitoearn.cn/api/ai/agent/mcp`，国际版使用 `https://aitoearn.ai/api/ai/agent/mcp`。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 千问办公 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client qwenwork --edition cn。
按包内 README 和安装指令，直接用脚本返回的本地包完成安装与 OAuth。
最后用「列出可用的发布渠道」验证。
```

International:

```text
Install AiToEarn for 千问办公 (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client qwenwork --edition ai.
Install from the local package returned by the script. Follow its README and instructions for OAuth.
Verify by listing my available publishing channels.
```

## 切换中国版 / 国际版

两个版本的授权不通用，只保留一个连接器。切换步骤：

1. 在「扩展 → 连接器」删除当前 AiToEarn 连接器，按目标版本重新导入配置：中国版 `https://aitoearn.cn/api/ai/agent/mcp`；国际版 `https://aitoearn.ai/api/ai/agent/mcp`；
2. 对新连接器**主动发起认证**，在浏览器完成 OAuth 登录；
3. 新建任务发送「列出可用的发布渠道」验证。

## 更新已有安装

更新前先准备新版包并保留可恢复的旧版。检查现有 AiToEarn 连接，版本与 URL 匹配且授权有效时直接复用。旧连接使用静态认证或旧地址时，只迁移对应的 AiToEarn 条目，并按目标版本完成 OAuth。排查连接时只记录名称、URL、认证头是否存在及脱敏错误。

导入连接器配置后，用户需要**到「扩展 → 连接器」对 AiToEarn 连接器主动发起认证**，在浏览器完成 OAuth 登录。连接器配置不得包含认证请求头、环境变量或本地密钥文件。重启后新建任务，发送「列出可用的发布渠道」验证。

如果导入后没有 OAuth 授权入口，报告当前环境无法完成 AiToEarn OAuth 连接；不要使用旧的静态鉴权配置。
