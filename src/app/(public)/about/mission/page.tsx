import type { Metadata } from "next";
import { AboutMission } from "@/components/pages/about-pages";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "رسالتنا",
    descAr:
      "ما نلتزم به في كل مشروع نلمسه: وضوح، جودة، صدق، وعمل يليق بالمستقبل.",
    path: "/about/mission",
    pageTitle: lang === "ar" ? "رسالتنا" : "Our Mission",
    pageDescription:
      lang === "ar"
        ? "ما نلتزم به في كل مشروع نلمسه: وضوح، جودة، صدق، وعمل يليق بالمستقبل."
        : "What we commit to in every project we touch: clarity, quality, honesty and future-worthy work.",
  });
}

export default function Page() {
  return <AboutMission />;
}
