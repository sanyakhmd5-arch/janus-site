"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  ShoppingCart,
  Building,
  Stethoscope,
  GraduationCap,
  UtensilsCrossed,
  CalendarCheck,
  User,
  LayoutDashboard,
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { WD_SHOWCASE } from "@/data/services/web-dev-sections";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const SHOWCASE_SIZES = "(max-width: 1024px) 100vw, 60vw";

/* one icon per website type (§5.1.3 — each card carries an icon) */
const TYPE_ICONS: Record<string, LucideIcon> = {
  corporate: Building2,
  ecommerce: ShoppingCart,
  realestate: Building,
  medical: Stethoscope,
  education: GraduationCap,
  hospitality: UtensilsCrossed,
  booking: CalendarCheck,
  personal: User,
  platforms: LayoutDashboard,
};

/**
 * Showcase v2 — «ماذا يمكننا أن نبني؟» (round-two §5.1.3 / §5.1.4).
 *
 * · Desktop: a 3×3 grid of the nine website types. Each card: icon,
 *   one-line title, two-line description; hover lifts the card and
 *   reveals «اعرف المزيد ←».
 * · Selecting a type opens the details block: the left context column
 *   (01/09 numbering + title + why + feature chips) stays STICKY on
 *   desktop while the right column shows the concept artwork and the
 *   "what we build" copy.
 * · Mobile: single-column grid; details stack under the grid.
 * · Motion: grid cards stagger in; the detail image enters with
 *   scale(1.05) → 1; reduced-motion renders everything static.
 */
export function WdShowcase() {
  const { tr, lang } = useLang();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const isAr = lang === "ar";

  const cats = WD_SHOWCASE.categories;
  const cat = cats[active];
  const Arrow = isAr ? ArrowLeft : ArrowLeft;

  return (
    <section id="showcase" className="section-pad relative">
      <div className="container-site">
        <SectionHeader
          index="I"
          kicker={WD_SHOWCASE.kicker}
          headline={WD_SHOWCASE.headline}
          copy={WD_SHOWCASE.copy}
          align="center"
        />

        {/* ── 3×3 type grid (§5.1.3) ── */}
        <div className="wd-grid" role="listbox" aria-label={tr(WD_SHOWCASE.labels.browse)}>
          {cats.map((c, i) => {
            const Icon = TYPE_ICONS[c.id] ?? LayoutDashboard;
            const on = i === active;
            return (
              <motion.button
                key={c.id}
                role="option"
                aria-selected={on}
                aria-pressed={on}
                type="button"
                onClick={() => setActive(i)}
                initial={reduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: reduced ? 0 : (i % 3) * 0.08 + Math.floor(i / 3) * 0.06, ease: EASE }}
                className="wd-type-card"
              >
                <span className="wd-type-card__icon" aria-hidden="true">
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
                <span className="wd-type-card__title">{tr(c.title)}</span>
                <span className="wd-type-card__desc">{tr(c.what)}</span>
                <span className="wd-type-card__more">
                  {tr(WD_SHOWCASE.labels.more)}
                  <Arrow className="size-4" strokeWidth={2} aria-hidden="true" />
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* ── type details (01/09) — sticky left context (§5.1.4) ── */}
        <div className="wd-type-detail" data-rv>
          {/* left context column — sticky on desktop */}
          <div className="wd-type-detail__sticky">
            <p className="kicker">{tr(WD_SHOWCASE.labels.pick)}</p>
            <p className="wd-type-detail__num" dir="ltr">
              {String(active + 1).padStart(2, "0")}/{String(cats.length).padStart(2, "0")}
            </p>
            <h3 className="wd-type-detail__title">{tr(cat.title)}</h3>
            <p className="wd-type-detail__why">{tr(cat.why)}</p>
            <ul className="wd-type-detail__features">
              {tr(cat.features).map((f) => (
                <li key={f} className="wd-type-detail__feature">
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* right column — concept artwork + what-we-build */}
          <div>
            <div className="wd-type-detail__img">
              <Image
                key={cat.id}
                src={cat.image}
                alt={tr(cat.imageAlt)}
                width={1280}
                height={853}
                sizes={SHOWCASE_SIZES}
                className="h-auto w-full select-none"
                priority={false}
              />
            </div>
            <div className="mt-5">
              <p className="kicker">{tr(WD_SHOWCASE.labels.what)}</p>
              <p className="mt-2 text-pretty text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
                {tr(cat.what)}
              </p>
            </div>
          </div>
        </div>

        {/* the single site-wide illustrative-works disclaimer (§7.2) */}
        <Reveal delay={0.15}>
          <p className={cn("mx-auto mt-10 max-w-2xl text-center text-[12px] leading-6 text-muted-foreground/80")}>
            {tr(WD_SHOWCASE.disclaimer)}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
