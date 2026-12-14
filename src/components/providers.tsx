"use client";

import { ThemeProvider } from "next-themes";
import { LangProvider } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

export function Providers({
  initialLang,
  themeNonce,
  children,
}: {
  initialLang: Locale;
  /** CSP nonce (round-two §6.2): passed through to next-themes so its
   *  no-flash bootstrap <script> carries the per-request nonce and no
   *  'unsafe-inline' is needed for script-src. */
  themeNonce?: string;
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
      nonce={themeNonce}
    >
      <LangProvider initialLang={initialLang}>{children}</LangProvider>
    </ThemeProvider>
  );
}
