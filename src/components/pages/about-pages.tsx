"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  Award,
  ChevronLeft,
  ChevronRight,
  Earth,
  HeartHandshake,
  Infinity as InfinityIcon,
  Users,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import {
  ABOUT_HUB,
  ABOUT_STORY,
  ABOUT_MISSION,
  ABOUT_GOALS,
} from "@/data/about";
import { UI } from "@/data/ui";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { CineHeading, ClipReveal, useCine } from "@/components/shared/cinematic";
import { CtaSection } from "@/components/shared/cta-section";
import { ClickVideo } from "@/components/shared/click-video";

/* ============================================================
   Shared image hero (approved reference pattern) — janus-v3:
   each of the three narrative pages now passes its own motion
   identity so no two heroes share a sequence (§7.2/§7.3):
   · narrative (story)  — veil lifts, image settles, curtain lines
   · purpose  (mission) — radial bloom, lens-focus title
   · target   (goals)   — image slides home, title drifts in
   Layout, copy, gradients and theme handling are unchanged.
   ============================================================ */

function AboutHero({
  kicker,
  title,
  sub,
  image,
  alt,
  crumb,
  motion: heroMotion = "rise",
}: {
  kicker: { ar: string; en: string };
  title: { ar: string; en: string };
  sub: { ar: string; en: string };
  image: string;
  alt: { ar: string; en: string };
  crumb: { ar: string; en: string };
  motion?: "rise" | "narrative" | "purpose" | "target";
}) {
  const { tr } = useLang();
  const reduced = useCine();

  /* per-page image entrance */
  const imageMotion =
    heroMotion === "narrative"
      ? { initial: { scale: 1.06 }, animate: { scale: 1 }, transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] as const } }
      : heroMotion === "purpose"
        ? { initial: { scale: 1.1 }, animate: { scale: 1 }, transition: { duration: 2, ease: [0.22, 1, 0.36, 1] as const } }
        : heroMotion === "target"
          ? { initial: { y: "-3%" }, animate: { y: "0%" }, transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] as const } }
          : null;

  /* per-page heading technique */
  const headingTech = heroMotion === "narrative" ? "curtain" : heroMotion === "purpose" ? "focus" : heroMotion === "target" ? "drift" : null;
  const titleLines = tr(title).split("\n").filter(Boolean);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="about-hero-stage relative h-[clamp(470px,66svh,560px)] w-full md:h-[clamp(460px,63svh,660px)]">
        <motion.div
          className="absolute inset-0"
          {...(imageMotion && !reduced
            ? { initial: imageMotion.initial, animate: imageMotion.animate, transition: imageMotion.transition }
            : {})}
        >
          <Image
            src={image}
            alt={tr(alt)}
            fill
            priority
            sizes="100vw"
            className="about-hero-img object-cover"
            style={{ "--op-m": "68% 41%", "--op-d": "50% 39%" } as React.CSSProperties}
          />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(4,12,26,0.38) 0%, rgba(4,12,26,0.08) 32%, rgba(4,12,26,0.16) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(4,12,26,0.78) 0%, rgba(4,12,26,0.42) 34%, rgba(4,12,26,0.04) 62%, transparent 80%)",
          }}
        />
        {/* narrative: an extra veil that lifts as the scene opens */}
        {heroMotion === "narrative" && !reduced && (
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "rgba(4,12,26,0.35)" }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.4, delay: 0.2, ease: "easeOut" }}
          />
        )}
        {/* purpose: a cyan bloom that breathes in behind the text */}
        {heroMotion === "purpose" && !reduced && (
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(34% 46% at 26% 46%, rgba(32,207,255,0.16) 0%, transparent 70%)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8, delay: 0.35 }}
          />
        )}
        {/* target: gold keyline drawing under the text column */}
        {heroMotion === "target" && !reduced && (
          <motion.span
            aria-hidden
            className="absolute bottom-[16%] start-[6%] hidden h-px w-[min(280px,30%)] md:block"
            style={{ background: "linear-gradient(90deg, rgba(245,178,49,0.0), rgba(245,178,49,0.7))" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </div>
      <div className="container-site absolute inset-0 flex translate-y-[10px] items-center pt-24 md:translate-y-[12px] md:pt-20">
        <div className="flex max-w-xl flex-col items-start gap-5 max-md:gap-6 mr-auto">
          <motion.nav
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-1.5 text-[12px] font-semibold text-white/75 drop-shadow-[0_1px_8px_rgba(2,10,24,0.8)]"
            aria-label="Breadcrumb"
          >
            <span className="flex items-center gap-1.5">
              <Link href="/" className="jv3-link transition-colors hover:text-cyan-blue">
                {tr(UI.home)}
              </Link>
            </span>
            <span className="flex items-center gap-1.5">
              <ChevronRight className="size-3 text-white/35 rtl:rotate-180" strokeWidth={2} />
              <Link href="/about" className="jv3-link transition-colors hover:text-cyan-blue">
                {tr(UI.about)}
              </Link>
            </span>
            <span className="flex items-center gap-1.5">
              <ChevronRight className="size-3 text-white/35 rtl:rotate-180" strokeWidth={2} />
              <span className="text-white/85">{tr(crumb)}</span>
            </span>
          </motion.nav>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="flex flex-col items-start gap-4 max-md:gap-6"
          >
            <span className="kicker text-cyan-blue">{tr(kicker)}</span>
            {headingTech && !reduced ? (
              <CineHeading
                lines={titleLines}
                technique={headingTech}
                as="h1"
                className="text-balance font-display text-4xl font-extrabold leading-[1.14] text-white drop-shadow-[0_3px_18px_rgba(2,10,24,0.6)] sm:text-5xl"
                delay={heroMotion === "narrative" ? 0.22 : 0.16}
                stagger={heroMotion === "narrative" ? 0.22 : 0.14}
              />
            ) : (
              <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.14] text-white drop-shadow-[0_3px_18px_rgba(2,10,24,0.6)] sm:text-5xl">
                {tr(title)}
              </h1>
            )}
            <p className="max-w-md text-pretty text-[15px] font-medium leading-8 text-ivory/90 drop-shadow-[0_2px_12px_rgba(2,10,24,0.65)] sm:text-lg sm:leading-9">
              {tr(sub)}
            </p>
          </motion.div>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/contact" className="btn-janus">
              <span className="sweep" aria-hidden />
              {tr(UI.startProject)}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============ /about (hub — unchanged body) ============ */
export function AboutHub() {
  const { tr, lang } = useLang();

  return (
    <>
      <PageHero
        motion="orbit"
        kicker={{ ar: "عن JANUS", en: "About JANUS" }}
        title={ABOUT_HUB.heroTitle}
        copy={ABOUT_HUB.heroCopy}
        crumbs={[
          { href: "/", label: UI.home },
          { href: "/about", label: UI.about },
        ]}
      />

      <section className="section-pad pt-14 sm:pt-20">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {ABOUT_HUB.intro[lang].map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="mt-6 text-pretty text-base leading-9 text-muted-foreground first:mt-0 sm:text-lg sm:leading-10">
                  {p}
                </p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/about/story" className="btn-janus-ghost">
                  {tr({ ar: "اقرأ قصتنا", en: "Read Our Story" })}
                </Link>
                <Link href="/contact" className="btn-janus">
                  <span className="sweep" aria-hidden />
                  {tr(UI.startProject)}
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5" delay={0.12}>
            <div className="relative border p-10" style={{ borderColor: "var(--border)" }}>
              <span aria-hidden className="absolute -top-px -start-px size-6 border-t-2 border-s-2 border-gold" />
              <span aria-hidden className="absolute -bottom-px -end-px size-6 border-b-2 border-e-2 border-gold" />
              {/* Official JANUS master logo (brand-identity rule) —
                  natural 585:640 ratio, transparent, consistent with the
                  goals hubs; no tile or container. */}
              <Image
                src="/brand/logo-mark.png"
                alt="JANUS"
                width={585}
                height={640}
                className="mx-auto h-auto w-full max-w-[240px]"
              />
              <p className="mt-8 text-center font-display text-xl font-extrabold">
                {tr({ ar: "منظورانِ. اتجاهٌ واحد.", en: "Two perspectives. One direction." })}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-site">
          <div className="grid gap-px md:grid-cols-3" style={{ background: "var(--border)" }}>
            {ABOUT_HUB.pillars.map((p, i) => (
              <Reveal key={p.num} delay={i * 0.08}>
                <div className="h-full bg-background p-10">
                  <span className="font-display text-4xl font-black text-gold-grad">{p.num}</span>
                  <h3 className="mt-5 font-display text-2xl font-bold">{tr(p.title)}</h3>
                  <p className="mt-3 text-pretty text-sm leading-7 text-muted-foreground">{tr(p.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Sub-pages */}
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {[
              { href: "/about/story", label: { ar: "قصتنا", en: "Our Story" } },
              { href: "/about/mission", label: { ar: "رسالتنا", en: "Our Mission" } },
              { href: "/about/goals", label: { ar: "أهدافنا", en: "Our Goals" } },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="font-display text-lg font-bold">{link.label[lang]}</span>
                <ArrowLeft className="size-4 text-gold transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" strokeWidth={2} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

/* ============ /about/story — approved reference rebuild ============ */
export function AboutStory({
  videoId = "NvF6ruMnntQ",
}: {
  /** YouTube ID — overridable from the admin Content module. */
  videoId?: string;
}) {
  const { tr, lang } = useLang();
  const figRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: figRef,
    offset: ["start end", "end start"],
  });
  const figY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const figYInner = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <>
      <AboutHero
        motion="narrative"
        kicker={ABOUT_STORY.heroKicker}
        title={ABOUT_STORY.heroTitle}
        sub={ABOUT_STORY.heroSub}
        image={ABOUT_STORY.heroImage}
        alt={ABOUT_STORY.heroAlt}
        crumb={{ ar: "قصتنا", en: "Our Story" }}
      />

      {/* The story — text + figure */}
      <section className="section-pad relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(46% 36% at 78% 30%, rgba(22,140,255,0.09) 0%, transparent 70%)",
          }}
        />
        <div className="container-site relative">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="kicker text-gold">{tr(ABOUT_STORY.storyKicker)}</span>
                <h2 className="mt-4 text-balance font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  {tr(ABOUT_STORY.storyTitle)}
                </h2>
              </Reveal>
              <div className="mt-8 space-y-6">
                {[
                  ...ABOUT_STORY.storyBody[lang],
                  ...ABOUT_STORY.storyBody2[lang],
                ].map((p, i) => (
                  <Reveal key={i} delay={i * 0.05}>
                    {i === 2 ? (
                      <p className="text-pretty font-display text-xl font-bold leading-[1.9] sm:text-2xl">
                        {tr(ABOUT_STORY.storyKeyline)}
                      </p>
                    ) : (
                      <p className="text-pretty text-base leading-9 text-muted-foreground sm:text-lg sm:leading-10">
                        {p}
                      </p>
                    )}
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="order-first lg:order-last lg:col-span-5">
              <motion.div ref={figRef} style={{ y: figY }} className="relative mx-auto max-w-[440px] lg:max-w-[540px]">
                <div
                  aria-hidden
                  className="absolute inset-x-[6%] top-[8%] bottom-[4%]"
                  style={{
                    background:
                      "radial-gradient(closest-side, rgba(22,140,255,0.14) 0%, transparent 72%)",
                  }}
                />
                <div className="relative overflow-hidden">
                  {/* janus-v3 curtain — fail-open mask (ClipReveal): opens
                      on first view, on scroll, or on a timeout, and is
                      never armed for an element already in view */}
                  <ClipReveal from="inset(0% 0% 100% 0%)" duration={1.1} delay={0.1}>
                    <motion.div style={{ y: figYInner }} className="relative">
                      <Image
                        src={ABOUT_STORY.storyFigure}
                        alt={tr(ABOUT_STORY.storyFigureAlt)}
                        width={1335}
                        height={815}
                        className="h-auto w-full"
                        sizes="(max-width: 1024px) 80vw, 400px"
                      />
                    </motion.div>
                  </ClipReveal>
                </div>
                <div
                  aria-hidden
                  className="mx-auto mt-3 h-px w-3/4"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(22,140,255,0.6), transparent)",
                  }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Our-story video — after the story text, before the final
          sections/CTA, centered in the body of the page */}
      <ClickVideo
        videoId={videoId}
        poster="/images/videos/story-video-poster.jpg"
        heading={{ ar: "شاهد قصتنا", en: "Watch Our Story" }}
        title={{ ar: "فيديو قصة جانوس", en: "The JANUS story video" }}
        playLabel={{ ar: "تشغيل الفيديو", en: "Play the video" }}
      />

      {/* Philosophy — three dimensions */}
      <section className="section-pad border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-site">
          {/* vertical connector */}
          <div className="relative flex h-[44px] justify-center">
            <div
              aria-hidden
              className="h-full w-px origin-top"
              style={{
                background:
                  "linear-gradient(180deg, transparent, rgba(32,207,255,0.55))",
              }}
            />
            <span
              aria-hidden
              className="absolute left-1/2 top-[38px] size-1.5 -translate-x-1/2 rotate-45"
              style={{ background: "#20CFFF", boxShadow: "0 0 10px rgba(32,207,255,0.8)" }}
            />
          </div>
          <div className="mx-auto mt-2 max-w-2xl text-center">
            <Reveal>
              <span className="kicker text-gold">{tr(ABOUT_STORY.philosophyKicker)}</span>
              <h2 className="mt-4 text-balance font-display text-3xl font-extrabold sm:text-4xl">
                {tr(ABOUT_STORY.philosophyTitle)}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-5 text-pretty text-base leading-8 text-muted-foreground">
                {tr(ABOUT_STORY.philosophySub)}
              </p>
            </Reveal>
          </div>

          {/* horizontal diamond timeline (desktop) */}
          <div className="relative mx-auto mt-12 hidden h-7 max-w-none md:block">
            <div
              aria-hidden
              className="absolute inset-x-[16%] top-[13px] h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(32,207,255,0.5), rgba(32,207,255,0.5), transparent)",
              }}
            />
            {[16.66, 50, 83.33].map((left) => (
              <span
                key={left}
                aria-hidden
                className="absolute top-[9px] size-[9px] rotate-45 border border-cyan-blue/40 bg-background transition-all duration-500"
                style={{ marginInlineStart: `calc(${left}% - 4.5px)` }}
              />
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
            {ABOUT_STORY.dimensions.map((d, i) => (
              <Reveal key={d.badge} delay={i * 0.08}>
                <article className="group relative overflow-hidden rounded-sm border transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1" style={{ borderColor: "var(--border)" }}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* janus-v3 — cinematic mask per dimension: past wipes
                        in from the reading-start edge, present drops as a
                        curtain, future rises from below (§7.2: no
                        repetitive card animations). Fail-open ClipReveal:
                        the mask can never stay closed on a live visit. */}
                    <ClipReveal
                      className="absolute inset-0"
                      from={["inset(100% 0% 0% 0%)", "inset(0% 0% 100% 0%)", "inset(0% 0% 100% 0%)"][i]}
                      duration={1.05}
                      delay={0.12 + i * 0.09}
                    >
                      <Image
                        src={d.image}
                        alt={tr(d.alt)}
                        fill
                        sizes="(max-width: 768px) 92vw, 33vw"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    </ClipReveal>
                    <div
                      aria-hidden
                      className="absolute inset-0 transition-opacity duration-700"
                      style={{
                        background:
                          i === 0
                            ? "linear-gradient(180deg, rgba(7,26,51,0.25) 0%, rgba(7,26,51,0.78) 100%)"
                            : i === 1
                              ? "linear-gradient(180deg, rgba(22,140,255,0.22) 0%, rgba(7,26,51,0.78) 100%)"
                              : "linear-gradient(180deg, rgba(32,207,255,0.25) 0%, rgba(7,26,51,0.8) 100%)",
                      }}
                    />
                    <span
                      className="absolute bottom-3 start-3 rounded-sm border px-2.5 py-1 font-sans text-[10.5px] font-bold uppercase tracking-[0.22em] backdrop-blur-md"
                      style={{
                        borderColor: "rgba(32,207,255,0.4)",
                        background: "rgba(7,26,51,0.55)",
                        color: "#F5F2EA",
                      }}
                    >
                      {d.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold">{tr(d.title)}</h3>
                    <p className="mt-3 text-pretty text-[14.5px] leading-7 text-muted-foreground">
                      {tr(d.desc)}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mx-auto mt-16 max-w-2xl text-center">
              <div className="flex items-center justify-center gap-5">
                <span aria-hidden className="h-px w-16 bg-gold/40" />
                <Image
                  src="/brand/logo-mark-transparent.png"
                  alt="JANUS emblem"
                  width={585}
                  height={640}
                  className="janus-emblem object-contain size-12"
                />
                <span aria-hidden className="h-px w-16 bg-gold/40" />
              </div>
              {/* Audit §3.2 — English tagline keeps its own LTR direction so
                  the trailing period renders at the correct end inside the
                  RTL Arabic layout. Wording and punctuation unchanged. */}
              <p dir="ltr" lang="en" className="mt-6 font-sans text-sm font-bold uppercase tracking-[0.18em] text-gold">
                {ABOUT_STORY.closingLine}
              </p>
              <p className="mt-3 font-display text-2xl font-extrabold leading-relaxed">
                {lang === "ar"
                  ? ABOUT_STORY.closingAr
                  : "We see further, think ahead, and build what comes next."}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

/* ============ /about/mission — approved reference rebuild ============ */

function MissionOrbit() {
  return (
    <div className="relative mx-auto max-w-[500px]" style={{ perspective: 1200 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative">
          <div
            aria-hidden
            className="absolute inset-[10%] rounded-full"
            style={{
              background: "radial-gradient(closest-side, rgba(22,140,255,0.12) 0%, transparent 70%)",
            }}
          />
          <svg
            viewBox="0 0 640 520"
            className="relative w-full"
            role="img"
            aria-label="ركائز رسالتنا الأربع مترابطة في حلقتين متشابكتين"
          >
            <defs>
              <linearGradient id="mr-a" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#20CFFF" />
                <stop offset="100%" stopColor="#168CFF" />
              </linearGradient>
              <linearGradient id="mr-b" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#168CFF" />
                <stop offset="100%" stopColor="#0B3A78" />
              </linearGradient>
              <linearGradient id="mr-node" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3AA6FF" />
                <stop offset="100%" stopColor="#0B6BD6" />
              </linearGradient>
              <filter id="mr-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="5" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <mask id="mr-word-gap">
                <rect x="0" y="0" width="640" height="520" fill="#fff" />
                <rect x="210" y="234" width="220" height="70" rx="12" fill="#000" />
              </mask>
              <filter id="mr-comet-glow" x="-120%" y="-120%" width="340%" height="340%">
                <feGaussianBlur stdDeviation="3.5" />
              </filter>
              <style>{`
                .mr-flow-a { animation: mr-dash-a 26s linear infinite; }
                .mr-flow-b { animation: mr-dash-b 32s linear infinite; }
                @keyframes mr-dash-a { to { stroke-dashoffset: -160; } }
                @keyframes mr-dash-b { to { stroke-dashoffset: 160; } }
                .mr-comet-a { animation: mr-comet-a 21s linear infinite; }
                .mr-comet-b { animation: mr-comet-b 27s linear infinite; }
                @keyframes mr-comet-a { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -1193.8052083641214; } }
                @keyframes mr-comet-b { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 1193.8052083641214; } }
                @media (prefers-reduced-motion: reduce) {
                  .mr-flow-a, .mr-flow-b, .mr-comet-a, .mr-comet-b { animation: none; }
                }
              `}</style>
            </defs>
            <g mask="url(#mr-word-gap)">
            <g opacity="0.4" filter="url(#mr-glow)">
              <circle cx="210" cy="260" r="190" fill="none" stroke="url(#mr-a)" strokeWidth="3" />
              <circle cx="430" cy="260" r="190" fill="none" stroke="url(#mr-b)" strokeWidth="3" />
            </g>
            <circle cx="210" cy="260" r="190" fill="none" stroke="url(#mr-a)" strokeWidth="2.5" />
            <circle cx="430" cy="260" r="190" fill="none" stroke="url(#mr-b)" strokeWidth="2.5" />
            <circle
              cx="210" cy="260" r="190" fill="none"
              stroke="rgba(32,207,255,0.6)" strokeWidth="2"
              strokeDasharray="42 38" strokeLinecap="round" className="mr-flow-a"
            />
            <circle
              cx="430" cy="260" r="190" fill="none"
              stroke="rgba(22,140,255,0.5)" strokeWidth="2"
              strokeDasharray="36 44" strokeLinecap="round" className="mr-flow-b"
            />
            <g filter="url(#mr-comet-glow)">
              <circle cx="210" cy="260" r="190" fill="none" stroke="rgba(32,207,255,0.95)" strokeWidth="5" strokeDasharray="110 1083.8052083641214" strokeLinecap="round" className="mr-comet-a" />
              <circle cx="430" cy="260" r="190" fill="none" stroke="rgba(58,166,255,0.95)" strokeWidth="5" strokeDasharray="110 1083.8052083641214" strokeLinecap="round" className="mr-comet-b" />
            </g>
            <g>
              <circle cx="210" cy="260" r="190" fill="none" stroke="rgba(214,240,255,0.9)" strokeWidth="2" strokeDasharray="96 1097.8052083641214" strokeLinecap="round" className="mr-comet-a" />
              <circle cx="430" cy="260" r="190" fill="none" stroke="rgba(194,232,255,0.85)" strokeWidth="2" strokeDasharray="96 1097.8052083641214" strokeLinecap="round" className="mr-comet-b" />
            </g>
            </g>
            <g>
              <circle cx="320" cy="105.08066615170333" r="4.5" fill="#20CFFF" opacity="0.9" />
              <circle cx="320" cy="105.08066615170333" r="10" fill="none" stroke="rgba(32,207,255,0.4)" strokeWidth="1" />
            </g>
            <g>
              <circle cx="320" cy="414.9193338482967" r="4.5" fill="#20CFFF" opacity="0.9" />
              <circle cx="320" cy="414.9193338482967" r="10" fill="none" stroke="rgba(32,207,255,0.4)" strokeWidth="1" />
            </g>
            <text
              x="320" y="274" textAnchor="middle" fontSize="42" fontWeight="800"
              letterSpacing="7" fill="var(--foreground)" opacity="0.9"
              style={{ fontFamily: "var(--font-alexandria), var(--font-manrope), sans-serif" }}
            >
              JANUS
            </text>
            <line x1="264" y1="296" x2="376" y2="296" stroke="rgba(32,207,255,0.5)" strokeWidth="1.5" strokeLinecap="round" />
            {/* pillar nodes */}
            {[
              /* 135 deg on the first ring, 45 / 315 deg on the second, 225 deg
                 back on the first: four icons, 90 deg apart, mirrored around
                 the centre line so the four pillars read as equal points. */
              { t: [76, 126], d: "M2 12l4-4 3 3 3-3 4 4-3 3-2-2-2 2-3-3z M6 8l4 4" },
              { t: [564, 126], d: "M2 18l5-5 3 3 6-7 M13 9h4v4" },
              { t: [564, 394], d: "M9 18h6 M10 21h4 M12 3a6 6 0 0 1 4 10c-.7.6-1 1.4-1 2H9c0-.6-.3-1.4-1-2a6 6 0 0 1 4-10z" },
              { t: [76, 394], d: "M11 2l9 5-9 5-9-5 9-5z M2 12l9 5 9-5 M2 17l9 5 9-5" },
            ].map((n, i) => (
              <g key={i} transform={`translate(${n.t[0]}, ${n.t[1]})`} style={{ transition: "opacity .3s" }}>
                <g>
                  <circle r="26" fill="url(#mr-node)" opacity="0.92" />
                  <circle r="26" fill="none" stroke="rgba(245,242,234,0.35)" strokeWidth="1" />
                  <g transform="translate(-11, -11)" fill="none" stroke="#F5F2EA" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d={n.d} />
                  </g>
                </g>
              </g>
            ))}
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

export function AboutMission() {
  const { tr } = useLang();
  const illRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: illRef,
    offset: ["start end", "end start"],
  });
  const illY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  const pillarIcon = (i: number) => {
    switch (i) {
      case 0:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5 text-[#168CFF] dark:text-[#20CFFF]" aria-hidden>
            <path d="m11 17 2 2a1 1 0 1 0 3-3" />
            <path d="m14 14 3.5-3.5c1.1-1.1 3-1.1 4 0l1 1c.7.7 2.1.4 2.6-.6.5-1-.2-2-1.1-2.3-1.5-.5-3.1 0-4.2 1.1L13 15" />
            <path d="M4 20l6-6c.9-.9 1.8-1 3-1 1.5 0 2.5.5 3.5 1.5L20 17" />
            <path d="M5 21c-1.5-1.5-1.5-4 0-5.5l4-4" />
            <path d="m9 12 2 2" />
          </svg>
        );
      case 1:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5 text-[#168CFF] dark:text-[#20CFFF]" aria-hidden>
            <path d="M3 17l6-6 4 4 8-8" />
            <path d="M14 7h7v7" />
          </svg>
        );
      case 2:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5 text-[#168CFF] dark:text-[#20CFFF]" aria-hidden>
            <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
            <path d="M9 18h6" />
            <path d="M10 21h4" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5 text-[#168CFF] dark:text-[#20CFFF]" aria-hidden>
            <path d="M12 2 2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        );
    }
  };

  return (
    <>
      <AboutHero
        motion="purpose"
        kicker={ABOUT_MISSION.heroKicker}
        title={ABOUT_MISSION.heroTitle}
        sub={ABOUT_MISSION.heroSub}
        image={ABOUT_MISSION.heroImage}
        alt={ABOUT_MISSION.heroAlt}
        crumb={{ ar: "رسالتنا", en: "Our Mission" }}
      />

      {/* mission statement + illustration */}
      <section className="section-pad relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(46% 36% at 22% 28%, rgba(22,140,255,0.08) 0%, transparent 70%)",
          }}
        />
        <div className="container-site relative">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="kicker text-gold">{tr(ABOUT_MISSION.missionKicker)}</span>
                <h2 className="mt-4 text-balance font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  {tr(ABOUT_MISSION.missionTitle)}
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-8 max-w-2xl text-pretty text-lg leading-[2] text-muted-foreground sm:text-xl sm:leading-[2]">
                  {tr(ABOUT_MISSION.missionBody)}
                </p>
              </Reveal>
            </div>
            <div className="order-first lg:order-none lg:col-span-5">
              <motion.div ref={illRef} style={{ y: illY }} className="relative mx-auto max-w-[340px]">
                <div
                  aria-hidden
                  className="absolute inset-[10%]"
                  style={{
                    background: "radial-gradient(closest-side, rgba(22,140,255,0.12) 0%, transparent 70%)",
                  }}
                />
                <div className="relative overflow-hidden">
                  {/* janus-v3: horizontal wipe from the reading-start edge —
                      deliberately DIFFERENT from the story page's vertical
                      curtain (owner prompt §7.3) */}
                  <ClipReveal from="inset(100% 0% 0% 0%)" duration={1.05} delay={0.1}>
                    <Image
                      src={ABOUT_MISSION.illustration}
                      alt={tr(ABOUT_MISSION.illustrationAlt)}
                      width={1023}
                      height={1535}
                      className="h-auto w-full"
                      sizes="(max-width: 1024px) 70vw, 340px"
                    />
                  </ClipReveal>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* mission pillars — orbit visualization */}
      <section className="mission-content-bg section-pad border-t" style={{ borderColor: "var(--border)" }}>
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <div className="relative mx-auto flex h-10 justify-center">
              <div
                aria-hidden
                className="h-full w-px origin-top"
                style={{ background: "linear-gradient(180deg, transparent, rgba(32,207,255,0.55))" }}
              />
              <span
                aria-hidden
                className="absolute left-1/2 top-[34px] size-1.5 -translate-x-1/2 rotate-45"
                style={{ background: "#20CFFF", boxShadow: "0 0 10px rgba(32,207,255,0.8)" }}
              />
            </div>
            <Reveal>
              <span className="kicker text-gold">{tr(ABOUT_MISSION.pillarsKicker)}</span>
              <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                {tr(ABOUT_MISSION.pillarsTitle)}
              </h2>
            </Reveal>
          </div>

          {/* desktop: cards around the orbit */}
          <div className="mt-16 hidden items-center gap-6 lg:grid lg:grid-cols-12">
            <div className="col-span-4 flex flex-col gap-8">
              {[0, 1].map((i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div
                    className={`jv3-card group w-full max-w-[340px] rounded-sm border bg-card/70 p-6 backdrop-blur-sm transition-all duration-300 ${i === 0 ? "self-start" : "self-center"}`}
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="relative grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-300"
                        style={{ borderColor: "rgba(22,140,255,0.35)", background: "rgba(22,140,255,0.08)" }}
                      >
                        {pillarIcon(i)}
                      </span>
                      <h3 className="font-display text-lg font-bold leading-snug">
                        {tr(ABOUT_MISSION.pillars[i].title)}
                      </h3>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-6 text-muted-foreground">
                      {tr(ABOUT_MISSION.pillars[i].desc)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="col-span-4">
              <MissionOrbit />
            </div>
            <div className="col-span-4 flex flex-col gap-8">
              {[2, 3].map((i, k) => (
                <Reveal key={i} delay={k * 0.1}>
                  <div
                    className={`jv3-card group w-full max-w-[340px] rounded-sm border bg-card/70 p-6 backdrop-blur-sm transition-all duration-300 ${k === 0 ? "self-center" : "self-start"}`}
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="relative grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-300"
                        style={{ borderColor: "rgba(22,140,255,0.35)", background: "rgba(22,140,255,0.08)" }}
                      >
                        {pillarIcon(i)}
                      </span>
                      <h3 className="font-display text-lg font-bold leading-snug">
                        {tr(ABOUT_MISSION.pillars[i].title)}
                      </h3>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-6 text-muted-foreground">
                      {tr(ABOUT_MISSION.pillars[i].desc)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* mobile: vertical path with alternating rows */}
          <div className="relative mt-12 lg:hidden">
            <svg viewBox="0 0 20 900" fill="none" className="absolute inset-y-0 h-full w-5" aria-hidden>
              <defs>
                <style>{`
                  .mr-spath-comet { animation: mr-spath 13s linear infinite; }
                  @keyframes mr-spath { to { stroke-dashoffset: -3344; } }
                  @media (prefers-reduced-motion: reduce) { .mr-spath-comet { animation: none; } }
                `}</style>
              </defs>
              <path d="M10 0 V900" stroke="rgba(32,207,255,0.28)" strokeWidth="2" />
              <path d="M10 0 V900" stroke="rgba(32,207,255,0.6)" strokeWidth="2" className="mr-spath-comet" strokeDasharray="14 30" />
            </svg>
            <div className="relative flex flex-col gap-9">
              {ABOUT_MISSION.pillars.map((p, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <div className="flex items-center gap-4">
                    <div
                      className="flex-1 rounded-sm border bg-card/70 p-5 backdrop-blur-sm"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span
                        className="relative mb-3 grid size-12 place-items-center rounded-full border bg-card shadow-[0_0_26px_-6px_rgba(22,140,255,0.55)]"
                        style={{ borderColor: "rgba(22,140,255,0.45)" }}
                      >
                        {pillarIcon(i)}
                      </span>
                      <h3 className="font-display text-lg font-bold leading-snug">{tr(p.title)}</h3>
                      <p className="mt-2 text-[13.5px] leading-6 text-muted-foreground">{tr(p.desc)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}

/* ============ /about/goals — approved reference rebuild ============ */

const GOAL_ICONS = [Award, HeartHandshake, Earth, InfinityIcon, Users];
/* desktop constellation geometry (percent coordinates from the approved build) */
const GOAL_NODES_D = [
  { node: [50, 26.19], label: [50, 18.33, "50%", "-100%", "30%"] },
  { node: [28.385, 46.755], label: [22.385, 46.755, "-100%", "-50%", "21.09%"] },
  { node: [36.641, 80.03], label: [30.641, 80.03, "-100%", "-50%", "21.09%"] },
  { node: [63.359, 80.03], label: [69.359, 80.03, "0", "-50%", "21.09%"] },
  { node: [71.615, 46.755], label: [77.615, 46.755, "0", "-50%", "21.09%"] },
];
/* mobile constellation geometry */
const GOAL_NODES_M = [
  [50, 22.5],
  [23.846, 41.502],
  [33.836, 72.248],
  [66.164, 72.248],
  [76.154, 41.502],
];

function GoalsConstellationSvg({ mobile = false }: { mobile?: boolean }) {
  const cls = mobile ? "gc-comet-m" : "gc-comet-d";
  const dash = mobile ? "-1036.7255756846316" : "-1570.7963267948965";
  const C = mobile ? 300 : 550;
  const R = mobile ? 210 : 250;
  return (
    <svg
      viewBox={mobile ? "0 0 600 600" : "0 0 1100 840"}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id={`gc-ring-${mobile ? "m" : "d"}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#20CFFF" />
          <stop offset="55%" stopColor="#168CFF" />
          <stop offset="100%" stopColor="#0B3A78" />
        </linearGradient>
        <filter id={`gc-glow-${mobile ? "m" : "d"}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation={mobile ? "4" : "6"} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`gc-comet-glow-${mobile ? "m" : "d"}`} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation={mobile ? "3" : "4"} />
        </filter>
        <style>{`
          .${cls} { animation: ${cls} 19s linear infinite; }
          @keyframes ${cls} { from { stroke-dashoffset: 0; } to { stroke-dashoffset: ${dash}; } }
          @media (prefers-reduced-motion: reduce) { .${cls} { animation: none; } }
        `}</style>
      </defs>
      <circle className="gc-ring-glow" cx={C} cy={mobile ? 300 : 470} r={R} fill="none" stroke={`url(#gc-ring-${mobile ? "m" : "d"})`} strokeWidth={mobile ? 3 : 4} filter={`url(#gc-glow-${mobile ? "m" : "d"})`} />
      <circle cx={C} cy={mobile ? 300 : 470} r={R} fill="none" stroke={`url(#gc-ring-${mobile ? "m" : "d"})`} strokeWidth={mobile ? 1.8 : 2.5} />
      {mobile ? null : (
        <>
          <g>
            <line className="gc-spoke" data-active="false" filter="url(#gc-glow-d)" x1="550" y1="372" x2="550" y2="274" />
            <line className="gc-spoke" data-active="false" filter="url(#gc-glow-d)" x1="643.2" y1="439.72" x2="736.41" y2="409.43" />
            <line className="gc-spoke" data-active="false" filter="url(#gc-glow-d)" x1="607.6" y1="549.28" x2="665.21" y2="628.57" />
            <line className="gc-spoke" data-active="false" filter="url(#gc-glow-d)" x1="492.4" y1="549.28" x2="434.79" y2="628.57" />
            <line className="gc-spoke" data-active="false" filter="url(#gc-glow-d)" x1="456.8" y1="439.72" x2="363.59" y2="409.43" />
            <line className="gc-link" data-active="false" x1="550" y1="174" x2="550" y2="156" />
            <line className="gc-link" data-active="false" x1="833.76" y1="392.75" x2="851.76" y2="392.75" />
            <line className="gc-link" data-active="false" x1="742.95" y1="672.25" x2="760.95" y2="672.25" />
            <line className="gc-link" data-active="false" x1="357.05" y1="672.25" x2="339.05" y2="672.25" />
            <line className="gc-link" data-active="false" x1="266.24" y1="392.75" x2="248.24" y2="392.75" />
          </g>
          <g>
            {[
              "M 413.84 260.33 A 250 250 0 0 1 686.16 260.33",
              "M 707.33 275.71 A 250 250 0 0 1 791.48 534.70",
              "M 783.40 559.59 A 250 250 0 0 1 563.08 719.66",
              "M 536.92 719.66 A 250 250 0 0 1 316.60 559.59",
              "M 308.52 534.70 A 250 250 0 0 1 392.67 275.71",
            ].map((d, i) => (
              <g key={i} className="gc-seg" data-active="false">
                <path d={d} fill="none" stroke="#20CFFF" strokeWidth="6" strokeLinecap="round" filter="url(#gc-glow-d)" />
                <path d={d} fill="none" stroke="#D6F0FF" strokeWidth="2" strokeLinecap="round" />
              </g>
            ))}
          </g>
        </>
      )}
      <g filter={`url(#gc-comet-glow-${mobile ? "m" : "d"})`}>
        <circle cx={C} cy={mobile ? 300 : 470} r={R} fill="none" stroke="rgba(32,207,255,0.95)" strokeWidth={mobile ? 4 : 5} strokeLinecap="round" strokeDasharray={`${mobile ? 80 : 96} ${mobile ? 956.7 : 1474.8}`} className={cls} />
      </g>
      <circle cx={C} cy={mobile ? 300 : 470} r={R} fill="none" stroke="rgba(214,240,255,0.9)" strokeWidth="2" strokeLinecap="round" strokeDasharray={`${mobile ? 66 : 80} ${mobile ? 970.7 : 1490.8}`} className={cls} />
    </svg>
  );
}

export function AboutGoals() {
  const { tr } = useLang();
  const [active, setActive] = useState(0);

  return (
    <>
      <AboutHero
        motion="target"
        kicker={ABOUT_GOALS.heroKicker}
        title={ABOUT_GOALS.heroTitle}
        sub={ABOUT_GOALS.heroSub}
        image={ABOUT_GOALS.heroImage}
        alt={ABOUT_GOALS.heroAlt}
        crumb={{ ar: "أهدافنا", en: "Our Goals" }}
      />

      <section className="goals-constellation relative isolate overflow-hidden" aria-label={tr(ABOUT_GOALS.constellationLabel)}>
        <div className="goals-constellation__bg" aria-hidden />
        <div className="container-site relative z-10">
          <div className="px-2 pb-20 pt-16 sm:px-6 lg:pb-28 lg:pt-24">
            {/* desktop constellation */}
            <div className="mx-auto hidden w-full max-w-[1100px] lg:block">
              <div className="relative mx-auto w-full" style={{ aspectRatio: "1100 / 840" }}>
                <GoalsConstellationSvg />
                {/* central hub */}
                <div
                  className="absolute left-1/2 z-10 aspect-square"
                  style={{ top: "55.952380952380956%", width: "15.636363636363637%", transform: "translate(-50%, -50%)" }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <div className={`goals-hub relative grid h-full w-full place-items-center ${active >= 0 ? "goals-hub--live" : ""}`}>
                      <Image src="/brand/logo-mark-transparent.png" alt="JANUS" width={585} height={640} className="relative z-10 h-[76%] w-auto" />
                    </div>
                  </motion.div>
                </div>
                {/* goal nodes + labels */}
                {ABOUT_GOALS.goals.map((g, i) => {
                  const pos = GOAL_NODES_D[i];
                  const Icon = GOAL_ICONS[i];
                  return (
                    <div key={i}>
                      <div
                        className="absolute z-20 aspect-square"
                        style={{
                          left: `${pos.node[0]}%`,
                          top: `${pos.node[1]}%`,
                          width: "8%",
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <motion.div
                          initial={{ opacity: 0, scale: 0.4 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full w-full"
                        >
                          <button
                            type="button"
                            className="goals-node grid h-full w-full place-items-center rounded-full"
                            data-active={active === i}
                            aria-pressed={active === i}
                            onClick={() => setActive(i)}
                            aria-label={tr(g.title)}
                          >
                            <Icon className="size-[44%] text-[#F5F2EA]" strokeWidth={1.6} />
                          </button>
                        </motion.div>
                      </div>
                      <div
                        className="absolute z-10"
                        style={{
                          left: `${pos.label[0]}%`,
                          top: `${pos.label[1]}%`,
                          transform: `translate(${pos.label[2]}, ${pos.label[3]})`,
                          width: pos.label[4],
                          textAlign: i === 1 || i === 2 ? "right" : i === 0 ? "center" : "left",
                        }}
                      >
                        <motion.div
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
                        >
                        <h3 className="font-display text-[17.5px] font-bold leading-snug text-[#F5F2EA] [text-shadow:0_1px_14px_rgba(7,26,51,0.85)]">
                          {tr(g.title)}
                        </h3>
                        <p className="mt-1.5 font-bold text-[#20CFFF] [text-shadow:0_1px_10px_rgba(7,26,51,0.8)] font-sans text-[10px] uppercase leading-relaxed tracking-[0.12em]">
                          {g.en}
                        </p>
                        <p className="mt-2 text-pretty text-[12.5px] leading-[1.7] text-[#c3d2e4]/90 [text-shadow:0_1px_10px_rgba(7,26,51,0.85)]">
                          {tr(g.desc)}
                        </p>
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* mobile constellation + chip list */}
            <div className="lg:hidden">
              <div className="relative mx-auto aspect-square w-[clamp(78vw,400px)]">
                <GoalsConstellationSvg mobile />
                <div
                  className="absolute left-1/2 top-1/2 z-10 aspect-square w-[30%]"
                  style={{ transform: "translate(-50%, -50%)" }}
                >
                  <div className="goals-hub relative grid h-full w-full place-items-center">
                    <Image src="/brand/logo-mark-transparent.png" alt="JANUS" width={585} height={640} className="relative z-10 h-[76%] w-auto" />
                  </div>
                </div>
                {ABOUT_GOALS.goals.map((g, i) => {
                  const Icon = GOAL_ICONS[i];
                  const [x, y] = GOAL_NODES_M[i];
                  return (
                    <div
                      key={i}
                      className="absolute z-20 aspect-square w-[15%]"
                      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.4 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                        className="h-full w-full"
                      >
                        <button
                          type="button"
                          className="goals-node grid h-full w-full place-items-center rounded-full"
                          onClick={() => setActive(i)}
                          aria-pressed={active === i}
                          aria-label={tr(g.title)}
                        >
                          <Icon className="size-[42%] text-[#F5F2EA]" strokeWidth={1.6} />
                        </button>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              <div className="relative mx-auto mt-12 max-w-xl">
                <div
                  aria-hidden
                  className="absolute bottom-6 top-6 w-px"
                  style={{
                    insetInlineStart: "23px",
                    background:
                      "linear-gradient(180deg, transparent, rgba(32,207,255,0.5) 12%, rgba(22,140,255,0.5) 88%, transparent)",
                  }}
                />
                <ol className="relative flex flex-col">
                  {ABOUT_GOALS.goals.map((g, i) => {
                    const Icon = GOAL_ICONS[i];
                    return (
                      <li
                        key={i}
                        role="button"
                        tabIndex={0}
                        aria-pressed={active === i}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") setActive(i);
                        }}
                        onClick={() => setActive(i)}
                        className={`flex cursor-pointer items-start gap-4 rounded-sm py-5 transition-opacity duration-300 ${i > 0 ? "border-t" : ""}`}
                        style={{
                          ...(i > 0 ? { borderColor: "rgba(245,242,234,0.12)" } : {}),
                          opacity: active === i || active === -1 ? 1 : 0.55,
                        }}
                      >
                        <span data-active={active === i} className="goals-node--chip relative z-10 grid size-12 shrink-0 place-items-center rounded-full transition-shadow">
                          <Icon className="size-5 text-[#F5F2EA]" strokeWidth={1.6} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-[17px] font-bold leading-snug text-[#F5F2EA]">
                            {tr(g.title)}
                          </h3>
                          <p className="mt-1 text-start font-bold text-[#20CFFF] font-sans text-[10px] uppercase tracking-[0.12em]">
                            {g.en}
                          </p>
                          <p className="mt-2 text-pretty text-[13px] leading-[1.7] text-[#c3d2e4]/85">
                            {tr(g.desc)}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            <Reveal delay={0.1}>
              <div className="mx-auto mt-16 max-w-2xl text-center lg:mt-20">
                <div className="flex items-center justify-center gap-4">
                  <span aria-hidden className="h-px w-14" style={{ background: "linear-gradient(90deg, transparent, rgba(32,207,255,0.65))" }} />
                  <span aria-hidden className="size-1.5 rotate-45" style={{ background: "#20CFFF", boxShadow: "0 0 12px rgba(32,207,255,0.8)" }} />
                  <span aria-hidden className="h-px w-14" style={{ background: "linear-gradient(90deg, rgba(32,207,255,0.65), transparent)" }} />
                </div>
                <p className="mt-6 font-display text-2xl font-extrabold leading-relaxed text-[#F5F2EA]">
                  {tr(ABOUT_GOALS.closing)}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
