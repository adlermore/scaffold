# Project Skills

Claude Code reads these skill files to follow project-specific rules and patterns.
All skills live in `.claude/skills/`. Read the relevant skill BEFORE writing code.

---

| Skill | File | When to Use |
|---|---|---|
| **project-discovery** | `project-discovery/SKILL.md` | START of any new feature or page |
| **seo** | `seo/SKILL.md` | Metadata, Open Graph, sitemap, JSON-LD, CWV |
| **ui-ux-frontend** | `ui-ux-frontend/SKILL.md` | Any layout, visual design, or component design |
| **nextjs-react** | `nextjs-react/SKILL.md` | Server/Client components, data fetching, actions |
| **tailwind-shadcn** | `tailwind-shadcn/SKILL.md` | Tailwind classes, shadcn components, forms |
| **aceternity-ui** | `aceternity-ui/SKILL.md` | Aceternity animated blocks |
| **animation-blocks** | `animation-blocks/SKILL.md` | GSAP or Framer Motion animations |

---

## Rule for Claude Code

Before starting any task:
1. Read `CLAUDE.md` (root) — architecture + global rules
2. Identify which skills apply to the task
3. Read those skill files
4. Then write code
