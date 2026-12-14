import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { HomePageContent } from "@/components/pages/home-page";
import { TESTIMONIALS } from "@/data/testimonials";
import { getServerLang } from "@/lib/server-lang";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import "./home-page.css";

/* Homepage metadata preserved from the approved baseline (brief §9: keep
   current homepage SEO unless it clearly needs fixing — it does not: the
   title/description reflect JANUS's real activity with no invented claims). */
export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "JANUS — منظورانِ. اتجاهٌ واحد.",
    descAr: SITE.description.ar,
    path: "/",
    pageTitle:
      lang === "ar"
        ? "JANUS — منظورانِ. اتجاهٌ واحد."
        : "JANUS — Two Perspectives. One Direction.",
    pageDescription: SITE.description[lang],
    imageAlt: "شعار جانوس — منظورانِ، اتجاهٌ واحد",
  });
}

export default function HomePage() {
  /* Avatar existence gate (round-two §0): the 512×512 photos live at
     public/images/janus/avatar-01..18.jpg. Current files are AI-generated
     placeholders — flagged in the report for replacement by the owner. */
  const avatarsReady = TESTIMONIALS.every((t) =>
    existsSync(path.join(process.cwd(), "public", "images", "janus", t.avatar)),
  );
  return <HomePageContent avatarsReady={avatarsReady} />;
}
