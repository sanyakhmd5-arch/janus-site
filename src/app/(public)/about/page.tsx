import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "عن JANUS — منظورانِ. اتجاهٌ واحد.",
    descAr:
      "JANUS شركة عالمية تعمل بين الاستراتيجية والإبداع والتقنية والتسويق — منظورانِ، واتجاهٌ واحد.",
    path: "/about",
    pageTitle:
      lang === "ar"
        ? { absolute: "عن JANUS — منظورانِ. اتجاهٌ واحد." }
        : { absolute: "About JANUS — Two Perspectives. One Direction." },
    pageDescription:
      lang === "ar"
        ? "JANUS شركة عالمية تعمل بين الاستراتيجية والإبداع والتقنية والتسويق — منظورانِ، واتجاهٌ واحد."
        : "JANUS is a global company working across strategy, creativity, technology and marketing — two perspectives, one direction.",
  });
}

export default function Page() {
  return <AboutPage />;
}
