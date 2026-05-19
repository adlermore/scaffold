import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Typed, locale-aware versions of Next.js navigation primitives
// Use these everywhere instead of next/navigation
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
