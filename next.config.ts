import type { NextConfig } from "next";
import path from "node:path";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./lib/i18n/request.ts");

// ── Backend API base URL (set in .env.local) ─────────────────────
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:4000";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  turbopack: {
    root: path.resolve(__dirname),
  },

  // Tree-shake barrel imports so importing one lucide icon doesn't pull the whole set.
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@radix-ui/react-accordion",
      "@radix-ui/react-label",
      "@radix-ui/react-slot",
    ],
  },

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Instagram CDN
      { protocol: "https", hostname: "*.cdninstagram.com" },
      { protocol: "https", hostname: "*.fbcdn.net" },
      { protocol: "https", hostname: "scontent.cdninstagram.com" },
      // Mock fallback (no IG API key configured)
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },

  // ── API Proxy via Next.js rewrites ──────────────────────────────
  // All /api/v1/* requests are transparently forwarded to the backend.
  // The browser never sees the real backend URL.
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${BACKEND_URL}/api/v1/:path*`,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
