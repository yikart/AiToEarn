# AiToEarn — Codex 插件包

这是可直接上架或本地安装的 Codex 插件包。插件通过 AiToEarn MCP 提供创作、媒体生产与全平台发布能力。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 Codex 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client codex --edition cn。
Codex 使用脚本返回的 marketplace_root 注册本地市场。
按包内 README 和安装指令，直接用脚本返回的本地包完成安装与 OAuth。
最后用「列出可用的发布渠道」验证。
```

International:

```text
Install AiToEarn for Codex (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client codex --edition ai.
For Codex, register the local marketplace returned as marketplace_root.
Install from the local package returned by the script. Follow its README and instructions for OAuth.
Verify by listing my available publishing channels.
```

## 通过 Codex 插件市场安装

安装脚本返回 `marketplace_root`。先用 `codex plugin marketplace list` 和 `codex plugin list --json` 查看已有来源、插件版本和启用状态。注册脚本准备的本地插件市场并安装：

```bash
codex plugin marketplace add "<marketplace_root>"
codex plugin add aitoearn@aitoearn
codex plugin list --marketplace aitoearn --json
```

已注册同名市场且路径不同的情况，按「更新已有安装」并行准备新版并验收。

如果当前客户端没有这些 CLI 子命令，使用客户端支持的插件市场安装界面。市场注册也可使用本地目录，保留仓库根目录下的 `.agents/plugins/marketplace.json` 与 `skills/codex-plugin-aitoearn` 的相对位置。插件根目录含 `.codex-plugin/plugin.json`，使用单技能安装器会跳过插件市场流程。

## 自动检查并注册 MCP

先检查插件自带的 MCP 是否已连接并能调用目标版本的工具。若可用，直接复用。通过 CLI 单独配置连接时，只启用一个目标连接；对同一安装停用插件内置的连接，可在插件设置中操作，或在 Codex 配置中按实际插件 ID 设置：

```toml
[plugins."aitoearn@aitoearn".mcp_servers.aitoearn-cn]
enabled = false
```

使用国际版时，停用预设的中国版连接，再按以下步骤配置国际版独立连接。安装源和服务版本独立选择。

1. 确定目标版本：中国版使用 server 名 `aitoearn-cn` 与 `https://aitoearn.cn/api/ai/agent/mcp`；国际版使用 `aitoearn` 与 `https://aitoearn.ai/api/ai/agent/mcp`。两个版本只保留一个。
2. 先运行 `codex mcp get <name> --json`：
   - 已存在且 server 名、传输方式及 URL（或 stdio 启动配置）符合目标：直接复用，不删除、不重复注册、不主动重新授权；
   - 不存在：由安装器自动执行 `codex mcp add`；
   - 同名但配置不符：先展示差异并取得用户确认，再修正，不得静默覆盖。
3. 不把连接类型写死。先读取包内 `.mcp.json` 和当前 `codex mcp add --help`，按服务的实际声明注册：URL 服务使用 `codex mcp add <name> --url <URL>`；stdio 服务使用 `codex mcp add <name> -- <COMMAND> [ARGS...]`，需要时再使用 CLI 支持的 `--env`。不得把 stdio 擅自改成 URL，也不得把 URL 服务擅自改成 stdio；遇到当前 Codex 不支持的传输方式，如实报告，不猜测配置字段。
4. AiToEarn 官方服务当前使用 URL 连接，缺失时的注册命令为：

```bash
# 中国版
codex mcp add aitoearn-cn --url https://aitoearn.cn/api/ai/agent/mcp

# 国际版
codex mcp add aitoearn --url https://aitoearn.ai/api/ai/agent/mcp
```

5. 注册后必须再次运行 `codex mcp get <name> --json` 和 `codex mcp list`，确认目标 server 已出现且为 `enabled`。只看到插件声明或配置文件，不等于注册成功。

## OAuth MCP 配置与授权

包内同时提供 Agent Plugins 1.0 的 `mcp.json` 和 Codex 原生清单引用的 `.mcp.json`，都预设中国版且只声明连接地址。AiToEarn MCP 资源使用 `mcp` scope，申请续期时同时请求 `offline_access`。Codex 可从已启用的插件加载该声明；CLI 中单独添加的连接需按上节回读验证。国际版使用上节配置的独立连接。不要添加自定义请求头、环境变量或本地密钥文件。

OAuth 必须由用户主动授权，但安装器应自动发起登录并打开或提供授权入口，不能让用户自己查找注册命令：

- 中国版：需要授权时运行 `codex mcp login aitoearn-cn --oauth-client-registration dcr --scopes offline_access,mcp`。`dcr` 必须保留，因为默认 CIMD 方式要求服务端访问 chatgpt.com 的客户端元数据，中国版部署环境无法访问该域名；DCR 由服务端直接签发 client_id。`offline_access` 必须保留，用于获取 refresh token。
- 国际版：需要授权时运行 `codex mcp login aitoearn --scopes offline_access,mcp`，使用默认注册方式，无需 DCR；显式请求 `offline_access` 才能获取 refresh token。
- 如果 `codex mcp add` 已自动进入 OAuth 流程，直接引导用户完成该流程，不重复执行 `login`。
- 已有有效授权时直接复用；不要仅因更新插件、重启 Codex 或重新安装而重复授权。只有服务明确返回未授权、授权已过期，或用户主动要求切换账号时，才重新发起授权。

桌面版可在 设置 → 插件 → MCP 中完成授权；中国版的 OAuth 客户端注册方式选择「动态客户端注册 (DCR)」，国际版使用默认方式。这里只用于授权，不要求用户手工选择 MCP 传输类型或填写启动命令。

如果没有 OAuth 授权入口或授权失败，分别报告已验证的注册状态与未完成的授权状态，保留脱敏后的原始错误和退出状态。空请求返回的 HTTP 400 仅能用于确认该次请求收到响应，授权需以实际登录和工具调用为准。

## 切换中国版 / 国际版

两个版本的授权不通用，只保留一个连接。切换版本属于用户明确要求的替换操作：

1. 停用当前版本的内置连接，或用 `codex mcp remove aitoearn-cn`（国际版为 `aitoearn`）移除其独立连接。
2. 按「自动检查并注册 MCP」注册目标版本；
3. 按「OAuth MCP 配置与授权」完成目标版本的授权；
4. 运行 `codex mcp list` 确认目标 server 为 `enabled`，完全退出并重启 Codex，再发送「列出可用的发布渠道」验证。

## 更新已有安装

若现有来源是可访问的 Git 市场，用 `codex plugin marketplace upgrade <市场名>` 刷新该来源，再通过 Codex 的插件安装流程更新。覆盖同一个插件 ID 前，保留一份可在本地市场重新安装的旧版包。旧本地市场（如 `aitoearn-local`）可保留并并行准备新来源。验收时只启用要测试的插件，新版验证失败时恢复旧版。

如果已配置的 `aitoearn` 市场指向其他来源，Codex 会拒绝同名注册。为并行验收，可保留安装脚本新准备的本地目录，把**该目录的副本**中 `.agents/plugins/marketplace.json` 的市场名改为未使用的名称（如 `aitoearn-atomgit`），保留插件条目的名称和相对路径，再用 `codex plugin marketplace add <本地目录>` 注册并安装。旧市场和旧插件仍可用于回滚。

先通过 `codex mcp get` 检查并复用匹配的独立连接。旧配置的检查结果只记录连接名、连接地址和是否存在认证头，避免打印或复制静态凭证。

## 验证安装

用 `codex plugin list --json` 或插件界面确认目标插件的版本和启用状态。完全退出并重启 Codex，在新会话中发送「列出可用的发布渠道」。工具从目标版本返回渠道列表（可以为空）后，才报告安装与连接完成。分别记录插件版本与启用状态、MCP 连接、OAuth 授权和渠道验证结果。
