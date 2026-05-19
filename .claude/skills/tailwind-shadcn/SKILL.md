---
name: tailwind-shadcn
description: Use this skill whenever working with Tailwind CSS classes, shadcn/ui components, theming, dark mode, design tokens, or component variants. Triggers on: "add a button", "style this", "shadcn", "tailwind", "dark mode", "variant", "theme", "color", "install component", "cn()", or when composing any UI from primitives. Always read this before adding or modifying Tailwind classes or shadcn components.
---

# Tailwind CSS + shadcn/ui Skill

---

## Installing shadcn Components

```bash
pnpm shadcn add button
pnpm shadcn add card input label badge avatar
pnpm shadcn add dialog sheet drawer
pnpm shadcn add dropdown-menu context-menu
pnpm shadcn add form         # includes react-hook-form + zod integration
pnpm shadcn add table
pnpm shadcn add toast        # or: sonner (preferred for simplicity)
pnpm shadcn add skeleton
pnpm shadcn add separator
pnpm shadcn add tabs
pnpm shadcn add select
pnpm shadcn add command      # for search/command palettes
pnpm shadcn add popover
```

Installed components land in `components/ui/` — never edit them manually. Extend them by wrapping.

---

## 1. The `cn()` Helper

Always use `cn()` from `@/lib/utils` to compose class names:

```tsx
import { cn } from "@/lib/utils";

// ✅ correct
<div className={cn("rounded-lg bg-card p-4", isActive && "border-2 border-primary", className)} />

// ❌ wrong — string concatenation breaks Tailwind merging
<div className={`rounded-lg bg-card p-4 ${isActive ? "border-2 border-primary" : ""}`} />
```

---

## 2. Component Variant Pattern (CVA)

When a component has multiple visual variants, use `class-variance-authority`:

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        success: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
        warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
        destructive: "bg-destructive/15 text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
```

---

## 3. shadcn Button — All Variants

```tsx
import { Button } from "@/components/ui/button";

<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="destructive">Delete</Button>

<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><TrashIcon /></Button>

<Button disabled>Disabled</Button>
<Button disabled><Loader2 className="mr-2 h-4 w-4 animate-spin" />Loading</Button>

{/* As a link */}
import { Link } from "@/lib/i18n/navigation";
<Button asChild><Link href="/dashboard">Go to Dashboard</Link></Button>
```

---

## 4. Form Pattern (with react-hook-form + zod)

```bash
pnpm shadcn add form
pnpm add zod react-hook-form @hookform/resolvers
```

```tsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "At least 8 characters"),
});

type FormData = z.infer<typeof schema>;

export function LoginForm() {
  const form = useForm<FormData>({ resolver: zodResolver(schema) });

  function onSubmit(data: FormData) {
    // call server action or service
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl><Input type="email" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </Form>
  );
}
```

---

## 5. Dialog Pattern

```tsx
"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function ConfirmDialog({ onConfirm }: { onConfirm: () => void }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
        </DialogHeader>
        <p className="text-muted-foreground">This action cannot be undone.</p>
        <div className="flex justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive" onClick={onConfirm}>Delete</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

---

## 6. Tailwind CSS — This Project's Rules

### Use CSS variables (never raw colors)
```tsx
✅  className="bg-primary text-primary-foreground"
✅  className="text-muted-foreground"
✅  className="border-border"
❌  className="bg-blue-600 text-white"   ← breaks dark mode
```

### Spacing scale to use
```
gap-1  = 4px     gap-2  = 8px     gap-3  = 12px
gap-4  = 16px    gap-6  = 24px    gap-8  = 32px
gap-12 = 48px    gap-16 = 64px
```

### Avoid arbitrary values unless no scale option exists
```tsx
✅  className="h-10"
⚠️  className="h-[42px]"   ← only if design spec requires exact px
```

### Transition on interactive elements
```tsx
className="transition-colors hover:bg-accent"
className="transition-opacity duration-200"
```

---

## 7. Theme Extension

Add custom tokens in `tailwind.config.ts`:
```ts
theme: {
  extend: {
    colors: {
      brand: {
        50: "hsl(var(--brand-50))",
        500: "hsl(var(--brand-500))",
        900: "hsl(var(--brand-900))",
      },
    },
    borderRadius: {
      "4xl": "2rem",
    },
  },
}
```

Define the HSL values in `styles/globals.css` under `:root` and `.dark`.
