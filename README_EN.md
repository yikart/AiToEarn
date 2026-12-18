<div align="center">

<h1>
  <a href="https://aitoearn.ai"><img src="project/aitoearn-web/public/logo.png" width="40" height="40" align="absmiddle" alt="AitoEarn"></a>&nbsp;<a href="https://aitoearn.ai">AitoEarn: #1 Open-Source<br>AI Content Marketing Agent</a>
</h1>

<a href="https://github.com/yikart/AiToEarn/stargazers"><img src="https://img.shields.io/github/stars/yikart/AiToEarn?style=for-the-badge&amp;label=Stars&amp;logo=github&amp;logoColor=white&amp;labelColor=24292F&amp;color=FFD45C" width="236" height="52" align="absmiddle" alt="GitHub Stars"></a>
&nbsp;
<a href="https://trendshift.io/repositories/20785"><img src="https://trendshift.io/api/badge/repositories/20785" width="236" height="52" align="absmiddle" alt="Trendshift"></a>

[![MIT License](https://img.shields.io/badge/License-MIT-DBCDFF?labelColor=414455&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![Node.js 20.18.x](https://img.shields.io/badge/Node.js-20.18.x-DBCDFF?labelColor=414455&logo=nodedotjs&logoColor=white)](https://nodejs.org/about/releases)
[![Docs](https://img.shields.io/badge/Docs-aitoearn.ai-FFC6D7?labelColor=414455&logo=readthedocs&logoColor=white)](https://docs.aitoearn.ai/en/home)

<img src="project/aitoearn-web/src/assets/svgs/plat/douyin.svg" width="36" height="36" align="absmiddle" alt="Douyin" title="Douyin">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/xhs.svg" width="36" height="36" align="absmiddle" alt="Xiaohongshu (RedNote)" title="Xiaohongshu (RedNote)">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/ks.svg" width="36" height="36" align="absmiddle" alt="Kuaishou" title="Kuaishou">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/bilibili.svg" width="36" height="36" align="absmiddle" alt="Bilibili" title="Bilibili">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/wx-sph.svg" width="36" height="36" align="absmiddle" alt="WeChat Channels" title="WeChat Channels">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/gzh.svg" width="36" height="36" align="absmiddle" alt="WeChat Official Accounts" title="WeChat Official Accounts">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/tiktok.svg" width="36" height="36" align="absmiddle" alt="TikTok" title="TikTok">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/youtube.svg" width="36" height="36" align="absmiddle" alt="YouTube" title="YouTube">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/facebook.svg" width="36" height="36" align="absmiddle" alt="Facebook" title="Facebook">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/instagram.svg" width="40" height="40" align="absmiddle" alt="Instagram" title="Instagram">&nbsp;
<img src="presentation/threads.png" width="36" height="36" align="absmiddle" alt="Threads" title="Threads">&nbsp;
<img src="presentation/x.png" width="36" height="36" align="absmiddle" alt="X (Twitter)" title="X (Twitter)">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/pinterest.svg" width="36" height="36" align="absmiddle" alt="Pinterest" title="Pinterest">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/linkedin.svg" width="36" height="36" align="absmiddle" alt="LinkedIn" title="LinkedIn">

[简体中文](README.md) · English · [日本語](README_JA.md)

</div>

**Monetize · Publish · Engage · Create — one platform for AI-powered content monetization.**

AiToEarn helps OPCs (One-Person Companies), creators, brands, and businesses build, distribute, and monetize content on the world's leading platforms through AI Agent automation.

- **China**: Douyin · Xiaohongshu (Rednote) · Kuaishou · Bilibili · WeChat Channels · WeChat Official Accounts
- **Global**: TikTok · YouTube · Facebook · Instagram · Threads · X (Twitter) · Pinterest · LinkedIn

---

## AI Assistant Plugins

Codex, DeepSeek Harness, and Doubao each have a dedicated package. WorkBuddy users can open the built-in expert. All other assistants use the [shared skill](skills/aitoearn/). Expand your client below to copy its installation prompt. The default site is China. The [installation guide](https://docs.aitoearn.ai/en/use/installer-pack#choose-your-client) also has a tab for each client. For a new International installation, use the International prompt under your client. If AiToEarn is already installed, see [Switch editions](#switch-between-china-and-international-editions).

If your assistant has no skill importer, attach or paste [SKILL.md](skills/aitoearn/SKILL.md) into the chat and add the [reference guide](skills/aitoearn/references/) for your task. Drafting and planning work in chat. AiToEarn tool calls require MCP and OAuth authorization.

<details open>
<summary>Codex</summary>

**China (default)**

```text
Install the AiToEarn China edition for my Codex. Run the installer at https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md with --client codex --edition cn and install the plugin from the returned marketplace_root. Verify that Codex has enabled aitoearn-cn at https://aitoearn.cn/api/ai/agent/mcp, guide me through OAuth if needed, then list the available publishing channels.
```

**International**

```text
Install the AiToEarn International edition for my Codex. Run the installer at https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md with --client codex --edition ai and install the plugin from the returned marketplace_root. Verify that Codex has enabled aitoearn at https://aitoearn.ai/api/ai/agent/mcp, guide me through OAuth if needed, then list the available publishing channels.
```

</details>

<details>
<summary>Doubao</summary>

**China (default)**

```text
Follow https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md with --client doubao --edition cn to install AiToEarn (aitoearn.cn) for Doubao, then follow the bundled guide to authorize the connection and verify the publishing channels.
```

**International**

```text
Follow https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md with --client doubao --edition ai to install AiToEarn (aitoearn.ai) for Doubao, then follow the bundled guide to authorize the connection and verify the publishing channels.
```

</details>

<details>
<summary>DeepSeek Harness</summary>

If the market is missing, send “Install and enable the npm plugin dshmarket” in DeepSeek Harness chat. Then search for `aitoearn` in the app’s Plugin Market and select Install.

**China (default)**

```text
Install AiToEarn for the China site from the DeepSeek Harness plugin market. Follow its connection guide to authorize with aitoearn login, verify the endpoint, and call list_channel_platforms. The endpoint is https://aitoearn.cn/api/ai/agent/mcp
```

**International**

```text
Install AiToEarn from the DeepSeek Harness plugin market and configure the plugin for the International site (site: ai) using its connection guide. Authorize with aitoearn login --site ai, verify the endpoint, and call list_channel_platforms. The endpoint is https://aitoearn.ai/api/ai/agent/mcp
```

</details>

<details>
<summary>WorkBuddy</summary>

In Experts, search for `aitoearn` and open “自媒体运营增长变现专家” to start. No installation required.

<img src="assets/workbuddy-expert.png" alt="WorkBuddy official expert “自媒体运营增长变现专家”" width="400">

</details>

<details>
<summary>Other AI assistants</summary>

**China (default)**

```text
Run the installer at https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md with --client generic --edition cn, then follow the returned instructions to install the shared skill, connect to aitoearn.cn, and list publishing channels after authorization.
```

**International**

```text
Run the installer at https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md with --client generic --edition ai, then follow the returned instructions to install the shared skill, connect to aitoearn.ai, and list publishing channels after authorization.
```

</details>

### Switch between China and International editions

Each site has its own authorization. Send the matching prompt to the assistant where AiToEarn is installed.

**China → International**

```text
Follow this client’s connection guide to switch AiToEarn to the International edition (use --edition ai if running the installer). Keep only the AiToEarn connection for https://aitoearn.ai/api/ai/agent/mcp enabled. If OAuth is required, send me the authorization link. Once authorized, verify the active connection URL and call list_channel_platforms to list publishing channels.
```

**International → China**

```text
Follow this client’s connection guide to switch AiToEarn to the China edition (use --edition cn if running the installer). Keep only the AiToEarn connection for https://aitoearn.cn/api/ai/agent/mcp enabled. If OAuth is required, send me the authorization link. Once authorized, verify the active connection URL and call list_channel_platforms to list publishing channels.
```

[Frequently asked questions](https://docs.aitoearn.ai/en/use/installer-pack#faq)

---

## Special Thanks ❤️

<table align="center">
  <tr>
    <td align="center" width="120">
      <a href="https://metaso.cn/minimax-h3/?s=ATE"><img src="docs/sponsors/metaso-logo.png" alt="Metaso" width="100"></a><br>
      <a href="https://metaso.cn/minimax-h3/?s=ATE"><strong>Metaso</strong></a>
    </td>
    <td align="left">
      Thanks to <a href="https://metaso.cn/minimax-h3/?s=ATE">Metaso</a> for sponsoring this project!<br>
      <strong>Video Generation API | Metaso</strong><br>
      [MiniMax H3] Video generation at just RMB 0.01 per second, backed by 8000 GPUs:<br>
      As low as RMB 0.01/sec for 768P and RMB 0.016/sec for 1080P.<br>
      Supports direct 30-second video output, API compatible with the <strong>OpenAI protocol</strong>, <strong>ComfyUI</strong> — cheaper than local deployment.<br>
      [HappyWan] Limited-time offer: 42% off!<br>
        🎁 Register via <a href="https://metaso.cn/minimax-h3/?s=ATE">[AiToEarn exclusive link registration]</a> to receive bonus credits and exclusive offers.<br>
      For business inquiries, please add WeChat: metasota12
    </td>
  </tr>
  <tr>
    <td align="center" width="120">
      <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn"><img src="docs/sponsors/fastaitoken-logo.png" alt="FastAIToken" width="100"></a><br>
      <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn"><strong>FastAIToken</strong></a>
    </td>
    <td align="left">
      Thanks to <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">FastAIToken</a> for sponsoring this project!<br>
      <strong>One-stop Text / Image / Video LLM Access | FastAIToken</strong><br>
      FastAIToken provides one-stop access to Claude / GPT / Gemini / DeepSeek and other large models for text, image, and video:<br>
      · ChatGPT / OpenAI at 0.06x ultra-low rate<br>
      · MiniMax H3 768P at RMB 0.07/sec<br>
      · Seedance 480P at RMB 0.1/sec<br>
      · Corporate invoicing supported<br>
      🎁 Sign up through the <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">exclusive AiToEarn link</a> to enjoy exclusive offers.<br>
      Website: <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">www.fastaitoken.com</a> | QQ group: 1054566214
    </td>
  </tr>
</table>

---

## Table of Contents

- [Key Features](#key-features)
- [Quick Start](#quick-start)
- [MCP Integration](#mcp-integration)
- [Docker Deployment](#docker-one-click-deploy)
- [What's New](#whats-new)
- [Community & Support](#community--support)
- [Recommended Projects](#recommended-projects)

---

## Key Features

AiToEarn provides four core Agent capabilities around the creator's full monetization pipeline: **Monetize · Publish · Engage · Create**.

### 💰 Monetize — Earn from Your Content

The core mission of AiToEarn: help every creator earn money. Creators sell content on the platform to complete brand promotion tasks. All settlements are results-driven:

| Model | Full Name | Meaning |
|-------|-----------|---------|
| **CPS** | Cost Per Sale | Settle by transaction amount |
| **CPE** | Cost Per Engagement | Settle by engagement count |
| **CPM** | Cost Per Mille | Settle by view count |

![Monetize](presentation/monetize-cn.png)

### 📢 Publish — Content Publishing

Distribute content to 14+ major platforms with one click — no more manual posting on each platform. Plan and coordinate publishing across all platforms like a calendar.

![Publish](presentation/publish-cn.png) ![Channels](presentation/channel-cn.png)

▶ Demo video: [YouTube — Publish](https://www.youtube.com/watch?v=5041jEKaiU8)

### 💬 Engage — Content Engagement

Automate engagement operations across all supported platforms via the AiToEarn browser extension: auto-like, bookmark, and follow; AI-powered smart replies to every comment; comment mining that detects high-conversion signals like "link please" or "how to buy"; real-time brand monitoring with proactive participation in trending conversations.

▶ Demo video: [YouTube — Engage](https://youtu.be/-QoHNrZBmp0)

### 🎨 Create — Content Creation

The content creation workflow is rebuilt around Agents. Tell the Agent what you need and it handles everything from idea to finished product:

- **Video**: Automatically invokes video generation models (Grok, Veo, Seedance, etc.), video translation, and video editing modules
- **Image & Text**: Calls top-tier image models like Nano Banana to produce high-quality visual content
- **Batch**: Submit tasks in bulk — the Agent generates multiple pieces in parallel, perfect for matrix accounts and large-scale distribution

▶ Demo video: [YouTube — Create](https://youtu.be/y900LxIrZT4)

---

## Quick Start

| Option | Best for | Deployment | Entry |
|--------|----------|-----------|-------|
| [① Use the Website](#-use-the-website) | Everyone | ❌ | [aitoearn.cn](https://aitoearn.cn/) · [aitoearn.ai](https://aitoearn.ai/) |
| [② MCP Integration](#mcp-integration) | Claude / Cursor / any AI assistant user | ❌ | See MCP Integration section |
| [③ Docker Deployment](#docker-one-click-deploy) | Teams wanting self-hosted | ✅ Server | 3 commands below |

### ① Use the Website

No setup required — just open your browser:

- 🇨🇳 China users: [aitoearn.cn](https://aitoearn.cn/)
- 🌍 International users: [aitoearn.ai](https://aitoearn.ai/)

Not sure what to say first? After signing up and logging in, just paste the prompt below into the chat box and send it (replace the topic with your own — the AI will write the copy, create images, and publish it for you):

```text
Create a TikTok post about "making pour-over coffee at home on weekends" for me, with a short engaging script and matching visuals, then publish it to my TikTok account.
```

---

## MCP Integration

> Prerequisite: get an [API Key](https://docs.aitoearn.ai/en/use/api-key) first (Settings → API Key → Create).

AiToEarn works with any MCP-compatible AI assistant. **Match the URL to your API Key's environment** — a mismatched environment and key returns `401`:

| Environment | MCP URL | SSE URL |
|-------------|---------|---------|
| China | `https://aitoearn.cn/api/unified/mcp` | `https://aitoearn.cn/api/unified/sse` |
| International | `https://aitoearn.ai/api/unified/mcp` | `https://aitoearn.ai/api/unified/sse` |

### Claude Desktop

Edit `claude_desktop_config.json`, add:

```json
{
  "mcpServers": {
    "aitoearn": {
      "type": "http",
      "url": "https://aitoearn.ai/api/unified/mcp",
      "headers": {
        "x-api-key": "your-api-key"
      }
    }
  }
}
```

### Cursor / Other AI Assistants

In your MCP settings, fill in the **MCP URL** and the **Auth Header** (`x-api-key: your-api-key`). Step-by-step instructions with screenshots for each tool are in the [docs MCP guide](https://docs.aitoearn.ai/api-reference/post-api-ai-agent-mcp).

> 💡 For self-hosted instances, replace `aitoearn.ai` with your own address (e.g., `localhost:8080`).

---

## Docker One-Click Deploy

> Prerequisite: [Docker](https://docs.docker.com/get-docker/) installed. 3 commands, no manual database setup:

```bash
git clone https://github.com/yikart/AiToEarn.git
cd AiToEarn
# Configure the required authentication secrets and export JWT_SECRET as described in DOCKER_DEPLOYMENT_EN.md.
docker compose up -d
```

Open **[http://localhost:8080](http://localhost:8080)** and you're ready to go.

**Strongly recommended: configure Relay** — borrow the official credentials to complete OAuth authorization for Douyin, Xiaohongshu, TikTok, etc., without registering developer accounts on each platform. The full deployment guide (Relay, AI model providers, production config, storage) lives in the [Docker deployment guide](https://docs.aitoearn.ai/en/use/installer).

---

## What's New

| Date | Version | Highlights |
|------|---------|-----------|
| 2026-06-23 | [v2.5](https://github.com/yikart/AiToEarn/releases/tag/v2.5.0) | Relay configuration moved into the settings UI and split into Server Relay (for publishing platform authorization) and AI Relay (for using platform-provided AI models); introduced the Open Platform |
| 2026-05-21 | [v2.4](https://github.com/yikart/AiToEarn/releases/tag/v2.4.0) | Draft generation adds HappyHorse 1.0 and Seedance 2.0, with enhanced batch generation for video and image-text drafts, multi-model selection, reference images/videos, target platform restrictions, and copywriting prompts; a brand-new UI style, plus enhanced Twitter/X exploration and engagement |
| 2026-03-26 | [v2.1](https://www.aitoearn.ai/) | Content marketplace launched; MCP protocol support — use AiToEarn in any MCP-capable Agent or LLM, such as Claude and Cursor |
| 2026-02-07 | [v1.8](https://www.aitoearn.ai/) | New offline merchant promotion solution covering restaurants, retail stores, B&Bs, beauty salons, gyms, and more — turning offline promotional activities into executable online content tasks, and helping stores gain more online exposure and in-store traffic through content publishing and user participation mechanisms |
| 2025-12-15 | [v1.4.3](https://github.com/yikart/AiToEarn/releases/tag/v1.4.3) | The beginning of "All In Agent"! We added a super AI agent that can automatically generate and publish content, and help you operate AiToEarn |
| 2025-11-28 | [v1.4.0](https://github.com/yikart/AiToEarn/releases/tag/v1.4.0) | In-app auto-update; the creation UI gains many AI features such as summarize, expand, image generation, video generation, and tag generation, plus Nano Banana Pro support |
| 2025-11-12 | [v1.3.2](https://github.com/yikart/AiToEarn/releases/tag/v1.3.2) | First open-source, fully usable version |
| 2025-09-16 | [v1.0.18](https://github.com/yikart/AiToEarn/releases/tag/v1.0.18) | First international version: FB/IG/Threads/X/YouTube/TikTok/Pinterest |
| 2025-02-26 | [v0.1.1](https://github.com/yikart/AiToEarn/releases/tag/v0.1.1) | First open-source release: one-click publishing to Xiaohongshu / Douyin / Kuaishou / WeChat Channels |

---

## Community & Support

If you run into usage difficulties, questions, or unexpected behavior, please open a [GitHub Issue](https://github.com/yikart/AiToEarn/issues) first so we can track and respond in one place.

We welcome feature requests and feedback via Issues, but we do not accept external Pull Requests at this time — new features and fixes are evaluated and implemented by the official team.

- **Telegram**: [t.me/+447704864210](https://t.me/+447704864210)
- **WeCom**: scan the QR code below
- **Contributing Guide**: [docs contributing guide](https://docs.aitoearn.ai/en/use/contributing)

<img src="presentation/wecom-qr.jpg" alt="WeCom QR Code" width="200">

---

## Recommended Projects

- [AtomGit Hosting](https://atomgit.com/yikart/AitoEarn)
- [MuseTalk](https://github.com/TMElyralab/MuseTalk)
- [video_spider](https://github.com/5ime/video_spider)
- [CosyVoice](https://github.com/FunAudioLLM/CosyVoice?tab=readme-ov-file)
- [facefusion](https://github.com/facefusion/facefusion)
- [NarratoAI](https://github.com/linyqh/NarratoAI)
- [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo)

---

MIT License · © AiToEarn Team
