# AiToEarn — Codex 插件包

在 Codex 中使用 AiToEarn 创作文案、生成图片和视频，并发布到多个平台。

## 从官方插件市场安装

1. 打开 Codex 的「插件」（Plugins），在[官方插件市场](https://chatgpt.com/plugins)搜索 `AiToEarn`，打开插件详情页并点击安装。无需运行安装命令。
2. 插件默认连接中国版（`aitoearn.cn`）。如果使用 `aitoearn.ai`，请先[切换到国际版](../../README.md#切换中国版和国际版)。确认站点后按提示完成 OAuth 授权。两站需要分别授权。
3. 新建对话，发送「请用 AiToEarn 列出可用的发布渠道」。返回的平台列表可以验证连接，已绑定的账号需要另行查询。

## Install from the official plugin directory

1. Open **Plugins** in Codex, search the [official plugin directory](https://chatgpt.com/plugins) for `AiToEarn`, and install it from the plugin page. No terminal commands are needed.
2. The plugin connects to China (`aitoearn.cn`) by default. If you use `aitoearn.ai`, [switch to the International edition](../../README_EN.md#switch-between-china-and-international-editions) first. Each site requires separate OAuth authorization.
3. Start a new chat and ask “Use AiToEarn to list the available publishing channels” to verify the connection.

## 连接排查

如果没有返回发布渠道，或授权时遇到 `invalid_scope`，请按[连接指南](skills/aitoearn/references/mcp-connector.md)检查当前站点和 OAuth 授权。
