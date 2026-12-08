# Codex 安装与连接指南

## 通过 Codex 插件市场安装

从用户安装提示词确定版本：中国版传 `--edition cn`，国际版传 `--edition ai`。沿用已明确的选择；缺少版本或信息冲突时先向用户确认。安装脚本返回 `marketplace_root`、`mcp_name` 和 `mcp_url`。核对该目录内插件的 `mcp.json` 与目标站点一致后再安装。先用 `codex plugin marketplace list` 和 `codex plugin list --json` 查看已有来源、插件版本和启用状态。市场尚未注册时，注册脚本返回的目录。各命令成功后再执行下一条；同名市场路径不同时先按「更新已有安装」更换来源：

```bash
codex plugin marketplace add "<marketplace_root>"
codex plugin add aitoearn@aitoearn
codex plugin list --marketplace aitoearn --json
python3 "<marketplace_root>/skills/codex-plugin-aitoearn/skills/aitoearn/scripts/finish_install.py" <cn或ai>
```

安装成功后，在安装副本的插件根目录运行 `python3 skills/aitoearn/scripts/finish_install.py cn`（国际版用 `ai`）。脚本会查询发布渠道；需要授权时，立即把输出的链接作为可点击链接发给用户并保持进程等待回调，之后再报告渠道查询结果。

没有可用授权入口时请说明受阻环节；自动注册失败时提示“MCP 尚未配置成功，请手动配置”，给出下节中所选站点的实际命令。

如果当前客户端没有这些 CLI 子命令，使用客户端支持的插件市场安装界面。若用户指定从已有本地源码安装，先把仓库的 `.agents/plugins/marketplace.json` 与 `skills/codex-plugin-aitoearn` 按原相对路径复制到本次安装目录。在副本的 `mcp.json` 中仅保留目标站点的一个 `streamable-http` 条目，连接名和 URL 见下节。核对后注册该目录。插件根目录含 `.codex-plugin/plugin.json`，使用单技能安装器会跳过插件市场流程。

## 自动检查并注册 MCP

通过下方检查器核对所选站点的连接与认证方式，再用只读渠道查询验证。通过 CLI 单独配置连接时，只启用一个目标连接；对同一安装停用插件内置的连接，可在插件设置中操作，或在 Codex 配置中按实际插件 ID 设置：

```toml
[plugins."aitoearn@aitoearn".mcp_servers.aitoearn-cn]
enabled = false
```

两版的提示词安装流程均由插件提供目标站点连接。首次安装先验证内置连接；仅在内置连接无法加载且已停用时使用下方独立注册方式。若切换前留有旧版独立连接或插件副本，先处理旧连接再授权。

1. 确定目标版本：中国版使用 server 名 `aitoearn-cn` 与 `https://aitoearn.cn/api/ai/agent/mcp`；国际版使用 `aitoearn` 与 `https://aitoearn.ai/api/ai/agent/mcp`。两个版本只保留一个。
2. 在包内 `skills/aitoearn/` 目录用 Python 3 运行[连接检查器](../scripts/check_connection.py)。中国版用 `python3 scripts/check_connection.py cn`，国际版用 `python3 scripts/check_connection.py ai`。检查器只输出以下状态。原始 MCP 配置可能含认证头或命令参数，避免将其打印到会话或日志中。
   - `oauth_configured`：保留现有授权，调用同一站点的只读渠道查询验收。
   - `missing`：确认没有以其他名称启用的同站点连接后，按下一步注册。
   - `disabled`：告知用户该连接已停用。用户确认启用后，在对应的插件设置或独立连接设置中启用，再运行检查器。
   - `configuration_mismatch` 或 `custom_auth`：分别说明站点或传输不符、存在自定义认证配置。经用户确认后迁移到该站点的 OAuth 连接，再检查。
   - `login_required`：进入下节对应站点的 OAuth 登录流程。
   - `auth_unverified`：连接地址和启用状态匹配，凭据状态未验证。运行安装收尾脚本，由实际渠道查询判断是否需要登录。
   - `unverified`、命令失败或本机缺少 Python 3：通过宿主的 MCP 设置核对站点、启用状态和认证方式。信息不足时报告未验证，保留已有配置。
3. 独立注册前，核对包内 MCP 声明与 `codex mcp add --help` 支持的传输方式。当前两站均使用 URL；确认连接缺失后执行所选站点的命令：

```bash
# 中国版
codex mcp add aitoearn-cn --url https://aitoearn.cn/api/ai/agent/mcp

# 国际版
codex mcp add aitoearn --url https://aitoearn.ai/api/ai/agent/mcp
```

4. 注册后重新运行同一站点的连接检查器，并按返回状态继续授权和渠道验证。

## OAuth MCP 配置与授权

Codex 插件清单 `.codex-plugin/plugin.json` 通过 `mcpServers` 引用包根目录的 `mcp.json`，安装脚本按所选版本写入该安装副本。未经脚本处理的源码目录预设中国版。AiToEarn MCP 资源使用 `mcp` scope，部分 Codex 版本会自动附加 `offline_access`。Codex 可从已启用的插件加载该声明；CLI 中单独添加的连接需按上节回读验证。不要添加自定义请求头、环境变量或本地密钥文件。

OAuth 必须由用户主动授权，但安装器应自动发起登录并打开或提供授权入口，不能让用户自己查找注册命令：

- 中国版：从包内 `skills/aitoearn/` 运行 `python3 scripts/login.py cn`。脚本会重置该站点的旧登录并检查默认连接已退出。把它打印的链接交给用户，保持进程运行直至新的默认 Codex 进程查到渠道。脚本使用官方 Codex app-server 的 DCR、PKCE 和本机回调；授权页显式请求用户同意离线访问，凭据由当前 Codex 配置保存。若客户端缺少所需的 app-server 登录接口，请报告 CLI 版本和失败步骤。
- 国际版：需要授权时运行 `python3 scripts/login.py ai`，使用 Codex 默认注册方式。
- 若安装时已完成授权，先用只读渠道查询验证。若中国站在续期时报 `invalid_scope`，用上面的中国版脚本发起一次带明确同意的新授权。
- 已有有效授权时直接复用；不要仅因更新插件、重启 Codex 或重新安装而重复授权。只有服务明确返回未授权、授权已过期，或用户主动要求切换账号时，才重新发起授权。

桌面版中国站使用同一 Codex 用户配置运行上述脚本。如果执行环境无法更新凭据，使用本机终端执行同一个包内登录脚本。

如果没有 OAuth 授权入口或授权失败，分别报告已验证的注册状态与未完成的授权状态，保留脱敏后的原始错误和退出状态。空请求返回的 HTTP 400 仅能用于确认该次请求收到响应，授权需以实际登录和工具调用为准。

## 切换中国版 / 国际版

两个版本的授权不通用，只保留一个连接。切换版本属于用户明确要求的替换操作：

1. 用目标站点的安装提示词重新准备本地市场，检查返回的连接名、URL 和安装副本。
2. 按下节用目标副本替换原插件。以前手工添加的独立连接需在其设置中停用，确认仅启用目标站点。保留原市场路径以便恢复。
3. 在新会话运行目标站点的连接检查器，按上节完成或复用该站点的 OAuth，再查询发布渠道。

## 更新已有安装

使用脚本返回的本地市场目录。同名市场已经指向该目录时直接安装或更新插件。指向另一目录时，先记录旧来源并核实它是本次要替换的 AiToEarn 专用市场，再依次执行以下命令。含其他插件或归属不明的市场应先与用户确认。

```bash
codex plugin marketplace remove aitoearn
codex plugin marketplace add "<marketplace_root>"
codex plugin add aitoearn@aitoearn
```

每一步成功后再继续。中途失败时，按已完成的步骤恢复旧市场来源、重新安装旧插件并回读连接；报告实际状态。更新后若仍有另一个站点的独立连接启用，先停用旧连接再开始业务操作。

更新后重新运行所选站点的连接检查器，按「自动检查并注册 MCP」处理旧连接。

若显式同意后仍遇到 `invalid_scope`，核对登录和运行工具的站点、Codex 用户配置及凭据存储是否相同，记录脱敏错误。分别报告登录、即时查询和实际续期结果。

## 授权与渠道验证

- 宿主或登录命令给出本次授权链接时，以可点击链接发给用户；由用户在目标站点确认。没有授权入口时，说明卡在哪一步并停止业务调用。
- 页面提示授权码换取令牌失败时，请从同一连接重新发起一次授权，打开新链接。再次失败时记录站点、步骤和脱敏错误；不要索取回调地址、授权码或令牌。刷新令牌失败时单独报告续期错误。
- 完成授权后，在新会话通过所选站点的连接发现并调用只读工具 `list_channel_platforms`，按返回结果列出平台及发布能力。分别报告安装、连接、授权和查询状态。
- 若连接缺失，按上文注册。若已有条目的 URL 为空或全为空白，按配置不符处理，给出所选站点的名称和完整地址。配置不可读时标为未验证。
- 工具发现返回零项时说明“AiToEarn MCP 未返回可用工具”；只缺渠道查询工具时指出缺少的工具。核对站点、启用状态和授权后刷新。查询报错、无响应或缺少预期数据时标明“发布渠道未验证”。
- 渠道查询成功但列表为空，说明该站点本次未返回平台。其他业务查询成功返回空列表时说明具体哪项为空；平台列表不能用于推断已绑定账号数量。
