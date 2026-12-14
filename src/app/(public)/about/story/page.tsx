import type { Metadata } from "next";
import { AboutStory } from "@/components/pages/about-pages";
import { getServerLang } from "@/lib/server-lang";
import { pageMetadata } from "@/lib/seo";
import { getContent } from "@/lib/admin-data";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "قصتنا",
    descAr: "لماذا وُجدت JANUS: الفكرة التي نُبنى عليها والطريقة التي نعمل بها.",
    path: "/about/story",
    pageTitle: lang === "ar" ? "قصتنا" : "Our Story",
    pageDescription:
      lang === "ar"
        ? "لماذا وُجدت JANUS: الفكرة التي نُبنى عليها والطريقة التي نعمل بها."
        : "Why JANUS exists: the idea we are built on and the way we work.",
  });
}

export default async function Page() {
  /* Video ID editable from the admin Content module (unified audit
     §9.5) — stored override wins, approved default as fallback. */
  const videoId = (await getContent("video:story")) || "NvF6ruMnntQ";
  return <AboutStory videoId={videoId} />;
}
