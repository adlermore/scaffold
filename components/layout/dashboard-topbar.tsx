"use client";

import { useState } from "react";
import { Link, usePathname } from "@/lib/i18n/navigation";
import { LayoutGrid, LogOut, Menu, Plus, Settings, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocaleSwitcher } from "@/components/shared/locale-switcher";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface DashboardTopbarProps {
  userName: string;
  userEmail: string;
  signOutAction: () => Promise<void>;
}

export function DashboardTopbar({
  userName,
  userEmail,
  signOutAction,
}: DashboardTopbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("dashboard");

  const initials = (userName || userEmail).slice(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-background/70 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button
          type="button"
          className="grid size-9 place-items-center rounded-md border border-white/10 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        <Link href="/" className="flex items-center gap-2 font-semibold md:hidden">
          <span className="grid size-7 place-items-center rounded-md bg-gradient-to-br from-brand-from via-brand-via to-brand-to">
            <Sparkles className="size-3.5 text-white" />
          </span>
          <span className="tracking-tight">InstaTransform</span>
        </Link>

        <div className="ml-auto flex items-center gap-3">
          <LocaleSwitcher />
          <div className="hidden items-center gap-2 sm:flex">
            <div className="grid size-8 place-items-center rounded-full border border-white/10 bg-white/5 text-xs font-medium">
              {initials}
            </div>
            <div className="hidden text-right text-xs leading-tight sm:block">
              <div className="font-medium">{userName || userEmail}</div>
              <div className="text-muted-foreground">{userEmail}</div>
            </div>
          </div>
          <form action={signOutAction}>
            <Button type="submit" variant="ghost" size="sm">
              <LogOut className="size-4" />
              <span className="hidden sm:inline">{t("topbar.signOut")}</span>
            </Button>
          </form>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={cn("md:hidden", menuOpen ? "block border-t border-white/5" : "hidden")}>
        <div className="space-y-1 px-3 py-3">
          <MobileLink href="/dashboard" active={pathname === "/dashboard"} icon={LayoutGrid}>
            {t("sidebar.sites")}
          </MobileLink>
          <MobileLink href="/dashboard/new" active={pathname === "/dashboard/new"} icon={Plus}>
            {t("sidebar.newSite")}
          </MobileLink>
          <MobileLink href="/dashboard/settings" active={pathname === "/dashboard/settings"} icon={Settings}>
            {t("sidebar.settings")}
          </MobileLink>
        </div>
      </div>
    </header>
  );
}

function MobileLink({
  href,
  active,
  icon: Icon,
  children,
}: {
  href: string;
  active: boolean;
  icon: typeof LayoutGrid;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm",
        active
          ? "bg-white/10 text-foreground"
          : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
      )}
    >
      <Icon className="size-4" />
      {children}
    </Link>
  );
}
