import type { Metadata } from "next";
import "./packages-page.css";
import { PackagesPage } from "@/components/pages/packages-page";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";
import { PACKAGES_PAGE_V2, PACKAGES_CATEGORIES } from "@/data/packages";
import { SITE } from "@/lib/site";
import { db } from "@/lib/db";
import type { PackagesOverrides } from "@/components/pages/packages-page";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  const isAr = lang === "ar";
  /* Brief §25 — exact approved SEO title & meta description. */
  const title = isAr
    ? "باقات JANUS | الإعلانات الممولة والمواقع والتطبيقات والأنظمة الرقمية"
    : "JANUS Packages | Paid Advertising, Websites, Apps & Digital Systems";
  const description = isAr
    ? "اكتشف باقات JANUS للإعلانات الممولة وتطوير المواقع والتطبيقات والأنظمة الرقمية والهوية البصرية والتسويق. اختر الخدمة المناسبة واطلب عرض سعر مخصص."
    : "Discover JANUS packages for paid advertising, web development, mobile apps, digital systems, branding and marketing. Choose the right service and request a custom quotation.";

  return pageMetadata({
    titleAr: isAr
      ? "باقات JANUS | الإعلانات الممولة والمواقع والتطبيقات والأنظمة الرقمية"
      : "JANUS Packages | Paid Advertising, Websites, Apps & Digital Systems",
    descAr: isAr
      ? "اكتشف باقات JANUS للإعلانات الممولة وتطوير المواقع والتطبيقات والأنظمة الرقمية والهوية البصرية والتسويق. اختر الخدمة المناسبة واطلب عرض سعر مخصص."
      : "Discover JANUS packages for paid advertising, web development, mobile apps, digital systems, branding and marketing. Choose the right service and request a custom quotation.",
    path: "/packages",
    pageTitle: { absolute: title },
    pageDescription: description,
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const lang = await getServerLang();
  const isAr = lang === "ar";

  /* ?service=<id> — validated server-side so the right category renders in
     the initial HTML (no flash, no hydration mismatch). Invalid or missing
     values fall back to the default category (paid advertising). */
  const sp = await searchParams;
  const rawService = typeof sp.service === "string" ? sp.service : "";
  const idx = PACKAGES_CATEGORIES.findIndex((c) => c.id === rawService);
  const initialService = idx >= 0 ? idx : 0;

  /* FAQ structured data — mirrors exactly what the rendered accordion
     shows (brief §19/§25: only accurate, rendered content). */
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PACKAGES_PAGE_V2.faq.map((f) => ({
      "@type": "Question",
      name: f.q[isAr ? "ar" : "en"],
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a[isAr ? "ar" : "en"],
      },
    })),
  };

  /* Breadcrumb — matches the visible hero breadcrumb. */
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: isAr ? "الرئيسية" : "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: isAr ? "الباقات" : "Packages", item: `${SITE.url}/packages` },
    ],
  };

  /* Admin Packages module overrides (unified audit §9.4): category and
     package visibility + optional approved prices. DB unreachable → the
     approved static catalog renders untouched. */
  let overrides: PackagesOverrides | undefined;
  try {
    const [cats, pkgs] = await Promise.all([
      db.packageCategoryRecord.findMany(),
      db.packageRecord.findMany(),
    ]);
    const hiddenCategories = cats.filter((c) => !c.visible).map((c) => c.slug);
    const hiddenPackages = pkgs
      .filter((p) => !p.visible)
      .map((p) => `${p.categorySlug}:${p.level}`);
    const prices = Object.fromEntries(
      pkgs
        .filter((p) => p.price && p.price.trim().length > 0)
        .map((p) => [`${p.categorySlug}:${p.level}`, p.price!.trim()]),
    );
    if (hiddenCategories.length || hiddenPackages.length || Object.keys(prices).length) {
      overrides = { hiddenCategories, hiddenPackages, prices };
    }
  } catch {
    overrides = undefined;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PackagesPage initialService={initialService} overrides={overrides} />
    </>
  );
}
