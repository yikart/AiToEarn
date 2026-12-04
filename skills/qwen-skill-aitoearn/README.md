# AiToEarn — 千问技能包

本技能通过 OAuth 连接 AiToEarn MCP。中国版连接 `https://aitoearn.cn/api/ai/agent/mcp`，国际版连接 `https://aitoearn.ai/api/ai/agent/mcp`。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 千问 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client qwen --edition cn。
用脚本返回的本地包安装技能，然后告诉我如何在千问中手动添加中国版连接器并授权。
我完成配置后，再在新任务验证「列出可用的发布渠道」。
```

International:

```text
Install AiToEarn for 千问 (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client qwen --edition ai.
Install the skill from the returned package and show me how to add and authorize the international connector manually in Qianwen.
After I finish setup, verify the connection by listing my publishing channels in a new task.
```

## 手动添加连接器

安装技能后，打开「工作 → 连接 → ＋ 添加 → 手动填写配置」，选择 Streamable HTTP，名称填 AiToEarn，地址填上方对应站点的 URL，Headers 留空，点击「添加」。已有同站点条目可直接复用。切换站点时核对目标地址和授权状态。[授权与验证步骤](aitoearn/references/mcp-connector.md)
