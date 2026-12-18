<div align="center">

<h1>
  <a href="https://aitoearn.ai"><img src="project/aitoearn-web/public/logo.png" width="40" height="40" align="absmiddle" alt="AitoEarn"></a>&nbsp;<a href="https://aitoearn.ai">AitoEarn：#1 开源内容营销AI agent</a>
</h1>

<a href="https://github.com/yikart/AiToEarn/stargazers"><img src="https://img.shields.io/github/stars/yikart/AiToEarn?style=for-the-badge&amp;label=Stars&amp;logo=github&amp;logoColor=white&amp;labelColor=24292F&amp;color=FFD45C" width="236" height="52" align="absmiddle" alt="GitHub Stars"></a>
&nbsp;
<a href="https://trendshift.io/repositories/20785"><img src="https://trendshift.io/api/badge/repositories/20785" width="236" height="52" align="absmiddle" alt="Trendshift"></a>

[![MIT License](https://img.shields.io/badge/License-MIT-DBCDFF?labelColor=414455&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![Node.js 20.18.x](https://img.shields.io/badge/Node.js-20.18.x-DBCDFF?labelColor=414455&logo=nodedotjs&logoColor=white)](https://nodejs.org/about/releases)
[![Docs](https://img.shields.io/badge/Docs-aitoearn.ai-FFC6D7?labelColor=414455&logo=readthedocs&logoColor=white)](https://docs.aitoearn.ai/zh/home)

<img src="project/aitoearn-web/src/assets/svgs/plat/douyin.svg" width="36" height="36" align="absmiddle" alt="抖音" title="抖音">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/xhs.svg" width="36" height="36" align="absmiddle" alt="小红书" title="小红书">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/ks.svg" width="36" height="36" align="absmiddle" alt="快手" title="快手">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/bilibili.svg" width="36" height="36" align="absmiddle" alt="哔哩哔哩（B站）" title="哔哩哔哩（B站）">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/wx-sph.svg" width="36" height="36" align="absmiddle" alt="微信视频号" title="微信视频号">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/gzh.svg" width="36" height="36" align="absmiddle" alt="微信公众号" title="微信公众号">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/tiktok.svg" width="36" height="36" align="absmiddle" alt="TikTok" title="TikTok">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/youtube.svg" width="36" height="36" align="absmiddle" alt="YouTube" title="YouTube">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/facebook.svg" width="36" height="36" align="absmiddle" alt="Facebook" title="Facebook">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/instagram.svg" width="40" height="40" align="absmiddle" alt="Instagram" title="Instagram">&nbsp;
<img src="presentation/threads.png" width="36" height="36" align="absmiddle" alt="Threads" title="Threads">&nbsp;
<img src="presentation/x.png" width="36" height="36" align="absmiddle" alt="X（Twitter）" title="X（Twitter）">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/pinterest.svg" width="36" height="36" align="absmiddle" alt="Pinterest" title="Pinterest">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/linkedin.svg" width="36" height="36" align="absmiddle" alt="LinkedIn" title="LinkedIn">

简体中文 · [English](README_EN.md) · [日本語](README_JA.md)

</div>

**Monetize · Publish · Engage · Create —— 一站式 AI 内容变现平台。**

AiToEarn 通过 AI Agent 自动化，帮助一人公司、创作者、品牌与企业在全球主流平台上构建、分发并变现内容。

- **国内**：抖音 · 小红书 · 快手 · B站 · 视频号 · 公众号
- **海外**：TikTok · YouTube · Facebook · Instagram · Threads · X · Pinterest · LinkedIn

***

## AI 助手插件

Codex、DeepSeek Harness 和豆包使用专用包。WorkBuddy 可直接打开内置专家。其他 AI 助手共用[通用技能](skills/aitoearn/)。展开客户端名称，复制安装提示词，默认连接中国站。也可以在[安装指南](https://docs.aitoearn.ai/zh/use/installer-pack#选择客户端)按标签页查看。首次使用国际站可直接复制客户端下的国际版提示词。已安装的用户可用下方的[切换站点提示词](#切换中国版和国际版)。

没有技能导入入口时，可把 [SKILL.md](skills/aitoearn/SKILL.md) 上传或粘贴到聊天中，再按任务补充[参考指南](skills/aitoearn/references/)。写稿和规划可直接进行；调用 AiToEarn 工具需要 MCP 和 OAuth 授权。

<details open>
<summary>Codex</summary>

**中国版（默认）**

```text
请给我的 Codex 安装 AiToEarn 中国版。按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，参数用 --client codex --edition cn，从返回的 marketplace_root 安装插件。确认 Codex 已启用 aitoearn-cn 并连接到 https://aitoearn.cn/api/ai/agent/mcp，需要 OAuth 授权时引导我完成，然后列出可用的发布渠道。
```

**国际版**

```text
请给我的 Codex 安装 AiToEarn 国际版。按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，参数用 --client codex --edition ai，从返回的 marketplace_root 安装插件。确认 Codex 已启用 aitoearn 并连接到 https://aitoearn.ai/api/ai/agent/mcp，需要 OAuth 授权时引导我完成，然后列出可用的发布渠道。
```

</details>

<details>
<summary>豆包</summary>

**中国版（默认）**

```text
请按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 用参数 --client doubao --edition cn 为 豆包 安装 AiToEarn（aitoearn.cn），并按包内连接指南引导我授权和验证发布渠道。
```

**国际版**

```text
请按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 用参数 --client doubao --edition ai 为 豆包 安装 AiToEarn（aitoearn.ai），并按包内连接指南引导我授权和验证发布渠道。
```

</details>

<details>
<summary>DeepSeek Harness</summary>

如果还没有插件市场，先在 DeepSeek Harness 对话框发送「帮我安装并启用 npm 插件 dshmarket」。然后在客户端的「插件市场」搜索 `aitoearn` 并安装。

**中国版（默认）**

```text
请通过 DeepSeek Harness 插件市场安装 AiToEarn 中国版，并按包内连接指南用 aitoearn login 完成授权。核对连接地址并调用 list_channel_platforms 验证。目标地址为 https://aitoearn.cn/api/ai/agent/mcp
```

**国际版**

```text
请通过 DeepSeek Harness 插件市场安装 AiToEarn，并按包内连接指南将此插件配置为国际站（site: ai）。用 aitoearn login --site ai 完成授权，核对连接地址并调用 list_channel_platforms 验证。目标地址为 https://aitoearn.ai/api/ai/agent/mcp
```

</details>

<details>
<summary>WorkBuddy</summary>

在「专家」页搜索 `aitoearn`，打开「自媒体运营增长变现专家」即可使用，无需安装。

<img src="assets/workbuddy-expert.png" alt="WorkBuddy 官方专家「自媒体运营增长变现专家」" width="400">

</details>

<details>
<summary>其他 AI 助手</summary>

**中国版（默认）**

```text
请按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，使用 --client generic --edition cn，按返回的 instructions 安装通用技能、连接 aitoearn.cn 并在授权后列出发布渠道。
```

**国际版**

```text
请按 https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md 运行安装脚本，使用 --client generic --edition ai，按返回的 instructions 安装通用技能、连接 aitoearn.ai 并在授权后列出发布渠道。
```

</details>

### 切换中国版和国际版

两个站点分别授权。在已安装 AiToEarn 的助手中发送对应提示词。

**中国版 → 国际版**

```text
请按当前客户端的连接指南将 AiToEarn 切换到国际版（使用安装脚本时传 --edition ai），只启用目标站点的 AiToEarn 连接 https://aitoearn.ai/api/ai/agent/mcp。如果需要 OAuth，请把本次授权链接发给我；授权有效后核对实际连接地址，并调用 list_channel_platforms 列出发布渠道。
```

**国际版 → 中国版**

```text
请按当前客户端的连接指南将 AiToEarn 切换到中国版（使用安装脚本时传 --edition cn），只启用目标站点的 AiToEarn 连接 https://aitoearn.cn/api/ai/agent/mcp。如果需要 OAuth，请把本次授权链接发给我；授权有效后核对实际连接地址，并调用 list_channel_platforms 列出发布渠道。
```

[常见问题指南](https://docs.aitoearn.ai/zh/use/installer-pack#常见问题)

***

## 特别感谢 ❤️

<table align="center">
  <tr>
    <td align="center" width="120">
      <a href="https://metaso.cn/minimax-h3/?s=ATE"><img src="docs/sponsors/metaso-logo.png" alt="秘塔科技" width="100"></a><br>
      <a href="https://metaso.cn/minimax-h3/?s=ATE"><strong>秘塔科技</strong></a>
    </td>
    <td align="left">
      感谢<a href="https://metaso.cn/minimax-h3/?s=ATE">秘塔科技</a>对本项目的赞助！<br>
      <strong>视频生成 API｜秘塔科技</strong><br>
      【MiniMax H3】视频生成1分钱一秒，我们准备了8000张GPU支撑服务：<br>
      768P 低至0.01元/秒，1080P 低至0.016元/秒。<br>
      支持直出30秒视频、API 兼容 <strong>OpenAI 协议</strong>、<strong>ComfyUI</strong>，比本地部署还便宜。<br>
      【HappyWan】限时折扣：5.8折！<br>
      🎁 通过 <a href="https://metaso.cn/minimax-h3/?s=ATE">[AiToEarn专属链接注册]</a>，即可领取赠送额度及专属优惠。<br>
      商务对接可加微信：metasota12
    </td>
  </tr>
  <tr>
    <td align="center" width="120">
      <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn"><img src="docs/sponsors/fastaitoken-logo.png" alt="FastAIToken" width="100"></a><br>
      <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn"><strong>FastAIToken</strong></a>
    </td>
    <td align="left">
      感谢<a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">FastAIToken</a>对本项目的赞助！<br>
      <strong>大模型文本-图片-视频一站式接入｜FastAIToken</strong><br>
      FastAIToken 提供 Claude / GPT / Gemini / DeepSeek 等大模型文本-图片-视频一站式接入方案：<br>
      · ChatGPT / OpenAI 0.06x 超低倍率<br>
      · MiniMax H3 768P 0.07 元/秒<br>
      · Seedance 480P 0.1 元/秒<br>
      · 支持对公开票<br>
      🎁 通过 <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">AiToEarn 专属链接注册</a>，即可享受专属优惠。<br>
      官网：<a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">www.fastaitoken.com</a> ｜ QQ 服务群：1054566214
    </td>
  </tr>
</table>

***

## 目录

- [核心功能](#核心功能)
- [快速开始](#快速开始)
- [MCP 集成](#mcp-集成)
- [Docker 部署](#docker-一键部署)
- [最新动态](#最新动态)
- [社区与支持](#社区与支持)
- [推荐项目](#推荐项目)

***

## 核心功能

AiToEarn 围绕内容创作者的完整变现链路，提供四大 Agent 能力：**Monetize · Publish · Engage · Create**。

### 💰 Monetize —— 内容变现

AiToEarn 最核心的目标：帮助每一位创作者赚钱。创作者在平台出售内容以完成商家推广任务，所有结算以结果为导向：

| 模式      | 全称                  | 含义     |
| ------- | ------------------- | ------ |
| **CPS** | Cost Per Sale       | 按成交额结算 |
| **CPE** | Cost Per Engagement | 按互动量结算 |
| **CPM** | Cost Per Mille      | 按播放量结算 |

![Monetize](presentation/monetize-cn.png)

### 📢 Publish —— 内容发布

一键将内容分发到 14+ 主流平台，告别逐个平台手动发布。统一日历排期，像排日程一样规划所有平台的发布时间。

![Publish](presentation/publish-cn.png) ![Channels](presentation/channel-cn.png)

▶ 演示视频：[YouTube — Publish](https://www.youtube.com/watch?v=5041jEKaiU8)

### 💬 Engage —— 内容互动

通过 AiToEarn 浏览器插件，在所有支持平台上实现自动化互动运营：自动点赞、收藏、关注；AI 智能回复评论；挖掘"求链接""怎么购买"等高转化信号；实时监测品牌讨论并主动参与热点。

▶ 演示视频：[YouTube — Engage](https://youtu.be/-QoHNrZBmp0)

### 🎨 Create —— 内容创作

用 Agent 重构内容制作流程。告诉 Agent 你的内容需求，它会自动完成从创意到成品：

- **视频**：自动调用 Grok / Veo / Seedance 等视频模型、视频翻译、视频剪辑
- **图文**：调用 Nano Banana 等顶级图片模型，自动生成高质量图文
- **批量**：批量下发创作任务，Agent 并行生成多条内容，适合矩阵账号与大规模分发

▶ 演示视频：[YouTube — Create](https://youtu.be/y900LxIrZT4)

***

## 快速开始

| 方式                          | 适合人群                         | 需要部署  | 入口                                                                        |
| --------------------------- | ---------------------------- | ----- | ------------------------------------------------------------------------- |
| [① 网页版直接用](#-打开网站直接用)       | 所有用户                         | ❌     | [aitoearn.cn](https://aitoearn.cn/) · [aitoearn.ai](https://aitoearn.ai/) |
| [② MCP 集成](#mcp-集成)         | Claude / Cursor / 任意 AI 助手用户 | ❌     | 见 MCP 集成章节                                                                |
| [③ Docker 部署](#docker-一键部署) | 希望私有化部署的团队                   | ✅ 服务器 | 见下方 3 条命令                                                                 |

### ① 打开网站直接用

无需任何配置，打开浏览器即可使用：

- 🇨🇳 中国用户：[aitoearn.cn](https://aitoearn.cn/)
- 🌍 国际用户：[aitoearn.ai](https://aitoearn.ai/)

不知道第一句话说什么？注册登录后，把下面这段提示词直接粘贴到对话框发送即可（把主题换成你自己的，AI 会自动写文案、配图并发布）：

```text
帮我创作一条关于「周末在家做手冲咖啡」的小红书图文笔记，配 3 张生活感图片，语气轻松真实，写好之后直接发布到我的小红书账号。
```

***

## MCP 集成

> 前置条件：先获取 [API Key](https://docs.aitoearn.ai/zh/use/api-key)（设置 → API Key → 创建）。

AiToEarn 兼容所有支持 MCP 协议的 AI 助手。**根据 API Key 来源选择地址**，环境与 Key 不匹配会导致 `401`：

| 环境  | MCP 地址                                | SSE 地址                                |
| --- | ------------------------------------- | ------------------------------------- |
| 中国版 | `https://aitoearn.cn/api/unified/mcp` | `https://aitoearn.cn/api/unified/sse` |
| 国际版 | `https://aitoearn.ai/api/unified/mcp` | `https://aitoearn.ai/api/unified/sse` |

### Claude Desktop

编辑 `claude_desktop_config.json`，添加：

```json
{
  "mcpServers": {
    "aitoearn": {
      "type": "http",
      "url": "https://aitoearn.ai/api/unified/mcp",
      "headers": {
        "x-api-key": "你的API-Key"
      }
    }
  }
}
```

### Cursor / 其他 AI 助手

在 MCP 设置中填入 **MCP 地址** 与 **认证 Header**（`x-api-key: 你的API-Key`）。完整步骤与各工具截图见 [docs 站 MCP 指南](https://docs.aitoearn.ai/api-reference/post-api-ai-agent-mcp)。

> 💡 自部署用户请将 `aitoearn.ai` 替换为你自己的地址（例如 `localhost:8080`）。

***

## Docker 一键部署

> 前置条件：已安装 [Docker](https://docs.docker.com/get-docker/)。3 条命令搞定，无需手动安装数据库：

```bash
git clone https://github.com/yikart/AiToEarn.git
cd AiToEarn
# 启动前按 DOCKER_DEPLOYMENT_CN.md 配置必填认证密钥，并导出 JWT_SECRET。
docker compose up -d
```

启动后访问 **<http://localhost:8080>**。

**强烈建议配置 Relay**——借用官方凭据完成抖音、小红书、TikTok 等社交平台的 OAuth 授权，无需自行申请开发者账号。Relay、AI 模型服务商、生产环境、存储等完整部署指南见 [Docker 部署文档](https://docs.aitoearn.ai/zh/use/installer)。

***

## 最新动态

| 日期         | 版本                                                                 | 重点                                                     |
| ---------- | ------------------------------------------------------------------ | ------------------------------------------------------ |
| 2026-06-23 | [v2.5](https://github.com/yikart/AiToEarn/releases/tag/v2.5.0)     | Relay 配置改为在配置管理界面中操作，并拆分为 Server Relay 与 AI Relay：Server Relay 用于发布平台授权，AI Relay 用于使用平台提供的 AI 模型；新增开放平台 |
| 2026-05-21 | [v2.4](https://github.com/yikart/AiToEarn/releases/tag/v2.4.0)     | 草稿生成新增支持 HappyHorse 1.0 和 Seedance 2.0，增强视频/图文草稿批量生成、多模型选择、参考图片/视频、目标平台限制与文案提示词；带来全新界面风格，并增强 Twitter/X 探索与互动能力 |
| 2026-03-26 | [v2.1](https://www.aitoearn.ai/)                                   | 内容交易市场上线；新增 MCP 协议支持，可在 Claude、Cursor 等任何支持 MCP 的 Agent 或大模型中使用 AiToEarn |
| 2026-02-07 | [v1.8](https://www.aitoearn.ai/)                                   | 新增线下商户推广解决方案，支持餐厅、零售店、民宿、美容美发、健身房等多种线下业态，将线下推广活动转化为可执行的线上传播任务，通过内容发布与用户参与机制，帮助门店获取更多线上曝光和到店流量 |
| 2025-12-15 | [v1.4.3](https://github.com/yikart/AiToEarn/releases/tag/v1.4.3)   | "All In Agent" 的开始！我们加入了能够自动内容生成和发布，以及一些帮助你操作 AiToEarn 的超级 AI 智能 Agent |
| 2025-11-28 | [v1.4.0](https://github.com/yikart/AiToEarn/releases/tag/v1.4.0)   | 支持应用内自动更新；在创作界面新增大量 AI 功能，例如：缩写、扩写、图片生成、视频生成、标签生成等，并支持 Nano Banana Pro |
| 2025-11-12 | [v1.3.2](https://github.com/yikart/AiToEarn/releases/tag/v1.3.2)   | 首个开源且可完全使用的版本                                            |
| 2025-09-16 | [v1.0.18](https://github.com/yikart/AiToEarn/releases/tag/v1.0.18) | 首个出海版本，新增支持 Facebook、Instagram、Threads、Twitter、YouTube、TikTok、Pinterest |
| 2025-02-26 | [v0.1.1](https://github.com/yikart/AiToEarn/releases/tag/v0.1.1)   | 首个开源版本，初步实现小红书、抖音、快手、视频号一键发布                               |

***

## 社区与支持

遇到使用问题或异常情况，请优先通过 [GitHub Issues](https://github.com/yikart/AiToEarn/issues) 提交反馈，方便统一跟进。

我们欢迎通过 Issue 提出需求与反馈，但暂不接受外部 Pull Request——新功能与修复由官方团队评估后排期实现。

- **Telegram**：[t.me/+447704864210](https://t.me/+447704864210)
- **企业微信**：见下方二维码
- **贡献指南**：[docs 站贡献指南](https://docs.aitoearn.ai/zh/use/contributing)

<img src="presentation/wecom-qr.jpg" alt="企业微信二维码" width="200">

***

## 推荐项目

- [AtomGit 托管](https://atomgit.com/yikart/AitoEarn)
- [MuseTalk](https://github.com/TMElyralab/MuseTalk)
- [video\_spider](https://github.com/5ime/video_spider)
- [CosyVoice](https://github.com/FunAudioLLM/CosyVoice?tab=readme-ov-file)
- [facefusion](https://github.com/facefusion/facefusion)
- [NarratoAI](https://github.com/linyqh/NarratoAI)
- [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo)

***

MIT License · © AiToEarn Team
