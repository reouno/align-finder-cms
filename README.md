# Align Finder CMS

矯正歯科・美容医療・美容整形のプロバイダー検索プラットフォームのためのモダンCMS

## 📋 プロジェクト概要

Align Finder CMSは、矯正歯科・美容医療・美容整形のクリニックやドクター情報を管理・公開するためのコンテンツマネジメントシステムです。ユーザーが施術カテゴリから最適なプロバイダーを見つけ、詳細情報やレビュー、Before/After写真などを確認できるプラットフォームを提供します。

### 主な機能

- **プロバイダー検索**: カテゴリ別・施術別にプロバイダーを検索
- **詳細プロフィール**: ドクターの経歴、専門分野、患者レビュー、写真ギャラリー
- **レーティングシステム**: 総合評価と詳細な評価項目
- **レスポンシブデザイン**: モバイルファーストのUIデザイン
- **CMSバックエンド**: ユーザー管理、記事管理（MVP実装済み）

## 🏗️ プロジェクト構成

本プロジェクトは **pnpm workspaces** を使用したモノレポ構成です。

```
align-finder-cms/
├── apps/
│   ├── admin/              # Next.js 14 フロントエンドアプリ
│   │   ├── src/
│   │   │   ├── app/        # App Router (Next.js 14)
│   │   │   ├── components/ # UIコンポーネント
│   │   │   └── lib/        # ユーティリティ
│   │   └── public/         # 静的アセット
│   └── api/                # NestJS バックエンドAPI（MVP実装済み）
│       ├── src/
│       │   ├── auth/       # JWT認証
│       │   ├── users/      # ユーザー管理（ADMIN/EDITOR）
│       │   ├── articles/   # 記事管理（CRUD + 公開機能）
│       │   ├── prisma/     # Prismaサービス
│       │   └── common/     # ガード、デコレーター
│       └── prisma/
│           └── schema.prisma  # データベーススキーマ
├── packages/               # 共有パッケージ（将来使用予定）
├── docs/                   # プロジェクトドキュメント
│   ├── 01_system_design_overview.md
│   └── 02_ui_design_spec.md
├── docker-compose.yml      # PostgreSQL + MinIO
├── .env.example            # 環境変数テンプレート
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

### バックエンド（実装済み）

- **[NestJS 10](https://nestjs.com/)** - Node.jsフレームワーク
- **[Prisma 5](https://www.prisma.io/)** - ORMライブラリ
- **[PostgreSQL 16](https://www.postgresql.org/)** - データベース
- **[Passport JWT](https://www.passportjs.org/)** - JWT認証
- **[Swagger/OpenAPI](https://swagger.io/)** - API自動ドキュメント
- **[Docker Compose](https://docs.docker.com/compose/)** - 開発環境（PostgreSQL + MinIO）

### 将来実装予定

- **Auth0/NextAuth** - 完全な認証システム
- **TipTap** - リッチテキストエディタ
- **TanStack Query** - データフェッチング
- **MinIO/S3** - メディアストレージ

## 📦 セットアップ

### 必要な環境

- **Node.js** 20.x 以上
- **pnpm** 10.20.0 以上
- **Docker Desktop** - PostgreSQL と MinIO 用

### 1. 依存関係のインストール

```bash
# リポジトリのクローン
git clone <repository-url>
cd align-finder-cms

# 依存関係のインストール
pnpm install
```

### 2. 環境変数の設定

バックエンドAPIの環境変数ファイルを作成：

```bash
cd apps/api
cp .env.example .env
cd ../..
```

デフォルト値はローカル開発用に設定済みです。必要に応じて `apps/api/.env` を編集してください。

### 3. Docker サービスの起動

PostgreSQL と MinIO を起動：

```bash
pnpm docker:up
```

起動されるサービス：
- **PostgreSQL**: `localhost:5432`
- **MinIO API**: `localhost:9000`
- **MinIO Console**: `localhost:9001`

停止する場合：

```bash
pnpm docker:down
```

### 4. データベースの初期化

Prisma Client を生成してマイグレーションを実行：

```bash
# Prisma Client生成
pnpm db:generate

# データベースマイグレーション実行
pnpm db:migrate
```

マイグレーション名を聞かれたら `init` と入力してください。

### 5. 管理者ユーザーの作成（オプション）

Prisma Studio を使用して管理者ユーザーを作成：

```bash
pnpm db:studio
```

ブラウザで `http://localhost:5555` が開きます：

1. `User` モデルに移動
2. 「Add record」をクリック
3. 入力：
   - **email**: `admin@example.com`
   - **name**: `Admin User`
   - **role**: `ADMIN`
4. 「Save」をクリック

### 6. 開発サーバーの起動

**フロントエンド + バックエンド両方起動:**

```bash
pnpm dev
```

**個別に起動する場合:**

```bash
# フロントエンドのみ
pnpm dev:admin

# バックエンドのみ
pnpm dev:api
```

### 7. セットアップ確認

**1. API ヘルスチェック:**

```bash
curl http://localhost:3001/api
```

期待される結果:
```json
{"status":"ok","message":"Align Finder CMS API is running"}
```

**2. Swagger ドキュメント:**

ブラウザで `http://localhost:3001/api` を開く

**3. フロントエンド:**

ブラウザで `http://localhost:3000` を開く

## 🛠️ 開発

### 利用可能なコマンド

#### 開発
```bash
pnpm dev              # フロントエンド + バックエンド並列起動
pnpm dev:admin        # フロントエンドのみ
pnpm dev:api          # バックエンドのみ
```

#### ビルド
```bash
pnpm build            # 両方ビルド
pnpm build:admin      # フロントエンドのみ
pnpm build:api        # バックエンドのみ
pnpm lint             # ESLint実行
```

#### データベース
```bash
pnpm db:generate      # Prisma Client生成
pnpm db:migrate       # マイグレーション実行
pnpm db:push          # スキーマをDBにプッシュ（開発専用）
pnpm db:studio        # Prisma Studio起動
```

#### Docker
```bash
pnpm docker:up        # PostgreSQL + MinIO起動
pnpm docker:down      # サービス停止
```

### プロジェクト構成（詳細）

```
apps/api/src/
├── auth/                    # 認証モジュール
│   ├── auth.service.ts      # JWT生成・検証
│   ├── jwt.strategy.ts      # Passport JWT戦略
│   └── auth.controller.ts   # GET /auth/me
├── users/                   # ユーザー管理モジュール
│   ├── users.service.ts     # CRUD操作
│   ├── users.controller.ts  # RESTエンドポイント
│   └── dto/                 # データ転送オブジェクト
├── articles/                # 記事管理モジュール
│   ├── articles.service.ts  # CRUD + 公開機能
│   ├── articles.controller.ts
│   └── dto/
├── prisma/                  # Prismaサービス
│   ├── prisma.service.ts    # DB接続管理
│   └── prisma.module.ts
├── common/                  # 共通機能
│   ├── guards/              # JwtAuthGuard, RolesGuard
│   └── decorators/          # @Roles() デコレーター
├── app.module.ts            # ルートモジュール
└── main.ts                  # エントリーポイント
```

## 🌐 API エンドポイント

### 認証
- `GET /api/auth/me` - 現在のユーザー情報取得（JWT必須）

### ユーザー管理（認証必須）
- `GET /api/users` - ユーザー一覧
- `GET /api/users/:id` - ユーザー詳細
- `POST /api/users` - ユーザー作成（Admin専用）
- `PATCH /api/users/:id` - ユーザー更新（Admin専用）
- `DELETE /api/users/:id` - ユーザー削除（Admin専用）

### 記事管理
- `GET /api/articles` - 記事一覧（ページネーション・フィルター対応）
- `GET /api/articles/:id` - 記事詳細（ID指定）
- `GET /api/articles/slug/:slug` - 記事詳細（slug指定）
- `POST /api/articles` - 記事作成（認証必須）
- `PATCH /api/articles/:id` - 記事更新（認証必須）
- `POST /api/articles/:id/publish` - 記事公開（Admin専用）
- `DELETE /api/articles/:id` - 記事削除（Admin専用）

**認証方法:**

```bash
# Authorizationヘッダーに JWT Bearer トークンを含める
Authorization: Bearer <your-jwt-token>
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

## 🔧 トラブルシューティング

### データベース接続エラー

```bash
# Dockerコンテナが起動しているか確認
docker ps

# DATABASE_URLが正しいか確認
cat .env | grep DATABASE_URL

# Dockerサービスを再起動
pnpm docker:down && pnpm docker:up
```

### Prisma Clientエラー

```bash
# Prisma Clientを再生成
pnpm db:generate

# データベースをリセット（⚠️ 全データ削除）
pnpm db:push --force-reset
```

### ポート競合エラー

使用ポート:
- **Frontend**: 3000
- **API**: 3001
- **PostgreSQL**: 5432
- **MinIO API**: 9000
- **MinIO Console**: 9001

他のアプリが使用している場合は、`.env` や `docker-compose.yml` でポートを変更してください。

## 📚 ドキュメント

詳細な設計・仕様書は `docs/` ディレクトリに格納されています：

- **[システム設計概要](docs/01_system_design_overview.md)** - 技術スタック、データモデル、API設計
- **[UIデザイン仕様](docs/02_ui_design_spec.md)** - デザインシステム、コンポーネントガイドライン
- **[CLAUDE.md](CLAUDE.md)** - Claude Code向けガイド

## 🗺️ ロードマップ

### ✅ 完了

- [x] Next.js 14 フロントエンド実装
- [x] shadcn/ui スタイルのコンポーネントライブラリ
- [x] トップページ（プロバイダー一覧）
- [x] プロバイダー詳細ページ（`/doctor/[slug]`）
- [x] レスポンシブデザイン実装
- [x] デザインシステム定義
- [x] **NestJS APIバックエンド基盤**
- [x] **PostgreSQL + Prisma セットアップ**
- [x] **JWT認証基盤**
- [x] **Docker開発環境**
- [x] **ユーザー管理API（CRUD）**
- [x] **記事管理API（CRUD + 公開機能）**

### 🚧 開発中・計画中

- [ ] 認証システム実装（Auth0/NextAuth統合）
- [ ] フロントエンド管理画面
  - [ ] ユーザー管理UI
  - [ ] 記事管理UI
  - [ ] TipTap エディタ統合
- [ ] 公開API＋キャッシング
- [ ] ページ管理機能（将来）
- [ ] メディアアップロード機能（MinIO統合）
- [ ] 検索・フィルタリング強化
- [ ] ソート機能

## 🤝 コントリビューション

本プロジェクトはプライベートプロジェクトです。

## 📄 ライセンス

非公開

---

**Built with ❤️ using Next.js, NestJS, TypeScript, and Tailwind CSS**
