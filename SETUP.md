# Hasshin AI — セットアップ & Vercelデプロイ手順

## 必要環境
- Node.js 18+
- npm / pnpm / yarn

---

## 1. Next.jsプロジェクト作成

```bash
npx create-next-app@latest hasshin-ai --typescript --tailwind --app
cd hasshin-ai
```

> Tailwindは今回使わなくてOK。インストール時に「No」でも問題なし。

---

## 2. ファイル配置

```
hasshin-ai/
├── app/
│   ├── layout.tsx       ← フォント設定はここに追加
│   └── page.tsx         ← LandingPage.jsxの内容を使う
├── components/
│   └── LandingPage.jsx  ← このファイルをここに置く
```

**app/page.tsx:**
```tsx
import LandingPage from "@/components/LandingPage";
export default function Page() {
  return <LandingPage />;
}
```

---

## 3. フォント設定（推奨）

`app/layout.tsx` でGoogle Fontsをnext/font経由に変更すると高速化できます:

```tsx
import { DM_Serif_Display, Space_Mono } from "next/font/google";

const dmSerif = DM_Serif_Display({ weight: ["400"], subsets: ["latin"], variable: "--font-serif" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono" });

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={`${dmSerif.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

---

## 4. ローカル確認

```bash
npm run dev
# http://localhost:3000 で確認
```

---

## 5. Vercelデプロイ（3ステップ）

### Option A: Vercel CLIで一発デプロイ
```bash
npm i -g vercel
vercel
# 質問に答えるだけで自動デプロイ
```

### Option B: GitHub連携（推奨）
1. GitHubにリポジトリを作成してpush
2. [vercel.com](https://vercel.com) でNew Project → GitHubリポジトリを選択
3. 「Deploy」ボタンを押すだけ → 自動でhttps://xxx.vercel.app が発行される

---

## 6. 次のステップ（Claude API連携）

```bash
npm install anthropic
```

`.env.local` に追加:
```
ANTHROPIC_API_KEY=your_api_key_here
```

`app/api/generate/route.ts` を作成してAPI Routeを実装すれば、  
フロントエンドから直接Claude APIを呼び出せます。

---

## 7. ページ構成（今後の拡張）

| パス | 内容 |
|------|------|
| `/` | ランディングページ（作成済み） |
| `/app` | ダッシュボード |
| `/app/profile` | 事務所プロフィール登録 |
| `/app/sns` | SNS投稿生成 |
| `/app/newsletter` | メルマガ生成 |
| `/app/proposal` | 提案書生成 |
| `/app/recruit` | 採用・PRコンテンツ |

---

月間運用コスト目安: **¥5,000〜7,000**
- Vercel（無料プランで十分）
- Claude API（使用量に応じて）
- Supabase（無料プランで開始可能）
