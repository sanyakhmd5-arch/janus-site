import type { Metadata } from "next";
import { getServerLang } from "@/lib/server-lang";
import { GdPage } from "@/components/services/gd-page";
import { GD_PAGE } from "@/data/services/gd-page";
import { pageMetadata, getBaseUrl } from "@/lib/seo";

/**
 * /services/graphic-design route — dedicated metadata (Task 49):
 * AR/EN titles (root template appends " | JANUS" once), canonical,
 * dedicated OG/Twitter card og-gd.jpg (1200×630), ar_AR/en_US locales.
 * Title deliberately omits the brand — the root template adds it once.
 */
const META = {
  title: {
    ar: "التصميم الجرافيكي والهوية البصرية",
    en: "Graphic Design & Visual Identity",
  },
  description: {
    ar: "تواصل بصري يُقوّي علامتك في كل نقطة تواصل رقمية ومطبوعة: هوية بصرية متكاملة، مطبوعات، قوالب منصات، وتصميم حملات.",
    en: "Visual communication that strengthens your brand across digital and physical touchpoints: visual identity, print collateral, social templates and campaign design.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: META.title.ar,
    descAr: META.description.ar,
    path: "/services/graphic-design",
    pageTitle: lang === "ar" ? META.title.ar : META.title.en,
    pageDescription:
      lang === "ar" ? META.description.ar : META.description.en,
    image: "/services/graphic-design/og-gd.jpg",
  });
}

/** JSON-LD: Service + FAQPage (maps the same data as the accordion) + Breadcrumb. */
async function gdJsonLd() {
  const SITE_URL = await getBaseUrl();
  const url = `${SITE_URL}/services/graphic-design`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: META.title.en,
      alternateName: META.title.ar,
      description: META.description.en,
      provider: { "@type": "Organization", name: "JANUS", url: SITE_URL },
      url,
      serviceType: "Graphic Design & Visual Identity",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: GD_PAGE.faq.map((f) => ({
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
        { "@type": "ListItem", position: 3, name: "Graphic Design", item: url },
      ],
    },
  ];
}

export default async function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(await gdJsonLd()) }}
      />
      <GdPage />
    </>
  );
}
