import type { Metadata } from "next";
import { ServicesHub, type ServiceOverride } from "@/components/pages/services-hub";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";
import { db } from "@/lib/db";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "خدماتنا — منظومة متكاملة، في اتجاه واحد",
    descAr:
      "تطوير مواقع، تحسين محركات بحث، تطبيقات هاتف، أنظمة رقمية، تصميم جرافيكي، وإدارة منصات التواصل.",
    path: "/services",
    pageTitle:
      lang === "ar"
        ? "خدماتنا — منظومة متكاملة، في اتجاه واحد"
        : "Services — one integrated system, one direction",
    pageDescription:
      lang === "ar"
        ? "تطوير مواقع، تحسين محركات بحث، تطبيقات هاتف، أنظمة رقمية، تصميم جرافيكي، وإدارة منصات التواصل."
        : "Web development, SEO, mobile apps, digital systems, graphic design and social media management.",
  });
}

export default async function Page() {
  /* The hub renders from the admin Services module (unified audit
     §9.3) — the nine seeded records. If the DB is briefly unreachable
     the static approved registry still renders. */
  let overrides: ServiceOverride[] | undefined;
  try {
    const records = await db.serviceRecord.findMany({
      orderBy: { sortOrder: "asc" },
    });
    overrides = records.map((r) => ({
      slug: r.slug,
      nameAr: r.nameAr,
      nameEn: r.nameEn,
      taglineAr: r.taglineAr,
      taglineEn: r.taglineEn,
      visible: r.visible,
      sortOrder: r.sortOrder,
    }));
  } catch {
    overrides = undefined;
  }
  return <ServicesHub overrides={overrides} />;
}
