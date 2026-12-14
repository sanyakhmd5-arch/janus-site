import type { Metadata } from "next";
import { MarketingHub } from "@/components/pages/marketing-hub";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "التسويق — نُنمّي",
    descAr: "تسويق رقمي واستراتيجية تسويقية وإنتاج إعلامي — نمُوٌّ بنيةٍ واضحة.",
    path: "/marketing",
    pageTitle: lang === "ar" ? "التسويق — نُنمّي" : "Marketing — We Grow",
    pageDescription:
      lang === "ar"
        ? "تسويق رقمي واستراتيجية تسويقية وإنتاج إعلامي — نمُوٌّ بنيةٍ واضحة."
        : "Digital marketing, marketing strategy and media production — growth with intention.",
  });
}

export default function Page() {
  return <MarketingHub />;
}
