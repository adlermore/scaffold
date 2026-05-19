"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "@/lib/i18n/navigation";
import { useTranslations } from "next-intl";
import { AtSign, Loader2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createSiteAction, type CreateSiteState } from "@/app/actions/sites";

const initial: CreateSiteState = { status: "idle" };

export function NewSiteForm() {
  const router = useRouter();
  const t = useTranslations("dashboard.newSite");
  const [state, formAction, isPending] = useActionState(createSiteAction, initial);

  useEffect(() => {
    if (state.status === "success") {
      router.push(`/dashboard/sites/${state.slug}`);
    }
  }, [state, router]);

  const fieldError =
    state.status === "error" ? state.fieldErrors?.handle : undefined;
  const formError =
    state.status === "error" && !fieldError ? state.message : null;

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <Label htmlFor="handle">{t("handleLabel")}</Label>
        <div className="relative mt-2">
          <AtSign className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="handle"
            name="handle"
            type="text"
            inputMode="text"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            placeholder="yourhandle"
            className="pl-9"
            required
            disabled={isPending}
            aria-invalid={Boolean(fieldError) || undefined}
          />
        </div>
        {fieldError && (
          <p className="mt-2 text-xs text-destructive">{fieldError}</p>
        )}
        <p className="mt-2 text-xs text-muted-foreground">{t("handleHint")}</p>
      </div>

      {formError && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {formError}
        </div>
      )}

      <Button
        type="submit"
        variant="brand"
        size="lg"
        className="w-full sm:w-auto"
        disabled={isPending}
      >
        {isPending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            {t("generating")}
          </>
        ) : (
          <>
            <Wand2 className="size-4" />
            {t("submit")}
          </>
        )}
      </Button>

      {isPending && (
        <p className="text-xs text-muted-foreground">{t("generatingHint")}</p>
      )}
    </form>
  );
}
