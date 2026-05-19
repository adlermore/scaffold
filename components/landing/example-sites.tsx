"use client";

import { motion } from "framer-motion";

const EXAMPLES = [
  {
    handle: "@maya.studio",
    role: "Photographer",
    gradient: "from-pink-500/30 via-fuchsia-500/20 to-purple-500/30",
    accent: "bg-pink-500",
  },
  {
    handle: "@kostas.eats",
    role: "Food creator",
    gradient: "from-amber-500/30 via-orange-500/20 to-red-500/30",
    accent: "bg-orange-500",
  },
  {
    handle: "@taranjit.runs",
    role: "Athlete",
    gradient: "from-emerald-500/30 via-teal-500/20 to-cyan-500/30",
    accent: "bg-emerald-500",
  },
  {
    handle: "@alma.ceramics",
    role: "Maker",
    gradient: "from-indigo-500/30 via-blue-500/20 to-sky-500/30",
    accent: "bg-indigo-500",
  },
];

export function ExampleSites() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-brand-via">Examples</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Sites people have made.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            A few generated examples — different vibes, same effortless flow.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXAMPLES.map((ex, i) => (
            <motion.article
              key={ex.handle}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-background"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${ex.gradient}`}
                aria-hidden="true"
              />
              <div className="absolute inset-0 grid grid-cols-3 gap-1 p-3 opacity-60 transition-opacity group-hover:opacity-80">
                {Array.from({ length: 9 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="rounded-md bg-white/10 backdrop-blur-sm"
                    style={{ aspectRatio: "1 / 1" }}
                  />
                ))}
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-3 border-t border-white/10 bg-background/70 p-4 backdrop-blur-md">
                <div
                  className={`size-9 shrink-0 rounded-full ${ex.accent} ring-2 ring-white/20`}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{ex.handle}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {ex.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
