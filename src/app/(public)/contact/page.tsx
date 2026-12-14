import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import { ContactPage } from "@/components/pages/contact-page";
import { getServerLang } from "@/lib/server-lang";
import { SITE } from "@/lib/site";
import { pageMetadata, getBaseUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: "تواصل — لنبنِ ما هو قادم",
    descAr:
      "أخبرنا عمّا تبنيه وإلى أين تريد أن تصل. نموذج واحد لكل الاستفسارات ونرد على كل رسالة.",
    path: "/contact",
    pageTitle:
      lang === "ar"
        ? "تواصل — لنبنِ ما هو قادم"
        : "Contact — Let's Build What's Next",
    pageDescription:
      lang === "ar"
        ? "أخبرنا عمّا تبنيه وإلى أين تريد أن تصل. نموذج واحد لكل الاستفسارات ونرد على كل رسالة."
        : "Tell us what you're building and where you want to go. One form for every inquiry — we reply to every message.",
  });
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; pkg?: string }>;
}) {
  /* Package-context prefill (packages page CTAs): /contact?service=…&pkg=…
     Read on the SERVER so the SSR markup and the hydrated client render
     identically — no hydration mismatch, no client-only state. */
  const sp = await searchParams;
  const base = await getBaseUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact JANUS",
    url: `${base}/contact`,
    description: SITE.description.en,
  };

  /* Hero art existence gate (round-two §0): public/images/janus/
     contact-hero-{dark,light}.jpg — now present (AI-generated
     placeholders until the owner supplies the real photos). */
  const heroReady = ["contact-hero-dark.jpg", "contact-hero-light.jpg"].every(
    (f) => existsSync(path.join(process.cwd(), "public", "images", "janus", f)),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactPage
        prefillService={sp.service ?? ""}
        prefillPkg={sp.pkg ?? ""}
        heroReady={heroReady}
      />
    </>
  );
}
