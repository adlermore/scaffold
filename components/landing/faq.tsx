"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do I need to connect my Instagram account?",
    a: "Yes — you'll authorize InstaTransform to read your public profile data. We never post anything or access private messages. You can revoke access anytime from your Instagram settings.",
  },
  {
    q: "Does my site update when I post new content?",
    a: "On the Pro plan, yes — we re-sync your latest posts every 24 hours. On the Free plan you can manually trigger a re-sync from your dashboard.",
  },
  {
    q: "Can I edit the content after it's generated?",
    a: "Absolutely. Every section — gallery, blog, about, contact — is fully editable in our dashboard. You can rewrite captions, reorder photos, add new pages, and change the theme any time.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes on the Pro and Business plans. We give you a custom domain wizard with one-click DNS instructions for Cloudflare, GoDaddy, Namecheap, and others.",
  },
  {
    q: "What if I want to host the site myself?",
    a: "Pro users can export the entire site as a static ZIP — drop it on Vercel, Netlify, Cloudflare Pages, or any static host. No InstaTransform branding required.",
  },
  {
    q: "Is this affiliated with Instagram?",
    a: "No. InstaTransform is an independent product, not affiliated with or endorsed by Instagram or Meta. We only use publicly available data with your authorization.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium text-brand-via">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently asked questions.
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-12">
          {FAQS.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>
                <p className="leading-relaxed">{item.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
