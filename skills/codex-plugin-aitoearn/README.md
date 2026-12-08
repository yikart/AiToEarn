# AiToEarn — Codex 插件包

此包通过 AiToEarn 的本地插件市场安装到 Codex。插件通过 AiToEarn MCP 提供创作、媒体生产与全平台发布能力。

## 一键安装提示词 / One-click install prompt

中国版：

```text
请给我的 Codex 安装 AiToEarn 中国版。按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，参数用 --client codex --edition cn，从返回的 marketplace_root 安装插件。确认 Codex 已启用 aitoearn-cn 并连接到 https://aitoearn.cn/api/ai/agent/mcp，需要 OAuth 授权时引导我完成，然后列出可用的发布渠道。
```

International:

```text
Install the AiToEarn International edition for my Codex. Run the installer at https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md with --client codex --edition ai and install the plugin from the returned marketplace_root. Verify that Codex has enabled aitoearn at https://aitoearn.ai/api/ai/agent/mcp, guide me through OAuth if needed, then list the available publishing channels.
```

安装成功后，在安装副本的插件根目录运行 `python3 skills/aitoearn/scripts/finish_install.py cn`（国际版用 `ai`）。脚本会查询发布渠道；需要授权时，立即把输出的链接作为可点击链接发给用户并保持进程等待回调，之后再报告渠道查询结果。

安装脚本按提示词中的 `--edition` 准备本地插件。安装后 Codex 自动加载所选站点的 MCP 连接，首次使用时按提示完成 OAuth 授权。

## OAuth MCP 配置与授权

中国站首次授权或遇到续期错误 `invalid_scope` 时，从插件根目录运行 `python3 skills/aitoearn/scripts/login.py cn`，打开输出的中国站链接并确认授权。脚本通过 Codex 退出所选站点的旧登录，确认默认连接已退出，再发起授权。回调后由新的默认 Codex 进程查询发布渠道，成功后输出平台列表。

安装、切换站点、授权与渠道验证见[连接指南](skills/aitoearn/references/mcp-connector.md)。
