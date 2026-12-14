import { webDevelopment } from "@/data/services";
import { serviceMetadata } from "@/lib/service-page";
import { WebDevelopmentPage } from "@/components/services/web-development-page";
import { SITE } from "@/lib/site";

export const generateMetadata = serviceMetadata(webDevelopment, "/services");

export default function Page() {
  // JSON-LD matches the visible page (Service + Breadcrumb).
  // No FAQPage schema: the dedicated page intentionally has no FAQ section.
  const url = `${SITE.url}/services/${webDevelopment.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: webDevelopment.name.en,
      alternateName: webDevelopment.name.ar,
      description: webDevelopment.tagline.en,
      provider: { "@type": "Organization", name: "JANUS", url: SITE.url },
      url,
      serviceType: webDevelopment.name.en,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services` },
        { "@type": "ListItem", position: 3, name: webDevelopment.name.en, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WebDevelopmentPage service={webDevelopment} />
    </>
  );
}
