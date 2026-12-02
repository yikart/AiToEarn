# AiToEarn — Trae 技能包

本包包含 Trae 技能和无静态凭证的 `mcp.json`。中国版 MCP 地址是 `https://aitoearn.cn/api/ai/agent/mcp`；国际版为 `https://aitoearn.ai/api/ai/agent/mcp`。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 Trae 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client trae --edition cn。
按包内 README 和安装指令，直接用脚本返回的本地包完成安装与 OAuth。
最后用「列出可用的发布渠道」验证。
```

International:

```text
Install AiToEarn for Trae (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client trae --edition ai.
Install from the local package returned by the script. Follow its README and instructions for OAuth.
Verify by listing my available publishing channels.
```

## 重要：Trae 不会自动加载技能包里的 mcp.json

Trae 官方的技能目录（`~/.trae-cn/skills/`、`<项目>/.trae/skills/`）只识别 `SKILL.md` 及其资源文件，**不会读取技能包内的 `mcp.json`**。MCP Server 只能通过以下官方方式之一配置（三选一）。

另外注意：Trae 真正加载的全局配置文件是**用户数据目录下的 `mcp.json`**（macOS 为 `~/Library/Application Support/Trae CN/User/mcp.json`；Windows/Linux 为 Trae 用户数据目录下的 `User/mcp.json`），**不是** `~/.trae-cn/mcp.json`。写到后者不会生效，也不会出现在 设置 > MCP 列表中。

### 方式一：一键安装链接（推荐）

把下面的链接粘贴到浏览器地址栏并回车，确认打开 TRAE，在弹出的「手动配置」窗口中确认即可：

中国版（aitoearn-cn）：

```
trae-cn://trae.ai-ide/mcp-import?type=http&name=aitoearn-cn&config=eyJ1cmwiOiJodHRwczovL2FpdG9lYXJuLmNuL2FwaS9haS9hZ2VudC9tY3AifQ%3D%3D
```

国际版（aitoearn）：

```
trae-cn://trae.ai-ide/mcp-import?type=http&name=aitoearn&config=eyJ1cmwiOiJodHRwczovL2FpdG9lYXJuLmFpL2FwaS9haS9hZ2VudC9tY3AifQ%3D%3D
```

链接格式来自 Trae 官方文档「MCP Server 安装链接」；`config` 为 `{"url":"..."}` 的 Base64 编码，不含任何凭证。国际版客户端是否注册同一 schema 未验证；如链接无法唤起，请用方式二。

### 方式二：手动添加 / 直接写全局配置（全局生效）

前往 **设置 > MCP > 添加 > 手动添加**，粘贴本包 `mcp.json` 中 `mcpServers` 的对应条目（中国版 `aitoearn-cn` 或国际版 `aitoearn`），点击确认。

也可以由 AI 或脚本直接编辑上面的全局 `mcp.json`，在 `mcpServers` 中加入同一条目；写入后必须**完全退出并重启 Trae**，并以 **设置 > MCP** 列表出现该条目为准——只看到文件内容写对不算成功。

两种方式都不得添加请求头、环境变量或本地密钥文件。

### 方式三：项目级配置（仅当前项目生效）

在项目根目录创建 `.trae/mcp.json`，内容为本包的 `mcp.json`；并在 **设置 > MCP** 中打开「启用项目级 MCP」开关（界面说明为「允许自动从项目根目录下的 .trae/mcp.json 中加载 MCP 配置」），确认项目目录已信任。Trae 会在需要时自动从该文件加载。

## 完成 OAuth 认证

配置完成后重启 Trae，用户需要**到 MCP 设置/连接管理页对 AiToEarn 连接主动发起认证**，在浏览器完成 OAuth 授权。服务端已改为仅支持 OAuth，不再支持 API Key。

注意：Trae CN 自 v3.3.51（2026-04-14）起支持完整的 MCP OAuth 授权流程（官方更新日志），请使用该版本或更高版本。服务端已按 MCP 授权规范提供 401 + WWW-Authenticate、OAuth discovery 和动态客户端注册（DCR），并已用 Trae 的注册报文实测 DCR 成功。若授权仍未完成，必须报告 MCP 连接未完成；不要使用旧的静态鉴权方案。完成授权后，新对话发送「列出可用的发布渠道」验证。

## 切换中国版 / 国际版

两个版本的授权不通用，只保留一个连接。切换步骤：

1. 在 **设置 > MCP** 中删除当前 AiToEarn 条目（`aitoearn-cn` 或 `aitoearn`）；
2. 按目标版本重新添加（上文三种方式任选）：中国版 `aitoearn-cn` + `https://aitoearn.cn/api/ai/agent/mcp`；国际版 `aitoearn` + `https://aitoearn.ai/api/ai/agent/mcp`；
3. 完全退出并重启 Trae，在 **设置 > MCP** 对新连接**主动发起认证**，完成 OAuth 登录；
4. 发送「列出可用的发布渠道」验证。

## 更新已有安装

更新前先准备新版包并保留可恢复的旧版。检查现有 AiToEarn 连接，版本与 URL 匹配且授权有效时直接复用。旧连接使用静态认证或旧地址时，只迁移对应的 AiToEarn 条目，并按目标版本完成 OAuth。排查连接时只记录名称、URL、认证头是否存在及脱敏错误。

只有缺少可复用连接时，才按上面三种方式之一配置 MCP 并完成 OAuth 认证。
