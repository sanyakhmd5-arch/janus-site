import type { Metadata } from "next";
import "./dm-page.css";
import { getServerLang } from "@/lib/server-lang";
import { DmPage } from "@/components/marketing/dm-page";
import { DM_PAGE } from "@/data/marketing/dm-page-data";
import { pageMetadata, getBaseUrl } from "@/lib/seo";

/**
 * /marketing/digital-marketing — approved full redesign.
 *
 * Metadata: page-specific AR/EN title + description (approved copy),
 * canonical URL, dedicated OG/Twitter card. The root template appends
 * " | JANUS" once — the title here deliberately omits the brand.
 *
 * JSON-LD: Service + BreadcrumbList only. The FAQPage schema is WITHHELD
 * on purpose: the five questions are approved but the answers are NOT
 * (owner approval pending — see dm-faq-staging.ts). Publishing a
 * FAQPage schema without approved answers would either leak candidate
 * content into structured data or ship empty answers; neither is
 * acceptable. Add the FAQPage block when the owner approves the answers.
 */

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: DM_PAGE.meta.title.ar,
    descAr: DM_PAGE.meta.description.ar,
    path: "/marketing/digital-marketing",
    pageTitle: lang === "ar" ? DM_PAGE.meta.title.ar : DM_PAGE.meta.title.en,
    pageDescription:
      lang === "ar"
        ? DM_PAGE.meta.description.ar
        : DM_PAGE.meta.description.en,
  });
}

async function dmJsonLd() {
  const SITE_URL = await getBaseUrl();
  const url = `${SITE_URL}/marketing/digital-marketing`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Digital Marketing",
      alternateName: "التسويق الرقمي",
      description: DM_PAGE.meta.description.en,
      provider: { "@type": "Organization", name: "JANUS", url: SITE_URL },
      url,
      serviceType: "Digital Marketing",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Marketing", item: `${SITE_URL}/marketing` },
        { "@type": "ListItem", position: 3, name: "Digital Marketing", item: url },
      ],
    },
  ];
}

export default async function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(await dmJsonLd()) }}
      />
      <DmPage />
    </>
  );
}
