"use client";

import { Link } from "@/lib/i18n/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-from/10 via-brand-via/[0.08] to-brand-to/10 p-10 text-center sm:p-16"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-50 [background-image:radial-gradient(circle_at_30%_20%,var(--color-brand-via)_0%,transparent_50%)]"
          />
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Your site is one handle away.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Join thousands of creators turning their Instagram into a beautiful,
            owned web presence.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="brand" size="xl">
              <Link href="/register">
                Get started free
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="xl">
              <Link href="/#pricing">See pricing</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
