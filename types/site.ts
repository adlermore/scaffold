import { z } from "zod";

// ─── Instagram profile shape (source) ───────────────────

export interface InstagramPost {
  id: string;
  url: string;
  imageUrl: string;
  caption: string | null;
  takenAt: string; // ISO
  likeCount: number | null;
  commentCount: number | null;
  isVideo: boolean;
}

export interface InstagramProfile {
  handle: string;
  fullName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  followerCount: number | null;
  followingCount: number | null;
  postCount: number | null;
  isVerified: boolean;
  externalUrl: string | null;
  posts: InstagramPost[];
}

// ─── Site content (output, stored as JSON in Site.content) ─

export interface SiteHeroSection {
  type: "hero";
  title: string;
  tagline: string;
  avatarUrl: string | null;
  coverUrl: string | null;
  ctaLabel: string;
  ctaHref: string;
}

export interface SiteAboutSection {
  type: "about";
  heading: string;
  body: string;
  stats: Array<{ label: string; value: string }>;
}

export interface SiteGalleryItem {
  url: string;
  caption: string | null;
  href: string;
}

export interface SiteGallerySection {
  type: "gallery";
  heading: string;
  items: SiteGalleryItem[];
}

export interface SiteBlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverUrl: string;
  publishedAt: string; // ISO
  href: string;
}

export interface SiteBlogSection {
  type: "blog";
  heading: string;
  posts: SiteBlogPost[];
}

export interface SiteContactSection {
  type: "contact";
  heading: string;
  email: string | null;
  instagramUrl: string;
  externalUrl: string | null;
}

export type SiteSection =
  | SiteHeroSection
  | SiteAboutSection
  | SiteGallerySection
  | SiteBlogSection
  | SiteContactSection;

export interface SiteContent {
  version: 1;
  sections: SiteSection[];
}

// ─── Input validation ──────────────────────────────────

export const instagramHandleSchema = z
  .string()
  .trim()
  .min(1, "Handle is required")
  .max(30, "Handle is too long")
  .transform((v) => v.replace(/^@/, "").toLowerCase())
  .refine((v) => /^[a-z0-9._]+$/.test(v), "Use only letters, numbers, dots, and underscores");

export const createSiteSchema = z.object({
  handle: instagramHandleSchema,
});

export type CreateSiteInput = z.infer<typeof createSiteSchema>;
