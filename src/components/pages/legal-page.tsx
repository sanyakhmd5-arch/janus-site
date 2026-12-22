"use client";

import { useLang } from "@/lib/i18n";
import { LEGAL, LEGAL_PRIVACY_FORM } from "@/data/contact";
import { UI } from "@/data/ui";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";

/** /privacy and /terms — approved public policy points only.
 *
 * Unified audit §6.3: the internal development-status placeholder
 * sentence is no longer rendered to visitors. Only the approved
 * points below are public; the final detailed legal text remains an
 * owner input and is reported as such (never invented here).
 *
 * /privacy additionally renders the factual contact-form data list
 * (round-two §6.11): what is collected, the technical footnotes and
 * the retention default — honest, verifiable, matching the live form
 * and /api/contact schema. */
export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { lang } = useLang();
  const title =
    kind === "privacy" ? LEGAL.privacyTitle : LEGAL.termsTitle;
  const F = LEGAL_PRIVACY_FORM;

  return (
    <>
      <PageHero
        /* janus-v3: the two legal pages get DIFFERENT hero sequences —
           privacy = calm curtain, terms = classic rise (§6.1) */
        motion={kind === "privacy" ? "calm" : "rise"}
        kicker={{ ar: "قانوني", en: "Legal" }}
        title={title}
        crumbs={[
          { href: "/", label: UI.home },
          { href: kind === "privacy" ? "/privacy" : "/terms", label: title },
        ]}
      />

      <section className="section-pad pt-14 sm:pt-20" style={{ paddingBottom: "3.5rem" }}>
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <div className="mt-2">
              {(kind === "privacy" ? LEGAL.privacyPoints : LEGAL.termsPoints)[lang].map((point, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="flex gap-5 border-t py-6" style={{ borderColor: "var(--border)" }}>
                    <span className="font-display text-sm font-bold text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-pretty text-[15px] leading-8">{point}</p>
                  </div>
                </Reveal>
              ))}
              <div className="border-t" style={{ borderColor: "var(--border)" }} />
            </div>

            {kind === "privacy" && (
              <div className="lp-form-data mt-12">
                <Reveal>
                  <h2 className="lp-form-data__heading">{F.heading[lang]}</h2>
                  <p className="lp-form-data__intro">{F.intro[lang]}</p>
                </Reveal>

                <ul className="lp-fields">
                  {F.fields.map((f, i) => (
                    <Reveal key={f.label.en} delay={i * 0.04}>
                      <li className="lp-field">
                        <span className="lp-field__label">{f.label[lang]}</span>
                        <span
                          className={
                            f.req.en === "Required" ? "lp-field__req" : "lp-field__opt"
                          }
                        >
                          {f.req[lang]}
                        </span>
                        <span className="lp-field__why">{f.why[lang]}</span>
                      </li>
                    </Reveal>
                  ))}
                </ul>

                <Reveal>
                  <div className="lp-tech">
                    <h3 className="lp-subheading">{F.technical.heading[lang]}</h3>
                    <ul>
                      {F.technical.items.map((t, i) => (
                        <li key={t.en}>{t[lang]}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal>
                  <div className="lp-retention">
                    <h3 className="lp-subheading">{F.retention.heading[lang]}</h3>
                    <p>{F.retention.body[lang]}</p>
                  </div>
                </Reveal>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
