import Image from "next/image";
import type { SiteGallerySection } from "@/types/site";

export function SiteGallery({ section }: { section: SiteGallerySection }) {
  if (section.items.length === 0) return null;

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {section.heading}
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {section.items.map((item, i) => (
          <a
            key={`${item.url}-${i}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <Image
              src={item.url}
              alt={item.caption ?? ""}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {item.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="line-clamp-2 text-sm text-white">{item.caption}</p>
              </div>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
