"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { fetchInstagramProfile } from "@/services/instagram.service";
import { generateSite, postsToAssets, slugify } from "@/utils/site-generator";
import { createSiteSchema } from "@/types/site";
import type { Prisma } from "@prisma/client";

export type CreateSiteState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string> }
  | { status: "success"; slug: string };

export async function createSiteAction(
  _prev: CreateSiteState,
  formData: FormData,
): Promise<CreateSiteState> {
  const session = await auth();
  if (!session?.user?.id) {
    return { status: "error", message: "You must be signed in." };
  }

  const parsed = createSiteSchema.safeParse({ handle: formData.get("handle") });
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return {
      status: "error",
      message: "Please enter a valid Instagram handle.",
      fieldErrors: { handle: first?.message ?? "Invalid handle" },
    };
  }

  const { handle } = parsed.data;
  const ownerId = session.user.id;

  // Run the pipeline. We do it synchronously here (fast on mock data; real IG
  // fetches take ~2s). If we move to real backgrounded scraping later, this
  // becomes a queue dispatch and the dashboard polls the Generation row.
  const site = await prisma.site.create({
    data: {
      ownerId,
      slug: await uniqueSlug(slugify(handle)),
      instagramHandle: handle,
      title: `@${handle}`,
      status: "GENERATING",
      content: { version: 1, sections: [] } as unknown as Prisma.InputJsonValue,
    },
  });

  const generation = await prisma.generation.create({
    data: {
      siteId: site.id,
      status: "RUNNING",
      source: process.env.RAPIDAPI_KEY ? "rapidapi" : "mock",
      startedAt: new Date(),
    },
  });

  try {
    const profile = await fetchInstagramProfile(handle);
    const generated = generateSite(profile);
    const assets = postsToAssets(profile.posts);

    await prisma.$transaction([
      prisma.site.update({
        where: { id: site.id },
        data: {
          title: generated.title,
          tagline: generated.tagline,
          themeKey: generated.themeKey,
          status: "READY",
          content: generated.content as unknown as Prisma.InputJsonValue,
        },
      }),
      prisma.asset.deleteMany({ where: { siteId: site.id } }),
      ...(profile.avatarUrl
        ? [
            prisma.asset.create({
              data: {
                siteId: site.id,
                kind: "AVATAR",
                url: profile.avatarUrl,
                position: 0,
              },
            }),
          ]
        : []),
      ...assets.map((a) =>
        prisma.asset.create({
          data: { siteId: site.id, ...a },
        }),
      ),
      prisma.generation.update({
        where: { id: generation.id },
        data: { status: "SUCCEEDED", finishedAt: new Date() },
      }),
    ]);
  } catch (err) {
    await prisma.generation.update({
      where: { id: generation.id },
      data: {
        status: "FAILED",
        finishedAt: new Date(),
        errorMessage: err instanceof Error ? err.message : String(err),
      },
    });
    await prisma.site.update({
      where: { id: site.id },
      data: { status: "FAILED" },
    });

    return {
      status: "error",
      message: "We couldn't generate the site. Please try again in a moment.",
    };
  }

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/sites/${site.slug}`);
  revalidatePath(`/s/${site.slug}`);

  return { status: "success", slug: site.slug };
}

export async function listMySites() {
  const session = await auth();
  if (!session?.user?.id) return [];

  return prisma.site.findMany({
    where: { ownerId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      tagline: true,
      instagramHandle: true,
      status: true,
      themeKey: true,
      updatedAt: true,
    },
  });
}

export async function getMySiteBySlug(slug: string) {
  const session = await auth();
  if (!session?.user?.id) return null;

  return prisma.site.findFirst({
    where: { slug, ownerId: session.user.id },
    include: {
      assets: { orderBy: { position: "asc" } },
      generations: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });
}

export async function deleteSiteAction(siteId: string): Promise<void> {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const result = await prisma.site.deleteMany({
    where: { id: siteId, ownerId: session.user.id },
  });

  if (result.count === 0) throw new Error("Site not found");

  revalidatePath("/dashboard");
}

export async function regenerateSiteAction(slug: string): Promise<CreateSiteState> {
  const session = await auth();
  if (!session?.user?.id) {
    return { status: "error", message: "You must be signed in." };
  }

  const existing = await prisma.site.findFirst({
    where: { slug, ownerId: session.user.id },
    select: { instagramHandle: true },
  });
  if (!existing) {
    return { status: "error", message: "Site not found." };
  }

  const fd = new FormData();
  fd.set("handle", existing.instagramHandle);
  return createSiteAction({ status: "idle" }, fd);
}

// ─── Helpers ────────────────────────────────────────────

async function uniqueSlug(base: string): Promise<string> {
  const root = base || "site";
  let candidate = root;
  let i = 2;
  // Cheap loop — collisions are rare and bounded by user volume.
  while (await prisma.site.findUnique({ where: { slug: candidate } })) {
    candidate = `${root}-${i}`;
    i++;
    if (i > 99) {
      candidate = `${root}-${Math.random().toString(36).slice(2, 7)}`;
      break;
    }
  }
  return candidate;
}
