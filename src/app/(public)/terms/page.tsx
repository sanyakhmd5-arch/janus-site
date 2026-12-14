import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal-page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    titleAr: "الشروط والأحكام",
    descAr: "الأسس التي تحكم استخدام موقع JANUS وخدماتها.",
    path: "/terms",
    pageTitle: "الشروط والأحكام",
  });
}

export default function Page() {
  return <LegalPage kind="terms" />;
}
