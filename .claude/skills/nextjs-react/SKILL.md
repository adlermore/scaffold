---
name: nextjs-react
description: Use this skill for all Next.js App Router and React coding tasks — Server Components, Client Components, Server Actions, data fetching, routing, layouts, error boundaries, loading states, API routes, middleware, and React hooks. Triggers on: "fetch data", "server action", "client component", "use client", "loading state", "error boundary", "API route", "dynamic route", "route params", "layout", "parallel routes", or any Next.js/React implementation question. Always read this before writing Next.js or React code.
---

# Next.js App Router + React Skill

Authoritative coding patterns for this project's stack.

---

## Core Decision Tree: Server vs Client

```
Does it need:
  - onClick / onChange / form event handlers?  → "use client"
  - useState / useReducer / useRef?            → "use client"
  - useEffect / browser APIs?                  → "use client"
  - Access to session on client?               → "use client"
  Otherwise                                    → Server Component (default)
```

**Rule**: Default to Server Component. Add `"use client"` only when needed. Push `"use client"` as far down the tree as possible.

---

## 1. Data Fetching Patterns

### Server Component (preferred)
```tsx
// app/[locale]/(root)/users/page.tsx
import { prisma } from "@/lib/prisma";

export default async function UsersPage() {
  // Direct DB access in Server Component — no API round-trip needed
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });

  return <UserList users={users} />;
}
```

### With caching control
```tsx
// Static data — cached until next deployment
const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items`, {
  cache: "force-cache",
});

// Always fresh
const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items`, {
  cache: "no-store",
});

// Revalidate every 60 seconds
const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items`, {
  next: { revalidate: 60 },
});
```

### Client-side (when interactivity requires it)
```tsx
"use client";
import { useEffect, useState } from "react";
import { getUsers } from "@/services/user.service";
import type { User } from "@/types";

export function UserListClient() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getUsers()
      .then((res) => setUsers(res.data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Skeleton />;
  if (error) return <ErrorState message={error} />;
  return <UserList users={users} />;
}
```

---

## 2. Server Actions

```tsx
// app/actions/user.actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateUserName(userId: string, name: string) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const user = await prisma.user.update({
    where: { id: userId },
    data: { name },
  });

  revalidatePath("/dashboard");
  return user;
}
```

Usage in a Client Component:
```tsx
"use client";
import { updateUserName } from "@/app/actions/user.actions";
import { useTransition } from "react";

export function EditNameForm({ userId }: { userId: string }) {
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get("name") as string;
    startTransition(() => updateUserName(userId, name));
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" />
      <button disabled={isPending}>{isPending ? "Saving..." : "Save"}</button>
    </form>
  );
}
```

---

## 3. Loading & Error States

### `loading.tsx` (automatic Suspense boundary)
```tsx
// app/[locale]/(root)/dashboard/loading.tsx
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <div className="space-y-4 p-8">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-32 w-full" />
    </div>
  );
}
```

### `error.tsx` (automatic Error Boundary)
```tsx
// app/[locale]/(root)/dashboard/error.tsx
"use client";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <p className="text-destructive">{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

### `not-found.tsx`
```tsx
// app/[locale]/not-found.tsx
import { Link } from "@/lib/i18n/navigation";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404</h1>
      <Link href="/">Go home</Link>
    </div>
  );
}
```

---

## 4. Dynamic Routes

```tsx
// app/[locale]/(root)/posts/[slug]/page.tsx
interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const posts = await prisma.post.findMany({ select: { slug: true } });
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });
  if (!post) notFound();
  return <PostDetail post={post} />;
}
```

---

## 5. API Route Handler

```ts
// app/api/users/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const users = await prisma.user.findMany();
  return NextResponse.json({ data: users, success: true });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json() as { name: string; email: string };
  const user = await prisma.user.create({ data: body });
  return NextResponse.json({ data: user, success: true }, { status: 201 });
}
```

---

## 6. Custom Hook Pattern

```ts
// hooks/use-users.ts
"use client";
import { useState, useCallback } from "react";
import { getUsers } from "@/services/user.service";
import type { User } from "@/types";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  return { users, loading, error, fetch };
}
```

---

## 7. Rules Summary

- `params` in App Router is always a `Promise` — always `await params`
- Always use `notFound()` from `next/navigation` for missing data
- Revalidate after mutations: `revalidatePath()` or `revalidateTag()`
- Never fetch in Client Components if Server Component can do it
- Use `useTransition` for Server Action pending state (not `useState`)
- Route groups `(name)` don't affect URL — use them to share layouts
- Never use `useRouter` from `next/navigation` — use `@/lib/i18n/navigation`
