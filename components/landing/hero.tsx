"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "@/lib/i18n/navigation";
import { motion } from "framer-motion";
import { ArrowRight, AtSign, Sparkles } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { BackgroundGrid } from "@/components/ui/background-grid";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SUBHEAD =
  "Type your Instagram handle. We generate a beautiful, ready-to-publish website with your gallery, blog, contacts and about — in seconds.";

export function Hero() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const handle = username.trim().replace(/^@/, "");
    const qs = handle ? `?ig=${encodeURIComponent(handle)}` : "";
    router.push(`/register${qs}`);
  }

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden pt-16">
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="var(--color-brand-via)"
      />
      <BackgroundGrid />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur-md"
        >
          <Sparkles className="size-3 text-brand-via" />
          <span>One handle. A full site. Zero code.</span>
        </motion.div>

        <h1 className="bg-gradient-to-b from-foreground via-foreground/90 to-foreground/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl">
          Your Instagram, <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-brand-from via-brand-via to-brand-to bg-clip-text text-transparent">
            transformed into a site.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
          <TextGenerateEffect words={SUBHEAD} />
        </p>

        <form
          onSubmit={handleSubmit}
          className={cn(
            "mt-10 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:gap-2",
            "rounded-2xl border border-white/10 bg-white/[0.03] p-2 backdrop-blur-md",
            "focus-within:border-brand-via/40 focus-within:ring-2 focus-within:ring-brand-via/20",
            "transition-all",
          )}
        >
          <div className="flex flex-1 items-center gap-2 px-3">
            <AtSign className="size-4 text-muted-foreground" />
            <input
              type="text"
              inputMode="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="your.instagram.handle"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-12 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
              aria-label="Instagram username"
            />
          </div>
          <Button type="submit" variant="brand" size="lg" className="h-12">
            Transform
            <ArrowRight className="size-4" />
          </Button>
        </form>

        <p className="mt-4 text-xs text-muted-foreground">
          Free to try · No credit card required
        </p>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
