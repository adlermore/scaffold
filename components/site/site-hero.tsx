import Image from "next/image";
import type { SiteHeroSection } from "@/types/site";

interface Props {
  section: SiteHeroSection;
  handle: string;
}

export function SiteHero({ section, handle }: Props) {
  return (
    <section className="relative isolate overflow-hidden">
      {section.coverUrl && (
        <div className="absolute inset-0 -z-10">
          <Image
            src={section.coverUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
        </div>
      )}

      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-24 text-center sm:py-32">
        {section.avatarUrl && (
          <div className="mb-8 grid size-24 place-items-center overflow-hidden rounded-full border border-white/20 bg-white/5 shadow-lg shadow-black/40">
            <Image
              src={section.avatarUrl}
              alt={section.title}
              width={96}
              height={96}
              className="size-full object-cover"
            />
          </div>
        )}

        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
          @{handle}
        </p>
        <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight sm:text-6xl">
          {section.title}
        </h1>
        <p className="mt-6 max-w-2xl text-balance text-base text-muted-foreground sm:text-lg">
          {section.tagline}
        </p>

        <a
          href={section.ctaHref}
          className="mt-10 inline-flex h-12 items-center rounded-full bg-gradient-to-r from-brand-from via-brand-via to-brand-to px-8 text-sm font-medium text-white shadow-lg shadow-brand-via/25 transition-transform hover:scale-105"
        >
          {section.ctaLabel}
        </a>
      </div>
    </section>
  );
}
