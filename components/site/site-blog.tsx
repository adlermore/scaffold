import Image from "next/image";
import type { SiteBlogSection } from "@/types/site";

export function SiteBlog({ section }: { section: SiteBlogSection }) {
  if (section.posts.length === 0) return null;

  return (
    <section id="journal" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {section.heading}
      </h2>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {section.posts.map((post) => (
          <article
            key={post.slug}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={post.coverUrl}
                alt={post.title}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <time
                dateTime={post.publishedAt}
                className="text-xs uppercase tracking-wider text-muted-foreground"
              >
                {new Date(post.publishedAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </time>
              <h3 className="mt-2 line-clamp-2 text-lg font-semibold tracking-tight">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                {post.excerpt}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
