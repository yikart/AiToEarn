# AiToEarn MCP 自动连接与 OAuth

AiToEarn MCP 使用 OAuth。中国版服务器为 `aitoearn-cn` 与 `https://aitoearn.cn/api/ai/agent/mcp`，国际版服务器为 `aitoearn` 与 `https://aitoearn.ai/api/ai/agent/mcp`。

会话中没有 AiToEarn 工具、服务返回授权失败，或用户要求安装、重装、切换版本时，由 Codex 完成以下检查和操作，不要把命令交给用户手工执行。没有 shell、Codex CLI 或所需权限时，明确报告受阻环节，不得虚构注册、授权或工具调用。

1. **确认目标版本，不猜测。** 以用户明确选择为准；未明确时，从当前安装包的 `.mcp.json` 和现有 `codex mcp get` 结果交叉确认。仍无法唯一确定时再询问用户。
   对发起生成、发布等操作的会话，先用客户端连接信息核对实际 URL 和 OAuth 状态。只凭工具名前缀无法确认站点。同名旧连接或插件内置连接和独立连接同时启用时，先消除歧义，再调用工具。检查配置时在输出前过滤出连接名、URL 和认证方式，避免传出凭证。
2. **读取原始声明和当前 CLI 帮助。** 读取包内 `.mcp.json`、插件清单和 `codex mcp add --help`，再运行 `codex mcp get <name> --json`。不要从包外复制旧连接或凭证。
3. **按检查结果处理：**
   - 已存在且 server 名、传输方式及 URL（或 stdio 启动配置）正确：直接复用，不删除、不重复注册、不主动重新授权。
   - 不存在：由 Codex 执行 `codex mcp add`。
   - 同名但配置不符：展示差异并取得用户确认后再修正，不得静默覆盖。
   - 更新或重装插件不默认删除现有 MCP。只有用户明确要求清理重装、切换版本，或确认修正错误配置时，才移除对应 AiToEarn 条目，且不得影响其他 MCP 服务。
4. **不限制或擅自转换 MCP 连接类型。** 以包内声明和当前 Codex CLI 官方支持为准：URL 服务使用 `codex mcp add <name> --url <URL>`；stdio 服务使用 `codex mcp add <name> -- <COMMAND> [ARGS...]`，需要时再使用 CLI 支持的 `--env`。当前不支持的类型要如实报告，不得编造参数。AiToEarn 官方服务当前是 URL 服务。
5. **注册后回读验证。** 再次运行 `codex mcp get <name> --json` 和 `codex mcp list`，确认目标 server 实际出现且为 `enabled`。仅看到 `.mcp.json`、插件清单或设置页声明不算注册成功；`enabled` 也不等于已授权或连接成功。
6. **仅在需要时发起 OAuth，由用户主动确认授权。** 登录时必须显式请求 `offline_access,api,mcp`，让授权服务器签发 refresh token；缺少 `offline_access` 时不要假设客户端能自动续期：
   - 已有有效授权不要重复登录。只有服务明确返回未授权、授权过期，或用户主动要求切换账号、切换版本时才重新授权。
   - 中国版运行 `codex mcp login aitoearn-cn --oauth-client-registration dcr --scopes offline_access,api,mcp`，必须保留 `dcr` 和 `offline_access`；国际版运行 `codex mcp login aitoearn --scopes offline_access,api,mcp`，使用默认注册方式。
   - 授权完成后验证工具可用；之后若服务明确返回授权过期或未授权，先重试一次当前调用/重新连接，仍失败时自动重新运行对应 `codex mcp login ... --scopes offline_access,api,mcp`，再要求用户确认授权并重启验证。不要因为一次普通工具错误就重新授权。
   - 如果 `codex mcp add` 已自动进入 OAuth 流程，直接引导用户完成，不重复执行 `login`。
   - 不要请求、保存、打印或配置静态凭证，不要添加旧认证请求头、本地凭证文件或旧连接脚本，也不要记录或转述 OAuth callback 中的 `code`、`state` 等敏感参数。
7. **在新会话验证实际工具。** 当前会话不能动态加载新工具时，要求用户完全退出并重启 Codex，然后在新会话发送「列出可用的发布渠道」。只有工具实际出现并返回渠道列表，才能报告连接完成；空列表也是有效返回，只表示尚未绑定发布渠道。没有 OAuth 入口、授权失败或工具未出现时，明确说明未完成的环节并保留错误信息。

切换版本时，两个版本只保留一个。移除另一版 AiToEarn 条目、注册目标版本并完成目标版本的 OAuth 后，再按上一步验证；不要复用另一版本的授权。
