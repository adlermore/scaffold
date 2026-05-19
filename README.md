# InstaTransform

> Turn any Instagram handle into a beautiful, downloadable website — gallery, blog, contacts, and about, in seconds.

This is the **phase 1** build: marketing landing page + working signup/login flow (Auth.js v5, credentials provider). The actual Instagram-to-site generator is phase 2.

---

## Stack

- **Next.js** (App Router only) + **TypeScript** (strict)
- **Tailwind CSS v4** + **shadcn/ui** primitives
- **Aceternity-style** animated hero (Spotlight, text-generate, motion grids)
- **Auth.js v5** with Credentials provider + bcrypt
- **Prisma** + **PostgreSQL**
- **next-intl** (locale scaffolding ready — only English populated for now)
- **Framer Motion** + **GSAP** for animations

## Getting started

```bash
pnpm install
cp .env.local.example .env.local
# Fill in DATABASE_URL and AUTH_SECRET (`openssl rand -base64 32`)

pnpm db:migrate           # create User + Auth.js tables
pnpm dev                  # http://localhost:3000
```

## What's in this build

### Landing page (`/`)

- **Hero** — animated headline + `@username` input → submits to `/register?ig=<handle>`
- **Features grid** — Gallery / Blog / About / Contact
- **How it works** — 3-step flow with a vertical guide line
- **Example sites** — generated-portfolio mockups
- **Pricing** — Free / Pro / Business (placeholder prices)
- **FAQ** — accordion
- **CTA banner** + **Footer**

### Auth flow

- `/register` — name, email, password, optional IG handle. Creates user, hashes password (bcrypt, cost 12), auto-signs-in, redirects to `/dashboard`
- `/login` — credentials sign-in, redirects to `/dashboard`
- `/dashboard` — protected stub ("generator coming soon"). Sign-out via server action.
- `middleware.ts` — already wired to redirect unauth users away from `/dashboard` and auth'd users away from `/login` & `/register`

### Files of note

```
app/[locale]/
  page.tsx                            # Landing
  (auth)/login/page.tsx               # Login
  (auth)/register/page.tsx            # Register (reads ?ig= query param)
  (auth)/layout.tsx                   # Centered auth card layout
  (root)/dashboard/page.tsx           # Protected dashboard stub
app/actions/auth.ts                   # registerAction + loginAction (server actions)
components/landing/                   # All landing sections
components/forms/                     # register-form, login-form
components/ui/                        # button, input, label, card, accordion,
                                      # spotlight, text-generate-effect,
                                      # background-grid, moving-border
lib/auth.ts                           # Auth.js v5 with bcrypt password check
prisma/schema.prisma                  # User has passwordHash + instagramUsername
```

## i18n note

`CLAUDE.md` mandates `app/[locale]/`, so all pages live there. **Only `messages/en.json` is wired into the landing** — the landing uses direct English strings for now. `ru` and `hy` translations exist for the auth scaffold but aren't applied to landing copy. Wire them later by replacing literals with `useTranslations()`/`getTranslations()` calls.

## Phase 2 (not yet built)

- Instagram data fetching (RapidAPI / Graph API — see `.env.local.example` placeholders)
- Site generator (dynamic per-user pages)
- Editor UI
- ZIP / static export
- Stripe billing
- `ru` and `hy` landing translations

## Database commands

```bash
pnpm db:push        # Push schema changes (no migration file)
pnpm db:migrate     # Create & apply a migration
pnpm db:studio      # Open Prisma Studio
pnpm db:seed        # Run seed script
```

## Project rules

See `CLAUDE.md` for architecture rules, naming conventions, and skill files in `.claude/skills/`.
