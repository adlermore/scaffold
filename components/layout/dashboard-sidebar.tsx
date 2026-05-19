"use client";

import { Link, usePathname } from "@/lib/i18n/navigation";
import { LayoutGrid, Plus, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface SidebarItem {
  href: string;
  labelKey: "sites" | "newSite" | "settings";
  icon: typeof LayoutGrid;
  matchPrefix?: string;
}

const ITEMS: SidebarItem[] = [
  { href: "/dashboard", labelKey: "sites", icon: LayoutGrid, matchPrefix: "/dashboard" },
  { href: "/dashboard/new", labelKey: "newSite", icon: Plus },
  { href: "/dashboard/settings", labelKey: "settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const t = useTranslations("dashboard.sidebar");

  return (
    <aside className="hidden w-60 shrink-0 border-r border-white/5 bg-background/60 md:flex md:flex-col">
      <div className="flex h-16 items-center gap-2 border-b border-white/5 px-5">
        <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-from via-brand-via to-brand-to">
          <Sparkles className="size-4 text-white" />
        </span>
        <Link href="/" className="font-semibold tracking-tight">
          InstaTransform
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/dashboard"
            ? pathname === "/dashboard" || pathname.startsWith("/dashboard/sites/")
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-white/10 text-foreground"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
              )}
            >
              <Icon className="size-4" />
              {t(item.labelKey)}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/5 p-4 text-xs text-muted-foreground">
        <p className="leading-relaxed">{t("hint")}</p>
      </div>
    </aside>
  );
}
