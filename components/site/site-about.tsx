import type { SiteAboutSection } from "@/types/site";

export function SiteAbout({ section }: { section: SiteAboutSection }) {
  return (
    <section id="about" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {section.heading}
          </h2>
          <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg">
            {section.body}
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1">
          {section.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-5"
            >
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="mt-2 text-2xl font-bold tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
