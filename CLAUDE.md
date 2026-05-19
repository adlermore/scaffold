# CLAUDE.md — Project Intelligence File

This file is read by Claude Code at the start of every session. Follow all rules strictly.

---

## 🏗 Stack & Versions

- **Framework**: Next.js (latest) — App Router only, NO Pages Router, NO `src/` folder
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Auth**: Auth.js v5 (NextAuth)
- **ORM**: Prisma + PostgreSQL
- **HTTP Client**: Axios (via `/services` layer)
- **State**: React Context API only (no Redux, no Zustand)
- **i18n**: next-intl — 3 locales: `en` (default), `ru`, `hy`
- **Package manager**: pnpm

---

## 📁 Folder Architecture — Layer-Based

```
app/                              # Next.js App Router pages & layouts
  [locale]/                       # Locale segment — ALL pages live here
    (auth)/                       # Auth route group (no layout chrome)
      login/page.tsx
      register/page.tsx
    (root)/                       # Main app route group
      dashboard/page.tsx
    api/
      auth/[...nextauth]/route.ts
    actions/                      # Server Actions
    layout.tsx                    # Locale root layout (NextIntlClientProvider)
    page.tsx                      # Home page

components/
  ui/                             # shadcn/ui primitives (auto-generated, don't edit manually)
  layout/                         # Header, Footer, Sidebar, Nav
  shared/                         # Reusable app-level components
  forms/                          # Form components

context/                          # React Context providers + hooks
hooks/                            # Custom React hooks (use-*.ts)
services/                         # Axios API call functions (grouped by domain)
lib/                              # Config instances (prisma.ts, auth.ts, axios.ts)
utils/                            # Pure helper functions (format, validate, etc.)
types/                            # Global TypeScript types & interfaces
prisma/                           # Prisma schema + migrations
styles/                           # globals.css, tailwind base overrides
public/                           # Static assets
```

---

## 📐 Architecture Rules

### General
- Always use **TypeScript** — no `.js` files except config files
- Always use **named exports** for components, hooks, utils
- Use **default export** only for Next.js page/layout files
- Never use `any` — use `unknown` + type narrowing if needed
- All async server actions go in `/app/actions/` as Server Actions

### Components
- One component per file
- File name = component name in kebab-case: `user-avatar.tsx`
- Props interface defined at top of file: `interface UserAvatarProps { ... }`
- Use `"use client"` only when needed (interactivity, hooks, browser APIs)
- Prefer Server Components by default

### Hooks
- Prefix: `use-*.ts` (e.g. `use-auth.ts`, `use-local-storage.ts`)
- Each hook exports a single named function
- Keep hooks pure and composable

### Services (API layer)
- Each file groups calls by domain: `services/user.service.ts`, `services/post.service.ts`
- All requests go through the shared Axios instance at `lib/axios.ts`
- Always type request params and responses

### Context
- One file per context: `context/auth-context.tsx`
- Export: the Provider component + a `useXxx` hook
- Never access context directly — always via the hook

### Utils
- Pure functions only (no side effects)
- Group by concern: `utils/format.ts`, `utils/validate.ts`, `utils/date.ts`

---

## 🔑 Path Aliases

```ts
@/components  →  ./components
@/hooks       →  ./hooks
@/services    →  ./services
@/lib         →  ./lib
@/utils       →  ./utils
@/types       →  ./types
@/context     →  ./context
@/styles      →  ./styles
```

Always use aliases — never use relative `../../` imports.

---

## 🌍 Environment Variables

Copy `.env.local.example` → `.env.local` and fill in values before running.

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | Auth.js secret (`openssl rand -base64 32`) |
| `AUTH_URL` | Base URL e.g. `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | Public API base URL |

---

## 🎨 Styling Rules

- Use **Tailwind utility classes** directly in JSX — no inline styles
- Use **shadcn/ui** components from `@/components/ui` — do not rebuild primitives from scratch
- Extend theme via `tailwind.config.ts` — never hardcode colors in JSX
- Dark mode: `class` strategy via `ThemeProvider`
- Responsive: mobile-first (`sm:`, `md:`, `lg:`)

---

## 🗄 Prisma Rules

- Schema lives at `prisma/schema.prisma`
- After any schema change: `pnpm prisma migrate dev --name <description>`
- Use the shared client from `lib/prisma.ts` — never instantiate `new PrismaClient()` elsewhere
- Seed data goes in `prisma/seed.ts`

---

## 🌐 i18n Rules (next-intl)

- All pages live under `app/[locale]/` — never create pages outside this folder
- Supported locales: `en` (default), `ru`, `hy` — defined in `lib/i18n/config.ts`
- Translation files: `messages/{locale}.json` — keep keys nested by feature
- **Server components**: use `getTranslations("namespace")` from `next-intl/server`
- **Client components**: use `useTranslations("namespace")` from `next-intl`
- **Navigation**: always use `Link`, `redirect`, `useRouter`, `usePathname` from `@/lib/i18n/navigation` — never from `next/navigation`
- Add new languages by: adding to `locales` in `lib/i18n/config.ts` + creating `messages/{locale}.json`
- Use `<LocaleSwitcher />` from `@/components/shared/locale-switcher` in the header

---

## 🔀 API Proxy Rules

- Next.js rewrites in `next.config.ts` proxy `/api/v1/*` → `BACKEND_URL/api/v1/*`
- The `BACKEND_URL` env var must be set in `.env.local` (never hardcode it)
- All Axios service calls use `/api/v1/...` paths — they are automatically proxied
- The browser never sees the real backend URL
- To add more proxy rules, add entries to the `rewrites()` array in `next.config.ts`

---

## 🔐 Auth Rules (Auth.js v5)

- Config lives in `lib/auth.ts`
- Route handler at `app/api/auth/[...nextauth]/route.ts`
- Protect server pages via `auth()` from `lib/auth.ts`
- Use `middleware.ts` at root for route-level protection
- Session data accessed via `auth()` in Server Components or `useSession()` in Client Components

---

## 🚫 Never Do

- Do NOT use the `src/` folder
- Do NOT use Pages Router
- Do NOT import from `next/navigation` — use `@/lib/i18n/navigation` instead
- Do NOT create pages outside `app/[locale]/`
- Do NOT hardcode locale strings — always use translation keys
- Do NOT create a new Axios instance — always use `lib/axios.ts`
- Do NOT instantiate PrismaClient outside `lib/prisma.ts`
- Do NOT use `useState` for server-fetched data — use Server Components
- Do NOT use relative `../../` imports — always use path aliases
- Do NOT commit `.env.local`

---

## 📚 Project Skills

Detailed rules live in `.claude/skills/`. Read the relevant skill file BEFORE writing code for that task.

| Task Type | Read This Skill |
|---|---|
| Starting any new feature | `project-discovery/SKILL.md` — run discovery interview first |
| SEO, metadata, sitemap | `seo/SKILL.md` |
| UI layout, design, components | `ui-ux-frontend/SKILL.md` |
| Next.js routing, data, actions | `nextjs-react/SKILL.md` |
| Tailwind, shadcn, forms | `tailwind-shadcn/SKILL.md` |
| Aceternity UI components | `aceternity-ui/SKILL.md` |
| GSAP or Framer Motion animations | `animation-blocks/SKILL.md` |

---

## ✅ Checklist When Adding a New Feature
1. Define types in `types/`
2. Add Prisma model if needed → run migration
3. Create service function in `services/`
4. Create context/hook if shared state is needed
5. Build components (Server Component first, add `"use client"` only if needed)
6. Add Server Action in `app/actions/` if mutating data
7. Wire up in `app/` page or route
