# DeepSeek Harness 安装与连接指南

## 市场或本地安装

已有 dshmarket 时，在「插件 → 插件市场」搜索 `aitoearn` 安装；缺少市场时先在 Harness 对话中发送“帮我安装并启用 npm 插件 dshmarket”。市场已安装的插件直接检查当前 profile 的授权。

本地包安装到使用的 profile，以下以 `desktop` 为例。写入前先取得宿主权限并保留可恢复的旧包。

1. 把脚本返回的 `package_dir` 复制到 `~/.dsh/plugins/dsh-plugin-aitoearn`（若已存在先备份再覆盖）。
2. 编辑 `~/.dsh/profiles/desktop/package.json`：
   - 在 `dependencies` 里加
     `"dsh-plugin-aitoearn": "file:/实际主目录/.dsh/plugins/dsh-plugin-aitoearn"`（写入前替换为本机绝对路径）
   - 在 `dsh.profile.bundles` 数组里追加 `"dsh-plugin-aitoearn"`
   - 若文件不存在，先创建最小骨架（name: dsh-profile-desktop, private: true,
     dependencies: {}, dsh.profile.bundles 含 @deepseek-ai/dsh-base 与 @deepseek-ai/dsh-web-app）。
   - 如果之前装过旧版 `dsh-plugin-aitoearn`，保留或移除都可以；两者同时存在时
     请确认没有重复的 `serverName: aitoearn` 冲突，必要时先移除旧插件条目。
3. 执行：
   `mkdir -p ~/.dsh/profiles/desktop/node_modules && ln -sfn ~/.dsh/plugins/dsh-plugin-aitoearn ~/.dsh/profiles/desktop/node_modules/dsh-plugin-aitoearn`
4. 将包内 `cordis.patch.yml` 的条目合并到当前 profile 的同名文件（不存在时创建，已有相同 id 时复用）。默认保留 `site: cn`。国际版把 `site` 改成 `ai`。

## 连接方式

- 插件加载 `cordis.patch.yml` 后，用配置里的 `url` 连接 MCP 端点：
  - 中国版（默认）：`https://aitoearn.cn/api/ai/agent/mcp`
  - 国际版：`https://aitoearn.ai/api/ai/agent/mcp`
- 每次请求前从 `~/.aitoearn/oauth.json` 取访问令牌并加 `Authorization: Bearer`；
  令牌临近过期时自动用刷新令牌续期，收到 401/403 时强制刷新并重试一次。
  插件的登录脚本默认请求 `mcp offline_access`。
- 默认授权中国版。国际版在 `cordis.patch.yml` 写 `site: ai`，或登录时加 `--site ai`。中国版与国际版的授权不通用。

## OAuth 授权

```bash
# 市场安装：<profile> 与 dsh plugin --profile 相同，dsh web 一般是 web
~/.dsh/profiles/<profile>/node_modules/.bin/aitoearn login

# 手工复制到 ~/.dsh/plugins 时
node ~/.dsh/plugins/dsh-plugin-aitoearn/scripts/aitoearn.mjs login
```

登录默认打开 https://aitoearn.cn 。国际版加 `--site ai`，打开 https://aitoearn.ai 。

脚本按以下顺序工作：

1. 通过 MCP 端点的 `/.well-known/oauth-protected-resource` 与授权服务器的
   `/.well-known/oauth-authorization-server` 自动发现端点。
2. 优先使用设备码流程（`device_authorization_endpoint`）；否则在本地
   `127.0.0.1` 起回调服务，走授权码 + PKCE（S256）。
3. 需要时用动态客户端注册（RFC 7591）获取 public client；也可用
   `AITOEARN_OAUTH_CLIENT_ID` 指定已有客户端。
4. 令牌写入 `~/.aitoearn/oauth.json`（chmod 600），并立即调用一次
   `tools/list` 验证。

其他子命令：

```bash
~/.dsh/profiles/<profile>/node_modules/.bin/aitoearn status
~/.dsh/profiles/<profile>/node_modules/.bin/aitoearn refresh
~/.dsh/profiles/<profile>/node_modules/.bin/aitoearn logout
```

## 无 OAuth 元数据时

如果自动发现未返回授权服务器，可用环境变量显式指定端点：

```bash
AITOEARN_OAUTH_ISSUER=https://your-issuer.example.com \
AITOEARN_OAUTH_AUTHORIZE_URL=https://your-issuer.example.com/oauth/authorize \
AITOEARN_OAUTH_TOKEN_URL=https://your-issuer.example.com/oauth/token \
AITOEARN_OAUTH_REGISTRATION_URL=https://your-issuer.example.com/oauth/register \
AITOEARN_OAUTH_CLIENT_ID=your-public-client \
~/.dsh/profiles/<profile>/node_modules/.bin/aitoearn login
```

支持的环境变量：`AITOEARN_OAUTH_STORE`、`AITOEARN_OAUTH_ISSUER`、
`AITOEARN_OAUTH_AUTHORIZE_URL`、`AITOEARN_OAUTH_TOKEN_URL`、
`AITOEARN_OAUTH_REGISTRATION_URL`、`AITOEARN_OAUTH_DEVICE_AUTHORIZATION_URL`、
`AITOEARN_OAUTH_CLIENT_ID`、`AITOEARN_OAUTH_CLIENT_SECRET`、
`AITOEARN_OAUTH_SCOPE`、`AITOEARN_OAUTH_CALLBACK_PORT`、
`AITOEARN_OAUTH_OPEN_BROWSER=0`、`AITOEARN_MCP_URL`。

## 故障排查

- 会话里看不到 aitoearn 工具：先运行 `status` 确认已授权，再新开一个会话；
  插件也会在检测到 `oauth.json` 变化后自动重新同步工具。
- 调用返回 `-32001`：令牌缺失或过期。运行 `login` 重新授权；不要手工编辑令牌文件。
- 缺少个别工具时先核对站点和已发现的工具；401 时按状态重新授权，403 时检查权限。中国版用 aitoearn.cn 账号，国际版加 `--site ai` 后用 aitoearn.ai 账号。两个版本的授权不能混用。
- 授权脚本报“未发现 OAuth 授权服务器”：按上一节显式指定端点，或联系部署方开启 OAuth。

配置未加载时，提示“MCP 尚未配置成功，请手动配置”，核对同一 profile 的 patch、site 和 URL；完全退出并重启 Harness，再运行该 profile 的 status。浏览器授权或设备码登录时，把本次验证链接和需要输入的用户码交给用户。

## 切换站点

两个版本的授权不通用。切换步骤：

1. 清除当前授权：`aitoearn logout`（手工安装为 `node ~/.dsh/plugins/dsh-plugin-aitoearn/scripts/aitoearn.mjs logout`）；
2. 重新登录目标版本完成 OAuth 授权：中国版（`https://aitoearn.cn/api/ai/agent/mcp`）用 `aitoearn login`（或不加参数 / `--site cn`）；国际版（`https://aitoearn.ai/api/ai/agent/mcp`）用 `aitoearn login --site ai`；
3. 如需长期固定版本，把 `cordis.patch.yml` 中的 `site` 改为 `cn` 或 `ai`；
4. 新开会话发送「列出可用的发布渠道」验证。

## 授权与渠道验证

- 宿主或登录命令给出本次授权链接时，以可点击链接发给用户；由用户在目标站点确认。没有授权入口时，说明卡在哪一步并停止业务调用。
- 页面提示授权码换取令牌失败时，请从同一连接重新发起一次授权，打开新链接。再次失败时记录站点、步骤和脱敏错误；不要索取回调地址、授权码或令牌。刷新令牌失败时单独报告续期错误。
- 完成授权后，在新会话通过所选站点的连接发现并调用只读工具 `list_channel_platforms`，按返回结果列出平台及发布能力。分别报告安装、连接、授权和查询状态。
- 若连接列表为空、找不到条目、URL 为空或全为空白，提示用户按上文手动配置，给出所选站点的名称和完整地址。配置不可读时标为未验证。
- 工具发现返回零项时说明“AiToEarn MCP 未返回可用工具”；只缺渠道查询工具时指出缺少的工具。核对站点、启用状态和授权后刷新。查询报错、无响应或缺少预期数据时标明“发布渠道未验证”。
- 渠道查询成功但列表为空，说明该站点本次未返回平台。其他业务查询成功返回空列表时说明具体哪项为空；平台列表不能用于推断已绑定账号数量。
