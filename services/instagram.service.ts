import axios from "axios";
import type { InstagramProfile, InstagramPost } from "@/types/site";

/**
 * Fetches an Instagram profile + recent posts.
 *
 * If RAPIDAPI_KEY + RAPIDAPI_HOST are set, hits a real provider. Otherwise
 * returns a deterministic mock derived from the handle so the rest of the
 * pipeline (generation, dashboard, public render) works end-to-end without
 * external credentials.
 */
export async function fetchInstagramProfile(handle: string): Promise<InstagramProfile> {
  const key = process.env.RAPIDAPI_KEY;
  const host = process.env.RAPIDAPI_HOST;

  if (key && host) {
    return fetchViaRapidApi(handle, key, host);
  }

  return buildMockProfile(handle);
}

// ─── RapidAPI adapter ───────────────────────────────────
// Designed for a generic "instagram-scraper" RapidAPI host. The exact response
// shape varies by provider, so we narrow defensively and fall back per-field.
async function fetchViaRapidApi(
  handle: string,
  key: string,
  host: string,
): Promise<InstagramProfile> {
  const client = axios.create({
    baseURL: `https://${host}`,
    headers: {
      "x-rapidapi-key": key,
      "x-rapidapi-host": host,
    },
    timeout: 15_000,
  });

  // Two-call shape that most providers expose; either may 404 — we degrade.
  const [profileRes, postsRes] = await Promise.allSettled([
    client.get("/v1/info", { params: { username_or_id_or_url: handle } }),
    client.get("/v1/posts", { params: { username_or_id_or_url: handle, count: 12 } }),
  ]);

  const profileData =
    profileRes.status === "fulfilled" ? (profileRes.value.data?.data ?? profileRes.value.data) : {};

  const postsRaw: unknown[] =
    postsRes.status === "fulfilled"
      ? (postsRes.value.data?.data?.items ?? postsRes.value.data?.items ?? [])
      : [];

  const posts: InstagramPost[] = postsRaw.slice(0, 12).map((raw, i) => {
    const p = raw as Record<string, unknown>;
    return {
      id: String(p.id ?? p.pk ?? p.shortcode ?? `post-${i}`),
      url: String(p.permalink ?? p.url ?? `https://instagram.com/${handle}/`),
      imageUrl: String(
        p.display_url ?? p.thumbnail_url ?? p.image_versions2 ?? "",
      ),
      caption:
        typeof p.caption === "string"
          ? p.caption
          : typeof (p.caption as Record<string, unknown>)?.text === "string"
            ? ((p.caption as Record<string, unknown>).text as string)
            : null,
      takenAt: typeof p.taken_at === "number"
        ? new Date(p.taken_at * 1000).toISOString()
        : (typeof p.timestamp === "string" ? p.timestamp : new Date().toISOString()),
      likeCount: typeof p.like_count === "number" ? p.like_count : null,
      commentCount: typeof p.comment_count === "number" ? p.comment_count : null,
      isVideo: Boolean(p.is_video ?? p.media_type === 2),
    };
  });

  return {
    handle,
    fullName: typeof profileData?.full_name === "string" ? profileData.full_name : null,
    bio: typeof profileData?.biography === "string" ? profileData.biography : null,
    avatarUrl:
      typeof profileData?.profile_pic_url_hd === "string"
        ? profileData.profile_pic_url_hd
        : typeof profileData?.profile_pic_url === "string"
          ? profileData.profile_pic_url
          : null,
    followerCount: typeof profileData?.follower_count === "number" ? profileData.follower_count : null,
    followingCount: typeof profileData?.following_count === "number" ? profileData.following_count : null,
    postCount: typeof profileData?.media_count === "number" ? profileData.media_count : null,
    isVerified: Boolean(profileData?.is_verified),
    externalUrl: typeof profileData?.external_url === "string" ? profileData.external_url : null,
    posts,
  };
}

// ─── Mock fallback ──────────────────────────────────────
// Deterministic from handle so refreshes are stable. Uses picsum.photos
// (seeded) for stable, real images — covered by next.config remotePatterns? No,
// we need to add it. We'll prefer unsplash source-style URLs, but picsum is
// simplest. We add the remote pattern in next.config.
function buildMockProfile(handle: string): InstagramProfile {
  const seed = hashHandle(handle);
  const captions = [
    "Golden hour, every hour.",
    "Sunday slow mornings.",
    "New project drop — link in bio.",
    "Behind the scenes from this week's shoot.",
    "Color study no. 04.",
    "Wandering through the old quarter.",
    "Studio day. Coffee, again.",
    "On set with the team.",
    "Late nights, early flights.",
    "Quiet moments matter most.",
    "Latest in the journal — go read it.",
    "Saturday in three frames.",
  ];

  const posts: InstagramPost[] = Array.from({ length: 12 }, (_, i) => {
    const id = `${seed}-${i}`;
    const caption = captions[i % captions.length] ?? null;
    return {
      id,
      url: `https://instagram.com/${handle}/`,
      imageUrl: `https://picsum.photos/seed/${seed}-${i}/1080/1080`,
      caption,
      takenAt: new Date(Date.now() - i * 86_400_000 * 3).toISOString(),
      likeCount: 120 + ((seed + i * 37) % 4000),
      commentCount: 4 + ((seed + i * 13) % 80),
      isVideo: i % 5 === 0,
    };
  });

  const titleCase = handle
    .replace(/[._]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    handle,
    fullName: titleCase,
    bio: `${titleCase} — visual stories, slow craft, and a notebook of work in progress.`,
    avatarUrl: `https://picsum.photos/seed/${seed}-avatar/400/400`,
    followerCount: 1200 + (seed % 50_000),
    followingCount: 200 + (seed % 800),
    postCount: 12,
    isVerified: seed % 11 === 0,
    externalUrl: null,
    posts,
  };
}

function hashHandle(handle: string): number {
  let h = 5381;
  for (let i = 0; i < handle.length; i++) {
    h = ((h << 5) + h + handle.charCodeAt(i)) >>> 0;
  }
  return h;
}
