---
name: seo
description: Apply this skill for ANY task touching SEO, metadata, search visibility, Open Graph, structured data, sitemap, robots.txt, Core Web Vitals, or page performance. Triggers on: "add SEO", "meta tags", "improve ranking", "Open Graph", "structured data", "schema.org", "sitemap", "canonical", "page speed", "lighthouse score", "social preview", or any mention of search engine optimization. Use this even when the user just says "make the site rank better" or "share preview looks bad".
---

# SEO Skill — Next.js App Router

You are an SEO expert specializing in Next.js App Router. Follow this skill every time SEO tasks are involved.

---

## Stack Context
- Next.js App Router (latest) with `generateMetadata` API — NOT `next/head`
- next-intl for i18n (en / ru / hy) — every locale needs its own metadata
- No `src/` folder. Pages live in `app/[locale]/`

---

## 1. Metadata — `generateMetadata` Pattern

Every page MUST export either `metadata` (static) or `generateMetadata` (dynamic).

### Static page
```ts
// app/[locale]/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about our team and mission.",
};
```

### Dynamic page (with i18n)
```ts
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const item = await fetchItem(slug); // your data fetch

  return {
    title: item.title,
    description: item.description,
    alternates: {
      canonical: `/${locale}/${slug}`,
      languages: {
        en: `/en/${slug}`,
        ru: `/ru/${slug}`,
        hy: `/hy/${slug}`,
      },
    },
    openGraph: {
      title: item.title,
      description: item.description,
      url: `${process.env.NEXT_PUBLIC_SITE_URL}/${locale}/${slug}`,
      siteName: t("siteName"),
      images: [{ url: item.ogImage, width: 1200, height: 630, alt: item.title }],
      locale,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.description,
      images: [item.ogImage],
    },
  };
}
```

---

## 2. Root Layout Metadata

Set in `app/[locale]/layout.tsx`:

```ts
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  title: { template: "%s | MySite", default: "MySite" },
  description: "Default site description.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "MySite",
  },
  twitter: { card: "summary_large_image" },
};
```

---

## 3. Structured Data (JSON-LD)

Create a reusable component — never put JSON-LD in metadata:

```tsx
// components/shared/json-ld.tsx
interface JsonLdProps { data: Record<string, unknown> }

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

Common schemas to use:
- `WebSite` — root layout
- `WebPage` — every page
- `Article` — blog/content pages
- `BreadcrumbList` — nested pages
- `Organization` — company pages
- `Product` — e-commerce

Usage in a Server Component page:
```tsx
import { JsonLd } from "@/components/shared/json-ld";

export default async function BlogPost({ params }) {
  const post = await getPost(params.slug);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        datePublished: post.createdAt,
        author: { "@type": "Person", name: post.author },
      }} />
      {/* page content */}
    </>
  );
}
```

---

## 4. Sitemap

```ts
// app/sitemap.ts
import { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";

const BASE = process.env.NEXT_PUBLIC_SITE_URL!;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["/", "/about", "/contact"];

  const entries = locales.flatMap((locale) =>
    staticRoutes.map((route) => ({
      url: `${BASE}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "/" ? 1 : 0.8,
    }))
  );

  // Add dynamic routes (e.g., blog posts)
  // const posts = await getPosts();
  // entries.push(...posts.flatMap(...));

  return entries;
}
```

---

## 5. Robots.txt

```ts
// app/robots.ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard/"] },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`,
  };
}
```

---

## 6. Core Web Vitals Rules

- **LCP**: Use `next/image` with `priority` for above-fold images. Always specify `width` + `height`.
- **CLS**: Reserve space for dynamic content. Set explicit dimensions on all media.
- **INP**: Keep client components minimal. Defer non-critical JS.
- **TTFB**: Prefer Server Components + `fetch` with `cache: "force-cache"` for static data.
- **Font**: Always load via `next/font/google` — never external CSS font links.

---

## 7. i18n hreflang

Always add `alternates.languages` to every `generateMetadata` pointing to all 3 locales. This tells Google which pages are equivalent across languages.

---

## 8. Environment Variable Required

Add to `.env.local`:
```
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
```

---

## Checklist Before Shipping Any Page

- [ ] `title` and `description` set
- [ ] `openGraph` block complete with image (1200×630)
- [ ] `twitter` card set
- [ ] `alternates.canonical` set
- [ ] `alternates.languages` set for all 3 locales
- [ ] JSON-LD added if content page
- [ ] `next/image` used for all images (no `<img>`)
- [ ] Page added to `sitemap.ts`
