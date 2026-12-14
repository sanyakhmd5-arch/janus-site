import type { Metadata } from "next";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";
import { SeoPage } from "@/components/services/seo-page";
import { SEO_PAGE } from "@/data/services/seo-page";
import { getBaseUrl } from "@/lib/seo";
import { getContent } from "@/lib/admin-data";

/**
 * /services/seo route — dedicated metadata (Task 47 §4/§8):
 * AR/EN titles (root template appends " | JANUS" once), canonical,
 * dedicated OG/Twitter card og-seo.jpg, ar_AR/en_US locales.
 * Title deliberately omits the brand — the root template adds it once.
 */
export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: SEO_PAGE.meta.title.ar,
    descAr: SEO_PAGE.meta.description.ar,
    path: "/services/seo",
    pageTitle: lang === "ar" ? SEO_PAGE.meta.title.ar : SEO_PAGE.meta.title.en,
    pageDescription:
      lang === "ar"
        ? SEO_PAGE.meta.description.ar
        : SEO_PAGE.meta.description.en,
    image: "/services/seo/og-seo.jpg",
  });
}

/** JSON-LD: Service + FAQPage (maps the same data as the accordion) + Breadcrumb. */
async function seoJsonLd() {
  const SITE_URL = await getBaseUrl();
  const url = `${SITE_URL}/services/seo`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: SEO_PAGE.meta.title.en,
      alternateName: SEO_PAGE.meta.title.ar,
      description: SEO_PAGE.meta.description.en,
      provider: { "@type": "Organization", name: "JANUS", url: SITE_URL },
      url,
      serviceType: "Search Engine Optimization (SEO)",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: SEO_PAGE.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q.en,
        acceptedAnswer: { "@type": "Answer", text: f.a.en },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: "SEO", item: url },
      ],
    },
  ];
}

export default async function Page() {
  /* Video ID is editable from the admin Content module (unified audit
     §9.5) — the stored override wins, the approved default is the
     fallback, so the page never breaks. */
  const videoId = (await getContent("video:seo")) || "4Pl_GxB89ac";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(await seoJsonLd()) }}
      />
      <SeoPage videoId={videoId} />
    </>
  );
}
