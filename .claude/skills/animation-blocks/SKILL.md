---
name: animation-blocks
description: Use this skill when creating any animated UI block, entrance animation, scroll-triggered animation, page transition, micro-interaction, parallax effect, or motion design using GSAP or Framer Motion. Triggers on: "animate", "animation", "motion", "transition", "scroll animation", "entrance effect", "fade in", "slide in", "parallax", "stagger", "GSAP", "framer motion", "hover animation", "page transition", or "animated section". Always read this before writing any animation code.
---

# Animation Blocks Skill — GSAP + Framer Motion

---

## Which Library to Use

| Use Case | Library |
|---|---|
| Component mount/unmount, hover, tap, drag | **Framer Motion** |
| Scroll-triggered animations, complex timelines, SVG paths | **GSAP** |
| Page transitions | **Framer Motion** (AnimatePresence) |
| Text reveal, character-by-character | **GSAP** (SplitText plugin) or Framer Motion |
| Parallax on scroll | **GSAP** (ScrollTrigger) |
| Simple CSS-only (fade, slide) | **Tailwind** animate utilities |

---

## Setup

```bash
# Framer Motion (already in project if using Aceternity)
pnpm add framer-motion

# GSAP (free core + ScrollTrigger)
pnpm add gsap
```

All animation components are `"use client"` — animation runs in the browser.

---

## FRAMER MOTION PATTERNS

### 1. Fade-in on mount

```tsx
// components/shared/fade-in.tsx
"use client";
import { motion } from "framer-motion";

export function FadeIn({
  children,
  delay = 0,
  duration = 0.5,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

Usage:
```tsx
<FadeIn delay={0.1}><h1>Title</h1></FadeIn>
<FadeIn delay={0.2}><p>Subtitle</p></FadeIn>
<FadeIn delay={0.3}><Button>CTA</Button></FadeIn>
```

---

### 2. Stagger Children (list reveal)

```tsx
// components/shared/stagger-container.tsx
"use client";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { ease: [0.21, 0.47, 0.32, 0.98], duration: 0.4 } },
};

export function StaggerContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.ul variants={container} initial="hidden" animate="show" className={className}>
      {children}
    </motion.ul>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.li variants={item} className={className}>
      {children}
    </motion.li>
  );
}
```

---

### 3. Hover Card (lift + shadow)

```tsx
"use client";
import { motion } from "framer-motion";

export function HoverCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: "0 20px 40px -12px rgba(0,0,0,0.15)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

---

### 4. Page Transitions (with AnimatePresence)

```tsx
// app/[locale]/template.tsx  ← template.tsx re-mounts on route change
"use client";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
```

---

### 5. Text Character Reveal

```tsx
"use client";
import { motion } from "framer-motion";

export function TextReveal({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");

  return (
    <p className={className}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: wi * 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </p>
  );
}
```

---

## GSAP PATTERNS

### 6. Scroll-Triggered Fade-In (GSAP + ScrollTrigger)

```tsx
// components/shared/gsap-fade-in.tsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapFadeIn({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => ctx.revert(); // cleanup on unmount
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
```

---

### 7. Stagger Scroll Reveal (GSAP)

```tsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapStaggerReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
```

---

### 8. Horizontal Parallax (GSAP)

```tsx
"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ParallaxSection({ children, speed = 0.5, className }: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: () => el.offsetHeight * speed * -1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [speed]);

  return <div ref={ref} className={className}>{children}</div>;
}
```

---

## Rules

- Always wrap GSAP in `gsap.context()` and call `ctx.revert()` in cleanup
- Always `gsap.registerPlugin(ScrollTrigger)` at the top of the file (not inside the component)
- Use Framer Motion for simple interactions; use GSAP for scroll-driven and complex sequenced animations
- Never use GSAP on SSR — always in `useEffect` with `"use client"`
- Use `will-change: transform` sparingly — only on actively animating elements
- Respect `prefers-reduced-motion`:

```tsx
import { useReducedMotion } from "framer-motion";

function MyAnimation() {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      animate={{ opacity: 1, y: shouldReduce ? 0 : 20 }}
    />
  );
}
```

- Place all reusable animation wrappers in `components/shared/`
- One-off page-level animations go directly in the page file
