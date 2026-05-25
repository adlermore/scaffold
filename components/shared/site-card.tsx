import { Link } from "@/lib/i18n/navigation";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { DeleteSiteButton } from "@/components/shared/delete-site-button";

interface SiteCardProps {
  id: string;
  slug: string;
  title: string;
  tagline: string | null;
  instagramHandle: string;
  status: "DRAFT" | "GENERATING" | "READY" | "FAILED";
  updatedAt: Date;
}

const STATUS_STYLES: Record<SiteCardProps["status"], string> = {
  DRAFT: "bg-white/10 text-muted-foreground",
  GENERATING: "bg-blue-500/15 text-blue-300",
  READY: "bg-emerald-500/15 text-emerald-300",
  FAILED: "bg-red-500/15 text-red-300",
};

export function SiteCard({
  id,
  slug,
  title,
  tagline,
  instagramHandle,
  status,
  updatedAt,
}: SiteCardProps) {
  return (
    <article className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.05]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`/dashboard/sites/${slug}`}
            className="block truncate text-lg font-semibold tracking-tight"
          >
            {title}
          </Link>
          <p className="mt-0.5 truncate text-sm text-muted-foreground">
            @{instagramHandle}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
              STATUS_STYLES[status],
            )}
          >
            {status.toLowerCase()}
          </span>
          <DeleteSiteButton siteId={id} siteTitle={title} />
        </div>
      </div>

      {tagline && (
        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
          {tagline}
        </p>
      )}

      <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-muted-foreground">
        <time dateTime={updatedAt.toISOString()}>
          Updated {formatRelative(updatedAt)}
        </time>
        {status === "READY" && (
          <Link
            href={`/s/${slug}`}
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
            target="_blank"
          >
            View site <ExternalLink className="size-3" />
          </Link>
        )}
      </div>
    </article>
  );
}

function formatRelative(d: Date): string {
  const diff = Date.now() - d.getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return d.toLocaleDateString();
}
