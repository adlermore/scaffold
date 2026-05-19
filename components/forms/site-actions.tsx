"use client";

import { useTransition } from "react";
import { useRouter } from "@/lib/i18n/navigation";
import { useTranslations } from "next-intl";
import { Loader2, RefreshCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteSiteAction, regenerateSiteAction } from "@/app/actions/sites";

interface SiteActionsProps {
  siteId: string;
  slug: string;
}

export function SiteActions({ siteId, slug }: SiteActionsProps) {
  const router = useRouter();
  const t = useTranslations("dashboard.site.actions");
  const [pending, start] = useTransition();
  const [deleting, startDelete] = useTransition();

  function handleRegenerate() {
    start(async () => {
      const res = await regenerateSiteAction(slug);
      if (res.status === "success") {
        router.refresh();
      }
    });
  }

  function handleDelete() {
    if (!confirm(t("deleteConfirm"))) return;
    startDelete(async () => {
      await deleteSiteAction(siteId);
      router.push("/dashboard");
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={pending || deleting}
        onClick={handleRegenerate}
      >
        {pending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <RefreshCcw className="size-4" />
        )}
        {t("regenerate")}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={pending || deleting}
        onClick={handleDelete}
        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
      >
        {deleting ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Trash2 className="size-4" />
        )}
        {t("delete")}
      </Button>
    </div>
  );
}
