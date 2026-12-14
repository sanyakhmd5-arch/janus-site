"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { BUILD_GROW } from "@/data/home";
import { Reveal } from "@/components/shared/reveal";

function Panel({
  side,
  title,
  desc,
  items,
  cta,
  active,
  onHover,
}: {
  side: "build" | "grow";
  title: string;
  desc: string;
  items: readonly { ar: string; en: string }[];
  cta: { href: string; label: { ar: string; en: string } };
  active: boolean;
  onHover: (v: boolean) => void;
}) {
  const isBuild = side === "build";
  const { lang } = useLang();
  return (
    <div
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className={[
        "group relative flex flex-col overflow-hidden border p-8 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-12",
        "lg:border-y-0",
        isBuild ? "lg:border-s-0" : "lg:border-e-0",
        active ? "lg:flex-[1.35]" : "lg:flex-[0.85]",
      ].join(" ")}
      style={{ borderColor: "var(--border)" }}
    >
      {/* wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: active ? 1 : 0.35,
          background: isBuild
            ? "radial-gradient(120% 100% at 20% 0%, rgba(11,31,58,0.55) 0%, transparent 60%)"
            : "radial-gradient(120% 100% at 80% 0%, rgba(201,164,92,0.13) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-[1] flex h-full flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <h3
            className={[
              "font-display text-4xl font-black leading-none transition-colors duration-500 sm:text-5xl lg:text-6xl",
              isBuild ? "" : active ? "text-gold-grad" : "",
            ].join(" ")}
          >
            {title}
          </h3>
          <span className="kicker text-foreground/30">
            {isBuild ? "BUILD" : "GROW"}
          </span>
        </div>

        <p className="mt-5 max-w-md text-pretty text-sm leading-7 text-muted-foreground sm:text-[15px]">
          {desc}
        </p>

        <ul className="mt-8 flex-1 space-y-0">
          {items.map((item, i) => (
            <li
              key={item.en}
              className={[
                "flex items-center justify-between gap-4 border-t py-3.5 text-[15px] font-semibold transition-all duration-500",
                active ? "opacity-100 translate-y-0" : "opacity-45 translate-y-1",
              ].join(" ")}
              style={{
                borderColor: "var(--border)",
                transitionDelay: `${i * 60}ms`,
              }}
            >
              <span className="flex items-center gap-4">
                {item[lang]}
              </span>
              <span
                aria-hidden
                className="size-1.5 rotate-45 bg-gold/50 transition-transform duration-500 group-hover:rotate-[135deg]"
              />
            </li>
          ))}
        </ul>

        <Link
          href={cta.href}
          className="group/link mt-9 inline-flex w-fit items-center gap-3 text-[13px] font-bold uppercase tracking-[0.14em] text-gold"
        >
          {cta.label[lang]}
          <ArrowLeft
            className="size-4 transition-transform duration-300 group-hover/link:-translate-x-1 rtl:rotate-180 rtl:group-hover/link:translate-x-1"
            strokeWidth={2}
          />
        </Link>
      </div>
    </div>
  );
}

/** WE BUILD / WE GROW — the dual-perspective split. */
export function BuildGrow() {
  const { tr } = useLang();
  const [hovered, setHovered] = useState<"build" | "grow" | null>(null);

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="container-site">
        <Reveal className="mb-12 flex flex-col items-start justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end">
          <div>
            <span className="kicker text-gold">{tr(BUILD_GROW.kicker)}</span>
            <h2 className="mt-5 max-w-xl font-display text-3xl font-extrabold leading-tight text-balance sm:text-4xl lg:text-5xl">
              {tr({
                ar: "ننظر إلى عملك من جهتين — ثم نتقدّم في اتجاه واحد.",
                en: "We look at your business from two sides — then move in one direction.",
              })}
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-sm leading-7 text-muted-foreground">
            {tr({
              ar: "نُبنى الأصل الرقمي أولًا، ثم نُشغّله للنموّ. كل جانب يُقوّي الآخر.",
              en: "We build the digital asset first, then set it in motion for growth. Each side strengthens the other.",
            })}
          </p>
        </Reveal>

        {/* Desktop split */}
        <Reveal>
          <div className="hidden border-y lg:flex" style={{ borderColor: "var(--border)" }}>
            <Panel
              side="build"
              title={tr(BUILD_GROW.buildTitle)}
              desc={tr(BUILD_GROW.buildDesc)}
              items={BUILD_GROW.buildItems}
              cta={BUILD_GROW.buildCta}
              active={hovered === null || hovered === "build"}
              onHover={(v) => setHovered(v ? "build" : null)}
            />
            <Panel
              side="grow"
              title={tr(BUILD_GROW.growTitle)}
              desc={tr(BUILD_GROW.growDesc)}
              items={BUILD_GROW.growItems}
              cta={BUILD_GROW.growCta}
              active={hovered === null || hovered === "grow"}
              onHover={(v) => setHovered(v ? "grow" : null)}
            />
          </div>
        </Reveal>

        {/* Mobile stacked */}
        <div className="grid gap-6 lg:hidden">
          <Panel
            side="build"
            title={tr(BUILD_GROW.buildTitle)}
            desc={tr(BUILD_GROW.buildDesc)}
            items={BUILD_GROW.buildItems}
            cta={BUILD_GROW.buildCta}
            active
            onHover={() => {}}
          />
          <Panel
            side="grow"
            title={tr(BUILD_GROW.growTitle)}
            desc={tr(BUILD_GROW.growDesc)}
            items={BUILD_GROW.growItems}
            cta={BUILD_GROW.growCta}
            active
            onHover={() => {}}
          />
        </div>
      </div>
    </section>
  );
}
