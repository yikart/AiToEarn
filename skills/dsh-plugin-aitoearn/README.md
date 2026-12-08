# Aitoearn — DeepSeek Harness 插件

自媒体运营增长变现专家。帮你生成文案/图文/短视频，一键分发抖音、快手、小红书、公众号、bilibili、Facebook、TikTok 等海内外平台，覆盖从内容创作、内容发布到内容变现全链路。

## 从 dsh-market 安装

在 [dsh-market](https://dshmarket.com/browse/) 搜索 `aitoearn` 并安装。若客户端尚未显示插件市场，先在「插件 → 添加插件」搜索、安装并启用 `dshmarket`。安装后选择中国版或国际版，完成下方的 OAuth 授权。

可复制到 Harness 对话：

```text
请按 DeepSeek Harness 的插件市场流程安装 AiToEarn，并按包内连接指南引导我授权和验证发布渠道。
```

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

本地包安装、更新、按 profile 登录和验证发布渠道见[连接指南](skills/aitoearn/references/mcp-connector.md)。

## 检查本地包

```bash
node scripts/aitoearn.mjs status
npm pack --dry-run
```

`npm pack --dry-run` 应包含 `lib/`、`scripts/`、`skills/`、`locale/`、`cordis.patch.yml`、`安装提示词.md` 与 `registry/`。

## 卸载

删除 `~/.dsh/plugins/dsh-plugin-aitoearn`、profile 里的依赖 / bundles 条目与符号链接。
如需清除授权：`aitoearn logout`。
