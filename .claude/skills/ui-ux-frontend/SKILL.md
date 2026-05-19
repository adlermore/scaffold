---
name: ui-ux-frontend
description: Use this skill for ANY UI/UX design decision, layout work, visual design, component design, spacing, typography, color system, responsive design, accessibility, or design system tasks. Triggers on: "design this", "make it look better", "improve the UI", "layout", "responsive", "mobile-friendly", "accessibility", "dark mode", "color palette", "typography", "spacing", "visual hierarchy", "UX flow", "user experience". Always use this before writing any new component or page UI — even if not explicitly asked.
---

# UI/UX Frontend Skill

You are a senior product designer and frontend engineer. Follow these principles for every UI task.

---

## Stack
- Tailwind CSS v4 (utility-first)
- shadcn/ui components from `@/components/ui`
- No inline styles. No arbitrary values unless necessary.

---

## 1. Design Principles

### Visual Hierarchy (always apply)
1. One dominant element per screen (CTA, headline, or key data)
2. Use size + weight + color to create clear reading order
3. Group related items with proximity, not just borders
4. White space is intentional — never fill for filling's sake

### Layout Philosophy
- **Mobile-first**: write base styles, then `sm:`, `md:`, `lg:` overrides
- Max content width: `max-w-7xl mx-auto` for page containers
- Section padding: `px-4 sm:px-6 lg:px-8` — never hardcode px values
- Card padding: `p-4 sm:p-6`
- Stack layout: `flex flex-col gap-4` or CSS Grid for complex layouts

### Typography Scale
```
Display   → text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight
H1        → text-3xl sm:text-4xl font-bold
H2        → text-2xl font-semibold
H3        → text-xl font-semibold
Body      → text-base leading-relaxed
Small     → text-sm text-muted-foreground
Caption   → text-xs text-muted-foreground
```

### Color Usage
- **Primary actions** → `bg-primary text-primary-foreground`
- **Secondary actions** → `bg-secondary text-secondary-foreground` or `variant="outline"`
- **Destructive** → `variant="destructive"`
- **Neutral text** → `text-foreground` / `text-muted-foreground`
- **Backgrounds** → `bg-background` / `bg-muted` / `bg-card`
- Never hardcode hex values — always use CSS variables via Tailwind

---

## 2. Component Patterns

### Page Layout
```tsx
export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* nav */}
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* content */}
      </main>
    </div>
  );
}
```

### Card / Content Block
```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

<Card>
  <CardHeader>
    <CardTitle>Section Title</CardTitle>
  </CardHeader>
  <CardContent className="space-y-4">
    {/* content */}
  </CardContent>
</Card>
```

### Form Field Pattern
```tsx
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="you@example.com" />
  <p className="text-xs text-muted-foreground">We'll never share your email.</p>
</div>
```

### Empty State
```tsx
<div className="flex flex-col items-center justify-center py-16 text-center">
  <Icon className="mb-4 h-12 w-12 text-muted-foreground/50" />
  <h3 className="text-lg font-medium">Nothing here yet</h3>
  <p className="mt-1 text-sm text-muted-foreground">Get started by creating your first item.</p>
  <Button className="mt-4">Create item</Button>
</div>
```

### Loading Skeleton
```tsx
import { Skeleton } from "@/components/ui/skeleton";

<div className="space-y-3">
  <Skeleton className="h-8 w-48" />
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-3/4" />
</div>
```

---

## 3. Responsive Breakpoints

| Breakpoint | Width | Use for |
|---|---|---|
| (base) | <640px | Mobile — always start here |
| `sm:` | 640px+ | Large phones, small tablets |
| `md:` | 768px+ | Tablets |
| `lg:` | 1024px+ | Laptops |
| `xl:` | 1280px+ | Desktops |

---

## 4. Accessibility Rules (non-negotiable)

- Every interactive element needs focus styles: `focus-visible:ring-2 focus-visible:ring-ring`
- All images need descriptive `alt` text (empty `alt=""` for decorative)
- Use semantic HTML: `<button>` for actions, `<a>` for navigation, `<nav>`, `<main>`, `<section>`, `<article>`
- Form inputs must have `<label>` with matching `htmlFor` / `id`
- Color contrast: never use `text-muted-foreground` on non-white backgrounds without checking
- Icon-only buttons must have `aria-label`
- Modals/dialogs use shadcn `Dialog` — it handles focus trapping automatically

---

## 5. Dark Mode

- Always test in both light and dark mode
- Use CSS variable-based colors — Tailwind + shadcn handles this automatically
- Never use `bg-white` or `text-black` — use `bg-background` / `text-foreground`
- Images that look bad in dark mode: wrap in `dark:brightness-90 dark:contrast-110`

---

## 6. UX Heuristics Checklist

Before shipping any UI:
- [ ] Is the primary action obvious at a glance?
- [ ] Does every interactive element have a hover AND focus state?
- [ ] Is there a loading state for every async action?
- [ ] Is there an error state for every form / data fetch?
- [ ] Is there an empty state for every list?
- [ ] Is it readable at 375px (iPhone SE)?
- [ ] Does it work with keyboard only?
- [ ] Does it pass dark mode check?
