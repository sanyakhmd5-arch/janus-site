"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PACKAGES_PREVIEW } from "@/data/home";
import { PACKAGES } from "@/data/packages";
import { UI } from "@/data/ui";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { cn } from "@/lib/utils";

/** Packages preview — three stages, one direction. */
export function PackagesPreview() {
  const { tr, lang } = useLang();

  return (
    <section className="section-pad relative overflow-hidden border-t" style={{ borderColor: "var(--border)" }}>
      <div className="container-site">
        <SectionHeader
          kicker={PACKAGES_PREVIEW.kicker}
          headline={PACKAGES_PREVIEW.headline}
          copy={PACKAGES_PREVIEW.copy}
          index="02"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3 sm:mt-16">
          {PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.slug} delay={i * 0.08}>
              <Link
                href="/packages"
                className={cn(
                  "card-janus group flex h-full flex-col p-8 sm:p-10",
                  i === 1 && "border-gold/40",
                )}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-sm font-bold text-gold">
                    {pkg.num}
                  </span>
                  <span className="kicker text-foreground/30">
                    {pkg.name.en.toUpperCase()}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-4xl font-black leading-none">
                  {pkg.name[lang]}
                </h3>

                <p className="mt-5 flex-1 text-pretty text-sm leading-7 text-muted-foreground">
                  {pkg.desc[lang]}
                </p>

                <div className="mt-8 border-t pt-6" style={{ borderColor: "var(--border)" }}>
                  <span className="text-[12px] font-semibold leading-6 text-gold/90">
                    {pkg.bestFor[lang]}
                  </span>
                </div>

                <span className="mt-6 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.14em] text-foreground/70 transition-colors group-hover:text-gold">
                  {tr(UI.viewPackages)}
                  <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" strokeWidth={2.5} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
