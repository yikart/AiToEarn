<div align="center">

<a href="https://docs.aitoearn.ai/zh/home"><img src="presentation/aitoearn-logo.png" alt="AiToEarn" width="360"></a>

**OPC（一人会社）のための AI コンテンツマーケティングエージェント**

[![Stars](https://img.shields.io/github/stars/yikart/AiToEarn?style=flat-square&color=3ECF8E&logo=github)](https://github.com/yikart/AiToEarn/stargazers)
[![License](https://img.shields.io/badge/license-MIT-3ECF8E?style=flat-square)](LICENSE)
[![Node](https://img.shields.io/badge/node-20.18.x-3ECF8E?style=flat-square&logo=node.js)](https://nodejs.org/about/releases)
[![Docs](https://img.shields.io/badge/docs-aitoearn.ai-3ECF8E?style=flat-square)](https://docs.aitoearn.ai/en/home)

<a href="https://trendshift.io/repositories/20785"><img src="https://trendshift.io/api/badge/repositories/20785" alt="Trendshift"></a>

[简体中文](README.md) · [English](README_EN.md) · 日本語

</div>

**収益化 · 公開 · エンゲージメント · クリエイト —— AI によるコンテンツ収益化のオールインワンプラットフォーム。**

AiToEarn は AI エージェントの自動化により、OPC（一人会社）、クリエイター、ブランド、企業が世界中の主要プラットフォームでコンテンツを構築・配信・収益化するのを支援します。

- **中国**：抖音（Douyin） · 小紅書（Rednote） · 快手（Kuaishou） · bilibili · 視頻号（WeChat Channels） · 微信公式アカウント
- **グローバル**：TikTok · YouTube · Facebook · Instagram · Threads · X（Twitter） · Pinterest · LinkedIn

---

## AI アシスタントプラグイン

MCP サーバーに加え、AiToEarn には **プラグインとスキルバンドル** が付属しています。作成 → 編集 → 投稿 → 収益化までの全工程をカバーし、複雑なプロンプトは不要です。

お使いのクライアントにインストール用のプロンプトがある場合は、中国版または国際版のコードブロックの右上にあるコピーボタンを押してください。コピーしたプロンプトをクライアントのチャット欄に貼り付けてください。各クライアントにインストールするのはどちらか一方です。中国版と国際版の OAuth 認証は個別に行います。

<table>
<thead>
<tr><th>クライアント</th><th>中国版</th><th>国際版</th></tr>
</thead>
<tbody>
<tr>
<th>WorkBuddy</th>
<td colspan="2">WorkBuddy の「专家」ページで <code>aitoearn</code> を検索し、「<strong>自媒体运营增长变现专家</strong>」を開いてチャットを開始します。インストールは不要です。<br><img src="assets/workbuddy-expert.png" alt="WorkBuddy 公式エキスパート「自媒体运营增长变现专家」" width="460"></td>
</tr>
<tr>
<th>DeepSeek Harness</th>
<td colspan="2">クライアントの <a href="https://dshmarket.com/browse/">dsh-market</a> で <code>aitoearn</code> を検索してインストールします。中国版または国際版を選び、<a href="skills/dsh-plugin-aitoearn/README.md#oauth-%E6%8E%88%E6%9D%83">OAuth 認証の手順</a>に従ってください。</td>
</tr>
<tr>
<th>Codex</th>
<td>

```text
Codex 用の AiToEarn プラグインをインストールしてください（中国版 aitoearn.cn）。
https://github.com/yikart/AiToEarn/tree/main/skills/codex-plugin-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
<td>

```text
Codex 用の AiToEarn プラグインをインストールしてください（国際版 aitoearn.ai）。
https://github.com/yikart/AiToEarn/tree/main/skills/codex-plugin-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
</tr>
<tr>
<th>Trae</th>
<td>

```text
Trae 用の AiToEarn スキルをインストールしてください（中国版 aitoearn.cn）。
https://github.com/yikart/AiToEarn/tree/main/skills/trae-skill-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
<td>

```text
Trae 用の AiToEarn スキルをインストールしてください（国際版 aitoearn.ai）。
https://github.com/yikart/AiToEarn/tree/main/skills/trae-skill-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
</tr>
<tr>
<th>豆包</th>
<td>

```text
豆包 用の AiToEarn スキルをインストールしてください（中国版 aitoearn.cn）。
https://github.com/yikart/AiToEarn/tree/main/skills/doubao-skill-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
<td>

```text
豆包 用の AiToEarn スキルをインストールしてください（国際版 aitoearn.ai）。
https://github.com/yikart/AiToEarn/tree/main/skills/doubao-skill-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
</tr>
<tr>
<th>千问</th>
<td>

```text
千问 用の AiToEarn スキルをインストールしてください（中国版 aitoearn.cn）。
https://github.com/yikart/AiToEarn/tree/main/skills/qwen-skill-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
<td>

```text
千问 用の AiToEarn スキルをインストールしてください（国際版 aitoearn.ai）。
https://github.com/yikart/AiToEarn/tree/main/skills/qwen-skill-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
</tr>
<tr>
<th>千问办公</th>
<td>

```text
千问办公 用の AiToEarn プラグインをインストールしてください（中国版 aitoearn.cn）。
https://github.com/yikart/AiToEarn/tree/main/skills/qwenwork-plugin-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
<td>

```text
千问办公 用の AiToEarn プラグインをインストールしてください（国際版 aitoearn.ai）。
https://github.com/yikart/AiToEarn/tree/main/skills/qwenwork-plugin-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
</tr>
<tr>
<th>Kimi Work</th>
<td>

```text
Kimi Work 用の AiToEarn プラグインをインストールしてください（中国版 aitoearn.cn）。
https://github.com/yikart/AiToEarn/tree/main/skills/kimi-plugin-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
<td>

```text
Kimi Work 用の AiToEarn プラグインをインストールしてください（国際版 aitoearn.ai）。
https://github.com/yikart/AiToEarn/tree/main/skills/kimi-plugin-aitoearn
このパッケージのディレクトリだけをダウンロードし、リポジトリ全体のクローンは避けてください。
パッケージ内の README.md と 安装提示词.md に従ってインストールし、OAuth 認証を案内してください。
最後に、利用可能な投稿先チャンネルを一覧表示して動作を確認してください。
```

</td>
</tr>
</tbody>
</table>

> ⚠️ **Codex で中国サイトを使う場合は MCP 接続タイプを DCR に変更してください**：設定 → プラグイン → MCP → AiToEarn の server で、接続タイプを「自動」から「動的クライアント登録 (DCR)」に変更してから「認証」をクリックし、OAuth 認証を完了します。CLI の対応オプションは `codex mcp login aitoearn-cn --oauth-client-registration dcr` で、省略できません（省略すると既定のログイン方式がサーバーから `chatgpt.com` への到達を前提とするため、中国サイトでは到達できず、認証ページで「アプリケーション設定エラー」が発生します）。

> 🔐 **プラグインは OAuth 認証に全面移行しました（API Key は不要です）。** 旧版をインストール済みの方は、古いプラグインと MCP/コネクタ設定（API Key を含む）を削除してから再インストールし、案内に従って MCP 接続から OAuth 認証を完了してください。

プラットフォームごとのインストール方法と詳細は [AiToEarn ドキュメント](https://docs.aitoearn.ai/en/use/installer-pack) をご覧ください。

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
      <strong>MiniMax H3 動画生成 API｜秘塔科技</strong><br>
      秘塔科技は高コストパフォーマンスな MiniMax H3 動画生成サービスを提供しています：<strong>768P はわずか 0.09 元/秒、2K はわずか 0.15 元/秒</strong>。ネイティブ 2K と音声・映像の同期に対応し、API は <strong>OpenAI プロトコル</strong>と互換性があり、<strong>ComfyUI</strong> にも対応しています。GPU を自前で用意する必要はありません。<br>
      🎁 <a href="https://metaso.cn/minimax-h3/?s=ATE">AiToEarn 専用リンクから登録</a>すると、無料クレジットと限定特典を受け取れます。<br>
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
