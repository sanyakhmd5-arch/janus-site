import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/legal-page";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    titleAr: "سياسة الخصوصية",
    descAr:
      "كيف تحترم JANUS خصوصية زوار موقعها وعملائها وتتعامل مع بياناتهم بمسؤولية.",
    path: "/privacy",
    pageTitle: "سياسة الخصوصية",
  });
}

export default function Page() {
  return <LegalPage kind="privacy" />;
}
