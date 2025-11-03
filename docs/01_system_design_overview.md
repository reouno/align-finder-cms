# 目的
“最短・シンプル・フラットUI”で動くミニCMSを **React(Next.js)** + **NestJS** + **Prisma(PostgreSQL)** で構築。まずは article/page の固定型で最速着手、後から content_types で汎用化可能な道を残す。

---

## 技術スタック
- **フロント**: Next.js 14 (App Router), React 18
  - Tailwind CSS, shadcn/ui（Card/Input/Button…）
  - React Hook Form + Zod（フォーム検証）
  - TanStack Query（データ取得/キャッシュ）
  - TipTap（リッチテキスト）
  - Auth: Auth0 or NextAuth(JWT) → Bearer でAPIへ
- **API**: NestJS 10
  - Prisma + PostgreSQL
  - Passport-JWT（RBAC: admin/editor）
  - 画像: S3/GCS（開発はローカル、Sharpでサムネ）
  - Swagger(OpenAPI) 自動生成
  - 公開APIは短TTLキャッシュ or Next.js ISR
- **インフラ（推奨）**
  - Dev: docker-compose（postgres, redis, minio）
  - Prod: Next.js→Vercel / API→Cloud Run / DB→Cloud SQL / Storage→GCS

---

## データモデル（MVP）
### 固定型で開始
- **articles**: id, slug, title, body_json(JSONB), status(draft/published), cover_url, tags(string[]), published_at, updated_at, author_id
- **pages**: id, slug, title, body_json(JSONB), status, published_at, updated_at
- **media_assets**: id, filename, url, mime, width, height, size, meta(JSONB)
- **users**: id, email, name, role(enum: admin/editor)

### 汎用化への布石（必要時）
- **content_types**: id, key, name, schema_json(JSONB)
- **entries**: id, type_id(FK), slug, status, title, body_json(JSONB), published_at, updated_at, author_id
- **entry_versions**（任意）: entry_id, snapshot_json, created_at

---

## API 設計（最小）
- **Auth**
  - `GET /auth/me`（トークン検証）
- **Articles**
  - `GET /content/articles`（一覧・クエリ: q, status, page, limit）
  - `POST /content/articles`（作成）
  - `GET /content/articles/:id`
  - `PATCH /content/articles/:id`
  - `POST /content/articles/:id/publish`
- **Pages**（articles と同等）
- **Media**
  - `POST /media/upload`（プリサインURL or 直アップロード）
  - `GET /media/:id`
- **Public**（公開専用・キャッシュ可）
  - `GET /public/articles?slug=...`
  - `GET /public/pages?slug=...`

---

## ディレクトリ構成（pnpm ワークスペース）
```
apps/
  admin/          # Next.js (管理UI + 公開フロント)
  api/            # NestJS
packages/
  ui/             # 共通UI（shadcn拡張）
  types/          # 型共有（OpenAPI→自動生成 or Zod）
infra/
  docker-compose.yml  # dev: postgres, redis, minio(optional)
```

---

## Prisma スキーマ例（固定型で開始）
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  ADMIN
  EDITOR
}

enum Status {
  DRAFT
  PUBLISHED
}

model User {
  id    String @id @default(cuid())
  email String @unique
  name  String?
  role  Role   @default(EDITOR)
  articles Article[]
}

model Article {
  id           String  @id @default(cuid())
  slug         String  @unique
  title        String
  bodyJson     Json
  status       Status  @default(DRAFT)
  coverUrl     String?
  tags         String[]
  publishedAt  DateTime?
  updatedAt    DateTime @updatedAt
  author       User?    @relation(fields: [authorId], references: [id])
  authorId     String?
}

model Page {
  id           String  @id @default(cuid())
  slug         String  @unique
  title        String
  bodyJson     Json
  status       Status  @default(DRAFT)
  publishedAt  DateTime?
  updatedAt    DateTime @updatedAt
}

model MediaAsset {
  id       String @id @default(cuid())
  filename String
  url      String
  mime     String
  width    Int?
  height   Int?
  size     Int?
  meta     Json?
}
```

---

## NestJS 構成
```
apps/api/src/
  main.ts
  app.module.ts
  common/
    guards/jwt-auth.guard.ts
    decorators/roles.decorator.ts
    guards/roles.guard.ts
  auth/
    auth.module.ts
    jwt.strategy.ts
  articles/
    articles.module.ts
    articles.controller.ts
    articles.service.ts
    dto/
      create-article.dto.ts
      update-article.dto.ts
  pages/
    ...
  media/
    ...
```

### DTO（Zod 互換型で最小）
```ts
// create-article.dto.ts
import { IsEnum, IsOptional, IsString, IsArray } from 'class-validator';
import { Status } from '@prisma/client';

export class CreateArticleDto {
  @IsString() title: string;
  @IsString() slug: string;
  bodyJson: unknown; // 任意 JSON
  @IsOptional() @IsString() coverUrl?: string;
  @IsArray() @IsString({ each: true }) tags: string[] = [];
  @IsOptional() @IsEnum(Status) status?: Status;
}
```

### Controller（抜粋）
```ts
// articles.controller.ts
@Post()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN','EDITOR')
create(@Body() dto: CreateArticleDto) {
  return this.articles.create(dto);
}

@Get()
findAll(@Query('q') q?: string, @Query('status') status?: string) {
  return this.articles.findAll({ q, status });
}

@Post(':id/publish')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
publish(@Param('id') id: string) {
  return this.articles.publish(id);
}
```

### Service（抜粋）
```ts
// articles.service.ts
async findAll({ q, status }: { q?: string; status?: string }) {
  return this.prisma.article.findMany({
    where: {
      AND: [
        q ? { OR: [{ title: { contains: q, mode: 'insensitive' } }, { slug: { contains: q, mode: 'insensitive' } }] } : {},
        status ? { status: status as any } : {},
      ],
    },
    orderBy: { updatedAt: 'desc' },
  });
}
```

### Swagger（OpenAPI）
- `@nestjs/swagger` 導入 → `http://localhost:3000/api` でUI
- `npx openapi-typescript http://localhost:3000/api-json -o packages/types/api.d.ts` で型共有

---

## Next.js（管理UI）構成
```
apps/admin/src/app/
  layout.tsx
  page.tsx              # ダッシュボード
  (auth)/signin/page.tsx
  content/
    articles/page.tsx   # 一覧
    articles/new/page.tsx
    articles/[id]/page.tsx
  media/page.tsx
```

### UI 指針（フラット）
- カラーパレット: 白/グレー/黒 + アクセント1色
- 余白大きめ（p-6, gap-4）、線より余白で階層化
- コンポーネントは shadcn/ui（Card, Button, Input, Dropdown）

### TanStack Query + RHF + Zod（記事編集）
```tsx
const form = useForm<z.infer<typeof ArticleSchema>>({ resolver: zodResolver(ArticleSchema) });
const { data, isLoading } = useQuery({ queryKey: ['article', id], queryFn: () => api.getArticle(id) });
const mutation = useMutation({ mutationFn: api.updateArticle, onSuccess: () => queryClient.invalidateQueries(['article-list']) });

<form onSubmit={form.handleSubmit(values => mutation.mutate(values))}>
  <Input {...form.register('title')} />
  <SlugInput ... />
  <TipTapEditor value={form.watch('bodyJson')} onChange={v => form.setValue('bodyJson', v)} />
  <Button type="submit">保存</Button>
  <Button onClick={() => api.publish(id)}>公開</Button>
</form>
```

### TipTap 最小設定
- StarterKit + Link + Image（画像は Media でアップ後、URL挿入）

---

## 認証・認可
- **認証**: Auth0 or NextAuth → API へ Bearer/JWT 送信
- **API**: Passport-JWT + JWKS 検証
- **認可**: `@Roles('ADMIN'|'EDITOR')` ガード

---

## メディアアップロード
- 開発: ローカル or MinIO
- 本番: S3/GCS（**推奨: プリサインURL直アップロード**）
- 画像処理: Sharp（サムネ/リサイズ）

---

## キャッシュ戦略
- 管理API: 非キャッシュ（即時反映）
- 公開API: Redis 30〜120秒 or Next.js ISR（静的化できるページは ISR）

---

## 環境変数（例）
```
DATABASE_URL=postgresql://user:pass@localhost:5432/cms
JWT_AUDIENCE=...
JWT_ISSUER=...
AUTH0_DOMAIN=...
AUTH0_CLIENT_ID=...
AUTH0_CLIENT_SECRET=...
STORAGE_BUCKET=...
STORAGE_ENDPOINT=...
```

---

## docker-compose（dev例）
```yaml
version: '3.9'
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: cms
    ports: ["5432:5432"]
    volumes:
      - dbdata:/var/lib/postgresql/data
  minio:
    image: minio/minio
    command: server /data
    environment:
      MINIO_ROOT_USER: minio
      MINIO_ROOT_PASSWORD: minio123
    ports: ["9000:9000", "9001:9001"]
    volumes:
      - miniodata:/data
volumes:
  dbdata:
  miniodata:
```

---

## スクリプト & コマンド（雛形）
- **初期化**
  - `pnpm i`
  - `pnpm -w dlx prisma migrate dev`
- **API**
  - `pnpm --filter api dev`（`nest start --watch`）
- **Admin**
  - `pnpm --filter admin dev`（`next dev`）
- **型生成**
  - `pnpm -w dlx openapi-typescript http://localhost:3000/api-json -o packages/types/api.d.ts`

---

## 最短タスクリスト（エージェント実装順）
1) ワークスペース/リポ初期化（pnpm, eslint, prettier, turbo 任意）
2) docker-compose で Postgres 起動
3) Prisma スキーマ作成 → `migrate dev`
4) NestJS: auth/article/page/media モジュール scaffold、JWT ガード
5) Swagger 有効化、OpenAPI 型生成パイプライン
6) Next.js: layout & ナビ、記事一覧/編集/新規 画面
7) TipTap 導入（StarterKit, Link, Image）
8) 画像アップロード（開発は MinIO 直 or API 経由）
9) 公開APIと ISR を配線（/public/... → フロント側で静的化）
10) ロールガードと最低限のE2E（作成→編集→公開）

---

## 汎用化フェーズへの移行（必要時）
- content_types + entries を追加、Editor UI で schema_json を定義→動的フォーム生成
- 差分/履歴（entry_versions）と下書きプレビューURL
- Webhook/再生成（公開キャッシュ/ISR 失効）

---

## デザイン指針（フラット）
- 角丸: `rounded-2xl`、影: `shadow-sm` 程度、枠線は薄めか無し
- グリッド/余白ベースのレイアウト、アイコンは lucide-react
- 状態（ドラフト/公開）は Badge で色分け

---

### これで“最短・シンプル”に着手可能。次はこの設計でスキャフォールドを自動生成→CRUD接続→アップロード→公開API まで一気に組み上げる。

