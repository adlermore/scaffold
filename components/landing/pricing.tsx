"use client";

import { Link } from "@/lib/i18n/navigation";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Tier {
  name: string;
  price: string;
  period: string;
  description: string;
  cta: string;
  highlighted?: boolean;
  features: string[];
}

const TIERS: Tier[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try it. Generate your first site at no cost.",
    cta: "Start free",
    features: [
      "1 generated site",
      "Subdomain on instatransform.app",
      "Up to 30 Instagram posts",
      "Basic theme",
    ],
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    description: "For creators ready to publish a polished website.",
    cta: "Go pro",
    highlighted: true,
    features: [
      "Unlimited sites",
      "Custom domain",
      "Unlimited posts",
      "All premium themes",
      "Download as ZIP",
      "Remove InstaTransform badge",
    ],
  },
  {
    name: "Business",
    price: "$29",
    period: "per month",
    description: "Multi-brand. Built for agencies and teams.",
    cta: "Contact us",
    features: [
      "Everything in Pro",
      "5 team seats",
      "Priority support",
      "Custom branding",
      "Analytics integration",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-brand-via">Pricing</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, honest pricing.
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Start free, upgrade when you're ready to publish. Cancel anytime.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={cn(
                "relative rounded-2xl border p-8",
                tier.highlighted
                  ? "border-brand-via/40 bg-gradient-to-b from-brand-via/[0.08] to-white/[0.02] shadow-2xl shadow-brand-via/10"
                  : "border-white/10 bg-white/[0.02]",
              )}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-brand-via/40 bg-background px-3 py-1 text-xs font-medium text-brand-via">
                  Most popular
                </div>
              )}

              <h3 className="text-lg font-semibold">{tier.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {tier.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight">
                  {tier.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  / {tier.period}
                </span>
              </div>

              <Button
                asChild
                variant={tier.highlighted ? "brand" : "outline"}
                size="lg"
                className="mt-6 w-full"
              >
                <Link href="/register">{tier.cta}</Link>
              </Button>

              <ul className="mt-8 space-y-3 text-sm">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-via" />
                    <span className="text-muted-foreground">{feat}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
