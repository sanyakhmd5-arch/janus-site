import { digitalSystems } from "@/data/services";
import { serviceMetadata, serviceJsonLd } from "@/lib/service-page";
import { DsPage } from "@/components/services/ds-page";

export const generateMetadata = serviceMetadata(digitalSystems, "/services");

export default async function Page() {
  const jsonLd = await serviceJsonLd(digitalSystems, "/services");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DsPage />
    </>
  );
}
