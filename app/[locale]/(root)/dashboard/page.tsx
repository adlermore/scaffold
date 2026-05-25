import type { Metadata } from "next";
import { Link } from "@/lib/i18n/navigation";
import { Plus, Wand2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { SiteCard } from "@/components/shared/site-card";
import { listMySites } from "@/app/actions/sites";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const [sites, t] = await Promise.all([
    listMySites(),
    getTranslations("dashboard.sites"),
  ]);

  if (sites.length === 0) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-brand-from/30 via-brand-via/20 to-brand-to/30">
            <Wand2 className="size-6 text-brand-via" />
          </div>
          <h1 className="mt-6 text-3xl font-bold tracking-tight">
            {t("emptyTitle")}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
            {t("emptyBody")}
          </p>
          <div className="mt-8">
            <Button asChild variant="brand" size="lg">
              <Link href="/dashboard/new">
                <Plus className="size-4" />
                {t("createFirst")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("subtitle", { count: sites.length })}
          </p>
        </div>
        <Button asChild variant="brand">
          <Link href="/dashboard/new">
            <Plus className="size-4" />
            {t("new")}
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sites.map((site) => (
          <SiteCard
            key={site.id}
            id={site.id}
            slug={site.slug}
            title={site.title}
            tagline={site.tagline}
            instagramHandle={site.instagramHandle}
            status={site.status}
            updatedAt={site.updatedAt}
          />
        ))}
      </div>
    </div>
  );
}
