import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal-page";
import { pageMetadata } from "@/lib/seo";
import { getServerLang } from "@/lib/server-lang";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "الشروط والأحكام",
    descAr: "الأسس التي تحكم استخدام موقع JANUS وخدماتها.",
    path: "/terms",
    pageTitle: lang === "ar" ? "الشروط والأحكام" : "Terms & Conditions",
  });
}

export default function Page() {
  return <LegalPage kind="terms" />;
}
