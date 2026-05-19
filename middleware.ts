import createMiddleware from "next-intl/middleware";
import { auth } from "@/lib/auth";
import { routing } from "@/lib/i18n/routing";
import { NextRequest, NextResponse } from "next/server";
import type { Locale } from "@/lib/i18n/config";

// ── 1. next-intl middleware (locale detection & URL rewriting) ───
const intlMiddleware = createMiddleware(routing);

// ── 2. Route classification (without locale prefix) ──────────────
const PROTECTED_PATTERNS = ["/dashboard", "/settings", "/profile"];
const AUTH_PATTERNS = ["/login", "/register"];

function stripLocale(pathname: string, locale: string): string {
  return pathname.replace(`/${locale}`, "") || "/";
}

function isProtected(pathname: string, locale: string): boolean {
  const path = stripLocale(pathname, locale);
  return PROTECTED_PATTERNS.some((p) => path.startsWith(p));
}

function isAuthPage(pathname: string, locale: string): boolean {
  const path = stripLocale(pathname, locale);
  return AUTH_PATTERNS.some((p) => path.startsWith(p));
}

// ── 3. Combined middleware: Auth → i18n ──────────────────────────
export default auth(async (req: NextRequest & { auth: unknown }) => {
  const { pathname } = req.nextUrl;

  // Pass through Next.js internals and static files immediately
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    /\.(png|jpg|jpeg|svg|ico|webp|css|js|woff2?)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Detect locale from first URL segment
  const segments = pathname.split("/");
  const locale = (segments[1] as Locale) ?? routing.defaultLocale;
  const session = (req as { auth: unknown }).auth;

  // Auth guard: unauthenticated → redirect to /{locale}/login
  if (!session && isProtected(pathname, locale)) {
    const loginUrl = new URL(`/${locale}/login`, req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Already logged in → redirect away from auth pages to /{locale}/dashboard
  if (session && isAuthPage(pathname, locale)) {
    return NextResponse.redirect(new URL(`/${locale}/dashboard`, req.url));
  }

  // Hand off to next-intl for locale prefix handling & routing
  return intlMiddleware(req);
});

export const config = {
  // Exclude NextAuth API routes and static assets from middleware
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico).*)"],
};
