import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";
import { ArrowLeft, AtSign, ExternalLink, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteActions } from "@/components/forms/site-actions";
import { getMySiteBySlug } from "@/app/actions/sites";
import type { SiteContent } from "@/types/site";

export const metadata: Metadata = { title: "Site" };

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function SiteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [site, t] = await Promise.all([
    getMySiteBySlug(slug),
    getTranslations("dashboard.site"),
  ]);

  if (!site) notFound();

  const content = site.content as unknown as SiteContent;
  const sectionTypes = content?.sections?.map((s) => s.type) ?? [];
  const lastGen = site.generations[0];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          {t("back")}
        </Link>
      </div>

      <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
            <span
              className={
                site.status === "READY"
                  ? "rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-300"
                  : site.status === "FAILED"
                    ? "rounded-full bg-red-500/15 px-2 py-0.5 text-red-300"
                    : "rounded-full bg-blue-500/15 px-2 py-0.5 text-blue-300"
              }
            >
              {site.status.toLowerCase()}
            </span>
            <span>{t("updated", { date: site.updatedAt.toLocaleString() })}</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {site.title}
          </h1>
          {site.tagline && (
            <p className="mt-2 max-w-xl text-base text-muted-foreground">
              {site.tagline}
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <a
              href={`https://instagram.com/${site.instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <AtSign className="size-4" />{site.instagramHandle}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="size-4" />/s/{site.slug}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-stretch gap-3 sm:items-end">
          <Button asChild variant="brand">
            <Link href={`/s/${site.slug}`} target="_blank">
              {t("view")}
              <ExternalLink className="size-4" />
            </Link>
          </Button>
          <SiteActions siteId={site.id} slug={site.slug} />
        </div>
      </header>

      {site.status === "FAILED" && lastGen?.errorMessage && (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          <p className="font-medium">{t("failedTitle")}</p>
          <p className="mt-1 text-destructive/80">{lastGen.errorMessage}</p>
        </div>
      )}

      <section>
        <h2 className="text-lg font-semibold tracking-tight">{t("sectionsTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("sectionsSubtitle", { count: sectionTypes.length })}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sectionTypes.map((type) => (
            <div
              key={type}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm capitalize"
            >
              {type}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold tracking-tight">{t("assetsTitle")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("assetsSubtitle", { count: site.assets.length })}
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {site.assets.slice(0, 12).map((a) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={a.id}
              src={a.url}
              alt={a.alt ?? ""}
              loading="lazy"
              className="aspect-square w-full rounded-lg object-cover"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
