"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ABOUT_PREVIEW } from "@/data/home";
import { UI } from "@/data/ui";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { JanusEmblem } from "@/components/janus/emblem";
import { observeReveal } from "@/lib/reveal-observer";

/** About preview — BUILT TO SEE DIFFERENTLY.
 *  §4.3 «عن JANUS»: calm motion — text lines fade in and rise 12px
 *  (staggered); the visual is revealed by a circular clip-path from
 *  the right, never scaled. */
export function AboutPreview() {
  const { tr } = useLang();
  const listRef = useRef<HTMLUListElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    listRef.current
      ?.querySelectorAll<HTMLElement>(".jh-about__line")
      .forEach((el) => cleanups.push(observeReveal(el)));
    if (visualRef.current) cleanups.push(observeReveal(visualRef.current));
    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Text */}
        <div className="lg:col-span-6">
          <SectionHeader
            kicker={ABOUT_PREVIEW.kicker}
            headline={ABOUT_PREVIEW.headline}
            copy={ABOUT_PREVIEW.copy}
          />

          <ul ref={listRef} className="mt-10 space-y-0">
            {ABOUT_PREVIEW.points.map((p, i) => (
              <li
                key={p.title.en}
                className="jh-about__line"
                style={{ ["--i" as string]: String(i) }}
              >
                <div className="flex gap-5 border-t py-6" style={{ borderColor: "var(--border)" }}>
                  <span className="font-display text-sm font-bold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {tr(p.title)}
                    </h3>
                    <p className="mt-2 max-w-md text-pretty text-sm leading-7 text-muted-foreground">
                      {tr(p.desc)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <Reveal delay={0.35}>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-gold"
            >
              {tr(UI.exploreJanus)}
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" strokeWidth={2} />
            </Link>
          </Reveal>
        </div>

        {/* Visual specimen panel — circular clip-path reveal from the
            right (§4.3), no scaling */}
        <div className="lg:col-span-6">
          <div ref={visualRef} className="jh-about__imgwrap relative mx-auto max-w-[520px]">
            <div
              className="relative border p-8 sm:p-12"
              style={{ borderColor: "var(--border)" }}
            >
              {/* corner marks */}
              <span aria-hidden className="absolute -top-px -start-px size-6 border-t-2 border-s-2 border-gold" />
              <span aria-hidden className="absolute -top-px -end-px size-6 border-t-2 border-e-2 border-gold" />
              <span aria-hidden className="absolute -bottom-px -start-px size-6 border-b-2 border-s-2 border-gold" />
              <span aria-hidden className="absolute -bottom-px -end-px size-6 border-b-2 border-e-2 border-gold" />

              <JanusEmblem className="mx-auto w-full max-w-[320px]" />

              <div className="mt-10 flex items-end justify-between">
                <div>
                  <p className="kicker text-gold">JANUS</p>
                  <p className="mt-2 font-display text-2xl font-extrabold leading-tight">
                    {tr({ ar: "منظورانِ. اتجاهٌ واحد.", en: "Two perspectives." })}
                  </p>
                </div>
                <span className="font-display text-4xl font-black text-foreground/10">
                  01
                </span>
              </div>
            </div>

            {/* offset ghost frame */}
            <div
              aria-hidden
              className="absolute -inset-3 -z-[1] border border-gold/15"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
