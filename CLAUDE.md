# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Align Finder CMS is a modern content management system for finding orthodontic and aesthetic medical providers (矯正歯科・美容医療・美容整形). This is a Japanese language platform that allows users to search for clinics and doctors by procedure category, view detailed profiles, reviews, and before/after photos.

**Current State**: Frontend implementation complete (Next.js 14). Backend (NestJS + Prisma + PostgreSQL) MVP is implemented.

## Development Commands

```bash
# Install dependencies
pnpm install

# Environment setup (IMPORTANT: .env is in apps/api/)
cd apps/api
cp .env.example .env
cd ../..

# Start Docker services (PostgreSQL + MinIO)
pnpm docker:up

# Initialize database
pnpm db:generate
pnpm db:migrate

# Run both frontend and backend
pnpm dev

# Run individually
pnpm dev:admin    # Frontend only (http://localhost:3000)
pnpm dev:api      # Backend only (http://localhost:3001/api)

# Build for production
pnpm build

# Run linting
pnpm lint

# Database commands
pnpm db:studio    # Open Prisma Studio
pnpm db:migrate   # Run migrations
pnpm db:generate  # Generate Prisma Client
```

## Project Structure

This is a **pnpm monorepo** with the following structure:

```
align-finder-cms/
├── apps/
│   ├── admin/              # Next.js 14 frontend
│   │   ├── src/
│   │   │   ├── app/        # Next.js App Router pages
│   │   │   ├── components/ # React components
│   │   │   │   ├── ui/     # Base UI components (shadcn/ui pattern)
│   │   │   │   └── *.tsx   # Feature components
│   │   │   └── lib/        # Utilities (utils.ts for cn() helper)
│   │   └── public/         # Static assets
│   └── api/                # NestJS backend (MVP implemented)
│       ├── src/
│       │   ├── auth/       # JWT authentication
│       │   ├── users/      # User management (ADMIN/EDITOR)
│       │   ├── articles/   # Article management (CRUD + publish)
│       │   ├── prisma/     # Prisma service
│       │   └── common/     # Guards, decorators
│       ├── prisma/
│       │   └── schema.prisma  # Database schema
│       ├── .env.example    # Environment variables template
│       └── .env            # Environment variables (create from .env.example)
├── packages/               # Shared packages (planned, currently empty)
├── docker-compose.yml      # PostgreSQL + MinIO services
└── docs/                   # Design and system documentation
    ├── 01_system_design_overview.md  # Backend architecture
    └── 02_ui_design_spec.md          # UI/UX design system
```

## Architecture

### Frontend (Implemented)

- **Framework**: Next.js 14.2.0 with App Router
- **UI Library**: React 18.3.0 with TypeScript 5.4.0
- **Styling**: Tailwind CSS 3.4.0
- **Components**: shadcn/ui pattern (components in `src/components/ui/`)
- **Icons**: Lucide React
- **Utilities**:
  - `clsx` + `tailwind-merge` via `cn()` helper in `lib/utils.ts`
  - `class-variance-authority` for component variants

### Backend (Implemented - MVP)

The backend is implemented with the following stack:

- **Framework**: NestJS 10
- **Database**: PostgreSQL 16 with Prisma 5 ORM
- **Auth**: JWT authentication with Passport (Auth0/NextAuth integration planned)
- **Storage**: Docker-based MinIO for development (S3/GCS for production planned)
- **API**: RESTful with Swagger/OpenAPI automatic documentation
- **Environment**: `.env` file located in `apps/api/.env` (not in root!)

**Current Modules:**
- **auth**: JWT strategy, token validation (`GET /api/auth/me`)
- **users**: User CRUD with role-based access (ADMIN/EDITOR)
- **articles**: Article CRUD + publish workflow with status management
- **prisma**: Database connection service (global module)
- **common**: Shared guards (JwtAuthGuard, RolesGuard) and decorators (@Roles)

## Design System (Critical)

The design system follows a strict **flat, minimalist** aesthetic. These principles MUST be followed:

### Visual Style
- **Flat design**: No shadows by default (only `shadow-sm` on hover if needed)
- **No rounded corners**: Use `rounded-none` for all components **except Avatar**
- **Avatar exception**: Only Avatars use `rounded-full`
- **Monochrome palette**: White, black, and grayscale as base
- **Single accent color**: Orange-red (`--accent`: HSL 4 90% 58%)

### Layout
- **Max width**: Container limited to `max-w-[1200px]` or `max-w-[1280px]`
- **Spacing**: Use large spacing (`p-6`, `gap-6`, `py-16~24` for sections)
- **Grid**: 12-column system, 1→2→4 columns responsive breakpoints
- **Typography**: Bold headings (font-weight 600-800), readable body text

### Colors (HSL-based CSS variables)
```css
--background: 0 0% 100%        /* White */
--foreground: 0 0% 7%          /* Near black */
--accent: 4 90% 58%            /* Orange-red */
--border: 0 0% 90%             /* Light gray */
--muted: 0 0% 96%              /* Very light gray */
```

### Components
All components follow the shadcn/ui pattern and live in `src/components/ui/`:
- **Button**: 4 variants (default, accent, outline, ghost) × 3 sizes
- **Card**: Content container with Header/Content/Footer composition
- **Avatar**: Circular profile images (only component with `rounded-full`)
- **Badge**: Status labels (3 variants)
- **RatingStars**: Star rating display with partial star support

### Accessibility
- **Contrast**: WCAG AA compliant (ratio ≥ 4.5:1)
- **Focus**: 1px outline with `outline-offset-2`
- **Images**: Use `next/image` with `loading="lazy"`, prefer webp/avif

### Responsive Breakpoints
- `sm`: 640px (mobile landscape)
- `md`: 768px (tablet)
- `lg`: 1024px (desktop)

## Key Patterns

### Component Development
1. Use shadcn/ui pattern: components in `src/components/ui/` with CVA for variants
2. Feature components in `src/components/` (e.g., `category-tile.tsx`, `header.tsx`)
3. Always use `cn()` from `@/lib/utils` for className merging
4. Follow the flat design system (no rounded corners except Avatar)

### Styling Guidelines
```tsx
// Good - follows design system
<Card className="p-6">
  <Avatar className="rounded-full" />  {/* Only exception */}
  <Button variant="accent">Submit</Button>
</Card>

// Bad - violates design system
<Card className="rounded-lg shadow-md">  {/* No rounded corners! */}
  <Button className="rounded-full">Submit</Button>  {/* No rounded corners! */}
</Card>
```

### Page Structure
Pages use the App Router pattern:
```tsx
// app/page.tsx or app/[slug]/page.tsx
export default function PageName() {
  return (
    <main className="flex-1">
      <section className="py-20 px-6">
        <div className="container max-w-[1280px] mx-auto">
          {/* Content */}
        </div>
      </section>
    </main>
  )
}
```

## Important Documentation

Refer to these docs when making architectural decisions:

1. **`docs/01_system_design_overview.md`**: Backend architecture, data models, API design
2. **`docs/02_ui_design_spec.md`**: Complete UI/UX design system specification

## Common Gotchas

1. **Rounded corners**: Never use `rounded-*` classes except `rounded-full` for Avatar
2. **Shadows**: Only use `shadow-sm` on hover states, never by default
3. **Colors**: Stick to the monochrome palette + single accent color (orange-red)
4. **Import paths**: Use `@/` alias for imports from `src/` directory
5. **Component pattern**: Follow shadcn/ui pattern with CVA for variants
6. **Monorepo**: Use `pnpm --filter <package>` for workspace-specific commands

## Future Development

Next steps for the project:
1. Implement Auth0 or NextAuth for complete authentication flow
2. Create frontend admin UI for user and article management
3. Integrate TipTap rich text editor in article editing forms
4. Add Pages and Media modules (currently commented out in Prisma schema)
5. Implement public API endpoints with caching
6. Add MinIO file upload integration for media module
