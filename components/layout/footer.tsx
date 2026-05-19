import { Link } from "@/lib/i18n/navigation";
import { Sparkles } from "lucide-react";

const FOOTER_LINKS = [
  {
    heading: "Product",
    items: [
      { href: "/#features", label: "Features" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#pricing", label: "Pricing" },
    ],
  },
  {
    heading: "Company",
    items: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Legal",
    items: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/5 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-from via-brand-via to-brand-to">
                <Sparkles className="size-4 text-white" />
              </span>
              <span className="text-lg tracking-tight">InstaTransform</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Turn your Instagram into a beautiful, downloadable website in
              under a minute.
            </p>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold">{col.heading}</h3>
              <ul className="mt-4 space-y-3">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {year} InstaTransform. All rights reserved.</p>
          <p className="text-xs">
            Not affiliated with or endorsed by Instagram, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
