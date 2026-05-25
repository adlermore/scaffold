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

// ─── RapidAPI adapter (instagram-best-experience) ───────
// Two sequential calls: /profile gives the numeric pk needed for /feed.
// permalink is null in this API — post URLs are built from `code`.
// caption is an object {text: string}, not a bare string.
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

  // Call 1: profile — must succeed (throws on failure, caller marks generation FAILED)
  const profileRes = await client.get("/profile", { params: { username: handle } });
  const prof = profileRes.data as Record<string, unknown>;

  const userId = prof.pk ?? prof.pk_id;

  // Call 2: feed by numeric user_id — non-fatal if it fails
  let rawItems: Record<string, unknown>[] = [];
  try {
    const feedRes = await client.get("/feed", { params: { user_id: userId } });
    rawItems = ((feedRes.data as Record<string, unknown>).items as Record<string, unknown>[]) ?? [];
  } catch {
    // Return profile without posts rather than failing the whole generation
  }

  const posts: InstagramPost[] = rawItems.slice(0, 12).map((item, i) => {
    const code = typeof item.code === "string" ? item.code : "";

    // image_versions2.candidates[0].url is present on all media types (photo, video, carousel)
    const img = item.image_versions2 as { candidates?: { url?: string }[] } | undefined;
    const carouselImg = (
      item.carousel_media as { image_versions2?: { candidates?: { url?: string }[] } }[] | undefined
    )?.[0]?.image_versions2;
    const imageUrl =
      img?.candidates?.[0]?.url ??
      carouselImg?.candidates?.[0]?.url ??
      "";

    return {
      id: String(item.id ?? item.pk ?? `post-${i}`),
      url: code ? `https://www.instagram.com/p/${code}/` : `https://instagram.com/${handle}/`,
      imageUrl,
      caption: (item.caption as { text?: string } | null | undefined)?.text ?? null,
      takenAt: typeof item.taken_at === "number"
        ? new Date(item.taken_at * 1000).toISOString()
        : new Date().toISOString(),
      likeCount: typeof item.like_count === "number" ? item.like_count : null,
      commentCount: typeof item.comment_count === "number" ? item.comment_count : null,
      isVideo: item.media_type === 2,
    };
  });

  // hd_profile_pic_url_info.url is the full-res avatar; fall back to standard
  const hdInfo = prof.hd_profile_pic_url_info as { url?: string } | undefined;

  return {
    handle,
    fullName: typeof prof.full_name === "string" ? prof.full_name : null,
    bio: typeof prof.biography === "string" ? prof.biography : null,
    avatarUrl: hdInfo?.url ?? (typeof prof.profile_pic_url === "string" ? prof.profile_pic_url : null),
    followerCount: typeof prof.follower_count === "number" ? prof.follower_count : null,
    followingCount: typeof prof.following_count === "number" ? prof.following_count : null,
    postCount: typeof prof.media_count === "number" ? prof.media_count : null,
    isVerified: Boolean(prof.is_verified),
    externalUrl: typeof prof.external_url === "string" ? prof.external_url : null,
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
