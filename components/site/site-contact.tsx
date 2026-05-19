import { ExternalLink, Mail } from "lucide-react";
import type { SiteContactSection } from "@/types/site";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteContact({ section }: { section: SiteContactSection }) {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {section.heading}
      </h2>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href={section.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium transition-colors hover:bg-white/10"
        >
          <InstagramGlyph className="size-4" />
          Instagram
        </a>
        {section.email && (
          <a
            href={`mailto:${section.email}`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium transition-colors hover:bg-white/10"
          >
            <Mail className="size-4" />
            {section.email}
          </a>
        )}
        {section.externalUrl && (
          <a
            href={section.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium transition-colors hover:bg-white/10"
          >
            <ExternalLink className="size-4" />
            Website
          </a>
        )}
      </div>
    </section>
  );
}
