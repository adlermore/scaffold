import { defineRouting } from "next-intl/routing";
import { locales, defaultLocale } from "./config";

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Prefix strategy: always show locale in URL (/en/dashboard, /ru/dashboard)
  // Change to "as-needed" to hide the default locale prefix
  localePrefix: "always",
});
