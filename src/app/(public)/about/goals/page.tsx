import type { Metadata } from "next";
import { AboutGoals } from "@/components/pages/about-pages";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "أهدافنا",
    descAr: "إلى أين تتجه JANUS وكيف نقيس الطريق — خمسة أهداف مكتوبة.",
    path: "/about/goals",
    pageTitle: lang === "ar" ? "أهدافنا" : "Our Goals",
    pageDescription:
      lang === "ar"
        ? "إلى أين تتجه JANUS وكيف نقيس الطريق — خمسة أهداف مكتوبة."
        : "Where JANUS is heading and how we measure the way — five written goals.",
  });
}

export default function Page() {
  return <AboutGoals />;
}
