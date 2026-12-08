# AiToEarn — Claude Code 插件包

这是面向 Claude Code 的自包含插件包，包含入口技能与子技能。AiToEarn MCP 使用 OAuth 鉴权，不使用静态凭证。

Use AiToEarn to draft posts, generate images and videos, and publish to connected social accounts. Choose the China or international site during installation and authorize that site in Claude Code. After authorization, ask Claude to list the available publishing channels before starting a publishing task.

## 一键安装提示词 / One-click install prompt

中国版：

```text
请按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 用参数 --client claude-code --edition cn 为 Claude Code 安装 AiToEarn（aitoearn.cn），并按包内连接指南引导我授权和验证发布渠道。
```

International:

```text
Follow https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md with --client claude-code --edition ai to install AiToEarn (aitoearn.ai) for Claude Code, then follow the bundled guide to authorize the connection and verify the publishing channels.
```

安装、切换站点、授权与渠道验证见[连接指南](skills/aitoearn/references/mcp-connector.md)。
