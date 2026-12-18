<div align="center">

<h1>
  <a href="https://aitoearn.ai"><img src="project/aitoearn-web/public/logo.png" width="40" height="40" align="absmiddle" alt="AitoEarn"></a>&nbsp;<a href="https://aitoearn.ai">AitoEarn：#1 オープンソースの<br>コンテンツマーケティングAIエージェント</a>
</h1>

<a href="https://github.com/yikart/AiToEarn/stargazers"><img src="https://img.shields.io/github/stars/yikart/AiToEarn?style=for-the-badge&amp;label=Stars&amp;logo=github&amp;logoColor=white&amp;labelColor=24292F&amp;color=FFD45C" width="236" height="52" align="absmiddle" alt="GitHub Stars"></a>
&nbsp;
<a href="https://trendshift.io/repositories/20785"><img src="https://trendshift.io/api/badge/repositories/20785" width="236" height="52" align="absmiddle" alt="Trendshift"></a>

[![MIT License](https://img.shields.io/badge/License-MIT-DBCDFF?labelColor=414455&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![Node.js 20.18.x](https://img.shields.io/badge/Node.js-20.18.x-DBCDFF?labelColor=414455&logo=nodedotjs&logoColor=white)](https://nodejs.org/about/releases)
[![Docs](https://img.shields.io/badge/Docs-aitoearn.ai-FFC6D7?labelColor=414455&logo=readthedocs&logoColor=white)](https://docs.aitoearn.ai/en/home)

<img src="project/aitoearn-web/src/assets/svgs/plat/douyin.svg" width="36" height="36" align="absmiddle" alt="抖音（Douyin）" title="抖音（Douyin）">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/xhs.svg" width="36" height="36" align="absmiddle" alt="小紅書（RedNote）" title="小紅書（RedNote）">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/ks.svg" width="36" height="36" align="absmiddle" alt="快手（Kuaishou）" title="快手（Kuaishou）">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/bilibili.svg" width="36" height="36" align="absmiddle" alt="bilibili" title="bilibili">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/wx-sph.svg" width="36" height="36" align="absmiddle" alt="視頻号（WeChat Channels）" title="視頻号（WeChat Channels）">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/gzh.svg" width="36" height="36" align="absmiddle" alt="微信公式アカウント" title="微信公式アカウント">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/tiktok.svg" width="36" height="36" align="absmiddle" alt="TikTok" title="TikTok">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/youtube.svg" width="36" height="36" align="absmiddle" alt="YouTube" title="YouTube">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/facebook.svg" width="36" height="36" align="absmiddle" alt="Facebook" title="Facebook">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/instagram.svg" width="40" height="40" align="absmiddle" alt="Instagram" title="Instagram">&nbsp;
<img src="presentation/threads.png" width="36" height="36" align="absmiddle" alt="Threads" title="Threads">&nbsp;
<img src="presentation/x.png" width="36" height="36" align="absmiddle" alt="X（Twitter）" title="X（Twitter）">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/pinterest.svg" width="36" height="36" align="absmiddle" alt="Pinterest" title="Pinterest">&nbsp;
<img src="project/aitoearn-web/src/assets/svgs/plat/linkedin.svg" width="36" height="36" align="absmiddle" alt="LinkedIn" title="LinkedIn">

[简体中文](README.md) · [English](README_EN.md) · 日本語

</div>

**収益化 · 公開 · エンゲージメント · クリエイト —— AI によるコンテンツ収益化のオールインワンプラットフォーム。**

AiToEarn は AI エージェントの自動化により、OPC（一人会社）、クリエイター、ブランド、企業が世界中の主要プラットフォームでコンテンツを構築・配信・収益化するのを支援します。

- **中国**：抖音（Douyin） · 小紅書（Rednote） · 快手（Kuaishou） · bilibili · 視頻号（WeChat Channels） · 微信公式アカウント
- **グローバル**：TikTok · YouTube · Facebook · Instagram · Threads · X（Twitter） · Pinterest · LinkedIn

---

## AI アシスタントプラグイン

Codex、DeepSeek Harness、豆包には専用パッケージがあります。WorkBuddy では内蔵エキスパートを利用できます。その他の AI アシスタントは[共通スキル](skills/aitoearn/)を使用します。クライアント名を開くと、インストール用プロンプトをコピーできます。既定の接続先は中国サイトです。[インストールガイド（英語）](https://docs.aitoearn.ai/en/use/installer-pack#choose-your-client)ではタブでクライアントを選べます。国際版を新規インストールする場合は、クライアントごとの国際版プロンプトを使用してください。インストール済みの場合は、下の[サイト切り替え用プロンプト](#中国版と国際版を切り替える)を使用してください。

スキルのインポート機能がない場合は、[SKILL.md](skills/aitoearn/SKILL.md) をチャットに添付または貼り付け、作業に応じて[ガイド](skills/aitoearn/references/)を追加してください。原稿や企画はチャットで作成できます。AiToEarn のツールには MCP 接続と OAuth 認証が必要です。

<details open>
<summary>Codex</summary>

**中国版（既定）**

```text
Codex に AiToEarn 中国版をインストールしてください。https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md の手順に従い、--client codex --edition cn を指定してスクリプトを実行し、返された marketplace_root からプラグインをインストールしてください。Codex で aitoearn-cn が有効になり、接続先が https://aitoearn.cn/api/ai/agent/mcp であることを確認してください。必要に応じて OAuth 認証を案内し、利用可能な投稿先を一覧表示してください。
```

**国際版**

```text
Codex に AiToEarn 国際版をインストールしてください。https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md の手順に従い、--client codex --edition ai を指定してスクリプトを実行し、返された marketplace_root からプラグインをインストールしてください。Codex で aitoearn が有効になり、接続先が https://aitoearn.ai/api/ai/agent/mcp であることを確認してください。必要に応じて OAuth 認証を案内し、利用可能な投稿先を一覧表示してください。
```

</details>

<details>
<summary>豆包</summary>

**中国版（既定）**

```text
https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md の手順で --client doubao --edition cn を指定して Doubao に AiToEarn（aitoearn.cn）をインストールし、同梱の接続ガイドに従って認証と投稿先の確認を案内してください。
```

**国際版**

```text
https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md の手順で --client doubao --edition ai を指定して Doubao に AiToEarn（aitoearn.ai）をインストールし、同梱の接続ガイドに従って認証と投稿先の確認を案内してください。
```

</details>

<details>
<summary>DeepSeek Harness</summary>

プラグインマーケットがない場合は、DeepSeek Harness のチャットで「npm プラグイン dshmarket をインストールして有効にしてください」と送信します。その後、アプリのプラグインマーケットで `aitoearn` を検索してインストールします。

**中国版（既定）**

```text
DeepSeek Harness のプラグインマーケットから AiToEarn 中国版をインストールし、同梱の接続ガイドに従って aitoearn login で認証してください。接続先を確認し、list_channel_platforms を呼び出してください。接続先は https://aitoearn.cn/api/ai/agent/mcp です。
```

**国際版**

```text
DeepSeek Harness のプラグインマーケットから AiToEarn をインストールし、同梱の接続ガイドに従って国際サイト（site: ai）を設定してください。aitoearn login --site ai で認証し、接続先を確認して list_channel_platforms を呼び出してください。接続先は https://aitoearn.ai/api/ai/agent/mcp です。
```

</details>

<details>
<summary>WorkBuddy</summary>

「专家」で `aitoearn` を検索し、「自媒体运营增长变现专家」を開いてください。インストールは不要です。

<img src="assets/workbuddy-expert.png" alt="WorkBuddy 公式エキスパート「自媒体运营增长变现专家」" width="400">

</details>

<details>
<summary>その他の AI アシスタント</summary>

**中国版（既定）**

```text
https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md のスクリプトを --client generic --edition cn を指定して実行し、返された instructions に従って共通スキルをインストールし、aitoearn.cn で認証して投稿先を一覧表示してください。
```

**国際版**

```text
https://docs.aitoearn.ai/zh/use/installer-pack/source-selector.md のスクリプトを --client generic --edition ai を指定して実行し、返された instructions に従って共通スキルをインストールし、aitoearn.ai で認証して投稿先を一覧表示してください。
```

</details>

### 中国版と国際版を切り替える

認証はサイトごとに必要です。AiToEarn をインストールしたアシスタントに、切り替え先に応じたプロンプトを送信してください。

**中国版 → 国際版**

```text
このクライアントの接続ガイドに従って AiToEarn を国際版に切り替えてください（インストールスクリプトを使う場合は --edition ai を指定）。AiToEarn の接続は https://aitoearn.ai/api/ai/agent/mcp だけを有効にしてください。OAuth 認証が必要なら、今回の認証リンクを送ってください。認証後、実際の接続先 URL を確認し、list_channel_platforms を呼び出して投稿先を一覧表示してください。
```

**国際版 → 中国版**

```text
このクライアントの接続ガイドに従って AiToEarn を中国版に切り替えてください（インストールスクリプトを使う場合は --edition cn を指定）。AiToEarn の接続は https://aitoearn.cn/api/ai/agent/mcp だけを有効にしてください。OAuth 認証が必要なら、今回の認証リンクを送ってください。認証後、実際の接続先 URL を確認し、list_channel_platforms を呼び出して投稿先を一覧表示してください。
```

[よくある質問（英語）](https://docs.aitoearn.ai/en/use/installer-pack#faq)

---

## 特別なご支援に感謝 ❤️

<table align="center">
  <tr>
    <td align="center" width="120">
      <a href="https://metaso.cn/minimax-h3/?s=ATE"><img src="docs/sponsors/metaso-logo.png" alt="秘塔科技" width="100"></a><br>
      <a href="https://metaso.cn/minimax-h3/?s=ATE"><strong>秘塔科技</strong></a>
    </td>
    <td align="left">
      <a href="https://metaso.cn/minimax-h3/?s=ATE">秘塔科技</a>の本プロジェクトへのご支援に感謝します！<br>
      <strong>動画生成 API｜秘塔科技</strong><br>
      【MiniMax H3】動画生成わずか1銭/秒、8000枚のGPUでサービスを支えています：<br>
      768P は0.01元/秒〜、1080P は0.016元/秒〜。<br>
      30秒動画を直接出力、APIは <strong>OpenAI プロトコル</strong>、<strong>ComfyUI</strong> に対応。ローカルデプロイよりもお得。<br>
      【HappyWan】期間限定割引：42%オフ！<br>
      🎁 <a href="https://metaso.cn/minimax-h3/?s=ATE">[AiToEarn専用リンクから登録]</a> すると、ボーナスクレジットと専用特典を受け取れます。<br>
      ビジネスに関するお問い合わせは WeChat：metasota12 まで
    </td>
  </tr>
  <tr>
    <td align="center" width="120">
      <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn"><img src="docs/sponsors/fastaitoken-logo.png" alt="FastAIToken" width="100"></a><br>
      <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn"><strong>FastAIToken</strong></a>
    </td>
    <td align="left">
      <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">FastAIToken</a>の本プロジェクトへのご支援に感謝します！<br>
      <strong>大規模モデルのテキスト・画像・動画ワンストップ接続｜FastAIToken</strong><br>
      FastAIToken は Claude / GPT / Gemini / DeepSeek などの大規模モデルに対し、テキスト・画像・動画のワンストップ接続を提供します：<br>
      · ChatGPT / OpenAI 0.06x の超低倍率<br>
      · MiniMax H3 768P 0.07 元/秒<br>
      · Seedance 480P 0.1 元/秒<br>
      · 法人向けの請求書発行に対応<br>
      🎁 <a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">AiToEarn 専用リンクから登録</a>すると、限定特典を受け取れます。<br>
      公式サイト：<a href="https://www.fastaitoken.com/register?aff=AITOEARN&promo=AITOEARN&utm=aiearn">www.fastaitoken.com</a> ／ QQ サポートグループ：1054566214
    </td>
  </tr>
</table>

---

## 目次

- [主な機能](#主な機能)
- [クイックスタート](#クイックスタート)
- [MCP 統合](#mcp-統合)
- [Docker デプロイ](#docker-ワンクリックデプロイ)
- [最新情報](#最新情報)
- [コミュニティとサポート](#コミュニティとサポート)
- [推奨プロジェクト](#推奨プロジェクト)

---

## 主な機能

AiToEarn はクリエイターの完全な収益化パイプラインを中心に、4 つのエージェント機能を提供します：**収益化 · 公開 · エンゲージメント · クリエイト**。

### 💰 Monetize —— コンテンツで稼ぐ

AiToEarn の最重要目標：すべてのクリエイターが稼げるようにすること。クリエイターはプラットフォーム上でコンテンツを販売し、ブランドのプロモーションタスクを完了できます。すべての決済は成果報酬型です：

| 決済モード | 正式名称 | 意味 |
|---------|---------|------|
| **CPS** | Cost Per Sale | 売上額に基づいて決済 |
| **CPE** | Cost Per Engagement | エンゲージメント数に基づいて決済 |
| **CPM** | Cost Per Mille | 再生数に基づいて決済 |

![Monetize](presentation/monetize-cn.png)

### 📢 Publish —— コンテンツ公開

ワンクリックで 14+ の主要プラットフォームにコンテンツを配信。プラットフォームごとに手作業で投稿する日々を終わらせましょう。統一カレンダーで全プラットフォームの公開日時をスケジューリングできます。

![Publish](presentation/publish-cn.png) ![Channels](presentation/channel-cn.png)

▶ デモ動画：[YouTube — Publish](https://www.youtube.com/watch?v=5041jEKaiU8)

### 💬 Engage —— コンテンツエンゲージメント

AiToEarn ブラウザ拡張により、対応プラットフォーム全体でエンゲージメント運用を自動化：自動いいね・保存・フォロー、AI によるコメントへのスマート返信、「リンクを知りたい」「どこで購入？」など高コンバージョン信号の検出、ブランド言及のリアルタイム監視とホットトピックへの積極的な参加。

▶ デモ動画：[YouTube — Engage](https://youtu.be/-QoHNrZBmp0)

### 🎨 Create —— コンテンツ制作

コンテンツ制作ワークフローをエージェントで再構築。必要内容をエージェントに伝えるだけで、アイデアから完成品までを自動で処理します：

- **動画**：Grok / Veo / Seedance などの動画生成モデル、動画翻訳、動画編集を自動呼び出し
- **画像 / テキスト**：Nano Banana などの最新の画像モデルを呼び出し、高品質な視覚コンテンツを自動生成
- **一括生成**：タスクを一括投入すればエージェントが並列で複数コンテンツを生成。マトリックスアカウント運用や大規模配信に最適

▶ デモ動画：[YouTube — Create](https://youtu.be/y900LxIrZT4)

---

## クイックスタート

| 方法 | 対象 | デプロイ | エントリ |
|------|------|---------|---------|
| [① ウェブサイトで直接使う](#-ウェブサイトで直接使う) | すべてのユーザー | ❌ | [aitoearn.cn](https://aitoearn.cn/) · [aitoearn.ai](https://aitoearn.ai/) |
| [② MCP 統合](#mcp-統合) | Claude / Cursor などの AI アシスタントユーザー | ❌ | MCP 統合セクション参照 |
| [③ Docker デプロイ](#docker-ワンクリックデプロイ) | 自己デプロイしたいチーム | ✅ サーバー | 下記 3 コマンド |

### ① ウェブサイトで直接使う

設定不要、ブラウザを開くだけで利用できます：

- 🇨🇳 中国ユーザー：[aitoearn.cn](https://aitoearn.cn/)
- 🌍 海外ユーザー：[aitoearn.ai](https://aitoearn.ai/)

最初に何を話せばいいかわからない？アカウント登録後、下記のプロンプトをそのままチャット欄に貼り付けて送信するだけです（テーマは自分のものに差し替えてください。AI が文章作成・画像生成・投稿まで自動で行います）：

```text
「週末に家でハンドドリップコーヒーを楽しむ」について、小紅書（Rednote）の画像つき投稿を作成して、生活感のある画像 3 枚を添えて、気楽で自然な雰囲気の文章にし、できたら私の小紅書アカウントに直接公開してください。
```

---

## MCP 統合

> 前提条件：先に [API Key](https://docs.aitoearn.ai/en/use/api-key) を取得してください（設定 → API Key → 作成）。

AiToEarn は MCP プロトコルに対応するすべての AI アシスタントと連携できます。**API Key の環境に合ったアドレスを選択**してください。環境と Key が一致しないと `401` が返ります：

| 環境 | MCP アドレス | SSE アドレス |
|------|-------------|-------------|
| 中国版 | `https://aitoearn.cn/api/unified/mcp` | `https://aitoearn.cn/api/unified/sse` |
| 国際版 | `https://aitoearn.ai/api/unified/mcp` | `https://aitoearn.ai/api/unified/sse` |

### Claude Desktop

`claude_desktop_config.json` を編集し、以下を追加：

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

### Cursor / その他の AI アシスタント

MCP 設定に **MCP アドレス** と **認証ヘッダー**（`x-api-key: your-api-key`）を入力してください。各ツールの手順とスクリーンショット入り解説は [docs の MCP ガイド](https://docs.aitoearn.ai/api-reference/post-api-ai-agent-mcp) をご覧ください。

> 💡 セルフホストの場合、`aitoearn.ai` をご自身のアドレス（例：`localhost:8080`）に置き換えてください。

---

## Docker ワンクリックデプロイ

> 前提条件：[Docker](https://docs.docker.com/get-docker/) がインストール済み。3 コマンドで完結し、データベースの手動インストールは不要です：

```bash
git clone https://github.com/yikart/AiToEarn.git
cd AiToEarn
# 起動前に DOCKER_DEPLOYMENT_EN.md に従って認証キーを設定し、JWT_SECRET をエクスポートしてください。
docker compose up -d
```

起動後 **[http://localhost:8080](http://localhost:8080)** を開けばすぐに利用できます。

**強く推奨：Relay の設定** —— 公式の認証情報を借りて抖音・小紅書・TikTok などの OAuth 認可を完了でき、各プラットフォームで開発者アカウントを申請する必要がなくなります。Relay・AI モデルプロバイダー・本番環境・ストレージなどの完全なデプロイガイドは [Docker デプロイガイド](https://docs.aitoearn.ai/en/use/installer) をご覧ください。

---

## 最新情報

| 日付 | バージョン | 主な内容 |
|------|-----------|---------|
| 2026-06-23 | [v2.5](https://github.com/yikart/AiToEarn/releases/tag/v2.5.0) | Relay の設定を設定管理画面で操作可能にし、Server Relay（投稿プラットフォームの認可用）と AI Relay（プラットフォーム提供の AI モデル利用用）に分割；オープンプラットフォームを追加 |
| 2026-05-21 | [v2.4](https://github.com/yikart/AiToEarn/releases/tag/v2.4.0) | 草稿生成に HappyHorse 1.0 と Seedance 2.0 を追加。動画・图文草稿の一括生成、マルチモデル選択、参考画像・動画、対象プラットフォーム制限、文案プロンプトを強化；全新の UI スタイルを導入し、Twitter/X の探索・エンゲージメントを強化 |
| 2026-03-26 | [v2.1](https://www.aitoearn.ai/) | コンテンツ取引マーケットプレイス公開；MCP プロトコル対応——Claude、Cursor など MCP 対応の Agent や大モデルで AiToEarn を利用可能 |
| 2026-02-07 | [v1.8](https://www.aitoearn.ai/) | オフライン店舗プロモーションソリューションを追加。レストラン、小売店、民宿、美容室、ジムなど多業態に対応し、オフラインのプロモーション活動を実行可能なオンライン拡散タスクに変換。コンテンツ投稿とユーザー参加の仕組みで、店舗のオンライン露出と来店流量を拡大 |
| 2025-12-15 | [v1.4.3](https://github.com/yikart/AiToEarn/releases/tag/v1.4.3) | 「All In Agent」の始まり！コンテンツの自動生成・公開、および AiToEarn の操作を支援するスーパー AI エージェントを追加 |
| 2025-11-28 | [v1.4.0](https://github.com/yikart/AiToEarn/releases/tag/v1.4.0) | アプリ内自動更新に対応；作成画面に要約、拡張、画像生成、動画生成、タグ生成など豊富な AI 機能を追加し、Nano Banana Pro に対応 |
| 2025-11-12 | [v1.3.2](https://github.com/yikart/AiToEarn/releases/tag/v1.3.2) | オープンソースで完全に使用可能な初のバージョン |
| 2025-09-16 | [v1.0.18](https://github.com/yikart/AiToEarn/releases/tag/v1.0.18) | 初の海外展開版：FB / IG / Threads / X / YouTube / TikTok / Pinterest |
| 2025-02-26 | [v0.1.1](https://github.com/yikart/AiToEarn/releases/tag/v0.1.1) | 初のオープンソース版：小紅書 / 抖音 / 快手 / 視頻号 ワンクリック投稿 |

---

## コミュニティとサポート

ご利用中の疑問や異常は、まず [GitHub Issues](https://github.com/yikart/AiToEarn/issues) までご連絡ください。一元管理してお返しします。

機能要望やフィードバックは Issue で歓迎しますが、外部からの Pull Request は現状受け付けておりません。新機能と修正は公式チームが評価のうえ対応します。

- **Telegram**：[t.me/+447704864210](https://t.me/+447704864210)
- **企業微信（WeCom）**：下の QR コードをスキャン
- **貢献ガイド**：[docs 貢献ガイド](https://docs.aitoearn.ai/en/use/contributing)

![WeCom QR コード](presentation/wecom-qr.jpg)

---

## 推奨プロジェクト

- [AtomGit ホスティング](https://atomgit.com/yikart/AitoEarn)
- [MuseTalk](https://github.com/TMElyralab/MuseTalk)
- [video_spider](https://github.com/5ime/video_spider)
- [CosyVoice](https://github.com/FunAudioLLM/CosyVoice?tab=readme-ov-file)
- [facefusion](https://github.com/facefusion/facefusion)
- [NarratoAI](https://github.com/linyqh/NarratoAI)
- [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo)

---

MIT License · © AiToEarn Team
