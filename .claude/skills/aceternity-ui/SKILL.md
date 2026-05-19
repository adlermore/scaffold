---
name: aceternity-ui
description: Use this skill when adding any Aceternity UI component (ui.aceternity.com) — animated cards, spotlight effects, background beams, moving borders, text effects, 3D cards, infinite scroll, tracing beams, glowing effects, or any premium animated UI block. Triggers on: "aceternity", "animated card", "spotlight", "background beams", "moving border", "shimmer", "glowing", "3D card", "text generate", "wavy background", "infinite scroll marquee", "tracing beam", or any request for premium animated hero/section components. Always follow this skill when integrating Aceternity components.
---

# Aceternity UI Skill

Aceternity UI (ui.aceternity.com) provides copy-paste animated React components built on Framer Motion + Tailwind.

---

## Setup Requirements

```bash
pnpm add framer-motion
pnpm add clsx tailwind-merge   # already in project
# Some components also need:
pnpm add @tabler/icons-react
pnpm add mini-svg-data-uri     # for noise textures
```

Ensure `tailwind.config.ts` has:
```ts
theme: {
  extend: {
    animation: {
      shimmer: "shimmer 2s linear infinite",
      spotlight: "spotlight 2s ease .75s 1 forwards",
      scroll: "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
    },
    keyframes: {
      shimmer: {
        from: { backgroundPosition: "0 0" },
        to: { backgroundPosition: "-200% 0" },
      },
      spotlight: {
        "0%": { opacity: "0", transform: "translate(-72%, -62%) scale(0.5)" },
        "100%": { opacity: "1", transform: "translate(-50%,-40%) scale(1)" },
      },
      scroll: {
        to: { transform: "translate(calc(-50% - 0.5rem))" },
      },
    },
  },
}
```

---

## Component Integration Pattern

Aceternity components are copy-pasted into your project — they are NOT installed as a package.

**Where to place them**: `components/ui/aceternity/[component-name].tsx`

**Always add**:
```tsx
"use client"; // All Aceternity components are client components
```

**Always import `cn`** from `@/lib/utils`, not from a local utils.

---

## 1. Spotlight Effect (hero sections)

```tsx
// components/ui/aceternity/spotlight.tsx
"use client";
import { cn } from "@/lib/utils";

interface SpotlightProps {
  className?: string;
  fill?: string;
}

export function Spotlight({ className, fill }: SpotlightProps) {
  return (
    <svg
      className={cn("animate-spotlight pointer-events-none absolute z-[1] h-[169%] w-[138%] opacity-0 lg:w-[84%]", className)}
      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3787 2842" fill="none"
    >
      <g filter="url(#filter)">
        <ellipse cx="1924.71" cy="273.501" rx="1924.71" ry="273.501" transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)" fill={fill ?? "white"} fillOpacity="0.21" />
      </g>
      <defs>
        <filter id="filter" x="0.860352" y="0.838989" width="3785.16" height="2840.26" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="151" result="effect1_foregroundBlur_1065_8" />
        </filter>
      </defs>
    </svg>
  );
}
```

Usage:
```tsx
<div className="relative flex h-screen w-full overflow-hidden rounded-md bg-background/[0.96] antialiased">
  <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="white" />
  <div className="relative z-10 mx-auto max-w-7xl p-4 pt-20">
    <h1>Your Hero Title</h1>
  </div>
</div>
```

---

## 2. Moving Border Button

```tsx
// components/ui/aceternity/moving-border-button.tsx
"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MovingBorderButton({
  children, className, containerClassName, borderClassName, ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  containerClassName?: string;
  borderClassName?: string;
}) {
  return (
    <button
      className={cn("relative h-10 w-40 overflow-hidden rounded-full p-[1px] text-sm", containerClassName)}
      {...props}
    >
      <motion.div
        className={cn("absolute inset-0 rounded-full", borderClassName)}
        style={{
          background: "conic-gradient(from 0deg, transparent 0%, transparent 70%, #7c3aed 80%, transparent 100%)",
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
      />
      <span className={cn("relative z-10 flex h-full w-full items-center justify-center rounded-full bg-background text-foreground", className)}>
        {children}
      </span>
    </button>
  );
}
```

---

## 3. Background Beams

```tsx
// components/ui/aceternity/background-beams.tsx
"use client";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function BackgroundBeams({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]", className)}>
      <svg className="absolute h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="rg" cx="50%" cy="50%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#rg)" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="50%" y1="50%"
            x2={`${Math.cos((i * 30 * Math.PI) / 180) * 100 + 50}%`}
            y2={`${Math.sin((i * 30 * Math.PI) / 180) * 100 + 50}%`}
            stroke="hsl(var(--primary))"
            strokeOpacity="0.15"
            strokeWidth="0.5"
          />
        ))}
      </svg>
    </div>
  );
}
```

---

## 4. Infinite Scroll Marquee

```tsx
// components/ui/aceternity/infinite-moving-cards.tsx
"use client";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

export function InfiniteMovingCards({
  items, direction = "left", speed = "fast", pauseOnHover = true, className,
}: {
  items: { name: string; quote: string }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);
      scrollerContent.forEach((item) => {
        scrollerRef.current!.appendChild(item.cloneNode(true));
      });
      containerRef.current.style.setProperty("--animation-direction", direction === "left" ? "forwards" : "reverse");
      containerRef.current.style.setProperty("--animation-duration", speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s");
      setStart(true);
    }
  }, [direction, speed]);

  return (
    <div ref={containerRef} className={cn("relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]", className)}>
      <ul ref={scrollerRef} className={cn("flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap", start && "animate-scroll", pauseOnHover && "hover:[animation-play-state:paused]")}>
        {items.map((item, idx) => (
          <li key={idx} className="w-[350px] max-w-full relative rounded-2xl border border-border bg-card px-8 py-6 flex-shrink-0">
            <p className="text-sm text-foreground">{item.quote}</p>
            <p className="mt-4 text-xs font-medium text-muted-foreground">{item.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

---

## Rules

- All Aceternity components go in `components/ui/aceternity/`
- All are `"use client"` — never use in Server Components directly; wrap in a Client Component island
- Import `cn` from `@/lib/utils` always
- Always use CSS variables for colors (`hsl(var(--primary))`) so dark mode works
- Get the latest/full versions from https://ui.aceternity.com/components — the snippets above are patterns; always check the site for the complete up-to-date code
- Test in both light and dark mode before shipping
