"use client";

import { useEffect, useRef, useState } from "react";
import {
  Monitor,
  HardDrives,
  Database,
  RocketLaunch,
  ShoppingCart,
  PenNib,
  Brain,
  CaretDown,
  Wrench,
} from "@phosphor-icons/react";
import { useLang } from "@/lib/i18n";
import { TECH_ARCH } from "@/data/services/web-dev-sections";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { observeReveal } from "@/lib/reveal-observer";
import { cn } from "@/lib/utils";

/* ============================================================
   Technology Architecture v2 (round-two §5.2) — categorized grid.

   · Eight category cards (frontend / backend / databases / devops /
     tooling / e-commerce / design & quality / AI) — the groups supplied
     by the owner prompt, plus an explicit tooling & workflow group
     (he asked for more tools listed); weak items kept out (Localhost,
     XAMPP, VS Code, Postman, Bootstrap).
   · Chips: rounded-full, border var(--border), hover illuminates
     with --cyan-blue and lifts 2px (CSS: .wd-tech2__chip).
   · Motion: each group appears when it enters the viewport; chips
     enter with a 40ms stagger within their group (CSS-driven via
     the shared [data-rv]/motion-ok foundation).
   · Mobile: one column, each group COLLAPSIBLE (head is a button).
   · The exact honesty sentence renders below the grid (§5.2.4).
   ============================================================ */

const GROUP_ICONS: Record<string, typeof Monitor> = {
  frontend: Monitor,
  backend: HardDrives,
  databases: Database,
  devops: RocketLaunch,
  tooling: Wrench,
  ecommerce: ShoppingCart,
  "design-quality": PenNib,
  ai: Brain,
};

export function TechArchitecture() {
  const { tr } = useLang();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement | null>(null);

  /* shared reveal for the group cards */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const stops = Array.from(el.querySelectorAll<HTMLElement>("[data-rv]"));
    const cleanups = [...stops.map(observeReveal)];
    return () => cleanups.forEach((c) => c());
  }, []);

  const toggle = (id: string) => setOpen((o) => ({ ...o, [id]: !o[id] }));

  return (
    <section
      id="technology"
      className="section-pad relative overflow-hidden border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="container-site">
        <SectionHeader
          index="VIII"
          kicker={TECH_ARCH.kicker}
          headline={TECH_ARCH.headline}
          copy={TECH_ARCH.copy}
          align="center"
          size="xl"
        />

        {/* ── categorized grid (§5.2.3): one card per group ── */}
        <div ref={stageRef} className="wd-tech2">
          {TECH_ARCH.groups.map((g, gi) => {
            const Icon = GROUP_ICONS[g.id] ?? Monitor;
            /* mobile: chips hidden until the group is opened (CSS-only
                default — no hydration mismatch); desktop: always open */
            return (
              <div
                key={g.id}
                data-rv
                style={{ ["--i" as string]: String(gi % 3), ["--rv-delay" as string]: `${(gi % 3) * 80}ms` }}
                className={cn("wd-tech2__card", open[g.id] && "wd-tech2__card--open")}
              >
                {/* head — a real button so mobile groups are collapsible */}
                <button
                  type="button"
                  className="wd-tech2__head"
                  onClick={() => toggle(g.id)}
                  aria-expanded={!!open[g.id]}
                >
                  <span className="wd-tech2__icon" aria-hidden="true">
                    <Icon className="size-5" weight="duotone" />
                  </span>
                  <span className="wd-tech2__title">{tr(g.title)}</span>
                  <span className="wd-tech2__count" dir="ltr">
                    {g.techs.length}
                  </span>
                  <CaretDown
                    className="wd-tech2__chev"
                    weight="bold"
                    aria-hidden="true"
                  />
                </button>

                {/* honest descriptor (AI group) */}
                {g.note && (
                  <p className="mt-1 text-[12.5px] leading-6 text-muted-foreground">
                    {tr(g.note)}
                  </p>
                )}

                {/* chips — 40ms stagger (CSS) */}
                <ul className="wd-tech2__chips">
                  {g.techs.map((t, ti) => (
                    <li
                      key={t}
                      className="wd-tech2__chip"
                      dir="ltr"
                      style={{ ["--i" as string]: String(ti) }}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* the exact required sentence (§5.2.4) */}
        <Reveal delay={0.15}>
          <p className="wd-tech2__note">{tr(TECH_ARCH.honesty)}</p>
        </Reveal>
      </div>
    </section>
  );
}
