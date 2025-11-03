# Align Finder CMS

矯正歯科・美容医療・美容整形のプロバイダー検索プラットフォームのためのモダンCMS

## 📋 プロジェクト概要

Align Finder CMSは、矯正歯科・美容医療・美容整形のクリニックやドクター情報を管理・公開するためのコンテンツマネジメントシステムです。ユーザーが施術カテゴリから最適なプロバイダーを見つけ、詳細情報やレビュー、Before/After写真などを確認できるプラットフォームを提供します。

### 主な機能

- **プロバイダー検索**: カテゴリ別・施術別にプロバイダーを検索
- **詳細プロフィール**: ドクターの経歴、専門分野、患者レビュー、写真ギャラリー
- **レーティングシステム**: 総合評価と詳細な評価項目
- **レスポンシブデザイン**: モバイルファーストのUIデザイン
- **CMSバックエンド** (計画中): 記事・ページ管理、メディア管理、ユーザー管理

## 🏗️ プロジェクト構成

本プロジェクトは **pnpm workspaces** を使用したモノレポ構成です。

```
align-finder-cms/
├── apps/
│   └── admin/              # Next.js 14 フロントエンドアプリ
│       ├── src/
│       │   ├── app/        # App Router (Next.js 14)
│       │   ├── components/ # UIコンポーネント
│       │   └── lib/        # ユーティリティ
│       └── public/         # 静的アセット
├── packages/               # 共有パッケージ（将来的に使用）
├── docs/                   # プロジェクトドキュメント
│   ├── 01_system_design_overview.md
│   └── 02_ui_design_spec.md
└── pnpm-workspace.yaml     # ワークスペース設定
```

## 🚀 技術スタック

### フロントエンド（実装済み）

- **[Next.js 14.2.0](https://nextjs.org/)** - React メタフレームワーク（App Router）
- **[React 18.3.0](https://react.dev/)** - UIライブラリ
- **[TypeScript 5.4.0](https://www.typescriptlang.org/)** - 型安全性
- **[Tailwind CSS 3.4.0](https://tailwindcss.com/)** - ユーティリティファーストCSS
- **[shadcn/ui](https://ui.shadcn.com/)** パターン - カスタムUIコンポーネント
- **[Lucide React](https://lucide.dev/)** - SVGアイコンライブラリ

### バックエンド（計画中）

- **NestJS 10** - Node.jsフレームワーク
- **Prisma** - ORMライブラリ
- **PostgreSQL** - データベース
- **Auth0/NextAuth** - 認証システム
- **S3/GCS** - メディアストレージ

## 📦 セットアップ

### 必要な環境

- Node.js 20.x 以上
- pnpm 10.20.0 以上

### インストール

```bash
# リポジトリのクローン
git clone <repository-url>
cd align-finder-cms

# 依存関係のインストール
pnpm install
```

## 🛠️ 開発

### 開発サーバーの起動

```bash
# Next.js 開発サーバー起動（http://localhost:3000）
pnpm dev
```

### ビルド

```bash
# プロダクションビルド
pnpm build
```

### Lint

```bash
# ESLint実行
pnpm lint
```

## 🎨 デザインシステム

### デザイン方針

- **ミニマリズム**: フラットデザイン、影なし（ホバー時のみ `shadow-sm`）
- **モノトーン**: 白黒グレースケールベース + アクセントカラー1色（オレンジレッド）
- **角丸なし**: `rounded-none` が基本（Avatarのみ `rounded-full`）
- **高コントラスト**: WCAG AA準拠（コントラスト比 >= 4.5:1）

### カラーパレット

CSS変数で管理されたHSLベースのカラーシステム：

- `--background`: 0 0% 100% (白)
- `--foreground`: 0 0% 7% (ダークグレー/黒)
- `--accent`: 4 90% 58% (オレンジレッド)
- `--border`: 0 0% 90% (ライトグレー)

### レスポンシブブレイクポイント

| サイズ | ブレイクポイント | 用途 |
|--------|----------------|------|
| `sm` | 640px | スマートフォン横向き |
| `md` | 768px | タブレット |
| `lg` | 1024px | デスクトップ |

### 主要コンポーネント

- **Button**: 4バリアント（default, accent, outline, ghost）× 3サイズ
- **Card**: コンテンツコンテナ（Header, Content, Footer）
- **Avatar**: プロフィール画像（円形、フォールバック対応）
- **Badge**: ステータスラベル（3バリアント）
- **RatingStars**: 星評価表示（部分星対応）

## 📚 ドキュメント

詳細な設計・仕様書は `docs/` ディレクトリに格納されています：

- **[システム設計概要](docs/01_system_design_overview.md)** - 技術スタック、データモデル、API設計
- **[UIデザイン仕様](docs/02_ui_design_spec.md)** - デザインシステム、コンポーネントガイドライン

## 🗺️ ロードマップ

### ✅ 完了

- [x] Next.js 14 フロントエンド実装
- [x] shadcn/ui スタイルのコンポーネントライブラリ
- [x] トップページ（プロバイダー一覧）
- [x] プロバイダー詳細ページ（`/doctor/[slug]`）
- [x] レスポンシブデザイン実装
- [x] デザインシステム定義

### 🚧 計画中

- [ ] NestJS APIバックエンド
- [ ] PostgreSQL + Prisma セットアップ
- [ ] 認証システム（Auth0/NextAuth）
- [ ] CMSコンテンツ管理機能
  - [ ] 記事/ページ管理
  - [ ] メディアアップロード
  - [ ] 下書き/公開ワークフロー
- [ ] 検索・フィルタリング機能
- [ ] ソート機能
- [ ] Docker開発環境

## 🤝 コントリビューション

本プロジェクトはプライベートプロジェクトです。

## 📄 ライセンス

非公開

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
