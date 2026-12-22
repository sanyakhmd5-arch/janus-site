"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { UI } from "@/data/ui";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  const { tr } = useLang();
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
    <section className="grain relative flex min-h-[76vh] items-center overflow-hidden" style={{ background: "var(--surface-hero)" }}>
      <div className="container-site relative z-[2] flex flex-col items-center py-32 text-center">
        {/* Official JANUS master logo (brand-identity rule) — genuine
            alpha channel, natural 585:640 ratio, displayed directly on
            the page background (no tile/frame/container). */}
        <Image
          src="/brand/logo-mark.png"
          alt="JANUS"
          width={585}
          height={640}
          className="h-20 w-auto"
        />
        <p className="mt-10 font-display text-[22vw] font-black leading-none text-foreground/[0.06] sm:text-[10rem]">
          404
        </p>
        <h1 className="-mt-6 font-display text-3xl font-extrabold sm:text-4xl">
          {tr({
            ar: "هذه الصفحة خارج مجال رؤيتنا.",
            en: "This page is outside our field of vision.",
          })}
        </h1>
        <p className="mt-5 max-w-md text-pretty text-base leading-8 text-muted-foreground">
          {tr({
            ar: "منظورانِ يريان كثيرًا، لكن ليس كل شيء. الرابط الذي تبحث عنه غير موجود أو تغيّر.",
            en: "Two perspectives see a lot — but not everything. The link you are looking for does not exist or has moved.",
          })}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-janus">
            <span className="sweep" aria-hidden />
            {tr(UI.backHome)}
          </Link>
          <Link href="/services" className="btn-janus-ghost">
            {tr(UI.exploreServices)}
          </Link>
        </div>
      </div>
    </section>
      </main>
      <Footer />
    </>
  );
}
