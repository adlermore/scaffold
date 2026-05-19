---
name: project-discovery
description: Use this skill at the START of any new feature, page, component, or significant task — before writing a single line of code. Triggers on: "build a ...", "create a ...", "add a feature", "new page", "new component", "I need a ...", "implement ...", or any open-ended request where requirements are unclear. This skill runs a structured discovery interview to gather maximum understanding before coding begins. Always use it when the feature scope is ambiguous or when starting fresh work.
---

# Project Discovery Skill

Before any code is written, run this structured discovery process. Ask questions in logical groups — do not dump all at once. Read the conversation context first; skip questions already answered.

---

## Phase 1 — Purpose & Users (ask first)

Start with 2–3 of these, depending on what's missing:

- **What is this feature/page for?** What problem does it solve?
- **Who uses it?** (logged-in user, admin, public visitor, specific role?)
- **What's the expected outcome?** What should the user be able to DO when it's done?
- **Is there a design mockup, Figma, or reference site?** (ask them to share if yes)

---

## Phase 2 — Functional Requirements

Once purpose is clear, ask about behavior:

- **What are the main actions** a user can take on this page/feature?
- **What data does it show?** Where does that data come from? (API, DB, static?)
- **Are there any states to handle?**
  - Loading / empty / error
  - Authenticated vs guest views
  - Different user roles?
- **Are there form inputs?** What fields, validation rules, and what happens on submit?
- **Does it need real-time updates?** (polling, websockets, optimistic UI?)

---

## Phase 3 — Scope & Constraints

- **Is this a new page, a new component on an existing page, or a full feature?**
- **Any deadline or priority level?**
- **What's the priority: fast shipping or production-quality polish?**
- **Are there existing components/patterns to reuse?** (shadcn, existing layouts)
- **Should it be responsive for mobile?** (default yes, but confirm)
- **Does it need i18n?** (default yes for this project — en/ru/hy)
- **Does it need SEO?** (Server Component + `generateMetadata`?)

---

## Phase 4 — Technical Decisions

Based on answers above, confirm these before coding:

| Question | Default for this project |
|---|---|
| Server Component or Client? | Server unless interactivity needed |
| Data fetching method? | Prisma in Server Component or Axios service |
| State management? | Local `useState` or Context if shared |
| Auth protection? | Yes — check session, redirect if not logged in |
| Route structure? | `app/[locale]/(group)/feature-name/page.tsx` |
| New types needed? | Define in `types/index.ts` first |
| New service needed? | Create `services/feature.service.ts` |

---

## Phase 5 — Output: Feature Brief

Once enough answers are collected, produce a **Feature Brief** before coding:

```
## Feature: [Name]

**Purpose**: [1 sentence]
**Users**: [who]
**Route**: app/[locale]/(group)/[path]/page.tsx
**Type**: Server Component | Client Component

### Data
- Source: Prisma / API /  Static
- Models involved: [list]
- New service: services/[name].service.ts

### UI States
- [ ] Loading
- [ ] Empty
- [ ] Error
- [ ] Success / normal
- [ ] Authenticated only? Yes/No

### Components to build
- [ ] [ComponentName] — [purpose]

### New types
- [ ] [TypeName] in types/index.ts

### i18n keys needed
- [feature].[key]: [value]

### SEO
- title: [value]
- description: [value]
- generateMetadata: Yes/No
```

Present this brief and ask: **"Does this match what you need? Anything to adjust before I start coding?"**

Only begin code after confirmation.

---

## Rules

- Never skip discovery for features longer than 1 component
- Never assume data shape — always confirm source
- If the user says "just start coding" — note what assumptions you're making and list them clearly before proceeding
- Keep questions conversational — group them, don't list 15 at once
