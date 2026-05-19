import type {
  InstagramProfile,
  InstagramPost,
  SiteContent,
  SiteSection,
  SiteHeroSection,
  SiteAboutSection,
  SiteGallerySection,
  SiteBlogSection,
  SiteContactSection,
  SiteBlogPost,
} from "@/types/site";

export interface GeneratedSite {
  slug: string;
  title: string;
  tagline: string;
  themeKey: string;
  content: SiteContent;
}

/**
 * Turns an Instagram profile into a structured site. Pure — no I/O. The caller
 * persists the result. Slug is suggested; the action layer disambiguates if it
 * collides.
 */
export function generateSite(profile: InstagramProfile): GeneratedSite {
  const title = profile.fullName?.trim() || `@${profile.handle}`;
  const tagline = deriveTagline(profile);
  const slug = slugify(profile.handle);

  const sections: SiteSection[] = [
    buildHero(profile, title, tagline, slug),
    buildAbout(profile),
    buildGallery(profile),
    buildBlog(profile, slug),
    buildContact(profile),
  ];

  return {
    slug,
    title,
    tagline,
    themeKey: "noir",
    content: { version: 1, sections },
  };
}

// ─── Section builders ───────────────────────────────────

function buildHero(
  profile: InstagramProfile,
  title: string,
  tagline: string,
  slug: string,
): SiteHeroSection {
  return {
    type: "hero",
    title,
    tagline,
    avatarUrl: profile.avatarUrl,
    coverUrl: profile.posts[0]?.imageUrl ?? null,
    ctaLabel: "See the work",
    ctaHref: `/s/${slug}#gallery`,
  };
}

function buildAbout(profile: InstagramProfile): SiteAboutSection {
  const stats: Array<{ label: string; value: string }> = [];
  if (profile.followerCount != null) {
    stats.push({ label: "Followers", value: formatCount(profile.followerCount) });
  }
  if (profile.postCount != null) {
    stats.push({ label: "Posts", value: formatCount(profile.postCount) });
  }
  stats.push({ label: "Since", value: new Date().getFullYear().toString() });

  return {
    type: "about",
    heading: "About",
    body:
      profile.bio?.trim() ||
      `A portfolio in progress — follow @${profile.handle} for the latest.`,
    stats,
  };
}

function buildGallery(profile: InstagramProfile): SiteGallerySection {
  const items = profile.posts.slice(0, 9).map((p) => ({
    url: p.imageUrl,
    caption: firstLine(p.caption),
    href: p.url,
  }));

  return {
    type: "gallery",
    heading: "Gallery",
    items,
  };
}

function buildBlog(profile: InstagramProfile, slug: string): SiteBlogSection {
  // The 3 longest captions become blog entries — they're the ones with real
  // text rather than one-liners.
  const candidates = [...profile.posts]
    .filter((p) => (p.caption ?? "").trim().length > 40)
    .sort((a, b) => (b.caption?.length ?? 0) - (a.caption?.length ?? 0))
    .slice(0, 3);

  const posts: SiteBlogPost[] = candidates.map((p) => {
    const titleLine = firstLine(p.caption) ?? "Notes from the studio";
    const postSlug = slugify(titleLine).slice(0, 60) || p.id;
    return {
      slug: postSlug,
      title: titleLine,
      excerpt: (p.caption ?? "").slice(0, 180),
      coverUrl: p.imageUrl,
      publishedAt: p.takenAt,
      href: `/s/${slug}/blog/${postSlug}`,
    };
  });

  return {
    type: "blog",
    heading: "Journal",
    posts,
  };
}

function buildContact(profile: InstagramProfile): SiteContactSection {
  return {
    type: "contact",
    heading: "Get in touch",
    email: null,
    instagramUrl: `https://instagram.com/${profile.handle}`,
    externalUrl: profile.externalUrl,
  };
}

// ─── Helpers ────────────────────────────────────────────

function deriveTagline(profile: InstagramProfile): string {
  const first = firstLine(profile.bio);
  if (first && first.length <= 90) return first;
  return `The work of @${profile.handle}, gathered in one place.`;
}

function firstLine(text: string | null | undefined): string | null {
  if (!text) return null;
  const line = text.split(/\r?\n/)[0]?.trim();
  return line && line.length > 0 ? line : null;
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Maps an InstagramPost to the Asset rows we want to persist for the gallery.
 * Kept here so the persistence layer stays thin.
 */
export function postsToAssets(posts: InstagramPost[]): Array<{
  kind: "GALLERY";
  url: string;
  alt: string | null;
  caption: string | null;
  position: number;
}> {
  return posts.slice(0, 9).map((p, i) => ({
    kind: "GALLERY",
    url: p.imageUrl,
    alt: firstLine(p.caption),
    caption: p.caption,
    position: i,
  }));
}
