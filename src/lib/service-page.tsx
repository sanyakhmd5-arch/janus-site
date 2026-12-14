import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { ServiceContent } from "@/data/services/types";
import { ServiceDetail } from "@/components/shared/service-detail";
import { getServerLang } from "./server-lang";
import { pageMetadata, getBaseUrl } from "./seo";

/** Build generateMetadata for a service / marketing detail page.
 *  (unified audit §4.3) — og/twitter use the approved ARABIC title and
 *  tagline; the browser-tab title stays language-aware. */
export function serviceMetadata(service: ServiceContent, base: string) {
  return async function generateMetadata(): Promise<Metadata> {
    const lang = await getServerLang();
    return pageMetadata({
      titleAr: service.name.ar,
      descAr: service.tagline.ar,
      path: `${base}/${service.slug}`,
      pageTitle: service.name[lang],
      pageDescription: service.tagline[lang],
    });
  };
}

/** Build the JSON-LD array (Service + FAQ + Breadcrumb) for a service page. */
export async function serviceJsonLd(service: ServiceContent, base: string) {
  const SITE_URL = await getBaseUrl();
  const url = `${SITE_URL}${base}/${service.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name.en,
      alternateName: service.name.ar,
      description: service.tagline.en,
      provider: { "@type": "Organization", name: "JANUS", url: SITE_URL },
      url,
      serviceType: service.name.en,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faq.en.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: base === "/marketing" ? "Marketing" : "Services",
          item: `${SITE_URL}${base}`,
        },
        { "@type": "ListItem", position: 3, name: service.name.en, item: url },
      ],
    },
  ];
}

/** Server page wrapper: JSON-LD (Service + FAQ + Breadcrumb) + detail template.
 *  Optional `hero` / `providesId` pass straight through to ServiceDetail. */
export async function ServicePage({
  service,
  base,
  hero,
  providesId,
}: {
  service: ServiceContent;
  base: string;
  hero?: ReactNode;
  providesId?: string;
}) {
  const jsonLd = await serviceJsonLd(service, base);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceDetail service={service} hero={hero} providesId={providesId} />
    </>
  );
}
