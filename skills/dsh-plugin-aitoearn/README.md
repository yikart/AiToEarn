# Aitoearn — DeepSeek Harness 插件

自媒体运营增长变现专家。帮你生成文案/图文/短视频，一键分发抖音、快手、小红书、公众号、bilibili、Facebook、TikTok 等海内外平台，覆盖从内容创作、内容发布到内容变现全链路。

## 从 dsh-market 安装

在 [dsh-market](https://dshmarket.com/browse/) 搜索 `aitoearn` 并安装。若客户端尚未显示插件市场，先在「插件 → 添加插件」搜索、安装并启用 `dshmarket`。安装后选择中国版或国际版，完成下方的 OAuth 授权。

## 功能

- **OAuth 2.1 鉴权**：授权码 + PKCE（S256），设备码兜底，令牌自动刷新
- **动态客户端注册**（RFC 7591），也可用 `AITOEARN_OAUTH_CLIENT_ID` 指定已有客户端
- **MCP 连接**：插件自维护 Streamable HTTP 客户端，逐请求注入 Authorization 头，401/403 时强制刷新并重试
- **自动工具同步**：检测到令牌变化后自动重新同步，无需重装
- **13 个子技能**：文案生成、图片创作、视频生成/剪辑、语音转写、多平台发布等

## 目录结构

```
dsh-plugin-aitoearn/
├── package.json              # dsh.bundle，支持子目录或本地安装，不发布 npm
├── cordis.patch.yml          # bundle patch
├── cordis.patch.yml.tpl      # 中国版配置模板
├── 安装提示词.md              # 交给 AI 执行的安装指令
├── locale/                   # 插件管理面板元数据
├── lib/
│   ├── index.js              # 技能提供方 + MCP 生命周期
│   ├── oauth.js              # 发现 / DCR / PKCE / 设备码 / 刷新 / 存储
│   ├── mcp.js                # Streamable HTTP MCP 客户端
│   └── tool-bridge.js        # 工具命名与注册
├── scripts/aitoearn.mjs      # login / status / refresh / logout
├── skills/aitoearn/          # 技能与子技能
└── registry/data/plugins/    # awesome-dsh-plugin 收录条目
```

## 更新已有安装

通过插件市场更新 AiToEarn。同版本、同地址且有效的 OAuth 授权可以复用。

## OAuth 授权

登录前请用户自己选择版本。两个版本的授权不能混用。

| 版本 | 地址 | 登录参数 |
| --- | --- | --- |
| 中国版 | `https://aitoearn.cn/api/ai/agent/mcp` | 不加参数，或 `--site cn` |
| 国际版 | `https://aitoearn.ai/api/ai/agent/mcp` | `--site ai` |

未指定版本时默认中国版。

市场安装后，用装进该 profile 的命令。`<profile>` 与安装时的 `--profile` 相同，`dsh web` 一般是 `web`：

```bash
# 中国版
~/.dsh/profiles/<profile>/node_modules/.bin/aitoearn login

# 国际版
~/.dsh/profiles/<profile>/node_modules/.bin/aitoearn login --site ai
```

令牌写入 `~/.aitoearn/oauth.json`（0600），内容不会打印。其他命令：`status`、`refresh`、`logout`。

### 环境变量

| 变量 | 用途 |
|---|---|
| `AITOEARN_OAUTH_STORE` | 令牌文件路径，默认 `~/.aitoearn/oauth.json` |
| `AITOEARN_OAUTH_ISSUER` | 授权服务器 issuer |
| `AITOEARN_OAUTH_AUTHORIZE_URL` | 授权端点（覆盖自动发现） |
| `AITOEARN_OAUTH_TOKEN_URL` | 令牌端点（覆盖自动发现） |
| `AITOEARN_OAUTH_REGISTRATION_URL` | 动态客户端注册端点 |
| `AITOEARN_OAUTH_DEVICE_AUTHORIZATION_URL` | 设备码端点 |
| `AITOEARN_OAUTH_CLIENT_ID` / `_CLIENT_SECRET` | 使用已有客户端 |
| `AITOEARN_OAUTH_SCOPE` | 授权 scope |
| `AITOEARN_OAUTH_CALLBACK_PORT` | 本地回调固定端口，默认随机 |
| `AITOEARN_OAUTH_OPEN_BROWSER=0` | 不自动打开浏览器 |
| `AITOEARN_MCP_URL` | 覆盖 MCP 端点 |

## 切换中国版 / 国际版

两个版本的授权不通用。切换步骤：

1. 清除当前授权：`aitoearn logout`（手工安装为 `node ~/.dsh/plugins/dsh-plugin-aitoearn/scripts/aitoearn.mjs logout`）；
2. 重新登录目标版本完成 OAuth 授权：中国版（`https://aitoearn.cn/api/ai/agent/mcp`）用 `aitoearn login`（或不加参数 / `--site cn`）；国际版（`https://aitoearn.ai/api/ai/agent/mcp`）用 `aitoearn login --site ai`；
3. 如需长期固定版本，把 `cordis.patch.yml` 中的 `site` 改为 `cn` 或 `ai`；
4. 新开会话发送「列出可用的发布渠道」验证。

## 验证

```bash
node scripts/aitoearn.mjs status
npm pack --dry-run
```

`npm pack --dry-run` 应包含 `lib/`、`scripts/`、`skills/`、`locale/`、`cordis.patch.yml`、`安装提示词.md` 与 `registry/`。

## 卸载

删除 `~/.dsh/plugins/dsh-plugin-aitoearn`、profile 里的依赖 / bundles 条目与符号链接。
如需清除授权：`aitoearn logout`。
