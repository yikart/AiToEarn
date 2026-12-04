# AiToEarn — 千问技能包

本技能通过 OAuth 连接 AiToEarn MCP。中国版连接 `https://aitoearn.cn/api/ai/agent/mcp`，国际版连接 `https://aitoearn.ai/api/ai/agent/mcp`。

## 一键安装提示词 / One-click install prompt

中国版：

```text
帮我安装 千问 的 AiToEarn（中国版 aitoearn.cn）。
打开官方安装脚本页 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
将其中唯一的 Python 代码块原样保存为 .py 文件。
用本机 Python 3 执行该脚本，参数为 --client qwen --edition cn。
按包内 README 和安装指令，直接用脚本返回的本地包完成安装与 OAuth。
最后用「列出可用的发布渠道」验证。
```

International:

```text
Install AiToEarn for 千问 (International, aitoearn.ai).
Open the official installer script page https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md
Save its only Python code block unchanged as a .py file.
Run it with local Python 3 and arguments --client qwen --edition ai.
Install from the local package returned by the script. Follow its README and instructions for OAuth.
Verify by listing my available publishing channels.
```

## 安装、修复与切换站点

执行包内[安装指令](安装提示词.md)。千问桌面将技能和连接器分开管理。安装技能后，继续在「工作 → 连接」导入当前站点的托管 OAuth 配置，并在「已连接的」核对条目。[连接器配置与验证步骤](aitoearn/references/mcp-connector.md)

切换站点时先确认目标站点，按其注册信息建立连接并验证渠道查询。仅在确认目标连接可用后处理原站点的 AiToEarn 条目。
