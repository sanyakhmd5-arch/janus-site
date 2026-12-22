import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal-page";
import { pageMetadata } from "@/lib/seo";
import { getServerLang } from "@/lib/server-lang";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "سياسة الخصوصية",
    descAr:
      "كيف تحترم JANUS خصوصية زوار موقعها وعملائها وتتعامل مع بياناتهم بمسؤولية.",
    path: "/privacy",
    pageTitle: lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy",
  });
}

export default function Page() {
  return <LegalPage kind="privacy" />;
}
