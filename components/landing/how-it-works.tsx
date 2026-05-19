"use client";

import { motion } from "framer-motion";
import { AtSign, Wand2, Download } from "lucide-react";

const STEPS = [
  {
    icon: AtSign,
    title: "Drop your @handle",
    description:
      "Paste your Instagram username. We pull your posts, captions, bio, and profile photo automatically.",
  },
  {
    icon: Wand2,
    title: "Customize in one click",
    description:
      "Pick a theme, rearrange sections, tweak colors. Live preview updates instantly — no design skills needed.",
  },
  {
    icon: Download,
    title: "Publish or download",
    description:
      "Get a live link on instatransform.app, or export the full site as a ZIP and host it anywhere you like.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative border-y border-white/5 bg-gradient-to-b from-background via-background/95 to-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-brand-via">How it works</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            From Instagram to website in 60 seconds.
          </h2>
        </div>

        <div className="relative mt-20">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-12 hidden h-[calc(100%-6rem)] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-brand-via/40 to-transparent md:block"
          />

          <ol className="space-y-10 md:space-y-16">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative grid items-center gap-6 md:grid-cols-2 md:gap-16"
              >
                <div
                  className={
                    i % 2 === 0
                      ? "md:order-1 md:text-right"
                      : "md:order-2 md:text-left"
                  }
                >
                  <p className="text-xs font-medium text-muted-foreground">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-base text-muted-foreground">
                    {step.description}
                  </p>
                </div>

                <div
                  className={
                    i % 2 === 0
                      ? "md:order-2 md:justify-self-start"
                      : "md:order-1 md:justify-self-end"
                  }
                >
                  <div className="relative grid size-20 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] shadow-xl shadow-brand-via/10">
                    <step.icon className="size-8 text-brand-via" />
                    <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-brand-from/30 via-brand-via/20 to-brand-to/30 opacity-60 blur-md" />
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
