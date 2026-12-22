"use client";

/**
 * /packages — premium redesign (owner brief, 2026-11-28).
 *
 * Page order:
 *   Hero (theme-split art, artwork left / text right; mobile text → 4:5 art)
 *   → Large service selection panel (overlaps hero ≈90px; badge “ابدأ من
 *   هنا”, heading, switcher art, 4×2 tab grid 01–08)
 *   → Sticky service strip (capsules, scroll-spy group = the packages
 *     section; pure-CSS sticky inside it, releases when the group ends)
 *   → Packages section (one service at a time: banner + important note +
 *     3 level cards LAUNCH/GROWTH/SCALE + category extras + boundaries)
 *   → Philosophy → Integrated → Domain & Hosting → Custom → Pricing
 *   → Reviews (honest empty state) → FAQ (accordion + art) → Next step
 *   → Mobile: floating “الخدمات” button + bottom sheet (after the panel)
 *
 * URL state: ?service=<id> — read server-side (initialService prop → no
 * flash, no hydration mismatch), synced on select via history.replaceState
 * and on popstate. Invalid values fall back to the default (ads).
 *
 * ALL copy comes from src/data/packages.ts verbatim — nothing rewritten,
 * nothing trimmed, no prices, no invented social proof.
 *
 * Styling: namespaced `.jp*` classes under the `.janus-packages` root in
 * src/app/packages/packages-page.css. Theme-aware via page tokens
 * (--pk-*) + the global .dark class (site theme mechanism, no flash:
 * every theme-split surface renders both variants and CSS decides).
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Globe2,
  Info,
  Layers,
  LayoutGrid,
  Megaphone,
  Network,
  PenTool,
  Search,
  Share2,
  Smartphone,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLang, type L } from "@/lib/i18n";
import { CountUp } from "@/components/shared/count-up";
import { Reveal } from "@/components/shared/reveal";
import {
  HOSTING_ADDONS,
  INTEGRATED_PACKAGES,
  PACKAGES_CATEGORIES,
  PACKAGES_PAGE_V2,
  PKG_LEVELS,
  approvedTestimonials,
  type IntegratedPackage,
  type PackageCategory,
  type SpecializedPackage,
} from "@/data/packages";
import { UI } from "@/data/ui";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ assets */

/** Hero artwork — local, theme- AND viewport-split via CSS backgrounds
 *  (only the matching asset is ever fetched; no wrong-theme flash). */
const HERO_ART = {
  desktopDark: "/images/packages/packages-hero-dark.webp",
  desktopLight: "/images/packages/packages-hero-light.webp",
  mobileDark: "/images/packages/packages-hero-mobile-dark.webp",
  mobileLight: "/images/packages/packages-hero-mobile-light.webp",
};

/** Level artwork — reused across all eight services (§6). */
const LEVEL_ART = {
  launch: "/images/packages/packages-launch-alpha.png",
  growth: "/images/packages/packages-growth-alpha.png",
  scale: "/images/packages/packages-scale-alpha.png",
} as const;

/** Transparent section artwork (§9.2). */
const ART = {
  switcher: "/images/packages/packages-switcher-alpha.png",
  philosophy: "/images/packages/packages-philosophy-alpha.png",
  brandlaunch: "/images/packages/packages-brandlaunch-alpha.png",
  digitalpresence: "/images/packages/packages-digitalpresence-alpha.png",
  growth360: "/images/packages/packages-growth360-alpha.png",
  hosting: "/images/packages/packages-hosting-alpha.png",
  custom: "/images/packages/packages-custom-alpha.png",
  pricing: "/images/packages/packages-pricing-alpha.png",
  reviews: "/images/packages/packages-reviews-alpha.png",
  faq: "/images/packages/packages-faq-alpha.png",
  cta: "/images/packages/packages-cta-alpha.png",
} as const;

const IPACK_ART: Record<IntegratedPackage["id"], string> = {
  "brand-launch": ART.brandlaunch,
  "digital-presence": ART.digitalpresence,
  "growth-360": ART.growth360,
};

const CAT_ICONS: Record<PackageCategory["icon"], LucideIcon> = {
  megaphone: Megaphone,
  globe: Globe2,
  smartphone: Smartphone,
  network: Network,
  share: Share2,
  search: Search,
  pen: PenTool,
  clapper: Clapperboard,
};

/** One-time vs recurring tags per integrated package (existing data note). */
const IPACK_TAGS: Record<
  IntegratedPackage["id"],
  Array<"onetime" | "recurring">
> = {
  "brand-launch": ["onetime"],
  "digital-presence": ["onetime", "recurring"],
  "growth-360": ["recurring"],
};

/* ------------------------------------------------------- page-local UI copy */

/* New interface labels required by the brief (existing catalog copy stays in
 * src/data/packages.ts, untouched). Bilingual like every site string. */
const PK_UI = {
  startHere: { ar: "ابدأ من هنا", en: "Start here" } as L<string>,
  pickService: { ar: "اختر خدمتك ›", en: "Pick a service ›" } as L<string>,
  servicesBtn: { ar: "الخدمات", en: "Services" } as L<string>,
  close: { ar: "إغلاق", en: "Close" } as L<string>,
  heroCta: { ar: "اختر خدمتك", en: "Choose your service" } as L<string>,
  faqKicker: { ar: "الأسئلة الشائعة", en: "FAQ" } as L<string>,
  faqTitle: { ar: "أسئلة تتكرر كثيرًا.", en: "Questions we hear often." } as L<string>,
};

/** H1 split — exact substrings of PACKAGES_PAGE_V2.hero.headline (§4). */
const H1_L1 = { ar: "حلول متكاملة", en: "Integrated solutions" } as L<string>;
const H1_L2 = {
  ar: "تنقل أعمالك إلى مستوى جديد",
  en: "that take your business to a new level",
} as L<string>;

/* ------------------------------------------------------------------ utils */

/** Deterministic reduced-motion read (the site's reveal.tsx doctrine). */
function useReducedMotionFixed() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const apply = () => setReduced(!!mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  return reduced;
}

/** Existing contact workflow + full package context (site convention). */
function contactHref(service: string, pkg: string) {
  return `/contact?service=${service}&pkg=${encodeURIComponent(pkg)}`;
}

const pad2 = (n: number) => String(n + 1).padStart(2, "0");

/** Validate a ?service= value against the registry (safe fallback = ads). */
function serviceIndexFromParam(raw: string | null | undefined): number {
  if (!raw) return 0;
  const i = PACKAGES_CATEGORIES.findIndex((c) => c.id === raw);
  return i >= 0 ? i : 0;
}

/* =================================================================== HERO */

function Hero({ onExplore }: { onExplore: () => void }) {
  const { tr, isAr } = useLang();
  const H = PACKAGES_PAGE_V2.hero;
  const CrumbSep = isAr ? ChevronLeft : ChevronRight;

  return (
    <section className="jp-hero grain" aria-labelledby="jp-hero-title">
      {/* theme- + viewport-split background art (CSS-gated: only the matching
          asset is downloaded — desktop pair above 768px, mobile pair below) */}
      <span className="jp-hero__bg jp-hero__bg--light" aria-hidden="true" />
      <span className="jp-hero__bg jp-hero__bg--dark" aria-hidden="true" />
      {/* lower-edge blend into the page background (§4) */}
      <span className="jp-hero__fade" aria-hidden="true" />
      {/* delicate readability veil behind the text column only */}
      <span className="jp-hero__veil" aria-hidden="true" />

      <div className="container-site jp-hero__inner">
        <div className="jp-hero__content">
          <nav
            aria-label={tr({ ar: "مسار التنقل", en: "Breadcrumb" })}
            className="jp-hero__crumbs"
          >
            <Link href="/">{tr(UI.home)}</Link>
            <CrumbSep aria-hidden className="jp-hero__crumb-sep" />
            <span aria-current="page" className="jp-hero__crumb-current">
              {tr(UI.packages)}
            </span>
          </nav>

          <p className="jp-hero__kicker">
            <span className="jp-hero__kicker-line" aria-hidden="true" />
            {tr(H.kicker)}
          </p>

          <h1 id="jp-hero-title" className="jp-hero__title">
            <span className="jp-hero__title-line">{tr(H1_L1)}</span>
            <span className="jp-hero__title-line jp-hero__title-line--hl">
              {tr(H1_L2)}
            </span>
          </h1>

          <p className="jp-hero__sub">{tr(H.sub)}</p>

          <div className="jp-hero__cta">
            <button
              type="button"
              onClick={onExplore}
              className="jp-hero__btn jp-hero__btn--primary"
            >
              {tr(PK_UI.heroCta)}
              <ArrowDown
                aria-hidden
                strokeWidth={2.25}
                className="jp-hero__btn-arrow"
              />
            </button>
            <Link href="/contact" className="jp-hero__btn jp-hero__btn--ghost">
              {tr(H.ctaSecondary)}
            </Link>
          </div>
        </div>

        {/* mobile 4:5 art below the text (theme-split, blended bottom) */}
        <div className="jp-hero__art" aria-hidden="true">
          <span className="jp-hero__art-img jp-hero__art-img--light" />
          <span className="jp-hero__art-img jp-hero__art-img--dark" />
          <span className="jp-hero__art-fade" />
        </div>
      </div>
    </section>
  );
}

/* ================================================== SERVICE SELECTION PANEL */

/** One service tile — shared by the large panel grid and the bottom sheet. */
function ServiceTile({
  cat,
  index,
  active,
  onPick,
  variant,
  setRef,
}: {
  cat: PackageCategory;
  index: number;
  active: boolean;
  onPick: (i: number) => void;
  variant: "panel" | "sheet";
  setRef?: (el: HTMLButtonElement | null) => void;
}) {
  const { tr } = useLang();
  const C = PACKAGES_PAGE_V2.categories;

  if (variant === "sheet") {
    return (
      <button
        ref={setRef}
        type="button"
        onClick={() => onPick(index)}
        className={cn("jp-sheet__tile", active && "jp-sheet__tile--active")}
        aria-pressed={active}
      >
        <Image
          src={cat.image}
          alt=""
          width={120}
          height={80}
          className="jp-sheet__tile-icon"
        />
        <span className="jp-sheet__tile-name">{tr(cat.tab)}</span>
      </button>
    );
  }

  return (
    <button
      ref={setRef}
      type="button"
      role="tab"
      id={`jp-tab-${cat.id}`}
      aria-selected={active}
      aria-controls="jp-packages-panel"
      tabIndex={active ? 0 : -1}
      onClick={() => onPick(index)}
      className={cn("jp-tile", active && "jp-tile--active")}
    >
      <span className="jp-tile__num" aria-hidden="true">
        {pad2(index)}
      </span>
      <Image
        src={cat.image}
        alt=""
        width={152}
        height={100}
        className="jp-tile__icon"
      />
      <span className="jp-tile__name">{tr(cat.tab)}</span>
      <span className="jp-tile__count">{tr(C.packagesCount)}</span>
      {active && (
        <span className="jp-tile__arrow" aria-hidden="true">
          <ChevronDown className="size-3.5" strokeWidth={2.5} />
        </span>
      )}
    </button>
  );
}

function SelectionPanel({
  active,
  onSelect,
  panelRef,
  setTabRef,
  onKeyDown,
}: {
  active: number;
  onSelect: (i: number) => void;
  panelRef: React.RefObject<HTMLDivElement | null>;
  setTabRef: (i: number, el: HTMLButtonElement | null) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}) {
  const { tr } = useLang();
  const C = PACKAGES_PAGE_V2.categories;

  return (
    <div
      ref={panelRef}
      id="jp-selector"
      className="jp-panel"
      aria-labelledby="jp-selector-title"
    >
      <div className="jp-panel__frame">
        <span className="jp-panel__badge">
          <span className="jp-panel__badge-dot" aria-hidden="true" />
          {tr(PK_UI.startHere)}
        </span>

        <div className="jp-panel__head">
          <Reveal className="jp-panel__head-text">
            <p className="jp-cats__kicker">
              <span className="jp-cats__kicker-line" aria-hidden="true" />
              {tr(C.kicker)}
            </p>
            <h2 id="jp-selector-title" className="jp-panel__title">
              {tr(C.headline)}
            </h2>
            <p className="jp-panel__desc">{tr(C.desc)}</p>
          </Reveal>

          <Reveal delay={0.08} className="jp-panel__head-artwrap">
            <div className="jp-panel__art">
              <Image
                src={ART.switcher}
                alt=""
                width={612}
                height={408}
                sizes="(max-width: 767px) 190px, 280px"
                loading="lazy"
                className="jp-panel__art-img"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div
            role="tablist"
            aria-label={tr(C.selectLabel)}
            className="jp-panel__grid"
            onKeyDown={onKeyDown}
          >
            {visibleCategories().map((c, i) => (
              <ServiceTile
                key={c.id}
                cat={c}
                index={i}
                active={i === active}
                onPick={onSelect}
                variant="panel"
                setRef={(el) => setTabRef(i, el)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ============================================================== STICKY STRIP */

function StickyStrip({
  active,
  onSelect,
  setStabRef,
  onKeyDown,
  stripScrollRef,
  wrapRef,
  capsuleRefs,
}: {
  active: number;
  onSelect: (i: number) => void;
  setStabRef: (i: number, el: HTMLButtonElement | null) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  stripScrollRef: React.RefObject<HTMLDivElement | null>;
  wrapRef: React.RefObject<HTMLDivElement | null>;
  capsuleRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
}) {
  const { tr } = useLang();

  return (
    <div className="jp-strip__wrap">
      <div className="jp-strip container-site">
        <span className="jp-strip__label">{tr(PK_UI.pickService)}</span>
        <div
          className="jp-strip__scrollwrap"
          ref={wrapRef}
          data-start="0"
          data-end="0"
        >
          <div
            className="jp-strip__scroll"
            ref={stripScrollRef}
            role="tablist"
            aria-label={tr(PK_UI.pickService)}
            onKeyDown={onKeyDown}
          >
            {visibleCategories().map((c, i) => {
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    capsuleRefs.current[i] = el;
                    setStabRef(i, el);
                  }}
                  type="button"
                  role="tab"
                  id={`jp-stab-${c.id}`}
                  aria-selected={i === active}
                  aria-controls="jp-packages-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => onSelect(i)}
                  className={cn("jp-capsule", i === active && "jp-capsule--active")}
                >
                  <Image
                    src={c.image}
                    alt=""
                    width={60}
                    height={40}
                    className="jp-capsule__icon"
                  />
                  <span className="jp-capsule__name">{tr(c.tab)}</span>
                </button>
              );
            })}
          </div>
          {/* edge gradients — revealed only while that side can scroll */}
          <span className="jp-strip__edge jp-strip__edge--start" aria-hidden="true" />
          <span className="jp-strip__edge jp-strip__edge--end" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/* ========================================================== PACKAGE CARD */

function PackageCard({
  pkg,
  category,
  price,
}: {
  pkg: SpecializedPackage;
  category: PackageCategory;
  /** optional approved price from the admin Packages module (§9.4) */
  price?: string | null;
}) {
  const { tr, lang, isAr } = useLang();
  const C = PACKAGES_PAGE_V2.categories;
  const level = PKG_LEVELS[pkg.level];
  const Arrow = isAr ? ArrowLeft : ArrowRight;
  const pkgLabel = `${tr({ ar: "باقة متخصصة", en: "Specialized package" })} · ${tr(category.title)} · ${level.label.en} — ${tr(pkg.title)}`;

  return (
    <article
      className={cn("jp-card", pkg.level === "growth" && "jp-card--growth")}
    >
      <div className="jp-card__head">
        <div className="jp-card__head-art">
          <Image
            src={LEVEL_ART[pkg.level]}
            alt=""
            width={208}
            height={208}
            sizes="(max-width: 767px) 84px, 104px"
            loading="lazy"
            className="jp-card__head-img"
          />
        </div>
        <div className="jp-card__head-body">
          <span className="jp-card__level">
            <span className="jp-card__level-latin">{level.label.en}</span>
            <span className="jp-card__level-dot" aria-hidden="true" />
            <span className="jp-card__level-ar">{tr(level.ar)}</span>
          </span>
          <h3 className="jp-card__title">{tr(pkg.title)}</h3>
          <p className="jp-card__audience">
            <span className="font-bold">{tr(C.suitableForLabel)} </span>
            {tr(pkg.suitableFor)}
          </p>
          <p className="jp-card__objective">{tr(pkg.objective)}</p>
        </div>
      </div>

      <div className="jp-card__body">
        <h4 className="jp-card__list-title">{tr(C.includedLabel)}</h4>
        <ul className="jp-card__list">
          {pkg.deliverables[lang].map((item) => (
            <li key={item} className="jp-card__item">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="jp-card__foot">
        {/* optional approved price — hidden entirely while no price is
            entered (commercial-accuracy rule, audit §9.4) */}
        {price ? (
          <p className="jp-card__price">
            {/* round-two §4.3: numeric approved prices count upward on
                entry; non-numeric values render verbatim (audit §9.4 —
                no price is ever invented here) */}
            {/^\d[\d,]*$/.test(price) ? (
              <CountUp
                to={Number(price.replace(/,/g, ""))}
                format
                ms={700}
                className="jp-card__price-value"
              />
            ) : (
              <span className="jp-card__price-value" dir="ltr">{price}</span>
            )}
          </p>
        ) : null}
        <Link
          href={contactHref(category.serviceOption, pkgLabel)}
          className="jp-card__cta"
        >
          {tr(C.cta)}
          <Arrow aria-hidden strokeWidth={2.25} className="size-4" />
        </Link>
      </div>
    </article>
  );
}

/* ------------------------------------------ category extras (data-driven) */

/** Prominent mandatory advertising policy (existing callout data). */
function AdsCallout({ text }: { text: L<string> }) {
  const { tr } = useLang();
  return (
    <div className="jp-callout" role="note">
      <span className="jp-callout__icon" aria-hidden="true">
        <Wallet className="size-5" strokeWidth={2} />
      </span>
      <p className="jp-callout__text">{tr(text)}</p>
    </div>
  );
}

/** Supported advertising platforms (existing category A data). */
function AdsPlatforms({ category }: { category: PackageCategory }) {
  const { tr, lang } = useLang();
  if (!category.platforms) return null;
  return (
    <div className="jp-platforms">
      <h4 className="jp-platforms__title">{tr(category.platformsTitle!)}</h4>
      <p className="jp-platforms__note">{tr(category.platformsNote!)}</p>
      <ul className="jp-platforms__list">
        {category.platforms.map((p) => (
          <li key={p.name.en} className="jp-platform">
            <span className="jp-platform__name">{tr(p.name)}</span>
            {p.note[lang] && <span className="jp-platform__note">{p.note[lang]}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Domain & hosting transparency subsection (existing category B data). */
function HostingTransparency({ data }: { data: NonNullable<PackageCategory["hosting"]> }) {
  const { tr, lang } = useLang();
  return (
    <div className="jp-dh">
      <h4 className="jp-dh__title">{tr(data.title)}</h4>
      <p className="jp-dh__intro">{tr(data.intro)}</p>

      <ul className="jp-dh__terms">
        {data.terms.map((t) => (
          <li key={t.term.en} className="jp-dh__term">
            <span className="jp-dh__term-name">{tr(t.term)}</span>
            <span className="jp-dh__term-def">{tr(t.def)}</span>
          </li>
        ))}
      </ul>

      <div className="jp-dh__policies">
        <div className="jp-dh__policy">
          <h5 className="jp-dh__policy-title">{tr(data.domain.title)}</h5>
          <ul className="jp-dh__policy-list">
            {data.domain.items[lang].map((item) => (
              <li key={item} className="jp-dh__policy-item">{item}</li>
            ))}
          </ul>
        </div>
        <div className="jp-dh__policy">
          <h5 className="jp-dh__policy-title">{tr(data.hosting.title)}</h5>
          <ul className="jp-dh__policy-list">
            {data.hosting.items[lang].map((item) => (
              <li key={item} className="jp-dh__policy-item">{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="jp-dh__never">
        {data.never[lang].map((item) => (
          <li key={item} className="jp-dh__never-item">{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** System-type examples grid (existing category D data). */
function SystemsExamples({ examples }: { examples: NonNullable<PackageCategory["examples"]> }) {
  const { tr, lang } = useLang();
  return (
    <div className="jp-examples">
      <h4 className="jp-examples__title">{tr(examples.title)}</h4>
      <p className="jp-examples__desc">{tr(examples.desc)}</p>
      <ul className="jp-examples__grid">
        {examples.items[lang].map((item, i) => (
          <li key={i} className="jp-examples__item">
            <span className="jp-examples__num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ============================================================= CATEGORIES */

function Categories({
  active,
  reduced,
  strip,
}: {
  active: number;
  reduced: boolean;
  strip: React.ReactNode;
}) {
  const { tr, lang } = useLang();
  const cats = visibleCategories();
  const cat = cats[Math.min(active, cats.length - 1)];

  const panelInner = (
    <>
      {/* active service banner — cyan side accent (§6) */}
      <div className="jp-cat-banner" id="jp-service">
        <Image
          src={cat.image}
          alt={tr(cat.imageAlt)}
          width={240}
          height={160}
          sizes="(max-width: 767px) 160px, 200px"
          loading="lazy"
          className="jp-cat-banner__img"
        />
        <div className="jp-cat-banner__body">
          <h3 className="jp-cat-banner__title" id="jp-service-title">
            {tr(cat.title)}
          </h3>
          <p className="jp-cat-banner__desc">{tr(cat.desc)}</p>
        </div>
        <span className="jp-cat-banner__meta">
          <Layers aria-hidden className="size-3.5" strokeWidth={2.25} />
          {tr(PACKAGES_PAGE_V2.categories.packagesCount)}
        </span>
      </div>

      {/* important service note — prominent cyan strip (§6) */}
      {cat.callout && <AdsCallout text={cat.callout.text} />}

      {/* three level cards — LAUNCH / GROWTH / SCALE (§6) */}
      <div className="jp-cards">
        {cat.packages
          .filter((pkg) => !pkgHidden(cat.id, pkg.level))
          .map((pkg) => (
            <PackageCard
              key={pkg.level}
              pkg={pkg}
              category={cat}
              price={pkgPrice(cat.id, pkg.level)}
            />
          ))}
      </div>

      {/* category-specific extra blocks (existing data, nothing dropped) */}
      {cat.id === "ads" && <AdsPlatforms category={cat} />}
      {cat.hosting && <HostingTransparency data={cat.hosting} />}
      {cat.examples && <SystemsExamples examples={cat.examples} />}

      {/* category-wide scope boundaries (existing data) */}
      <div className="jp-bounds">
        <h4 className="jp-bounds__title">
          <Info aria-hidden className="size-3.5" strokeWidth={2.25} />
          {tr(cat.boundariesTitle)}
        </h4>
        <ul className="jp-bounds__list">
          {cat.boundaries[lang].map((item) => (
            <li key={item} className="jp-bounds__item">{item}</li>
          ))}
        </ul>
      </div>
    </>
  );

  return (
    <section
      id="jp-catalog"
      className="jp-cats"
      aria-labelledby="jp-service-title"
    >
      {/* sticky strip lives INSIDE the section: sticks while the packages
          group is in view, releases when the group ends (pure CSS) */}
      {strip}

      <div className="container-site">
        {reduced ? (
          <div
            role="tabpanel"
            id="jp-packages-panel"
            aria-labelledby={`jp-tab-${cat.id}`}
            tabIndex={0}
            className="jp-panel-sheet focus-visible:outline-none"
          >
            {panelInner}
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cat.id}
              role="tabpanel"
              id="jp-packages-panel"
              aria-labelledby={`jp-tab-${cat.id}`}
              tabIndex={0}
              className="jp-panel-sheet focus-visible:outline-none"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {panelInner}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}

/* ============================================================== PHILOSOPHY */

function Philosophy() {
  const { tr } = useLang();
  const I = PACKAGES_PAGE_V2.intro;

  return (
    <section className="jp-intro" aria-labelledby="jp-intro-title">
      <div className="container-site">
        <Reveal>
          <div className="jp-intro__card">
            <div className="jp-intro__media">
              <Image
                src={ART.philosophy}
                alt=""
                width={768}
                height={512}
                sizes="(max-width: 767px) 220px, (max-width: 1023px) 320px, 38vw"
                loading="lazy"
                className="jp-intro__img"
              />
            </div>
            <div className="jp-intro__body">
              <p className="jp-cats__kicker">
                <span className="jp-cats__kicker-line" aria-hidden="true" />
                {tr({ ar: "فلسفة الباقات", en: "The packages philosophy" })}
              </p>
              <h2 id="jp-intro-title" className="jp-intro__title">
                {tr(I.title)}
              </h2>
              <p className="jp-intro__desc">{tr(I.desc)}</p>
              <div className="jp-principles">
                {I.principles.map((p, i) => (
                  <div key={i} className="jp-principle">
                    <span className="jp-principle__num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="jp-principle__title">{tr(p.title)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================ INTEGRATED */

function Integrated() {
  const { tr, lang, isAr } = useLang();
  const I = PACKAGES_PAGE_V2.integrated;
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="jp-integrated" aria-labelledby="jp-integrated-title">
      <div className="container-site">
        <div className="jp-integrated__head">
          <Reveal>
            <p className="jp-cats__kicker">
              <span className="jp-cats__kicker-line" aria-hidden="true" />
              {tr(I.kicker)}
            </p>
            <h2 id="jp-integrated-title" className="jp-integrated__title">
              {tr(I.headline)}
            </h2>
            <p className="jp-integrated__desc">{tr(I.desc)}</p>
          </Reveal>
        </div>

        <div className="jp-integrated__grid">
          {INTEGRATED_PACKAGES.map((ip, idx) => (
            <Reveal key={ip.id} delay={idx * 0.08} className="h-full">
              <article
                className={cn(
                  "jp-ipack",
                  ip.featuredAds && "jp-ipack--featured",
                )}
              >
                <div className="jp-ipack__art">
                  <Image
                    src={IPACK_ART[ip.id]}
                    alt=""
                    width={360}
                    height={360}
                    sizes="(max-width: 767px) 130px, (max-width: 1023px) 160px, 170px"
                    loading="lazy"
                    className="jp-ipack__art-img"
                  />
                </div>

                <div className="jp-ipack__head">
                  <span className="jp-ipack__name">{tr(ip.name)}</span>
                  <h3 className="jp-ipack__title">{tr(ip.title)}</h3>
                  <p className="jp-ipack__stage">
                    <span className="font-bold">{tr(I.stageLabel)} </span>
                    {tr(ip.stage)}
                  </p>
                </div>

                <div className="jp-ipack__body">
                  {ip.featuredAds && (
                    <p className="jp-ipack__ads-chip">
                      <Megaphone
                        aria-hidden
                        className="size-3.5"
                        strokeWidth={2.25}
                      />
                      {tr(I.adsChip)}
                    </p>
                  )}
                  <ul className="jp-ipack__list">
                    {ip.deliverables[lang].map((item) => (
                      <li key={item} className="jp-ipack__item">{item}</li>
                    ))}
                  </ul>

                  <div className="jp-ipack__tags">
                    {IPACK_TAGS[ip.id].map((t) => (
                      <span
                        key={t}
                        className={cn(
                          "jp-ipack__tag",
                          t === "onetime"
                            ? "jp-ipack__tag--onetime"
                            : "jp-ipack__tag--recurring",
                        )}
                      >
                        {t === "onetime" ? (
                          <Layers aria-hidden className="jp-ipack__tag-icon" strokeWidth={2.25} />
                        ) : (
                          <CalendarClock aria-hidden className="jp-ipack__tag-icon" strokeWidth={2.25} />
                        )}
                        {tr(t === "onetime" ? I.oneTimeLabel : I.recurringLabel)}
                      </span>
                    ))}
                  </div>

                  <p className="jp-ipack__note">
                    <span className="font-bold">{tr(I.noteLabel)}: </span>
                    {tr(ip.note)}
                  </p>
                </div>

                <div className="jp-ipack__foot">
                  <Link
                    href={contactHref(
                      "digital-marketing",
                      `${tr({ ar: "حل متكامل", en: "Integrated solution" })} · ${ip.name.en} — ${tr(ip.title)}`,
                    )}
                    className="jp-ipack__cta"
                  >
                    {tr(I.cta)}
                    <Arrow aria-hidden strokeWidth={2.25} className="size-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================ HOSTING & DOMAIN (§15) */

function HostingAddons() {
  const { tr, isAr } = useLang();
  const H = HOSTING_ADDONS;
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="jp-hosting" aria-labelledby="jp-hosting-title">
      <div className="container-site">
        <Reveal>
          <div className="jp-hosting__card">
            <div className="jp-hosting__grid">
              <div className="jp-hosting__media">
                <Image
                  src={ART.hosting}
                  alt=""
                  width={620}
                  height={620}
                  sizes="(max-width: 767px) 220px, (max-width: 1023px) 280px, 300px"
                  loading="lazy"
                  className="jp-hosting__img"
                />
              </div>
              <div className="jp-hosting__body">
                <p className="jp-cats__kicker">
                  <span className="jp-cats__kicker-line" aria-hidden="true" />
                  {tr(H.kicker)}
                </p>
                <h2 id="jp-hosting-title" className="jp-hosting__title">
                  {tr(H.headline)}
                </h2>
                <p className="jp-hosting__desc">{tr(H.desc)}</p>

                <ul className="jp-hosting__options">
                  {H.options.map((opt, i) => (
                    <li key={i} className="jp-hosting__option">
                      <span className="jp-hosting__option-num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {tr(opt)}
                    </li>
                  ))}
                </ul>

                <div className="jp-hosting__quote">
                  <h3 className="jp-hosting__quote-title">{tr(H.quoteTitle)}</h3>
                  <ul className="jp-hosting__quote-list">
                    {H.quoteItems.map((item, i) => (
                      <li key={i} className="jp-hosting__quote-item">
                        {tr(item)}
                      </li>
                    ))}
                  </ul>
                  <p className="jp-hosting__guard">{tr(H.guard)}</p>
                  <Link
                    href={contactHref(
                      "web-development",
                      tr({ ar: "خدمات الدومين والاستضافة", en: "Domain & hosting services" }),
                    )}
                    className="jp-hosting__cta"
                  >
                    {tr(H.cta)}
                    <Arrow aria-hidden strokeWidth={2.25} className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================ CUSTOM */

function Custom() {
  const { tr, isAr } = useLang();
  const Cu = PACKAGES_PAGE_V2.custom;
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="jp-custom" aria-labelledby="jp-custom-title">
      <div className="container-site">
        <Reveal>
          <div className="jp-custom__card">
            <div className="jp-custom__media">
              <Image
                src={ART.custom}
                alt=""
                width={620}
                height={413}
                sizes="(max-width: 767px) 220px, (max-width: 1023px) 300px, 380px"
                loading="lazy"
                className="jp-custom__img"
              />
            </div>
            <div className="jp-custom__body">
              <p className="jp-cats__kicker">
                <span className="jp-cats__kicker-line" aria-hidden="true" />
                {tr(Cu.kicker)}
              </p>
              <h2 id="jp-custom-title" className="jp-custom__title">
                {tr(Cu.headline)}
              </h2>
              <p className="jp-custom__desc">{tr(Cu.desc)}</p>

              <div className="jp-custom__examples">
                {Cu.examples.map((ex, i) => (
                  <span key={i} className="jp-custom__example">
                    {tr(ex)}
                  </span>
                ))}
              </div>

              <div className="jp-custom__cta">
                <Link href="/contact" className="btn-janus">
                  <span className="sweep" aria-hidden />
                  {tr(Cu.cta)}
                  <Arrow aria-hidden strokeWidth={2} className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =============================================================== PRICING */

function Pricing() {
  const { tr } = useLang();
  const P = PACKAGES_PAGE_V2.pricing;

  return (
    <section className="jp-pricing" aria-labelledby="jp-pricing-title">
      <div className="container-site">
        <Reveal>
          <div className="jp-pricing__card">
            <div className="jp-pricing__media">
              <Image
                src={ART.pricing}
                alt=""
                width={520}
                height={520}
                sizes="(max-width: 767px) 200px, 260px"
                loading="lazy"
                className="jp-pricing__img"
              />
            </div>
            <div className="jp-pricing__body">
              <p className="jp-cats__kicker">
                <span className="jp-cats__kicker-line" aria-hidden="true" />
                {tr(P.kicker)}
              </p>
              <h2 id="jp-pricing-title" className="jp-pricing__title">
                {tr(P.headline)}
              </h2>
              <p className="jp-pricing__copy">{tr(P.copy)}</p>
              <ul className="jp-pricing__list">
                {P.principles.map((p, i) => (
                  <li key={i} className="jp-pricing__item">
                    <span className="jp-pricing__text">{tr(p.title)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ========================================================== TESTIMONIALS */

/**
 * Client testimonials — REAL APPROVED DATA ONLY (approvedTestimonials is
 * empty today): honest empty state with dotted border, reviews art, the
 * existing copy and a “شاركنا تجربتك” button. No fabricated reviews. The
 * carousel branch activates automatically once real data exists.
 */
function Testimonials() {
  const { tr, isAr } = useLang();
  const T = PACKAGES_PAGE_V2.testimonials;
  const items = approvedTestimonials;
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section className="jp-tst" aria-labelledby="jp-tst-title">
      <div className="container-site">
        <div className="jp-tst__head">
          <Reveal>
            <p className="jp-cats__kicker">
              <span className="jp-cats__kicker-line" aria-hidden="true" />
              {tr(T.kicker)}
            </p>
            <h2 id="jp-tst-title" className="jp-tst__title">
              {tr(T.headline)}
            </h2>
            <p className="jp-tst__desc">{tr(T.desc)}</p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="jp-tst__empty">
            <div className="jp-tst__empty-art">
              <Image
                src={ART.reviews}
                alt=""
                width={480}
                height={480}
                sizes="(max-width: 767px) 180px, 230px"
                loading="lazy"
                className="jp-tst__empty-img"
              />
            </div>
            <p className="jp-tst__empty-note">{tr(T.emptyNote)}</p>
            <Link href="/contact" className="jp-tst__empty-cta">
              {tr(T.shareCta)}
              <Arrow aria-hidden strokeWidth={2.25} className="size-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================ FAQ (§7) */

function FaqSection() {
  const { tr, lang } = useLang();

  return (
    <section className="jp-faq" aria-labelledby="jp-faq-title">
      <div className="container-site">
        <Reveal>
          <div className="jp-faq__card">
            <div className="jp-faq__head">
              <p className="jp-cats__kicker">
                <span className="jp-cats__kicker-line" aria-hidden="true" />
                {tr(PK_UI.faqKicker)}
              </p>
              <h2 id="jp-faq-title" className="jp-faq__title">
                {tr(PK_UI.faqTitle)}
              </h2>
            </div>
            <div className="jp-faq__grid">
              <div className="jp-faq__media">
                <Image
                  src={ART.faq}
                  alt=""
                  width={520}
                  height={520}
                  sizes="(max-width: 767px) 200px, 250px"
                  loading="lazy"
                  className="jp-faq__img"
                />
              </div>
              <div className="jp-faq__list">
                <Accordion type="single" collapsible className="w-full">
                  {PACKAGES_PAGE_V2.faq.map((f, i) => (
                    <AccordionItem
                      key={i}
                      value={`q-${i}`}
                      className="jp-faq__item"
                    >
                      <AccordionTrigger className="jp-faq__trigger">
                        {f.q[lang]}
                      </AccordionTrigger>
                      <AccordionContent className="jp-faq__answer">
                        {f.a[lang]}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================= FINAL CTA */

function FinalCta() {
  const { tr } = useLang();
  const F = PACKAGES_PAGE_V2.finalCta;

  return (
    <section className="jp-final" aria-labelledby="jp-final-title">
      <div className="container-site">
        <Reveal>
          <div className="jp-final__card">
            <div className="jp-final__art">
              <Image
                src={ART.cta}
                alt=""
                width={612}
                height={408}
                sizes="(max-width: 767px) 210px, (max-width: 1023px) 300px, 380px"
                loading="lazy"
                className="jp-final__art-img"
              />
            </div>
            <div className="jp-final__body">
              <p className="jp-final__kicker">
                <span className="jp-final__kicker-line" aria-hidden="true" />
                {tr(F.kicker)}
                <span className="jp-final__kicker-line" aria-hidden="true" />
              </p>
              <h2 id="jp-final-title" className="jp-final__title">
                {tr(F.headline)}
              </h2>
              <p className="jp-final__copy">{tr(F.copy)}</p>
              <div className="jp-final__cta">
                <Link href="/contact" className="btn-janus">
                  <span className="sweep" aria-hidden />
                  {tr(F.ctaPrimary)}
                </Link>
                <Link href="/contact" className="btn-janus-ghost">
                  {tr(F.ctaSecondary)}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================== MOBILE SHEET + FAB (§5.3) */

function MobileServiceSheet({
  open,
  active,
  reduced,
  onClose,
  onPick,
}: {
  open: boolean;
  active: number;
  reduced: boolean;
  onClose: () => void;
  onPick: (i: number) => void;
}) {
  const { tr } = useLang();
  const C = PACKAGES_PAGE_V2.categories;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const fabRef = useRef<HTMLButtonElement | null>(null);

  /* focus the close control on open; return focus to the FAB on close */
  useEffect(() => {
    if (!open) return;
    fabRef.current = document.getElementById("jp-fab") as HTMLButtonElement | null;
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (open) return;
    fabRef.current?.focus?.();
    fabRef.current = null;
  }, [open]);

  /* body scroll lock + escape + simple focus trap */
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey, true);
    return () => {
      root.style.overflow = prev;
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="jp-sheet"
          role="dialog"
          aria-modal="true"
          aria-label={tr(C.selectLabel)}
          initial={{ opacity: reduced ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: reduced ? 1 : 0 }}
          transition={{ duration: reduced ? 0 : 0.22 }}
        >
          <button
            type="button"
            className="jp-sheet__backdrop"
            aria-label={tr(PK_UI.close)}
            tabIndex={-1}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            className="jp-sheet__panel"
            initial={{ y: reduced ? "0%" : "104%" }}
            animate={{ y: 0 }}
            exit={{ y: reduced ? "0%" : "104%" }}
            transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="jp-sheet__grabber" aria-hidden="true" />
            <div className="jp-sheet__head">
              <h3 className="jp-sheet__title">{tr(C.selectLabel)}</h3>
              <button
                ref={closeRef}
                type="button"
                className="jp-sheet__close"
                aria-label={tr(PK_UI.close)}
                onClick={onClose}
              >
                <X aria-hidden className="size-4.5" strokeWidth={2.25} />
              </button>
            </div>
            <div className="jp-sheet__grid">
              {visibleCategories().map((c, i) => (
                <ServiceTile
                  key={c.id}
                  cat={c}
                  index={i}
                  active={i === active}
                  onPick={onPick}
                  variant="sheet"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================================================================== PAGE */

/* Admin overrides from the Packages module (unified audit §9.4):
   category/package visibility and optional approved prices. Keyed by
   `${categorySlug}:${level}` for packages and category slug for tabs. */
export interface PackagesOverrides {
  hiddenCategories?: string[];
  hiddenPackages?: string[]; /* `${catId}:${level}` */
  prices?: Record<string, string>; /* `${catId}:${level}` → price */
}

/* Module-level store set by the server page before first render. */
let PKG_OVERRIDES: PackagesOverrides = {};

/* Visible categories under the current admin overrides. */
function visibleCategories(): PackageCategory[] {
  const hidden = new Set(PKG_OVERRIDES.hiddenCategories ?? []);
  if (hidden.size === 0) return PACKAGES_CATEGORIES;
  return PACKAGES_CATEGORIES.filter((c) => !hidden.has(c.id));
}

function pkgPrice(catId: string, level: string): string | null {
  return PKG_OVERRIDES.prices?.[`${catId}:${level}`] ?? null;
}

function pkgHidden(catId: string, level: string): boolean {
  return (PKG_OVERRIDES.hiddenPackages ?? []).includes(`${catId}:${level}`);
}

export function setPackagesOverrides(o: PackagesOverrides) {
  PKG_OVERRIDES = o;
}

export function PackagesPage({
  initialService = 0,
  overrides,
}: {
  /** Validated ?service= index from the server (no flash, no mismatch). */
  initialService?: number;
  /** admin-driven visibility/pricing overrides */
  overrides?: PackagesOverrides;
}) {
  const { tr } = useLang();
  const reduced = useReducedMotionFixed();
  if (overrides) setPackagesOverrides(overrides);
  const [active, setActive] = useState(initialService);
  const [pastPanel, setPastPanel] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const capsuleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stripScrollRef = useRef<HTMLDivElement>(null);
  const stripWrapRef = useRef<HTMLDivElement>(null);

  const setTabRef = useCallback((i: number, el: HTMLButtonElement | null) => {
    tabRefs.current[i] = el;
  }, []);
  const setStabRef = useCallback((i: number, el: HTMLButtonElement | null) => {
    stabRefs.current[i] = el;
  }, []);

  /* Mobile floating "services" button (owner review, Dec 2026): it used to
     sit fixed on top of the package cards. It now appears only after the
     package block has scrolled past, so it never covers a card or its CTA
     while the visitor is reading them. */
  useEffect(() => {
    const el = document.querySelector('[aria-labelledby="jp-service-title"]');
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        setPastPanel(!e.isIntersecting && e.boundingClientRect.bottom < 0);
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* ------------------------------------------------------ URL state (§5.4) */

  useEffect(() => {
    const onPop = () => {
      const raw = new URLSearchParams(window.location.search).get("service");
      setActive(serviceIndexFromParam(raw));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const scrollToService = useCallback(() => {
    document.getElementById("jp-service")?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  }, [reduced]);

  const scrollToPanel = useCallback(() => {
    document.getElementById("jp-selector")?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  }, [reduced]);

  const select = useCallback(
    (i: number, opts?: { focus?: boolean; scroll?: boolean }) => {
      setActive(i);
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("service", PACKAGES_CATEGORIES[i].id);
        window.history.replaceState(null, "", url);
      } catch {
        /* history unavailable (privacy mode) — selection still works */
      }
      if (opts?.focus) {
        requestAnimationFrame(() => tabRefs.current[i]?.focus());
      }
      if (opts?.scroll !== false) {
        requestAnimationFrame(() => scrollToService());
      }
    },
    [scrollToService],
  );

  /* ------------------------------------- keyboard tabs (panel grid + strip) */

  const onTablistKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const rtl = document.documentElement.dir === "rtl";
      const nextKey = rtl ? "ArrowLeft" : "ArrowRight";
      const prevKey = rtl ? "ArrowRight" : "ArrowLeft";
      let target = -1;
      if (e.key === nextKey) target = (active + 1) % PACKAGES_CATEGORIES.length;
      else if (e.key === prevKey)
        target =
          (active - 1 + PACKAGES_CATEGORIES.length) % PACKAGES_CATEGORIES.length;
      else if (e.key === "Home") target = 0;
      else if (e.key === "End") target = PACKAGES_CATEGORIES.length - 1;
      if (target >= 0) {
        e.preventDefault();
        /* arrows: selection follows focus, no page scroll (panel is adjacent);
           focus stays inside the list the user is navigating */
        select(target, { focus: false, scroll: false });
        const inStrip = (e.currentTarget as HTMLElement).classList.contains(
          "jp-strip__scroll",
        );
        requestAnimationFrame(() => {
          if (inStrip) stabRefs.current[target]?.focus();
          else tabRefs.current[target]?.focus();
        });
      }
    },
    [active, select],
  );

  /* ------------------------------------- floating FAB visibility (§5.3) */

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = panelRef.current;
      if (!el) return;
      const past = el.getBoundingClientRect().bottom < window.innerHeight * 0.45;
      setPastPanel((p) => (p === past ? p : past));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* --------------------------- strip: edge gradients + auto-center (§5.2) */

  const updateEdges = useCallback(() => {
    const el = stripScrollRef.current;
    const wrap = stripWrapRef.current;
    if (!el || !wrap) return;
    const max = el.scrollWidth - el.clientWidth;
    const d = Math.abs(el.scrollLeft);
    wrap.dataset.start = max > 4 && d > 2 ? "1" : "0";
    wrap.dataset.end = max > 4 && d < max - 2 ? "1" : "0";
  }, []);

  useEffect(() => {
    const el = stripScrollRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges, { passive: true });
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges]);

  /* Center the active capsule inside the strip scroller ONLY — never the
     page. (scrollIntoView on the capsule scrolls every ancestor, which
     hijacked the page on load; container-only scrollBy is direction-safe:
     physical delta works for both LTR and RTL scroll coordinate systems.) */
  useEffect(() => {
    const el = capsuleRefs.current[active];
    const sc = stripScrollRef.current;
    if (!el || !sc) return;
    const elRect = el.getBoundingClientRect();
    const scRect = sc.getBoundingClientRect();
    const delta =
      elRect.left + elRect.width / 2 - (scRect.left + scRect.width / 2);
    if (Math.abs(delta) < 2) return;
    sc.scrollBy({
      left: delta,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [active, reduced]);

  /* ------------------------------------------------------------ assembly */

  const strip = (
    <StickyStrip
      active={active}
      onSelect={(i) => select(i)}
      setStabRef={setStabRef}
      onKeyDown={onTablistKeyDown}
      stripScrollRef={stripScrollRef}
      wrapRef={stripWrapRef}
      capsuleRefs={capsuleRefs}
    />
  );

  return (
    <div className="janus-packages">
      <Hero onExplore={scrollToPanel} />

      <SelectionPanel
        active={active}
        onSelect={(i) => select(i)}
        panelRef={panelRef}
        setTabRef={setTabRef}
        onKeyDown={onTablistKeyDown}
      />

      <Categories active={active} reduced={reduced} strip={strip} />

      <Philosophy />
      <Integrated />
      <HostingAddons />
      <Custom />
      <Pricing />
      <Testimonials />
      <FaqSection />
      <FinalCta />

      {/* mobile floating service button (after the selection panel only) */}
      <button
        id="jp-fab"
        type="button"
        className={cn("jp-fab", pastPanel && !sheetOpen && "jp-fab--show")}
        aria-hidden={!pastPanel}
        tabIndex={pastPanel ? 0 : -1}
        onClick={() => setSheetOpen(true)}
      >
        <LayoutGrid aria-hidden className="size-4" strokeWidth={2.25} />
        {tr(PK_UI.servicesBtn)}
      </button>

      <MobileServiceSheet
        open={sheetOpen}
        active={active}
        reduced={reduced}
        onClose={() => setSheetOpen(false)}
        onPick={(i) => {
          setSheetOpen(false);
          select(i);
        }}
      />
    </div>
  );
}
