import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { SiteContent } from "@/types/site";
import { SiteHero } from "@/components/site/site-hero";
import { SiteAbout } from "@/components/site/site-about";
import { SiteGallery } from "@/components/site/site-gallery";
import { SiteBlog } from "@/components/site/site-blog";
import { SiteContact } from "@/components/site/site-contact";
import { Link } from "@/lib/i18n/navigation";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

async function loadSite(slug: string) {
  return prisma.site.findUnique({
    where: { slug },
    select: {
      slug: true,
      title: true,
      tagline: true,
      status: true,
      instagramHandle: true,
      content: true,
    },
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = await loadSite(slug);
  if (!site) return { title: "Site not found" };

  return {
    title: site.title,
    description: site.tagline ?? `The work of @${site.instagramHandle}.`,
    openGraph: {
      title: site.title,
      description: site.tagline ?? undefined,
      type: "website",
    },
  };
}

export default async function PublicSitePage({ params }: PageProps) {
  const { slug } = await params;
  const site = await loadSite(slug);

  if (!site || site.status !== "READY") notFound();

  const content = site.content as unknown as SiteContent;
  const sections = content?.sections ?? [];

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      {sections.map((section, i) => {
        switch (section.type) {
          case "hero":
            return (
              <SiteHero
                key={`hero-${i}`}
                section={section}
                handle={site.instagramHandle}
              />
            );
          case "about":
            return <SiteAbout key={`about-${i}`} section={section} />;
          case "gallery":
            return <SiteGallery key={`gallery-${i}`} section={section} />;
          case "blog":
            return <SiteBlog key={`blog-${i}`} section={section} />;
          case "contact":
            return <SiteContact key={`contact-${i}`} section={section} />;
          default:
            return null;
        }
      })}

      <footer className="border-t border-white/5 px-4 py-8 text-center text-xs text-muted-foreground">
        <p>
          Made with{" "}
          <Link href="/" className="underline-offset-4 hover:underline">
            InstaTransform
          </Link>
        </p>
      </footer>
    </div>
  );
}
