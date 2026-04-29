# 看板AI（kanban-ai）

**お店の名前と口コミから、3分でランディングページが完成する無料LPジェネレーター。**

中小事業者・個人店向け。Google検索やSNSで「自分のお店の情報ページ」が必要なのにWeb制作の予算もスキルもない店舗のために、AIが自動でLPを生成します。

## 特徴

- **業種別プリセット4種**：飲食店／美容・サロン／修理・施工／教室・スクール
- **AI自動生成**：店名・特徴・口コミを入れるだけでキャッチコピー、お店紹介、サービス、お客さまの声まで作成
- **再生成自由**：気に入らなければ何度でもAIに作り直してもらえる
- **共有URL**：生成したLPは1クリックでURLコピー、SNSや名刺に貼れる
- **完全無料／オープンソース**：MITライセンス、自分でforkして好きにカスタマイズ可

## ライブデモ

[https://kanban-ai-dun.vercel.app](https://kanban-ai-dun.vercel.app)

## 使い方（非エンジニア向け）

1. トップページの「**いますぐ作ってみる**」ボタンを押す
2. お店の情報を入力
   - 店名
   - 業種（4つから選択）
   - 営業内容や特徴（自由に書く、AIが文章にしてくれる）
   - 口コミ抜粋（任意、GoogleやSNSの声をコピペ）
   - 電話番号、住所、営業時間
3. 「ランディングページを生成」ボタンで完成
4. 気に入ったら「**共有URLをコピー**」でURLを取得
5. SNSプロフィール、名刺、看板QRなどに貼って使う

ピンと来なければツールバーの「再生成」を押すと別パターンで作り直されます。

## 開発者向けセットアップ

### 必要環境

- Node.js 20以降
- Gemini APIキー（[Google AI Studio](https://aistudio.google.com/apikey)で無料取得可）

### インストール

```bash
git clone https://github.com/harunayonezawa2026/kanban-ai.git
cd kanban-ai
npm install
```

### 環境変数

`.env.local` を作成：

```
GEMINI_API_KEY=AIza...your-key-here
```

### 起動

```bash
npm run dev
```

`http://localhost:3000` で確認。

### Vercelデプロイ

1. このリポジトリをforkまたはclone
2. [Vercel](https://vercel.com/new) で新規プロジェクト作成
3. 環境変数 `GEMINI_API_KEY` を Production / Preview / Development それぞれに設定
4. デプロイ

## 仕組み

```
ユーザー入力（店舗情報）
       ↓
POST /api/generate
       ↓
Gemini 2.5 Flash（フォールバック: 2.5 Pro → flash-latest）
       ↓
業種プリセットの色・フォント + AI生成のコピー
       ↓
sessionStorage または URL ?p= 経由でプレビュー表示
       ↓
LP（Hero / About / Services / Reviews / Contact / Footer）
```

## ファイル構成

```
app/
├── page.tsx                # トップページ
├── create/page.tsx         # 入力フォーム
├── preview/page.tsx        # プレビュー（共有URL対応）
├── demo/[industry]/page.tsx # 業種別サンプル
└── api/generate/route.ts   # Gemini生成エンドポイント

lib/
├── presets/                # 業種プリセット4種
├── gemini.ts               # Geminiクライアント（フォールバック付き）
├── generate-preset.ts      # プロンプト構築＋スキーマ検証
└── share-url.ts            # base64url ↔ Preset エンコーダ

components/
├── LandingPage.tsx         # LP全体
└── sections/               # Hero/About/Services/Reviews/Contact/Footer
```

## カスタマイズ

新しい業種プリセットを追加するには：

1. `lib/presets/your-industry.ts` を作成（既存4種を雛形に）
2. `lib/presets/types.ts` の `IndustryKey` に追加
3. `lib/presets/index.ts` の `industryKeys` 配列に追加

セクションを増やすには：

1. `components/sections/YourSection.tsx` を作成
2. `lib/presets/types.ts` の `Preset` 型を拡張
3. `components/LandingPage.tsx` で組み込み
4. `lib/generate-preset.ts` のスキーマガイドにフィールドを追加

## ライセンス

MIT License — 商用利用・改変・再配布、自由にどうぞ。

## クレジット

中小事業者がAIで自分のLPを持てる世界を目指して。
