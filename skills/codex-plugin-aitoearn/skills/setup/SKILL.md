---
name: aitoearn-setup
description: 安装 AiToEarn Codex 插件后，完成所选站点的 OAuth 授权并验证发布渠道。
---

读取安装副本的 `mcp.json` 确认站点。安装成功后，在安装副本的插件根目录运行 `python3 skills/aitoearn/scripts/finish_install.py cn`（国际版用 `ai`）。脚本会查询发布渠道；需要授权时，立即把输出的链接作为可点击链接发给用户并保持进程等待回调，之后再报告渠道查询结果。
