"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { TESTIMONIALS_SECTION } from "@/data/home";
import { UI } from "@/data/ui";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { cn } from "@/lib/utils";

export interface Testimonial {
  quote: { ar: string; en: string };
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  service: { ar: string; en: string };
}

/**
 * Real testimonials will live here once JANUS delivers its first projects.
 * We do not fabricate social proof — this carousel is future-ready.
 */
export const TESTIMONIALS: Testimonial[] = [];

const easeOut = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_MS = 5000;

export function Testimonials() {
  const { tr } = useLang();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = TESTIMONIALS.length;

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    const t = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, go, count]);

  return (
    <section className="section-pad relative overflow-hidden border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site">
        <SectionHeader
          kicker={TESTIMONIALS_SECTION.kicker}
          headline={TESTIMONIALS_SECTION.headline}
          align="center"
        />

        {count === 0 ? (
          /* ---- Future-ready empty state — honest, no fabricated quotes ---- */
          <Reveal delay={0.1} className="mt-14">
            <div className="relative mx-auto max-w-3xl overflow-hidden border p-10 text-center sm:p-16" style={{ borderColor: "var(--border)" }}>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(70% 90% at 50% 0%, rgba(201,164,92,0.07) 0%, transparent 60%)",
                }}
              />
              <Quote
                aria-hidden
                className="mx-auto size-12 rotate-180 text-gold/30"
                strokeWidth={1.25}
              />
              <p className="mt-8 font-display text-2xl font-extrabold leading-snug text-balance sm:text-3xl">
                {tr(TESTIMONIALS_SECTION.emptyTitle)}
              </p>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-sm leading-8 text-muted-foreground sm:text-base">
                {tr(TESTIMONIALS_SECTION.emptyBody)}
              </p>
              <div className="mt-8 flex items-center justify-center gap-3">
                <span aria-hidden className="h-px w-10 bg-gold/40" />
                <span aria-hidden className="size-1.5 rotate-45 bg-gold/60" />
                <span aria-hidden className="h-px w-10 bg-gold/40" />
              </div>
              <Link
                href="/contact"
                className="btn-janus-ghost mt-9"
              >
                {tr(UI.startProject)}
              </Link>
            </div>
          </Reveal>
        ) : (
          /* ---- Functional carousel (activates when real stories exist) ---- */
          <div
            className="relative mx-auto mt-14 max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 48) go(dx > 0 ? -1 : 1);
              touchX.current = null;
            }}
          >
            <div className="relative min-h-[280px] overflow-hidden border p-10 sm:p-14" style={{ borderColor: "var(--border)" }}>
              <AnimatePresence mode="wait">
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: easeOut }}
                >
                  <Quote aria-hidden className="size-10 rotate-180 text-gold/40" strokeWidth={1.25} />
                  <blockquote className="mt-6 text-pretty text-lg leading-9 sm:text-xl sm:leading-10">
                    {tr(TESTIMONIALS[index].quote)}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span aria-hidden className="h-px w-10 bg-gold/50" />
                    <div>
                      <div className="font-display text-base font-bold">
                        {tr(TESTIMONIALS[index].name)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {tr(TESTIMONIALS[index].role)} — {tr(TESTIMONIALS[index].service)}
                      </div>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => go(-1)}
                className="grid size-11 place-items-center rounded-full border transition-colors hover:border-gold hover:text-gold"
                style={{ borderColor: "var(--border)" }}
              >
                <ChevronLeft className="size-4 rtl:rotate-180" strokeWidth={2} />
              </button>

              <div className="flex items-center gap-2.5">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-1 rounded-full transition-all duration-500",
                      i === index ? "w-10 bg-gold" : "w-4 bg-foreground/20 hover:bg-foreground/40",
                    )}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => go(1)}
                className="grid size-11 place-items-center rounded-full border transition-colors hover:border-gold hover:text-gold"
                style={{ borderColor: "var(--border)" }}
              >
                <ChevronRight className="size-4 rtl:rotate-180" strokeWidth={2} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
