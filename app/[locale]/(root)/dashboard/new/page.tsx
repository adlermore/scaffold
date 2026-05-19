import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/lib/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { NewSiteForm } from "@/components/forms/new-site-form";

export const metadata: Metadata = { title: "New site" };

export default async function NewSitePage() {
  const t = await getTranslations("dashboard.newSite");

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {t("back")}
      </Link>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("subtitle")}</p>

        <div className="mt-8">
          <NewSiteForm />
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-xs text-muted-foreground">
        <p>
          <strong className="font-medium text-foreground">{t("tipLabel")}:</strong>{" "}
          {t("tipBody")}
        </p>
      </div>
    </div>
  );
}
