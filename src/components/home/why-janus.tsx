"use client";

import { useLang } from "@/lib/i18n";
import { WHY_JANUS } from "@/data/home";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

/** Why JANUS — principles in strong typography, alternating editorial rows. */
export function WhyJanus() {
  const { tr, lang } = useLang();

  return (
    <section className="section-pad relative overflow-hidden border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site">
        <Reveal className="max-w-3xl">
          <span className="kicker text-gold">{tr(WHY_JANUS.kicker)}</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
            {tr(WHY_JANUS.headline)}
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-8 text-muted-foreground">
            {tr(WHY_JANUS.copy)}
          </p>
        </Reveal>

        <div className="mt-16 sm:mt-24">
          {WHY_JANUS.principles.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={p.num} delay={0.05}>
                <div
                  style={{ ["--i" as string]: String(i), borderColor: "var(--border)" }}
                  className={cn(
                    /* §4.3 «لماذا JANUS؟» cards: 80ms stagger + hover lift
                       4px + border drawn top→bottom via ::after + glyph 1.08 */
                    "jh-why__card group relative grid items-end gap-6 border-t py-12 sm:py-16 lg:grid-cols-12",
                  )}
                >
                  {/* Ghost wordmark glyph — no numeric badges (approved);
                      scales to 1.08 on row hover (§4.3 icon rule) */}
                  <span
                    aria-hidden
                    className={cn(
                      "jh-why__icon pointer-events-none absolute top-6 font-display text-[5.5rem] font-black leading-none text-foreground/[0.05] transition-colors duration-700 group-hover:text-gold/[0.09] sm:text-[8rem] lg:text-[10rem]",
                      flip
                        ? "end-0 lg:text-end"
                        : "start-0 lg:text-start",
                    )}
                  >
                    {"J"}
                  </span>

                  <div
                    className={cn(
                      "relative z-[1] lg:col-span-5",
                      flip && "lg:order-2 lg:col-start-8",
                    )}
                  >
                    <span className="kicker text-gold">
                      {lang === "ar" ? "مبدأ" : "Principle"}
                    </span>
                    <h3 className="mt-4 font-display text-3xl font-black leading-tight sm:text-4xl">
                      {tr(p.title)}
                    </h3>
                  </div>

                  <div
                    className={cn(
                      "relative z-[1] lg:col-span-5",
                      flip
                        ? "lg:order-1 lg:col-start-2 lg:row-start-1"
                        : "lg:col-start-8",
                    )}
                  >
                    <p className="text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
                      {tr(p.desc)}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
          <div className="border-t" style={{ borderColor: "var(--border)" }} />
        </div>
      </div>
    </section>
  );
}
