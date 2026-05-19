"use client";

import { motion } from "framer-motion";
import { Images, Mail, User, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: Images,
    title: "Gallery",
    description:
      "Your Instagram posts auto-arranged into a stunning, responsive gallery with lightbox previews and lazy loading.",
    accent: "from-brand-from/20 to-transparent",
  },
  {
    icon: BookOpen,
    title: "Blog",
    description:
      "Captions become posts. Re-format, edit, and publish long-form content alongside your visual story.",
    accent: "from-brand-via/20 to-transparent",
  },
  {
    icon: User,
    title: "About",
    description:
      "Your bio, story, and brand — beautifully laid out with rich typography and your own voice.",
    accent: "from-brand-to/20 to-transparent",
  },
  {
    icon: Mail,
    title: "Contact",
    description:
      "Forms, social links, email, location — everything visitors need to reach you in one tidy section.",
    accent: "from-pink-500/20 to-transparent",
  },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-brand-via">Everything included</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Four sections. One handle.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Every site you generate ships with these sections — pre-filled from
            your Instagram and ready to customize.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6",
                "transition-colors hover:border-white/20 hover:bg-white/[0.04]",
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 -z-10 bg-gradient-to-br opacity-0 transition-opacity group-hover:opacity-100",
                  feature.accent,
                )}
              />
              <div className="mb-5 inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <feature.icon className="size-5 text-brand-via" />
              </div>
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
