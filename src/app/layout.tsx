import type { Metadata, Viewport } from "next";
import { Alexandria, Manrope } from "next/font/google";
import { cookies, headers } from "next/headers";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/toaster";
import { PageTracker } from "@/components/admin/page-tracker";
import { getServerLang } from "@/lib/server-lang";
import { SITE, LOCALE_COOKIE } from "@/lib/site";
import { getBaseUrl } from "@/lib/seo";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-alexandria",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

/* Root metadata (unified audit §4): Arabic-first OG/Twitter defaults,
   og:locale ar_AR + en_US alternate, versioned OG image. metadataBase
   resolves to NEXT_PUBLIC_SITE_URL when the owner sets the verified
   production domain, otherwise to the CURRENT serving origin — never
   a stale or invented domain. */
export async function generateMetadata(): Promise<Metadata> {
  const base = await getBaseUrl();
  return {
    metadataBase: base ? new URL(base) : undefined,
    title: {
      default: "JANUS — منظورانِ. اتجاهٌ واحد.",
      template: "%s | JANUS",
    },
    description: SITE.description.ar,
    applicationName: "JANUS",
    authors: [{ name: "JANUS" }],
    keywords: [
      "JANUS",
      "جانوس",
      "وكالة رقمية",
      "تطوير مواقع",
      "تحسين محركات البحث",
      "تطبيقات الهاتف",
      "الأنظمة الرقمية",
      "التصميم الجرافيكي",
      "إدارة منصات التواصل",
      "التسويق الرقمي",
      "الاستراتيجية التسويقية",
      "الإنتاج الإعلامي",
      "digital agency",
      "web development",
      "SEO",
      "mobile apps",
      "digital systems",
      "graphic design",
      "social media",
      "digital marketing",
      "marketing strategy",
      "media production",
    ],
    alternates: {
      canonical: "/",
      languages: { ar: "/", en: "/" },
    },
    openGraph: {
      type: "website",
      siteName: "JANUS",
      locale: "ar_AR",
      alternateLocale: ["en_US"],
      title: "JANUS — منظورانِ. اتجاهٌ واحد.",
      description: SITE.description.ar,
      url: "/",
      images: [
        {
          url: "/og.png?v=2",
          width: 1200,
          height: 630,
          alt: "شعار جانوس — منظورانِ، اتجاهٌ واحد",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "JANUS — منظورانِ. اتجاهٌ واحد.",
      description: SITE.description.ar,
      images: ["/og.png?v=2"],
    },
    robots: { index: true, follow: true },
    /* Browser-tab icons (Task GD-54): the approved favicon set. Declaring
       the full list here keeps the app-convention routes (/icon.png 512,
       /apple-icon.png 180, /favicon.ico) linked alongside the extra 32/16
       sizes — one declaration per size, no duplicates. Manifest carries the
       192px icon. */
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/icon.png", sizes: "512x512", type: "image/png" },
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#071321" },
    { media: "(prefers-color-scheme: light)", color: "#F5F2EA" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang = await getServerLang();
  const orgUrl = await getBaseUrl() || SITE.url;
  const dir = lang === "ar" ? "rtl" : "ltr";

  /* CSP nonce (round-two §6.2): stamped by the middleware on every
     request (x-nonce) — handed to next-themes so its no-flash inline
     bootstrap script is nonce'd. With this, script-src ships without
     'unsafe-inline' and the browser accepts every script we render. */
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <body
        className={`${alexandria.variable} ${manrope.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:z-[100] focus:rounded-sm focus:bg-gold focus:px-4 focus:py-2 focus:text-obsidian focus:font-bold"
        >
          {lang === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
        </a>
        <Providers initialLang={lang} themeNonce={nonce}>
          {children}
          <Toaster />
          <PageTracker />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "JANUS",
              url: orgUrl,
              logo: `${orgUrl}/icon.png`,
              description: SITE.description.en,
              slogan: "Two Perspectives. One Direction.",
              knowsAbout: [
                "Web Development",
                "SEO",
                "Mobile App Development",
                "Digital Systems Development",
                "Graphic Design",
                "Social Media Management",
                "Digital Marketing",
                "Marketing Strategy",
                "Media Production",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}

/** Note: language preference is stored in the `janus-lang` cookie (ar | en). */
export { LOCALE_COOKIE };
