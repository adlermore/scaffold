import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { getTranslations } from "next-intl/server";
import { redirect } from "@/lib/i18n/navigation";

export const metadata: Metadata = { title: "Settings" };

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function SettingsPage({ params }: PageProps) {
  const { locale } = await params;
  const session = await auth();
  if (!session?.user) redirect({ href: "/login", locale });
  const t = await getTranslations("dashboard.settings");

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t("title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("subtitle")}</p>
      </div>

      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="text-lg font-semibold tracking-tight">{t("accountTitle")}</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">{t("name")}</dt>
            <dd>{session!.user!.name ?? "—"}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">{t("email")}</dt>
            <dd>{session!.user!.email}</dd>
          </div>
        </dl>
      </section>

      <p className="text-xs text-muted-foreground">{t("comingSoon")}</p>
    </div>
  );
}
