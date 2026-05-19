import { Link } from "@/lib/i18n/navigation";
import { Sparkles } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dark relative isolate flex min-h-screen flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-50 [background-image:radial-gradient(60%_50%_at_50%_-10%,var(--color-brand-via)_0%,transparent_70%)]"
      />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-brand-from via-brand-via to-brand-to">
            <Sparkles className="size-4 text-white" />
          </span>
          <span className="text-lg tracking-tight">InstaTransform</span>
        </Link>
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Back home
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-brand-via/10 backdrop-blur-md">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
