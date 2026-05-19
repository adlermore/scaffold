import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { AuthProvider } from "@/context/auth-context";
import { routing } from "@/lib/i18n/routing";
import { isRtl } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import "@/styles/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | InstaTransform",
    default: "InstaTransform — Your Instagram, transformed into a site",
  },
  description:
    "Drop your Instagram handle and get a beautiful, ready-to-publish website with gallery, blog, contacts, and about — in under a minute.",
};

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  // Validate locale — show 404 for unknown locales
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  // Load messages server-side, pass to client provider
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={isRtl(locale as Locale) ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <SessionProvider>
            <AuthProvider>{children}</AuthProvider>
          </SessionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
