"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { PHILOSOPHY } from "@/data/home";
import { Reveal } from "@/components/shared/reveal";
import { JanusEmblem } from "@/components/janus/emblem";
import { cn } from "@/lib/utils";

const easeOut = [0.22, 1, 0.36, 1] as const;

/** Philosophy — the inverse-contrast section. WE SEE BOTH SIDES. */
export function Philosophy() {
  const { tr, dir } = useLang();
  const reduced = useReducedMotion();

  return (
    <section className="section-inverse grain relative overflow-hidden">
      {/* Ghost emblem watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[12%] end-[-8%] w-[46%] max-w-[560px] rotate-12 opacity-[0.05]"
      >
        <JanusEmblem variant="mono" className="h-auto w-full" />
      </div>

      <div className="container-site relative z-[2] section-pad">
        <Reveal className="mx-auto max-w-4xl text-center">
          <span className="kicker text-gold">{tr(PHILOSOPHY.kicker)}</span>
          <h2 className="mt-6 font-display text-4xl font-black leading-[1.08] text-balance sm:text-5xl lg:text-7xl">
            {tr(PHILOSOPHY.headline)}
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-base leading-8 opacity-70 sm:text-lg sm:leading-9">
            {tr(PHILOSOPHY.copy)}
          </p>
        </Reveal>

        {/* Duality pairs */}
        <div
          className="mx-auto mt-16 max-w-5xl sm:mt-20"
          role="list"
          aria-label={tr(PHILOSOPHY.kicker)}
        >
          {PHILOSOPHY.pairs.map((pair, i) => (
            <motion.div
              key={pair.a.en}
              role="listitem"
              className="group relative flex items-center justify-between gap-4 border-t py-7 sm:py-9"
              style={{ borderColor: "color-mix(in srgb, currentColor 18%, transparent)" }}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: easeOut }}
            >
              {/* hover wash */}
              <div
                aria-hidden
                className="absolute inset-0 origin-center scale-y-0 bg-gold/[0.05] transition-transform duration-500 ease-out group-hover:scale-y-100"
              />

              <span
                className={cn(
                  "relative z-[1] w-[38%] font-display text-xl font-bold leading-tight transition-colors duration-300 group-hover:text-gold sm:text-3xl lg:text-4xl",
                  "text-start",
                )}
              >
                {tr(pair.a)}
              </span>

              {/* Center pivot */}
              <span className="relative z-[1] flex shrink-0 flex-col items-center gap-2">
                <span
                  aria-hidden
                  className="h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-16 sm:w-14 sm:group-hover:w-24"
                />
                <span
                  aria-hidden
                  className="size-2 rotate-45 border border-gold bg-gold/20 transition-all duration-500 group-hover:bg-gold"
                />
                <span
                  aria-hidden
                  className="h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-16 sm:w-14 sm:group-hover:w-24"
                />
              </span>

              <span
                className={cn(
                  "relative z-[1] w-[38%] font-display text-xl font-bold leading-tight transition-colors duration-300 group-hover:text-gold sm:text-3xl lg:text-4xl",
                  "text-end",
                )}
              >
                {tr(pair.b)}
              </span>
            </motion.div>
          ))}
          <div
            className="border-t"
            style={{ borderColor: "color-mix(in srgb, currentColor 18%, transparent)" }}
          />
        </div>
      </div>
    </section>
  );
}
